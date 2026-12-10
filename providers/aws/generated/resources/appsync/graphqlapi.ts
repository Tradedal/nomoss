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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z]+\\w*$", "u"),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*", "u"),
);
interface LambdaAuthorizerConfig {
  readonly IdentityValidationExpression?: string;
  readonly AuthorizerUri?:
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
  readonly AuthorizerResultTtlInSeconds?: number;
}
const LambdaAuthorizerConfig = Schema.Struct({
  IdentityValidationExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A regular expression for validation of tokens before the Lambda function is called.",
    }),
  ),
  AuthorizerUri: Schema.optionalKey(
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
      Schema.String.annotate({
        description:
          "The ARN of the Lambda function to be called for authorization.",
      }),
    ]),
  ),
  AuthorizerResultTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of seconds a response should be cached for.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({ identifier: "LambdaAuthorizerConfig" });
interface OpenIDConnectConfig {
  readonly ClientId?: string;
  readonly AuthTTL?: number;
  readonly Issuer?: string;
  readonly IatTTL?: number;
}
const OpenIDConnectConfig = Schema.Struct({
  ClientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The client identifier of the Relying party at the OpenID identity provider.",
    }),
  ),
  AuthTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of milliseconds that a token is valid after being authenticated.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  Issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: "The issuer for the OIDC configuration. ",
    }),
  ),
  IatTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of milliseconds that a token is valid after it's issued to a user.\n\n",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
}).annotate({ identifier: "OpenIDConnectConfig" });
interface CognitoUserPoolConfig {
  readonly AppIdClientRegex?: string;
  readonly UserPoolId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string;
  readonly AwsRegion?: string;
}
const CognitoUserPoolConfig = Schema.Struct({
  AppIdClientRegex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A regular expression for validating the incoming Amazon Cognito user pool app client ID. ",
    }),
  ),
  UserPoolId: Schema.optionalKey(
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
                source: ["UserPoolId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The user pool ID" }),
    ]),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Region in which the user pool was created.",
    }),
  ),
}).annotate({ identifier: "CognitoUserPoolConfig" });
interface AdditionalAuthenticationProvider {
  readonly LambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly OpenIDConnectConfig?: OpenIDConnectConfig;
  readonly UserPoolConfig?: CognitoUserPoolConfig;
  readonly AuthenticationType: string;
}
const AdditionalAuthenticationProvider = Schema.Struct({
  LambdaAuthorizerConfig: Schema.optionalKey(LambdaAuthorizerConfig),
  OpenIDConnectConfig: Schema.optionalKey(OpenIDConnectConfig),
  UserPoolConfig: Schema.optionalKey(CognitoUserPoolConfig),
  AuthenticationType: Schema.String.annotate({
    description:
      "The authentication type for API key, AWS Identity and Access Management, OIDC, Amazon Cognito user pools, or AWS Lambda.",
  }),
}).annotate({ identifier: "AdditionalAuthenticationProvider" });
interface EnhancedMetricsConfig {
  readonly OperationLevelMetricsConfig: string;
  readonly ResolverLevelMetricsBehavior: string;
  readonly DataSourceLevelMetricsBehavior: string;
}
const EnhancedMetricsConfig = Schema.Struct({
  OperationLevelMetricsConfig: Schema.String.annotate({
    description:
      "Controls how operation metrics will be emitted to CloudWatch. Operation metrics include:\n\n",
  }),
  ResolverLevelMetricsBehavior: Schema.String.annotate({
    description:
      "Controls how resolver metrics will be emitted to CloudWatch. Resolver metrics include:\n\n",
  }),
  DataSourceLevelMetricsBehavior: Schema.String.annotate({
    description:
      "Controls how data source metrics will be emitted to CloudWatch. Data source metrics include:\n\n",
  }),
}).annotate({ identifier: "EnhancedMetricsConfig" });
interface LambdaAuthorizerConfig_1 {
  readonly IdentityValidationExpression?: string;
  readonly AuthorizerUri?:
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
  readonly AuthorizerResultTtlInSeconds?: number;
}
const LambdaAuthorizerConfig_1 = Schema.Struct({
  IdentityValidationExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A regular expression for validation of tokens before the Lambda function is called.",
    }),
  ),
  AuthorizerUri: Schema.optionalKey(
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
      Schema.String.annotate({
        description:
          "The ARN of the Lambda function to be called for authorization.",
      }),
    ]),
  ),
  AuthorizerResultTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of seconds a response should be cached for.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({ identifier: "LambdaAuthorizerConfig_1" });
