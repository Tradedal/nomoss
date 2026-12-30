// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSLifecycleHookProps = typeof AWSLifecycleHookPropsSchema.Type;

export const AWSLifecycleHookResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "autoscaling",
    resource: "lifecyclehook",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AutoScalingGroupName"], ["LifecycleHookName"]],
    },
    primaryIdentifier: [
      "/properties/AutoScalingGroupName",
      "/properties/LifecycleHookName",
    ],
  });

export const AWSLifecycleHookPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AutoScalingGroupName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("autoscaling"),
            resource: Schema.Literal("autoscalinggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AutoScalingGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the Auto Scaling group for the lifecycle hook.",
      }),
    ]),
    DefaultResult: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The valid values are CONTINUE and ABANDON (default).",
      }),
    ),
    HeartbeatTimeout: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from 30 to 7200 seconds. The default value is 3600 seconds (1 hour). If the lifecycle hook times out, Amazon EC2 Auto Scaling performs the action that you specified in the DefaultResult property.",
      }).check(Schema.isInt()),
    ),
    LifecycleHookName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the lifecycle hook.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    LifecycleTransition: Schema.String.annotate({
      description:
        "The instance state to which you want to attach the lifecycle hook.",
    }),
    NotificationMetadata: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Additional information that is included any time Amazon EC2 Auto Scaling sends a message to the notification target.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1023)),
    ),
    NotificationTargetARN: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("sns"),
              resource: Schema.Literal("topic"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TopicArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("sqs"),
              resource: Schema.Literal("queue"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling uses to notify you when an instance is in the transition state for the lifecycle hook. You can specify an Amazon SQS queue or an Amazon SNS topic. The notification message includes the following information: lifecycle action token, user account ID, Auto Scaling group name, lifecycle hook name, instance ID, lifecycle transition, and notification metadata.",
        }),
      ]),
    ),
    RoleARN: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target, for example, an Amazon SNS topic or an Amazon SQS queue.",
        }),
      ]),
    ),
  }),
  AWSLifecycleHookResourceSchema,
);

export type AWSLifecycleHookOutputs = typeof AWSLifecycleHookOutputsSchema.Type;

export const AWSLifecycleHookOutputsSchema = Schema.Struct({
  AutoScalingGroupName: Schema.String.annotate({
    description: "The name of the Auto Scaling group for the lifecycle hook.",
  }),
  LifecycleHookName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the lifecycle hook.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
});

export type AWSLifecycleHookRequest = typeof AWSLifecycleHookRequestSchema.Type;

export const AWSLifecycleHookRequestSchema = Schema.Struct({
  AutoScalingGroupName: Schema.String.annotate({
    description: "The name of the Auto Scaling group for the lifecycle hook.",
  }),
  DefaultResult: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The valid values are CONTINUE and ABANDON (default).",
    }),
  ),
  HeartbeatTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from 30 to 7200 seconds. The default value is 3600 seconds (1 hour). If the lifecycle hook times out, Amazon EC2 Auto Scaling performs the action that you specified in the DefaultResult property.",
    }).check(Schema.isInt()),
  ),
  LifecycleHookName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the lifecycle hook.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  LifecycleTransition: Schema.String.annotate({
    description:
      "The instance state to which you want to attach the lifecycle hook.",
  }),
  NotificationMetadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Additional information that is included any time Amazon EC2 Auto Scaling sends a message to the notification target.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1023)),
  ),
  NotificationTargetARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling uses to notify you when an instance is in the transition state for the lifecycle hook. You can specify an Amazon SQS queue or an Amazon SNS topic. The notification message includes the following information: lifecycle action token, user account ID, Auto Scaling group name, lifecycle hook name, instance ID, lifecycle transition, and notification metadata.",
    }),
  ),
  RoleARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target, for example, an Amazon SNS topic or an Amazon SQS queue.",
    }),
  ),
});

/**
 * The AWSLifecycleHookResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLifecycleHookResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("autoscaling"),
  resource: Schema.tag("lifecyclehook"),
});

/**
 * The AWSLifecycleHookResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLifecycleHookResource<
  Props = AWSLifecycleHookProps,
> extends ResourceDeclaration<
  typeof AWSLifecycleHookResourceTypeSchema.Type,
  Props
> {
  /**
   * The AutoScalingGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingGroupName() {
    return this.readOutput(
      "AutoScalingGroupName",
      AWSLifecycleHookOutputsSchema.fields.AutoScalingGroupName,
    );
  }
  /**
   * The LifecycleHookName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LifecycleHookName() {
    return this.readOutput(
      "LifecycleHookName",
      Schema.requiredKey(
        AWSLifecycleHookOutputsSchema.fields.LifecycleHookName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLifecycleHookOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLifecycleHookOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLifecycleHookDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLifecycleHookDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLifecycleHookResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLifecycleHookResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLifecycleHookResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLifecycleHookResource(fields);
}

/**
 * The AWSLifecycleHook function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLifecycleHook = Effect.fn("AWSLifecycleHook")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLifecycleHookProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLifecycleHookPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLifecycleHookResourceTypeSchema,
      {
        propsSchema: AWSLifecycleHookPropsSchema,
        requestSchema: AWSLifecycleHookRequestSchema,
        outputsSchema: AWSLifecycleHookOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLifecycleHookResource =
      createAWSLifecycleHookDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
