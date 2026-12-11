import * as Clock from "effect/Clock";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import { flow } from "effect/Function";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import {
  AwsClientConfigurationError,
  AwsCredentials,
  AwsSessionToken,
} from "./awsClientConfig.js";

/**
 * STS and S3 CreateSession return an expiration and session token with each
 * key. The expiration determines when the provider must obtain a new session.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (SessionCredentials)
 */
export const AwsSessionCredentials =
  /* @__PURE__ */ /* @__PURE__ */ AwsCredentials.mapFields((fields) => ({
    ...fields,
    sessionToken: AwsSessionToken,
    expiration: Schema.DateFromString,
  })).pipe(
    Schema.encodeKeys({
      accessKeyId: "AccessKeyId",
      secretAccessKey: "SecretAccessKey",
      sessionToken: "SessionToken",
      expiration: "Expiration",
    }),
  );

/**
 * A credential exchange can use the same principal that requested it, even
 * if the configured provider rotates credentials while the exchange runs.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Reference)
 */
export const AwsSigningCredentials = Context.Reference<
  Option.Option<AwsCredentials>
>("@nomoss/aws/signing-credentials", { defaultValue: Option.none });

/**
 * Short sessions remain reusable for half their remaining lifetime so
 * callers can renew them before expiration. Static keys are read again
 * after one minute to pick up changes made outside the application.
 */
export const credentialSessionTtl = (
  credentials: AwsCredentials,
  now: number,
) =>
  Option.fromUndefinedOr(credentials.expiration).pipe(
    Option.map((expiration) => expiration.getTime() - now),
    Option.map((remaining) =>
      Math.max(0, remaining - Math.min(remaining / 2, 300_000)),
    ),
    Option.getOrElse(() => 60_000),
  );

/**
 * Concurrent signers share one acquisition, and failed acquisitions can be
 * retried on the next request. A provider that returns an expired session
 * fails before its credentials are used to sign.
 *
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cachedWithTTL)
 */
export const cacheCredentialSession = /* @__PURE__ */ flow(
  Effect.flatMap((credentials: AwsCredentials) =>
    Clock.currentTimeMillis.pipe(
      Effect.map((now) => ({
        credentials,
        ttl: credentialSessionTtl(credentials, now),
      })),
      Effect.filterOrFail(
        ({ ttl }) => ttl > 0,
        () =>
          new AwsClientConfigurationError({
            message:
              "The selected AWS credential source returned an expired session.",
          }),
      ),
    ),
  ),
  (session) =>
    Effect.cachedWithTTL(
      session,
      Exit.match({ onSuccess: ({ ttl }) => ttl, onFailure: () => 0 }),
    ).pipe(
      Effect.map((cachedSession) =>
        cachedSession.pipe(Effect.map(({ credentials }) => credentials)),
      ),
    ),
);
