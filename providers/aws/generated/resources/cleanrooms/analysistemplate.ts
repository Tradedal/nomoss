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
  new globalThis.RegExp("[0-9a-zA-Z_]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9_](([a-zA-Z0-9_ ]+-)*([a-zA-Z0-9_ ]+))?$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9_](([a-z0-9_]+-)*([a-z0-9_]+))?$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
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

const AnalysisParameter = Schema.Struct({
  DefaultValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  Type: Schema.Literals([
    "SMALLINT",
    "INTEGER",
    "BIGINT",
    "DECIMAL",
    "REAL",
    "DOUBLE_PRECISION",
    "BOOLEAN",
    "CHAR",
    "VARCHAR",
    "DATE",
    "TIMESTAMP",
    "TIMESTAMPTZ",
    "TIME",
    "TIMETZ",
    "VARBYTE",
    "BINARY",
    "BYTE",
    "CHARACTER",
    "DOUBLE",
    "FLOAT",
    "INT",
    "LONG",
    "NUMERIC",
    "SHORT",
    "STRING",
    "TIMESTAMP_LTZ",
    "TIMESTAMP_NTZ",
    "TINYINT",
  ]),
}).annotate({ identifier: "AnalysisParameter" });

const TableName = Schema.String.check(
  Schema.isMaxCodePoints(128),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^[a-zA-Z0-9_](([a-zA-Z0-9_ ]+-)*([a-zA-Z0-9_ ]+))?$",
    identifier: "TableName",
  }),
);

const ReferencedTables = Schema.Array(TableName).check(
  Schema.isMinLength(0).annotate({
    expected: "a value with a length of at least 0",
    identifier: "ReferencedTables",
  }),
);

const AnalysisSchema = Schema.Struct({
  ReferencedTables: ReferencedTables,
}).annotate({ identifier: "AnalysisSchema" });

const S3Location = Schema.Struct({
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
  ),
  Key: Schema.String,
}).annotate({ identifier: "S3Location" });

const AnalysisTemplateArtifact = Schema.Struct({
  Location: S3Location,
}).annotate({ identifier: "AnalysisTemplateArtifact" });

const AnalysisTemplateArtifacts = Schema.Struct({
  EntryPoint: AnalysisTemplateArtifact,
  AdditionalArtifacts: Schema.optionalKey(
    Schema.Array(AnalysisTemplateArtifact).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(32),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "AnalysisTemplateArtifacts" });

const AnalysisSource = Schema.Union(
  [
    Schema.Struct({
      Text: Schema.String.check(Schema.isMaxCodePoints(90000)),
    }).annotate({ title: "Text" }),
    Schema.Struct({ Artifacts: AnalysisTemplateArtifacts }).annotate({
      title: "Artifacts",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AnalysisSource" });

const Hash = Schema.Struct({
  Sha256: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Hash" });

const AnalysisTemplateArtifactMetadata = Schema.Struct({
  EntryPointHash: Hash,
  AdditionalArtifactHashes: Schema.optionalKey(Schema.Array(Hash)),
}).annotate({ identifier: "AnalysisTemplateArtifactMetadata" });

const AnalysisSourceMetadata = Schema.Union(
  [
    Schema.Struct({ Artifacts: AnalysisTemplateArtifactMetadata }).annotate({
      title: "Artifacts",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AnalysisSourceMetadata" });

const ErrorMessageConfiguration = Schema.Struct({
  Type: Schema.Literal("DETAILED"),
}).annotate({ identifier: "ErrorMessageConfiguration" });

const SyntheticDataColumnProperties = Schema.Struct({
  ColumnName: Schema.String.check(
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  ColumnType: Schema.Literals(["CATEGORICAL", "NUMERICAL"]),
  IsPredictiveValue: Schema.Boolean,
}).annotate({ identifier: "SyntheticDataColumnProperties" });

const ColumnClassificationDetails = Schema.Struct({
  ColumnMapping: Schema.Array(SyntheticDataColumnProperties).check(
    Schema.isMinLength(5),
    Schema.isMaxLength(1000),
  ),
}).annotate({ identifier: "ColumnClassificationDetails" });

const MLSyntheticDataParameters = Schema.Struct({
  Epsilon: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0.0001),
    Schema.isLessThanOrEqualTo(10),
  ),
  MaxMembershipInferenceAttackScore: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0.5),
    Schema.isLessThanOrEqualTo(1),
  ),
  ColumnClassification: ColumnClassificationDetails,
}).annotate({ identifier: "MLSyntheticDataParameters" });

const SyntheticDataParameters = Schema.Union(
  [
    Schema.Struct({
      MlSyntheticDataParameters: MLSyntheticDataParameters,
    }).annotate({ title: "MlSyntheticDataParameters" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SyntheticDataParameters" });

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "An arbitrary set of tags (key-value pairs) for this cleanrooms analysis template.",
    }),
  ),
  AnalysisParameters: Schema.optionalKey(
    Schema.Array(AnalysisParameter)
      .annotate({
        description:
          "The member who can query can provide this placeholder for a literal data value in an analysis template",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_4),
  ),
  MembershipIdentifier: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_5,
  ),
  Name: Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_2),
  Schema: Schema.optionalKey(AnalysisSchema),
  Source: AnalysisSource,
  SourceMetadata: Schema.optionalKey(AnalysisSourceMetadata),
  Format: Schema.Literals(["SQL", "PYSPARK_1_0"]),
  ErrorMessageConfiguration: Schema.optionalKey(ErrorMessageConfiguration),
  SyntheticDataParameters: Schema.optionalKey(SyntheticDataParameters),
});

export type AWSAnalysisTemplateProps =
  typeof AWSAnalysisTemplatePropsSchema.Type;

export const AWSAnalysisTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanrooms",
    resource: "analysistemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["Name"],
        ["MembershipIdentifier"],
        ["Source"],
        ["Format"],
        ["AnalysisParameters"],
        ["Schema"],
        ["ErrorMessageConfiguration"],
        ["SyntheticDataParameters"],
      ],
    },
    primaryIdentifier: [
      "/properties/AnalysisTemplateIdentifier",
      "/properties/MembershipIdentifier",
    ],
  });

export const AWSAnalysisTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAnalysisTemplateResourceSchema,
);

export type AWSAnalysisTemplateOutputs =
  typeof AWSAnalysisTemplateOutputsSchema.Type;

export const AWSAnalysisTemplateOutputsSchema = Schema.Struct({
  CollaborationArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  CollaborationIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_5,
    ),
  ),
  AnalysisTemplateIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_5,
    ),
  ),
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(200))),
  MembershipArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  MembershipIdentifier: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_5,
  ),
});

