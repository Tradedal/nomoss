import { NodeServices } from "@effect/platform-node";
import { assert } from "@effect/vitest";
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

/**
 * The makeAwsIntegrationStackLayer function gives stack operations and
 * teardown access to the same state store. Tests can supply an in-memory
 * store when resource outputs must stay out of local files.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 * @see ../integration/aws/appsync/graphql.integration.test.ts (runtime)
 */
export const makeAwsIntegrationStackLayer = (
  configuration = awsIntegrationConfigLayer,
  storage = resourceStateFileStorageLayer,
) =>
  resourceStackOperationsLayer.pipe(
    Layer.provideMerge(awsNativeStackLayer),
    Layer.provide([configuration, StateSecretServiceDefaultLayer]),
    Layer.provideMerge(storage),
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
 * The openAwsIntegrationStack function checks the AWS account before it
 * allocates a stack name for the test. If teardown fails, the finalizer
 * leaves the state in the configured store.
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

    /**
     * The deploy helper returns the applied outputs after reconciliation
     * accounts for every resource and a fresh plan finds no changes.
     *
     * @see ../../src/core/stack/resourceStackOperations.ts (Stack, reconcile and planPrepared)
     * @see ../../refs/effect/packages/effect/src/Effect.ts (fnUntraced)
     */
    const deploy = Effect.fnUntraced(function* <Output, E, R>(
      declaration: Effect.Effect<() => Output, E, R>,
    ) {
      const prepare = stacks.Stack(name, declaration);
      const result = yield* prepare.pipe(Effect.flatMap(stacks.apply));
      const observed = yield* prepare.pipe(Effect.flatMap(stacks.reconcile));
      assert.isEmpty(observed.missing);
      assert.isEmpty(observed.undeclared);
      assert.lengthOf(observed.resources, result.resources.length);

      const { plan } = yield* prepare.pipe(Effect.flatMap(stacks.planPrepared));
      assert.isEmpty(plan.createOrUpdate);
      assert.isEmpty(plan.delete);
      assert.isEmpty(plan.deleteAfterUpdate ?? []);

      return result.outputs;
    });

    /**
     * The deployChange helper checks the original AWS values before it
     * applies a change. A test for removal would otherwise pass if the
     * initial deployment skipped the setting.
     *
     * @see ../../refs/effect/packages/effect/src/Effect.ts (fnUntraced)
     */
    const deployChange = Effect.fnUntraced(function* <
      Output,
      E,
      R,
      State,
      ReadError,
      Services,
    >(
      declaration: Effect.Effect<() => Output, E, R>,
      read: Effect.Effect<State, ReadError, Services>,
      before: NoInfer<State>,
      after: NoInfer<State>,
    ) {
      assert.deepStrictEqual(yield* read, before);
      const outputs = yield* deploy(declaration);
      assert.deepStrictEqual(yield* read, after);

      return outputs;
    });

    return { aws, name, stacks, deploy, deployChange };
  },
);
