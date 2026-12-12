// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(alias\\/)[a-zA-Z0-9:/_-]+$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  TargetKeyId: Schema.String.annotate({
    description:
      "Associates the alias with the specified [](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#customer-cmk). The KMS key must be in the same AWS-account and Region.\n A valid key ID is required. If you supply a null or empty string value, this operation returns an error.\n For help finding the key ID and ARN, see [Finding the key ID and ARN](https://docs.aws.amazon.com/kms/latest/developerguide/viewing-keys.html#find-cmk-id-arn) in the *Developer Guide*.\n Specify the key ID or the key ARN of the KMS key.\n For example:\n  +  Key ID: ``1234abcd-12ab-34cd-56ef-1234567890ab``\n  +  Key ARN: ``arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab``\n  \n To get the key ID and key ARN for a KMS key, use [ListKeys](https://docs.aws.amazon.com/kms/latest/APIReference/API_ListKeys.html) or [DescribeKey](https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  AliasName: Schema.String.annotate({
    description:
      "Specifies the alias name. This value must begin with ``alias/`` followed by a name, such as ``alias/ExampleAlias``. \n  If you change the value of the ``AliasName`` property, the existing alias is deleted and a new alias is created for the specified KMS key. This change can disrupt applications that use the alias. It can also allow or deny access to a KMS key affected by attribute-based access control (ABAC).\n  The alias must be string of 1-256 characters. It can contain only alphanumeric characters, forward slashes (/), underscores (_), and dashes (-). The alias name cannot begin with ``alias/aws/``. The ``alias/aws/`` prefix is reserved for [](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk).",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSAliasProps = typeof AWSAliasPropsSchema.Type;

export const AWSAliasResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "kms",
  resource: "alias",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AliasName"]],
  },
  primaryIdentifier: ["/properties/AliasName"],
});

export const AWSAliasPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAliasResourceSchema,
);

export type AWSAliasOutputs = typeof AWSAliasOutputsSchema.Type;

export const AWSAliasOutputsSchema = Schema.Struct({
  AliasName: Schema.String.annotate({
    description:
      "Specifies the alias name. This value must begin with ``alias/`` followed by a name, such as ``alias/ExampleAlias``. \n  If you change the value of the ``AliasName`` property, the existing alias is deleted and a new alias is created for the specified KMS key. This change can disrupt applications that use the alias. It can also allow or deny access to a KMS key affected by attribute-based access control (ABAC).\n  The alias must be string of 1-256 characters. It can contain only alphanumeric characters, forward slashes (/), underscores (_), and dashes (-). The alias name cannot begin with ``alias/aws/``. The ``alias/aws/`` prefix is reserved for [](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk).",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSAliasRequest = typeof AWSAliasRequestSchema.Type;

export const AWSAliasRequestSchema = ResourceInputProperties;

/**
 * The AWSAliasRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSAliasRelationshipIssues = [
  {
    propertyPath: ["TargetKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["TargetKeyId"],
    sourceType: "AWS::KMS::ReplicaKey",
    sourceProperties: [["KeyId"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("kms"),
  resource: Schema.Literal("alias"),
});

/**
 * The AWSAliasResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSAliasResource<Props = AWSAliasProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "kms";
  readonly resource: "alias";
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
        resource: "alias",
      },
    });
  }
  /**
   * The AliasName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get AliasName(): Required<AWSAliasOutputs>["AliasName"] {
    const value: Required<AWSAliasOutputs>["AliasName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AliasName",
        AWSAliasOutputsSchema.fields.AliasName,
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
  output<Name extends keyof typeof AWSAliasOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSAliasOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSAliasDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSAliasDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAliasResource<Props> {
  const resource: AWSAliasResource<Props> = new AWSAliasResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSAlias = Effect.fn("AWSAlias")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSAliasPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSAliasResourceTypeSchema, {
    propsSchema: AWSAliasPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSAliasRequestSchema,
    outputsSchema: AWSAliasOutputsSchema,
    props,
  });
  const resource: AWSAliasResource = createAWSAliasDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
