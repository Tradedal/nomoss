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

export type AWSBasePathMappingProps = typeof AWSBasePathMappingPropsSchema.Type;

export const AWSBasePathMappingResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "basepathmapping",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"], ["BasePath"]],
    },
    primaryIdentifier: ["/properties/DomainName", "/properties/BasePath"],
  });

export const AWSBasePathMappingPropsSchema = annotateResourceSchema(
  Schema.Struct({
    BasePath: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    DomainName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("domainname"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DomainName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
    RestApiId: Schema.optionalKey(
      Schema.Union([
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
    ),
    Stage: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigateway"),
              resource: Schema.Literal("stage"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["StageName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "" }),
      ]),
    ),
  }),
  AWSBasePathMappingResourceSchema,
);

export type AWSBasePathMappingOutputs =
  typeof AWSBasePathMappingOutputsSchema.Type;

export const AWSBasePathMappingOutputsSchema = Schema.Struct({
  DomainName: Schema.String.annotate({ description: "" }),
  BasePath: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSBasePathMappingRequest =
  typeof AWSBasePathMappingRequestSchema.Type;

export const AWSBasePathMappingRequestSchema = Schema.Struct({
  BasePath: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DomainName: Schema.String.annotate({ description: "" }),
  RestApiId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Stage: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

/**
 * The AWSBasePathMappingResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBasePathMappingResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("basepathmapping"),
});

/**
 * The AWSBasePathMappingResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBasePathMappingResource<
  Props = AWSBasePathMappingProps,
> extends ResourceDeclaration<
  typeof AWSBasePathMappingResourceTypeSchema.Type,
  Props
> {
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSBasePathMappingOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The BasePath getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BasePath() {
    return this.readOutput(
      "BasePath",
      Schema.requiredKey(AWSBasePathMappingOutputsSchema.fields.BasePath),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBasePathMappingOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBasePathMappingOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBasePathMappingDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBasePathMappingDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBasePathMappingResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBasePathMappingResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBasePathMappingResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBasePathMappingResource(fields);
}

/**
 * The AWSBasePathMapping function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBasePathMapping = Effect.fn("AWSBasePathMapping")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSBasePathMappingProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSBasePathMappingPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSBasePathMappingResourceTypeSchema,
      {
        propsSchema: AWSBasePathMappingPropsSchema,
        requestSchema: AWSBasePathMappingRequestSchema,
        outputsSchema: AWSBasePathMappingOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSBasePathMappingResource =
      createAWSBasePathMappingDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
