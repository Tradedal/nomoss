import { AwsProfile, AwsRegion } from "@nomoss/aws/config";
import { awsClientConfigurationLayerLive } from "@nomoss/aws/credentials";
import { AwsRegionName } from "@nomoss/aws/model";
import { Config, Effect, Layer, Option, Schema } from "effect";

/**
 * The awsIntegrationConfigLayer Layer uses the production credential chain
 * with the account and region selected for live test resources.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (unwrap and provide)
 */
export const awsIntegrationConfigLayer = Layer.unwrap(
  Effect.gen(function* () {
    const profile = yield* Config.NonEmptyString(
      "NOMOSS_AWS_INTEGRATION_PROFILE",
    );
    const region = yield* Config.NonEmptyString(
      "NOMOSS_AWS_INTEGRATION_REGION",
    ).pipe(Config.withDefault("us-east-1"));

    const awsRegion = yield* Schema.decodeEffect(AwsRegionName)(region);

    return awsClientConfigurationLayerLive.pipe(
      Layer.provide([
        Layer.succeed(AwsProfile, Option.some(profile)),
        Layer.succeed(AwsRegion, Option.some(awsRegion)),
      ]),
    );
  }),
);
