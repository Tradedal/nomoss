import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { Array as Arr, Effect, Exit, Layer } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import {
  AWSInternetGateway,
  type AWSInternetGatewayProps,
} from "../../../../providers/aws/generated/resources/ec2/internetgateway.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

const integrationLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide([
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
  ]),
  Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
);

/** The gateway declaration retains its logical identity when the owner's tags change. */
const gateway = Effect.fn("InternetGatewayIntegration.gateway")(function* (
  props: AWSInternetGatewayProps,
) {
  const gateway = yield* AWSInternetGateway({ logicalId: "Gateway", props });

  return () => gateway.InternetGatewayId;
});

it.live(
  "An internet gateway keeps its ID and external tags when a stack removes its own tag",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const random = yield* SecureRandom.SecureRandom;

      const name = `nomoss-igw-${yield* random.uuidV4()}`;
      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const initial = yield* stacks.Stack(
        name,
        gateway({ Tags: [{ Key: "Purpose", Value: "nomoss-integration" }] }),
      );
      const { outputs: id } = yield* stacks.apply(initial);

      const describe = ec2.describeInternetGateways({
        Filters: [{ Name: "internet-gateway-id", Values: [id] }],
      });
      const before = yield* describe;

      assert.deepEqual(
        before.InternetGateways?.[0]?.Tags?.find(
          ({ Key }) => Key === "Purpose",
        ),
        { Key: "Purpose", Value: "nomoss-integration" },
      );

      yield* ec2.createTags({
        Resources: [id],
        Tags: [{ Key: "External", Value: "keep" }],
      });

      const revision = yield* stacks.Stack(name, gateway({}));
      const { outputs: revisedId } = yield* stacks.apply(revision);

      const after = yield* describe;
      const tags = after.InternetGateways?.[0]?.Tags ?? [];

      assert.equal(revisedId, id);
      assert.isFalse(Arr.some(tags, ({ Key }) => Key === "Purpose"));
      assert.deepEqual(
        tags.find(({ Key }) => Key === "External"),
        { Key: "External", Value: "keep" },
      );

      yield* stacks.destroy(empty);

      const { InternetGateways } = yield* describe;

      assert.isEmpty(InternetGateways ?? []);
    }).pipe(Effect.scoped, Effect.provide(integrationLayer)),
  180_000,
);
