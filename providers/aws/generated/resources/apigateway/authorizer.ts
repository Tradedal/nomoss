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

export type AWSAuthorizerProps = typeof AWSAuthorizerPropsSchema.Type;

export const AWSAuthorizerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "authorizer",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RestApiId"]],
  },
  primaryIdentifier: ["/properties/RestApiId", "/properties/AuthorizerId"],
});

export const AWSAuthorizerPropsSchema = annotateResourceSchema(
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
    AuthType: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    AuthorizerCredentials: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "" }),
      ]),
    ),
    AuthorizerResultTtlInSeconds: Schema.optionalKey(
      Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
    ),
    AuthorizerUri: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    IdentitySource: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    IdentityValidationExpression: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    Name: Schema.String.annotate({ description: "" }),
    ProviderARNs: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("cognito"),
                resource: Schema.Literal("userpool"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Arn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      )
        .annotate({ description: "" })
        .check(Schema.isUnique()),
    ),
    Type: Schema.String.annotate({ description: "" }),
  }),
  AWSAuthorizerResourceSchema,
);

export type AWSAuthorizerOutputs = typeof AWSAuthorizerOutputsSchema.Type;

export const AWSAuthorizerOutputsSchema = Schema.Struct({
  AuthorizerId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RestApiId: Schema.String.annotate({ description: "" }),
});

export type AWSAuthorizerRequest = typeof AWSAuthorizerRequestSchema.Type;

export const AWSAuthorizerRequestSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  AuthType: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  AuthorizerCredentials: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  AuthorizerResultTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
  ),
  AuthorizerUri: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  IdentitySource: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  IdentityValidationExpression: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Name: Schema.String.annotate({ description: "" }),
  ProviderARNs: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "" })
      .check(Schema.isUnique()),
  ),
  Type: Schema.String.annotate({ description: "" }),
});

/**
 * The AWSAuthorizerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAuthorizerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("authorizer"),
});

/**
 * The AWSAuthorizerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAuthorizerResource<
  Props = AWSAuthorizerProps,
> extends ResourceDeclaration<
  typeof AWSAuthorizerResourceTypeSchema.Type,
  Props
> {
  /**
   * The AuthorizerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthorizerId() {
    return this.readOutput(
      "AuthorizerId",
      Schema.requiredKey(AWSAuthorizerOutputsSchema.fields.AuthorizerId),
    );
  }
  /**
   * The RestApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestApiId() {
    return this.readOutput(
      "RestApiId",
      AWSAuthorizerOutputsSchema.fields.RestApiId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAuthorizerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAuthorizerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAuthorizerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAuthorizerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAuthorizerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAuthorizerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAuthorizerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAuthorizerResource(fields);
}

/**
 * The AWSAuthorizer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAuthorizer = Effect.fn("AWSAuthorizer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAuthorizerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAuthorizerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAuthorizerResourceTypeSchema,
    {
      propsSchema: AWSAuthorizerPropsSchema,
      requestSchema: AWSAuthorizerRequestSchema,
      outputsSchema: AWSAuthorizerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAuthorizerResource = createAWSAuthorizerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
