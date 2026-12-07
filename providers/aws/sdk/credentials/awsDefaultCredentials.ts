import { NodeChildProcessSpawner } from "@effect/platform-node-shared";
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
  Data,
  Effect,
  Exit,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Result,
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
import { AwsLoginCredentials } from "./awsLoginCredentials.js";
import { makeAwsProcessCredentials } from "./awsProcessCredentials.js";
import { awsSharedProfilesLayer } from "./awsSharedProfilesLayer.js";
import { AwsWorkloadCredentials } from "./awsWorkloadCredentials.js";

/**
 * The staticCredentials schema requires both keys before an environment or
 * profile credential source can sign an AWS request.
 */
const staticCredentials = AwsCredentials.mapFields(Struct.omit(["expiration"]));

const setting = (name: string) => Config.option(Config.NonEmptyString(name));

type SharedProfile = typeof AwsSharedProfile.Type;

type ProfileCredentialSettings = Partial<
  Pick<
    SharedProfile["profile"],
    | "aws_access_key_id"
    | "aws_secret_access_key"
    | "aws_session_token"
    | "credential_process"
    | "credential_source"
    | "login_session"
    | "role_arn"
    | "source_profile"
    | "sso_session"
    | "sso_start_url"
    | "web_identity_token_file"
  >
>;

type ProfileLookup = Data.TaggedEnum<{
  Named: { readonly name: string };
  Default: { readonly name: "default" };
  Source: { readonly name: string; readonly visited: ReadonlyArray<string> };
}>;
const ProfileLookup = Data.taggedEnum<ProfileLookup>();

type ProfileCredentialSource = Data.TaggedEnum<{
  Static: { readonly credentials: AwsCredentials };
  WebIdentity: { readonly tokenFile: string };
  Role: { readonly roleArn: string };
  Provider: { readonly provider: string };
  Process: { readonly command: string };
  IdentityCenter: Record<never, never>;
  Login: { readonly session: string };
  Workload: Record<never, never>;
}>;
const ProfileCredentialSource = Data.taggedEnum<ProfileCredentialSource>();

/**
 * A selected profile with `role_arn` gives the role precedence over static
 * keys. A profile reached through `source_profile` can supply its static
 * keys first or name a `credential_source` without a role of its own.
 * Either source can sign the enclosing profile's role request directly.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveProfileData.ts (source profile precedence)
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveAssumeRoleCredentials.ts (isCredentialSourceWithoutRoleArn)
 * @see ../../../../refs/effect/packages/effect/src/Data.ts (taggedEnum)
 */
