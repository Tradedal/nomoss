// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSGatewayResponseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGatewayResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("gatewayresponse"),
});

/**
 * The AWSGatewayResponseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGatewayResponseResource<
  Props = AWSGatewayResponseProps,
> extends ResourceDeclaration<
  typeof AWSGatewayResponseResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGatewayResponseOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGatewayResponseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGatewayResponseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGatewayResponseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGatewayResponseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGatewayResponseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGatewayResponseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGatewayResponseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGatewayResponseResource(fields);
}

/**
 * The AWSGatewayResponse function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGatewayResponse = Effect.fn("AWSGatewayResponse")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGatewayResponseProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGatewayResponsePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGatewayResponseResourceTypeSchema,
      {
        propsSchema: AWSGatewayResponsePropsSchema,
        requestSchema: AWSGatewayResponseRequestSchema,
        outputsSchema: AWSGatewayResponseOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGatewayResponseResource =
      createAWSGatewayResponseDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
