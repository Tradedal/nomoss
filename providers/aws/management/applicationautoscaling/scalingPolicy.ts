import { makeApplicationAutoScalingClient } from "@nomoss/aws-sdk/application-auto-scaling";
import {
  DeleteScalingPolicyRequest,
  PutScalingPolicyRequest,
  type PutScalingPolicyResponse,
  type ScalingPolicy,
} from "@nomoss/aws-sdk/application-auto-scaling/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Schema,
  Stream,
} from "effect";
import {
  AWSScalingPolicyOutputsSchema,
  AWSScalingPolicyRequestSchema,
} from "../../generated/resources/applicationautoscaling/scalingpolicy.js";
import { awsUpsert } from "../upsert.js";
import { targetId } from "./targetId.js";

class ConflictingScalingTarget extends Data.TaggedError(
  "ConflictingScalingTarget",
) {
  override get message() {
    return "Specify ScalingTargetId or the resource ID, scalable dimension and service namespace.";
  }
}

const identity = AWSScalingPolicyOutputsSchema.pipe(
  Schema.fieldsAssign({
    Arn: AwsArn,
    ScalableDimension: DeleteScalingPolicyRequest.fields.ScalableDimension,
  }),
);
const outputs = (
  { ScalableDimension }: DeleteScalingPolicyRequest,
  { PolicyARN }: PutScalingPolicyResponse,
) =>
  Schema.decodeUnknownEffect(identity)({ Arn: PolicyARN, ScalableDimension });

// The CDK lists the cooldowns that AWS may return for an omitted setting.
// See refs/aws-cdk/packages/aws-cdk-lib/aws-applicationautoscaling/lib/target-tracking-scaling-policy.ts
// (scaleInCooldown and scaleOutCooldown) and refs/effect/packages/effect/src/Match.ts (whenOr).
const cooldown = Match.type<ScalingPolicy["ServiceNamespace"]>().pipe(
  Match.whenOr(
    "ecs",
    "ec2",
    "elasticmapreduce",
    "appstream",
    "rds",
    "sagemaker",
    "custom-resource",
    () => 300,
  ),
  Match.whenOr("dynamodb", "comprehend", "lambda", () => 0),
  Match.orElse(() => undefined),
);

// A removed step or metric still controls capacity if AWS retains it.
// Compare complete configurations after accounting for provider defaults.
// See refs/aws-api-models/models/application-auto-scaling/service/2016-02-06/application-auto-scaling-2016-02-06.json
// (StepScalingPolicyConfiguration and PredictiveScalingPolicyConfiguration)
// and refs/effect/packages/effect/src/Equal.ts (equals).
const configuration = (policy: ScalingPolicy | PutScalingPolicyRequest) => ({
  type: policy.PolicyType,
  tracking: Option.fromUndefinedOr(
    policy.TargetTrackingScalingPolicyConfiguration,
  ).pipe(
    Option.map((settings) => ({
      DisableScaleIn: false,
      ScaleInCooldown: cooldown(policy.ServiceNamespace),
      ScaleOutCooldown: cooldown(policy.ServiceNamespace),
      ...settings,
    })),
  ),
  step: Option.fromUndefinedOr(policy.StepScalingPolicyConfiguration).pipe(
    Option.map((settings) => ({
      Cooldown: 300,
      MetricAggregationType: "Average",
      ...settings,
    })),
  ),
  forecast: Option.fromUndefinedOr(
    policy.PredictiveScalingPolicyConfiguration,
  ).pipe(
    Option.map((settings) => ({
      Mode: "ForecastOnly",
      SchedulingBufferTime: 300,
      MaxCapacityBreachBehavior: "HonorMaxCapacity",
      ...settings,
    })),
  ),
});

/**
 * The ScalingPolicyManagement service resolves either form of target identity
 * before it looks up a policy. AWS uses the same name on different targets,
 * so a read must include the target and check the saved policy ARN.
 *
 * @see ../../../../refs/aws-api-models/models/application-auto-scaling/service/2016-02-06/application-auto-scaling-2016-02-06.json (PutScalingPolicy and DescribeScalingPolicies)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runHead)
 */
export class ScalingPolicyManagement extends Context.Service<ScalingPolicyManagement>()(
  "@nomoss/aws-provider/management/applicationautoscaling/scalingPolicy/ScalingPolicyManagement",
  {
    make: Effect.gen(function* () {
      const client = yield* makeApplicationAutoScalingClient;

      return yield* awsUpsert({
        declaration: AWSScalingPolicyRequestSchema,
        request: PutScalingPolicyRequest,
        key: DeleteScalingPolicyRequest,
        identity,
        prepare: Effect.fnUntraced(function* ({
          ScalingTargetId,
          ...settings
        }) {
          const target = yield* Option.match(
            Option.fromUndefinedOr(ScalingTargetId),
            {
              onNone: () => Effect.succeed({}),
              onSome: (id) =>
                Schema.decodeUnknownEffect(targetId)(id).pipe(
                  Effect.filterOrFail(
                    () =>
                      settings.ServiceNamespace === undefined &&
                      settings.ResourceId === undefined &&
                      settings.ScalableDimension === undefined,
                    () => new ConflictingScalingTarget(),
                  ),
                ),
            },
          );
          return {
            input: { ...settings, ...target },
            matches: (
              request: PutScalingPolicyRequest,
              observed: ScalingPolicy,
            ) => Equal.equals(configuration(request), configuration(observed)),
          };
        }),
        read: ({ PolicyName, ...target }) =>
          client
            .describeScalingPoliciesPages({
              ...target,
              PolicyNames: [PolicyName],
            })
            .pipe(
              Stream.flatMap(({ ScalingPolicies }) =>
                Stream.fromIterable(ScalingPolicies ?? []),
              ),
              Stream.filter(
                (policy: ScalingPolicy) =>
                  policy.PolicyName === PolicyName &&
                  policy.ServiceNamespace === target.ServiceNamespace &&
                  policy.ScalableDimension === target.ScalableDimension &&
                  policy.ResourceId === target.ResourceId,
              ),
              Stream.runHead,
            ),
        outputs,
        write: client.putScalingPolicy,
        remove: client.deleteScalingPolicy,
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    ScalingPolicyManagement,
    ScalingPolicyManagement.make,
  );
}
