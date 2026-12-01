import { Context, Option, Schema } from "effect";
import { AwsCredentials, AwsSessionToken } from "./awsClientConfig.js";

/**
 * STS and S3 CreateSession return an expiration and session token with each
 * key. The expiration determines when the provider must obtain a new session.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (SessionCredentials)
 */
export const AwsSessionCredentials = AwsCredentials.mapFields((fields) => ({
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
 * The credentialSessionTtl function leaves time to renew credentials before
 * AWS rejects the session. Short sessions remain reusable for half their
 * remaining lifetime. Static credentials are read again after one minute
 * so a provider can pick up keys rotated outside the application.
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
