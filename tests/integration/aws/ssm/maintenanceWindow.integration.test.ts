import { assert, it } from "@effect/vitest";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Match } from "effect";
import { AWSMaintenanceWindow } from "../../../../providers/aws/generated/resources/ssm/maintenancewindow.js";
import { AWSMaintenanceWindowTarget } from "../../../../providers/aws/generated/resources/ssm/maintenancewindowtarget.js";
import { AWSMaintenanceWindowTask } from "../../../../providers/aws/generated/resources/ssm/maintenancewindowtask.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const maintenance = Effect.fnUntraced(function* (
  Name: string,
  revised: boolean,
) {
  const revision = Match.value(revised).pipe(
    Match.when(true, () => ({
      schedule: { Schedule: "rate(14 days)" },
      task: { Priority: 2 },
      fleet: `${Name}-next`,
    })),
    Match.orElse(() => ({
      schedule: { Schedule: "rate(7 days)", Description: "Weekly maintenance" },
      task: { Priority: 1, Description: "Inventory check" },
      fleet: Name,
    })),
  );

  const window = yield* AWSMaintenanceWindow({
    logicalId: "Maintenance",
    props: {
      Name,
      AllowUnassociatedTargets: false,
      Duration: 3,
      Cutoff: 1,
      StartDate: "2099-01-01T00:00:00Z",
      ...revision.schedule,
    },
  });

  const target = yield* AWSMaintenanceWindowTarget({
    logicalId: "Fleet",
    props: {
      WindowId: window,
      ResourceType: "INSTANCE",
      Targets: [{ Key: "tag:NomossTest", Values: [revision.fleet] }],
    },
  });

  const task = yield* AWSMaintenanceWindowTask({
    logicalId: "Inventory",
    props: {
      WindowId: window,
      Targets: [{ Key: "WindowTargetIds", Values: [target] }],
      TaskArn: "AWS-RunShellScript",
      TaskType: "RUN_COMMAND",
      TaskInvocationParameters: {
        MaintenanceWindowRunCommandParameters: {
          Parameters: { commands: ["uname -s"] },
        },
      },
      MaxConcurrency: "1",
      MaxErrors: "0",
      ...revision.task,
    },
  });

  return () => ({
    window: window.WindowId,
    target: target.WindowTargetId,
    task: task.WindowTaskId,
  });
});

it.live(
  "Rescheduling maintenance updates the fleet and task priority without replacing either registration",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("maintenance");
      const ssm = yield* makeSSMClient;
      const iam = yield* makeIAMClient;
      const state = yield* ResourceStateStore;

      const { Role } = yield* iam.getRole({
        RoleName: "AWSServiceRoleForAmazonSSM",
      });
      assert.strictEqual(Role.Path, "/aws-service-role/ssm.amazonaws.com/");

      const apply = (revised: boolean) =>
        stacks
          .Stack(name, maintenance(name, revised))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply(false);
      const WindowId = yield* Effect.fromNullishOr(original.window);

      const read = ssm.getMaintenanceWindow({ WindowId });
      const targets = ssm.describeMaintenanceWindowTargets({ WindowId });
      const WindowTaskId = yield* Effect.fromNullishOr(original.task);
      const task = ssm.getMaintenanceWindowTask({ WindowId, WindowTaskId });

      assert.deepInclude(yield* task, {
        Priority: 1,
        Description: "Inventory check",
        Targets: [{ Key: "WindowTargetIds", Values: [original.target] }],
      });

      assert.strictEqual((yield* read).Description, "Weekly maintenance");
      assert.deepStrictEqual((yield* targets).Targets?.[0]?.Targets, [
        { Key: "tag:NomossTest", Values: [name] },
      ]);

      const { outputs: updated } = yield* apply(true);

      const window = yield* read;
      const { Targets } = yield* targets;
      const registration = yield* task;

      assert.strictEqual(registration.Priority, 2);
      assert.strictEqual(registration.Description ?? "", "");

      const saved = yield* state.loadResources(name);
      assert.deepInclude(
        saved.find((n) => n.key.logicalId === "Inventory")?.outputs,
        { WindowId, WindowTaskId },
      );

      assert.deepStrictEqual(updated, original);
      assert.strictEqual(window.Schedule, "rate(14 days)");
      assert.strictEqual(window.Description ?? "", "");

      assert.lengthOf(Targets ?? [], 1);
      assert.deepInclude(Targets?.[0], {
        WindowTargetId: original.target,
        Targets: [{ Key: "tag:NomossTest", Values: [`${name}-next`] }],
      });

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      assert.isEmpty(yield* state.loadResources(name));

      assert.isTrue(
        AwsServiceError.hasCode("DoesNotExistException")(
          yield* task.pipe(Effect.flip),
        ),
      );

      assert.isTrue(
        AwsServiceError.hasCode("DoesNotExistException")(
          yield* read.pipe(Effect.flip),
        ),
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
