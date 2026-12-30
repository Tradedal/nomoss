// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^((?![:*$])[\\x00-\\x7F]){1,255}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(".{1,100}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z\\.\\-_\\/#]{1,256}", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[.\\-_/#A-Za-z0-9]{1,512}", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[^:*]{1,512}", "u"),
);

const Dimension = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The log event field that will contain the value for this dimension. This dimension will only be published for a metric if the value is found in the log event. For example, ``$.eventType`` for JSON log events, or ``$server`` for space-delimited log events.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Key: Schema.String.annotate({
    description:
      "The name for the CW metric dimension that the metric filter creates.\n Dimension names must contain only ASCII characters, must include at least one non-whitespace character, and cannot start with a colon (:).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description:
    "Specifies the CW metric dimensions to publish with this metric.\n  Because dimensions are part of the unique identifier for a metric, whenever a unique dimension name/value pair is extracted from your logs, you are creating a new variation of that metric.\n For more information about publishing dimensions with metrics created by metric filters, see [Publishing dimensions with metrics from values in JSON or space-delimited log events](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html#logs-metric-filters-dimensions).\n  Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as ``IPAddress`` or ``requestID`` as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric.\n To help prevent accidental high charges, Amazon disables a metric filter if it generates 1000 different name/value pairs for the dimensions that you have specified within a certain amount of time.\n You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see [Creating a Billing Alarm to Monitor Your Estimated Charges](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html).",
  identifier: "Dimension",
});

const MetricTransformation = Schema.Struct({
  DefaultValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "(Optional) The value to emit when a filter pattern does not match a log event. This value can be null.",
    }).check(Schema.isFinite()),
  ),
  MetricName: Schema.String.annotate({
    description: "The name of the CloudWatch metric.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  MetricValue: Schema.String.annotate({
    description:
      "The value that is published to the CloudWatch metric. For example, if you're counting the occurrences of a particular term like ``Error``, specify 1 for the metric value. If you're counting the number of bytes transferred, reference the value that is in the log event by using $. followed by the name of the field that you specified in the filter pattern, such as ``$.size``.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  MetricNamespace: Schema.String.annotate({
    description:
      "A custom namespace to contain your metric in CloudWatch. Use namespaces to group together metrics that are similar. For more information, see [Namespaces](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Namespace).",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .annotate({
        description:
          "The fields to use as dimensions for the metric. One metric filter can include as many as three dimensions.\n  Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as ``IPAddress`` or ``requestID`` as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric.\n CloudWatch Logs disables a metric filter if it generates 1000 different name/value pairs for your specified dimensions within a certain amount of time. This helps to prevent accidental high charges.\n You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see [Creating a Billing Alarm to Monitor Your Estimated Charges](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html).",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(3), Schema.isUnique()),
  ),
  Unit: Schema.optionalKey(
    Schema.Literals([
      "Seconds",
      "Microseconds",
      "Milliseconds",
      "Bytes",
      "Kilobytes",
      "Megabytes",
      "Gigabytes",
      "Terabytes",
      "Bits",
      "Kilobits",
      "Megabits",
      "Gigabits",
      "Terabits",
      "Percent",
      "Count",
      "Bytes/Second",
      "Kilobytes/Second",
      "Megabytes/Second",
      "Gigabytes/Second",
      "Terabytes/Second",
      "Bits/Second",
      "Kilobits/Second",
      "Megabits/Second",
      "Gigabits/Second",
      "Terabits/Second",
      "Count/Second",
      "None",
    ]).annotate({
      description:
        "The unit to assign to the metric. If you omit this, the unit is set as ``None``.",
    }),
  ),
}).annotate({
  description:
    "``MetricTransformation`` is a property of the ``AWS::Logs::MetricFilter`` resource that describes how to transform log streams into a CloudWatch metric.",
  identifier: "MetricTransformation",
});

const ResourceInputItems = Schema.Array(MetricTransformation)
  .annotate({ description: "The metric transformations." })
  .check(Schema.isMinLength(1), Schema.isMaxLength(1));

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "The list of system fields that are emitted as additional dimensions in the generated metrics. Returns the ``emitSystemFieldDimensions`` value if it was specified when the metric filter was created.",
});

export type AWSMetricFilterProps = typeof AWSMetricFilterPropsSchema.Type;

