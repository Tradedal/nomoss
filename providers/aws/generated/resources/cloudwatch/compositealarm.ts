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

const ResourceInputItems = Schema.Array(
  Schema.String.annotate({
    description: "Amazon Resource Name (ARN) of the action",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
)
  .annotate({
    description:
      "The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
  })
  .check(Schema.isMaxLength(5));

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A unique identifier for the tag. The combination of tag keys and values can help you organize and categorize your resources.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "Metadata that you can assign to a composite alarm, Tags can help you organize and categorize your resources.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description:
      "A list of key-value pairs to associate with the composite alarm. You can associate as many as 50 tags with an alarm.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSCompositeAlarmProps = typeof AWSCompositeAlarmPropsSchema.Type;

export const AWSCompositeAlarmResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudwatch",
    resource: "compositealarm",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AlarmName"]],
    },
    primaryIdentifier: ["/properties/AlarmName"],
  });

export const AWSCompositeAlarmPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AlarmName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the Composite Alarm",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    AlarmRule: Schema.String.annotate({
      description:
        "Expression which aggregates the state of other Alarms (Metric or Composite Alarms)",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(10240)),
    AlarmDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the alarm",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    ActionsEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether actions should be executed during any changes to the alarm state. The default is TRUE.",
      }),
    ),
    OKActions: Schema.optionalKey(
      Schema.Array(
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
          ]),
          Schema.String.annotate({
            description: "Amazon Resource Name (ARN) of the action",
          }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
        ]),
      )
        .annotate({
          description:
            "The actions to execute when this alarm transitions to the OK state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
        })
        .check(Schema.isMaxLength(5)),
    ),
    AlarmActions: Schema.optionalKey(
      Schema.Array(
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
          ]),
          Schema.String.annotate({
            description: "Amazon Resource Name (ARN) of the action",
          }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
        ]),
      )
        .annotate({
          description:
            "The list of actions to execute when this alarm transitions into an ALARM state from any other state. Specify each action as an Amazon Resource Name (ARN).",
        })
        .check(Schema.isMaxLength(5)),
    ),
    InsufficientDataActions: Schema.optionalKey(ResourceInputItems),
    ActionsSuppressor: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cloudwatch"),
              resource: Schema.Literal("alarm"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cloudwatch"),
              resource: Schema.Literal("compositealarm"),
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
            "Actions will be suppressed if the suppressor alarm is in the ALARM state. ActionsSuppressor can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1600)),
      ]),
    ),
    ActionsSuppressorWaitPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Actions will be suppressed if ExtensionPeriod is active. The length of time that actions are suppressed is in seconds.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    ActionsSuppressorExtensionPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Actions will be suppressed if WaitPeriod is active. The length of time that actions are suppressed is in seconds.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSCompositeAlarmResourceSchema,
);

export type AWSCompositeAlarmOutputs =
  typeof AWSCompositeAlarmOutputsSchema.Type;

export const AWSCompositeAlarmOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the alarm",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1600)),
  ),
  AlarmName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Composite Alarm",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
});

export type AWSCompositeAlarmRequest =
  typeof AWSCompositeAlarmRequestSchema.Type;

export const AWSCompositeAlarmRequestSchema = Schema.Struct({
  AlarmName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Composite Alarm",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  AlarmRule: Schema.String.annotate({
    description:
      "Expression which aggregates the state of other Alarms (Metric or Composite Alarms)",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(10240)),
  AlarmDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the alarm",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ActionsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether actions should be executed during any changes to the alarm state. The default is TRUE.",
    }),
  ),
  OKActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Amazon Resource Name (ARN) of the action",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    )
      .annotate({
        description:
          "The actions to execute when this alarm transitions to the OK state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
      })
      .check(Schema.isMaxLength(5)),
  ),
  AlarmActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Amazon Resource Name (ARN) of the action",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    )
      .annotate({
        description:
          "The list of actions to execute when this alarm transitions into an ALARM state from any other state. Specify each action as an Amazon Resource Name (ARN).",
      })
      .check(Schema.isMaxLength(5)),
  ),
  InsufficientDataActions: Schema.optionalKey(ResourceInputItems),
  ActionsSuppressor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Actions will be suppressed if the suppressor alarm is in the ALARM state. ActionsSuppressor can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1600)),
  ),
  ActionsSuppressorWaitPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Actions will be suppressed if ExtensionPeriod is active. The length of time that actions are suppressed is in seconds.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  ActionsSuppressorExtensionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Actions will be suppressed if WaitPeriod is active. The length of time that actions are suppressed is in seconds.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSCompositeAlarmResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCompositeAlarmResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudwatch"),
  resource: Schema.tag("compositealarm"),
});

/**
 * The AWSCompositeAlarmResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCompositeAlarmResource<
  Props = AWSCompositeAlarmProps,
> extends ResourceDeclaration<
  typeof AWSCompositeAlarmResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCompositeAlarmOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AlarmName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AlarmName() {
    return this.readOutput(
      "AlarmName",
      Schema.requiredKey(AWSCompositeAlarmOutputsSchema.fields.AlarmName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCompositeAlarmOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCompositeAlarmOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCompositeAlarmDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCompositeAlarmDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCompositeAlarmResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCompositeAlarmResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCompositeAlarmResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCompositeAlarmResource(fields);
}

/**
 * The AWSCompositeAlarm function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCompositeAlarm = Effect.fn("AWSCompositeAlarm")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCompositeAlarmProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCompositeAlarmPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCompositeAlarmResourceTypeSchema,
      {
        propsSchema: AWSCompositeAlarmPropsSchema,
        requestSchema: AWSCompositeAlarmRequestSchema,
        outputsSchema: AWSCompositeAlarmOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCompositeAlarmResource =
      createAWSCompositeAlarmDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
