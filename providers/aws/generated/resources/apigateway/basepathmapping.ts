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

export const AWSBasePathMappingResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("basepathmapping"),
});

/**
 * The AWSBasePathMappingResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSBasePathMappingResource<
  Props = AWSBasePathMappingProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "basepathmapping";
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
        service: "apigateway",
        resource: "basepathmapping",
      },
    });
  }
  /**
   * The DomainName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DomainName(): Required<AWSBasePathMappingOutputs>["DomainName"] {
    const value: Required<AWSBasePathMappingOutputs>["DomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainName",
        AWSBasePathMappingOutputsSchema.fields.DomainName,
      );
    return value;
  }
  /**
   * The BasePath getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get BasePath(): Required<AWSBasePathMappingOutputs>["BasePath"] {
    const value: Required<AWSBasePathMappingOutputs>["BasePath"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "BasePath",
        Schema.requiredKey(AWSBasePathMappingOutputsSchema.fields.BasePath),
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
  output<Name extends keyof typeof AWSBasePathMappingOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSBasePathMappingOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSBasePathMappingDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSBasePathMappingDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBasePathMappingResource<Props> {
  const resource: AWSBasePathMappingResource<Props> =
    new AWSBasePathMappingResource<Props>(key, props, binding);
  return resource;
}

export const AWSBasePathMapping = Effect.fn("AWSBasePathMapping")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSBasePathMappingProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSBasePathMappingPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSBasePathMappingResourceTypeSchema, {
      propsSchema: AWSBasePathMappingPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSBasePathMappingRequestSchema,
      outputsSchema: AWSBasePathMappingOutputsSchema,
      props,
    });
    const resource: AWSBasePathMappingResource =
      createAWSBasePathMappingDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
