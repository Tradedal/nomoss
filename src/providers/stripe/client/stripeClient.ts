import {
  Array as Arr,
  Context,
  Data,
  Effect,
  type Filter,
  Layer,
  Match,
  Option,
  Record,
  Redacted,
  Schema,
  String as Str,
} from "effect";
import { Mac, SecureRandom } from "effect/crypto";
import { Hex } from "effect/encoding";
import { HttpClient, HttpClientRequest, UrlParams } from "effect/http";
import { StripeClientConfig } from "./stripeClientConfig.js";
import {
  StripeApiError,
  type StripeOperation,
  type StripePayload,
} from "./stripeClientModel.js";

export class StripeRequestDenied extends Data.TaggedError(
  "StripeRequestDenied",
)<{ readonly message: string }> {}

/**
 * Stripe can retire an object with a POST. The provider needs the encoded
 * parameters as well as the operation to distinguish retirement from edits.
 *
 * @see ../../../../refs/effect/packages/effect/src/Filter.ts (FilterEffect)
 */
export class StripeRequestFilter extends Context.Service<
  StripeRequestFilter,
  Filter.FilterEffect<
    {
      readonly operation: StripeOperation;
      readonly payload: StripePayload;
    },
    void,
    string
  >
>()("@nomoss/stripe-sdk/stripeClient/StripeRequestFilter") {}

/**
 * StripeClient validates generated inputs, sends authenticated Stripe requests,
 * and decodes modeled responses. Resource lifecycles share this service and the
 * application's configured HTTP transport.
 */
