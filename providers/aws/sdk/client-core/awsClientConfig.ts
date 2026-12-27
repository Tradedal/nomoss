import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import type * as Redacted from "effect/Redacted";
import * as Schema from "effect/Schema";
import { AwsRegionName } from "./awsArn.js";
import { AwsClientConfigurationError } from "./awsClientConfigurationError.js";
import type { RequestProfile } from "./awsClientSettings.js";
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

/**
 * Provide the AwsBearerToken reference around a CodeCatalyst call. The
 * transport requires a token before it sends the request.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Reference)
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClientRequest.ts (bearerToken)
 */
export const AwsBearerToken = Context.Reference<
  Option.Option<Redacted.Redacted<string>>
>("@nomoss/aws/bearerToken", { defaultValue: Option.none });

/**
 * The AwsSessionToken schema distinguishes a temporary session token from
 * the access key that identifies the signer. AWS requires the token with
 * signatures that use temporary credentials.
 */
export const AwsSessionToken = Schema.NonEmptyString.pipe(
  Schema.brand("AwsSessionToken"),
);

/**
 * The AwsCredentials schema accepts both permanent keys and temporary sessions.
 * The signer sends the token for a temporary session, and the provider uses its
 * expiration to decide when to renew it.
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
  retryMode: Schema.optional(Schema.Literals(["standard", "adaptive"])),
  maxAttempts: Schema.Int.check(Schema.isGreaterThan(0)),
});

export type AwsClientConfiguration = typeof AwsClientConfiguration.Type;

export type AwsRetryOptions = Partial<
  Pick<AwsClientConfiguration, "retryMode" | "maxAttempts">
>;

/**
 * The AwsRetryOptions reference lets an application override the attempt
 * limit from its environment or profile. In adaptive mode each generated
 * client slows its own requests after AWS reports a throttle.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Reference)
 * @see ../../../../refs/smithy-typescript/packages/core/src/submodules/retry/util-retry/AdaptiveRetryStrategy.ts (acquireInitialRetryToken)
 */
export const AwsRetryOptions = Context.Reference<AwsRetryOptions>(
  "@nomoss/aws/retryOptions",
  { defaultValue: () => ({}) },
);

/**
 * The AwsCredentialProvider service can supply a renewed session on a retry.
 * The request and its idempotency token stay the same when the credentials change.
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
>()("@nomoss/aws-sdk-core/awsClientConfig/AwsCredentialProvider") {}

/**
 * The awsCredentialProviderLayer factory accepts an application-owned resolver.
 * The signer calls it on demand, so local planning can run before credentials
 * become available.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (succeed)
 */
export const awsCredentialProviderLayer = (
  resolveCredentials: AwsCredentialProvider["Service"]["resolveCredentials"],
) => Layer.succeed(AwsCredentialProvider, { resolveCredentials });

/**
 * The loadAwsClientSettings function lets clients defer importing the settings
 * reader until they need configuration or environment credentials.
 *
 * @see ../../../../refs/effect/packages/effect/src/Config.ts (all)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (promise)
 */
const loadAwsClientSettings = /* @__PURE__ */ Effect.fnUntraced(function* () {
  return yield* Effect.promise(
    // biome-ignore lint/plugin/prevent-dynamic-imports: The settings reader loads on the first settings or environment credential lookup.
    () => import("./awsClientSettings.js"),
  );
});

/**
 * The readAwsEnvironmentCredentials effect returns a signing session when both
 * environment keys are present. The caller can use the empty result to decide
 * whether to try a different credential source.
 *
 * @see ../../../../refs/effect/packages/effect/src/Config.ts (all and option)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (flatMap)
 */
export const readAwsEnvironmentCredentials = /* @__PURE__ */ Effect.flatMap(
  /* @__PURE__ */ loadAwsClientSettings(),
  (settings) => settings.readAwsEnvironmentCredentials,
);

const makeAwsClientConfig = Effect.fnUntraced(function* (
  requestProfile: Option.Option<RequestProfile>,
) {
  const region = yield* AwsRegion;
  const retryOptions = yield* AwsRetryOptions;

  const { resolveCredentials } = yield* AwsCredentialProvider;

  const settings = yield* Effect.cached(loadAwsClientSettings());

  /**
   * The resolveConfiguration service method evaluates AWS environment and
   * profile settings for each call before transport selects a route. The
   * runtime caches the reader module, so a change of Config provider can
   * still change the values returned by this method.
   *
   * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cached)
   * @see ../../../../refs/effect/packages/effect/src/Config.ts (all)
   */
  const resolveConfiguration = () =>
    settings.pipe(
      Effect.flatMap(({ resolveAwsConfiguration }) =>
        resolveAwsConfiguration(region, requestProfile, retryOptions),
      ),
    );

  return { resolveCredentials, resolveConfiguration };
});

/**
 * The AwsClientConfig service resolves the request region separately from
 * the signing identity. A client can use a shared profile's region while
 * signing with credentials from a role obtained elsewhere.
 */
export class AwsClientConfig extends Context.Service<AwsClientConfig>()(
  "@nomoss/aws-sdk-core/awsClientConfig",
  {
    make: Effect.gen(function* () {
      const configuredName = yield* AwsProfile;
      const profiles = yield* AwsSharedProfiles;

      return yield* makeAwsClientConfig(
        Option.some({ profiles, configuredName }),
      );
    }),
  },
) {}

/**
 * The awsClientConfigLayerFromProvider Layer reads request settings from the
 * shared profile service and uses the supplied credential provider for signing.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect and provide)
 */
export const awsClientConfigLayerFromProvider = Layer.effect(
  AwsClientConfig,
  AwsClientConfig.make,
);

/**
 * The awsClientConfigLayerFromEnvironment Layer resolves request settings without
 * a profile reader. AwsRegion takes precedence over AWS_REGION, and the supplied
 * AwsCredentialProvider determines who signs.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect)
 */
export const awsClientConfigLayerFromEnvironment = Layer.effect(
  AwsClientConfig,
  makeAwsClientConfig(Option.none()),
);

/**
 * The awsEnvironmentCredentialProviderLayer Layer reads the current environment
 * keys for each signing attempt, including AWS_SESSION_TOKEN when present. It
 * does not need a shared profile.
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

/**
 * The awsClientEnvironmentConfigLayer Layer supplies both request settings and
 * signing keys for applications that provide their AWS configuration through
 * the environment. Missing keys produce a configuration error at signing time.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientEnvironmentConfigLayer =
  awsClientConfigLayerFromEnvironment.pipe(
    Layer.provide(awsEnvironmentCredentialProviderLayer),
  );
