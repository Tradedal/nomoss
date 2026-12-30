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

const ResourceInputAlternatives = Schema.Literals([
  "INTERNET",
  "VPC_LINK",
]).annotate({ description: "" });

const ResourceInputAlternatives_1 = Schema.Literals([
  "CONVERT_TO_BINARY",
  "CONVERT_TO_TEXT",
]).annotate({ description: "" });

const IntegrationResponse = Schema.Struct({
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
  SelectionPattern: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ContentHandling: Schema.optionalKey(ResourceInputAlternatives_1),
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
  StatusCode: Schema.String.annotate({ description: "" }),
}).annotate({
  description:
    "``IntegrationResponse`` is a property of the [Amazon API Gateway Method Integration](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-apitgateway-method-integration.html) property type that specifies the response that API Gateway sends after a method's backend finishes processing a request.",
  identifier: "IntegrationResponse",
});

const ResourceInputAlternatives_2 = Schema.Literals([
  "BUFFERED",
  "STREAM",
]).annotate({ description: "" });

const ResourceInputAlternatives_3 = Schema.Literals([
  "WHEN_NO_MATCH",
  "WHEN_NO_TEMPLATES",
  "NEVER",
]).annotate({ description: "" });

const ResourceInputAlternatives_4 = Schema.Literals([
  "AWS",
  "AWS_PROXY",
  "HTTP",
  "HTTP_PROXY",
  "MOCK",
]).annotate({ description: "" });

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({ description: "" })
  .check(Schema.isUnique());

const ResourceInputAlternatives_5 = Schema.Literals([
  "CONVERT_TO_BINARY",
  "CONVERT_TO_TEXT",
]).annotate({ description: "" });

const Integration = Schema.Struct({
  CacheNamespace: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ConnectionType: Schema.optionalKey(ResourceInputAlternatives),
  IntegrationResponses: Schema.optionalKey(
    Schema.Array(IntegrationResponse)
      .annotate({ description: "" })
      .check(Schema.isUnique()),
  ),
  IntegrationHttpMethod: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ResponseTransferMode: Schema.optionalKey(ResourceInputAlternatives_2),
  Uri: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("version"),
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
  PassthroughBehavior: Schema.optionalKey(ResourceInputAlternatives_3),
  RequestParameters: Schema.optionalKey(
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
  ConnectionId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("vpclink"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcLinkId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
  ),
  Type: ResourceInputAlternatives_4,
  CacheKeyParameters: Schema.optionalKey(ResourceInputItems),
  IntegrationTarget: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ContentHandling: Schema.optionalKey(ResourceInputAlternatives_5),
  RequestTemplates: Schema.optionalKey(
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
  TimeoutInMillis: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(50),
    ),
  ),
  Credentials: Schema.optionalKey(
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
}).annotate({
  description:
    "``Integration`` is a property of the [AWS::ApiGateway::Method](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-method.html) resource that specifies information about the target backend that a method calls.",
  identifier: "Integration",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description: "",
});

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([Schema.Boolean, Schema.String]),
).annotate({ description: "" });

const ResourceInputProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([Schema.Boolean, Schema.String]),
).annotate({ description: "" });

const MethodResponse = Schema.Struct({
  ResponseParameters: Schema.optionalKey(ResourceInputProperties_1),
  StatusCode: Schema.String.annotate({ description: "" }),
  ResponseModels: Schema.optionalKey(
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
}).annotate({ description: "", identifier: "MethodResponse" });

const IntegrationResponse_1 = Schema.Struct({
  ResponseTemplates: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  SelectionPattern: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ContentHandling: Schema.optionalKey(ResourceInputAlternatives_1),
  ResponseParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  StatusCode: Schema.String.annotate({ description: "" }),
}).annotate({
  description:
    "``IntegrationResponse`` is a property of the [Amazon API Gateway Method Integration](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-apitgateway-method-integration.html) property type that specifies the response that API Gateway sends after a method's backend finishes processing a request.",
  identifier: "IntegrationResponse_1",
});

const Integration_1 = Schema.Struct({
  CacheNamespace: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ConnectionType: Schema.optionalKey(ResourceInputAlternatives),
  IntegrationResponses: Schema.optionalKey(
    Schema.Array(IntegrationResponse_1)
      .annotate({ description: "" })
      .check(Schema.isUnique()),
  ),
  IntegrationHttpMethod: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ResponseTransferMode: Schema.optionalKey(ResourceInputAlternatives_2),
  Uri: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  PassthroughBehavior: Schema.optionalKey(ResourceInputAlternatives_3),
  RequestParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  ConnectionId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Type: ResourceInputAlternatives_4,
  CacheKeyParameters: Schema.optionalKey(ResourceInputItems),
  IntegrationTarget: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ContentHandling: Schema.optionalKey(ResourceInputAlternatives_5),
  RequestTemplates: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  TimeoutInMillis: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(50),
    ),
  ),
  Credentials: Schema.optionalKey(Schema.String.annotate({ description: "" })),
}).annotate({
  description:
    "``Integration`` is a property of the [AWS::ApiGateway::Method](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-method.html) resource that specifies information about the target backend that a method calls.",
  identifier: "Integration_1",
});

