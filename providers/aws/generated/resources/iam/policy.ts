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

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "The name of the group to associate the policy with.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-.",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "The name of the role to associate the policy with.\n This parameter allows (per its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-\n  If an external policy (such as ``AWS::IAM::Policy`` or ``AWS::IAM::ManagedPolicy``) has a ``Ref`` to a role and if a resource (such as ``AWS::ECS::Service``) also has a ``Ref`` to the same role, add a ``DependsOn`` attribute to the resource to make the resource depend on the external policy. This dependency ensures that the role's policy is available throughout the resource's lifecycle. For example, when you delete a stack with an ``AWS::ECS::Service`` resource, the ``DependsOn`` attribute ensures that CFN deletes the ``AWS::ECS::Service`` resource before deleting its role's policy.",
});

const ResourceInputItems_2 = Schema.Array(Schema.String).annotate({
  description:
    "The name of the user to associate the policy with.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
});

export type AWSPolicyProps = typeof AWSPolicyPropsSchema.Type;

export const AWSPolicyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iam",
  resource: "policy",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Groups: Schema.optionalKey(ResourceInputItems),
    PolicyName: Schema.String.annotate({
      description:
        "The name of the policy document.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    PolicyDocument: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(131072),
      ),
    ]).annotate({
      description:
        "The policy document.\n You must provide policies in JSON format in IAM. However, for CFN templates formatted in YAML, you can provide the policy in JSON or YAML format. CFN always converts a YAML policy to JSON format before submitting it to IAM.\n The [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the following:\n  +  Any printable ASCII character ranging from the space character (``\\u0020``) through the end of the ASCII character range\n  +  The printable characters in the Basic Latin and Latin-1 Supplement character set (through ``\\u00FF``)\n  +  The special characters tab (``\\u0009``), line feed (``\\u000A``), and carriage return (``\\u000D``)",
    }),
    Roles: Schema.optionalKey(ResourceInputItems_1),
    Users: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSPolicyResourceSchema,
);

export type AWSPolicyOutputs = typeof AWSPolicyOutputsSchema.Type;

export const AWSPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSPolicyRequest = typeof AWSPolicyRequestSchema.Type;

export const AWSPolicyRequestSchema = Schema.Struct({
  Groups: Schema.optionalKey(ResourceInputItems),
  PolicyName: Schema.String.annotate({
    description:
      "The name of the policy document.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  PolicyDocument: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(131072)),
  ]).annotate({
    description:
      "The policy document.\n You must provide policies in JSON format in IAM. However, for CFN templates formatted in YAML, you can provide the policy in JSON or YAML format. CFN always converts a YAML policy to JSON format before submitting it to IAM.\n The [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the following:\n  +  Any printable ASCII character ranging from the space character (``\\u0020``) through the end of the ASCII character range\n  +  The printable characters in the Basic Latin and Latin-1 Supplement character set (through ``\\u00FF``)\n  +  The special characters tab (``\\u0009``), line feed (``\\u000A``), and carriage return (``\\u000D``)",
  }),
  Roles: Schema.optionalKey(ResourceInputItems_1),
  Users: Schema.optionalKey(ResourceInputItems_2),
});

export const AWSPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("policy"),
});

/**
 * The AWSPolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSPolicyResource<Props = AWSPolicyProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "policy";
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
        service: "iam",
        resource: "policy",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSPolicyOutputs>["Id"] {
    const value: Required<AWSPolicyOutputs>["Id"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Id",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSPolicyOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSPolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSPolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyResource<Props> {
  const resource: AWSPolicyResource<Props> = new AWSPolicyResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSPolicy = Effect.fn("AWSPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSPolicyPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSPolicyResourceTypeSchema, {
    propsSchema: AWSPolicyPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSPolicyRequestSchema,
    outputsSchema: AWSPolicyOutputsSchema,
    props,
  });
  const resource: AWSPolicyResource = createAWSPolicyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
