import {
  Cache,
  Clock,
  Context,
  Data,
  Effect,
  Exit,
  Match,
  Option,
  Schema,
} from "effect";
import type { AwsCredentials } from "./awsClientConfig.js";
import { AwsRequestError, AwsServiceError } from "./awsClientModel.js";
import {
  AwsSessionCredentials,
  AwsSigningCredentials,
  credentialSessionTtl,
} from "./awsCredentialSession.js";

class S3ExpressSessionKey extends Data.Class<{
  readonly bucket: string;
  readonly origin: string;
  readonly accessKeyId: AwsCredentials["accessKeyId"];
}> {}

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
>("@nomoss/aws/s3-express-sessions", { defaultValue: Option.none });

/**
 * Concurrent requests for the same bucket, origin, and AWS access key share
 * a CreateSession call. A failed exchange is eligible to run again on the
 * next request, and a session is renewed before its expiration.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/middleware-sdk-s3/src/submodules/s3/middleware-s3-express/classes/S3ExpressIdentityProviderImpl.ts (getS3ExpressIdentity)
 * @see ../../../../refs/effect/packages/effect/src/Cache.ts (makeWith and get)
 */
export const makeS3ExpressSessions = (
  createSession: (input: {
    readonly Bucket: string;
  }) => Effect.Effect<
    { readonly Credentials: typeof AwsSessionCredentials.Encoded },
    Error
  >,
) =>
  Cache.makeWith(
    Effect.fnUntraced(function* ({ bucket }: S3ExpressSessionKey) {
      const { Credentials } = yield* createSession({ Bucket: bucket }).pipe(
        Effect.mapError((error) =>
          Match.value(error).pipe(
            Match.when(Match.instanceOf(AwsServiceError), (error) => error),
            Match.orElse(
              () =>
                new AwsRequestError({
                  message:
                    "S3 CreateSession could not obtain credentials for the directory bucket",
                }),
            ),
          ),
        ),
      );
      const credentials = yield* Schema.decodeEffect(AwsSessionCredentials)(
        Credentials,
      ).pipe(
        Effect.mapError(
          () =>
            new AwsRequestError({
              message: "S3 CreateSession returned invalid credentials",
            }),
        ),
      );
      const now = yield* Clock.currentTimeMillis;
      const ttl = credentialSessionTtl(credentials, now);

      return yield* Effect.succeed({ credentials, ttl }).pipe(
        Effect.filterOrFail(
          ({ ttl }) => ttl > 0,
          () =>
            new AwsRequestError({
              message: "S3 CreateSession returned expired credentials",
            }),
        ),
      );
    }),
    {
      capacity: 100,
      timeToLive: Exit.match({
        onSuccess: ({ ttl }) => ttl,
        onFailure: () => 0,
      }),
    },
  ).pipe(
    Effect.map(
      (cache): S3ExpressSessionProvider => ({
        resolve: (target, source) =>
          Cache.get(
            cache,
            new S3ExpressSessionKey({
              ...target,
              accessKeyId: source.accessKeyId,
            }),
          ).pipe(
            Effect.provideService(AwsSigningCredentials, Option.some(source)),
            Effect.map(({ credentials }) => credentials),
          ),
      }),
    ),
  );
