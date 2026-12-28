import * as Config from "effect/Config";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import type { AwsRegionName } from "./awsArn.js";
import {
  AwsClientConfiguration,
  AwsCredentials,
  type AwsRetryOptions,
} from "./awsClientConfig.js";
import { AwsClientConfigurationError } from "./awsClientConfigurationError.js";
import type { AwsSharedProfiles } from "./awsSharedProfiles.js";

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
  retryMode: AwsClientConfiguration.fields.retryMode,
  maxAttempts: Schema.Union([Schema.Finite, Schema.FiniteFromString]).pipe(
    Schema.decodeTo(AwsClientConfiguration.fields.maxAttempts),
  ),
});

const readSetting = (key: string) => Config.option(Config.NonEmptyString(key));

export type RequestProfile = {
  readonly profiles: AwsSharedProfiles["Service"];
  readonly configuredName: Option.Option<string>;
};

export const readAwsEnvironmentCredentials = Config.all({
  accessKeyId: readSetting("AWS_ACCESS_KEY_ID"),
  secretAccessKey: readSetting("AWS_SECRET_ACCESS_KEY"),
  sessionToken: readSetting("AWS_SESSION_TOKEN"),
}).pipe(
  Effect.map(Record.map(Option.getOrUndefined)),
  Effect.map(Schema.decodeUnknownOption(AwsCredentials)),
);

/**
 * Region selection prefers the application value and then the environment.
 * Where the application supplies a profile reader, profile settings fill in
 * missing environment settings before the request can be routed.
 *
 * @see ../../../../refs/effect/packages/effect/src/Config.ts (all and option)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeUnknownEffect)
 */
export const resolveAwsConfiguration = Effect.fn(
  "AwsClientConfig.resolveConfiguration",
)(
  function* (
    configuredRegion: Option.Option<AwsRegionName>,
    requestProfile: Option.Option<RequestProfile>,
    retryOptions: AwsRetryOptions,
  ) {
    const env = yield* Config.all({
      region: readSetting("AWS_REGION"),
      fips: readSetting("AWS_USE_FIPS_ENDPOINT"),
      dualStack: readSetting("AWS_USE_DUALSTACK_ENDPOINT"),
      arnRegion: readSetting("AWS_S3_USE_ARN_REGION"),
      endpoint: readSetting("AWS_ENDPOINT_URL"),
      maxAttempts: readSetting("AWS_MAX_ATTEMPTS"),
    });

    const profile: Readonly<Record<string, string>> = yield* Option.match(
      requestProfile,
      {
        onNone: () => Effect.succeed({}),
        onSome: ({ profiles, configuredName }) =>
          Effect.gen(function* () {
            const selectedProfile = yield* readSetting("AWS_PROFILE");
            const name = configuredName.pipe(
              Option.orElse(() => selectedProfile),
              Option.getOrElse(() => "default"),
            );

            const { profile } = yield* profiles.read(name);

            return profile;
          }),
      },
    );

    const region = configuredRegion.pipe(
      Option.orElse(() => env.region),
      Option.getOrElse(() => profile.region),
    );

    const settings: typeof AwsRequestSettings.Type =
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
        Endpoint: Option.getOrElse(env.endpoint, () => profile.endpoint_url),
        retryMode: retryOptions.retryMode,
        maxAttempts:
          retryOptions.maxAttempts ??
          Option.getOrElse(env.maxAttempts, () => profile.max_attempts ?? "3"),
      });

    return settings;
  },
  Effect.mapError(
    () =>
      new AwsClientConfigurationError({
        message:
          "AWS settings resolution failed. Check the region, profile, and retry settings.",
      }),
  ),
);
