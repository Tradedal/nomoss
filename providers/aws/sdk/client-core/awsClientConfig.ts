import { Config, Context, Data, Effect, Layer, Option, Schema } from "effect";
import { AwsRegionName } from "./awsArn.js";
import { AwsProfile, AwsSharedProfiles } from "./awsSharedProfiles.js";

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
 * The AwsAddressFlag codec checks the explicit values used for FIPS and
 * dual-stack selection. A misspelling fails before route lookup.
 *
 * @see Effect Schema.Literals.transform.
 */
const AwsAddressFlag = Schema.Literals(["true", "false"]).transform([
  true,
  false,
]);

/**
 * The AwsRequestSettings schema checks profile and environment strings
 * before the client chooses an AWS address. The request must have at least
 * one attempt, and the address options accept only `true` or `false`.
 */
const AwsRequestSettings = Schema.Struct({
  Region: AwsClientConfiguration.fields.Region,
  UseFIPS: AwsAddressFlag,
  UseDualStack: AwsAddressFlag,
  UseArnRegion: Schema.optional(AwsAddressFlag),
  Endpoint: Schema.UndefinedOr(Schema.NonEmptyString),
  maxAttempts: Schema.FiniteFromString.pipe(
    Schema.decodeTo(AwsClientConfiguration.fields.maxAttempts),
  ),
});

export class AwsClientConfigurationError extends Data.TaggedError(
  "AwsClientConfigurationError",
)<{ readonly message: string }> {}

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

      /**
       * The client calls the resolveConfiguration service method before
       * signing. It uses the region supplied by the application first, then
       * `AWS_REGION`, then the selected profile. Missing or invalid settings
       * fail the operation before it contacts AWS.
       */
      const resolveConfiguration = Effect.fn(
        "AwsClientConfig.resolveConfiguration",
      )(
        function* () {
          const optional = (key: string) =>
            Config.option(Config.NonEmptyString(key));

          const env = yield* Config.all({
            profile: optional("AWS_PROFILE"),
            region: optional("AWS_REGION"),
            fips: optional("AWS_USE_FIPS_ENDPOINT"),
            dualStack: optional("AWS_USE_DUALSTACK_ENDPOINT"),
            arnRegion: optional("AWS_S3_USE_ARN_REGION"),
            endpoint: optional("AWS_ENDPOINT_URL"),
            maxAttempts: optional("AWS_MAX_ATTEMPTS"),
          });

          const profileName = configuredProfile.pipe(
            Option.orElse(() => env.profile),
            Option.getOrElse(() => "default"),
          );

          const { profile } = yield* profiles.read(profileName);

          const region = configuredRegion.pipe(
            Option.orElse(() => env.region),
            Option.getOrElse(() => profile.region),
          );

          const configuration: AwsClientConfiguration =
            yield* Schema.decodeUnknownEffect(AwsRequestSettings)({
              Region: region,
              UseFIPS: Option.getOrElse(
                env.fips,
                () => profile.use_fips_endpoint ?? "false",
              ),
              UseDualStack: Option.getOrElse(
                env.dualStack,
                () => profile.use_dualstack_endpoint ?? "false",
              ),
              UseArnRegion: Option.getOrElse(
                env.arnRegion,
                () => profile.s3_use_arn_region,
              ),
              Endpoint: Option.getOrElse(
                env.endpoint,
                () => profile.endpoint_url,
              ),
              maxAttempts: Option.getOrElse(
                env.maxAttempts,
                () => profile.max_attempts ?? "3",
              ),
            });

          return configuration;
        },
        Effect.mapError(
          () =>
            new AwsClientConfigurationError({
              message:
                "AWS settings resolution failed. Check the region, profile, and retry settings.",
            }),
        ),
      );

      return { resolveCredentials, resolveConfiguration };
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
