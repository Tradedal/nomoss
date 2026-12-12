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

export type AWSRequestValidatorProps =
  typeof AWSRequestValidatorPropsSchema.Type;

export const AWSRequestValidatorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "requestvalidator",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["RestApiId"]],
    },
    primaryIdentifier: [
      "/properties/RestApiId",
      "/properties/RequestValidatorId",
    ],
  });

export const AWSRequestValidatorPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String.annotate({ description: "" })),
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
    ValidateRequestBody: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    ValidateRequestParameters: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
  }),
  AWSRequestValidatorResourceSchema,
);

export type AWSRequestValidatorOutputs =
  typeof AWSRequestValidatorOutputsSchema.Type;

export const AWSRequestValidatorOutputsSchema = Schema.Struct({
  RequestValidatorId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RestApiId: Schema.String.annotate({ description: "" }),
});

export type AWSRequestValidatorRequest =
  typeof AWSRequestValidatorRequestSchema.Type;

export const AWSRequestValidatorRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RestApiId: Schema.String.annotate({ description: "" }),
  ValidateRequestBody: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  ValidateRequestParameters: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
});

export const AWSRequestValidatorResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("requestvalidator"),
});

/**
 * The AWSRequestValidatorResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRequestValidatorResource<
  Props = AWSRequestValidatorProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "requestvalidator";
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
        resource: "requestvalidator",
      },
    });
  }
  /**
   * The RequestValidatorId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RequestValidatorId(): Required<AWSRequestValidatorOutputs>["RequestValidatorId"] {
    const value: Required<AWSRequestValidatorOutputs>["RequestValidatorId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RequestValidatorId",
        Schema.requiredKey(
          AWSRequestValidatorOutputsSchema.fields.RequestValidatorId,
        ),
      );
    return value;
  }
  /**
   * The RestApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RestApiId(): Required<AWSRequestValidatorOutputs>["RestApiId"] {
    const value: Required<AWSRequestValidatorOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSRequestValidatorOutputsSchema.fields.RestApiId,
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
  output<Name extends keyof typeof AWSRequestValidatorOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRequestValidatorOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRequestValidatorDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRequestValidatorDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRequestValidatorResource<Props> {
  const resource: AWSRequestValidatorResource<Props> =
    new AWSRequestValidatorResource<Props>(key, props, binding);
  return resource;
}

export const AWSRequestValidator = Effect.fn("AWSRequestValidator")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSRequestValidatorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSRequestValidatorPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSRequestValidatorResourceTypeSchema, {
      propsSchema: AWSRequestValidatorPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSRequestValidatorRequestSchema,
      outputsSchema: AWSRequestValidatorOutputsSchema,
      props,
    });
    const resource: AWSRequestValidatorResource =
      createAWSRequestValidatorDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
