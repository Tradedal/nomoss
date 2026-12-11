import {
  AwsClientConfigurationError,
  AwsCredentialProvider,
  AwsCredentials,
  AwsProfile,
  AwsRegion,
  type AwsSharedProfile,
  AwsSharedProfiles,
} from "@nomoss/aws/config";
import { AwsServiceError } from "@nomoss/aws/model";
import * as Clock from "effect/Clock";
import * as Config from "effect/Config";
import * as Context from "effect/Context";
import * as Digest from "effect/crypto/Digest";
import * as Data from "effect/Data";
import {
  all,
  asSome,
  fail,
  flatMap,
  fn,
  fnUntraced,
  fromOption,
  fromResult,
  gen,
  map,
  mapError,
  reduce,
  repeat,
  succeed,
  tap,
  when,
} from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as HttpClient from "effect/http/HttpClient";
import {
  buildWithMemoMap,
  fromBuildMemo,
  mergeAll as mergeLayers,
  provide as provideLayer,
  succeed as succeedLayer,
} from "effect/Layer";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Path from "effect/Path";
import * as Predicate from "effect/Predicate";
import * as Record from "effect/Record";
import * as Ref from "effect/Ref";
import * as Result from "effect/Result";
import * as Schema from "effect/Schema";
import * as Struct from "effect/Struct";
import { readAwsEnvironmentCredentials } from "../client-core/awsClientConfig.js";
import { cacheCredentialSession } from "../client-core/awsCredentialSession.js";
import type {
  awsCredentialExchangeRegion,
  awsProfileRoleRequest,
} from "./awsAssumeRole.js";
import { awsSharedProfilesLayer } from "./awsClientConfig.js";
import { loadCredentialProvider } from "./awsCredentialModule.js";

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
  Source: { readonly name: string; readonly visited: Set<string> };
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

type ProfileRole = {
  readonly name: string;
  readonly region: typeof awsCredentialExchangeRegion.Type;
  readonly request: typeof awsProfileRoleRequest.Type;
};

type ProfileResolution = Data.TaggedEnum<{
  Profile: {
    readonly lookup: ProfileLookup;
    readonly region: Option.Option<string>;
    readonly roles: ProfileRole[];
  };
  Source: {
    readonly credentials: AwsCredentials;
    readonly roles: ProfileRole[];
  };
}>;
const ProfileResolution = Data.taggedEnum<ProfileResolution>();

/**
 * The selectProfileCredentialSource helper gives the selected profile's
 * `role_arn` precedence over static keys. A profile reached through
 * `source_profile` can supply static keys or name a `credential_source`
 * that signs the enclosing profile's STS request directly.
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
          () => lookup._tag === "Source" && lookup.visited.has(lookup.name),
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
 * The awsDefaultCredentialChainLayer Layer checks a profile chosen by
 * the application or `AWS_PROFILE` before it checks environment keys.
 * The default profile and workload sources handle requests when neither
 * provides credentials. Credential exchanges and metadata calls need an
 * HTTP client, and Identity Center needs an AWS CLI sign-in on disk.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-node/src/defaultProvider.ts (profile precedence)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (fromBuildMemo and buildWithMemoMap)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cachedWithTTL)
 */
