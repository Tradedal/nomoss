import * as Context from "effect/Context";
import * as Digest from "effect/crypto/Digest";
import * as Effect from "effect/Effect";
import type * as Filter from "effect/Filter";
import * as Headers from "effect/http/Headers";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as Layer from "effect/Layer";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import { makeAwsAdaptiveRateLimiter } from "./awsAdaptiveRateLimiter.js";
import {
  AwsBearerToken,
  AwsClientConfig,
  AwsClientConfigurationError,
} from "./awsClientConfig.js";
import type {
  AwsHttpOperation,
  AwsOperation,
  AwsServiceDefinition,
} from "./awsClientModel.js";
import { AwsSigningCredentials } from "./awsCredentialSession.js";
import { type AwsAddress, resolveAwsAddress } from "./awsRequestAddress.js";
import { AwsRequestSigner, awsRequestSignerLayer } from "./awsRequestSigner.js";
import {
  AwsResponseDecoder,
  awsResponseDecoderLayer,
} from "./awsResponseDecoder.js";
import { AwsRetryPolicy } from "./awsRetryPolicy.js";

type AwsTransportOperation = AwsHttpOperation & {
  readonly restXml?:
    | Pick<NonNullable<AwsOperation["restXml"]>, "query">
    | undefined;
};

/**
 * The AwsRequestFilter service lets a provider reject an operation using its
 * modeled input before signing. Each retry needs a fresh decision because the
 * resource may have acquired protection since the previous attempt.
 *
 * @see ../../../../refs/effect/packages/effect/src/Filter.ts (FilterEffect)
 */
export class AwsRequestFilter extends Context.Service<
  AwsRequestFilter,
  Filter.FilterEffect<
    {
      readonly service: AwsServiceDefinition;
      readonly operation: AwsHttpOperation;
      readonly input: Readonly<Record<string, unknown>>;
    },
    void,
    string
  >
>()("@nomoss/aws-sdk-core/awsHttpTransport/AwsRequestFilter") {}

/**
 * The AwsSingleAttempt reference lets a caller limit a mutation to one HTTP
 * attempt when AWS cannot deduplicate it. After an uncertain response, the
 * caller can check the resource state before it retries.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Reference)
 */
export const AwsSingleAttempt = Context.Reference("@nomoss/aws/singleAttempt", {
  defaultValue: () => false,
});

const prepareTarget = (
  operation: Pick<AwsHttpOperation, "path">,
  address: AwsAddress,
  relative: HttpClientRequest.HttpClientRequest,
) =>
  Match.value(
    address.bucketInAddress && operation.path.startsWith("/:Bucket"),
  ).pipe(
    Match.when(true, () => {
      const [, , ...segments] = relative.url.split("/");
      const path = segments.join("/");

      return Match.value(path).pipe(
        Match.when("", () => HttpClientRequest.setUrl(relative, address.url)),
        Match.orElse((path) =>
          relative.pipe(
            HttpClientRequest.setUrl(`/${path}`),
            HttpClientRequest.prependUrl(address.url),
          ),
        ),
      );
    }),
    Match.orElse(() => HttpClientRequest.prependUrl(relative, address.url)),
  );

