// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSResourceProps = typeof AWSResourcePropsSchema.Type;

export const AWSResourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "resource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PathPart"], ["ParentId"], ["RestApiId"]],
  },
  primaryIdentifier: ["/properties/RestApiId", "/properties/ResourceId"],
});

export const AWSResourcePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ParentId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("resource"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ResourceId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
    PathPart: Schema.String.annotate({ description: "" }),
    RestApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("restapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RestApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
  }),
  AWSResourceResourceSchema,
);

export type AWSResourceOutputs = typeof AWSResourceOutputsSchema.Type;

export const AWSResourceOutputsSchema = Schema.Struct({
  ResourceId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RestApiId: Schema.String.annotate({ description: "" }),
});

export type AWSResourceRequest = typeof AWSResourceRequestSchema.Type;

export const AWSResourceRequestSchema = Schema.Struct({
  ParentId: Schema.String.annotate({ description: "" }),
  PathPart: Schema.String.annotate({ description: "" }),
  RestApiId: Schema.String.annotate({ description: "" }),
});

/**
 * The AWSResourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("resource"),
});

/**
 * The AWSResourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceResource<
  Props = AWSResourceProps,
> extends ResourceDeclaration<
  typeof AWSResourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceId() {
    return this.readOutput(
      "ResourceId",
      Schema.requiredKey(AWSResourceOutputsSchema.fields.ResourceId),
    );
  }
  /**
   * The RestApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestApiId() {
    return this.readOutput(
      "RestApiId",
      AWSResourceOutputsSchema.fields.RestApiId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceResource(fields);
}

/**
 * The AWSResource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResource = Effect.fn("AWSResource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSResourcePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResourceResourceTypeSchema,
    {
      propsSchema: AWSResourcePropsSchema,
      requestSchema: AWSResourceRequestSchema,
      outputsSchema: AWSResourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResourceResource = createAWSResourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
