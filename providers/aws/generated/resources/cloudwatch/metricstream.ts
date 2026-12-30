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

const MetricStreamFilter = Schema.Struct({
  Namespace: Schema.String.annotate({
    description:
      "Only metrics with Namespace matching this value will be streamed.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  MetricNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    )
      .annotate({
        description:
          "Only metrics with MetricNames matching these values will be streamed. Must be set together with Namespace.",
      })
      .check(Schema.isMaxLength(999)),
  ),
}).annotate({
  description: "This structure defines the metrics that will be streamed.",
  identifier: "MetricStreamFilter",
});

const ResourceInputItems = Schema.Array(MetricStreamFilter)
  .annotate({
    description:
      "Define which metrics will be not streamed. Metrics matched by multiple instances of MetricStreamFilter are joined with an OR operation by default. If both IncludeFilters and ExcludeFilters are omitted, all metrics in the account will be streamed. IncludeFilters and ExcludeFilters are mutually exclusive. Default to null.",
  })
  .check(Schema.isMaxLength(1000), Schema.isUnique());

const ResourceInputItems_1 = Schema.Array(MetricStreamFilter)
  .annotate({
    description:
      "Define which metrics will be streamed. Metrics matched by multiple instances of MetricStreamFilter are joined with an OR operation by default. If both IncludeFilters and ExcludeFilters are omitted, all metrics in the account will be streamed. IncludeFilters and ExcludeFilters are mutually exclusive. Default to null.",
  })
  .check(Schema.isMaxLength(1000), Schema.isUnique());

const MetricStreamStatisticsMetric = Schema.Struct({
  MetricName: Schema.String.annotate({
    description: "The name of the metric.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Namespace: Schema.String.annotate({
    description: "The namespace of the metric.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description:
    "A structure that specifies the metric name and namespace for one metric that is going to have additional statistics included in the stream.",
  identifier: "MetricStreamStatisticsMetric",
});

const MetricStreamStatisticsConfiguration = Schema.Struct({
  AdditionalStatistics: Schema.Array(Schema.String)
    .annotate({
      description:
        "The additional statistics to stream for the metrics listed in IncludeMetrics.",
    })
    .check(Schema.isMaxLength(20), Schema.isUnique()),
  IncludeMetrics: Schema.Array(MetricStreamStatisticsMetric)
    .annotate({
      description:
        "An array that defines the metrics that are to have additional statistics streamed.",
    })
    .check(Schema.isMaxLength(100), Schema.isUnique()),
}).annotate({
  description:
    "This structure specifies a list of additional statistics to stream, and the metrics to stream those additional statistics for. All metrics that match the combination of metric name and namespace will be streamed with the extended statistics, no matter their dimensions.",
  identifier: "MetricStreamStatisticsConfiguration",
});

const ResourceInputItems_2 = Schema.Array(MetricStreamStatisticsConfiguration)
  .annotate({
    description:
      "By default, a metric stream always sends the MAX, MIN, SUM, and SAMPLECOUNT statistics for each metric that is streamed. You can use this parameter to have the metric stream also send additional statistics in the stream. This array can have up to 100 members.",
  })
  .check(Schema.isMaxLength(100), Schema.isUnique());

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A unique identifier for the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "String which you can use to describe or define the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "Metadata that you can assign to a Metric Stream, consisting of a key-value pair.",
  identifier: "Tag",
});

const ResourceInputItems_3 = Schema.Array(Tag)
  .annotate({ description: "A set of tags to assign to the delivery stream." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSMetricStreamProps = typeof AWSMetricStreamPropsSchema.Type;

export const AWSMetricStreamResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudwatch",
    resource: "metricstream",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSMetricStreamPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ExcludeFilters: Schema.optionalKey(ResourceInputItems),
    FirehoseArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kinesisfirehose"),
              resource: Schema.Literal("deliverystream"),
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
            "The ARN of the Kinesis Firehose where to stream the data.",
        }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
      ]),
    ),
    IncludeFilters: Schema.optionalKey(ResourceInputItems_1),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "Name of the metric stream.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    RoleArn: Schema.optionalKey(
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
            "The ARN of the role that provides access to the Kinesis Firehose.",
        }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
      ]),
    ),
    OutputFormat: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The output format of the data streamed to the Kinesis Firehose.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    StatisticsConfigurations: Schema.optionalKey(ResourceInputItems_2),
    Tags: Schema.optionalKey(ResourceInputItems_3),
    IncludeLinkedAccountsMetrics: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If you are creating a metric stream in a monitoring account, specify true to include metrics from source accounts that are linked to this monitoring account, in the metric stream. The default is false.",
      }),
    ),
  }),
  AWSMetricStreamResourceSchema,
);

export type AWSMetricStreamOutputs = typeof AWSMetricStreamOutputsSchema.Type;

export const AWSMetricStreamOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name of the metric stream.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description: "The date of creation of the metric stream.",
        format: "date-time",
      }),
      Schema.String.annotate({
        description: "The date of creation of the metric stream.",
        format: "timestamp",
      }),
    ]),
  ),
  LastUpdateDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description: "The date of the last update of the metric stream.",
        format: "date-time",
      }),
      Schema.String.annotate({
        description: "The date of the last update of the metric stream.",
        format: "timestamp",
      }),
    ]),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "Displays the state of the Metric Stream.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the metric stream." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
});

export type AWSMetricStreamRequest = typeof AWSMetricStreamRequestSchema.Type;

export const AWSMetricStreamRequestSchema = Schema.Struct({
  ExcludeFilters: Schema.optionalKey(ResourceInputItems),
  FirehoseArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the Kinesis Firehose where to stream the data.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
  IncludeFilters: Schema.optionalKey(ResourceInputItems_1),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the metric stream." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the role that provides access to the Kinesis Firehose.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
  OutputFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The output format of the data streamed to the Kinesis Firehose.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  StatisticsConfigurations: Schema.optionalKey(ResourceInputItems_2),
  Tags: Schema.optionalKey(ResourceInputItems_3),
  IncludeLinkedAccountsMetrics: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you are creating a metric stream in a monitoring account, specify true to include metrics from source accounts that are linked to this monitoring account, in the metric stream. The default is false.",
    }),
  ),
});

/**
 * The AWSMetricStreamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMetricStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudwatch"),
  resource: Schema.tag("metricstream"),
});

/**
 * The AWSMetricStreamResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMetricStreamResource<
  Props = AWSMetricStreamProps,
> extends ResourceDeclaration<
  typeof AWSMetricStreamResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMetricStreamOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(AWSMetricStreamOutputsSchema.fields.CreationDate),
    );
  }
  /**
   * The LastUpdateDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdateDate() {
    return this.readOutput(
      "LastUpdateDate",
      Schema.requiredKey(AWSMetricStreamOutputsSchema.fields.LastUpdateDate),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSMetricStreamOutputsSchema.fields.State),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSMetricStreamOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMetricStreamOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMetricStreamOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMetricStreamDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMetricStreamDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMetricStreamResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMetricStreamResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMetricStreamResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMetricStreamResource(fields);
}

/**
 * The AWSMetricStream function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMetricStream = Effect.fn("AWSMetricStream")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMetricStreamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMetricStreamPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMetricStreamResourceTypeSchema,
    {
      propsSchema: AWSMetricStreamPropsSchema,
      requestSchema: AWSMetricStreamRequestSchema,
      outputsSchema: AWSMetricStreamOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMetricStreamResource = createAWSMetricStreamDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
