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

export const AWSAuthorizerResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("authorizer"),
});

/**
 * The AWSAuthorizerResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSAuthorizerResource<
  Props = AWSAuthorizerProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "authorizer";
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
        resource: "authorizer",
      },
    });
  }
  /**
   * The AuthorizerId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get AuthorizerId(): Required<AWSAuthorizerOutputs>["AuthorizerId"] {
    const value: Required<AWSAuthorizerOutputs>["AuthorizerId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AuthorizerId",
        Schema.requiredKey(AWSAuthorizerOutputsSchema.fields.AuthorizerId),
      );
    return value;
  }
  /**
   * The RestApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RestApiId(): Required<AWSAuthorizerOutputs>["RestApiId"] {
    const value: Required<AWSAuthorizerOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSAuthorizerOutputsSchema.fields.RestApiId,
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
  output<Name extends keyof typeof AWSAuthorizerOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSAuthorizerOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSAuthorizerDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSAuthorizerDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAuthorizerResource<Props> {
  const resource: AWSAuthorizerResource<Props> =
    new AWSAuthorizerResource<Props>(key, props, binding);
  return resource;
}

export const AWSAuthorizer = Effect.fn("AWSAuthorizer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSAuthorizerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSAuthorizerPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSAuthorizerResourceTypeSchema, {
    propsSchema: AWSAuthorizerPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSAuthorizerRequestSchema,
    outputsSchema: AWSAuthorizerOutputsSchema,
    props,
  });
  const resource: AWSAuthorizerResource = createAWSAuthorizerDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
