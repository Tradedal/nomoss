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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const MetricDimension = Schema.Struct({
  DimensionName: Schema.String.annotate({
    description: "A unique identifier for the dimension.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Operator: Schema.optionalKey(
    Schema.Literals(["IN", "NOT_IN"]).annotate({
      description:
        "Defines how the dimensionValues of a dimension are interpreted.",
    }),
  ),
}).annotate({
  description: "The dimension of a metric.",
  identifier: "MetricDimension",
});

const MetricValue = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the ComparisonOperator calls for a numeric value, use this to specify that (integer) numeric value to be compared with the metric.",
    }),
  ),
  Cidrs: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "If the ComparisonOperator calls for a set of CIDRs, use this to specify that set to be compared with the metric.",
      })
      .check(Schema.isUnique()),
  ),
  Ports: Schema.optionalKey(
    Schema.Array(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(65535),
      ),
    )
      .annotate({
        description:
          "If the ComparisonOperator calls for a set of ports, use this to specify that set to be compared with the metric.",
      })
      .check(Schema.isUnique()),
  ),
  Number: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The numeral value of a metric.",
    }).check(Schema.isFinite()),
  ),
  Numbers: Schema.optionalKey(
    Schema.Array(Schema.Finite)
      .annotate({ description: "The numeral values of a metric." })
      .check(Schema.isUnique()),
  ),
  Strings: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "The string values of a metric." })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description: "The value to be compared with the metric.",
  identifier: "MetricValue",
});

const StatisticalThreshold = Schema.Struct({
  Statistic: Schema.optionalKey(
    Schema.Literals([
      "Average",
      "p0",
      "p0.1",
      "p0.01",
      "p1",
      "p10",
      "p50",
      "p90",
      "p99",
      "p99.9",
      "p99.99",
      "p100",
    ]).annotate({
      description:
        "The percentile which resolves to a threshold value by which compliance with a behavior is determined",
    }),
  ),
}).annotate({
  description:
    "A statistical ranking (percentile) which indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.",
  identifier: "StatisticalThreshold",
});

const MachineLearningDetectionConfig = Schema.Struct({
  ConfidenceLevel: Schema.optionalKey(
    Schema.Literals(["LOW", "MEDIUM", "HIGH"]).annotate({
      description:
        "The sensitivity of anomalous behavior evaluation. Can be Low, Medium, or High.",
    }),
  ),
}).annotate({
  description: "The configuration of an ML Detect Security Profile.",
  identifier: "MachineLearningDetectionConfig",
});

const BehaviorCriteria = Schema.Struct({
  ComparisonOperator: Schema.optionalKey(
    Schema.Literals([
      "less-than",
      "less-than-equals",
      "greater-than",
      "greater-than-equals",
      "in-cidr-set",
      "not-in-cidr-set",
      "in-port-set",
      "not-in-port-set",
      "in-set",
      "not-in-set",
    ]).annotate({
      description:
        "The operator that relates the thing measured (metric) to the criteria (containing a value or statisticalThreshold).",
    }),
  ),
  Value: Schema.optionalKey(MetricValue),
  DurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Use this to specify the time duration over which the behavior is evaluated.",
    }).check(Schema.isInt()),
  ),
  ConsecutiveDatapointsToAlarm: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If a device is in violation of the behavior for the specified number of consecutive datapoints, an alarm occurs. If not specified, the default is 1.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  ConsecutiveDatapointsToClear: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If an alarm has occurred and the offending device is no longer in violation of the behavior for the specified number of consecutive datapoints, the alarm is cleared. If not specified, the default is 1.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  StatisticalThreshold: Schema.optionalKey(StatisticalThreshold),
  MlDetectionConfig: Schema.optionalKey(MachineLearningDetectionConfig),
}).annotate({
  description: "The criteria by which the behavior is determined to be normal.",
  identifier: "BehaviorCriteria",
});

const ExportMetric = Schema.Boolean.annotate({
  description:
    "Flag to enable/disable metrics export for metric to be retained.",
  identifier: "ExportMetric",
});

const Behavior = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name for the behavior.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Metric: Schema.optionalKey(
    Schema.String.annotate({
      description: "What is measured by the behavior.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  MetricDimension: Schema.optionalKey(MetricDimension),
  Criteria: Schema.optionalKey(BehaviorCriteria),
  SuppressAlerts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Manage Detect alarm SNS notifications by setting behavior notification to on or suppressed. Detect will continue to performing device behavior evaluations. However, suppressed alarms wouldn't be forwarded for SNS notification.",
    }),
  ),
  ExportMetric: Schema.optionalKey(ExportMetric),
}).annotate({
  description: "A security profile behavior.",
  identifier: "Behavior",
});

