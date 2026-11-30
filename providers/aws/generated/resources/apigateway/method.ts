// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface IntegrationResponse {
  readonly ResponseTemplates?: {
    readonly [x: string]: string;
  };
  readonly SelectionPattern?: string;
  readonly ContentHandling?: "CONVERT_TO_BINARY" | "CONVERT_TO_TEXT";
  readonly ResponseParameters?: {
    readonly [x: string]: string;
  };
  readonly StatusCode: string;
}

const IntegrationResponse = Schema.Struct({
  ResponseTemplates: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  SelectionPattern: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ContentHandling: Schema.optionalKey(
    Schema.Literals(["CONVERT_TO_BINARY", "CONVERT_TO_TEXT"]).annotate({
      description: "",
    }),
  ),
  ResponseParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  StatusCode: Schema.String.annotate({ description: "" }),
}).annotate({
  description:
    "``IntegrationResponse`` is a property of the [Amazon API Gateway Method Integration](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-apitgateway-method-integration.html) property type that specifies the response that API Gateway sends after a method's backend finishes processing a request.",
  identifier: "IntegrationResponse",
});

interface MethodResponse {
  readonly ResponseParameters?: {
    readonly [x: string]: boolean | string;
  };
  readonly StatusCode: string;
  readonly ResponseModels?: {
    readonly [x: string]: string;
  };
}

const MethodResponse = Schema.Struct({
  ResponseParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.Union([Schema.Boolean, Schema.String]),
    ).annotate({ description: "" }),
  ),
  StatusCode: Schema.String.annotate({ description: "" }),
  ResponseModels: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
}).annotate({ description: "", identifier: "MethodResponse" });

interface Integration {
  readonly CacheNamespace?: string;
  readonly ConnectionType?: "INTERNET" | "VPC_LINK";
  readonly IntegrationResponses?: ReadonlyArray<IntegrationResponse>;
  readonly IntegrationHttpMethod?: string;
  readonly ResponseTransferMode?: "BUFFERED" | "STREAM";
  readonly Uri?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | string;
  readonly PassthroughBehavior?:
    | "WHEN_NO_MATCH"
    | "WHEN_NO_TEMPLATES"
    | "NEVER";
  readonly RequestParameters?: {
    readonly [x: string]: string;
  };
  readonly ConnectionId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "vpclink";
      }>
    | string;
  readonly Type: "AWS" | "AWS_PROXY" | "HTTP" | "HTTP_PROXY" | "MOCK";
  readonly CacheKeyParameters?: ReadonlyArray<string>;
  readonly IntegrationTarget?: string;
  readonly ContentHandling?: "CONVERT_TO_BINARY" | "CONVERT_TO_TEXT";
  readonly RequestTemplates?: {
    readonly [x: string]: string;
  };
  readonly TimeoutInMillis?: number;
  readonly Credentials?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
}

