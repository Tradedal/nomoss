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

export type AWSUserPolicyProps = typeof AWSUserPolicyPropsSchema.Type;

export const AWSUserPolicyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iam",
  resource: "userpolicy",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PolicyName"], ["UserName"]],
  },
  primaryIdentifier: ["/properties/PolicyName", "/properties/UserName"],
});

export const AWSUserPolicyPropsSchema = annotateResourceSchema(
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
    UserName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("user"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["UserName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the user to associate the policy with.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
      }),
    ]),
  }),
  AWSUserPolicyResourceSchema,
);

export type AWSUserPolicyOutputs = typeof AWSUserPolicyOutputsSchema.Type;

export const AWSUserPolicyOutputsSchema = Schema.Struct({
  PolicyName: Schema.String.annotate({
    description:
      "The name of the policy document.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
  }),
  UserName: Schema.String.annotate({
    description:
      "The name of the user to associate the policy with.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
  }),
});

export type AWSUserPolicyRequest = typeof AWSUserPolicyRequestSchema.Type;

export const AWSUserPolicyRequestSchema = Schema.Struct({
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
  UserName: Schema.String.annotate({
    description:
      "The name of the user to associate the policy with.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
  }),
});

export const AWSUserPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("userpolicy"),
});

/**
 * The AWSUserPolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSUserPolicyResource<
  Props = AWSUserPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "userpolicy";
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
        resource: "userpolicy",
      },
    });
  }
  /**
   * The PolicyName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PolicyName(): Required<AWSUserPolicyOutputs>["PolicyName"] {
    const value: Required<AWSUserPolicyOutputs>["PolicyName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PolicyName",
        AWSUserPolicyOutputsSchema.fields.PolicyName,
      );
    return value;
  }
  /**
   * The UserName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get UserName(): Required<AWSUserPolicyOutputs>["UserName"] {
    const value: Required<AWSUserPolicyOutputs>["UserName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserName",
        AWSUserPolicyOutputsSchema.fields.UserName,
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
  output<Name extends keyof typeof AWSUserPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUserPolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSUserPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPolicyResource<Props> {
  const resource: AWSUserPolicyResource<Props> =
    new AWSUserPolicyResource<Props>(key, props, binding);
  return resource;
}

export const AWSUserPolicy = Effect.fn("AWSUserPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSUserPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSUserPolicyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSUserPolicyResourceTypeSchema, {
    propsSchema: AWSUserPolicyPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSUserPolicyRequestSchema,
    outputsSchema: AWSUserPolicyOutputsSchema,
    props,
  });
  const resource: AWSUserPolicyResource = createAWSUserPolicyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
