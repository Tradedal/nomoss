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

export type AWSRegistryPolicyProps = typeof AWSRegistryPolicyPropsSchema.Type;

export const AWSRegistryPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "eventschemas",
    resource: "registrypolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSRegistryPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Policy: Schema.Record(Schema.String, ResourceInputJsonSchema),
    RegistryName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("eventschemas"),
            resource: Schema.Literal("registry"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RegistryName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    RevisionId: Schema.optionalKey(Schema.String),
  }),
  AWSRegistryPolicyResourceSchema,
);

export type AWSRegistryPolicyOutputs =
  typeof AWSRegistryPolicyOutputsSchema.Type;

export const AWSRegistryPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSRegistryPolicyRequest =
  typeof AWSRegistryPolicyRequestSchema.Type;

export const AWSRegistryPolicyRequestSchema = Schema.Struct({
  Policy: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  RegistryName: Schema.String,
  RevisionId: Schema.optionalKey(Schema.String),
});

export const AWSRegistryPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("eventschemas"),
  resource: Schema.Literal("registrypolicy"),
});

/**
 * The AWSRegistryPolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRegistryPolicyResource<
  Props = AWSRegistryPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "eventschemas";
  readonly resource: "registrypolicy";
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
        service: "eventschemas",
        resource: "registrypolicy",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSRegistryPolicyOutputs>["Id"] {
    const value: Required<AWSRegistryPolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSRegistryPolicyOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSRegistryPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRegistryPolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRegistryPolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRegistryPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegistryPolicyResource<Props> {
  const resource: AWSRegistryPolicyResource<Props> =
    new AWSRegistryPolicyResource<Props>(key, props, binding);
  return resource;
}

export const AWSRegistryPolicy = Effect.fn("AWSRegistryPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSRegistryPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSRegistryPolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSRegistryPolicyResourceTypeSchema, {
      propsSchema: AWSRegistryPolicyPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSRegistryPolicyRequestSchema,
      outputsSchema: AWSRegistryPolicyOutputsSchema,
      props,
    });
    const resource: AWSRegistryPolicyResource =
      createAWSRegistryPolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
