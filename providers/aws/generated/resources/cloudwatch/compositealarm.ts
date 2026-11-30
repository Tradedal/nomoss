// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface Tag {
  readonly Key: string;
  readonly Value: string;
}

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A unique identifier for the tag. The combination of tag keys and values can help you organize and categorize your resources.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
}).annotate({
  description:
    "Metadata that you can assign to a composite alarm, Tags can help you organize and categorize your resources.",
  identifier: "Tag",
});

export interface AWSCompositeAlarmProps {
  readonly AlarmName?: string;
  readonly AlarmRule: string;
  readonly AlarmDescription?: string;
  readonly ActionsEnabled?: boolean;
  readonly OKActions?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string
  >;
  readonly AlarmActions?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string
  >;
  readonly InsufficientDataActions?: ReadonlyArray<string>;
  readonly ActionsSuppressor?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudwatch";
        readonly resource: "alarm";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudwatch";
        readonly resource: "compositealarm";
      }>
    | string;
  readonly ActionsSuppressorWaitPeriod?: number;
  readonly ActionsSuppressorExtensionPeriod?: number;
  readonly Tags?: ReadonlyArray<Tag>;
}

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
      Schema.String.annotate({ description: "The name of the Composite Alarm" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
    ),
    AlarmRule: Schema.String.annotate({
      description:
        "Expression which aggregates the state of other Alarms (Metric or Composite Alarms)",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(10240).annotate({
          expected: "a string with at most 10240 code points",
        }),
      ),
    AlarmDescription: Schema.optionalKey(
      Schema.String.annotate({ description: "The description of the alarm" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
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
          })
            .check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
            )
            .check(
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            ),
        ]),
      )
        .annotate({
          description:
            "The actions to execute when this alarm transitions to the OK state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
        })
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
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
          })
            .check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
            )
            .check(
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            ),
        ]),
      )
        .annotate({
          description:
            "The list of actions to execute when this alarm transitions into an ALARM state from any other state. Specify each action as an Amazon Resource Name (ARN).",
        })
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
    ),
    InsufficientDataActions: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: "Amazon Resource Name (ARN) of the action",
        })
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
      )
        .annotate({
          description:
            "The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
        })
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
    ),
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
        })
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
          ),
      ]),
    ),
    ActionsSuppressorWaitPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Actions will be suppressed if ExtensionPeriod is active. The length of time that actions are suppressed is in seconds.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
    ActionsSuppressorExtensionPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Actions will be suppressed if WaitPeriod is active. The length of time that actions are suppressed is in seconds.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .annotate({
          description:
            "A list of key-value pairs to associate with the composite alarm. You can associate as many as 50 tags with an alarm.",
        })
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        )
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
  }),
  AWSCompositeAlarmResourceSchema,
);

export interface AWSCompositeAlarmOutputs {
  readonly Arn?: string;
  readonly AlarmName?: string;
}

export const AWSCompositeAlarmOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the alarm",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      ),
  ),
  AlarmName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the Composite Alarm" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
  ),
});

export interface AWSCompositeAlarmRequest {
  readonly AlarmName?: string;
  readonly AlarmRule: string;
  readonly AlarmDescription?: string;
  readonly ActionsEnabled?: boolean;
  readonly OKActions?: ReadonlyArray<string>;
  readonly AlarmActions?: ReadonlyArray<string>;
  readonly InsufficientDataActions?: ReadonlyArray<string>;
  readonly ActionsSuppressor?: string;
  readonly ActionsSuppressorWaitPeriod?: number;
  readonly ActionsSuppressorExtensionPeriod?: number;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSCompositeAlarmRequestSchema = Schema.Struct({
  AlarmName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the Composite Alarm" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
  ),
  AlarmRule: Schema.String.annotate({
    description:
      "Expression which aggregates the state of other Alarms (Metric or Composite Alarms)",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  AlarmDescription: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the alarm" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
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
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
    )
      .annotate({
        description:
          "The actions to execute when this alarm transitions to the OK state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
      })
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  AlarmActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Amazon Resource Name (ARN) of the action",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
    )
      .annotate({
        description:
          "The list of actions to execute when this alarm transitions into an ALARM state from any other state. Specify each action as an Amazon Resource Name (ARN).",
      })
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  InsufficientDataActions: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "Amazon Resource Name (ARN) of the action",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
    )
      .annotate({
        description:
          "The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
      })
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  ActionsSuppressor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Actions will be suppressed if the suppressor alarm is in the ALARM state. ActionsSuppressor can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      ),
  ),
  ActionsSuppressorWaitPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Actions will be suppressed if ExtensionPeriod is active. The length of time that actions are suppressed is in seconds.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  ActionsSuppressorExtensionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Actions will be suppressed if WaitPeriod is active. The length of time that actions are suppressed is in seconds.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs to associate with the composite alarm. You can associate as many as 50 tags with an alarm.",
      })
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
});

/**
 * The AWSCompositeAlarmRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSCompositeAlarmRelationshipIssues = [];

export const AWSCompositeAlarmResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudwatch"),
  resource: Schema.Literal("compositealarm"),
});

/**
 * The AWSCompositeAlarmResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSCompositeAlarmResource<
  Props = AWSCompositeAlarmProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cloudwatch";
  readonly resource: "compositealarm";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "cloudwatch",
        resource: "compositealarm",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSCompositeAlarmOutputs>["Arn"] {
    const value: Required<AWSCompositeAlarmOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSCompositeAlarmOutputsSchema.fields.Arn),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get AlarmName(): Required<AWSCompositeAlarmOutputs>["AlarmName"] {
    const value: Required<AWSCompositeAlarmOutputs>["AlarmName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AlarmName",
        Schema.requiredKey(AWSCompositeAlarmOutputsSchema.fields.AlarmName),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSCompositeAlarmDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCompositeAlarmResource<Props> {
  const resource: AWSCompositeAlarmResource<Props> =
    new AWSCompositeAlarmResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSCompositeAlarm resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSCompositeAlarm = Effect.fn("AWSCompositeAlarm")(
  function* (input: { logicalId: string; props: AWSCompositeAlarmProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSCompositeAlarmPropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSCompositeAlarmResourceTypeSchema, {
      propsSchema: AWSCompositeAlarmPropsSchema,
      requestSchema: AWSCompositeAlarmRequestSchema,
      outputsSchema: AWSCompositeAlarmOutputsSchema,
      props,
    });

    const resource: AWSCompositeAlarmResource =
      createAWSCompositeAlarmDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
