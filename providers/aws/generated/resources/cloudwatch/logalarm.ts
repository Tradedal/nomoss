// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ScheduleConfiguration = Schema.Struct({
  ScheduleExpression: Schema.String.annotate({
    description:
      "The expression that defines when the scheduled query runs, e.g. rate(1 minute).",
  }),
  StartTimeOffset: Schema.Number.annotate({
    description:
      "The number of seconds into the past to start the query window. Must be a positive value and cannot exceed 2592000 seconds (30 days).",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2592000),
  ),
  EndTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of seconds into the past to end the query window. Must be a non-negative value and cannot exceed 2592000 seconds (30 days).",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2592000),
    ),
  ),
}).annotate({
  description: "The schedule configuration for the scheduled query.",
  identifier: "ScheduleConfiguration",
});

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
    "Metadata that you can assign to a log alarm. Tags can help you organize and categorize your resources.",
  identifier: "Tag",
});

const ScheduledQueryConfiguration = Schema.Struct({
  QueryString: Schema.String.annotate({
    description:
      "The query string to execute against the specified log groups.",
  }),
  AggregationExpression: Schema.String.annotate({
    description:
      "The aggregation expression for the scheduled query, e.g. count(*) or avg(latency) by host.",
  }).check(Schema.isMaxCodePoints(2048)),
  LogGroupIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The log groups to query.",
    }),
  ),
  ScheduledQueryRoleARN: Schema.String.annotate({
    description:
      "The ARN of the IAM role that grants permissions to execute the scheduled query.",
  }),
  ScheduleConfiguration: ScheduleConfiguration,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs to associate with the scheduled query that backs the log alarm.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
}).annotate({
  description: "The scheduled query configuration for the log alarm.",
  identifier: "ScheduledQueryConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  AlarmName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the log alarm." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
  AlarmDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the log alarm.",
    }),
  ),
  ActionsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether actions should be executed during any changes to the alarm state. The default is TRUE.",
    }),
  ),
  OKActions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The actions to execute when this alarm transitions to the OK state from any other state.",
    }),
  ),
  AlarmActions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of actions to execute when this alarm transitions into an ALARM state from any other state.",
    }),
  ),
  InsufficientDataActions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any other state.",
    }),
  ),
  Threshold: Schema.Number.annotate({
    description:
      "The value to compare against the results of the scheduled query evaluation.",
  }).check(Schema.isFinite()),
  ComparisonOperator: Schema.String.annotate({
    description:
      "The arithmetic operation to use when comparing the specified threshold and the query results. Valid values are GreaterThanOrEqualToThreshold, GreaterThanThreshold, LessThanThreshold, and LessThanOrEqualToThreshold.",
  }),
  QueryResultsToEvaluate: Schema.Number.annotate({
    description:
      "The number of query results over which data is compared to the specified threshold.",
  }).check(Schema.isInt()),
  QueryResultsToAlarm: Schema.Number.annotate({
    description:
      "The number of query results that must be breaching to trigger the alarm.",
  }).check(Schema.isInt()),
  TreatMissingData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Sets how this alarm is to handle missing data points. Valid values are breaching, notBreaching, ignore, and missing.",
    }),
  ),
  ScheduledQueryConfiguration: ScheduledQueryConfiguration,
  ActionLogLineCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of log lines to include in alarm notifications. Valid values are 0 to 50.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(50),
    ),
  ),
  ActionLogLineRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM role that grants CloudWatch permissions to fetch log lines for alarm notifications. Required when ActionLogLineCount is greater than 0.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs to associate with the log alarm.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSLogAlarmProps = typeof AWSLogAlarmPropsSchema.Type;

export const AWSLogAlarmResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudwatch",
  resource: "logalarm",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AlarmName"]],
  },
  primaryIdentifier: ["/properties/AlarmName"],
});

export const AWSLogAlarmPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLogAlarmResourceSchema,
);

export type AWSLogAlarmOutputs = typeof AWSLogAlarmOutputsSchema.Type;

export const AWSLogAlarmOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the log alarm." }),
  ),
  AlarmName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the log alarm." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
});

export type AWSLogAlarmRequest = typeof AWSLogAlarmRequestSchema.Type;

export const AWSLogAlarmRequestSchema = ResourceInputProperties;

/**
 * The AWSLogAlarmResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLogAlarmResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudwatch"),
  resource: Schema.tag("logalarm"),
});

/**
 * The AWSLogAlarmResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLogAlarmResource<
  Props = AWSLogAlarmProps,
> extends ResourceDeclaration<
  typeof AWSLogAlarmResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLogAlarmOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AlarmName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AlarmName() {
    return this.readOutput(
      "AlarmName",
      Schema.requiredKey(AWSLogAlarmOutputsSchema.fields.AlarmName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLogAlarmOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLogAlarmOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLogAlarmDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLogAlarmDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLogAlarmResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLogAlarmResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLogAlarmResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLogAlarmResource(fields);
}

/**
 * The AWSLogAlarm function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLogAlarm = Effect.fn("AWSLogAlarm")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLogAlarmProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLogAlarmPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLogAlarmResourceTypeSchema,
    {
      propsSchema: AWSLogAlarmPropsSchema,
      requestSchema: AWSLogAlarmRequestSchema,
      outputsSchema: AWSLogAlarmOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLogAlarmResource = createAWSLogAlarmDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