interface LogConfig {
  readonly ExcludeVerboseContent?: boolean;
  readonly FieldLogLevel: string;
  readonly CloudWatchLogsRoleArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
}
const LogConfig = Schema.Struct({
  ExcludeVerboseContent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.",
    }),
  ),
  FieldLogLevel: Schema.String.annotate({
    description:
      "The field logging level. Values can be NONE, ERROR, INFO, DEBUG, or ALL.",
  }),
  CloudWatchLogsRoleArn: Schema.Union([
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
    Schema.String.annotate({
      description:
        "The service role that AWS AppSync will assume to publish to Amazon CloudWatch Logs in your account.",
    }),
  ]),
}).annotate({ identifier: "LogConfig" });
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "An arbitrary set of tags (key-value pairs) for this GraphQL API.\n\n",
  })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface UserPoolConfig {
  readonly AppIdClientRegex?: string;
  readonly UserPoolId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string;
  readonly AwsRegion?: string;
  readonly DefaultAction?: string;
}
const UserPoolConfig = Schema.Struct({
  AppIdClientRegex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A regular expression for validating the incoming Amazon Cognito user pool app client ID.",
    }),
  ),
  UserPoolId: Schema.optionalKey(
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
                source: ["UserPoolId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The user pool ID." }),
    ]),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Region in which the user pool was created.",
    }),
  ),
  DefaultAction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.",
    }),
  ),
}).annotate({ identifier: "UserPoolConfig" });
interface LambdaAuthorizerConfig_2 {
  readonly IdentityValidationExpression?: string;
  readonly AuthorizerUri?: string;
  readonly AuthorizerResultTtlInSeconds?: number;
}
const LambdaAuthorizerConfig_2 = Schema.Struct({
  IdentityValidationExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A regular expression for validation of tokens before the Lambda function is called.",
    }),
  ),
  AuthorizerUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the Lambda function to be called for authorization.",
    }),
  ),
  AuthorizerResultTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of seconds a response should be cached for.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({ identifier: "LambdaAuthorizerConfig_2" });
