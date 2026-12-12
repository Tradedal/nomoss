// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSGroupPolicyProps = typeof AWSGroupPolicyPropsSchema.Type;

export const AWSGroupPolicyResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "iam",
    resource: "grouppolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PolicyName"], ["GroupName"]],
    },
    primaryIdentifier: ["/properties/PolicyName", "/properties/GroupName"],
  },
);

export const AWSGroupPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyDocument: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({
      description:
        "The policy document.\n You must provide policies in JSON format in IAM. However, for CFN templates formatted in YAML, you can provide the policy in JSON or YAML format. CFN always converts a YAML policy to JSON format before submitting it to IAM.\n The [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the following:\n  +  Any printable ASCII character ranging from the space character (``\\u0020``) through the end of the ASCII character range\n  +  The printable characters in the Basic Latin and Latin-1 Supplement character set (through ``\\u00FF``)\n  +  The special characters tab (``\\u0009``), line feed (``\\u000A``), and carriage return (``\\u000D``)",
    }),
    PolicyName: Schema.String.annotate({
      description:
        "The name of the policy document.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
    }),
    GroupName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("group"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["GroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the group to associate the policy with.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-.",
      }),
    ]),
  }),
  AWSGroupPolicyResourceSchema,
);

export type AWSGroupPolicyOutputs = typeof AWSGroupPolicyOutputsSchema.Type;

export const AWSGroupPolicyOutputsSchema = Schema.Struct({
  PolicyName: Schema.String.annotate({
    description:
      "The name of the policy document.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
  }),
  GroupName: Schema.String.annotate({
    description:
      "The name of the group to associate the policy with.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-.",
  }),
});

export type AWSGroupPolicyRequest = typeof AWSGroupPolicyRequestSchema.Type;

export const AWSGroupPolicyRequestSchema = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "The policy document.\n You must provide policies in JSON format in IAM. However, for CFN templates formatted in YAML, you can provide the policy in JSON or YAML format. CFN always converts a YAML policy to JSON format before submitting it to IAM.\n The [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the following:\n  +  Any printable ASCII character ranging from the space character (``\\u0020``) through the end of the ASCII character range\n  +  The printable characters in the Basic Latin and Latin-1 Supplement character set (through ``\\u00FF``)\n  +  The special characters tab (``\\u0009``), line feed (``\\u000A``), and carriage return (``\\u000D``)",
  }),
  PolicyName: Schema.String.annotate({
    description:
      "The name of the policy document.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
  }),
  GroupName: Schema.String.annotate({
    description:
      "The name of the group to associate the policy with.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-.",
  }),
});

export const AWSGroupPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("grouppolicy"),
});

/**
 * The AWSGroupPolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSGroupPolicyResource<
  Props = AWSGroupPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "grouppolicy";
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
        resource: "grouppolicy",
      },
    });
  }
  /**
   * The PolicyName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PolicyName(): Required<AWSGroupPolicyOutputs>["PolicyName"] {
    const value: Required<AWSGroupPolicyOutputs>["PolicyName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PolicyName",
        AWSGroupPolicyOutputsSchema.fields.PolicyName,
      );
    return value;
  }
  /**
   * The GroupName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get GroupName(): Required<AWSGroupPolicyOutputs>["GroupName"] {
    const value: Required<AWSGroupPolicyOutputs>["GroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "GroupName",
        AWSGroupPolicyOutputsSchema.fields.GroupName,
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
  output<Name extends keyof typeof AWSGroupPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSGroupPolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSGroupPolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSGroupPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGroupPolicyResource<Props> {
  const resource: AWSGroupPolicyResource<Props> =
    new AWSGroupPolicyResource<Props>(key, props, binding);
  return resource;
}

export const AWSGroupPolicy = Effect.fn("AWSGroupPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSGroupPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSGroupPolicyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSGroupPolicyResourceTypeSchema, {
    propsSchema: AWSGroupPolicyPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSGroupPolicyRequestSchema,
    outputsSchema: AWSGroupPolicyOutputsSchema,
    props,
  });
  const resource: AWSGroupPolicyResource = createAWSGroupPolicyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
