import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { Effect, Layer } from "effect";
import { AWSRouteTable } from "../../providers/aws/generated/resources/ec2/routetable.js";
import { AWSSubnet } from "../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSVPC } from "../../providers/aws/generated/resources/ec2/vpc.js";
import { AWSQueuePolicy } from "../../providers/aws/generated/resources/sqs/queuepolicy.js";
import { awsNativeStackLayer } from "../../providers/aws/runtime.js";
import { ResourceCommandExecutionFailed } from "../../src/core/resource/resourceCommandPolicy.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import { awsResourceTestLayer } from "../support/awsResourceTestLayer.js";

const declareNetwork = Effect.fnUntraced(function* () {
  const vpc = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.84.0.0/16" },
  });
  const subnet = yield* AWSSubnet({
    logicalId: "Subnet",
    props: { VpcId: vpc, CidrBlock: "10.84.1.0/24" },
  });

  return () => ({ VpcId: vpc.VpcId, SubnetId: subnet.SubnetId });
});

/**
 * Removing a VPC and its subnet from the declaration asks apply to delete
 * both saved resources. Confirming both are gone detects a deletion that
 * lost either policy or attempted to delete the VPC before its subnet.
 * @see ../../docs/application/resource-operations.md (Remove a resource)
 */
it.effect(
  "Applying a declaration without the network deletes the saved subnet and VPC",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const ec2 = yield* makeEC2Client;
      const stackName = "remove-saved-network";

      const stack = yield* stacks.Stack(stackName, declareNetwork());
      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );

      const { outputs } = yield* stacks.apply(stack);
      assert.isDefined(outputs.VpcId);
      assert.isDefined(outputs.SubnetId);

      const network = yield* ec2.describeSubnets({
        SubnetIds: [outputs.SubnetId],
      });
      assert.strictEqual(network.Subnets?.[0]?.VpcId, outputs.VpcId);

      yield* stacks.apply(empty);

      const absentVpc = yield* ec2
        .describeVpcs({ VpcIds: [outputs.VpcId] })
        .pipe(Effect.flip);
      const absentSubnet = yield* ec2
        .describeSubnets({ SubnetIds: [outputs.SubnetId] })
        .pipe(Effect.flip);
      const saved = yield* state.readSavedStates(stackName);
      assert.propertyVal(absentVpc, "code", "InvalidVpcID.NotFound");
      assert.propertyVal(absentSubnet, "code", "InvalidSubnetID.NotFound");
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(Effect.scoped, Effect.provide(awsResourceTestLayer)),
);

/**
 * A later stack run must remove a route table after its declaration has been
 * removed. The saved type selects its policy and the saved ID identifies the
 * table the stack can delete.
 *
 * @see ../../docs/application/resource-operations.md (Remove a resource)
 * @see ../../refs/effect/packages/effect/src/Layer.ts (fresh)
 */
it.effect(
  "Destroy removes a previously applied route table after its declaration disappears",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const name = "saved-route-table";
      const stack = yield* stacks.Stack(
        name,
        AWSRouteTable({
          logicalId: "PrivateRoutes",
          props: { VpcId: "vpc-00000000000000001" },
        }).pipe(Effect.map((table) => () => table.RouteTableId)),
      );

      const { outputs } = yield* stacks.apply(stack);
      const routeTableId = yield* Effect.fromNullishOr(outputs);

      const savedState = yield* ResourceStackOperations.use((stacks) =>
        stacks
          .Stack(
            name,
            Effect.succeed(() => undefined),
          )
          .pipe(
            Effect.flatMap(stacks.destroy),
            Effect.andThen(
              ResourceStateStore.use((state) => state.readSavedStates(name)),
            ),
          ),
      ).pipe(
        Effect.provide(
          Layer.fresh(
            resourceStackOperationsLayer.pipe(
              Layer.provideMerge(awsNativeStackLayer),
            ),
          ),
        ),
      );

      const absent = yield* ec2
        .describeRouteTables({ RouteTableIds: [routeTableId] })
        .pipe(Effect.flip);

      assert.propertyVal(absent, "code", "InvalidRouteTableID.NotFound");
      assert.isEmpty(savedState);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "Applying an SQS QueuePolicy reports that native management is unsupported",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const stack = yield* stacks.Stack(
        "unsupported-aws-queue-policy",
        AWSQueuePolicy({
          logicalId: "QueuePolicy",
          props: {
            Queues: [
              "https://sqs.us-east-1.amazonaws.com/111122223333/reports",
            ],
            PolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                {
                  Effect: "Allow",
                  Principal: {
                    AWS: "arn:aws:iam::111122223333:role/report-writer",
                  },
                  Action: "sqs:SendMessage",
                  Resource: "arn:aws:sqs:us-east-1:111122223333:reports",
                },
              ],
            },
          },
        }).pipe(Effect.map((policy) => () => policy.Id)),
      );

      const failure = yield* stacks.apply(stack).pipe(
        Effect.flip,
        Effect.filterOrFail(
          (failure) => failure instanceof ResourceCommandExecutionFailed,
          (failure) => failure,
        ),
      );

      assert.propertyVal(failure.cause, "_tag", "ResourceCommandUnsupported");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