export type AWSAnalysisTemplateRequest =
  typeof AWSAnalysisTemplateRequestSchema.Type;

export const AWSAnalysisTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSAnalysisTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAnalysisTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanrooms"),
  resource: Schema.tag("analysistemplate"),
});

/**
 * The AWSAnalysisTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAnalysisTemplateResource<
  Props = AWSAnalysisTemplateProps,
> extends ResourceDeclaration<
  typeof AWSAnalysisTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The CollaborationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationArn() {
    return this.readOutput(
      "CollaborationArn",
      Schema.requiredKey(
        AWSAnalysisTemplateOutputsSchema.fields.CollaborationArn,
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
        AWSAnalysisTemplateOutputsSchema.fields.CollaborationIdentifier,
      ),
    );
  }
  /**
   * The AnalysisTemplateIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AnalysisTemplateIdentifier() {
    return this.readOutput(
      "AnalysisTemplateIdentifier",
      Schema.requiredKey(
        AWSAnalysisTemplateOutputsSchema.fields.AnalysisTemplateIdentifier,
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
      Schema.requiredKey(AWSAnalysisTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The MembershipArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipArn() {
    return this.readOutput(
      "MembershipArn",
      Schema.requiredKey(AWSAnalysisTemplateOutputsSchema.fields.MembershipArn),
    );
  }
  /**
   * The MembershipIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipIdentifier() {
    return this.readOutput(
      "MembershipIdentifier",
      AWSAnalysisTemplateOutputsSchema.fields.MembershipIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAnalysisTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAnalysisTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAnalysisTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAnalysisTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAnalysisTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAnalysisTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAnalysisTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAnalysisTemplateResource(fields);
}

/**
 * The AWSAnalysisTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAnalysisTemplate = Effect.fn("AWSAnalysisTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAnalysisTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAnalysisTemplatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAnalysisTemplateResourceTypeSchema,
      {
        propsSchema: AWSAnalysisTemplatePropsSchema,
        requestSchema: AWSAnalysisTemplateRequestSchema,
        outputsSchema: AWSAnalysisTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAnalysisTemplateResource =
      createAWSAnalysisTemplateDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
