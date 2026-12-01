import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws/ec2";
import { Effect, Exit, Layer } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import { NomossTracingLive } from "../../../../src/core/runtime/tracing.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

const integrationLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide([
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
  ]),
  Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
  Layer.merge(NomossTracingLive),
);

it.live(
  "A stack creates a VPC with its requested CIDR and removes it from AWS and saved state",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const ec2 = yield* makeEC2Client;
      const random = yield* SecureRandom.SecureRandom;
      const name = `nomoss-vpc-${yield* random.uuidV4()}`;
      const vpcCidr = "10.77.0.0/16";

      // Destroy through an empty declaration so Nomoss must use the resource
      // type and AWS identity saved by apply. See
      // docs/application/resource-operations.md (Remove a resource).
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

      // The stack must return the VPC identity assigned by EC2. A lookup by
      // CIDR alone could mistakenly confirm a different network.
      const network = yield* stacks.Stack(
        name,
        AWSVPC({
          logicalId: "Network",
          props: { CidrBlock: vpcCidr },
        }).pipe(Effect.map((vpc) => () => ({ vpcId: vpc.VpcId }))),
      );

      const {
        outputs: { vpcId },
      } = yield* stacks.apply(network);

      const readVpc = () =>
        ec2.describeVpcs({ Filters: [{ Name: "vpc-id", Values: [vpcId] }] });
      const { Vpcs } = yield* readVpc();

      assert.deepStrictEqual(
        Vpcs?.map(({ VpcId, CidrBlock }) => ({ VpcId, CidrBlock })),
        [{ VpcId: vpcId, CidrBlock: vpcCidr }],
      );

      yield* stacks.destroy(empty);

      const removedVpc = yield* readVpc();
      const saved = yield* state.readSavedStates(name);

      assert.isEmpty(removedVpc.Vpcs ?? []);
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(
      Effect.scoped,
      Effect.withSpan("VpcIntegration.createAndRemove"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);
