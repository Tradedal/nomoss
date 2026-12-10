// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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
interface Dimension {
  readonly Value: string;
  readonly Key: string;
}
const Dimension = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The log event field that will contain the value for this dimension. This dimension will only be published for a metric if the value is found in the log event. For example, ``$.eventType`` for JSON log events, or ``$server`` for space-delimited log events.",
  })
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
  Key: Schema.String.annotate({
    description:
      "The name for the CW metric dimension that the metric filter creates.\n Dimension names must contain only ASCII characters, must include at least one non-whitespace character, and cannot start with a colon (:).",
  })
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
}).annotate({
  description:
    "Specifies the CW metric dimensions to publish with this metric.\n  Because dimensions are part of the unique identifier for a metric, whenever a unique dimension name/value pair is extracted from your logs, you are creating a new variation of that metric.\n For more information about publishing dimensions with metrics created by metric filters, see [Publishing dimensions with metrics from values in JSON or space-delimited log events](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html#logs-metric-filters-dimensions).\n  Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as ``IPAddress`` or ``requestID`` as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric. \n To help prevent accidental high charges, Amazon disables a metric filter if it generates 1000 different name/value pairs for the dimensions that you have specified within a certain amount of time.\n You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see [Creating a Billing Alarm to Monitor Your Estimated Charges](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html).",
  identifier: "Dimension",
});
interface MetricTransformation {
  readonly DefaultValue?: number;
  readonly MetricName: string;
  readonly MetricValue: string;
  readonly MetricNamespace: string;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
  readonly Unit?:
    | "Seconds"
    | "Microseconds"
    | "Milliseconds"
    | "Bytes"
    | "Kilobytes"
    | "Megabytes"
    | "Gigabytes"
    | "Terabytes"
    | "Bits"
    | "Kilobits"
    | "Megabits"
    | "Gigabits"
    | "Terabits"
    | "Percent"
    | "Count"
    | "Bytes/Second"
    | "Kilobytes/Second"
    | "Megabytes/Second"
    | "Gigabytes/Second"
    | "Terabytes/Second"
    | "Bits/Second"
    | "Kilobits/Second"
    | "Megabits/Second"
    | "Gigabits/Second"
    | "Terabits/Second"
    | "Count/Second"
    | "None";
}
const MetricTransformation = Schema.Struct({
  DefaultValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "(Optional) The value to emit when a filter pattern does not match a log event. This value can be null.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  MetricName: Schema.String.annotate({
    description: "The name of the CloudWatch metric.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      resourcePattern_1.annotate({
        expected:
          "a string matching the RegExp ^((?![:*$])[\\x00-\\x7F]){1,255}",
      }),
    ),
  MetricValue: Schema.String.annotate({
    description:
      "The value that is published to the CloudWatch metric. For example, if you're counting the occurrences of a particular term like ``Error``, specify 1 for the metric value. If you're counting the number of bytes transferred, reference the value that is in the log event by using $. followed by the name of the field that you specified in the filter pattern, such as ``$.size``.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      resourcePattern_2.annotate({
        expected: "a string matching the RegExp .{1,100}",
      }),
    ),
  MetricNamespace: Schema.String.annotate({
    description:
      "A custom namespace to contain your metric in CloudWatch. Use namespaces to group together metrics that are similar. For more information, see [Namespaces](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Namespace).",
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
    )
    .check(
      resourcePattern_3.annotate({
        expected: "a string matching the RegExp ^[0-9a-zA-Z\\.\\-_\\/#]{1,256}",
      }),
    ),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .annotate({
        description:
          "The fields to use as dimensions for the metric. One metric filter can include as many as three dimensions.\n  Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as ``IPAddress`` or ``requestID`` as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric. \n CloudWatch Logs disables a metric filter if it generates 1000 different name/value pairs for your specified dimensions within a certain amount of time. This helps to prevent accidental high charges.\n You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see [Creating a Billing Alarm to Monitor Your Estimated Charges](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html).",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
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
type ResourceInputItems = globalThis.ReadonlyArray<MetricTransformation>;
const ResourceInputItems = Schema.Array(MetricTransformation)
  .annotate({ description: "The metric transformations." })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
    }),
  );
