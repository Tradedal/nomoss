import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { Effect, Exit, Layer } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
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

/**
 * The network declaration gives the subnet the VPC resource itself. The
 * stack must resolve the saved VPC ID before it can create the subnet.
 *
 * @see ../../../../docs/application/resource-operations.md (Create a resource)
 */
const networkDeclaration = Effect.fn("VpcIntegration.networkDeclaration")(
  function* ({
    vpcCidr = "10.78.0.0/16",
    cidr = "10.78.1.0/24",
    mapPublicIp = false,
  }: {
    vpcCidr?: string;
    cidr?: string;
    mapPublicIp?: boolean;
  } = {}) {
    const vpc = yield* AWSVPC({
      logicalId: "Network",
      props: { CidrBlock: vpcCidr },
    });

    const subnet = yield* AWSSubnet({
      logicalId: "Subnet",
      props: {
        VpcId: vpc,
        CidrBlock: cidr,
        MapPublicIpOnLaunch: mapPublicIp,
      },
    });

    return () => ({ vpcId: vpc.VpcId, subnetId: subnet.SubnetId });
  },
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

it.live(
  "A stack changes public IP assignment on a subnet in its own VPC and removes both",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const ec2 = yield* makeEC2Client;
      const random = yield* SecureRandom.SecureRandom;
      const name = `nomoss-subnet-${yield* random.uuidV4()}`;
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

      const initial = yield* stacks.Stack(name, networkDeclaration());

      const {
        outputs: { vpcId, subnetId },
      } = yield* stacks.apply(initial);

      const readSubnet = () =>
        ec2.describeSubnets({
          Filters: [{ Name: "subnet-id", Values: [subnetId] }],
        });
      const created = yield* readSubnet();

      assert.deepStrictEqual(
        created.Subnets?.map(({ VpcId, CidrBlock }) => ({ VpcId, CidrBlock })),
        [{ VpcId: vpcId, CidrBlock: "10.78.1.0/24" }],
      );

      const revised = yield* stacks.Stack(
        name,
        networkDeclaration({ mapPublicIp: true }),
      );

      yield* stacks.apply(revised);

      const updated = yield* readSubnet();

      assert.deepStrictEqual(
        updated.Subnets?.map(({ MapPublicIpOnLaunch }) => MapPublicIpOnLaunch),
        [true],
      );

      // An empty declaration exercises teardown using saved dependencies.
      // EC2 rejects removal of the VPC while the subnet still exists.
      // See docs/application/resource-operations.md (Remove a resource).
      yield* stacks.destroy(empty);

      const removedSubnet = yield* readSubnet();
      const removedVpc = yield* ec2.describeVpcs({
        Filters: [{ Name: "vpc-id", Values: [vpcId] }],
      });
      const saved = yield* state.readSavedStates(name);

      assert.isEmpty(removedSubnet.Subnets ?? []);
      assert.isEmpty(removedVpc.Vpcs ?? []);
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(
      Effect.scoped,
      Effect.withSpan("VpcIntegration.manageSubnet"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "A corrected CIDR replaces the available subnet after EC2 rejects an overlapping range",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const random = yield* SecureRandom.SecureRandom;
      const name = `nomoss-subnet-replace-${yield* random.uuidV4()}`;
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

      const initial = yield* stacks.Stack(name, networkDeclaration());

      const { outputs: original } = yield* stacks.apply(initial);

      const newCidr = "10.78.2.0/24";
      const revised = yield* stacks.Stack(
        name,
        networkDeclaration({ cidr: newCidr }),
      );

      const { outputs: successor } = yield* stacks.apply(revised);
      const readNetwork = () =>
        ec2.describeSubnets({
          Filters: [{ Name: "vpc-id", Values: [original.vpcId] }],
        });
      const afterReplacement = yield* readNetwork();

      assert.notStrictEqual(successor.subnetId, original.subnetId);
      assert.deepStrictEqual(
        afterReplacement.Subnets?.map(({ SubnetId, CidrBlock }) => ({
          SubnetId,
          CidrBlock,
        })),
        [{ SubnetId: successor.subnetId, CidrBlock: newCidr }],
      );

      // EC2 rejects the overlapping request while the applied subnet
      // exists. Its rejection must leave the working subnet available.
      const conflicting = yield* stacks.Stack(
        name,
        networkDeclaration({ cidr: "10.78.2.0/25" }),
      );

      const rejected = yield* stacks.apply(conflicting).pipe(Effect.flip);

      assert.nestedPropertyVal(
        rejected,
        "cause.code",
        "InvalidSubnet.Conflict",
      );

      const afterConflict = yield* readNetwork();

      assert.deepStrictEqual(
        afterConflict.Subnets?.map(({ SubnetId, State }) => ({
          SubnetId,
          State,
        })),
        [{ SubnetId: successor.subnetId, State: "available" }],
      );

      const correctedCidr = "10.78.3.0/24";
      const corrected = yield* stacks.Stack(
        name,
        networkDeclaration({ cidr: correctedCidr }),
      );

      const { outputs: replacement } = yield* stacks.apply(corrected);
      const afterCorrection = yield* readNetwork();

      assert.notStrictEqual(replacement.subnetId, successor.subnetId);
      assert.deepStrictEqual(
        afterCorrection.Subnets?.map(({ SubnetId, CidrBlock }) => ({
          SubnetId,
          CidrBlock,
        })),
        [{ SubnetId: replacement.subnetId, CidrBlock: correctedCidr }],
      );

      yield* stacks.destroy(empty);

      const removed = yield* readNetwork();

      assert.isEmpty(removed.Subnets ?? []);
    }).pipe(
      Effect.scoped,
      Effect.withSpan("VpcIntegration.replaceSubnet"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "Replacing a VPC moves its declared subnet before removing the previous VPC",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const random = yield* SecureRandom.SecureRandom;
      const name = `nomoss-vpc-replace-${yield* random.uuidV4()}`;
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

      const initial = yield* stacks.Stack(name, networkDeclaration());

      const { outputs: original } = yield* stacks.apply(initial);

      // EC2 refuses to remove the previous VPC while its subnet exists.
      // The subnet must use the successor VPC before the old network retires.
      const revised = yield* stacks.Stack(
        name,
        networkDeclaration({ vpcCidr: "10.79.0.0/16", cidr: "10.79.1.0/24" }),
      );

      const { outputs: successor } = yield* stacks.apply(revised);
      const { Subnets } = yield* ec2.describeSubnets({
        Filters: [
          {
            Name: "subnet-id",
            Values: [original.subnetId, successor.subnetId],
          },
        ],
      });
      const { Vpcs } = yield* ec2.describeVpcs({
        Filters: [
          { Name: "vpc-id", Values: [original.vpcId, successor.vpcId] },
        ],
      });

      assert.notStrictEqual(successor.vpcId, original.vpcId);
      assert.notStrictEqual(successor.subnetId, original.subnetId);
      assert.deepStrictEqual(
        Vpcs?.map(({ VpcId }) => VpcId),
        [successor.vpcId],
      );
      assert.deepStrictEqual(
        Subnets?.map(({ VpcId, SubnetId }) => ({ VpcId, SubnetId })),
        [{ VpcId: successor.vpcId, SubnetId: successor.subnetId }],
      );

      yield* stacks.destroy(empty);
    }).pipe(
      Effect.scoped,
      Effect.withSpan("VpcIntegration.replaceNetwork"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);