const Integration = Schema.Struct({
  CacheNamespace: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ConnectionType: Schema.optionalKey(
    Schema.Literals(["INTERNET", "VPC_LINK"]).annotate({ description: "" }),
  ),
  IntegrationResponses: Schema.optionalKey(
    Schema.Array(IntegrationResponse)
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  IntegrationHttpMethod: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ResponseTransferMode: Schema.optionalKey(
    Schema.Literals(["BUFFERED", "STREAM"]).annotate({ description: "" }),
  ),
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
  PassthroughBehavior: Schema.optionalKey(
    Schema.Literals(["WHEN_NO_MATCH", "WHEN_NO_TEMPLATES", "NEVER"]).annotate({
      description: "",
    }),
  ),
  RequestParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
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
  Type: Schema.Literals([
    "AWS",
    "AWS_PROXY",
    "HTTP",
    "HTTP_PROXY",
    "MOCK",
  ]).annotate({ description: "" }),
  CacheKeyParameters: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  IntegrationTarget: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ContentHandling: Schema.optionalKey(
    Schema.Literals(["CONVERT_TO_BINARY", "CONVERT_TO_TEXT"]).annotate({
      description: "",
    }),
  ),
  RequestTemplates: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  TimeoutInMillis: Schema.optionalKey(
    Schema.Number.annotate({ description: "" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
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

interface Integration_1 {
  readonly CacheNamespace?: string;
  readonly ConnectionType?: "INTERNET" | "VPC_LINK";
  readonly IntegrationResponses?: ReadonlyArray<IntegrationResponse>;
  readonly IntegrationHttpMethod?: string;
  readonly ResponseTransferMode?: "BUFFERED" | "STREAM";
  readonly Uri?: string;
  readonly PassthroughBehavior?:
    | "WHEN_NO_MATCH"
    | "WHEN_NO_TEMPLATES"
    | "NEVER";
  readonly RequestParameters?: {
    readonly [x: string]: string;
  };
  readonly ConnectionId?: string;
  readonly Type: "AWS" | "AWS_PROXY" | "HTTP" | "HTTP_PROXY" | "MOCK";
  readonly CacheKeyParameters?: ReadonlyArray<string>;
  readonly IntegrationTarget?: string;
  readonly ContentHandling?: "CONVERT_TO_BINARY" | "CONVERT_TO_TEXT";
  readonly RequestTemplates?: {
    readonly [x: string]: string;
  };
  readonly TimeoutInMillis?: number;
  readonly Credentials?: string;
}

const Integration_1 = Schema.Struct({
  CacheNamespace: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ConnectionType: Schema.optionalKey(
    Schema.Literals(["INTERNET", "VPC_LINK"]).annotate({ description: "" }),
  ),
  IntegrationResponses: Schema.optionalKey(
    Schema.Array(IntegrationResponse)
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  IntegrationHttpMethod: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ResponseTransferMode: Schema.optionalKey(
    Schema.Literals(["BUFFERED", "STREAM"]).annotate({ description: "" }),
  ),
  Uri: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  PassthroughBehavior: Schema.optionalKey(
    Schema.Literals(["WHEN_NO_MATCH", "WHEN_NO_TEMPLATES", "NEVER"]).annotate({
      description: "",
    }),
  ),
  RequestParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  ConnectionId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Type: Schema.Literals([
    "AWS",
    "AWS_PROXY",
    "HTTP",
    "HTTP_PROXY",
    "MOCK",
  ]).annotate({ description: "" }),
  CacheKeyParameters: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  IntegrationTarget: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ContentHandling: Schema.optionalKey(
    Schema.Literals(["CONVERT_TO_BINARY", "CONVERT_TO_TEXT"]).annotate({
      description: "",
    }),
  ),
  RequestTemplates: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  TimeoutInMillis: Schema.optionalKey(
    Schema.Number.annotate({ description: "" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      ),
  ),
  Credentials: Schema.optionalKey(Schema.String.annotate({ description: "" })),
}).annotate({
  description:
    "``Integration`` is a property of the [AWS::ApiGateway::Method](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-method.html) resource that specifies information about the target backend that a method calls.",
  identifier: "Integration_1",
});

export interface AWSMethodProps {
  readonly Integration?: Integration;
  readonly OperationName?: string;
  readonly RequestModels?: {
    readonly [x: string]: string;
  };
  readonly RestApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
  readonly AuthorizationScopes?: ReadonlyArray<string>;
  readonly RequestValidatorId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "requestvalidator";
      }>
    | string;
  readonly RequestParameters?: {
    readonly [x: string]: boolean | string;
  };
  readonly MethodResponses?: ReadonlyArray<MethodResponse>;
  readonly AuthorizerId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "authorizer";
      }>
    | string;
  readonly ResourceId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "resource";
      }>
    | string;
  readonly ApiKeyRequired?: boolean;
  readonly AuthorizationType?: string;
  readonly HttpMethod: string;
}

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
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate(
            { expected: "a string matching the RegExp [a-zA-Z0-9]+" },
          ),
        ),
        Schema.String,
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
    AuthorizationScopes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: "" }),
    ),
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
    RequestParameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate(
            { expected: "a string matching the RegExp [a-zA-Z0-9]+" },
          ),
        ),
        Schema.Union([Schema.Boolean, Schema.String]),
      ).annotate({ description: "" }),
    ),
    MethodResponses: Schema.optionalKey(
      Schema.Array(MethodResponse)
        .annotate({ description: "" })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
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

export interface AWSMethodOutputs {
  readonly RestApiId: string;
  readonly ResourceId: string;
  readonly HttpMethod: string;
}

export const AWSMethodOutputsSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  ResourceId: Schema.String.annotate({ description: "" }),
  HttpMethod: Schema.String.annotate({ description: "" }),
});

export interface AWSMethodRequest {
  readonly Integration?: Integration_1;
  readonly OperationName?: string;
  readonly RequestModels?: {
    readonly [x: string]: string;
  };
  readonly RestApiId: string;
  readonly AuthorizationScopes?: ReadonlyArray<string>;
  readonly RequestValidatorId?: string;
  readonly RequestParameters?: {
    readonly [x: string]: boolean | string;
  };
  readonly MethodResponses?: ReadonlyArray<MethodResponse>;
  readonly AuthorizerId?: string;
  readonly ResourceId: string;
  readonly ApiKeyRequired?: boolean;
  readonly AuthorizationType?: string;
  readonly HttpMethod: string;
}

export const AWSMethodRequestSchema = Schema.Struct({
  Integration: Schema.optionalKey(Integration_1),
  OperationName: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RequestModels: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  RestApiId: Schema.String.annotate({ description: "" }),
  AuthorizationScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "" }),
  ),
  RequestValidatorId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RequestParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("[a-zA-Z0-9]+", "u")).annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.Union([Schema.Boolean, Schema.String]),
    ).annotate({ description: "" }),
  ),
  MethodResponses: Schema.optionalKey(
    Schema.Array(MethodResponse)
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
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
 * The AWSMethodRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSMethodRelationshipIssues = [];

export const AWSMethodResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("method"),
});

/**
 * The AWSMethodResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSMethodResource<Props = AWSMethodProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "method";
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
        resource: "method",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RestApiId(): Required<AWSMethodOutputs>["RestApiId"] {
    const value: Required<AWSMethodOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSMethodOutputsSchema.fields.RestApiId,
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ResourceId(): Required<AWSMethodOutputs>["ResourceId"] {
    const value: Required<AWSMethodOutputs>["ResourceId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ResourceId",
        AWSMethodOutputsSchema.fields.ResourceId,
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get HttpMethod(): Required<AWSMethodOutputs>["HttpMethod"] {
    const value: Required<AWSMethodOutputs>["HttpMethod"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "HttpMethod",
        AWSMethodOutputsSchema.fields.HttpMethod,
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSMethodDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMethodResource<Props> {
  const resource: AWSMethodResource<Props> = new AWSMethodResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSMethod resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSMethod = Effect.fn("AWSMethod")(function* (input: {
  logicalId: string;
  props: AWSMethodProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSMethodPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSMethodResourceTypeSchema, {
    propsSchema: AWSMethodPropsSchema,
    requestSchema: AWSMethodRequestSchema,
    outputsSchema: AWSMethodOutputsSchema,
    props,
  });

  const resource: AWSMethodResource = createAWSMethodDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
