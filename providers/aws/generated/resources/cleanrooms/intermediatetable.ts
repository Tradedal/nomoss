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
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "(ANY_QUERY|ANY_JOB|arn:[\\w]{3}:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/analysistemplate\\/[\\d\\w-]+)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("\\d+", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9_](([a-z0-9_ ]+-)*([a-z0-9_ ]+))?$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const UUID = Schema.String.check(
  Schema.isMinCodePoints(36),
  Schema.isMaxCodePoints(36),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    identifier: "UUID",
  }),
);

const PopulationAnalysisSqlParameters = Schema.Struct({
  QueryString: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(500000)),
  ),
  AnalysisTemplateArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "PopulationAnalysisSqlParameters" });

const PopulationAnalysisConfiguration = Schema.Struct({
  SqlParameters: Schema.optionalKey(PopulationAnalysisSqlParameters),
}).annotate({ identifier: "PopulationAnalysisConfiguration" });

const IntermediateTableAnalysisRuleType = Schema.Literal("CUSTOM").annotate({
  identifier: "IntermediateTableAnalysisRuleType",
});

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

const AdditionalAnalyses = Schema.Literals([
  "ALLOWED",
  "REQUIRED",
  "NOT_ALLOWED",
]).annotate({ identifier: "AdditionalAnalyses" });

const AllowedResultReceivers = Schema.Array(
  Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_3,
  ),
).check(
  Schema.isMinLength(0).annotate({
    expected: "a value with a length of at least 0",
    identifier: "AllowedResultReceivers",
  }),
);

const DifferentialPrivacyColumn = Schema.Struct({
  Name: Schema.String,
}).annotate({ identifier: "DifferentialPrivacyColumn" });

const DifferentialPrivacy = Schema.Struct({
  Columns: Schema.Array(DifferentialPrivacyColumn).check(Schema.isMinLength(1)),
}).annotate({ identifier: "DifferentialPrivacy" });

const DisallowedOutputColumns = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_4,
  ),
).check(
  Schema.isMinLength(0).annotate({
    expected: "a value with a length of at least 0",
    identifier: "DisallowedOutputColumns",
  }),
);

const IntermediateTableAnalysisRuleCustom = Schema.Struct({
  AllowedAnalyses: AllowedAnalyses,
  AllowedAnalysisProviders: Schema.optionalKey(AllowedAnalysisProviders),
  AdditionalAnalyses: Schema.optionalKey(AdditionalAnalyses),
  AllowedResultReceivers: Schema.optionalKey(AllowedResultReceivers),
  DifferentialPrivacy: Schema.optionalKey(DifferentialPrivacy),
  DisallowedOutputColumns: Schema.optionalKey(DisallowedOutputColumns),
}).annotate({ identifier: "IntermediateTableAnalysisRuleCustom" });

const IntermediateTableAnalysisRulePolicyV1 = Schema.Union(
  [
    Schema.Struct({ Custom: IntermediateTableAnalysisRuleCustom }).annotate({
      title: "Custom",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IntermediateTableAnalysisRulePolicyV1" });

const IntermediateTableAnalysisRulePolicy = Schema.Struct({
  V1: IntermediateTableAnalysisRulePolicyV1,
}).annotate({ title: "V1", identifier: "IntermediateTableAnalysisRulePolicy" });

const IntermediateTableAnalysisRule = Schema.Struct({
  Type: IntermediateTableAnalysisRuleType,
  Policy: IntermediateTableAnalysisRulePolicy,
}).annotate({ identifier: "IntermediateTableAnalysisRule" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  MembershipIdentifier: UUID,
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_5,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_6),
  ),
  PopulationAnalysisConfiguration: PopulationAnalysisConfiguration,
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  AnalysisRules: Schema.optionalKey(
    Schema.Array(IntermediateTableAnalysisRule).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

const IntermediateTableStatus = Schema.Literals([
  "CREATED",
  "POPULATE_STARTED",
  "POPULATE_SUCCESS",
  "POPULATE_FAILED",
  "DISALLOWED_BY_DATA_PROVIDER",
  "BASE_TABLE_REMOVED",
]).annotate({ identifier: "IntermediateTableStatus" });

export type AWSIntermediateTableProps =
  typeof AWSIntermediateTablePropsSchema.Type;

export const AWSIntermediateTableResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanrooms",
    resource: "intermediatetable",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["MembershipIdentifier"],
        ["Name"],
        ["PopulationAnalysisConfiguration"],
      ],
    },
    primaryIdentifier: [
      "/properties/IntermediateTableIdentifier",
      "/properties/MembershipIdentifier",
    ],
  });

export const AWSIntermediateTablePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIntermediateTableResourceSchema,
);

export type AWSIntermediateTableOutputs =
  typeof AWSIntermediateTableOutputsSchema.Type;

export const AWSIntermediateTableOutputsSchema = Schema.Struct({
  IntermediateTableIdentifier: Schema.optionalKey(UUID),
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
  MembershipArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  CollaborationIdentifier: Schema.optionalKey(UUID),
  CollaborationArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  Status: Schema.optionalKey(IntermediateTableStatus),
  MembershipIdentifier: UUID,
});

export type AWSIntermediateTableRequest =
  typeof AWSIntermediateTableRequestSchema.Type;

export const AWSIntermediateTableRequestSchema = ResourceInputProperties;

/**
 * The AWSIntermediateTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIntermediateTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanrooms"),
  resource: Schema.tag("intermediatetable"),
});

/**
 * The AWSIntermediateTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIntermediateTableResource<
  Props = AWSIntermediateTableProps,
> extends ResourceDeclaration<
  typeof AWSIntermediateTableResourceTypeSchema.Type,
  Props
> {
  /**
   * The IntermediateTableIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntermediateTableIdentifier() {
    return this.readOutput(
      "IntermediateTableIdentifier",
      Schema.requiredKey(
        AWSIntermediateTableOutputsSchema.fields.IntermediateTableIdentifier,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSIntermediateTableOutputsSchema.fields.Arn),
    );
  }
  /**
   * The MembershipArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipArn() {
    return this.readOutput(
      "MembershipArn",
      Schema.requiredKey(
        AWSIntermediateTableOutputsSchema.fields.MembershipArn,
      ),
    );
  }
  /**
   * The CollaborationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationIdentifier() {
    return this.readOutput(
      "CollaborationIdentifier",
      Schema.requiredKey(
        AWSIntermediateTableOutputsSchema.fields.CollaborationIdentifier,
      ),
    );
  }
  /**
   * The CollaborationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationArn() {
    return this.readOutput(
      "CollaborationArn",
      Schema.requiredKey(
        AWSIntermediateTableOutputsSchema.fields.CollaborationArn,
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
      Schema.requiredKey(AWSIntermediateTableOutputsSchema.fields.Status),
    );
  }
  /**
   * The MembershipIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipIdentifier() {
    return this.readOutput(
      "MembershipIdentifier",
      AWSIntermediateTableOutputsSchema.fields.MembershipIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIntermediateTableOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIntermediateTableOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIntermediateTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIntermediateTableDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIntermediateTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntermediateTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIntermediateTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIntermediateTableResource(fields);
}

/**
 * The AWSIntermediateTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIntermediateTable = Effect.fn("AWSIntermediateTable")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIntermediateTableProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIntermediateTablePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIntermediateTableResourceTypeSchema,
      {
        propsSchema: AWSIntermediateTablePropsSchema,
        requestSchema: AWSIntermediateTableRequestSchema,
        outputsSchema: AWSIntermediateTableOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIntermediateTableResource =
      createAWSIntermediateTableDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
