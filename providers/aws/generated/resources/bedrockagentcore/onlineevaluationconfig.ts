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
  new globalThis.RegExp("^[.\\-_/#A-Za-z0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(Builtin\\.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9._]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:online-evaluation-config\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const CloudWatchLogsInputConfig = Schema.Struct({
  LogGroupNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  )
    .annotate({
      description:
        "The list of CloudWatch log group names to monitor for agent traces.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  ServiceNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  )
    .annotate({
      description:
        "The list of service names to filter traces within the specified log groups.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({
  description:
    "The configuration for reading agent traces from CloudWatch logs.",
  identifier: "CloudWatchLogsInputConfig",
});

const DataSourceConfig = Schema.Struct({
  CloudWatchLogs: CloudWatchLogsInputConfig,
}).annotate({
  description:
    "The configuration that specifies where to read agent traces for online evaluation.",
  identifier: "DataSourceConfig",
});

const EvaluatorReference = Schema.Struct({
  EvaluatorId: Schema.String.annotate({
    description: "The unique identifier of the evaluator.",
  }).check(resourcePattern_3),
}).annotate({
  description:
    "The reference to an evaluator used in online evaluation configurations.",
  identifier: "EvaluatorReference",
});

const SamplingConfig = Schema.Struct({
  SamplingPercentage: Schema.Number.annotate({
    description: "The percentage of agent traces to sample for evaluation.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0.01),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({
  description:
    "The configuration that controls what percentage of agent traces are sampled for evaluation.",
  identifier: "SamplingConfig",
});

const FilterValue = Schema.Struct({
  StringValue: Schema.optionalKey(
    Schema.String.annotate({
      description: "The string value for text-based filtering.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  DoubleValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The numeric value for numerical filtering.",
    }).check(Schema.isFinite()),
  ),
  BooleanValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The boolean value for true/false filtering conditions.",
    }),
  ),
}).annotate({
  description: "The value used in filter comparisons.",
  identifier: "FilterValue",
});

const Filter = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key or field name to filter on within the agent trace data.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Operator: Schema.Literals([
    "Equals",
    "NotEquals",
    "GreaterThan",
    "LessThan",
    "GreaterThanOrEqual",
    "LessThanOrEqual",
    "Contains",
    "NotContains",
  ]).annotate({ description: "The comparison operator to use for filtering." }),
  Value: FilterValue,
}).annotate({
  description:
    "The filter that applies conditions to agent traces during online evaluation.",
  identifier: "Filter",
});

const SessionConfig = Schema.Struct({
  SessionTimeoutMinutes: Schema.Number.annotate({
    description:
      "The number of minutes of inactivity after which an agent session is considered complete.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1440),
  ),
}).annotate({
  description:
    "The configuration that defines how agent sessions are detected.",
  identifier: "SessionConfig",
});

const Rule = Schema.Struct({
  SamplingConfig: SamplingConfig,
  Filters: Schema.optionalKey(
    Schema.Array(Filter)
      .annotate({
        description:
          "The list of filters that determine which agent traces should be included in the evaluation.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  SessionConfig: Schema.optionalKey(SessionConfig),
}).annotate({
  description:
    "The evaluation rule that defines sampling configuration, filtering criteria, and session detection settings.",
  identifier: "Rule",
});

const ExecutionStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "ExecutionStatus",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const Insight = Schema.Struct({
  InsightId: Schema.String.annotate({
    description: "The unique identifier of the insight.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_5,
  ),
}).annotate({
  description: "An insight configuration for failure analysis.",
  identifier: "Insight",
});

const ClusteringFrequency = Schema.Literals([
  "DAILY",
  "WEEKLY",
  "MONTHLY",
]).annotate({
  description: "The frequency at which clustering reports are generated.",
  identifier: "ClusteringFrequency",
});

const ClusteringConfig = Schema.Struct({
  Frequencies: Schema.Array(ClusteringFrequency)
    .annotate({
      description:
        "The list of frequencies at which clustering reports are generated.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(3)),
}).annotate({
  description:
    "The configuration for clustering analysis of evaluation results.",
  identifier: "ClusteringConfig",
});

const ResourceInputProperties = Schema.Struct({
  OnlineEvaluationConfigName: Schema.String.annotate({
    description:
      "The name of the online evaluation configuration. Must be unique within your account.",
  }).check(resourcePattern_6),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the online evaluation configuration.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  DataSourceConfig: DataSourceConfig,
  EvaluationExecutionRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role that grants permissions for evaluation.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_7,
  ),
  Evaluators: Schema.optionalKey(
    Schema.Array(EvaluatorReference)
      .annotate({
        description:
          "The list of evaluators to apply during online evaluation.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
  ),
  Rule: Rule,
  ExecutionStatus: Schema.optionalKey(ExecutionStatus),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of tags to assign to the online evaluation configuration.",
    }),
  ),
  Insights: Schema.optionalKey(
    Schema.Array(Insight)
      .annotate({
        description: "The list of insights to enable for failure analysis.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
  ),
  ClusteringConfig: Schema.optionalKey(ClusteringConfig),
});

const OnlineEvaluationConfigStatus = Schema.Literals([
  "ACTIVE",
  "CREATING",
  "CREATE_FAILED",
  "UPDATING",
  "UPDATE_FAILED",
  "DELETING",
]).annotate({ identifier: "OnlineEvaluationConfigStatus" });

const CloudWatchOutputConfig = Schema.Struct({
  LogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The CloudWatch log group name for evaluation results.",
    }),
  ),
}).annotate({
  description: "The CloudWatch configuration for writing evaluation results.",
  identifier: "CloudWatchOutputConfig",
});

const OutputConfig = Schema.Struct({
  CloudWatchConfig: Schema.optionalKey(CloudWatchOutputConfig),
}).annotate({
  description:
    "The configuration that specifies where evaluation results should be written.",
  identifier: "OutputConfig",
});

export type AWSOnlineEvaluationConfigProps =
  typeof AWSOnlineEvaluationConfigPropsSchema.Type;

export const AWSOnlineEvaluationConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "onlineevaluationconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["OnlineEvaluationConfigName"]],
    },
    primaryIdentifier: ["/properties/OnlineEvaluationConfigArn"],
  });

export const AWSOnlineEvaluationConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOnlineEvaluationConfigResourceSchema,
);

