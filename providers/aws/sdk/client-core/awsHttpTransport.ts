import * as Context from "effect/Context";
import * as Digest from "effect/crypto/Digest";
import * as Effect from "effect/Effect";
import * as Headers from "effect/http/Headers";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import { AwsClientConfig } from "./awsClientConfig.js";
import type {
  AwsHttpOperation,
  AwsOperation,
  AwsServiceDefinition,
} from "./awsClientModel.js";
import { AwsSigningCredentials } from "./awsCredentialSession.js";
import { type AwsAddress, resolveAwsAddress } from "./awsRequestAddress.js";
import { AwsRequestSigner } from "./awsRequestSigner.js";
import { AwsResponseDecoder } from "./awsResponseDecoder.js";
import { AwsRetryPolicy } from "./awsRetryPolicy.js";

type AwsTransportOperation = AwsHttpOperation & {
  readonly restXml?:
    | Pick<NonNullable<AwsOperation["restXml"]>, "query">
    | undefined;
};

/**
 * A caller can limit a mutation to one HTTP attempt when the provider
 * cannot deduplicate it. After an uncertain response, the caller can check
 * whether the first attempt took effect before deciding what to do next.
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

      return path === ""
        ? HttpClientRequest.setUrl(relative, address.url)
        : relative.pipe(
            HttpClientRequest.setUrl(`/${path}`),
            HttpClientRequest.prependUrl(address.url),
          );
    }),
    Match.orElse(() => HttpClientRequest.prependUrl(relative, address.url)),
  );

export const makeAwsHttpTransport = /* @__PURE__ */ Effect.gen(function* () {
  const configuration = yield* AwsClientConfig;
  const http = yield* HttpClient.HttpClient;
  const signer = yield* AwsRequestSigner;
  const errors = yield* AwsResponseDecoder;
  const retry = yield* AwsRetryPolicy;
  const digest = yield* Digest.Digest;

  const prepareRequest =
    (operation: AwsTransportOperation, address: AwsAddress) =>
    (request: HttpClientRequest.HttpClientRequest) =>
      Option.fromUndefinedOr(operation.greedyLabelIndex).pipe(
        Option.match({
          onNone: () => Effect.succeed(request),
          onSome: (index) =>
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
    service: AwsServiceDefinition,
    address: AwsAddress,
    request: HttpClientRequest.HttpClientRequest,
  ) {
    const override = yield* AwsSigningCredentials;
    const credentials = yield* Option.match(override, {
      onNone: configuration.resolveCredentials,
      onSome: Effect.succeed,
    });
    const signing = yield* Option.match(address.s3Express, {
      onNone: () => Effect.succeed({ credentials }),
      onSome: (target) =>
        Effect.promise(() => import("./awsS3ExpressSession.js")).pipe(
          Effect.flatMap(({ resolveS3ExpressSigning }) =>
            resolveS3ExpressSigning(target, credentials),
          ),
        ),
    });

    return yield* signer.signRequest(request, {
      ...signing,
      region: address.signingRegion,
      disableDoubleEncoding: address.disableDoubleEncoding,
      disableNormalizePath:
        address.disableNormalizePath ?? address.disableDoubleEncoding,
      signingName: address.signingName ?? service.signingName,
    });
  });

  /**
   * Request preparation happens once. Each attempt acquires signing keys
   * again, and a streamed request gets one attempt because its body may have
   * been consumed before the failure.
   *
   * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (makeWith)
   */
  const forOperation = Effect.fn("AwsHttpTransport.forOperation")(function* (
    service: AwsServiceDefinition,
    operation: AwsTransportOperation,
    input: Readonly<Record<string, unknown>>,
  ) {
    const settings = yield* configuration.resolveConfiguration();
    const singleAttempt = yield* AwsSingleAttempt;
    const address = yield* resolveAwsAddress(
      service,
      settings,
      operation,
      input,
    );
    const client = HttpClient.makeWith(
      Effect.flatMap((request: HttpClientRequest.HttpClientRequest) => {
        const signed = operation.unsigned
          ? Effect.succeed(request)
          : sign(service, address, request);
        const attempts = Match.value(
          request.body._tag === "Stream" || singleAttempt,
        ).pipe(
          Match.when(true, () => 1),
          Match.orElse(() => settings.maxAttempts),
        );

        return signed.pipe(
          Effect.flatMap((prepared) =>
            http.postprocess(Effect.succeed(prepared)),
          ),
          Effect.filterOrElse(
            (response) => response.status < 300,
            (response) =>
              errors
                .decodeError(service, operation, response)
                .pipe(Effect.flatMap(Effect.fail)),
          ),
          Effect.retry(retry.schedule(attempts)),
        );
      }),
      prepareRequest(operation, address),
    );

    return { client, maxAttempts: settings.maxAttempts };
  });

  return { forOperation };
});
