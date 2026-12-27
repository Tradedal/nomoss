import { assert, it } from "@effect/vitest";
import {
  AWSDBProxyTargetGroup,
  type AWSDBProxyTargetGroupProps,
} from "@nomoss/aws-provider/resources/rds/dbproxytargetgroup";
import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import { Effect } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const group = { DBProxyName: "reports", TargetGroupName: "default" } as const;

const reports = (props: AWSDBProxyTargetGroupProps) =>
  AWSDBProxyTargetGroup({ logicalId: "Database", props }).pipe(
    Effect.map((target) => () => target.TargetGroupArn),
  );

it.effect(
  "The stack recovers a switch to a cluster and preserves later registrations and pool settings",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const fixture = yield* AwsResponseFixture;
      const rds = yield* makeRDSClient;

      const readGroup = rds.describeDBProxyTargetGroups(group);
      const readTargets = rds.describeDBProxyTargets(group);

      const initial = yield* stacks.Stack(
        "reports",
        reports({
          ...group,
          DBInstanceIdentifiers: ["primary"],
          ConnectionPoolConfigurationInfo: {
            MaxConnectionsPercent: 80,
            MaxIdleConnectionsPercent: 20,
            ConnectionBorrowTimeout: 30,
          },
        }),
      );

      const { outputs: arn } = yield* stacks.apply(initial);

      assert.strictEqual(
        arn,
        (yield* readGroup).TargetGroups?.[0]?.TargetGroupArn,
      );

      assert.deepInclude((yield* readTargets).Targets ?? [], {
        Type: "RDS_INSTANCE",
        RdsResourceId: "primary",
      });

      const revised = yield* stacks.Stack(
        "reports",
        reports({
          ...group,
          DBClusterIdentifiers: ["warehouse"],
          ConnectionPoolConfigurationInfo: { MaxConnectionsPercent: 60 },
        }),
      );

      yield* fixture.rds.interruptRegistration;

      const failure = yield* stacks.apply(revised).pipe(Effect.flip);

      assert.nestedPropertyVal(failure, "cause.code", "AccessDenied");

      assert.deepStrictEqual((yield* readTargets).Targets, [
        { Type: "TRACKED_CLUSTER", TrackedClusterId: "warehouse" },
      ]);

      const { outputs: recovered } = yield* stacks.apply(revised);

      assert.strictEqual(recovered, arn);

      assert.deepInclude(
        (yield* readGroup).TargetGroups?.[0]?.ConnectionPoolConfig,
        {
          MaxConnectionsPercent: 60,
          MaxIdleConnectionsPercent: 30,
          ConnectionBorrowTimeout: 120,
        },
      );

      const released = yield* stacks.Stack(
        "reports",
        reports({
          ...group,
          ConnectionPoolConfigurationInfo: { MaxConnectionsPercent: 60 },
        }),
      );

      yield* stacks.apply(released);

      assert.isEmpty((yield* readTargets).Targets ?? []);

      yield* rds.modifyDBProxyTargetGroup({
        ...group,
        ConnectionPoolConfig: { ConnectionBorrowTimeout: 45 },
      });

      yield* rds.registerDBProxyTargets({
        ...group,
        DBInstanceIdentifiers: ["external"],
      });

      const empty = yield* stacks.Stack(
        "reports",
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      const retained = (yield* readGroup).TargetGroups?.[0];

      assert.strictEqual(retained?.TargetGroupArn, arn);
      assert.deepInclude(retained?.ConnectionPoolConfig, {
        MaxConnectionsPercent: 100,
        ConnectionBorrowTimeout: 45,
      });
      assert.deepStrictEqual((yield* readTargets).Targets, [
        { Type: "RDS_INSTANCE", RdsResourceId: "external" },
      ]);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "Teardown keeps the saved identity and leaves a replacement proxy group untouched",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const fixture = yield* AwsResponseFixture;
      const rds = yield* makeRDSClient;

      const stack = yield* stacks.Stack(
        "reports",
        reports({
          ...group,
          DBInstanceIdentifiers: ["primary"],
        }),
      );

      yield* stacks.apply(stack);

      yield* fixture.rds.replaceGroup;

      yield* stacks.destroy(stack).pipe(Effect.flip);

      const { Targets } = yield* rds.describeDBProxyTargets(group);

      assert.deepInclude(Targets ?? [], {
        Type: "RDS_INSTANCE",
        RdsResourceId: "primary",
      });
      assert.lengthOf(yield* state.loadResources("reports"), 1);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