const makeAwsHttpTransport = /* @__PURE__ */ Effect.gen(function* () {
  const configuration = yield* AwsClientConfig;
  const http = yield* HttpClient.HttpClient;
  const signer = yield* AwsRequestSigner;
  const errors = yield* AwsResponseDecoder;
  const retry = yield* AwsRetryPolicy;
  const digest = yield* Digest.Digest;

  const transportLimiter = yield* Effect.cached(makeAwsAdaptiveRateLimiter);

  /**
   * The prepareRequest function completes an operation's address, headers,
   * and body integrity checks before signing. Retried requests use those same
   * values even if a credential refresh changes the signature.
   *
   * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (makeWith)
   * @see ../../../../refs/smithy/docs/source-2.0/aws/aws-core.rst (httpChecksum)
   */
  const prepareRequest =
    (operation: AwsTransportOperation, address: AwsAddress) =>
    (request: HttpClientRequest.HttpClientRequest) =>
      Option.fromUndefinedOr(operation.greedyLabelIndex).pipe(
        Option.match({
          onNone: () => Effect.succeed(request),
          onSome: (index) =>
            // biome-ignore lint/plugin/prevent-dynamic-imports: Only operations with greedy labels need this path encoder.
            Effect.promise(() => import("./awsGreedyLabel.js")).pipe(
              Effect.flatMap(({ encodeGreedyLabel }) =>
                encodeGreedyLabel(request, index),
              ),
            ),
        }),
        Effect.flatMap(http.preprocess),
        Effect.map((relative) =>
          prepareTarget(operation, address, relative).pipe(
            HttpClientRequest.setUrlParams(operation.restXml?.query ?? {}),
            HttpClientRequest.setHeaders(operation.headers ?? {}),
            HttpClientRequest.setHeaders(address.headers ?? {}),
          ),
        ),
        Effect.flatMap((prepared) =>
          Option.fromUndefinedOr(operation.requestChecksum).pipe(
            Option.filter(
              ({ algorithmHeader, whenSpecified }) =>
                !whenSpecified ||
                (algorithmHeader !== undefined &&
                  Headers.has(prepared.headers, algorithmHeader)),
            ),
            Option.match({
              onNone: () => Effect.succeed(prepared),
              onSome: (checksum) =>
                // biome-ignore lint/plugin/prevent-dynamic-imports: Only operations that compute a checksum need the checksum module.
                Effect.promise(() => import("./awsRequestChecksum.js")).pipe(
                  Effect.flatMap(({ includeAwsChecksum }) =>
                    includeAwsChecksum(prepared, operation, checksum, digest),
                  ),
                ),
            }),
          ),
        ),
      );

  const sign = Effect.fnUntraced(function* (
    signingName: string,
    address: AwsAddress,
    request: HttpClientRequest.HttpClientRequest,
    unsignedPayload: AwsHttpOperation["unsignedPayload"],
  ) {
    const override = yield* AwsSigningCredentials;
    const credentials = yield* Option.match(override, {
      onNone: configuration.resolveCredentials,
      onSome: Effect.succeed,
    });
    const signing = yield* Option.match(address.s3Express, {
      onNone: () => Effect.succeed({ credentials }),
      onSome: (target) =>
        // biome-ignore lint/plugin/prevent-dynamic-imports: Only S3 Express requests need session signing.
        Effect.promise(() => import("./awsS3ExpressSession.js")).pipe(
          Effect.flatMap(({ resolveS3ExpressSigning }) =>
            resolveS3ExpressSigning(target, credentials),
          ),
        ),
    });

    return yield* signer.signRequest(request, {
      ...signing,
      unsignedPayload,
      region: address.signingRegion,
      regionSet: address.signingRegionSet,
      disableDoubleEncoding: address.disableDoubleEncoding,
      disableNormalizePath:
        address.disableNormalizePath ?? address.disableDoubleEncoding,
      signingName: address.signingName ?? signingName,
    });
  });

  /**
   * The forOperation service method binds a client to the AWS address and
   * retry limit selected for the input. It acquires current signing keys on
   * each attempt. A streamed body gets one attempt because a failed send
   * can leave the stream partially consumed.
   *
   * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (makeWith)
   */
  const forOperation = Effect.fn("AwsHttpTransport.forOperation")(function* (
    service: AwsServiceDefinition,
    operation: AwsTransportOperation,
    input: Readonly<Record<string, unknown>>,
    clientLimiter?: typeof transportLimiter,
  ) {
    const settings = yield* configuration.resolveConfiguration();
    const singleAttempt = yield* AwsSingleAttempt;
    const filter = yield* Effect.serviceOption(AwsRequestFilter);
    const permission = Option.match(filter, {
      onNone: () => Effect.void,
      onSome: (check) =>
        check({ service, operation, input }).pipe(
          Effect.flatMap(Effect.fromResult),
          Effect.mapError(
            (message) => new AwsClientConfigurationError({ message }),
          ),
        ),
    });

    const limiter = yield* Effect.when(
      clientLimiter ?? transportLimiter,
      Effect.succeed(settings.retryMode === "adaptive"),
    );

    const address = yield* resolveAwsAddress(
      service,
      settings,
      operation,
      input,
    );

    const authorizeBearer = Effect.fnUntraced(function* (
      request: HttpClientRequest.HttpClientRequest,
    ) {
      const token = yield* AwsBearerToken;

      const required = yield* Effect.fromOption(
        token,
        () =>
          new AwsClientConfigurationError({
            message: `${service.service} requires AwsBearerToken`,
          }),
      );

      return HttpClientRequest.bearerToken(request, required);
    });

    const authorize = Match.value(service).pipe(
      Match.when({ authScheme: "httpBearerAuth" }, () => authorizeBearer),
      Match.orElse(
        ({ signingName }) =>
          (request: HttpClientRequest.HttpClientRequest) =>
            sign(signingName, address, request, operation.unsignedPayload),
      ),
    );

    const client = HttpClient.makeWith(
      Effect.flatMap((request: HttpClientRequest.HttpClientRequest) => {
        const attempts = Match.value(
          request.body._tag === "Stream" || singleAttempt,
        ).pipe(
          Match.when(true, () => 1),
          Match.orElse(() => settings.maxAttempts),
        );

        return Match.value(operation.unsigned).pipe(
          Match.when(true, () => Effect.succeed(request)),
          Match.orElse(() => authorize(request)),
          (sign) => permission.pipe(Effect.andThen(sign)),
          Effect.flatMap((signed) => http.postprocess(Effect.succeed(signed))),
          Effect.filterOrElse(
            // RPC v2 requires both the protocol identifier and HTTP 200
            // before the output schema can interpret the response body.
            // See refs/smithy/docs/source-2.0/additional-specs/protocols/smithy-rpc-v2-cbor.rst (Operation response deserialization).
            (response) =>
              Match.value(service.protocol).pipe(
                Match.when(
                  "rpcv2Cbor",
                  () =>
                    response.status === 200 &&
                    response.headers["smithy-protocol"] === "rpc-v2-cbor",
                ),
                Match.orElse(() => response.status < 300),
              ),
            (response) =>
              errors
                .decodeError(service, operation, response)
                .pipe(Effect.flatMap(Effect.fail)),
          ),
          // The AWS transport waits before signing so a delayed attempt can
          // use renewed credentials. Effect.retry repeats the token check
          // for each attempt, as acquireInitialRetryToken and refreshRetryTokenForRetry
          // require in refs/smithy-typescript/packages/core/src/submodules/retry/util-retry/AdaptiveRetryStrategy.ts.
          (send) =>
            Option.match(limiter, {
              onNone: () => send,
              onSome: ({ getSendToken, updateClientSendingRate }) =>
                getSendToken.pipe(
                  Effect.andThen(send),
                  Effect.tap(() => updateClientSendingRate(false)),
                  Effect.tapErrorTag("AwsServiceError", (error) =>
                    updateClientSendingRate(error.throttling === true),
                  ),
                ),
            }),
          Effect.retry(retry.schedule(attempts)),
        );
      }),
      prepareRequest(operation, address),
    );

    return { client, maxAttempts: settings.maxAttempts };
  });

  return { forOperation };
});

