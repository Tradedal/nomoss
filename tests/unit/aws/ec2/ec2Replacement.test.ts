import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { Effect } from "effect";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
import {
  AWSVolumeAttachment,
  AWSVolumeAttachmentResourceSchema,
} from "../../../../providers/aws/generated/resources/ec2/volumeattachment.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { ResourceNodeSchema } from "../../../../src/core/resource/model.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const initialVpc = "10.78.0.0/16";
const initialSubnet = "10.78.1.0/24";
const overlappingSubnet = "10.78.1.0/25";

it.effect(
  "Changing the device on the same instance plans to detach the volume before reattaching it",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const name = "change-volume-device";
      const logicalId = "DataDisk";
      const identity = {
        VolumeId: "vol-0123456789abcdef0",
        InstanceId: "i-0123456789abcdef0",
      };
      const attached = ResourceNodeSchema.make({
        key: { logicalId },
        schema: AWSVolumeAttachmentResourceSchema,
        props: { ...identity, Device: "/dev/sdf" },
        outputs: identity,
      });

      yield* state.saveResources(name, [attached]);

      const revised = yield* stacks.Stack(
        name,
        AWSVolumeAttachment({
          logicalId,
          props: { ...identity, Device: "/dev/sdg" },
        }).pipe(Effect.map((attachment) => () => attachment.VolumeId)),
      );
      const { plan } = yield* stacks.planPrepared(revised);

      const replacement = yield* Effect.fromNullishOr(
        plan.createOrUpdate.flat().find((action) => action._tag === "Replace"),
      );

      assert.deepStrictEqual(
        replacement.operations.map(({ _tag }) => _tag),
        ["Destroy", "Create"],
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

/** The network declaration passes the VPC resource to the subnet so the stack resolves the provider ID. */
const declareNetwork = Effect.fn("Ec2Replacement.declareNetwork")(function* (
  vpcCidr: string,
  subnetCidr: string,
) {
  const vpc = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: vpcCidr },
  });

  const subnet = yield* AWSSubnet({
    logicalId: "Subnet",
    props: { VpcId: vpc, CidrBlock: subnetCidr },
  });

  return () => ({ vpcId: vpc.VpcId, subnetId: subnet.SubnetId });
});

const checkNetworkReplacement = Effect.fnUntraced(function* (
  original: {
    readonly vpcId?: string | undefined;
    readonly subnetId?: string | undefined;
  },
  successor: {
    readonly vpcId?: string | undefined;
    readonly subnetId?: string | undefined;
  },
) {
  const ec2 = yield* makeEC2Client;

  assert.isDefined(original.vpcId);
  assert.isDefined(original.subnetId);
  assert.isDefined(successor.vpcId);
  assert.isDefined(successor.subnetId);

  const { Vpcs } = yield* ec2.describeVpcs({ VpcIds: [successor.vpcId] });
  const { Subnets } = yield* ec2.describeSubnets({
    SubnetIds: [successor.subnetId],
  });
  const previousVpc = yield* ec2
    .describeVpcs({ VpcIds: [original.vpcId] })
    .pipe(Effect.flip);
  const previousSubnet = yield* ec2
    .describeSubnets({ SubnetIds: [original.subnetId] })
    .pipe(Effect.flip);

  assert.deepStrictEqual(
    Vpcs?.map(({ VpcId }) => VpcId),
    [successor.vpcId],
  );
  assert.deepStrictEqual(
    Subnets?.map(({ SubnetId, VpcId }) => ({ SubnetId, VpcId })),
    [{ SubnetId: successor.subnetId, VpcId: successor.vpcId }],
  );
  assert.propertyVal(previousVpc, "code", "InvalidVpcID.NotFound");
  assert.propertyVal(previousSubnet, "code", "InvalidSubnetID.NotFound");
});

it.effect(
  "A network revision moves its subnet before removing the previous VPC",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const name = "replace-network";
      const initial = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, initialSubnet),
      );

      const { outputs: original } = yield* stacks.apply(initial);

      const revised = yield* stacks.Stack(
        name,
        declareNetwork("10.79.0.0/16", "10.79.1.0/24"),
      );

      const { outputs: successor } = yield* stacks.apply(revised);

      yield* checkNetworkReplacement(original, successor);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

/**
 * The replacement regression case covers a subnet whose only changed input is
 * the new ID of its VPC. The subnet must move before the stack retires the
 * old VPC.
 *
 * @see ../../../../docs/design/resource-operations.md (Replace a resource)
 */
it.effect(
  "An unchanged subnet moves when its VPC reference resolves to a successor",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const name = "replace-vpc-reference";
      const initial = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, initialSubnet),
      );

      const { outputs: original } = yield* stacks.apply(initial);

      const revised = yield* stacks.Stack(
        name,
        declareNetwork("10.78.0.0/17", initialSubnet),
      );

      const { outputs: successor } = yield* stacks.apply(revised);

      yield* checkNetworkReplacement(original, successor);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "A corrected revision can replace a subnet after a definitive rejection",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const aws = yield* AwsResponseFixture;

      const name = "correct-subnet-range";
      const initial = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, initialSubnet),
      );

      const { outputs: original } = yield* stacks.apply(initial);
      assert.isDefined(original.vpcId);
      assert.isDefined(original.subnetId);

      yield* aws.rejectSubnetCidr(original.vpcId, overlappingSubnet);

      const conflict = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, overlappingSubnet),
      );

      const failure = yield* stacks.apply(conflict).pipe(Effect.flip);

      const afterRejection = yield* ec2.describeSubnets({
        SubnetIds: [original.subnetId],
      });

      assert.nestedPropertyVal(failure, "cause.code", "InvalidSubnet.Conflict");
      assert.deepStrictEqual(
        afterRejection.Subnets?.map(({ SubnetId }) => SubnetId),
        [original.subnetId],
      );

      const correctedCidr = "10.78.2.0/24";
      const corrected = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, correctedCidr),
      );

      const { outputs: replacement } = yield* stacks.apply(corrected);
      assert.isDefined(replacement.subnetId);

      const { Subnets } = yield* ec2.describeSubnets({
        SubnetIds: [replacement.subnetId],
      });
      const previousSubnet = yield* ec2
        .describeSubnets({ SubnetIds: [original.subnetId] })
        .pipe(Effect.flip);

      assert.notStrictEqual(replacement.subnetId, original.subnetId);
      assert.propertyVal(previousSubnet, "code", "InvalidSubnetID.NotFound");
      assert.deepStrictEqual(
        Subnets?.map(({ SubnetId, CidrBlock }) => ({ SubnetId, CidrBlock })),
        [{ SubnetId: replacement.subnetId, CidrBlock: correctedCidr }],
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
