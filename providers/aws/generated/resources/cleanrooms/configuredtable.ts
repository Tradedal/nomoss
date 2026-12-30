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
  new globalThis.RegExp("^[a-z0-9_](([a-z0-9_ ]+-)*([a-z0-9_ ]+))?$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "(ANY_QUERY|ANY_JOB|arn:[\\w]{3}:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/analysistemplate\\/[\\d\\w-]+)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("\\d+", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9_](([a-zA-Z0-9_ ]+-)*([a-zA-Z0-9_ ]+))?$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const AnalysisMethod = Schema.Literals([
  "DIRECT_QUERY",
  "DIRECT_JOB",
  "MULTIPLE",
]).annotate({ identifier: "AnalysisMethod" });

const SelectedAnalysisMethod = Schema.Literals([
  "DIRECT_QUERY",
  "DIRECT_JOB",
]).annotate({ identifier: "SelectedAnalysisMethod" });

const SelectedAnalysisMethods = Schema.Array(SelectedAnalysisMethod).annotate({
  identifier: "SelectedAnalysisMethods",
});

const ConfiguredTableAnalysisRuleType = Schema.Literals([
  "AGGREGATION",
  "LIST",
  "CUSTOM",
]).annotate({ identifier: "ConfiguredTableAnalysisRuleType" });

const AnalysisRuleColumnName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(127),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^[a-z0-9_](([a-z0-9_ ]+-)*([a-z0-9_ ]+))?$",
    identifier: "AnalysisRuleColumnName",
  }),
);

const JoinOperator = Schema.Literals(["OR", "AND"]).annotate({
  identifier: "JoinOperator",
});

const AdditionalAnalyses = Schema.Literals([
  "ALLOWED",
  "REQUIRED",
  "NOT_ALLOWED",
]).annotate({ identifier: "AdditionalAnalyses" });

const AnalysisRuleList = Schema.Struct({
  JoinColumns: Schema.Array(AnalysisRuleColumnName).check(
    Schema.isMinLength(1),
  ),
  AllowedJoinOperators: Schema.optionalKey(
    Schema.Array(JoinOperator).check(Schema.isMaxLength(2)),
  ),
  ListColumns: Schema.Array(AnalysisRuleColumnName),
  AdditionalAnalyses: Schema.optionalKey(AdditionalAnalyses),
}).annotate({ identifier: "AnalysisRuleList" });

const AggregateFunctionName = Schema.Literals([
  "SUM",
  "SUM_DISTINCT",
  "COUNT",
  "COUNT_DISTINCT",
  "AVG",
]).annotate({ identifier: "AggregateFunctionName" });

const AggregateColumn = Schema.Struct({
  ColumnNames: Schema.Array(AnalysisRuleColumnName).check(
    Schema.isMinLength(1),
  ),
  Function: AggregateFunctionName,
}).annotate({ identifier: "AggregateColumn" });

const JoinRequiredOption = Schema.Literal("QUERY_RUNNER").annotate({
  identifier: "JoinRequiredOption",
});

const ScalarFunctions = Schema.Literals([
  "TRUNC",
  "ABS",
  "CEILING",
  "FLOOR",
  "LN",
  "LOG",
  "ROUND",
  "SQRT",
  "CAST",
  "LOWER",
  "RTRIM",
  "UPPER",
  "COALESCE",
  "CONVERT",
  "CURRENT_DATE",
  "DATEADD",
  "EXTRACT",
  "GETDATE",
  "SUBSTRING",
  "TO_CHAR",
  "TO_DATE",
  "TO_NUMBER",
  "TO_TIMESTAMP",
  "TRIM",
]).annotate({ identifier: "ScalarFunctions" });

const AggregationType = Schema.Literal("COUNT_DISTINCT").annotate({
  identifier: "AggregationType",
});

const AggregationConstraint = Schema.Struct({
  ColumnName: AnalysisRuleColumnName,
  Minimum: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(2),
    Schema.isLessThanOrEqualTo(100000),
  ),
  Type: AggregationType,
}).annotate({ identifier: "AggregationConstraint" });