export const awsDefaultCredentialChainLayer = fromBuildMemo((memoMap, scope) =>
  gen(function* () {
    const profiles = yield* AwsSharedProfiles;
    const profile = yield* AwsProfile;
    const region = yield* AwsRegion;
    const http = yield* HttpClient.HttpClient;
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;

    const build = buildWithMemoMap(memoMap, scope);
    const provide = provideLayer(
      mergeLayers(
        succeedLayer(HttpClient.HttpClient, http),
        succeedLayer(AwsSharedProfiles, profiles),
        succeedLayer(FileSystem.FileSystem, fs),
        succeedLayer(Path.Path, path),
        Digest.layerWebCrypto,
      ),
    );

    // The default chain builds the selected provider in its own scope so
    // profile lookups and credential exchanges use the same platform services.
    // See refs/effect/packages/effect/src/Layer.ts (buildWithMemoMap).
    const identityCenter = yield* loadCredentialProvider(
      // biome-ignore lint/plugin/prevent-dynamic-imports: Only the selected Identity Center profile loads the token provider.
      () => import("./awsIdentityCenter.js"),
      ({ AwsIdentityCenter, IdentityCenterProfile }) =>
        AwsIdentityCenter.layer.pipe(
          provide,
          build,
          map((context) => ({
            service: Context.get(context, AwsIdentityCenter),
            IdentityCenterProfile,
          })),
        ),
    );

    const role = yield* loadCredentialProvider(
      // biome-ignore lint/plugin/prevent-dynamic-imports: Only role credentials need the STS role provider.
      () => import("./awsAssumeRole.js"),
      ({ AwsAssumeRole, awsProfileRoleRequest, awsCredentialExchangeRegion }) =>
        AwsAssumeRole.layer.pipe(
          provide,
          build,
          map((context) => ({
            assumeRole: Context.get(context, AwsAssumeRole).assumeRole,
            awsProfileRoleRequest,
            awsCredentialExchangeRegion,
          })),
        ),
    );

    const workload = yield* loadCredentialProvider(
      // biome-ignore lint/plugin/prevent-dynamic-imports: Only workload credentials need the web identity and metadata providers.
      () => import("./awsWorkloadCredentials.js"),
      ({ AwsWorkloadCredentials }) =>
        AwsWorkloadCredentials.layer.pipe(
          provide,
          build,
          map(Context.get(AwsWorkloadCredentials)),
        ),
    );

    const login = yield* loadCredentialProvider(
      // biome-ignore lint/plugin/prevent-dynamic-imports: Only a login profile needs the Sign-In provider.
      () => import("./awsLoginCredentials.js"),
      ({ AwsLoginCredentials }) =>
        AwsLoginCredentials.layer.pipe(
          provide,
          build,
          map(Context.get(AwsLoginCredentials)),
        ),
    );

    const processCredentials = yield* loadCredentialProvider(
      // biome-ignore lint/plugin/prevent-dynamic-imports: Only a credential_process profile needs the process provider.
      () => import("./awsProcessCredentials.js"),
      ({ AwsProcessCredentials }) =>
        AwsProcessCredentials.layer.pipe(
          provide,
          build,
          map(Context.get(AwsProcessCredentials)),
        ),
    );

    /**
     * The resolveCredentialSource operation gets the credentials that sign
     * the profile's STS request. A named source with no usable credentials
     * fails before the role can be assumed.
     *
     * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveCredentialSource.ts (source providers)
     */
    const resolveCredentialSource = fn(
      "AwsDefaultCredentials.resolveCredentialSource",
    )(function* (
      name: string,
      source: string,
      environmentCredentials: Option.Option<AwsCredentials>,
    ) {
      const credentials = yield* Match.value(source).pipe(
        Match.when("Environment", () => succeed(environmentCredentials)),
        Match.when("EcsContainer", () =>
          workload.pipe(flatMap(({ resolveContainer }) => resolveContainer())),
        ),
        Match.when("Ec2InstanceMetadata", () =>
          workload.pipe(
            flatMap(({ resolveInstance }) => resolveInstance()),
            asSome,
          ),
        ),
        Match.orElse(() =>
          fail(
            new AwsClientConfigurationError({
              message: `AWS role profile "${name}" requires credential_source to be Environment, EcsContainer, or Ec2InstanceMetadata.`,
            }),
          ),
        ),
      );

      const sourceCredentials: AwsCredentials = yield* fromOption(
        credentials,
        () =>
          new AwsClientConfigurationError({
            message: `AWS role profile "${name}" did not obtain credentials from its configured source. Check the environment keys or ECS task credential URL.`,
          }),
      );

      return sourceCredentials;
    });

    /**
     * The resolveIdentityCenter operation uses the region from the named
     * session to fetch role credentials. Legacy profiles supply the sign-in
     * region directly.
     */
    const resolveIdentityCenter = fnUntraced(function* (
      profile: SharedProfile["profile"],
      session: SharedProfile["session"],
    ) {
      const { service, IdentityCenterProfile } = yield* identityCenter;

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

      const credentials: AwsCredentials =
        yield* service.resolveCredentials(selection);

      return credentials;
    });

    /**
     * The prepareProfileRole operation validates the STS request and region
     * before the credential chain assumes any of the profile's roles.
     *
     * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveAssumeRoleCredentials.ts (source credentials and the STS region)
     * @see ../../../../refs/effect/packages/effect/src/Match.ts (when)
     */
    const prepareProfileRole = fnUntraced(function* (
      name: string,
      profile: SharedProfile["profile"],
      roleArn: string,
      profileRegion: Option.Option<string>,
    ) {
      const { awsProfileRoleRequest, awsCredentialExchangeRegion } =
        yield* role;

      const request = yield* Clock.currentTimeMillis.pipe(
        flatMap((now) =>
          Schema.decodeUnknownEffect(awsProfileRoleRequest)(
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
        mapError(
          () =>
            new AwsClientConfigurationError({
              message: `AWS role profile "${name}" contains invalid STS request settings.`,
            }),
        ),
      );

      const roleRegion = yield* Schema.decodeUnknownEffect(
        awsCredentialExchangeRegion,
      )(Option.getOrUndefined(profileRegion)).pipe(
        mapError(
          () =>
            new AwsClientConfigurationError({
              message: `AWS role profile "${name}" needs a valid AWS region.`,
            }),
        ),
      );

      yield* fail(
        new AwsClientConfigurationError({
          message: `AWS role profile "${name}" requires a separate credential provider for MFA.`,
        }),
      ).pipe(when(succeed(profile.mfa_serial !== undefined)));

      const prepared: ProfileRole = { name, region: roleRegion, request };

      return prepared;
    });

    const assumeProfileRole = fnUntraced(function* (
      source: AwsCredentials,
      { name, region, request }: ProfileRole,
    ) {
      const { assumeRole } = yield* role;

      const credentials: AwsCredentials = yield* assumeRole(region, request, {
        resolveCredentials: () => succeed(source),
      }).pipe(
        mapError((error) =>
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

      return credentials;
    });

    /**
     * The readProfileStep operation follows the next source profile without
     * sending an STS request. A missing or cyclic profile fails before any
     * of the prepared exchanges runs.
     *
     * @see ../../../../refs/aws-sdk-js-v3/packages/credential-providers/README.md (fromIni and profiles with source profiles)
     * @see ../../../../refs/effect/packages/effect/src/Match.ts (tag)
     */
    const readProfileStep = fn("AwsDefaultCredentials.readProfile")(function* (
      {
        lookup,
        region: configuredRegion,
        roles,
      }: Data.TaggedEnum.Value<ProfileResolution, "Profile">,
      environmentCredentials: Option.Option<AwsCredentials>,
      getProfile: (name: string) => SharedProfile,
    ) {
      const { name } = lookup;
      const { profile, session } = getProfile(name);

      const source = yield* fromResult(
        selectProfileCredentialSource(lookup, profile),
      );
      const profileRegion = Option.orElse(
        Record.get(profile, "region"),
        () => configuredRegion,
      );

      const resolution: ProfileResolution = yield* Match.value(source).pipe(
        Match.tag("Role", ({ roleArn }) =>
          gen(function* () {
            const prepared = yield* prepareProfileRole(
              name,
              profile,
              roleArn,
              profileRegion,
            );

            roles.push(prepared);

            return yield* Match.value([
              Record.get(profile, "source_profile"),
              Record.get(profile, "credential_source"),
            ]).pipe(
              Match.when(
                [{ _tag: "Some" }, { _tag: "None" }],
                ([sourceProfile]) => {
                  const visited = Match.value(lookup).pipe(
                    Match.tag("Source", ({ visited }) => visited),
                    Match.orElse(() => new Set<string>()),
                  );

                  visited.add(name);

                  return succeed(
                    ProfileResolution.Profile({
                      lookup: ProfileLookup.Source({
                        name: sourceProfile.value,
                        visited,
                      }),
                      region: Option.some(prepared.region),
                      roles,
                    }),
                  );
                },
              ),
              Match.when([{ _tag: "None" }, { _tag: "Some" }], ([, provider]) =>
                resolveCredentialSource(
                  name,
                  provider.value,
                  environmentCredentials,
                ).pipe(
                  map((credentials) =>
                    ProfileResolution.Source({
                      credentials,
                      roles,
                    }),
                  ),
                ),
              ),
              Match.orElse(() =>
                fail(
                  new AwsClientConfigurationError({
                    message: `AWS role profile "${name}" requires either source_profile or credential_source.`,
                  }),
                ),
              ),
            );
          }),
        ),
        Match.orElse((source) =>
          Match.valueTags(source, {
            Static: ({ credentials }) => succeed(credentials),
            WebIdentity: ({ tokenFile }) =>
              workload.pipe(
                flatMap(({ resolveWebIdentity }) =>
                  resolveWebIdentity({
                    tokenFile,
                    roleArn: Record.get(profile, "role_arn"),
                    sessionName: Record.get(profile, "role_session_name"),
                    region: profileRegion,
                  }),
                ),
                mapError(
                  () =>
                    new AwsClientConfigurationError({
                      message: `AWS web identity credentials for profile "${name}" are unavailable. Check the token file, role trust policy, region, and credential source settings.`,
                    }),
                ),
              ),
            Provider: ({ provider }) =>
              resolveCredentialSource(name, provider, environmentCredentials),
            Process: ({ command }) =>
              processCredentials.pipe(
                flatMap(({ resolveCredentials }) =>
                  resolveCredentials(name, command),
                ),
              ),
            IdentityCenter: () =>
              resolveIdentityCenter(profile, session).pipe(
                mapError(
                  () =>
                    new AwsClientConfigurationError({
                      message: `IAM Identity Center credentials for AWS profile "${name}" are unavailable. Sign in again with the AWS CLI.`,
                    }),
                ),
              ),
            Login: ({ session }) =>
              login.pipe(
                flatMap(({ resolveCredentials }) =>
                  resolveCredentials(name, session, profileRegion),
                ),
              ),
            Workload: () =>
              workload.pipe(
                flatMap(({ resolveWorkload }) =>
                  resolveWorkload(
                    Option.orElse(configuredRegion, () =>
                      Record.get(profile, "region"),
                    ),
                  ),
                ),
              ),
          }).pipe(
            map((credentials) =>
              ProfileResolution.Source({ credentials, roles }),
            ),
          ),
        ),
      );

      return resolution;
    });

    /**
     * The readProfile operation starts with the innermost role after it finds
     * source credentials. Each exchange then signs with the credentials
     * returned by the preceding exchange.
     *
     * @see ../../../../refs/effect/packages/effect/src/Effect.ts (repeat with until and reduce)
     */
    const readProfile = fnUntraced(function* (
      lookup: ProfileLookup,
      environmentCredentials: Option.Option<AwsCredentials>,
      configuredRegion: Option.Option<string>,
    ) {
      const getProfile = yield* profiles.load().pipe(
        mapError(
          () =>
            new AwsClientConfigurationError({
              message: `Could not read AWS profile "${lookup.name}". Check the shared AWS files.`,
            }),
        ),
      );

      const state = yield* Ref.make<ProfileResolution>(
        ProfileResolution.Profile({
          lookup,
          region: configuredRegion,
          roles: [],
        }),
      );

      const source = yield* Ref.get(state).pipe(
        flatMap((next) =>
          Match.valueTags(next, {
            Profile: (profile) =>
              readProfileStep(profile, environmentCredentials, getProfile),
            Source: succeed,
          }),
        ),
        tap((next) => Ref.set(state, next)),
        repeat({ until: ProfileResolution.$is("Source") }),
      );

      const credentials: AwsCredentials = yield* reduce(
        source.roles.reverse(),
        () => source.credentials,
        assumeProfileRole,
      );

      return credentials;
    });

    /**
     * The discoverCredentials operation can use a Lambda execution role's
     * environment keys when neither the application nor `AWS_PROFILE`
     * selects a profile. A complete environment key pair takes precedence
     * over the default profile and workload credential discovery.
     */
    const discoverCredentials = fnUntraced(function* () {
      const { env, environmentCredentials } = yield* all({
        env: Config.all({
          profile: setting("AWS_PROFILE"),
          region: setting("AWS_REGION"),
        }),
        environmentCredentials: readAwsEnvironmentCredentials,
      });

      const selectedProfile = Option.orElse(profile, () => env.profile);
      const configuredRegion = Option.orElse(region, () => env.region);

      return yield* Option.match(selectedProfile, {
        onSome: (name) =>
          readProfile(
            ProfileLookup.Named({ name }),
            environmentCredentials,
            configuredRegion,
          ),
        onNone: () =>
          Option.match(environmentCredentials, {
            onSome: succeed,
            onNone: () =>
              readProfile(
                ProfileLookup.Default({ name: "default" }),
                environmentCredentials,
                configuredRegion,
              ),
          }),
      });
    });

    const session = yield* cacheCredentialSession(discoverCredentials());

    /**
     * Concurrent signing attempts share credential acquisition through the
     * resolveCredentials service method. Failures identify the affected
     * source without revealing access keys or tokens.
     */
    const resolveCredentials = fn("AwsDefaultCredentials.resolveCredentials")(
      () => session,
      mapError((error) =>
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

    return Context.make(AwsCredentialProvider, { resolveCredentials });
  }),
).pipe(provideLayer(awsSharedProfilesLayer));
