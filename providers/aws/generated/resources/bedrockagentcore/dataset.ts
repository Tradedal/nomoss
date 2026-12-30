// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^s3:\\/\\/[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]\\/.{1,1024}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]+)*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:dataset\\/[a-zA-Z0-9_-]{1,110}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,110}$", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "AGENTCORE_EVALUATION_PREDEFINED_V1",
  "AGENTCORE_EVALUATION_SIMULATED_V1",
]).annotate({
  description:
    "Versioned schema type governing the structure of examples. Immutable after creation.",
});

const InlineExamplesSource = Schema.Struct({
  Examples: Schema.Array(Schema.Record(Schema.String, ResourceInputJsonSchema))
    .annotate({
      description:
        "Examples to add. Each example is a free-form JSON document validated against the declared schemaType.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
}).annotate({
  description: "Inline examples provided directly in the request body.",
  identifier: "InlineExamplesSource",
});

const S3Source = Schema.Struct({
  S3Uri: Schema.String.annotate({
    description:
      "S3 URI of the JSONL file (e.g. s3://my-bucket/path/to/examples.jsonl).",
  }).check(resourcePattern_1),
}).annotate({
  description: "S3 location of a JSONL file containing dataset examples.",
  identifier: "S3Source",
});

const DataSourceType = Schema.Struct({
  InlineExamples: Schema.optionalKey(InlineExamplesSource),
  S3Source: Schema.optionalKey(S3Source),
}).annotate({
  description:
    "Source of initial examples. Provide either inline examples or an S3 URI pointing to a JSONL file.",
  identifier: "DataSourceType",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "A list of tags to assign to the dataset." })
  .check(Schema.isMaxLength(50));

const InlineExamplesSource_1 = Schema.Struct({
  Examples: Schema.Array(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  )
    .annotate({
      description:
        "Examples to add. Each example is a free-form JSON document validated against the declared schemaType.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
}).annotate({
  description: "Inline examples provided directly in the request body.",
  identifier: "InlineExamplesSource_1",
});

const DataSourceType_1 = Schema.Struct({
  InlineExamples: Schema.optionalKey(InlineExamplesSource_1),
  S3Source: Schema.optionalKey(S3Source),
}).annotate({
  description:
    "Source of initial examples. Provide either inline examples or an S3 URI pointing to a JSONL file.",
  identifier: "DataSourceType_1",
});

export type AWSDatasetProps = typeof AWSDatasetPropsSchema.Type;

export const AWSDatasetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrockagentcore",
  resource: "dataset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DatasetName"], ["SchemaType"], ["KmsKeyArn"], ["Source"]],
  },
  primaryIdentifier: ["/properties/DatasetArn"],
});

export const AWSDatasetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DatasetName: Schema.String.annotate({
      description:
        "Human-readable name for the dataset. Unique within the account (case-insensitive). Immutable after creation.",
    }).check(resourcePattern_2),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the dataset.",
      }).check(Schema.isMaxCodePoints(200)),
    ),
    SchemaType: ResourceInputAlternatives,
    Source: Schema.optionalKey(DataSourceType),
    KmsKeyArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional AWS KMS key ARN for SSE-KMS on service S3 writes.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDatasetResourceSchema,
);

export type AWSDatasetOutputs = typeof AWSDatasetOutputsSchema.Type;

export const AWSDatasetOutputsSchema = Schema.Struct({
  DatasetArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the dataset.",
    }).check(resourcePattern_4),
  ),
  DatasetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the dataset.",
    }).check(resourcePattern_5),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "UPDATING",
      "DELETING",
      "ACTIVE",
      "CREATE_FAILED",
      "UPDATE_FAILED",
      "DELETE_FAILED",
    ]).annotate({ description: "The current status of the dataset." }),
  ),
  ExampleCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of examples in the dataset DRAFT.",
    }).check(Schema.isInt()),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the dataset was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the dataset was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSDatasetRequest = typeof AWSDatasetRequestSchema.Type;

export const AWSDatasetRequestSchema = Schema.Struct({
  DatasetName: Schema.String.annotate({
    description:
      "Human-readable name for the dataset. Unique within the account (case-insensitive). Immutable after creation.",
  }).check(resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the dataset.",
    }).check(Schema.isMaxCodePoints(200)),
  ),
  SchemaType: ResourceInputAlternatives,
  Source: Schema.optionalKey(DataSourceType_1),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional AWS KMS key ARN for SSE-KMS on service S3 writes.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDatasetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatasetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("dataset"),
});

/**
 * The AWSDatasetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatasetResource<
  Props = AWSDatasetProps,
> extends ResourceDeclaration<typeof AWSDatasetResourceTypeSchema.Type, Props> {
  /**
   * The DatasetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatasetArn() {
    return this.readOutput(
      "DatasetArn",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.DatasetArn),
    );
  }
  /**
   * The DatasetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatasetId() {
    return this.readOutput(
      "DatasetId",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.DatasetId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.Status),
    );
  }
  /**
   * The ExampleCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExampleCount() {
    return this.readOutput(
      "ExampleCount",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.ExampleCount),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatasetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDatasetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatasetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatasetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatasetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatasetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatasetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatasetResource(fields);
}

/**
 * The AWSDataset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataset = Effect.fn("AWSDataset")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatasetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatasetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatasetResourceTypeSchema,
    {
      propsSchema: AWSDatasetPropsSchema,
      requestSchema: AWSDatasetRequestSchema,
      outputsSchema: AWSDatasetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatasetResource = createAWSDatasetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
