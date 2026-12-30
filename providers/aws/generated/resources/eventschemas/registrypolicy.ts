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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSRegistryPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRegistryPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eventschemas"),
  resource: Schema.tag("registrypolicy"),
});

/**
 * The AWSRegistryPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRegistryPolicyResource<
  Props = AWSRegistryPolicyProps,
> extends ResourceDeclaration<
  typeof AWSRegistryPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRegistryPolicyOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRegistryPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRegistryPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRegistryPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRegistryPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRegistryPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegistryPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRegistryPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRegistryPolicyResource(fields);
}

/**
 * The AWSRegistryPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRegistryPolicy = Effect.fn("AWSRegistryPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRegistryPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRegistryPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRegistryPolicyResourceTypeSchema,
      {
        propsSchema: AWSRegistryPolicyPropsSchema,
        requestSchema: AWSRegistryPolicyRequestSchema,
        outputsSchema: AWSRegistryPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRegistryPolicyResource =
      createAWSRegistryPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
