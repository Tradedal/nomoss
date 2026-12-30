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

export type AWSScheduledActionProps = typeof AWSScheduledActionPropsSchema.Type;

export const AWSScheduledActionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "autoscaling",
    resource: "scheduledaction",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AutoScalingGroupName"]],
    },
    primaryIdentifier: [
      "/properties/ScheduledActionName",
      "/properties/AutoScalingGroupName",
    ],
  });

export const AWSScheduledActionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    MinSize: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The minimum size of the Auto Scaling group.",
      }).check(Schema.isInt()),
    ),
    Recurrence: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The recurring schedule for the action, in Unix cron syntax format. When StartTime and EndTime are specified with Recurrence , they form the boundaries of when the recurring action starts and stops.",
      }),
    ),
    TimeZone: Schema.optionalKey(
      Schema.String.annotate({
        description: "The time zone for the cron expression.",
      }),
    ),
    EndTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The latest scheduled start time to return. If scheduled action names are provided, this parameter is ignored.",
      }),
    ),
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
        description: "The name of the Auto Scaling group.",
      }),
    ]),
    StartTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The earliest scheduled start time to return. If scheduled action names are provided, this parameter is ignored.",
      }),
    ),
    DesiredCapacity: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.",
      }).check(Schema.isInt()),
    ),
    MaxSize: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The minimum size of the Auto Scaling group.",
      }).check(Schema.isInt()),
    ),
  }),
  AWSScheduledActionResourceSchema,
);

export type AWSScheduledActionOutputs =
  typeof AWSScheduledActionOutputsSchema.Type;

export const AWSScheduledActionOutputsSchema = Schema.Struct({
  ScheduledActionName: Schema.optionalKey(
    Schema.String.annotate({ description: "Auto-generated unique identifier" }),
  ),
  AutoScalingGroupName: Schema.String.annotate({
    description: "The name of the Auto Scaling group.",
  }),
});

export type AWSScheduledActionRequest =
  typeof AWSScheduledActionRequestSchema.Type;

export const AWSScheduledActionRequestSchema = Schema.Struct({
  MinSize: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum size of the Auto Scaling group.",
    }).check(Schema.isInt()),
  ),
  Recurrence: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The recurring schedule for the action, in Unix cron syntax format. When StartTime and EndTime are specified with Recurrence , they form the boundaries of when the recurring action starts and stops.",
    }),
  ),
  TimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time zone for the cron expression.",
    }),
  ),
  EndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest scheduled start time to return. If scheduled action names are provided, this parameter is ignored.",
    }),
  ),
  AutoScalingGroupName: Schema.String.annotate({
    description: "The name of the Auto Scaling group.",
  }),
  StartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The earliest scheduled start time to return. If scheduled action names are provided, this parameter is ignored.",
    }),
  ),
  DesiredCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.",
    }).check(Schema.isInt()),
  ),
  MaxSize: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum size of the Auto Scaling group.",
    }).check(Schema.isInt()),
  ),
});

/**
 * The AWSScheduledActionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScheduledActionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("autoscaling"),
  resource: Schema.tag("scheduledaction"),
});

/**
 * The AWSScheduledActionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScheduledActionResource<
  Props = AWSScheduledActionProps,
> extends ResourceDeclaration<
  typeof AWSScheduledActionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ScheduledActionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScheduledActionName() {
    return this.readOutput(
      "ScheduledActionName",
      Schema.requiredKey(
        AWSScheduledActionOutputsSchema.fields.ScheduledActionName,
      ),
    );
  }
  /**
   * The AutoScalingGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingGroupName() {
    return this.readOutput(
      "AutoScalingGroupName",
      AWSScheduledActionOutputsSchema.fields.AutoScalingGroupName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScheduledActionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSScheduledActionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScheduledActionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScheduledActionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScheduledActionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScheduledActionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScheduledActionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScheduledActionResource(fields);
}

/**
 * The AWSScheduledAction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScheduledAction = Effect.fn("AWSScheduledAction")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSScheduledActionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSScheduledActionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSScheduledActionResourceTypeSchema,
      {
        propsSchema: AWSScheduledActionPropsSchema,
        requestSchema: AWSScheduledActionRequestSchema,
        outputsSchema: AWSScheduledActionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSScheduledActionResource =
      createAWSScheduledActionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
