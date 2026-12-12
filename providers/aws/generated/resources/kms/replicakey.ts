// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSReplicaKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("kms"),
  resource: Schema.Literal("replicakey"),
});

/**
 * The AWSReplicaKeyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSReplicaKeyResource<
  Props = AWSReplicaKeyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "kms";
  readonly resource: "replicakey";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "kms",
        resource: "replicakey",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSReplicaKeyOutputs>["Arn"] {
    const value: Required<AWSReplicaKeyOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSReplicaKeyOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The KeyId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get KeyId(): Required<AWSReplicaKeyOutputs>["KeyId"] {
    const value: Required<AWSReplicaKeyOutputs>["KeyId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "KeyId",
        Schema.requiredKey(AWSReplicaKeyOutputsSchema.fields.KeyId),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSReplicaKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSReplicaKeyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSReplicaKeyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSReplicaKeyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicaKeyResource<Props> {
  const resource: AWSReplicaKeyResource<Props> =
    new AWSReplicaKeyResource<Props>(key, props, binding);
  return resource;
}

export const AWSReplicaKey = Effect.fn("AWSReplicaKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSReplicaKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSReplicaKeyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSReplicaKeyResourceTypeSchema, {
    propsSchema: AWSReplicaKeyPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSReplicaKeyRequestSchema,
    outputsSchema: AWSReplicaKeyOutputsSchema,
    props,
  });
  const resource: AWSReplicaKeyResource = createAWSReplicaKeyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
