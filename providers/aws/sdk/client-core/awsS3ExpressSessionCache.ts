import * as Cache from "effect/Cache";
import * as Clock from "effect/Clock";
import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import type { AwsCredentials } from "./awsClientConfig.js";
import { AwsRequestError, AwsServiceError } from "./awsClientModel.js";
import {
  AwsSessionCredentials,
  AwsSigningCredentials,
  credentialSessionTtl,
} from "./awsCredentialSession.js";

import type { S3ExpressSessionProvider } from "./awsS3ExpressSession.js";

class S3ExpressSessionKey extends Data.Class<{
  readonly bucket: string;
  readonly origin: string;
  readonly accessKeyId: AwsCredentials["accessKeyId"];
}> {}

/**
 * The makeS3ExpressSessionCache factory lets concurrent requests for the
 * same bucket, origin, and access key share a CreateSession call. A later
 * request can retry a failed exchange, and the cache renews expiring sessions.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/middleware-sdk-s3/src/submodules/s3/middleware-s3-express/classes/S3ExpressIdentityProviderImpl.ts (getS3ExpressIdentity)
 * @see ../../../../refs/effect/packages/effect/src/Cache.ts (makeWith and get)
 */
export const makeS3ExpressSessionCache = (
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