type ResourceInputItems_1 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "The list of system fields that are emitted as additional dimensions in the generated metrics. Returns the ``emitSystemFieldDimensions`` value if it was specified when the metric filter was created.",
});
export interface AWSMetricFilterProps {
  readonly FieldSelectionCriteria?: string;
  readonly MetricTransformations: ResourceInputItems;
  readonly FilterPattern: string;
  readonly EmitSystemFieldDimensions?: ResourceInputItems_1;
  readonly LogGroupName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | string;
  readonly ApplyOnTransformedLogs?: boolean;
  readonly FilterName?: string;
}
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
      })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        ),
    ),
    MetricTransformations: ResourceInputItems,
    FilterPattern: Schema.String.annotate({
      description:
        "A filter pattern for extracting metric data out of ingested log events. For more information, see [Filter and Pattern Syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html).",
    }).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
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
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          resourcePattern_4.annotate({
            expected: "a string matching the RegExp ^[.\\-_/#A-Za-z0-9]{1,512}",
          }),
        ),
    ]),
    ApplyOnTransformedLogs: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "This parameter is valid only for log groups that have an active log transformer. For more information about log transformers, see [PutTransformer](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutTransformer.html).\n If this value is ``true``, the metric filter is applied on the transformed version of the log events instead of the original ingested log events.",
      }),
    ),
    FilterName: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the metric filter." })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          resourcePattern_5.annotate({
            expected: "a string matching the RegExp ^[^:*]{1,512}",
          }),
        ),
    ),
  }),
  AWSMetricFilterResourceSchema,
);
export interface AWSMetricFilterOutputs {
  readonly LogGroupName: string;
  readonly FilterName?: string;
}
export const AWSMetricFilterOutputsSchema = Schema.Struct({
  LogGroupName: Schema.String.annotate({
    description:
      "The name of an existing log group that you want to associate with this metric filter.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      resourcePattern_4.annotate({
        expected: "a string matching the RegExp ^[.\\-_/#A-Za-z0-9]{1,512}",
      }),
    ),
  FilterName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the metric filter." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_5.annotate({
          expected: "a string matching the RegExp ^[^:*]{1,512}",
        }),
      ),
  ),
});
export interface AWSMetricFilterRequest {
  readonly FieldSelectionCriteria?: string;
  readonly MetricTransformations: ResourceInputItems;
  readonly FilterPattern: string;
  readonly EmitSystemFieldDimensions?: ResourceInputItems_1;
  readonly LogGroupName: string;
  readonly ApplyOnTransformedLogs?: boolean;
  readonly FilterName?: string;
}
export const AWSMetricFilterRequestSchema = Schema.Struct({
  FieldSelectionCriteria: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The filter expression that specifies which log events are processed by this metric filter based on system fields. Returns the ``fieldSelectionCriteria`` value if it was specified when the metric filter was created.",
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      ),
  ),
  MetricTransformations: ResourceInputItems,
  FilterPattern: Schema.String.annotate({
    description:
      "A filter pattern for extracting metric data out of ingested log events. For more information, see [Filter and Pattern Syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html).",
  }).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  EmitSystemFieldDimensions: Schema.optionalKey(ResourceInputItems_1),
  LogGroupName: Schema.String.annotate({
    description:
      "The name of an existing log group that you want to associate with this metric filter.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      resourcePattern_4.annotate({
        expected: "a string matching the RegExp ^[.\\-_/#A-Za-z0-9]{1,512}",
      }),
    ),
  ApplyOnTransformedLogs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This parameter is valid only for log groups that have an active log transformer. For more information about log transformers, see [PutTransformer](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutTransformer.html).\n If this value is ``true``, the metric filter is applied on the transformed version of the log events instead of the original ingested log events.",
    }),
  ),
  FilterName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the metric filter." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_5.annotate({
          expected: "a string matching the RegExp ^[^:*]{1,512}",
        }),
      ),
  ),
});
/**
 * The AWSMetricFilterRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSMetricFilterRelationshipIssues = [];
export const AWSMetricFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("logs"),
  resource: Schema.Literal("metricfilter"),
});
/**
 * The AWSMetricFilterResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSMetricFilterResource<
  Props = AWSMetricFilterProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "logs";
  readonly resource: "metricfilter";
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
        service: "logs",
        resource: "metricfilter",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LogGroupName(): Required<AWSMetricFilterOutputs>["LogGroupName"] {
    const value: Required<AWSMetricFilterOutputs>["LogGroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LogGroupName",
        AWSMetricFilterOutputsSchema.fields.LogGroupName,
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get FilterName(): Required<AWSMetricFilterOutputs>["FilterName"] {
    const value: Required<AWSMetricFilterOutputs>["FilterName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "FilterName",
        Schema.requiredKey(AWSMetricFilterOutputsSchema.fields.FilterName),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSMetricFilterOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSMetricFilterOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSMetricFilterDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMetricFilterResource<Props> {
  const resource: AWSMetricFilterResource<Props> =
    new AWSMetricFilterResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSMetricFilter resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSMetricFilter = Effect.fn("AWSMetricFilter")(function* (input: {
  logicalId: string;
  props: AWSMetricFilterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSMetricFilterPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSMetricFilterResourceTypeSchema, {
    propsSchema: AWSMetricFilterPropsSchema,
    requestSchema: AWSMetricFilterRequestSchema,
    outputsSchema: AWSMetricFilterOutputsSchema,
    props,
  });
  const resource: AWSMetricFilterResource = createAWSMetricFilterDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