const AlertTarget = Schema.Struct({
  AlertTargetArn: Schema.String.annotate({
    description: "The ARN of the notification target to which alerts are sent.",
  }).check(Schema.isMaxCodePoints(2048)),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the role that grants permission to send alerts to the notification target.",
  }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
}).annotate({
  description: "A structure containing the alert target ARN and the role ARN.",
  identifier: "AlertTarget",
});

const MetricToRetain = Schema.Struct({
  Metric: Schema.String.annotate({
    description: "What is measured by the behavior.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  MetricDimension: Schema.optionalKey(MetricDimension),
  ExportMetric: Schema.optionalKey(ExportMetric),
}).annotate({
  description: "The metric you want to retain. Dimensions are optional.",
  identifier: "MetricToRetain",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag's value." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  SecurityProfileName: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the security profile.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  SecurityProfileDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the security profile.",
    }).check(Schema.isMaxCodePoints(1000)),
  ),
  Behaviors: Schema.optionalKey(
    Schema.Array(Behavior)
      .annotate({
        description:
          "Specifies the behaviors that, when violated by a device (thing), cause an alert.",
      })
      .check(Schema.isUnique()),
  ),
  AlertTargets: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), AlertTarget).annotate(
      { description: "Specifies the destinations to which alerts are sent." },
    ),
  ),
  AdditionalMetricsToRetainV2: Schema.optionalKey(
    Schema.Array(MetricToRetain)
      .annotate({
        description:
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here.",
      })
      .check(Schema.isUnique()),
  ),
  MetricsExportConfig: Schema.optionalKey(
    Schema.Struct({
      MqttTopic: Schema.String.annotate({
        description: "The topic for metrics export.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
      RoleArn: Schema.String.annotate({
        description:
          "The ARN of the role that grants permission to publish to mqtt topic.",
      }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
    }).annotate({
      description: "A structure containing the mqtt topic for metrics export.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Metadata that can be used to manage the security profile.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  TargetArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          "The ARN of the target to which the security profile is attached.",
      }).check(Schema.isMaxCodePoints(2048)),
    )
      .annotate({
        description:
          "A set of target ARNs that the security profile is attached to.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSSecurityProfileProps = typeof AWSSecurityProfilePropsSchema.Type;

export const AWSSecurityProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "securityprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SecurityProfileName"]],
    },
    primaryIdentifier: ["/properties/SecurityProfileName"],
  });

export const AWSSecurityProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecurityProfileResourceSchema,
);

export type AWSSecurityProfileOutputs =
  typeof AWSSecurityProfileOutputsSchema.Type;

export const AWSSecurityProfileOutputsSchema = Schema.Struct({
  SecurityProfileArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN (Amazon resource name) of the created security profile.",
    }),
  ),
  SecurityProfileName: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the security profile.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSSecurityProfileRequest =
  typeof AWSSecurityProfileRequestSchema.Type;

export const AWSSecurityProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSSecurityProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("securityprofile"),
});

/**
 * The AWSSecurityProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityProfileResource<
  Props = AWSSecurityProfileProps,
> extends ResourceDeclaration<
  typeof AWSSecurityProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The SecurityProfileArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecurityProfileArn() {
    return this.readOutput(
      "SecurityProfileArn",
      Schema.requiredKey(
        AWSSecurityProfileOutputsSchema.fields.SecurityProfileArn,
      ),
    );
  }
  /**
   * The SecurityProfileName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecurityProfileName() {
    return this.readOutput(
      "SecurityProfileName",
      Schema.requiredKey(
        AWSSecurityProfileOutputsSchema.fields.SecurityProfileName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSecurityProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSecurityProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityProfileResource(fields);
}

/**
 * The AWSSecurityProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityProfile = Effect.fn("AWSSecurityProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSecurityProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityProfileResourceTypeSchema,
      {
        propsSchema: AWSSecurityProfilePropsSchema,
        requestSchema: AWSSecurityProfileRequestSchema,
        outputsSchema: AWSSecurityProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityProfileResource =
      createAWSSecurityProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