interface CognitoUserPoolConfig_1 {
  readonly AppIdClientRegex?: string;
  readonly UserPoolId?: string;
  readonly AwsRegion?: string;
}
const CognitoUserPoolConfig_1 = Schema.Struct({
  AppIdClientRegex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A regular expression for validating the incoming Amazon Cognito user pool app client ID. ",
    }),
  ),
  UserPoolId: Schema.optionalKey(
    Schema.String.annotate({ description: "The user pool ID" }),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Region in which the user pool was created.",
    }),
  ),
}).annotate({ identifier: "CognitoUserPoolConfig_1" });
interface AdditionalAuthenticationProvider_1 {
  readonly LambdaAuthorizerConfig?: LambdaAuthorizerConfig_2;
  readonly OpenIDConnectConfig?: OpenIDConnectConfig;
  readonly UserPoolConfig?: CognitoUserPoolConfig_1;
  readonly AuthenticationType: string;
}
const AdditionalAuthenticationProvider_1 = Schema.Struct({
  LambdaAuthorizerConfig: Schema.optionalKey(LambdaAuthorizerConfig_2),
  OpenIDConnectConfig: Schema.optionalKey(OpenIDConnectConfig),
  UserPoolConfig: Schema.optionalKey(CognitoUserPoolConfig_1),
  AuthenticationType: Schema.String.annotate({
    description:
      "The authentication type for API key, AWS Identity and Access Management, OIDC, Amazon Cognito user pools, or AWS Lambda.",
  }),
}).annotate({ identifier: "AdditionalAuthenticationProvider_1" });
interface LogConfig_1 {
  readonly ExcludeVerboseContent?: boolean;
  readonly FieldLogLevel: string;
  readonly CloudWatchLogsRoleArn: string;
}
const LogConfig_1 = Schema.Struct({
  ExcludeVerboseContent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.",
    }),
  ),
  FieldLogLevel: Schema.String.annotate({
    description:
      "The field logging level. Values can be NONE, ERROR, INFO, DEBUG, or ALL.",
  }),
  CloudWatchLogsRoleArn: Schema.String.annotate({
    description:
      "The service role that AWS AppSync will assume to publish to Amazon CloudWatch Logs in your account.",
  }),
}).annotate({ identifier: "LogConfig_1" });
interface UserPoolConfig_1 {
  readonly AppIdClientRegex?: string;
  readonly UserPoolId?: string;
  readonly AwsRegion?: string;
  readonly DefaultAction?: string;
}
const UserPoolConfig_1 = Schema.Struct({
  AppIdClientRegex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A regular expression for validating the incoming Amazon Cognito user pool app client ID.",
    }),
  ),
  UserPoolId: Schema.optionalKey(
    Schema.String.annotate({ description: "The user pool ID." }),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Region in which the user pool was created.",
    }),
  ),
  DefaultAction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.",
    }),
  ),
}).annotate({ identifier: "UserPoolConfig_1" });
export interface AWSGraphQLApiProps {
  readonly AdditionalAuthenticationProviders?: globalThis.ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly ApiType?: string;
  readonly AuthenticationType: string;
  readonly EnhancedMetricsConfig?: EnhancedMetricsConfig;
  readonly EnvironmentVariables?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly IntrospectionConfig?: string;
  readonly LambdaAuthorizerConfig?: LambdaAuthorizerConfig_1;
  readonly LogConfig?: LogConfig;
  readonly MergedApiExecutionRoleArn?: string;
  readonly Name: string;
  readonly OpenIDConnectConfig?: OpenIDConnectConfig;
  readonly OwnerContact?: string;
  readonly QueryDepthLimit?: number;
  readonly ResolverCountLimit?: number;
  readonly Tags?: ResourceInputItems;
  readonly UserPoolConfig?: UserPoolConfig;
  readonly Visibility?: string;
  readonly XrayEnabled?: boolean;
}
export const AWSGraphQLApiResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "graphqlapi",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/ApiId"],
});
export const AWSGraphQLApiPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AdditionalAuthenticationProviders: Schema.optionalKey(
      Schema.Array(AdditionalAuthenticationProvider)
        .annotate({
          description:
            "A list of additional authentication providers for the GraphqlApi API.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    ApiType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The value that indicates whether the GraphQL API is a standard API (GRAPHQL) or merged API (MERGED).",
      }),
    ),
    AuthenticationType: Schema.String.annotate({
      description: "Security configuration for your GraphQL API",
    }),
    EnhancedMetricsConfig: Schema.optionalKey(EnhancedMetricsConfig),
    EnvironmentVariables: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp ^[A-Za-z]+\\w*$",
          }),
        ),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "A map containing the list of resources with their properties and environment variables.",
      }),
    ),
    IntrospectionConfig: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Sets the value of the GraphQL API to enable (ENABLED) or disable (DISABLED) introspection. If no value is provided, the introspection configuration will be set to ENABLED by default. This field will produce an error if the operation attempts to use the introspection feature while this field is disabled.",
      }),
    ),
    LambdaAuthorizerConfig: Schema.optionalKey(LambdaAuthorizerConfig_1),
    LogConfig: Schema.optionalKey(LogConfig),
    MergedApiExecutionRoleArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The AWS Identity and Access Management service role ARN for a merged API. ",
      }),
    ),
    Name: Schema.String.annotate({ description: "The API name" }),
    OpenIDConnectConfig: Schema.optionalKey(OpenIDConnectConfig),
    OwnerContact: Schema.optionalKey(
      Schema.String.annotate({
        description: "The owner contact information for an API resource.",
      }),
    ),
    QueryDepthLimit: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum depth a query can have in a single request. Depth refers to the amount of nested levels allowed in the body of query.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    ResolverCountLimit: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of resolvers that can be invoked in a single request.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    UserPoolConfig: Schema.optionalKey(UserPoolConfig),
    Visibility: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Sets the scope of the GraphQL API to public (GLOBAL) or private (PRIVATE). By default, the scope is set to Global if no value is provided.",
      }),
    ),
    XrayEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A flag indicating whether to use AWS X-Ray tracing for this GraphqlApi.\n\n",
      }),
    ),
  }),
  AWSGraphQLApiResourceSchema,
);
export interface AWSGraphQLApiOutputs {
  readonly ApiId?: string;
  readonly Arn?: string;
  readonly GraphQLEndpointArn?: string;
  readonly GraphQLDns?: string;
  readonly GraphQLUrl?: string;
  readonly RealtimeDns?: string;
  readonly RealtimeUrl?: string;
}
export const AWSGraphQLApiOutputsSchema = Schema.Struct({
  ApiId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique AWS AppSync GraphQL API identifier.",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the API key",
    }).check(
      resourcePattern_2.annotate({
        expected: "a string matching the RegExp ^arn:.*",
      }),
    ),
  ),
  GraphQLEndpointArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The GraphQL endpoint ARN." }),
  ),
  GraphQLDns: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The fully qualified domain name (FQDN) of the endpoint URL of your GraphQL API.",
    }),
  ),
  GraphQLUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Endpoint URL of your GraphQL API.",
    }),
  ),
  RealtimeDns: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The fully qualified domain name (FQDN) of the real-time endpoint URL of your GraphQL API.",
    }),
  ),
  RealtimeUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The GraphQL API real-time endpoint URL.",
    }),
  ),
});
export interface AWSGraphQLApiRequest {
  readonly AdditionalAuthenticationProviders?: globalThis.ReadonlyArray<AdditionalAuthenticationProvider_1>;
  readonly ApiType?: string;
  readonly AuthenticationType: string;
  readonly EnhancedMetricsConfig?: EnhancedMetricsConfig;
  readonly EnvironmentVariables?: {
    readonly [x: string]: string;
  };
  readonly IntrospectionConfig?: string;
  readonly LambdaAuthorizerConfig?: LambdaAuthorizerConfig_2;
  readonly LogConfig?: LogConfig_1;
  readonly MergedApiExecutionRoleArn?: string;
  readonly Name: string;
  readonly OpenIDConnectConfig?: OpenIDConnectConfig;
  readonly OwnerContact?: string;
  readonly QueryDepthLimit?: number;
  readonly ResolverCountLimit?: number;
  readonly Tags?: ResourceInputItems;
  readonly UserPoolConfig?: UserPoolConfig_1;
  readonly Visibility?: string;
  readonly XrayEnabled?: boolean;
}
export const AWSGraphQLApiRequestSchema = Schema.Struct({
  AdditionalAuthenticationProviders: Schema.optionalKey(
    Schema.Array(AdditionalAuthenticationProvider_1)
      .annotate({
        description:
          "A list of additional authentication providers for the GraphqlApi API.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  ApiType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value that indicates whether the GraphQL API is a standard API (GRAPHQL) or merged API (MERGED).",
    }),
  ),
  AuthenticationType: Schema.String.annotate({
    description: "Security configuration for your GraphQL API",
  }),
  EnhancedMetricsConfig: Schema.optionalKey(EnhancedMetricsConfig),
  EnvironmentVariables: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp ^[A-Za-z]+\\w*$",
        }),
      ),
      Schema.String,
    ).annotate({
      description:
        "A map containing the list of resources with their properties and environment variables.",
    }),
  ),
  IntrospectionConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Sets the value of the GraphQL API to enable (ENABLED) or disable (DISABLED) introspection. If no value is provided, the introspection configuration will be set to ENABLED by default. This field will produce an error if the operation attempts to use the introspection feature while this field is disabled.",
    }),
  ),
  LambdaAuthorizerConfig: Schema.optionalKey(LambdaAuthorizerConfig_2),
  LogConfig: Schema.optionalKey(LogConfig_1),
  MergedApiExecutionRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Identity and Access Management service role ARN for a merged API. ",
    }),
  ),
  Name: Schema.String.annotate({ description: "The API name" }),
  OpenIDConnectConfig: Schema.optionalKey(OpenIDConnectConfig),
  OwnerContact: Schema.optionalKey(
    Schema.String.annotate({
      description: "The owner contact information for an API resource.",
    }),
  ),
  QueryDepthLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum depth a query can have in a single request. Depth refers to the amount of nested levels allowed in the body of query.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ResolverCountLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of resolvers that can be invoked in a single request.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  UserPoolConfig: Schema.optionalKey(UserPoolConfig_1),
  Visibility: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Sets the scope of the GraphQL API to public (GLOBAL) or private (PRIVATE). By default, the scope is set to Global if no value is provided.",
    }),
  ),
  XrayEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag indicating whether to use AWS X-Ray tracing for this GraphqlApi.\n\n",
    }),
  ),
});
/**
 * The AWSGraphQLApiRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSGraphQLApiRelationshipIssues = [];
export const AWSGraphQLApiResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("graphqlapi"),
});
/**
 * The AWSGraphQLApiResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSGraphQLApiResource<
  Props = AWSGraphQLApiProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "graphqlapi";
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
        service: "appsync",
        resource: "graphqlapi",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiId(): Required<AWSGraphQLApiOutputs>["ApiId"] {
    const value: Required<AWSGraphQLApiOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        Schema.requiredKey(AWSGraphQLApiOutputsSchema.fields.ApiId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSGraphQLApiOutputs>["Arn"] {
    const value: Required<AWSGraphQLApiOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSGraphQLApiOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get GraphQLEndpointArn(): Required<AWSGraphQLApiOutputs>["GraphQLEndpointArn"] {
    const value: Required<AWSGraphQLApiOutputs>["GraphQLEndpointArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "GraphQLEndpointArn",
        Schema.requiredKey(
          AWSGraphQLApiOutputsSchema.fields.GraphQLEndpointArn,
        ),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get GraphQLDns(): Required<AWSGraphQLApiOutputs>["GraphQLDns"] {
    const value: Required<AWSGraphQLApiOutputs>["GraphQLDns"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "GraphQLDns",
        Schema.requiredKey(AWSGraphQLApiOutputsSchema.fields.GraphQLDns),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get GraphQLUrl(): Required<AWSGraphQLApiOutputs>["GraphQLUrl"] {
    const value: Required<AWSGraphQLApiOutputs>["GraphQLUrl"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "GraphQLUrl",
        Schema.requiredKey(AWSGraphQLApiOutputsSchema.fields.GraphQLUrl),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RealtimeDns(): Required<AWSGraphQLApiOutputs>["RealtimeDns"] {
    const value: Required<AWSGraphQLApiOutputs>["RealtimeDns"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RealtimeDns",
        Schema.requiredKey(AWSGraphQLApiOutputsSchema.fields.RealtimeDns),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RealtimeUrl(): Required<AWSGraphQLApiOutputs>["RealtimeUrl"] {
    const value: Required<AWSGraphQLApiOutputs>["RealtimeUrl"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RealtimeUrl",
        Schema.requiredKey(AWSGraphQLApiOutputsSchema.fields.RealtimeUrl),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSGraphQLApiOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSGraphQLApiOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSGraphQLApiDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGraphQLApiResource<Props> {
  const resource: AWSGraphQLApiResource<Props> =
    new AWSGraphQLApiResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSGraphQLApi resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSGraphQLApi = Effect.fn("AWSGraphQLApi")(function* (input: {
  logicalId: string;
  props: AWSGraphQLApiProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSGraphQLApiPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSGraphQLApiResourceTypeSchema, {
    propsSchema: AWSGraphQLApiPropsSchema,
    requestSchema: AWSGraphQLApiRequestSchema,
    outputsSchema: AWSGraphQLApiOutputsSchema,
    props,
  });
  const resource: AWSGraphQLApiResource = createAWSGraphQLApiDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