export const AWSMetricFilterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "metricfilter",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["FilterName"], ["LogGroupName"]],
    },
    primaryIdentifier: ["/properties/LogGroupName", "/properties/FilterName"],
  });

export const AWSMetricFilterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FieldSelectionCriteria: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The filter expression that specifies which log events are processed by this metric filter based on system fields. Returns the ``fieldSelectionCriteria`` value if it was specified when the metric filter was created.",
      }).check(Schema.isMaxCodePoints(2000)),
    ),
    MetricTransformations: ResourceInputItems,
    FilterPattern: Schema.String.annotate({
      description:
        "A filter pattern for extracting metric data out of ingested log events. For more information, see [Filter and Pattern Syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html).",
    }).check(Schema.isMaxCodePoints(1024)),
    EmitSystemFieldDimensions: Schema.optionalKey(ResourceInputItems_1),
    LogGroupName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of an existing log group that you want to associate with this metric filter.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_4,
      ),
    ]),
    ApplyOnTransformedLogs: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "This parameter is valid only for log groups that have an active log transformer. For more information about log transformers, see [PutTransformer](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutTransformer.html).\n If this value is ``true``, the metric filter is applied on the transformed version of the log events instead of the original ingested log events.",
      }),
    ),
    FilterName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the metric filter.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_5,
      ),
    ),
  }),
  AWSMetricFilterResourceSchema,
);

export type AWSMetricFilterOutputs = typeof AWSMetricFilterOutputsSchema.Type;

export const AWSMetricFilterOutputsSchema = Schema.Struct({
  LogGroupName: Schema.String.annotate({
    description:
      "The name of an existing log group that you want to associate with this metric filter.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  FilterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the metric filter.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
});

export type AWSMetricFilterRequest = typeof AWSMetricFilterRequestSchema.Type;

export const AWSMetricFilterRequestSchema = Schema.Struct({
  FieldSelectionCriteria: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The filter expression that specifies which log events are processed by this metric filter based on system fields. Returns the ``fieldSelectionCriteria`` value if it was specified when the metric filter was created.",
    }).check(Schema.isMaxCodePoints(2000)),
  ),
  MetricTransformations: ResourceInputItems,
  FilterPattern: Schema.String.annotate({
    description:
      "A filter pattern for extracting metric data out of ingested log events. For more information, see [Filter and Pattern Syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html).",
  }).check(Schema.isMaxCodePoints(1024)),
  EmitSystemFieldDimensions: Schema.optionalKey(ResourceInputItems_1),
  LogGroupName: Schema.String.annotate({
    description:
      "The name of an existing log group that you want to associate with this metric filter.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ApplyOnTransformedLogs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This parameter is valid only for log groups that have an active log transformer. For more information about log transformers, see [PutTransformer](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutTransformer.html).\n If this value is ``true``, the metric filter is applied on the transformed version of the log events instead of the original ingested log events.",
    }),
  ),
  FilterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the metric filter.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
});

/**
 * The AWSMetricFilterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMetricFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("metricfilter"),
});

/**
 * The AWSMetricFilterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMetricFilterResource<
  Props = AWSMetricFilterProps,
> extends ResourceDeclaration<
  typeof AWSMetricFilterResourceTypeSchema.Type,
  Props
> {
  /**
   * The LogGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LogGroupName() {
    return this.readOutput(
      "LogGroupName",
      AWSMetricFilterOutputsSchema.fields.LogGroupName,
    );
  }
  /**
   * The FilterName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FilterName() {
    return this.readOutput(
      "FilterName",
      Schema.requiredKey(AWSMetricFilterOutputsSchema.fields.FilterName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMetricFilterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMetricFilterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMetricFilterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMetricFilterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMetricFilterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMetricFilterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMetricFilterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMetricFilterResource(fields);
}

/**
 * The AWSMetricFilter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMetricFilter = Effect.fn("AWSMetricFilter")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMetricFilterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMetricFilterPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMetricFilterResourceTypeSchema,
    {
      propsSchema: AWSMetricFilterPropsSchema,
      requestSchema: AWSMetricFilterRequestSchema,
      outputsSchema: AWSMetricFilterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMetricFilterResource = createAWSMetricFilterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
