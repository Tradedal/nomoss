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

/**
 * The AWSRequestValidatorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRequestValidatorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("requestvalidator"),
});

/**
 * The AWSRequestValidatorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRequestValidatorResource<
  Props = AWSRequestValidatorProps,
> extends ResourceDeclaration<
  typeof AWSRequestValidatorResourceTypeSchema.Type,
  Props
> {
  /**
   * The RequestValidatorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RequestValidatorId() {
    return this.readOutput(
      "RequestValidatorId",
      Schema.requiredKey(
        AWSRequestValidatorOutputsSchema.fields.RequestValidatorId,
      ),
    );
  }
  /**
   * The RestApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestApiId() {
    return this.readOutput(
      "RestApiId",
      AWSRequestValidatorOutputsSchema.fields.RestApiId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRequestValidatorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRequestValidatorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRequestValidatorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRequestValidatorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRequestValidatorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRequestValidatorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRequestValidatorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRequestValidatorResource(fields);
}

/**
 * The AWSRequestValidator function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRequestValidator = Effect.fn("AWSRequestValidator")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRequestValidatorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRequestValidatorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRequestValidatorResourceTypeSchema,
      {
        propsSchema: AWSRequestValidatorPropsSchema,
        requestSchema: AWSRequestValidatorRequestSchema,
        outputsSchema: AWSRequestValidatorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRequestValidatorResource =
      createAWSRequestValidatorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
