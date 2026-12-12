import { makeAssumeRole } from "@nomoss/aws-sdk/sts";
import { AssumeRoleRequest } from "@nomoss/aws-sdk/sts/schemas";
import {
  AwsClientConfigurationError,
  AwsCredentialProvider,
  type AwsCredentials,
  AwsRegion,
} from "@nomoss/aws-sdk-core/config";
import {
  AwsSessionCredentials,
  cacheCredentialSession,
} from "@nomoss/aws-sdk-core/credential-session";
import { AwsArn, AwsRegionName } from "@nomoss/aws-sdk-core/model";
import * as Context from "effect/Context";
import {
  fn,
  fnUntraced,
  gen,
  mapError,
  provideService,
  withTracerEnabled,
} from "effect/Effect";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import { effect as effectLayer, provide as provideLayer } from "effect/Layer";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import { awsCredentialExchangeClientLayer } from "./awsCredentialExchange.js";

export { awsCredentialExchangeRegion } from "./awsCredentialExchange.js";

/**
 * Shared profiles encode duration as text. Validate it and the remaining STS
 * request fields before acquiring source credentials for the exchange.
 *
 * @see ../../../../refs/aws-api-models/models/sts/service/2011-06-15/sts-2011-06-15.json (AssumeRoleRequest)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (mapFields and decodeTo)
 */
export const awsProfileRoleRequest = AssumeRoleRequest.mapFields((fields) => ({
  RoleArn: AwsArn,
  RoleSessionName: fields.RoleSessionName,
  ExternalId: fields.ExternalId,
  DurationSeconds: Schema.optionalKey(
    Schema.FiniteFromString.pipe(
      Schema.decodeTo(fields.DurationSeconds.schema.check(Schema.isInt())),
    ),
  ),
}));

/**
 * Each exchange uses the source credentials supplied by its caller.
 * An enclosing role can therefore sign with the session issued for its
 * source role.
 *
 * @see ../../../../refs/aws-api-models/models/sts/service/2011-06-15/sts-2011-06-15.json (AssumeRole)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (provideService)
 */
const makeAwsAssumeRole = gen(function* () {
  const call = yield* makeAssumeRole();

  const assumeRole = fnUntraced(
    function* (
      _region: AwsRegionName,
      request: AssumeRoleRequest & { readonly RoleArn: AwsArn },
      _source: AwsCredentialProvider["Service"],
    ) {
      const response = yield* call(request);

      const credentials: AwsCredentials = yield* Schema.decodeUnknownEffect(
        AwsSessionCredentials,
      )(response.Credentials);

      return credentials;
    },
    (effect, region, _request, source) =>
      effect.pipe(
        provideService(AwsRegion, Option.some(region)),
        provideService(AwsCredentialProvider, source),
        provideService(FetchHttpClient.RequestInit, {
          redirect: "error",
        }),
        withTracerEnabled(false),
      ),
  );

  return { assumeRole };
});

export class AwsAssumeRole extends Context.Service<AwsAssumeRole>()(
  "@nomoss/aws-credentials/awsAssumeRole",
  { make: makeAwsAssumeRole },
) {
  static readonly layer = effectLayer(AwsAssumeRole, AwsAssumeRole.make).pipe(
    provideLayer(awsCredentialExchangeClientLayer),
  );
}

/**
 * Supply the source principal through AwsCredentialProvider. STS uses those
 * credentials for exchanges and renewals. Callers sharing the Layer can
 * sign with the same role session.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages/credential-providers/README.md (fromTemporaryCredentials)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cachedWithTTL)
 */
export const awsAssumeRoleCredentialsLayer = (
  region: string,
  request: typeof AssumeRoleRequest.Type,
) =>
  effectLayer(
    AwsCredentialProvider,
    gen(function* () {
      const { assumeRole } = yield* AwsAssumeRole;
      const source = yield* AwsCredentialProvider;

      const configuredRegion =
        yield* Schema.decodeEffect(AwsRegionName)(region);
      const RoleArn = yield* Schema.decodeUnknownEffect(AwsArn)(
        request.RoleArn,
      );

      const session = yield* cacheCredentialSession(
        assumeRole(configuredRegion, { ...request, RoleArn }, source),
      );

      /**
       * The resolveCredentials service method returns the credentials for
       * the requested role. It shares renewal with other callers and
       * reports an exchange failure without exposing STS input or output.
       */
      const resolveCredentials = fn("AwsAssumeRole.resolveCredentials")(
        () => session,
        mapError(
          () =>
            new AwsClientConfigurationError({
              message:
                "AWS STS could not issue current credentials. Check the source credentials, role trust policy, and STS region.",
            }),
        ),
      );

      return { resolveCredentials };
    }),
  ).pipe(provideLayer(AwsAssumeRole.layer));
