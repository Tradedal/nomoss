import {
  AwsClientConfigurationError,
  AwsCredentialProvider,
  AwsCredentials,
  AwsProfile,
  type AwsSharedProfile,
  AwsSharedProfiles,
} from "@nomoss/aws/config";
import {
  Clock,
  Config,
  Effect,
  Exit,
  Layer,
  Match,
  Option,
  Schema,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import { credentialSessionTtl } from "../client-core/awsCredentialSession.js";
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
 * Use the awsDefaultCredentialsLayer Layer to sign with environment keys or
 * a shared profile. A profile selected by the application or `AWS_PROFILE`
 * takes precedence. For IAM Identity Center, sign in with the AWS CLI and
 * supply an HTTP client so the SDK can obtain role credentials. STS role
 * assumption also needs an HTTP client.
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
    const identityCenter = yield* AwsIdentityCenter;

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
    }, Effect.asSome);

    /**
     * The readProfile operation returns no credentials when the selected
     * profile is missing or unsupported. The signer fails without trying
     * keys that might belong to a different AWS account.
     */
    const readProfile = Effect.fn("AwsDefaultCredentials.readProfile")(
      function* (name: string) {
        const shared = yield* profiles.read(name);
        const { profile } = shared;

        const credentials = Schema.decodeOption(staticCredentials)({
          accessKeyId: profile.aws_access_key_id,
          secretAccessKey: profile.aws_secret_access_key,
          sessionToken: profile.aws_session_token,
        });

        return yield* Match.value({
          assumeRole: profile.role_arn !== undefined,
          staticCredentials: Option.isSome(credentials),
          deferredSource:
            profile.credential_process !== undefined ||
            profile.web_identity_token_file !== undefined,
          identityCenter:
            profile.sso_session !== undefined ||
            profile.sso_start_url !== undefined,
        }).pipe(
          Match.when({ assumeRole: true }, () => Effect.succeedNone),
          Match.when({ staticCredentials: true }, () =>
            Effect.succeed(credentials),
          ),
          Match.when({ deferredSource: true }, () => Effect.succeedNone),
          Match.when({ identityCenter: true }, () =>
            resolveIdentityCenter(shared),
          ),
          Match.orElse(() => Effect.succeedNone),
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
        accessKeyId: setting("AWS_ACCESS_KEY_ID"),
        secretAccessKey: setting("AWS_SECRET_ACCESS_KEY"),
        sessionToken: setting("AWS_SESSION_TOKEN"),
      });

      const selectedProfile = Option.orElse(profile, () => env.profile);

      const environmentCredentials = Schema.decodeUnknownOption(
        staticCredentials,
      )({
        accessKeyId: Option.getOrUndefined(env.accessKeyId),
        secretAccessKey: Option.getOrUndefined(env.secretAccessKey),
        sessionToken: Option.getOrUndefined(env.sessionToken),
      });

      return yield* Option.match(selectedProfile, {
        onSome: readProfile,
        onNone: () =>
          Option.match(environmentCredentials, {
            onSome: Effect.succeedSome,
            onNone: () => readProfile("default"),
          }),
      });
    });

    /**
     * The acquireSession operation rejects credentials already due for
     * renewal. The signing cache uses the returned lifetime to decide when
     * to ask for credentials again.
     */
    const acquireSession = Effect.fnUntraced(function* () {
      const credentials = yield* discoverCredentials().pipe(
        Effect.flatMap(Effect.fromOption),
      );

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
      Effect.mapError(
        () =>
          new AwsClientConfigurationError({
            message:
              "AWS credentials are unavailable. Check the selected profile or sign in again with the AWS CLI.",
          }),
      ),
    );

    return { resolveCredentials };
  }),
).pipe(
  Layer.provide(AwsIdentityCenter.layer),
  Layer.provide(awsSharedProfilesLayer),
  Layer.provide(Digest.layerWebCrypto),
);
