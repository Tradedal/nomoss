// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "The identity source for which authorization is requested.\n For a ``REQUEST`` authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with ``$``, for example, ``$request.header.Auth``, ``$request.querystring.Name``. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see [Working with Lambda authorizers for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html).\n For ``JWT``, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example ``$request.header.Authorization``.",
});
interface JWTConfiguration {
  readonly Issuer?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string;
  readonly Audience?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpoolclient";
      }>
    | string
  >;
}
const JWTConfiguration = Schema.Struct({
  Issuer: Schema.optionalKey(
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
                source: ["ProviderURL"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: ``https://cognito-idp.{region}.amazonaws.com/{userPoolId}``. Required for the ``JWT`` authorizer type. Supported only for HTTP APIs.",
      }),
    ]),
  ),
  Audience: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cognito"),
              resource: Schema.Literal("userpoolclient"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ClientId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).annotate({
      description:
        "A list of the intended recipients of the JWT. A valid JWT must provide an ``aud`` that matches at least one entry in this list. See [RFC 7519](https://docs.aws.amazon.com/https://tools.ietf.org/html/rfc7519#section-4.1.3). Required for the ``JWT`` authorizer type. Supported only for HTTP APIs.",
    }),
  ),
}).annotate({
  description:
    "The ``JWTConfiguration`` property specifies the configuration of a JWT authorizer. Required for the ``JWT`` authorizer type. Supported only for HTTP APIs.",
  identifier: "JWTConfiguration",
});
interface JWTConfiguration_1 {
  readonly Issuer?: string;
  readonly Audience?: globalThis.ReadonlyArray<string>;
}
const JWTConfiguration_1 = Schema.Struct({
  Issuer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: ``https://cognito-idp.{region}.amazonaws.com/{userPoolId}``. Required for the ``JWT`` authorizer type. Supported only for HTTP APIs.",
    }),
  ),
  Audience: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of the intended recipients of the JWT. A valid JWT must provide an ``aud`` that matches at least one entry in this list. See [RFC 7519](https://docs.aws.amazon.com/https://tools.ietf.org/html/rfc7519#section-4.1.3). Required for the ``JWT`` authorizer type. Supported only for HTTP APIs.",
    }),
  ),
}).annotate({
  description:
    "The ``JWTConfiguration`` property specifies the configuration of a JWT authorizer. Required for the ``JWT`` authorizer type. Supported only for HTTP APIs.",
  identifier: "JWTConfiguration_1",
});
export interface AWSAuthorizerProps {
  readonly IdentityValidationExpression?: string;
  readonly AuthorizerUri?: string;
  readonly AuthorizerCredentialsArn?: string;
  readonly AuthorizerType: string;
  readonly IdentitySource?: ResourceInputItems;
  readonly JwtConfiguration?: JWTConfiguration;
  readonly AuthorizerResultTtlInSeconds?: number;
  readonly AuthorizerPayloadFormatVersion?: string;
  readonly EnableSimpleResponses?: boolean;
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "api";
      }>
    | string;
  readonly Name: string;
}
export const AWSAuthorizerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "authorizer",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"]],
  },
  primaryIdentifier: ["/properties/AuthorizerId", "/properties/ApiId"],
});
export const AWSAuthorizerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IdentityValidationExpression: Schema.optionalKey(
      Schema.String.annotate({ description: "This parameter is not used." }),
    ),
    AuthorizerUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The authorizer's Uniform Resource Identifier (URI). For ``REQUEST`` authorizers, this must be a well-formed Lambda function URI, for example, ``arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations``. In general, the URI has this form: ``arn:aws:apigateway:{region}:lambda:path/{service_api}``, where *{region}* is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial ``/``. For Lambda functions, this is usually of the form ``/2015-03-31/functions/[FunctionARN]/invocations``.",
      }),
    ),
    AuthorizerCredentialsArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null. Supported only for ``REQUEST`` authorizers.",
      }),
    ),
    AuthorizerType: Schema.String.annotate({
      description:
        "The authorizer type. Specify ``REQUEST`` for a Lambda function using incoming request parameters. Specify ``JWT`` to use JSON Web Tokens (supported only for HTTP APIs).",
    }),
    IdentitySource: Schema.optionalKey(ResourceInputItems),
    JwtConfiguration: Schema.optionalKey(JWTConfiguration),
    AuthorizerResultTtlInSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    AuthorizerPayloadFormatVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are ``1.0`` and ``2.0``. To learn more, see [Working with Lambda authorizers for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html).",
      }),
    ),
    EnableSimpleResponses: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see [Working with Lambda authorizers for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html).",
      }),
    ),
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
    Name: Schema.String.annotate({
      description: "The name of the authorizer.",
    }),
  }),
  AWSAuthorizerResourceSchema,
);
export interface AWSAuthorizerOutputs {
  readonly AuthorizerId?: string;
  readonly ApiId: string;
}
export const AWSAuthorizerOutputsSchema = Schema.Struct({
  AuthorizerId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});
