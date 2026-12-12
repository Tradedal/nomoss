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
  new globalThis.RegExp("^[A-Za-z]+\\w*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*", "u"),
);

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
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "LambdaAuthorizerConfig" });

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
    }).check(Schema.isFinite()),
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
    }).check(Schema.isFinite()),
  ),
}).annotate({ identifier: "OpenIDConnectConfig" });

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

const AdditionalAuthenticationProvider = Schema.Struct({
  LambdaAuthorizerConfig: Schema.optionalKey(LambdaAuthorizerConfig),
  OpenIDConnectConfig: Schema.optionalKey(OpenIDConnectConfig),
  UserPoolConfig: Schema.optionalKey(CognitoUserPoolConfig),
  AuthenticationType: Schema.String.annotate({
    description:
      "The authentication type for API key, AWS Identity and Access Management, OIDC, Amazon Cognito user pools, or AWS Lambda.",
  }),
}).annotate({ identifier: "AdditionalAuthenticationProvider" });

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
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "LambdaAuthorizerConfig_1" });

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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "An arbitrary set of tags (key-value pairs) for this GraphQL API.\n\n",
  })
  .check(Schema.isUnique());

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
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "LambdaAuthorizerConfig_2" });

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

const AdditionalAuthenticationProvider_1 = Schema.Struct({
  LambdaAuthorizerConfig: Schema.optionalKey(LambdaAuthorizerConfig_2),
  OpenIDConnectConfig: Schema.optionalKey(OpenIDConnectConfig),
  UserPoolConfig: Schema.optionalKey(CognitoUserPoolConfig_1),
  AuthenticationType: Schema.String.annotate({
    description:
      "The authentication type for API key, AWS Identity and Access Management, OIDC, Amazon Cognito user pools, or AWS Lambda.",
  }),
}).annotate({ identifier: "AdditionalAuthenticationProvider_1" });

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

export type AWSGraphQLApiProps = typeof AWSGraphQLApiPropsSchema.Type;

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
        .check(Schema.isUnique()),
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
        Schema.String.check(resourcePattern_1),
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
      }).check(Schema.isInt()),
    ),
    ResolverCountLimit: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of resolvers that can be invoked in a single request.",
      }).check(Schema.isInt()),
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

export type AWSGraphQLApiOutputs = typeof AWSGraphQLApiOutputsSchema.Type;

export const AWSGraphQLApiOutputsSchema = Schema.Struct({
  ApiId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique AWS AppSync GraphQL API identifier.",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the API key",
    }).check(resourcePattern_2),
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

export type AWSGraphQLApiRequest = typeof AWSGraphQLApiRequestSchema.Type;

export const AWSGraphQLApiRequestSchema = Schema.Struct({
  AdditionalAuthenticationProviders: Schema.optionalKey(
    Schema.Array(AdditionalAuthenticationProvider_1)
      .annotate({
        description:
          "A list of additional authentication providers for the GraphqlApi API.",
      })
      .check(Schema.isUnique()),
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
      Schema.String.check(resourcePattern_1),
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
    }).check(Schema.isInt()),
  ),
  ResolverCountLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of resolvers that can be invoked in a single request.",
    }).check(Schema.isInt()),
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

export const AWSGraphQLApiResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("graphqlapi"),
});

/**
 * The AWSGraphQLApiResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The ApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The GraphQLEndpointArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The GraphQLDns getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The GraphQLUrl getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The RealtimeDns getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The RealtimeUrl getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSGraphQLApiDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSGraphQLApi = Effect.fn("AWSGraphQLApi")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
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
    retainOnDelete: input.retainOnDelete,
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
