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

export type AWSResourcePolicyProps = typeof AWSResourcePolicyPropsSchema.Type;

export const AWSResourcePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssm",
    resource: "resourcepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceArn"]],
    },
    primaryIdentifier: ["/properties/PolicyId", "/properties/ResourceArn"],
  });

export const AWSResourcePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ResourceArn: Schema.String.annotate({
      description: "Arn of OpsItemGroup etc.",
    }),
    Policy: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({ description: "Actual policy statement." }),
  }),
  AWSResourcePolicyResourceSchema,
);

export type AWSResourcePolicyOutputs =
  typeof AWSResourcePolicyOutputsSchema.Type;

export const AWSResourcePolicyOutputsSchema = Schema.Struct({
  PolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "An unique identifier within the policies of a resource. ",
    }),
  ),
  PolicyHash: Schema.optionalKey(
    Schema.String.annotate({
      description: "A snapshot identifier for the policy over time.",
    }),
  ),
  ResourceArn: Schema.String.annotate({
    description: "Arn of OpsItemGroup etc.",
  }),
});

export type AWSResourcePolicyRequest =
  typeof AWSResourcePolicyRequestSchema.Type;

export const AWSResourcePolicyRequestSchema = Schema.Struct({
  ResourceArn: Schema.String.annotate({
    description: "Arn of OpsItemGroup etc.",
  }),
  Policy: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({ description: "Actual policy statement." }),
});

export const AWSResourcePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("resourcepolicy"),
});

/**
 * The AWSResourcePolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSResourcePolicyResource<
  Props = AWSResourcePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "resourcepolicy";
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
        service: "ssm",
        resource: "resourcepolicy",
      },
    });
  }
  /**
   * The PolicyId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PolicyId(): Required<AWSResourcePolicyOutputs>["PolicyId"] {
    const value: Required<AWSResourcePolicyOutputs>["PolicyId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PolicyId",
        Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.PolicyId),
      );
    return value;
  }
  /**
   * The PolicyHash getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PolicyHash(): Required<AWSResourcePolicyOutputs>["PolicyHash"] {
    const value: Required<AWSResourcePolicyOutputs>["PolicyHash"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PolicyHash",
        Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.PolicyHash),
      );
    return value;
  }
  /**
   * The ResourceArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ResourceArn(): Required<AWSResourcePolicyOutputs>["ResourceArn"] {
    const value: Required<AWSResourcePolicyOutputs>["ResourceArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ResourceArn",
        AWSResourcePolicyOutputsSchema.fields.ResourceArn,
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
  output<Name extends keyof typeof AWSResourcePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSResourcePolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSResourcePolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSResourcePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourcePolicyResource<Props> {
  const resource: AWSResourcePolicyResource<Props> =
    new AWSResourcePolicyResource<Props>(key, props, binding);
  return resource;
}

export const AWSResourcePolicy = Effect.fn("AWSResourcePolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSResourcePolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSResourcePolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSResourcePolicyResourceTypeSchema, {
      propsSchema: AWSResourcePolicyPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSResourcePolicyRequestSchema,
      outputsSchema: AWSResourcePolicyOutputsSchema,
      props,
    });
    const resource: AWSResourcePolicyResource =
      createAWSResourcePolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
