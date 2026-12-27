import { assert, it } from "@effect/vitest";
import { makeSchedulerClient } from "@nomoss/aws-sdk/scheduler";
import { makeSQSClient } from "@nomoss/aws-sdk/sqs";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import {
  AWSSchedule,
  type AWSScheduleProps,
} from "../../../../providers/aws/generated/resources/scheduler/schedule.js";
import { AWSScheduleGroup } from "../../../../providers/aws/generated/resources/scheduler/schedulegroup.js";
import { AWSQueue } from "../../../../providers/aws/generated/resources/sqs/queue.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const destination = Effect.fnUntraced(function* () {
  const queue = yield* AWSQueue({ logicalId: "Invoices", props: {} });

  const role = yield* AWSRole({
    logicalId: "Delivery",
    props: {
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "scheduler.amazonaws.com" },
            Action: "sts:AssumeRole",
          },
        ],
      },
      Policies: [
        {
          PolicyName: "DeliverInvoices",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: "sqs:SendMessage",
                Resource: queue.output("Arn"),
              },
            ],
          },
        },
      ],
    },
  });

  return () => ({
    Arn: queue.Arn,
    RoleArn: role.Arn,
    QueueUrl: queue.QueueUrl,
  });
});

it.live(
  "Enabling invoice delivery keeps the schedule and teardown protects an independent schedule in the group",
  () =>
    Effect.gen(function* () {
      const support = yield* openAwsIntegrationStack("invoices");
      const { name, stacks } = yield* openAwsIntegrationStack("billing");
      const scheduler = yield* makeSchedulerClient;
      const sqs = yield* makeSQSClient;
      const state = yield* ResourceStateStore;

      const { outputs } = yield* support.stacks
        .Stack(support.name, destination())
        .pipe(Effect.flatMap(support.stacks.apply));
      const { QueueUrl, ...target } = outputs;

      const billing = Effect.fnUntraced(function* (
        Input: string,
        settings: Pick<AWSScheduleProps, "State" | "Description">,
      ) {
        const group = yield* AWSScheduleGroup({
          logicalId: "Billing",
          props: { Tags: [{ Key: "Report", Value: Input }] },
        });

        const schedule = yield* AWSSchedule({
          logicalId: "Invoices",
          props: {
            ...settings,
            GroupName: group,
            ScheduleExpression: "rate(1 minute)",
            FlexibleTimeWindow: { Mode: "OFF" },
            Target: { ...target, Input },
          },
        });

        return () => ({
          Name: schedule.Name,
          GroupName: group.Name,
          groupArn: group.Arn,
          scheduleArn: schedule.Arn,
        });
      });

      const draft = yield* stacks.Stack(
        name,
        billing("draft", {
          State: "DISABLED",
          Description: "Awaiting approval",
        }),
      );

      const { outputs: original } = yield* stacks.apply(draft);
      const { Name, GroupName } = original;
      const read = scheduler.getSchedule({ Name, GroupName });

      assert.deepInclude(yield* read, {
        State: "DISABLED",
        Description: "Awaiting approval",
      });

      const approved = yield* stacks.Stack(name, billing("approved", {}));

      const { outputs: revised } = yield* stacks.apply(approved);

      assert.deepStrictEqual(revised, original);

      const current = yield* read;

      assert.strictEqual(current.Arn, original.scheduleArn);
      assert.strictEqual(current.State, "ENABLED");
      assert.strictEqual(current.Description ?? "", "");

      const { Tags } = yield* scheduler.listTagsForResource({
        ResourceArn: original.groupArn,
      });

      assert.deepInclude(Tags ?? [], { Key: "Report", Value: "approved" });

      const delivery = yield* sqs
        .receiveMessage({ QueueUrl, WaitTimeSeconds: 20 })
        .pipe(
          Effect.repeat({
            until: ({ Messages }) => Boolean(Messages?.length),
            times: 5,
          }),
        );

      assert.strictEqual(delivery.Messages?.[0]?.Body, "approved");

      const independent = { Name: "ledger", GroupName };
      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      const missing = AwsServiceError.hasCode("ResourceNotFoundException");

      const verifyProtection = Effect.fnUntraced(function* () {
        const { ScheduleArn } = yield* Effect.acquireRelease(
          scheduler.createSchedule({
            ...independent,
            State: "DISABLED",
            ScheduleExpression: "rate(1 day)",
            FlexibleTimeWindow: { Mode: "OFF" },
            Target: target,
          }),
          () =>
            scheduler.deleteSchedule(independent).pipe(
              Effect.catchIf(missing, () => Effect.void),
              Effect.orDie,
            ),
        );

        const blocked = yield* stacks.destroy(empty).pipe(Effect.flip);

        assert.nestedPropertyVal(
          blocked,
          "cause._tag",
          "ScheduleGroupNotEmpty",
        );
        assert.isTrue(missing(yield* read.pipe(Effect.flip)));
        assert.strictEqual(
          (yield* scheduler.getSchedule(independent)).Arn,
          ScheduleArn,
        );

        const saved = yield* state.loadResources(name);

        assert.deepInclude(
          saved.find((node) => node.key.logicalId === "Billing")?.outputs,
          {
            Arn: original.groupArn,
          },
        );
      }, Effect.scoped);

      yield* verifyProtection();

      yield* stacks.destroy(empty);

      assert.isTrue(
        missing(
          yield* scheduler
            .getScheduleGroup({ Name: GroupName })
            .pipe(Effect.flip),
        ),
      );
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