const MethodResponse_1 = Schema.Struct({
  ResponseParameters: Schema.optionalKey(ResourceInputProperties_1),
  StatusCode: Schema.String.annotate({ description: "" }),
  ResponseModels: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
}).annotate({ description: "", identifier: "MethodResponse_1" });

export type AWSMethodProps = typeof AWSMethodPropsSchema.Type;

export const AWSMethodResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "method",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RestApiId"], ["ResourceId"], ["HttpMethod"]],
  },
  primaryIdentifier: [
    "/properties/RestApiId",
    "/properties/ResourceId",
    "/properties/HttpMethod",
  ],
});

export const AWSMethodPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Integration: Schema.optionalKey(Integration),
    OperationName: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    RequestModels: Schema.optionalKey(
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
    AuthorizationScopes: Schema.optionalKey(ResourceInputItems_1),
    RequestValidatorId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigateway"),
              resource: Schema.Literal("requestvalidator"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["RequestValidatorId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "" }),
      ]),
    ),
    RequestParameters: Schema.optionalKey(ResourceInputProperties),
    MethodResponses: Schema.optionalKey(
      Schema.Array(MethodResponse)
        .annotate({ description: "" })
        .check(Schema.isUnique()),
    ),
    AuthorizerId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigateway"),
              resource: Schema.Literal("authorizer"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["AuthorizerId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "" }),
      ]),
    ),
    ResourceId: Schema.Union([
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
    ApiKeyRequired: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    AuthorizationType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The method's authorization type. This parameter is required. For valid values, see [Method](https://docs.aws.amazon.com/apigateway/latest/api/API_Method.html) in the *API Gateway API Reference*.\n  If you specify the ``AuthorizerId`` property, specify ``CUSTOM`` or ``COGNITO_USER_POOLS`` for this property.",
      }),
    ),
    HttpMethod: Schema.String.annotate({ description: "" }),
  }),
  AWSMethodResourceSchema,
);

export type AWSMethodOutputs = typeof AWSMethodOutputsSchema.Type;

export const AWSMethodOutputsSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  ResourceId: Schema.String.annotate({ description: "" }),
  HttpMethod: Schema.String.annotate({ description: "" }),
});

export type AWSMethodRequest = typeof AWSMethodRequestSchema.Type;

export const AWSMethodRequestSchema = Schema.Struct({
  Integration: Schema.optionalKey(Integration_1),
  OperationName: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RequestModels: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  RestApiId: Schema.String.annotate({ description: "" }),
  AuthorizationScopes: Schema.optionalKey(ResourceInputItems_1),
  RequestValidatorId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RequestParameters: Schema.optionalKey(ResourceInputProperties),
  MethodResponses: Schema.optionalKey(
    Schema.Array(MethodResponse_1)
      .annotate({ description: "" })
      .check(Schema.isUnique()),
  ),
  AuthorizerId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ResourceId: Schema.String.annotate({ description: "" }),
  ApiKeyRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  AuthorizationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The method's authorization type. This parameter is required. For valid values, see [Method](https://docs.aws.amazon.com/apigateway/latest/api/API_Method.html) in the *API Gateway API Reference*.\n  If you specify the ``AuthorizerId`` property, specify ``CUSTOM`` or ``COGNITO_USER_POOLS`` for this property.",
    }),
  ),
  HttpMethod: Schema.String.annotate({ description: "" }),
});

/**
 * The AWSMethodResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMethodResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("method"),
});

/**
 * The AWSMethodResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMethodResource<
  Props = AWSMethodProps,
> extends ResourceDeclaration<typeof AWSMethodResourceTypeSchema.Type, Props> {
  /**
   * The RestApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestApiId() {
    return this.readOutput(
      "RestApiId",
      AWSMethodOutputsSchema.fields.RestApiId,
    );
  }
  /**
   * The ResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceId() {
    return this.readOutput(
      "ResourceId",
      AWSMethodOutputsSchema.fields.ResourceId,
    );
  }
  /**
   * The HttpMethod getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HttpMethod() {
    return this.readOutput(
      "HttpMethod",
      AWSMethodOutputsSchema.fields.HttpMethod,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMethodOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMethodOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMethodDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMethodDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSMethodResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMethodResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMethodResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMethodResource(fields);
}

/**
 * The AWSMethod function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMethod = Effect.fn("AWSMethod")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMethodProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMethodPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMethodResourceTypeSchema,
    {
      propsSchema: AWSMethodPropsSchema,
      requestSchema: AWSMethodRequestSchema,
      outputsSchema: AWSMethodOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMethodResource = createAWSMethodDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
