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

export type AWSModelProps = typeof AWSModelPropsSchema.Type;

export const AWSModelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "model",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"]],
  },
  primaryIdentifier: ["/properties/ApiId", "/properties/ModelId"],
});

export const AWSModelPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "The description of the model." }),
    ),
    ContentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The content-type for the model, for example, "application/json".',
      }),
    ),
    Schema: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The schema for the model. For application/json models, this should be JSON schema draft 4 model.",
    }),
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
      ]),
      Schema.String.annotate({ description: "The API identifier." }),
    ]),
    Name: Schema.String.annotate({ description: "The name of the model." }),
  }),
  AWSModelResourceSchema,
);

export type AWSModelOutputs = typeof AWSModelOutputsSchema.Type;

export const AWSModelOutputsSchema = Schema.Struct({
  ModelId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});

export type AWSModelRequest = typeof AWSModelRequestSchema.Type;

export const AWSModelRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the model." }),
  ),
  ContentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content-type for the model, for example, "application/json".',
    }),
  ),
  Schema: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "The schema for the model. For application/json models, this should be JSON schema draft 4 model.",
  }),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  Name: Schema.String.annotate({ description: "The name of the model." }),
});

export const AWSModelResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("model"),
});

/**
 * The AWSModelResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSModelResource<Props = AWSModelProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "model";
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
        resource: "model",
      },
    });
  }
  /**
   * The ModelId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ModelId(): Required<AWSModelOutputs>["ModelId"] {
    const value: Required<AWSModelOutputs>["ModelId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ModelId",
        Schema.requiredKey(AWSModelOutputsSchema.fields.ModelId),
      );
    return value;
  }
  /**
   * The ApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ApiId(): Required<AWSModelOutputs>["ApiId"] {
    const value: Required<AWSModelOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        AWSModelOutputsSchema.fields.ApiId,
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
  output<Name extends keyof typeof AWSModelOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSModelOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSModelDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSModelDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelResource<Props> {
  const resource: AWSModelResource<Props> = new AWSModelResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSModel = Effect.fn("AWSModel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSModelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSModelPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSModelResourceTypeSchema, {
    propsSchema: AWSModelPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSModelRequestSchema,
    outputsSchema: AWSModelOutputsSchema,
    props,
  });
  const resource: AWSModelResource = createAWSModelDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
