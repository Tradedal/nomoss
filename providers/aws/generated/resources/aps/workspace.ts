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
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:kms:[-a-z0-9]+:[0-9]{12}:key\\/.+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]{1,99}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):aps:[a-z0-9-]+:[0-9]+:workspace\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const LoggingConfiguration = Schema.Struct({
  LogGroupArn: Schema.optionalKey(
    Schema.String.annotate({ description: "CloudWatch log group ARN" }).check(
      Schema.isMaxCodePoints(512),
    ),
  ),
}).annotate({
  description: "Logging configuration",
  identifier: "LoggingConfiguration",
});

const LimitsPerLabelSetEntry = Schema.Struct({
  MaxSeries: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of active series that can be ingested for this label set",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({
  description: "Limits that can be applied to a label set",
  identifier: "LimitsPerLabelSetEntry",
});

const Label = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the label" }).check(
    Schema.isMinLength(1),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({ description: "Value of the label" }).check(
    Schema.isMinLength(1),
  ),
}).annotate({ description: "Series label", identifier: "Label" });

const LimitsPerLabelSet = Schema.Struct({
  Limits: LimitsPerLabelSetEntry,
  LabelSet: Schema.Array(Label)
    .annotate({ description: "An array of series labels" })
    .check(Schema.isMinLength(0), Schema.isUnique()),
}).annotate({
  description: "Label set and its associated limits",
  identifier: "LimitsPerLabelSet",
});

const WorkspaceConfiguration = Schema.Struct({
  RetentionPeriodInDays: Schema.optionalKey(
    Schema.Number.annotate({
      description: "How many days that metrics are retained in the workspace",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  LimitsPerLabelSets: Schema.optionalKey(
    Schema.Array(LimitsPerLabelSet)
      .annotate({ description: "An array of label set and associated limits" })
      .check(Schema.isMinLength(0), Schema.isUnique()),
  ),
  OutOfOrderTimeWindowInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time window in seconds for accepting out-of-order samples",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  RuleQueryOffsetInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Duration in seconds to offset rule evaluation queries into the past",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({
  description: "Workspace configuration",
  identifier: "WorkspaceConfiguration",
});

const CloudWatchLogDestination = Schema.Struct({
  LogGroupArn: Schema.String.annotate({
    description: "The ARN of the CloudWatch Logs log group",
  }).check(Schema.isMaxCodePoints(512)),
}).annotate({
  description: "Represents a cloudwatch logs destination for query logging",
  identifier: "CloudWatchLogDestination",
});

const LoggingFilter = Schema.Struct({
  QspThreshold: Schema.Number.annotate({
    description: "Query logs with QSP above this limit are vended",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
}).annotate({
  description: "Filters for logging",
  identifier: "LoggingFilter",
});

const LoggingDestination = Schema.Struct({
  CloudWatchLogs: CloudWatchLogDestination,
  Filters: LoggingFilter,
}).annotate({
  description: "Destinations for query logging",
  identifier: "LoggingDestination",
});

const QueryLoggingConfiguration = Schema.Struct({
  Destinations: Schema.Array(LoggingDestination)
    .annotate({
      description: "The destinations configuration for query logging",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({
  description: "Query logging configuration",
  identifier: "QueryLoggingConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Alias: Schema.optionalKey(
    Schema.String.annotate({ description: "AMP Workspace alias." }).check(
      Schema.isMaxCodePoints(100),
    ),
  ),
  AlertManagerDefinition: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AMP Workspace alert manager definition data",
    }),
  ),
  LoggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  WorkspaceConfiguration: Schema.optionalKey(WorkspaceConfiguration),
  QueryLoggingConfiguration: Schema.optionalKey(QueryLoggingConfiguration),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "KMS Key ARN used to encrypt and decrypt AMP workspace data.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSWorkspaceProps = typeof AWSWorkspacePropsSchema.Type;

export const AWSWorkspaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "aps",
  resource: "workspace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KmsKeyArn"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSWorkspacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkspaceResourceSchema,
);

export type AWSWorkspaceOutputs = typeof AWSWorkspaceOutputsSchema.Type;

export const AWSWorkspaceOutputsSchema = Schema.Struct({
  WorkspaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required to identify a specific APS Workspace.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_3,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Workspace arn." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  PrometheusEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "AMP Workspace prometheus endpoint",
    }),
  ),
});

export type AWSWorkspaceRequest = typeof AWSWorkspaceRequestSchema.Type;

export const AWSWorkspaceRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkspaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkspaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("aps"),
  resource: Schema.tag("workspace"),
});

/**
 * The AWSWorkspaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkspaceResource<
  Props = AWSWorkspaceProps,
> extends ResourceDeclaration<
  typeof AWSWorkspaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkspaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkspaceId() {
    return this.readOutput(
      "WorkspaceId",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.WorkspaceId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The PrometheusEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrometheusEndpoint() {
    return this.readOutput(
      "PrometheusEndpoint",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.PrometheusEndpoint),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkspaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkspaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkspaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkspaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkspaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkspaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkspaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkspaceResource(fields);
}

/**
 * The AWSWorkspace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkspace = Effect.fn("AWSWorkspace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkspaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkspacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkspaceResourceTypeSchema,
    {
      propsSchema: AWSWorkspacePropsSchema,
      requestSchema: AWSWorkspaceRequestSchema,
      outputsSchema: AWSWorkspaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkspaceResource = createAWSWorkspaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
