import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import { AwsRegionName } from "./awsArn.js";
import { AwsClientConfigurationError } from "./awsClientConfigurationError.js";
import { AwsProfile, AwsSharedProfiles } from "./awsSharedProfiles.js";

export { AwsClientConfigurationError } from "./awsClientConfigurationError.js";
export {
  AwsProfile,
  AwsSharedProfile,
  AwsSharedProfiles,
} from "./awsSharedProfiles.js";

/**
 * The AwsRegion reference lets the application select a region for route
 * lookup ahead of the environment and shared profile. The selected route
 * can still provide its own signing region.
 */
export const AwsRegion = Context.Reference<Option.Option<AwsRegionName>>(
  "@nomoss/aws/region",
  { defaultValue: Option.none },
);

/** The AwsSessionToken schema identifies the value sent as the session token when signing with temporary credentials. */
export const AwsSessionToken = Schema.NonEmptyString.pipe(
  Schema.brand("AwsSessionToken"),
);

/**
 * Use the AwsCredentials schema for a signing session. Temporary sessions
 * carry the token AWS checks with the signature and may include an expiration
 * that the provider uses to decide when to renew them.
 */
export const AwsCredentials = Schema.Struct({
  accessKeyId: Schema.NonEmptyString.pipe(Schema.brand("AwsAccessKeyId")),
  secretAccessKey: Schema.NonEmptyString.pipe(
    Schema.brand("AwsSecretAccessKey"),
  ),
  sessionToken: Schema.optional(AwsSessionToken),
  expiration: Schema.optional(Schema.Date),
});

export type AwsCredentials = typeof AwsCredentials.Type;

/**
 * The AwsClientConfiguration schema requires at least one HTTP attempt.
 * The limit includes the initial request. The address settings apply to
 * that request and its retries.
 */
export const AwsClientConfiguration = Schema.Struct({
  Region: AwsRegionName,
  UseFIPS: Schema.Boolean,
  UseDualStack: Schema.Boolean,
  UseArnRegion: Schema.optional(Schema.Boolean),
  Endpoint: Schema.UndefinedOr(Schema.String),
  maxAttempts: Schema.Int.check(Schema.isGreaterThan(0)),
});

export type AwsClientConfiguration = typeof AwsClientConfiguration.Type;

/**
 * A retried AWS request uses the AwsCredentialProvider service to acquire
 * credentials again. It can sign with a renewed session while keeping the
 * same request and idempotency token.
 */
export class AwsCredentialProvider extends Context.Service<
  AwsCredentialProvider,
  {
    /**
     * The signer calls the resolveCredentials service method when it is
     * ready to sign. It can wait for session renewal and fails if the
     * provider cannot supply usable credentials.
     */
    readonly resolveCredentials: () => Effect.Effect<
      AwsCredentials,
      AwsClientConfigurationError
    >;
  }
>()("@nomoss/aws/sdk/client-core/awsClientConfig/AwsCredentialProvider") {}

/**
 * Provide the awsCredentialProviderLayer Layer when the application owns
 * credential acquisition. Nomoss can prepare a local plan before those
 * credentials are available because the signer runs the Effect on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (succeed)
 */
export const awsCredentialProviderLayer = (
  resolveCredentials: AwsCredentialProvider["Service"]["resolveCredentials"],
) => Layer.succeed(AwsCredentialProvider, { resolveCredentials });

/**
 * The first settings lookup loads the reader. Each lookup evaluates the
 * settings with the Config provider active for that call.
 *
 * @see ../../../../refs/effect/packages/effect/src/Config.ts (all)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (promise)
 */
const loadAwsClientSettings = () =>
  Effect.promise(() => import("./awsClientSettings.js"));

export const readAwsEnvironmentCredentials = /* @__PURE__ */ Effect.flatMap(
  /* @__PURE__ */ loadAwsClientSettings(),
  (settings) => settings.readAwsEnvironmentCredentials,
);

/**
 * An application can use the AwsClientConfig service to take the region
 * from a shared profile and sign as a role obtained separately. Changing the
 * signing credentials does not change where the request goes.
 */
export class AwsClientConfig extends Context.Service<AwsClientConfig>()(
  "@nomoss/aws/sdk/client-core/awsClientConfig",
  {
    make: Effect.gen(function* () {
      const configuredRegion = yield* AwsRegion;
      const configuredProfile = yield* AwsProfile;

      const profiles = yield* AwsSharedProfiles;
      const { resolveCredentials } = yield* AwsCredentialProvider;

      const settings = yield* Effect.cached(loadAwsClientSettings());
      const requestProfile = Option.some({
        profiles,
        configuredName: configuredProfile,
      });

      return {
        resolveCredentials,
        resolveConfiguration: () =>
          settings.pipe(
            Effect.flatMap(({ resolveAwsConfiguration }) =>
              resolveAwsConfiguration(configuredRegion, requestProfile),
            ),
          ),
      };
    }),
  },
) {}

/**
 * Use the awsClientConfigLayerFromProvider Layer when the runtime already
 * supplies a shared profile reader and a credential provider. The reader
 * supplies AWS settings, and the credential provider determines who signs.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect and provide)
 */
export const awsClientConfigLayerFromProvider = Layer.effect(
  AwsClientConfig,
  AwsClientConfig.make,
);

/**
 * Use this Layer when a workload supplies its settings through the environment
 * and its credentials through an AwsCredentialProvider. A region supplied in
 * the Effect context still takes precedence over AWS_REGION.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect)
 */
export const awsClientConfigLayerFromEnvironment = Layer.effect(
  AwsClientConfig,
  Effect.gen(function* () {
    const region = yield* AwsRegion;
    const { resolveCredentials } = yield* AwsCredentialProvider;
    const settings = yield* Effect.cached(loadAwsClientSettings());

    return {
      resolveCredentials,
      resolveConfiguration: () =>
        settings.pipe(
          Effect.flatMap(({ resolveAwsConfiguration }) =>
            resolveAwsConfiguration(region, Option.none()),
          ),
        ),
    };
  }),
);

/**
 * A workload that receives its credentials in the environment can sign
 * requests without loading profile discovery. Each attempt reads the current
 * key pair and includes `AWS_SESSION_TOKEN` when the provider supplied one.
 *
 * @see ../../../../refs/effect/packages/effect/src/Config.ts (configuration from the current provider)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsEnvironmentCredentialProviderLayer = awsCredentialProviderLayer(
  () =>
    readAwsEnvironmentCredentials.pipe(
      Effect.flatMap(Effect.fromOption),
      Effect.mapError(
        () =>
          new AwsClientConfigurationError({
            message:
              "Set AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY to sign requests with environment credentials.",
          }),
      ),
    ),
);

export const awsClientEnvironmentConfigLayer =
  awsClientConfigLayerFromEnvironment.pipe(
    Layer.provide(awsEnvironmentCredentialProviderLayer),
  );
