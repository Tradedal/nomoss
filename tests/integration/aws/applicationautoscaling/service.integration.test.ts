import { assert, it } from "@effect/vitest";
import { makeApplicationAutoScalingClient } from "@nomoss/aws-sdk/application-auto-scaling";
import { Effect, Match } from "effect";
import { AWSScalableTarget } from "../../../../providers/aws/generated/resources/applicationautoscaling/scalabletarget.js";
import {
  AWSScalingPolicy,
  type AWSScalingPolicyProps,
} from "../../../../providers/aws/generated/resources/applicationautoscaling/scalingpolicy.js";
import { AWSCluster } from "../../../../providers/aws/generated/resources/ecs/cluster.js";
import { AWSService } from "../../../../providers/aws/generated/resources/ecs/service.js";
import { AWSTaskDefinition } from "../../../../providers/aws/generated/resources/ecs/taskdefinition.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

/**
 * An operator can change a service's capacity rules while the service has
 * no running tasks. A stale schedule could restore the old limits later.
 *
 * @see ../../../../refs/aws-api-models/models/application-auto-scaling/service/2016-02-06/application-auto-scaling-2016-02-06.json (DescribeScheduledActions and DescribeScalingPolicies)
 */
it.live(
  "An ECS service keeps its scaling target when the stack changes policy and removes a schedule",
  () =>
    Effect.gen(function* () {
      const { name, stacks, deploy, deployChange } =
        yield* openAwsIntegrationStack("scaling");
      const client = yield* makeApplicationAutoScalingClient;
      const key = {
        ServiceNamespace: "ecs",
        ScalableDimension: "ecs:service:DesiredCount",
        ResourceId: `service/${name}/${name}`,
      } as const;

      const service = Effect.fnUntraced(function* () {
        const cluster = yield* AWSCluster({
          logicalId: "Cluster",
          props: { ClusterName: name },
        });
        const task = yield* AWSTaskDefinition({
          logicalId: "Worker",
          props: {
            Family: name,
            ContainerDefinitions: [
              { Name: "worker", Image: "busybox", Memory: 64, Essential: true },
            ],
          },
        });
        return yield* AWSService({
          logicalId: "Workers",
          props: {
            Cluster: cluster,
            TaskDefinition: task,
            ServiceName: name,
            DesiredCount: 0,
            LaunchType: "EC2",
          },
        });
      });

      const tracking = (limit: number) => ({
        PolicyType: "TargetTrackingScaling",
        TargetTrackingScalingPolicyConfiguration: {
          TargetValue: limit,
          PredefinedMetricSpecification: {
            PredefinedMetricType: "ECSServiceAverageCPUUtilization",
          },
        },
      });
      const rules = Effect.fnUntraced(function* (
        limit: number,
        policy: Omit<AWSScalingPolicyProps, "PolicyName" | "ScalingTargetId">,
      ) {
        const workers = yield* service();
        const shift = Match.value(limit).pipe(
          Match.when(1, () => ({
            Tags: { Team: "operations", Shift: "day" },
            ScheduledActions: [
              {
                ScheduledActionName: "day",
                Schedule: "cron(0 9 * * ? *)",
                ScalableTargetAction: { MaxCapacity: 1 },
              },
            ],
            SuspendedState: {
              DynamicScalingInSuspended: true,
              DynamicScalingOutSuspended: true,
              ScheduledScalingSuspended: true,
            },
          })),
          Match.orElse(() => ({
            Tags: { Team: "operations" },
            SuspendedState: { DynamicScalingOutSuspended: true },
          })),
        );
        const target = yield* AWSScalableTarget({
          logicalId: "Capacity",
          props: {
            ...key,
            MinCapacity: 0,
            MaxCapacity: limit,
            ...shift,
          },
        });
        yield* stacks.requireBefore(
          workers.key,
          target.key,
          "Scaling requires an active ECS service",
        );
        const scaling = yield* AWSScalingPolicy({
          logicalId: "Demand",
          props: {
            PolicyName: name,
            ScalingTargetId: target,
            ...policy,
          },
        });
        return () => ({
          target: target.ScalableTargetARN,
          policy: scaling.Arn,
        });
      });

      const initial = yield* deploy(rules(1, tracking(50)));
      const policy = Effect.fnUntraced(function* () {
        const result = yield* client.describeScalingPolicies(key);
        return yield* Effect.fromNullishOr(result.ScalingPolicies?.[0]);
      });
      const capacity = Effect.fnUntraced(function* () {
        const { ScalableTargets } = yield* client.describeScalableTargets({
          ServiceNamespace: key.ServiceNamespace,
          ResourceIds: [key.ResourceId],
        });
        const actions = yield* client.describeScheduledActions(key);
        const tags = yield* client.listTagsForResource({
          ResourceARN: initial.target,
        });
        const current = yield* policy();

        return {
          paused:
            ScalableTargets?.[0]?.SuspendedState?.ScheduledScalingSuspended,
          schedules:
            actions.ScheduledActions?.map((item) => item.ScheduledActionName) ??
            [],
          shift: tags.Tags?.Shift,
          team: tags.Tags?.Team,
          utilization:
            current.TargetTrackingScalingPolicyConfiguration?.TargetValue,
        };
      });
      const updated = yield* deployChange(
        rules(2, tracking(60)),
        capacity(),
        {
          paused: true,
          schedules: ["day"],
          shift: "day",
          team: "operations",
          utilization: 50,
        },
        {
          paused: false,
          schedules: [],
          shift: undefined,
          team: "operations",
          utilization: 60,
        },
      );
      assert.deepStrictEqual(updated, initial);

      yield* client.tagResource({
        ResourceARN: initial.target,
        Tags: { Team: "external" },
      });
      const rejected = yield* stacks
        .Stack(name, rules(2, tracking(60)))
        .pipe(Effect.flatMap(stacks.reconcile), Effect.flip);
      assert.nestedPropertyVal(rejected, "cause._tag", "ResourceDrift");
      assert.strictEqual((yield* capacity()).team, "external");
      yield* client.tagResource({
        ResourceARN: initial.target,
        Tags: { Team: "operations" },
      });

      const step = yield* deploy(
        rules(2, {
          PolicyType: "StepScaling",
          StepScalingPolicyConfiguration: {
            AdjustmentType: "ChangeInCapacity",
            StepAdjustments: [
              { MetricIntervalLowerBound: 0, ScalingAdjustment: 1 },
            ],
          },
        }),
      );
      assert.strictEqual(step.target, initial.target);
      const observedStep = yield* policy();
      assert.strictEqual(
        observedStep.StepScalingPolicyConfiguration?.StepAdjustments?.[0]
          ?.ScalingAdjustment,
        1,
      );
      const forecast = yield* deployChange(
        rules(2, {
          PolicyType: "PredictiveScaling",
          PredictiveScalingPolicyConfiguration: {
            Mode: "ForecastOnly",
            MetricSpecifications: [
              {
                TargetValue: 60,
                PredefinedMetricPairSpecification: {
                  PredefinedMetricType: "ECSServiceCPUUtilization",
                },
              },
            ],
          },
        }),
        policy().pipe(Effect.map((current) => current.PolicyType)),
        "StepScaling",
        "PredictiveScaling",
      );
      assert.strictEqual(forecast.target, initial.target);

      // AWS removes all schedules when it deregisters the target. Keep an
      // external schedule in place during the first removal attempt and
      // release it before the fixture retries teardown on failure.
      // See refs/aws-api-models/models/application-auto-scaling/service/2016-02-06/application-auto-scaling-2016-02-06.json
      // (DeregisterScalableTarget) and refs/effect/packages/effect/src/Effect.ts (acquireUseRelease).
      const outside = { ...key, ScheduledActionName: "external" };
      const workers = Effect.fnUntraced(function* () {
        const retained = yield* service();
        return () => retained.Name;
      });
      yield* Effect.acquireUseRelease(
        client.putScheduledAction({
          ...outside,
          Schedule: "cron(0 9 * * ? *)",
          ScalableTargetAction: { MaxCapacity: 2 },
        }),
        Effect.fnUntraced(function* () {
          const blocked = yield* stacks
            .Stack(name, workers())
            .pipe(Effect.flatMap(stacks.apply), Effect.flip);
          assert.nestedPropertyVal(blocked, "cause._tag", "TargetInUse");
          const retained = yield* client.describeScheduledActions(key);
          assert.strictEqual(
            retained.ScheduledActions?.[0]?.ScheduledActionName,
            "external",
          );
        }),
        () => client.deleteScheduledAction(outside).pipe(Effect.asVoid),
      );

      assert.strictEqual(yield* deploy(workers()), name);
      const removed = yield* client.describeScalableTargets({
        ServiceNamespace: key.ServiceNamespace,
        ResourceIds: [key.ResourceId],
      });
      assert.isEmpty(removed.ScalableTargets ?? []);
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  600_000,
);
