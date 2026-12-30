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
    "^[a-zA-Z0-9_](([a-zA-Z0-9_ ]+-)*([a-zA-Z0-9_ ]+))?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9_](([a-zA-Z0-9_]+-)*([a-zA-Z0-9_]+))?$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[-a-z]*:iam::[0-9]{12}:role\\/.+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:training-dataset\\/[-a-zA-Z0-9_/.]+$",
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

const DatasetType = Schema.Literal("INTERACTIONS").annotate({
  identifier: "DatasetType",
});

const ColumnType = Schema.Literals([
  "USER_ID",
  "ITEM_ID",
  "TIMESTAMP",
  "CATEGORICAL_FEATURE",
  "NUMERICAL_FEATURE",
]).annotate({ identifier: "ColumnType" });

const ColumnSchema = Schema.Struct({
  ColumnName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  ColumnTypes: Schema.Array(ColumnType).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
  ),
}).annotate({ identifier: "ColumnSchema" });

const GlueDataSource = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  DatabaseName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  CatalogId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "GlueDataSource" });

const DataSource = Schema.Struct({ GlueDataSource: GlueDataSource }).annotate({
  identifier: "DataSource",
});

const DatasetInputConfig = Schema.Struct({
  Schema: Schema.Array(ColumnSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
  ),
  DataSource: DataSource,
}).annotate({ identifier: "DatasetInputConfig" });

const Dataset = Schema.Struct({
  Type: DatasetType,
  InputConfig: DatasetInputConfig,
}).annotate({ identifier: "Dataset" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_4),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_5,
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_6,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this cleanrooms-ml training dataset.",
      })
      .check(Schema.isUnique()),
  ),
  TrainingData: Schema.Array(Dataset).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
  ),
});

const TrainingDatasetStatus = Schema.Literal("ACTIVE").annotate({
  identifier: "TrainingDatasetStatus",
});

export type AWSTrainingDatasetProps = typeof AWSTrainingDatasetPropsSchema.Type;

export const AWSTrainingDatasetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanroomsml",
    resource: "trainingdataset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Description"], ["Name"], ["RoleArn"], ["TrainingData"]],
    },
    primaryIdentifier: ["/properties/TrainingDatasetArn"],
  });

export const AWSTrainingDatasetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrainingDatasetResourceSchema,
);

export type AWSTrainingDatasetOutputs =
  typeof AWSTrainingDatasetOutputsSchema.Type;

export const AWSTrainingDatasetOutputsSchema = Schema.Struct({
  Status: Schema.optionalKey(TrainingDatasetStatus),
  TrainingDatasetArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
});

export type AWSTrainingDatasetRequest =
  typeof AWSTrainingDatasetRequestSchema.Type;

export const AWSTrainingDatasetRequestSchema = ResourceInputProperties;

/**
 * The AWSTrainingDatasetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrainingDatasetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanroomsml"),
  resource: Schema.tag("trainingdataset"),
});

/**
 * The AWSTrainingDatasetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrainingDatasetResource<
  Props = AWSTrainingDatasetProps,
> extends ResourceDeclaration<
  typeof AWSTrainingDatasetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTrainingDatasetOutputsSchema.fields.Status),
    );
  }
  /**
   * The TrainingDatasetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrainingDatasetArn() {
    return this.readOutput(
      "TrainingDatasetArn",
      Schema.requiredKey(
        AWSTrainingDatasetOutputsSchema.fields.TrainingDatasetArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrainingDatasetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTrainingDatasetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTrainingDatasetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrainingDatasetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrainingDatasetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrainingDatasetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrainingDatasetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrainingDatasetResource(fields);
}

/**
 * The AWSTrainingDataset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrainingDataset = Effect.fn("AWSTrainingDataset")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTrainingDatasetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTrainingDatasetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTrainingDatasetResourceTypeSchema,
      {
        propsSchema: AWSTrainingDatasetPropsSchema,
        requestSchema: AWSTrainingDatasetRequestSchema,
        outputsSchema: AWSTrainingDatasetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTrainingDatasetResource =
      createAWSTrainingDatasetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
