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
    "^(arn:aws[-a-z0-9]*:kms:[-a-z0-9]*:[0-9]{12}:key\\/.+)$",
    "u",
  ),
);

const DataType = Schema.Literal("float32").annotate({
  description:
    "The data type of the vectors to be inserted into the vector index.",
  identifier: "DataType",
});

const Dimension = Schema.Number.annotate({
  description:
    "The dimensions of the vectors to be inserted into the vector index.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(4096).annotate({
    expected: "a value less than or equal to 4096",
    identifier: "Dimension",
  }),
);

const DistanceMetric = Schema.Literals(["cosine", "euclidean"]).annotate({
  description: "The distance metric to be used for similarity search.",
  identifier: "DistanceMetric",
});

const EncryptionConfiguration = Schema.Struct({
  SseType: Schema.optionalKey(
    Schema.Literals(["AES256", "aws:kms"]).annotate({
      description:
        "Defines the server-side encryption type for index encryption configuration. Defaults to the parent vector bucket's encryption settings when unspecified.",
    }),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "AWS Key Management Service (KMS) customer managed key ID to use for the encryption configuration. This parameter is allowed if and only if sseType is set to aws:kms",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "The encryption configuration for the index.",
  identifier: "EncryptionConfiguration",
});

const IndexName = Schema.String.annotate({
  description: "The name of the vector index to create.",
}).check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "IndexName",
  }),
);

const MetadataConfiguration = Schema.Struct({
  NonFilterableMetadataKeys: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
    )
      .annotate({
        description:
          "Non-filterable metadata keys allow you to enrich vectors with additional context during storage and retrieval. Unlike default metadata keys, these keys cannot be used as query filters. Non-filterable metadata keys can be retrieved but cannot be searched, queried, or filtered. You can access non-filterable metadata keys of your vectors after finding the vectors.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
  ),
}).annotate({
  description: "The metadata configuration for the vector index.",
  identifier: "MetadataConfiguration",
});

const VectorBucketArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the vector bucket.",
  examples: ["arn:aws:s3vectors:us-east-1:123456789012:bucket/myvectorbucket"],
  identifier: "VectorBucketArn",
});

const VectorBucketName = Schema.String.annotate({
  description: "The name of the vector bucket that contains the vector index.",
}).check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "VectorBucketName",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DataType: DataType,
  Dimension: Dimension,
  DistanceMetric: DistanceMetric,
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  IndexName: Schema.optionalKey(IndexName),
  MetadataConfiguration: Schema.optionalKey(MetadataConfiguration),
  VectorBucketArn: Schema.optionalKey(VectorBucketArn),
  VectorBucketName: Schema.optionalKey(VectorBucketName),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "User tags (key-value pairs) to associate with the index.",
      })
      .check(Schema.isUnique()),
  ),
});

const CreationTime = Schema.String.annotate({
  description: "Date and time when the vector index was created.",
  format: "date-time",
  identifier: "CreationTime",
});

const IndexArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the index",
  examples: [
    "arn:aws:s3vectors:us-east-1:123456789012:bucket/myvectorbucket/index/myindex",
  ],
  identifier: "IndexArn",
});

export type AWSIndexProps = typeof AWSIndexPropsSchema.Type;

export const AWSIndexResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "s3vectors",
  resource: "index",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DataType"],
      ["Dimension"],
      ["DistanceMetric"],
      ["EncryptionConfiguration"],
      ["IndexName"],
      ["MetadataConfiguration"],
      ["VectorBucketArn"],
      ["VectorBucketName"],
    ],
  },
  primaryIdentifier: ["/properties/IndexArn"],
});

export const AWSIndexPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIndexResourceSchema,
);

export type AWSIndexOutputs = typeof AWSIndexOutputsSchema.Type;

export const AWSIndexOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(CreationTime),
  IndexArn: Schema.optionalKey(IndexArn),
});

export type AWSIndexRequest = typeof AWSIndexRequestSchema.Type;

export const AWSIndexRequestSchema = ResourceInputProperties;

/**
 * The AWSIndexResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIndexResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3vectors"),
  resource: Schema.tag("index"),
});

/**
 * The AWSIndexResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIndexResource<
  Props = AWSIndexProps,
> extends ResourceDeclaration<typeof AWSIndexResourceTypeSchema.Type, Props> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The IndexArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexArn() {
    return this.readOutput(
      "IndexArn",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.IndexArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIndexOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSIndexOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIndexDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIndexDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSIndexResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIndexResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIndexResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIndexResource(fields);
}

/**
 * The AWSIndex function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIndex = Effect.fn("AWSIndex")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIndexProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIndexPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSIndexResourceTypeSchema, {
    propsSchema: AWSIndexPropsSchema,
    requestSchema: AWSIndexRequestSchema,
    outputsSchema: AWSIndexOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSIndexResource = createAWSIndexDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