export class StripeClient extends Context.Service<StripeClient>()(
  "@nomoss/stripe-sdk/stripeClient",
  {
    make: Effect.gen(function* () {
      const config = yield* StripeClientConfig;
      const http = yield* HttpClient.HttpClient;
      const mac = yield* Mac.Mac;

      /**
       * After a lost create response, reuse the original idempotency key
       * only if this fingerprint matches the saved one. A changed credential
       * or encoded request breaks that match. The credential keys the HMAC
       * so the saved record can establish equality without retaining the
       * credential or the request contents.
       *
       * @see ../management/resourcePolicy.ts (prepareCreate)
       * @see ../../../../refs/effect/packages/effect/src/crypto/Mac.ts (key and sign)
       * @see https://docs.stripe.com/api/idempotent_requests
       */
      const fingerprint = Effect.fn("StripeClient.fingerprint")(function* (
        request: HttpClientRequest.HttpClientRequest,
        apiVersion: string,
      ) {
        const body = Match.value(request.body).pipe(
          Match.tag("Uint8Array", ({ body, contentType }) => [
            contentType,
            Hex.encode(body),
          ]),
          Match.orElse(() => []),
        );

        const data = yield* Schema.encodeEffect(
          Schema.fromJsonString(Schema.Array(Schema.String)),
        )([
          apiVersion,
          request.method,
          request.url,
          UrlParams.toString(request.urlParams),
          ...body,
        ]);

        const encoder = new TextEncoder();
        const key = yield* Mac.key(
          Mac.hmacSha256,
          encoder.encode(Redacted.value(config.apiKey)),
        );
        const signature = yield* mac.sign(key, encoder.encode(data));

        return Hex.encode(signature);
      });

      /**
       * Stripe v1 uses an empty value to clear a field during an update.
       * Preserve the distinction between an empty collection and an omitted
       * property when encoding the request.
       */
      const encodeForm = (
        value: Schema.Json,
        prefix: string,
      ): ReadonlyArray<readonly [string, string]> => {
        const fields: ReadonlyArray<readonly [string, string]> = Match.value(
          value,
        ).pipe(
          Match.when(null, () =>
            Arr.of<readonly [string, string]>([prefix, ""]),
          ),
          Match.when(Match.string, (value) =>
            Arr.of<readonly [string, string]>([prefix, value]),
          ),
          Match.when(Match.number, (value) =>
            Arr.of<readonly [string, string]>([prefix, String(value)]),
          ),
          Match.when(Match.boolean, (value) =>
            Arr.of<readonly [string, string]>([prefix, String(value)]),
          ),
          Match.when(Arr.isArray<Schema.Json>, (values) =>
            Match.value(values.length).pipe(
              Match.when(0, () =>
                Match.value(prefix).pipe(
                  Match.when("", () => []),
                  Match.orElse((path) =>
                    Arr.of<readonly [string, string]>([path, ""]),
                  ),
                ),
              ),
              Match.orElse(() =>
                Arr.flatMap(values, (item, index) =>
                  encodeForm(item, `${prefix}[${index}]`),
                ),
              ),
            ),
          ),
          Match.orElse((value) =>
            Match.value(Record.size(value)).pipe(
              Match.when(0, () =>
                Match.value(prefix).pipe(
                  Match.when("", () => []),
                  Match.orElse((path) =>
                    Arr.of<readonly [string, string]>([path, ""]),
                  ),
                ),
              ),
              Match.orElse(() =>
                Arr.flatMap(Record.toEntries(value), ([key, item]) =>
                  Option.match(Option.fromUndefinedOr(item), {
                    onNone: () => [],
                    onSome: (item) =>
                      encodeForm(
                        item,
                        Match.value(prefix).pipe(
                          Match.when("", () => key),
                          Match.orElse((prefix) => `${prefix}[${key}]`),
                        ),
                      ),
                  }),
                ),
              ),
            ),
          ),
        );

        return fields;
      };

      /**
       * When a managed create supplies a key callback, its failure stops the
       * request before it reaches Stripe. The callback receives the
       * fingerprint of the encoded request so it can recover the original
       * key or durably save a new one. Stripe failures retain the request ID
       * used for support and diagnosis.
       */
      const invoke = Effect.fn("StripeClient.invoke")(function* <
        Input,
        Output,
        Failure extends { readonly error: { readonly message?: string } },
        E = never,
      >(
        operation: StripeOperation & {
          readonly input: Schema.Codec<Input, StripePayload>;
          readonly output: Schema.Codec<Output, Schema.Json>;
          readonly error: Schema.Codec<Failure, Schema.Json>;
        },
        input: Input,
        prepareIdempotencyKey?: (
          fingerprint: string,
        ) => Effect.Effect<string, E>,
      ) {
        const payload: StripePayload = yield* Schema.encodeEffect(
          operation.input,
        )(input);

        const filter = yield* Effect.serviceOption(StripeRequestFilter);
        yield* filter.pipe(
          Option.map((check) =>
            check({ operation, payload }).pipe(
              Effect.flatMap(Effect.fromResult),
              Effect.mapError(
                (message) => new StripeRequestDenied({ message }),
              ),
            ),
          ),
          Effect.transposeOption,
        );

        const path = Arr.reduce(
          operation.pathParameters,
          operation.path,
          (path, key) =>
            Str.replace(
              `{${key}}`,
              encodeURIComponent(String(payload[key])),
            )(path),
        );

        const parameters = Record.filter(
          payload,
          (_, key) => !Arr.contains(operation.pathParameters, key),
        );
        const query = Record.filter(parameters, (_, key) =>
          Arr.contains(operation.queryParameters, key),
        );
        const body = Record.filter(
          parameters,
          (_, key) => !Arr.contains(operation.queryParameters, key),
        );

        const request = HttpClientRequest.make(operation.method)(
          new URL(path, config.apiBaseUrl ?? operation.baseUrl).toString(),
        ).pipe(
          HttpClientRequest.bearerToken(config.apiKey),
          HttpClientRequest.setHeader("stripe-version", operation.apiVersion),
          HttpClientRequest.acceptJson,
          HttpClientRequest.appendUrlParams(encodeForm(query, "")),
        );

        const prepared = yield* Match.value(operation.method).pipe(
          Match.when("POST", () =>
            Match.value(operation.contentType).pipe(
              Match.when("application/json", () =>
                HttpClientRequest.bodyJson(request, body),
              ),
              Match.when("application/x-www-form-urlencoded", () =>
                Effect.succeed(
                  HttpClientRequest.bodyUrlParams(
                    request,
                    encodeForm(body, ""),
                  ),
                ),
              ),
              Match.exhaustive,
            ),
          ),
          Match.orElse(() => Effect.succeed(request)),
        );

        const authorized = yield* Option.fromUndefinedOr(
          prepareIdempotencyKey,
        ).pipe(
          Option.map((prepare) =>
            fingerprint(prepared, operation.apiVersion).pipe(
              Effect.flatMap(prepare),
              Effect.map((key) =>
                HttpClientRequest.setHeader(prepared, "Idempotency-Key", key),
              ),
            ),
          ),
          Effect.transposeOption,
          Effect.map(Option.getOrElse(() => prepared)),
        );

        const response = yield* http.execute(authorized);

        const json = yield* response.json;

        yield* Effect.when(
          Effect.gen(function* () {
            const decoded = yield* Schema.decodeEffect(operation.error)(json);
            const details: Schema.Json = yield* Schema.encodeEffect(
              operation.error,
            )(decoded);
            const message =
              decoded.error.message ??
              `Stripe ${operation.name} failed with HTTP ${response.status}`;

            return yield* new StripeApiError({
              operation: operation.name,
              statusCode: response.status,
              requestId: response.headers["request-id"],
              message,
              details,
            });
          }),
          Effect.succeed(response.status < 200 || response.status >= 300),
        );

        const result: Output = yield* Schema.decodeEffect(operation.output)(
          json,
        );

        return result;
      });

      return { encodeForm, invoke };
    }),
  },
) {}

export const stripeClientLayer = Layer.effect(
  StripeClient,
  StripeClient.make,
).pipe(
  Layer.provide(
    Mac.layerWebCrypto.pipe(Layer.provide(SecureRandom.layerWebCrypto)),
  ),
);
