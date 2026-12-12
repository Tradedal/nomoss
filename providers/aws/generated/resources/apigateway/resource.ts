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

export const AWSResourceResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("resource"),
});

/**
 * The AWSResourceResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSResourceResource<
  Props = AWSResourceProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "resource";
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
        resource: "resource",
      },
    });
  }
  /**
   * The ResourceId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ResourceId(): Required<AWSResourceOutputs>["ResourceId"] {
    const value: Required<AWSResourceOutputs>["ResourceId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ResourceId",
        Schema.requiredKey(AWSResourceOutputsSchema.fields.ResourceId),
      );
    return value;
  }
  /**
   * The RestApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RestApiId(): Required<AWSResourceOutputs>["RestApiId"] {
    const value: Required<AWSResourceOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSResourceOutputsSchema.fields.RestApiId,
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
  output<Name extends keyof typeof AWSResourceOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSResourceOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSResourceDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSResourceDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceResource<Props> {
  const resource: AWSResourceResource<Props> = new AWSResourceResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSResource = Effect.fn("AWSResource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSResourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSResourcePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSResourceResourceTypeSchema, {
    propsSchema: AWSResourcePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSResourceRequestSchema,
    outputsSchema: AWSResourceOutputsSchema,
    props,
  });
  const resource: AWSResourceResource = createAWSResourceDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
