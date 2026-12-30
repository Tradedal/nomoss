// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

export type AWSReplicaKeyProps = typeof AWSReplicaKeyPropsSchema.Type;

export const AWSReplicaKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "kms",
  resource: "replicakey",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PrimaryKeyArn"]],
  },
  primaryIdentifier: ["/properties/KeyId"],
});

export const AWSReplicaKeyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A description of the AWS KMS key. Use a description that helps you to distinguish this AWS KMS key from others in the account, such as its intended use.",
      }).check(Schema.isMaxCodePoints(8192)),
    ),
    PendingWindowInDays: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Specifies the number of days in the waiting period before AWS KMS deletes an AWS KMS key that has been removed from a CloudFormation stack. Enter a value between 7 and 30 days. The default value is 30 days.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(7),
        Schema.isLessThanOrEqualTo(30),
      ),
    ),
    KeyPolicy: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "The key policy that authorizes use of the AWS KMS key. The key policy must observe the following rules.",
    }),
    PrimaryKeyArn: Schema.String.annotate({
      description:
        "Identifies the primary AWS KMS key to create a replica of. Specify the Amazon Resource Name (ARN) of the AWS KMS key. You cannot specify an alias or key ID. For help finding the ARN, see Finding the Key ID and ARN in the AWS Key Management Service Developer Guide.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether the AWS KMS key is enabled. Disabled AWS KMS keys cannot be used in cryptographic operations.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSReplicaKeyResourceSchema,
);

export type AWSReplicaKeyOutputs = typeof AWSReplicaKeyOutputsSchema.Type;

export const AWSReplicaKeyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  KeyId: Schema.optionalKey(Schema.String),
});

export type AWSReplicaKeyRequest = typeof AWSReplicaKeyRequestSchema.Type;

export const AWSReplicaKeyRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description of the AWS KMS key. Use a description that helps you to distinguish this AWS KMS key from others in the account, such as its intended use.",
    }).check(Schema.isMaxCodePoints(8192)),
  ),
  PendingWindowInDays: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the number of days in the waiting period before AWS KMS deletes an AWS KMS key that has been removed from a CloudFormation stack. Enter a value between 7 and 30 days. The default value is 30 days.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(7),
      Schema.isLessThanOrEqualTo(30),
    ),
  ),
  KeyPolicy: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "The key policy that authorizes use of the AWS KMS key. The key policy must observe the following rules.",
  }),
  PrimaryKeyArn: Schema.String.annotate({
    description:
      "Identifies the primary AWS KMS key to create a replica of. Specify the Amazon Resource Name (ARN) of the AWS KMS key. You cannot specify an alias or key ID. For help finding the ARN, see Finding the Key ID and ARN in the AWS Key Management Service Developer Guide.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the AWS KMS key is enabled. Disabled AWS KMS keys cannot be used in cryptographic operations.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSReplicaKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReplicaKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kms"),
  resource: Schema.tag("replicakey"),
});

/**
 * The AWSReplicaKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReplicaKeyResource<
  Props = AWSReplicaKeyProps,
> extends ResourceDeclaration<
  typeof AWSReplicaKeyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSReplicaKeyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The KeyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyId() {
    return this.readOutput(
      "KeyId",
      Schema.requiredKey(AWSReplicaKeyOutputsSchema.fields.KeyId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReplicaKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReplicaKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReplicaKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReplicaKeyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReplicaKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicaKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReplicaKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReplicaKeyResource(fields);
}

/**
 * The AWSReplicaKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReplicaKey = Effect.fn("AWSReplicaKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSReplicaKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSReplicaKeyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSReplicaKeyResourceTypeSchema,
    {
      propsSchema: AWSReplicaKeyPropsSchema,
      requestSchema: AWSReplicaKeyRequestSchema,
      outputsSchema: AWSReplicaKeyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSReplicaKeyResource = createAWSReplicaKeyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
