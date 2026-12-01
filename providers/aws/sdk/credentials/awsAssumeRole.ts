import {
  AwsClientConfigurationError,
  AwsCredentialProvider,
  type AwsCredentials,
  AwsRegion,
} from "@nomoss/aws/config";
import { AwsArn, AwsRegionName } from "@nomoss/aws/model";
import { makeSTSClient } from "@nomoss/aws/sts";
import type { AssumeRoleRequest } from "@nomoss/aws/sts/schemas";
import { Clock, Effect, Exit, Layer, Option, Schema } from "effect";
import { FetchHttpClient } from "effect/http";
import {
  AwsSessionCredentials,
  credentialSessionTtl,
} from "../client-core/awsCredentialSession.js";
import { awsCredentialExchangeClientLayer } from "./awsCredentialExchange.js";

export { AwsSessionCredentials as AwsStsCredentials };

/**
 * The makeAwsAssumeRole effect supplies the same STS exchange to profile
 * resolution and to applications that select a role in code. Each call
 * supplies the source provider used to sign the exchange, including retries.
 *
 * @see ../../../../refs/aws-api-models/models/sts/service/2011-06-15/sts-2011-06-15.json (AssumeRole)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (provideService)
 */
export const makeAwsAssumeRole = Effect.gen(function* () {
  const sts = yield* makeSTSClient;

  return Effect.fnUntraced(
    function* (
      _region: AwsRegionName,
      request: AssumeRoleRequest & { readonly RoleArn: AwsArn },
      _source: AwsCredentialProvider["Service"],
    ) {
      const response = yield* sts.assumeRole(request);

      return yield* Schema.decodeUnknownEffect(AwsSessionCredentials)(
        response.Credentials,
      );
    },
    (effect, region, _request, source) =>
      effect.pipe(
        Effect.provideService(AwsRegion, Option.some(region)),
        Effect.provideService(AwsCredentialProvider, source),
        Effect.provideService(FetchHttpClient.RequestInit, {
          redirect: "error",
        }),
        Effect.withTracerEnabled(false),
      ),
  );
});

/**
 * The awsAssumeRoleCredentialsLayer Layer lets an application sign AWS
 * requests as the role selected in its STS request. Supply an
 * AwsCredentialProvider for the source principal. STS uses that principal
 * for each exchange, including renewals. Callers sharing this Layer share
 * the resulting session.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages/credential-providers/README.md (fromTemporaryCredentials)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cachedWithTTL)
 */
export const awsAssumeRoleCredentialsLayer = (
  region: string,
  request: AssumeRoleRequest,
) =>
  Layer.effect(
    AwsCredentialProvider,
    Effect.gen(function* () {
      const assumeRole = yield* makeAwsAssumeRole;
      const source = yield* AwsCredentialProvider;

      const configuredRegion =
        yield* Schema.decodeEffect(AwsRegionName)(region);
      const RoleArn = yield* Schema.decodeUnknownEffect(AwsArn)(
        request.RoleArn,
      );

      /**
       * The acquireSession operation accepts only a current STS session.
       * It calculates how long requests can reuse it before another exchange.
       */
      const acquireSession = Effect.fnUntraced(function* () {
        const credentials: AwsCredentials = yield* assumeRole(
          configuredRegion,
          { ...request, RoleArn },
          source,
        );

        const now = yield* Clock.currentTimeMillis;
        const ttl = credentialSessionTtl(credentials, now);

        return yield* Effect.succeed({ credentials, ttl }).pipe(
          Effect.filterOrFail(
            ({ ttl }) => ttl > 0,
            () =>
              new AwsClientConfigurationError({
                message: "AWS STS returned an expired session.",
              }),
          ),
        );
      });

      const session = yield* acquireSession().pipe(
        Effect.cachedWithTTL(
          Exit.match({ onSuccess: ({ ttl }) => ttl, onFailure: () => 0 }),
        ),
      );

      /**
       * The resolveCredentials service method returns the credentials for
       * the requested role. It shares renewal with other callers and
       * reports an exchange failure without exposing STS input or output.
       */
      const resolveCredentials = Effect.fn("AwsAssumeRole.resolveCredentials")(
        () => session.pipe(Effect.map(({ credentials }) => credentials)),
        Effect.mapError(
          () =>
            new AwsClientConfigurationError({
              message:
                "AWS STS could not issue current credentials. Check the source credentials, role trust policy, and STS region.",
            }),
        ),
      );

      return { resolveCredentials };
    }),
  ).pipe(Layer.provide(awsCredentialExchangeClientLayer));
