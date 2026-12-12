// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

export type AWSGatewayResponseProps = typeof AWSGatewayResponsePropsSchema.Type;

export const AWSGatewayResponseResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "gatewayresponse",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResponseType"], ["RestApiId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSGatewayResponsePropsSchema = annotateResourceSchema(
  Schema.Struct({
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
    ResponseType: Schema.String.annotate({ description: "" }),
    StatusCode: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    ResponseParameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "" }),
    ),
    ResponseTemplates: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "" }),
    ),
  }),
  AWSGatewayResponseResourceSchema,
);

export type AWSGatewayResponseOutputs =
  typeof AWSGatewayResponseOutputsSchema.Type;

export const AWSGatewayResponseOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSGatewayResponseRequest =
  typeof AWSGatewayResponseRequestSchema.Type;

export const AWSGatewayResponseRequestSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  ResponseType: Schema.String.annotate({ description: "" }),
  StatusCode: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ResponseParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  ResponseTemplates: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
});

export const AWSGatewayResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("gatewayresponse"),
});

/**
 * The AWSGatewayResponseResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSGatewayResponseResource<
  Props = AWSGatewayResponseProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "gatewayresponse";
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
        resource: "gatewayresponse",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSGatewayResponseOutputs>["Id"] {
    const value: Required<AWSGatewayResponseOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSGatewayResponseOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSGatewayResponseOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSGatewayResponseOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSGatewayResponseDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSGatewayResponseDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGatewayResponseResource<Props> {
  const resource: AWSGatewayResponseResource<Props> =
    new AWSGatewayResponseResource<Props>(key, props, binding);
  return resource;
}

export const AWSGatewayResponse = Effect.fn("AWSGatewayResponse")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSGatewayResponseProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSGatewayResponsePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSGatewayResponseResourceTypeSchema, {
      propsSchema: AWSGatewayResponsePropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSGatewayResponseRequestSchema,
      outputsSchema: AWSGatewayResponseOutputsSchema,
      props,
    });
    const resource: AWSGatewayResponseResource =
      createAWSGatewayResponseDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
