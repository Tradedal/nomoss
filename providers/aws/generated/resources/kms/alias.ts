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
  new globalThis.RegExp("^(alias\\/)[a-zA-Z0-9:/_-]+$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  TargetKeyId: Schema.String.annotate({
    description:
      "Associates the alias with the specified [](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#customer-cmk). The KMS key must be in the same AWS-account and Region.\n A valid key ID is required. If you supply a null or empty string value, this operation returns an error.\n For help finding the key ID and ARN, see [Finding the key ID and ARN](https://docs.aws.amazon.com/kms/latest/developerguide/viewing-keys.html#find-cmk-id-arn) in the *Developer Guide*.\n Specify the key ID or the key ARN of the KMS key.\n For example:\n  +  Key ID: ``1234abcd-12ab-34cd-56ef-1234567890ab``\n  +  Key ARN: ``arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab``\n\n To get the key ID and key ARN for a KMS key, use [ListKeys](https://docs.aws.amazon.com/kms/latest/APIReference/API_ListKeys.html) or [DescribeKey](https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  AliasName: Schema.String.annotate({
    description:
      "Specifies the alias name. This value must begin with ``alias/`` followed by a name, such as ``alias/ExampleAlias``.\n  If you change the value of the ``AliasName`` property, the existing alias is deleted and a new alias is created for the specified KMS key. This change can disrupt applications that use the alias. It can also allow or deny access to a KMS key affected by attribute-based access control (ABAC).\n  The alias must be string of 1-256 characters. It can contain only alphanumeric characters, forward slashes (/), underscores (_), and dashes (-). The alias name cannot begin with ``alias/aws/``. The ``alias/aws/`` prefix is reserved for [](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk).",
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
      "Specifies the alias name. This value must begin with ``alias/`` followed by a name, such as ``alias/ExampleAlias``.\n  If you change the value of the ``AliasName`` property, the existing alias is deleted and a new alias is created for the specified KMS key. This change can disrupt applications that use the alias. It can also allow or deny access to a KMS key affected by attribute-based access control (ABAC).\n  The alias must be string of 1-256 characters. It can contain only alphanumeric characters, forward slashes (/), underscores (_), and dashes (-). The alias name cannot begin with ``alias/aws/``. The ``alias/aws/`` prefix is reserved for [](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk).",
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

/**
 * The AWSAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kms"),
  resource: Schema.tag("alias"),
});

/**
 * The AWSAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAliasResource<
  Props = AWSAliasProps,
> extends ResourceDeclaration<typeof AWSAliasResourceTypeSchema.Type, Props> {
  /**
   * The AliasName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AliasName() {
    return this.readOutput("AliasName", AWSAliasOutputsSchema.fields.AliasName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAliasOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAliasDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAliasResource(fields);
}

/**
 * The AWSAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAlias = Effect.fn("AWSAlias")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAliasPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAliasResourceTypeSchema, {
    propsSchema: AWSAliasPropsSchema,
    requestSchema: AWSAliasRequestSchema,
    outputsSchema: AWSAliasOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAliasResource = createAWSAliasDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
