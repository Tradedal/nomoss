// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSApiMappingResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("apimapping"),
});

/**
 * The AWSApiMappingResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSApiMappingResource<
  Props = AWSApiMappingProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "apimapping";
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
        service: "apigatewayv2",
        resource: "apimapping",
      },
    });
  }
  /**
   * The ApiMappingId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ApiMappingId(): Required<AWSApiMappingOutputs>["ApiMappingId"] {
    const value: Required<AWSApiMappingOutputs>["ApiMappingId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiMappingId",
        Schema.requiredKey(AWSApiMappingOutputsSchema.fields.ApiMappingId),
      );
    return value;
  }
  /**
   * The DomainName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DomainName(): Required<AWSApiMappingOutputs>["DomainName"] {
    const value: Required<AWSApiMappingOutputs>["DomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainName",
        AWSApiMappingOutputsSchema.fields.DomainName,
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
  output<Name extends keyof typeof AWSApiMappingOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSApiMappingOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSApiMappingDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSApiMappingDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiMappingResource<Props> {
  const resource: AWSApiMappingResource<Props> =
    new AWSApiMappingResource<Props>(key, props, binding);
  return resource;
}

export const AWSApiMapping = Effect.fn("AWSApiMapping")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSApiMappingProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSApiMappingPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSApiMappingResourceTypeSchema, {
    propsSchema: AWSApiMappingPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSApiMappingRequestSchema,
    outputsSchema: AWSApiMappingOutputsSchema,
    props,
  });
  const resource: AWSApiMappingResource = createAWSApiMappingDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