export type AWSOnlineEvaluationConfigOutputs =
  typeof AWSOnlineEvaluationConfigOutputsSchema.Type;

export const AWSOnlineEvaluationConfigOutputsSchema = Schema.Struct({
  OnlineEvaluationConfigId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the online evaluation configuration.",
    }).check(resourcePattern_8),
  ),
  OnlineEvaluationConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the online evaluation configuration.",
    }).check(resourcePattern_9),
  ),
  Status: Schema.optionalKey(OnlineEvaluationConfigStatus),
  OutputConfig: Schema.optionalKey(OutputConfig),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp when the online evaluation configuration was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp when the online evaluation configuration was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSOnlineEvaluationConfigRequest =
  typeof AWSOnlineEvaluationConfigRequestSchema.Type;

export const AWSOnlineEvaluationConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSOnlineEvaluationConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOnlineEvaluationConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("onlineevaluationconfig"),
});

/**
 * The AWSOnlineEvaluationConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOnlineEvaluationConfigResource<
  Props = AWSOnlineEvaluationConfigProps,
> extends ResourceDeclaration<
  typeof AWSOnlineEvaluationConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The OnlineEvaluationConfigId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OnlineEvaluationConfigId() {
    return this.readOutput(
      "OnlineEvaluationConfigId",
      Schema.requiredKey(
        AWSOnlineEvaluationConfigOutputsSchema.fields.OnlineEvaluationConfigId,
      ),
    );
  }
  /**
   * The OnlineEvaluationConfigArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OnlineEvaluationConfigArn() {
    return this.readOutput(
      "OnlineEvaluationConfigArn",
      Schema.requiredKey(
        AWSOnlineEvaluationConfigOutputsSchema.fields.OnlineEvaluationConfigArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSOnlineEvaluationConfigOutputsSchema.fields.Status),
    );
  }
  /**
   * The OutputConfig getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OutputConfig() {
    return this.readOutput(
      "OutputConfig",
      Schema.requiredKey(
        AWSOnlineEvaluationConfigOutputsSchema.fields.OutputConfig,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSOnlineEvaluationConfigOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSOnlineEvaluationConfigOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSOnlineEvaluationConfigOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSOnlineEvaluationConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOnlineEvaluationConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOnlineEvaluationConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOnlineEvaluationConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOnlineEvaluationConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOnlineEvaluationConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOnlineEvaluationConfigResource(fields);
}

/**
 * The AWSOnlineEvaluationConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOnlineEvaluationConfig = Effect.fn("AWSOnlineEvaluationConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOnlineEvaluationConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSOnlineEvaluationConfigPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOnlineEvaluationConfigResourceTypeSchema,
      {
        propsSchema: AWSOnlineEvaluationConfigPropsSchema,
        requestSchema: AWSOnlineEvaluationConfigRequestSchema,
        outputsSchema: AWSOnlineEvaluationConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOnlineEvaluationConfigResource =
      createAWSOnlineEvaluationConfigDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
