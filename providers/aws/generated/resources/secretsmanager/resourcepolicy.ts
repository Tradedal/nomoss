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

export type AWSResourcePolicyProps = typeof AWSResourcePolicyPropsSchema.Type;

export const AWSResourcePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "secretsmanager",
    resource: "resourcepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SecretId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResourcePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SecretId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("secretsmanager"),
            resource: Schema.Literal("secret"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ARN or name of the secret to attach the resource-based policy.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ]),
    ResourcePolicy: Schema.Union([
      Schema.String,
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ]).annotate({
      description: "A JSON-formatted string for an AWS resource-based policy.",
    }),
    BlockPublicPolicy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether to block resource-based policies that allow broad access to the secret.",
      }),
    ),
  }),
  AWSResourcePolicyResourceSchema,
);

export type AWSResourcePolicyOutputs =
  typeof AWSResourcePolicyOutputsSchema.Type;

export const AWSResourcePolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The Arn of the secret." }),
  ),
});

export type AWSResourcePolicyRequest =
  typeof AWSResourcePolicyRequestSchema.Type;

export const AWSResourcePolicyRequestSchema = Schema.Struct({
  SecretId: Schema.String.annotate({
    description:
      "The ARN or name of the secret to attach the resource-based policy.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ResourcePolicy: Schema.Union([
    Schema.String,
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ]).annotate({
    description: "A JSON-formatted string for an AWS resource-based policy.",
  }),
  BlockPublicPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to block resource-based policies that allow broad access to the secret.",
    }),
  ),
});

export const AWSResourcePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("secretsmanager"),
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
  readonly service: "secretsmanager";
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
        service: "secretsmanager",
        resource: "resourcepolicy",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSResourcePolicyOutputs>["Id"] {
    const value: Required<AWSResourcePolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.Id),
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