const AnalysisRuleAggregation = Schema.Struct({
  AggregateColumns: Schema.Array(AggregateColumn).check(Schema.isMinLength(1)),
  JoinColumns: Schema.Array(AnalysisRuleColumnName),
  AllowedJoinOperators: Schema.optionalKey(
    Schema.Array(JoinOperator).check(Schema.isMaxLength(2)),
  ),
  JoinRequired: Schema.optionalKey(JoinRequiredOption),
  DimensionColumns: Schema.Array(AnalysisRuleColumnName),
  ScalarFunctions: Schema.Array(ScalarFunctions),
  OutputConstraints: Schema.Array(AggregationConstraint).check(
    Schema.isMinLength(1),
  ),
  AdditionalAnalyses: Schema.optionalKey(AdditionalAnalyses),
}).annotate({ identifier: "AnalysisRuleAggregation" });

const AllowedAnalysis = Schema.String.check(
  Schema.isMaxCodePoints(200),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp (ANY_QUERY|ANY_JOB|arn:[\\w]{3}:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/analysistemplate\\/[\\d\\w-]+)",
    identifier: "AllowedAnalysis",
  }),
);

const AllowedAnalyses = Schema.Array(AllowedAnalysis).check(
  Schema.isMinLength(0).annotate({
    expected: "a value with a length of at least 0",
    identifier: "AllowedAnalyses",
  }),
);

const AllowedAnalysisProvider = Schema.String.check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp \\d+",
    identifier: "AllowedAnalysisProvider",
  }),
);

const AllowedAnalysisProviders = Schema.Array(AllowedAnalysisProvider).check(
  Schema.isMinLength(0).annotate({
    expected: "a value with a length of at least 0",
    identifier: "AllowedAnalysisProviders",
  }),
);

const DifferentialPrivacyColumn = Schema.Struct({
  Name: Schema.String,
}).annotate({ identifier: "DifferentialPrivacyColumn" });

const DifferentialPrivacy = Schema.Struct({
  Columns: Schema.Array(DifferentialPrivacyColumn).check(Schema.isMinLength(1)),
}).annotate({ identifier: "DifferentialPrivacy" });

const DisallowedOutputColumns = Schema.Array(AnalysisRuleColumnName).check(
  Schema.isMinLength(0).annotate({
    expected: "a value with a length of at least 0",
    identifier: "DisallowedOutputColumns",
  }),
);

const AnalysisRuleCustom = Schema.Struct({
  AllowedAnalyses: AllowedAnalyses,
  AllowedAnalysisProviders: Schema.optionalKey(AllowedAnalysisProviders),
  DifferentialPrivacy: Schema.optionalKey(DifferentialPrivacy),
  DisallowedOutputColumns: Schema.optionalKey(DisallowedOutputColumns),
  AdditionalAnalyses: Schema.optionalKey(AdditionalAnalyses),
}).annotate({ identifier: "AnalysisRuleCustom" });

