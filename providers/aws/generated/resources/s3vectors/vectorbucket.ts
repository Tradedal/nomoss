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

const VectorBucketName = Schema.String.annotate({
  description: "The name of the vector bucket.",
}).check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "VectorBucketName",
  }),
);

const EncryptionConfiguration = Schema.Struct({
  SseType: Schema.optionalKey(
    Schema.Literals(["AES256", "aws:kms"]).annotate({
      description:
        "The server-side encryption type to use for the encryption configuration of the vector bucket. By default, if you don't specify, all new vectors in Amazon S3 vector buckets use server-side encryption with Amazon S3 managed keys (SSE-S3), specifically AES256.",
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
  description: "The encryption configuration for the vector bucket.",
  identifier: "EncryptionConfiguration",
});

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
  VectorBucketName: Schema.optionalKey(VectorBucketName),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "User tags (key-value pairs) to associate with the vector bucket.",
      })
      .check(Schema.isUnique()),
  ),
});

const VectorBucketArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the vector bucket.",
  examples: ["arn:aws:s3vectors:us-east-1:123456789012:bucket/myvectorbucket"],
  identifier: "VectorBucketArn",
});

const CreationTime = Schema.String.annotate({
  description: "Date and time when the vector bucket was created.",
  format: "date-time",
  identifier: "CreationTime",
});

export type AWSVectorBucketProps = typeof AWSVectorBucketPropsSchema.Type;

export const AWSVectorBucketResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3vectors",
    resource: "vectorbucket",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["VectorBucketName"], ["EncryptionConfiguration"]],
    },
    primaryIdentifier: ["/properties/VectorBucketArn"],
  });

export const AWSVectorBucketPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVectorBucketResourceSchema,
);

export type AWSVectorBucketOutputs = typeof AWSVectorBucketOutputsSchema.Type;

export const AWSVectorBucketOutputsSchema = Schema.Struct({
  VectorBucketArn: Schema.optionalKey(VectorBucketArn),
  CreationTime: Schema.optionalKey(CreationTime),
});

export type AWSVectorBucketRequest = typeof AWSVectorBucketRequestSchema.Type;

export const AWSVectorBucketRequestSchema = ResourceInputProperties;

/**
 * The AWSVectorBucketResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVectorBucketResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3vectors"),
  resource: Schema.tag("vectorbucket"),
});

/**
 * The AWSVectorBucketResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVectorBucketResource<
  Props = AWSVectorBucketProps,
> extends ResourceDeclaration<
  typeof AWSVectorBucketResourceTypeSchema.Type,
  Props
> {
  /**
   * The VectorBucketArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VectorBucketArn() {
    return this.readOutput(
      "VectorBucketArn",
      Schema.requiredKey(AWSVectorBucketOutputsSchema.fields.VectorBucketArn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSVectorBucketOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVectorBucketOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVectorBucketOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVectorBucketDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVectorBucketDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVectorBucketResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVectorBucketResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVectorBucketResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVectorBucketResource(fields);
}

/**
 * The AWSVectorBucket function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVectorBucket = Effect.fn("AWSVectorBucket")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVectorBucketProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVectorBucketPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVectorBucketResourceTypeSchema,
    {
      propsSchema: AWSVectorBucketPropsSchema,
      requestSchema: AWSVectorBucketRequestSchema,
      outputsSchema: AWSVectorBucketOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVectorBucketResource = createAWSVectorBucketDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