const selectProfileCredentialSource = (
  lookup: ProfileLookup,
  profile: ProfileCredentialSettings,
): Result.Result<ProfileCredentialSource, AwsClientConfigurationError> => {
  const keys = Schema.decodeUnknownOption(staticCredentials)({
    accessKeyId: profile.aws_access_key_id,
    secretAccessKey: profile.aws_secret_access_key,
    sessionToken: profile.aws_session_token,
  }).pipe(
    Option.filter(
      () => lookup._tag === "Source" || profile.role_arn === undefined,
    ),
  );

  return Option.match(keys, {
    onSome: (credentials) =>
      Result.succeed(ProfileCredentialSource.Static({ credentials })),
    onNone: () =>
      Match.value(profile).pipe(
        Match.when(
          () =>
            lookup._tag === "Source" && lookup.visited.includes(lookup.name),
          () =>
            Result.fail(
              new AwsClientConfigurationError({
                message: `AWS profile "${lookup.name}" appears twice in the source_profile chain.`,
              }),
            ),
        ),
        Match.when(
          (profile) =>
            profile.web_identity_token_file !== undefined &&
            (profile.source_profile !== undefined ||
              profile.credential_source !== undefined),
          () =>
            Result.fail(
              new AwsClientConfigurationError({
                message: `AWS profile "${lookup.name}" must choose one source for its role.`,
              }),
            ),
        ),
        Match.when({ web_identity_token_file: Match.string }, (profile) =>
          Result.succeed(
            ProfileCredentialSource.WebIdentity({
              tokenFile: profile.web_identity_token_file,
            }),
          ),
        ),
        Match.when({ role_arn: Match.string }, (profile) =>
          Result.succeed(
            ProfileCredentialSource.Role({ roleArn: profile.role_arn }),
          ),
        ),
        Match.when(
          (
            profile,
          ): profile is ProfileCredentialSettings & {
            readonly credential_source: string;
          } =>
            lookup._tag === "Source" &&
            profile.source_profile === undefined &&
            profile.credential_source !== undefined,
          ({ credential_source }) =>
            Result.succeed(
              ProfileCredentialSource.Provider({ provider: credential_source }),
            ),
        ),
        Match.when({ credential_process: Match.string }, (profile) =>
          Result.succeed(
            ProfileCredentialSource.Process({
              command: profile.credential_process,
            }),
          ),
        ),
        Match.whenOr(
          { sso_session: Match.string },
          { sso_start_url: Match.string },
          () => Result.succeed(ProfileCredentialSource.IdentityCenter()),
        ),
        Match.when({ login_session: Match.string }, (profile) =>
          Result.succeed(
            ProfileCredentialSource.Login({ session: profile.login_session }),
          ),
        ),
        Match.when(
          (profile) =>
            lookup._tag === "Default" &&
            profile.aws_access_key_id === undefined &&
            profile.aws_secret_access_key === undefined &&
            profile.credential_source === undefined &&
            profile.source_profile === undefined,
          () => Result.succeed(ProfileCredentialSource.Workload()),
        ),
        Match.orElse(() =>
          Result.fail(
            new AwsClientConfigurationError({
              message: `AWS profile "${lookup.name}" did not supply credentials. Check the selected profile and its credential source.`,
            }),
          ),
        ),
      ),
  });
};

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
 * takes precedence. An unselected workload can obtain credentials through
 * web identity, ECS, or EC2. Supply an HTTP client for temporary sessions.
 * Sign in with the AWS CLI before using Identity Center.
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
    const workload = yield* AwsWorkloadCredentials;
    const login = yield* AwsLoginCredentials;
    const resolveProcessCredentials = yield* makeAwsProcessCredentials;

    /**
     * The resolveCredentialSource operation uses the source named by a role
     * profile. Failure leaves that role without a session.
     *
     * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveCredentialSource.ts (source providers)
     */
    const resolveCredentialSource = Effect.fn(
      "AwsDefaultCredentials.resolveCredentialSource",
    )(function* (
      name: string,
      source: string,
      environmentCredentials: Option.Option<AwsCredentials>,
    ) {
      const credentials = yield* Match.value(source).pipe(
        Match.when("Environment", () => Effect.succeed(environmentCredentials)),
        Match.when("EcsContainer", workload.resolveContainer),
        Match.when("Ec2InstanceMetadata", () =>
          workload.resolveInstance().pipe(Effect.asSome),
        ),
        Match.orElse(() =>
          Effect.fail(
            new AwsClientConfigurationError({
              message: `AWS role profile "${name}" requires credential_source to be Environment, EcsContainer, or Ec2InstanceMetadata.`,
            }),
          ),
        ),
      );

      return yield* Effect.fromOption(
        credentials,
        () =>
          new AwsClientConfigurationError({
            message: `AWS role profile "${name}" did not obtain credentials from its configured source. Check the environment keys or ECS task credential URL.`,
          }),
      );
    });

    /**
     * The discoverWorkload operation selects the source for an application
     * without environment keys or credentials in its implicit profile.
     *
     * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-node/src/defaultProvider.ts (provider order)
     * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-node/src/remoteProvider.ts (container configuration)
     */
    const discoverWorkload = Effect.fnUntraced(function* (
      region: Option.Option<string>,
    ) {
      const settings = yield* Config.all({
        tokenFile: setting("AWS_WEB_IDENTITY_TOKEN_FILE"),
        roleArn: setting("AWS_ROLE_ARN"),
        sessionName: setting("AWS_ROLE_SESSION_NAME"),
      }).pipe(
        Effect.mapError(
          () =>
            new AwsClientConfigurationError({
              message: "Check the AWS web identity environment settings.",
            }),
        ),
      );

      return yield* Option.match(settings.tokenFile, {
        onSome: (tokenFile) =>
          workload.resolveWebIdentity({
            tokenFile,
            roleArn: settings.roleArn,
            sessionName: settings.sessionName,
            region,
          }),
        onNone: workload.resolveMetadata,
      });
    });

    /**
     * The resolveIdentityCenter operation uses the sign-in region to obtain
     * credentials for the account and role in the profile. For a named
     * session, the region comes from that session's entry.
     */
    const resolveIdentityCenter = Effect.fnUntraced(function* (
      profile: SharedProfile["profile"],
      session: SharedProfile["session"],
    ) {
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
     * Validate the role's STS request and region before resolving its source
     * credentials. An invalid request fails before any role in the source
     * chain is assumed.
     *
     * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveAssumeRoleCredentials.ts (source credentials and the STS region)
     * @see ../../../../refs/effect/packages/effect/src/Match.ts (when)
     */
    const resolveProfileRole = Effect.fnUntraced(function* (
      lookup: ProfileLookup,
      profile: SharedProfile["profile"],
      roleArn: string,
      profileRegion: Option.Option<string>,
      environmentCredentials: Option.Option<AwsCredentials>,
    ) {
      const { name } = lookup;

      const request = yield* Clock.currentTimeMillis.pipe(
        Effect.flatMap((now) =>
          Schema.decodeUnknownEffect(profileRoleRequest)(
            Record.filter(
              {
                RoleArn: roleArn,
                RoleSessionName: profile.role_session_name ?? `nomoss-${now}`,
                ExternalId: profile.external_id,
                DurationSeconds: profile.duration_seconds,
              },
              Predicate.isNotUndefined,
            ),
          ),
        ),
        Effect.mapError(
          () =>
            new AwsClientConfigurationError({
              message: `AWS role profile "${name}" contains invalid STS request settings.`,
            }),
        ),
      );

      const roleRegion = yield* Schema.decodeUnknownEffect(
        awsCredentialExchangeRegion,
      )(Option.getOrUndefined(profileRegion)).pipe(
        Effect.mapError(
          () =>
            new AwsClientConfigurationError({
              message: `AWS role profile "${name}" needs a valid AWS region.`,
            }),
        ),
      );

      yield* Effect.fail(
        new AwsClientConfigurationError({
          message: `AWS role profile "${name}" requires a separate credential provider for MFA.`,
        }),
      ).pipe(Effect.when(Effect.succeed(profile.mfa_serial !== undefined)));

      const source = yield* Match.value([
        Record.get(profile, "source_profile"),
        Record.get(profile, "credential_source"),
      ]).pipe(
        Match.when([{ _tag: "Some" }, { _tag: "None" }], ([sourceProfile]) => {
          const visited = Match.value(lookup).pipe(
            Match.tag("Source", ({ visited }) => Arr.append(visited, name)),
            Match.orElse(() => [name]),
          );

          return readProfile(
            ProfileLookup.Source({
              name: sourceProfile.value,
              visited,
            }),
            environmentCredentials,
            Option.some(roleRegion),
          );
        }),
        Match.when([{ _tag: "None" }, { _tag: "Some" }], ([, provider]) =>
          resolveCredentialSource(name, provider.value, environmentCredentials),
        ),
        Match.orElse(() =>
          Effect.fail(
            new AwsClientConfigurationError({
              message: `AWS role profile "${name}" requires either source_profile or credential_source.`,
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
              AwsServiceError.hasCode("AccessDenied", "AccessDeniedException"),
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
    });

    /**
     * The automatic default lookup can use workload credentials when its
     * profile supplies no credential settings. For a role with a
     * `source_profile`, Nomoss resolves the source credentials before sending
     * `AssumeRole`. When the source requires its own `AssumeRole` request, the
     * resulting session signs the request for the enclosing role.
     *
     * @see ../../../../refs/aws-sdk-js-v3/packages/credential-providers/README.md (fromIni and profiles with source profiles)
     * @see ../../../../refs/effect/packages/effect/src/Match.ts (valueTags)
     * @see ../../../../refs/effect/packages/effect/src/internal/glob.ts (recursive directory generator with Effect.fn.Return)
     */
    const readProfile = Effect.fn("AwsDefaultCredentials.readProfile")(
      function* (
        lookup: ProfileLookup,
        environmentCredentials: Option.Option<AwsCredentials>,
        configuredRegion: Option.Option<string>,
      ): Effect.fn.Return<AwsCredentials, AwsClientConfigurationError> {
        const { name } = lookup;
        const { profile, session } = yield* profiles.read(name).pipe(
          Effect.mapError(
            () =>
              new AwsClientConfigurationError({
                message: `Could not read AWS profile "${name}". Check the shared AWS files.`,
              }),
          ),
        );

        const source = yield* Effect.fromResult(
          selectProfileCredentialSource(lookup, profile),
        );
        const profileRegion = Option.orElse(
          Record.get(profile, "region"),
          () => configuredRegion,
        );

        return yield* Match.valueTags(source, {
          Static: ({ credentials }) => Effect.succeed(credentials),
          WebIdentity: ({ tokenFile }) =>
            workload
              .resolveWebIdentity({
                tokenFile,
                roleArn: Record.get(profile, "role_arn"),
                sessionName: Record.get(profile, "role_session_name"),
                region: profileRegion,
              })
              .pipe(
                Effect.mapError(
                  () =>
                    new AwsClientConfigurationError({
                      message: `AWS web identity credentials for profile "${name}" are unavailable. Check the token file, role trust policy, region, and credential source settings.`,
                    }),
                ),
              ),
          Role: ({ roleArn }) =>
            resolveProfileRole(
              lookup,
              profile,
              roleArn,
              profileRegion,
              environmentCredentials,
            ),
          Provider: ({ provider }) =>
            resolveCredentialSource(name, provider, environmentCredentials),
          Process: ({ command }) => resolveProcessCredentials(name, command),
          IdentityCenter: () =>
            resolveIdentityCenter(profile, session).pipe(
              Effect.mapError(
                () =>
                  new AwsClientConfigurationError({
                    message: `IAM Identity Center credentials for AWS profile "${name}" are unavailable. Sign in again with the AWS CLI.`,
                  }),
              ),
            ),
          Login: ({ session }) =>
            login.resolveCredentials(name, session, profileRegion),
          Workload: () =>
            discoverWorkload(
              Option.orElse(configuredRegion, () =>
                Record.get(profile, "region"),
              ),
            ),
        });
      },
    );

    /**
     * The discoverCredentials operation can use a Lambda execution role's
     * environment keys when neither the application nor `AWS_PROFILE`
     * selects a profile. A complete environment key pair takes precedence
     * over the default profile and workload credential discovery.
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
          readProfile(
            ProfileLookup.Named({ name }),
            environmentCredentials,
            configuredRegion,
          ),
        onNone: () =>
          Option.match(environmentCredentials, {
            onSome: Effect.succeed,
            onNone: () =>
              readProfile(
                ProfileLookup.Default({ name: "default" }),
                environmentCredentials,
                configuredRegion,
              ),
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
              message:
                "The selected AWS credential source returned an expired session.",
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
     * resolveCredentials service method. Failures identify the affected
     * source without revealing access keys or tokens.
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
  Layer.provide(AwsLoginCredentials.layer),
  Layer.provide(AwsWorkloadCredentials.layer),
  Layer.provide(awsCredentialExchangeClientLayer),
  Layer.provide(NodeChildProcessSpawner.layer),
  Layer.provide(awsSharedProfilesLayer),
  Layer.provide(Digest.layerWebCrypto),
);