const ConfiguredTableAnalysisRulePolicyV1 = Schema.Union(
  [
    Schema.Struct({ List: AnalysisRuleList }).annotate({ title: "List" }),
    Schema.Struct({ Aggregation: AnalysisRuleAggregation }).annotate({
      title: "Aggregation",
    }),
    Schema.Struct({ Custom: AnalysisRuleCustom }).annotate({ title: "Custom" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ConfiguredTableAnalysisRulePolicyV1" });

const ConfiguredTableAnalysisRulePolicy = Schema.Struct({
  V1: ConfiguredTableAnalysisRulePolicyV1,
}).annotate({ title: "V1", identifier: "ConfiguredTableAnalysisRulePolicy" });

const AnalysisRule = Schema.Struct({
  Type: ConfiguredTableAnalysisRuleType,
  Policy: ConfiguredTableAnalysisRulePolicy,
}).annotate({ identifier: "AnalysisRule" });

const CommercialRegion = Schema.Literals([
  "us-west-1",
  "us-west-2",
  "us-east-1",
  "us-east-2",
  "af-south-1",
  "ap-east-1",
  "ap-south-2",
  "ap-southeast-1",
  "ap-southeast-2",
  "ap-southeast-5",
  "ap-southeast-4",
  "ap-southeast-7",
  "ap-south-1",
  "ap-northeast-3",
  "ap-northeast-1",
  "ap-northeast-2",
  "ca-central-1",
  "ca-west-1",
  "eu-south-1",
  "eu-west-3",
  "eu-south-2",
  "eu-central-2",
  "eu-central-1",
  "eu-north-1",
  "eu-west-1",
  "eu-west-2",
  "me-south-1",
  "me-central-1",
  "il-central-1",
  "sa-east-1",
  "mx-central-1",
  "ap-east-2",
]).annotate({ identifier: "CommercialRegion" });

const GlueTableReference = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  DatabaseName: Schema.String.check(
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Region: Schema.optionalKey(CommercialRegion),
}).annotate({ identifier: "GlueTableReference" });

const SnowflakeTableSchemaV1 = Schema.Struct({
  ColumnName: Schema.String.check(Schema.isMaxCodePoints(128)),
  ColumnType: Schema.String.check(Schema.isMaxCodePoints(255)),
}).annotate({ identifier: "SnowflakeTableSchemaV1" });

const SnowflakeTableSchema = Schema.Union(
  [
    Schema.Struct({
      V1: Schema.Array(SnowflakeTableSchemaV1).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(250),
      ),
    }).annotate({ title: "V1" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SnowflakeTableSchema" });

const SnowflakeTableReference = Schema.Struct({
  SecretArn: Schema.String.check(Schema.isMaxCodePoints(256)),
  AccountIdentifier: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(256),
  ),
  DatabaseName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  TableName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  SchemaName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  TableSchema: SnowflakeTableSchema,
}).annotate({ identifier: "SnowflakeTableReference" });

const AthenaTableReference = Schema.Struct({
  WorkGroup: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  OutputLocation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(1024),
    ),
  ),
  DatabaseName: Schema.String.check(Schema.isMaxCodePoints(128)),
  TableName: Schema.String.check(Schema.isMaxCodePoints(128)),
  Region: Schema.optionalKey(CommercialRegion),
  CatalogName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_5,
    ),
  ),
}).annotate({ identifier: "AthenaTableReference" });

const TableReference = Schema.Union(
  [
    Schema.Struct({ Glue: GlueTableReference }).annotate({ title: "Glue" }),
    Schema.Struct({ Snowflake: SnowflakeTableReference }).annotate({
      title: "Snowflake",
    }),
    Schema.Struct({ Athena: AthenaTableReference }).annotate({
      title: "Athena",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TableReference" });

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this cleanrooms collaboration.",
      })
      .check(Schema.isUnique()),
  ),
  AllowedColumns: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_1),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  AnalysisMethod: AnalysisMethod,
  SelectedAnalysisMethods: Schema.optionalKey(SelectedAnalysisMethods),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_6),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_7,
  ),
  AnalysisRules: Schema.optionalKey(
    Schema.Array(AnalysisRule).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
  TableReference: TableReference,
});

export type AWSConfiguredTableProps = typeof AWSConfiguredTablePropsSchema.Type;

export const AWSConfiguredTableResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanrooms",
    resource: "configuredtable",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ConfiguredTableIdentifier"],
  });

export const AWSConfiguredTablePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfiguredTableResourceSchema,
);

export type AWSConfiguredTableOutputs =
  typeof AWSConfiguredTableOutputsSchema.Type;

export const AWSConfiguredTableOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(100))),
  ConfiguredTableIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_8,
    ),
  ),
});

export type AWSConfiguredTableRequest =
  typeof AWSConfiguredTableRequestSchema.Type;

export const AWSConfiguredTableRequestSchema = ResourceInputProperties;

/**
 * The AWSConfiguredTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfiguredTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanrooms"),
  resource: Schema.tag("configuredtable"),
});

/**
 * The AWSConfiguredTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfiguredTableResource<
  Props = AWSConfiguredTableProps,
> extends ResourceDeclaration<
  typeof AWSConfiguredTableResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConfiguredTableOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ConfiguredTableIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfiguredTableIdentifier() {
    return this.readOutput(
      "ConfiguredTableIdentifier",
      Schema.requiredKey(
        AWSConfiguredTableOutputsSchema.fields.ConfiguredTableIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfiguredTableOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConfiguredTableOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConfiguredTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfiguredTableDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfiguredTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfiguredTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfiguredTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfiguredTableResource(fields);
}

/**
 * The AWSConfiguredTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfiguredTable = Effect.fn("AWSConfiguredTable")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfiguredTableProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConfiguredTablePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfiguredTableResourceTypeSchema,
      {
        propsSchema: AWSConfiguredTablePropsSchema,
        requestSchema: AWSConfiguredTableRequestSchema,
        outputsSchema: AWSConfiguredTableOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfiguredTableResource =
      createAWSConfiguredTableDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
