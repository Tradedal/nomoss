import {
  AwsClientConfigurationError,
  AwsCredentialProvider,
  AwsCredentials,
  AwsProfile,
  AwsRegion,
  type AwsSharedProfile,
  AwsSharedProfiles,
} from "@nomoss/aws/config";
import { AwsArn, AwsServiceError } from "@nomoss/aws/model";
import { AssumeRoleRequest } from "@nomoss/aws/sts/schemas";
import {
  Array as Arr,
  Clock,
  Config,
  Effect,
  Exit,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import { credentialSessionTtl } from "../client-core/awsCredentialSession.js";
import { makeAwsAssumeRole } from "./awsAssumeRole.js";
import {
  awsCredentialExchangeClientLayer,
  awsCredentialExchangeRegion,
} from "./awsCredentialExchange.js";
import {
  AwsIdentityCenter,
  IdentityCenterProfile,
} from "./awsIdentityCenter.js";
import { awsSharedProfilesLayer } from "./awsSharedProfilesLayer.js";

/**
 * The staticCredentials schema requires both keys before an environment or
 * profile credential source can sign an AWS request.
 */
const staticCredentials = AwsCredentials.mapFields(Struct.omit(["expiration"]));

const setting = (name: string) => Config.option(Config.NonEmptyString(name));

/**
 * The profileRoleRequest schema checks the STS parameters from a shared
 * profile before the provider acquires credentials for its source.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveAssumeRoleCredentials.ts (AssumeRoleParams)
 * @see ../../../../refs/aws-api-models/models/sts/service/2011-06-15/sts-2011-06-15.json (AssumeRoleRequest)
 */
const profileRoleRequest = AssumeRoleRequest.mapFields((fields) => ({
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
 * Use the awsDefaultCredentialsLayer Layer to sign with environment keys or
 * a shared profile. A profile selected by the application or `AWS_PROFILE`
 * takes precedence. Role profiles can take credentials from another profile
 * or from the environment. Supply an HTTP client for STS and IAM Identity
 * Center exchanges. Sign in with the AWS CLI before using Identity Center.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-node/src/defaultProvider.ts (profile precedence)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect and provide)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cachedWithTTL)
 */
export const awsDefaultCredentialsLayer = Layer.effect(
  AwsCredentialProvider,
  Effect.gen(function* () {
    const profiles = yield* AwsSharedProfiles;
    const profile = yield* AwsProfile;
    const region = yield* AwsRegion;
    const identityCenter = yield* AwsIdentityCenter;
    const assumeRole = yield* makeAwsAssumeRole;

    /**
     * The resolveIdentityCenter operation uses the sign-in region to obtain
     * credentials for the account and role in the profile. For a named
     * session, the region comes from that session's entry.
     */
    const resolveIdentityCenter = Effect.fnUntraced(function* (
      source: typeof AwsSharedProfile.Type,
    ) {
      const { profile, session } = source;

      const signIn = Option.match(Option.fromUndefinedOr(profile.sso_session), {
        onNone: () => ({
          _tag: "Legacy",
          startUrl: profile.sso_start_url,
          region: profile.sso_region,
        }),
        onSome: (name) => ({
          _tag: "Named",
          name,
          region: Option.getOrUndefined(
            Option.map(session, (entry) => entry.sso_region),
          ),
        }),
      });

      const selection = yield* Schema.decodeUnknownEffect(
        IdentityCenterProfile,
      )({
        accountId: profile.sso_account_id,
        roleName: profile.sso_role_name,
        session: signIn,
      });

      return yield* identityCenter.resolveCredentials(selection);
    });

    /**
     * The readProfile operation resolves the named identity or fails before
     * the application sends a signed request. When profiles form a chain,
     * STS starts with the innermost source and assumes each role in order.
     *
     * @see ../../../../refs/aws-sdk-js-v3/packages/credential-providers/README.md (fromIni, profiles with source profiles or source providers)
     * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveProfileData.ts (static keys on subsequent hops)
     * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveAssumeRoleCredentials.ts (STS uses the role profile region when present)
     */
    const readProfile = Effect.fn("AwsDefaultCredentials.readProfile")(
      function* (
        name: string,
        environmentCredentials: Option.Option<AwsCredentials>,
        configuredRegion: Option.Option<string>,
        visited: ReadonlyArray<string> = [],
      ): Effect.fn.Return<AwsCredentials, AwsClientConfigurationError> {
        const shared = yield* profiles.read(name).pipe(
          Effect.mapError(
            () =>
              new AwsClientConfigurationError({
                message: `Could not read AWS profile "${name}". Check the shared AWS files.`,
              }),
          ),
        );
        const { profile } = shared;
        const credentials = Schema.decodeOption(staticCredentials)({
          accessKeyId: profile.aws_access_key_id,
          secretAccessKey: profile.aws_secret_access_key,
          sessionToken: profile.aws_session_token,
        });
        const staticSource = Option.filter(
          credentials,
          () => visited.length > 0 || profile.role_arn === undefined,
        );
        const identityCenterSource =
          profile.credential_process === undefined &&
          profile.web_identity_token_file === undefined &&
          (profile.sso_session !== undefined ||
            profile.sso_start_url !== undefined);

        return yield* Match.value({
          staticSource,
          identityCenterSource,
          cyclic: visited.includes(name),
          roleArn: Option.getOrUndefined(Record.get(profile, "role_arn")),
          useEnvironment: profile.credential_source === "Environment",
        }).pipe(
          Match.when({ staticSource: { _tag: "Some" } }, ({ staticSource }) =>
            Effect.succeed(staticSource.value),
          ),
          Match.when({ cyclic: true }, () =>
            Effect.fail(
              new AwsClientConfigurationError({
                message: `AWS profile "${name}" appears twice in the source_profile chain.`,
              }),
            ),
          ),
          Match.when({ roleArn: Match.defined }, ({ roleArn }) =>
            Effect.gen(function* () {
              const now = yield* Clock.currentTimeMillis;
              const request = yield* Schema.decodeUnknownEffect(
                profileRoleRequest,
              )(
                Record.filter(
                  {
                    RoleArn: roleArn,
                    RoleSessionName: Record.get(
                      profile,
                      "role_session_name",
                    ).pipe(Option.getOrElse(() => `nomoss-${now}`)),
                    ExternalId: profile.external_id,
                    DurationSeconds: profile.duration_seconds,
                  },
                  Predicate.isNotUndefined,
                ),
              ).pipe(
                Effect.mapError(
                  () =>
                    new AwsClientConfigurationError({
                      message: `AWS role profile "${name}" contains invalid STS request settings.`,
                    }),
                ),
              );
              const roleRegion = yield* Schema.decodeUnknownEffect(
                awsCredentialExchangeRegion,
              )(
                Record.get(profile, "region").pipe(
                  Option.orElse(() => configuredRegion),
                  Option.getOrUndefined,
                ),
              ).pipe(
                Effect.mapError(
                  () =>
                    new AwsClientConfigurationError({
                      message: `AWS role profile "${name}" needs a valid AWS region.`,
                    }),
                ),
              );

              const source = yield* Match.value({
                source_profile: Option.getOrUndefined(
                  Record.get(profile, "source_profile"),
                ),
                credential_source: Option.getOrUndefined(
                  Record.get(profile, "credential_source"),
                ),
                interactiveSource:
                  profile.web_identity_token_file !== undefined ||
                  profile.mfa_serial !== undefined,
              }).pipe(
                Match.when({ interactiveSource: true }, () =>
                  Effect.fail(
                    new AwsClientConfigurationError({
                      message: `AWS role profile "${name}" requires a separate credential provider for web identity or MFA.`,
                    }),
                  ),
                ),
                Match.when(
                  {
                    source_profile: Match.defined,
                    credential_source: undefined,
                  },
                  ({ source_profile }) =>
                    readProfile(
                      source_profile,
                      environmentCredentials,
                      Option.some(roleRegion),
                      Arr.append(visited, name),
                    ),
                ),
                Match.when(
                  {
                    source_profile: undefined,
                    credential_source: "Environment",
                  },
                  () =>
                    Effect.fromOption(
                      environmentCredentials,
                      () =>
                        new AwsClientConfigurationError({
                          message: `AWS role profile "${name}" requires AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY.`,
                        }),
                    ),
                ),
                Match.orElse(() =>
                  Effect.fail(
                    new AwsClientConfigurationError({
                      message: `AWS role profile "${name}" requires either source_profile or credential_source = Environment.`,
                    }),
                  ),
                ),
              );

              return yield* assumeRole(roleRegion, request, {
                resolveCredentials: () => Effect.succeed(source),
              }).pipe(
                Effect.mapError((error) =>
                  Match.value(error).pipe(
                    Match.when(
                      AwsServiceError.hasCode(
                        "AccessDenied",
                        "AccessDeniedException",
                      ),
                      () =>
                        new AwsClientConfigurationError({
                          message: `AWS STS denied role assumption for profile "${name}". Check the role trust policy and the source principal's sts:AssumeRole permission.`,
                        }),
                    ),
                    Match.orElse(
                      () =>
                        new AwsClientConfigurationError({
                          message: `AWS STS could not issue credentials for profile "${name}". Check its source credentials, role trust policy, and region.`,
                        }),
                    ),
                  ),
                ),
              );
            }),
          ),
          Match.when({ useEnvironment: true }, () =>
            Effect.fromOption(
              Option.filter(environmentCredentials, () => visited.length > 0),
              () =>
                new AwsClientConfigurationError({
                  message: `AWS profile "${name}" did not supply its environment credential source.`,
                }),
            ),
          ),
          Match.when({ identityCenterSource: true }, () =>
            resolveIdentityCenter(shared).pipe(
              Effect.mapError(
                () =>
                  new AwsClientConfigurationError({
                    message: `IAM Identity Center credentials for AWS profile "${name}" are unavailable. Sign in again with the AWS CLI.`,
                  }),
              ),
            ),
          ),
          Match.orElse(() =>
            Effect.fail(
              new AwsClientConfigurationError({
                message: `AWS profile "${name}" did not supply credentials. Check the selected profile and its credential source.`,
              }),
            ),
          ),
        );
      },
    );

    /**
     * The discoverCredentials operation can use a Lambda execution role's
     * environment keys when neither the application nor `AWS_PROFILE`
     * selects a profile. An incomplete key pair falls back to the default
     * profile.
     */
    const discoverCredentials = Effect.fnUntraced(function* () {
      const env = yield* Config.all({
        profile: setting("AWS_PROFILE"),
        region: setting("AWS_REGION"),
        accessKeyId: setting("AWS_ACCESS_KEY_ID"),
        secretAccessKey: setting("AWS_SECRET_ACCESS_KEY"),
        sessionToken: setting("AWS_SESSION_TOKEN"),
      });

      const selectedProfile = Option.orElse(profile, () => env.profile);
      const configuredRegion = Option.orElse(region, () => env.region);

      const environmentCredentials = Schema.decodeUnknownOption(
        staticCredentials,
      )({
        accessKeyId: Option.getOrUndefined(env.accessKeyId),
        secretAccessKey: Option.getOrUndefined(env.secretAccessKey),
        sessionToken: Option.getOrUndefined(env.sessionToken),
      });

      return yield* Option.match(selectedProfile, {
        onSome: (name) =>
          readProfile(name, environmentCredentials, configuredRegion),
        onNone: () =>
          Option.match(environmentCredentials, {
            onSome: Effect.succeed,
            onNone: () =>
              readProfile("default", environmentCredentials, configuredRegion),
          }),
      });
    });

    /**
     * The acquireSession operation rejects credentials already due for
     * renewal. The signing cache uses the returned lifetime to decide when
     * to ask for credentials again.
     */
    const acquireSession = Effect.fnUntraced(function* () {
      const credentials = yield* discoverCredentials();

      const now = yield* Clock.currentTimeMillis;
      const ttl = credentialSessionTtl(credentials, now);

      return yield* Effect.succeed({ credentials, ttl }).pipe(
        Effect.filterOrFail(
          ({ ttl }) => ttl > 0,
          () =>
            new AwsClientConfigurationError({
              message: "The selected AWS profile returned an expired session.",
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
     * Concurrent signing attempts share credential acquisition through the
     * resolveCredentials service method. A failure tells callers to check
     * the selected profile or sign in again without revealing any keys.
     */
    const resolveCredentials = Effect.fn(
      "AwsDefaultCredentials.resolveCredentials",
    )(
      () => session.pipe(Effect.map(({ credentials }) => credentials)),
      Effect.mapError((error) =>
        Match.value(error).pipe(
          Match.tag("AwsClientConfigurationError", (failure) => failure),
          Match.orElse(
            () =>
              new AwsClientConfigurationError({
                message:
                  "AWS credentials are unavailable. Check the AWS environment settings.",
              }),
          ),
        ),
      ),
    );

    return { resolveCredentials };
  }),
).pipe(
  Layer.provide(AwsIdentityCenter.layer),
  Layer.provide(awsCredentialExchangeClientLayer),
  Layer.provide(awsSharedProfilesLayer),
  Layer.provide(Digest.layerWebCrypto),
);
