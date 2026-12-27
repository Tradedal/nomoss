import { NodeServices } from "@effect/platform-node";
import { awsClientConfigurationLayerLive } from "@nomoss/aws-provider/client-configuration";
import { AwsProfile, AwsRegion } from "@nomoss/aws-sdk-core/config";
import { AwsAccountId, AwsRegionName } from "@nomoss/aws-sdk-core/model";
import { Config, Data, Effect, Layer, Option, Schema } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import {
  AwsEnvironment,
  awsNativeStackLayer,
} from "../../providers/aws/runtime.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../src/core/state/stateSecretService.js";
import { resourceStateFileStorageLayer } from "../../src/core/state/stateStore.js";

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

export const makeAwsIntegrationStackLayer = (
  configuration = awsIntegrationConfigLayer,
) =>
  resourceStackOperationsLayer.pipe(
    Layer.provideMerge(awsNativeStackLayer),
    Layer.provide([configuration, StateSecretServiceDefaultLayer]),
    Layer.provideMerge(resourceStateFileStorageLayer),
    Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
  );

export const awsIntegrationStackLayer = makeAwsIntegrationStackLayer();

class AwsIntegrationAccountMismatch extends Data.TaggedError(
  "AwsIntegrationAccountMismatch",
)<{
  readonly expected: AwsAccountId;
  readonly actual: AwsAccountId;
}> {}

/**
 * A test gets its own stack in the configured integration account. Keep the
 * saved state when teardown fails so the test resources can still be removed.
 *
 * @see ../../docs/development/testing.md (Test AWS workflows)
 * @see ../../refs/effect/packages/effect/src/Effect.ts (addFinalizer)
 */
export const openAwsIntegrationStack = Effect.fn("openAwsIntegrationStack")(
  function* (prefix: string) {
    const environment = yield* AwsEnvironment;
    const aws = yield* environment.resolve();

    const expected = yield* Config.schema(
      AwsAccountId,
      "NOMOSS_AWS_INTEGRATION_ACCOUNT",
    );

    yield* Effect.fail(
      new AwsIntegrationAccountMismatch({ expected, actual: aws.account }),
    ).pipe(Effect.when(Effect.succeed(aws.account !== expected)));

    const random = yield* SecureRandom.SecureRandom;
    const name = `nomoss-${prefix}-${yield* random.uuidV4()}`;

    const stacks = yield* ResourceStackOperations;
    const storage = yield* KeyValueStore.KeyValueStore;
    const empty = yield* stacks.Stack(
      name,
      Effect.succeed(() => undefined),
    );

    yield* Effect.addFinalizer(() =>
      stacks
        .destroy(empty)
        .pipe(Effect.andThen(storage.remove(`${name}.json`)), Effect.orDie),
    );

    return { aws, name, stacks };
  },
);
