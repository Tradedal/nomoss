import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import type { AwsCredentials } from "./awsClientConfig.js";
import { AwsRequestError, type AwsServiceError } from "./awsClientModel.js";

export interface S3ExpressSessionProvider {
  readonly resolve: (
    target: { readonly bucket: string; readonly origin: string },
    source: AwsCredentials,
  ) => Effect.Effect<AwsCredentials, AwsRequestError | AwsServiceError>;
}

/**
 * The S3ExpressSessions reference keeps the generated credential exchange
 * available while an operation signs each attempt. Clients without a bound
 * CreateSession operation cannot sign with the session scheme.
 *
 * @see ../../../../refs/aws-sdk-js-v3/clients/client-s3/src/S3Client.ts (resolveS3Config)
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Reference)
 */
export const S3ExpressSessions = Context.Reference<
  Option.Option<S3ExpressSessionProvider>
>("@nomoss/aws-sdk/s3-express-sessions", { defaultValue: Option.none });

export const resolveS3ExpressSigning = Effect.fnUntraced(function* (
  target: Parameters<S3ExpressSessionProvider["resolve"]>[0],
  source: AwsCredentials,
) {
  const provider = yield* S3ExpressSessions;
  const session = yield* Effect.fromOption(
    provider,
    () =>
      new AwsRequestError({
        message:
          "The S3 client needs its generated CreateSession operation to sign this request",
      }),
  );
  const credentials = yield* session.resolve(target, source);

  return { credentials, authScheme: "sigv4-s3express" as const };
});

/**
 * The makeS3ExpressSessions factory defers the cache until the client's
 * first directory bucket request. The cache uses that client's generated
 * CreateSession operation.
 *
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cached)
 */
export const makeS3ExpressSessions = (
  createSession: Parameters<
    typeof import("./awsS3ExpressSessionCache.js").makeS3ExpressSessionCache
  >[0],
) =>
  Effect.cached(
    // biome-ignore lint/plugin/prevent-dynamic-imports: Only S3 Express clients need the session cache.
    Effect.promise(() => import("./awsS3ExpressSessionCache.js")).pipe(
      Effect.flatMap(({ makeS3ExpressSessionCache }) =>
        makeS3ExpressSessionCache(createSession),
      ),
    ),
  ).pipe(
    Effect.map(
      (cache): S3ExpressSessionProvider => ({
        resolve: (target, source) =>
          cache.pipe(
            Effect.flatMap((provider) => provider.resolve(target, source)),
          ),
      }),
    ),
  );
