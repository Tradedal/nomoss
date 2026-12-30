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

export type AWSApiMappingProps = typeof AWSApiMappingPropsSchema.Type;

export const AWSApiMappingResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "apimapping",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"]],
  },
  primaryIdentifier: ["/properties/ApiMappingId", "/properties/DomainName"],
});

export const AWSApiMappingPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DomainName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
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
      Schema.String.annotate({ description: "The domain name." }),
    ]),
    Stage: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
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
      Schema.String.annotate({ description: "The API stage." }),
    ]),
    ApiMappingKey: Schema.optionalKey(
      Schema.String.annotate({ description: "The API mapping key." }),
    ),
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
            resource: Schema.Literal("api"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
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
      Schema.String.annotate({ description: "The API identifier." }),
    ]),
  }),
  AWSApiMappingResourceSchema,
);

export type AWSApiMappingOutputs = typeof AWSApiMappingOutputsSchema.Type;

export const AWSApiMappingOutputsSchema = Schema.Struct({
  ApiMappingId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DomainName: Schema.String.annotate({ description: "The domain name." }),
});

export type AWSApiMappingRequest = typeof AWSApiMappingRequestSchema.Type;

export const AWSApiMappingRequestSchema = Schema.Struct({
  DomainName: Schema.String.annotate({ description: "The domain name." }),
  Stage: Schema.String.annotate({ description: "The API stage." }),
  ApiMappingKey: Schema.optionalKey(
    Schema.String.annotate({ description: "The API mapping key." }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});

/**
 * The AWSApiMappingResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApiMappingResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("apimapping"),
});

/**
 * The AWSApiMappingResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApiMappingResource<
  Props = AWSApiMappingProps,
> extends ResourceDeclaration<
  typeof AWSApiMappingResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApiMappingId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiMappingId() {
    return this.readOutput(
      "ApiMappingId",
      Schema.requiredKey(AWSApiMappingOutputsSchema.fields.ApiMappingId),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSApiMappingOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApiMappingOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApiMappingOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApiMappingDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApiMappingDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApiMappingResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiMappingResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApiMappingResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApiMappingResource(fields);
}

/**
 * The AWSApiMapping function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApiMapping = Effect.fn("AWSApiMapping")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApiMappingProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApiMappingPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApiMappingResourceTypeSchema,
    {
      propsSchema: AWSApiMappingPropsSchema,
      requestSchema: AWSApiMappingRequestSchema,
      outputsSchema: AWSApiMappingOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApiMappingResource = createAWSApiMappingDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