/**
 * The AwsHttpTransport service binds an already modeled operation to the
 * AWS address and credentials supplied by the application. A protocol client
 * can read a successful response in its own scope. If AWS rejects the
 * request, the transport decodes the rejection before deciding whether to retry.
 *
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (makeWith and withScope)
 */
export class AwsHttpTransport extends Context.Service<AwsHttpTransport>()(
  "@nomoss/aws-sdk-core/awsHttpTransport",
  { make: makeAwsHttpTransport },
) {
  /**
   * The makeLayer factory lets callers use distinct AWS settings or an
   * independent HTTP client. Builds in the same Effect scope and memo map
   * still share the signer, rejection decoder, and retry policy.
   *
   * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide and MemoMap)
   */
  static readonly makeLayer = () =>
    Layer.effect(AwsHttpTransport, AwsHttpTransport.make).pipe(
      Layer.provide([
        awsResponseDecoderLayer,
        awsRequestSignerLayer,
        Digest.layerWebCrypto,
        AwsRetryPolicy.layer,
      ]),
    );

  /**
   * The layer property lets transport consumers share one AWS configuration
   * and HTTP client for the lifetime of the Layer.
   *
   * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect)
   */
  static readonly layer = /* @__PURE__ */ AwsHttpTransport.makeLayer();
}