export interface AWSAuthorizerRequest {
  readonly IdentityValidationExpression?: string;
  readonly AuthorizerUri?: string;
  readonly AuthorizerCredentialsArn?: string;
  readonly AuthorizerType: string;
  readonly IdentitySource?: ResourceInputItems;
  readonly JwtConfiguration?: JWTConfiguration_1;
  readonly AuthorizerResultTtlInSeconds?: number;
  readonly AuthorizerPayloadFormatVersion?: string;
  readonly EnableSimpleResponses?: boolean;
  readonly ApiId: string;
  readonly Name: string;
}
export const AWSAuthorizerRequestSchema = Schema.Struct({
  IdentityValidationExpression: Schema.optionalKey(
    Schema.String.annotate({ description: "This parameter is not used." }),
  ),
  AuthorizerUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The authorizer's Uniform Resource Identifier (URI). For ``REQUEST`` authorizers, this must be a well-formed Lambda function URI, for example, ``arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations``. In general, the URI has this form: ``arn:aws:apigateway:{region}:lambda:path/{service_api}``, where *{region}* is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial ``/``. For Lambda functions, this is usually of the form ``/2015-03-31/functions/[FunctionARN]/invocations``.",
    }),
  ),
  AuthorizerCredentialsArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null. Supported only for ``REQUEST`` authorizers.",
    }),
  ),
  AuthorizerType: Schema.String.annotate({
    description:
      "The authorizer type. Specify ``REQUEST`` for a Lambda function using incoming request parameters. Specify ``JWT`` to use JSON Web Tokens (supported only for HTTP APIs).",
  }),
  IdentitySource: Schema.optionalKey(ResourceInputItems),
  JwtConfiguration: Schema.optionalKey(JWTConfiguration_1),
  AuthorizerResultTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  AuthorizerPayloadFormatVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are ``1.0`` and ``2.0``. To learn more, see [Working with Lambda authorizers for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html).",
    }),
  ),
  EnableSimpleResponses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see [Working with Lambda authorizers for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html).",
    }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  Name: Schema.String.annotate({ description: "The name of the authorizer." }),
});
/**
 * The AWSAuthorizerRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSAuthorizerRelationshipIssues = [];
export const AWSAuthorizerResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("authorizer"),
});
/**
 * The AWSAuthorizerResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSAuthorizerResource<
  Props = AWSAuthorizerProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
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
        service: "apigatewayv2",
        resource: "authorizer",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiId(): Required<AWSAuthorizerOutputs>["ApiId"] {
    const value: Required<AWSAuthorizerOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        AWSAuthorizerOutputsSchema.fields.ApiId,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSAuthorizer resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSAuthorizer = Effect.fn("AWSAuthorizer")(function* (input: {
  logicalId: string;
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
