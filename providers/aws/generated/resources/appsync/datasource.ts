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

const DeltaSyncConfig = Schema.Struct({
  BaseTableTTL: Schema.String.annotate({
    description:
      "The number of minutes that an Item is stored in the data source.",
  }),
  DeltaSyncTableTTL: Schema.String.annotate({
    description:
      "The number of minutes that a Delta Sync log entry is stored in the Delta Sync table.",
  }),
  DeltaSyncTableName: Schema.String.annotate({
    description: "The Delta Sync table name.",
  }),
}).annotate({ identifier: "DeltaSyncConfig" });

const DynamoDBConfig = Schema.Struct({
  TableName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("dynamodb"),
          resource: Schema.Literal("table"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TableName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({ description: "The table name." }),
  ]),
  DeltaSyncConfig: Schema.optionalKey(DeltaSyncConfig),
  UseCallerCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to TRUE to use AWS Identity and Access Management with this data source.",
    }),
  ),
  AwsRegion: Schema.String.annotate({ description: "The AWS Region." }),
  Versioned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to TRUE to use Conflict Detection and Resolution with this data source.",
    }),
  ),
}).annotate({ identifier: "DynamoDBConfig" });

const ElasticsearchConfig = Schema.Struct({
  AwsRegion: Schema.String.annotate({ description: "The AWS Region." }),
  Endpoint: Schema.String.annotate({ description: "The endpoint." }),
}).annotate({ identifier: "ElasticsearchConfig" });

const EventBridgeConfig = Schema.Struct({
  EventBusArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("events"),
          resource: Schema.Literal("eventbus"),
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
    Schema.String.annotate({ description: "ARN for the EventBridge bus." }),
  ]),
}).annotate({ identifier: "EventBridgeConfig" });

const AwsIamConfig = Schema.Struct({
  SigningRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The signing Region for AWS Identity and Access Management authorization.",
    }),
  ),
  SigningServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The signing service name for AWS Identity and Access Management authorization.",
    }),
  ),
}).annotate({ identifier: "AwsIamConfig" });

const AuthorizationConfig = Schema.Struct({
  AuthorizationType: Schema.String.annotate({
    description: "The authorization type that the HTTP endpoint requires.",
  }),
  AwsIamConfig: Schema.optionalKey(AwsIamConfig),
}).annotate({ identifier: "AuthorizationConfig" });

const HttpConfig = Schema.Struct({
  Endpoint: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({ description: "The endpoint." }),
  ]),
  AuthorizationConfig: Schema.optionalKey(AuthorizationConfig),
}).annotate({ identifier: "HttpConfig" });

const LambdaConfig = Schema.Struct({
  LambdaFunctionArn: Schema.Union([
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
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({ description: "The ARN for the Lambda function." }),
  ]),
}).annotate({ identifier: "LambdaConfig" });

const OpenSearchServiceConfig = Schema.Struct({
  AwsRegion: Schema.String.annotate({ description: "The AWS Region." }),
  Endpoint: Schema.String.annotate({ description: "The endpoint." }),
}).annotate({ identifier: "OpenSearchServiceConfig" });

const RdsHttpEndpointConfig = Schema.Struct({
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({ description: "Logical database name." }),
  ),
  AwsRegion: Schema.String.annotate({
    description: "AWS Region for RDS HTTP endpoint.",
  }),
  DbClusterIdentifier: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("rds"),
          resource: Schema.Literal("dbcluster"),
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
      description: "Amazon RDS cluster Amazon Resource Name (ARN).",
    }),
  ]),
  AwsSecretStoreArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("secretsmanager"),
          resource: Schema.Literal("secret"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The ARN for database credentials stored in AWS Secrets Manager.",
    }),
  ]),
  Schema: Schema.optionalKey(
    Schema.String.annotate({ description: "Logical schema name." }),
  ),
}).annotate({ identifier: "RdsHttpEndpointConfig" });

const RelationalDatabaseConfig = Schema.Struct({
  RdsHttpEndpointConfig: Schema.optionalKey(RdsHttpEndpointConfig),
  RelationalDatabaseSourceType: Schema.String.annotate({
    description: "The type of relational data source.",
  }),
}).annotate({ identifier: "RelationalDatabaseConfig" });

const ResourceInputAlternatives = Schema.Literals([
  "DISABLED",
  "ENABLED",
]).annotate({ description: "" });

const DynamoDBConfig_1 = Schema.Struct({
  TableName: Schema.String.annotate({ description: "The table name." }),
  DeltaSyncConfig: Schema.optionalKey(DeltaSyncConfig),
  UseCallerCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to TRUE to use AWS Identity and Access Management with this data source.",
    }),
  ),
  AwsRegion: Schema.String.annotate({ description: "The AWS Region." }),
  Versioned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to TRUE to use Conflict Detection and Resolution with this data source.",
    }),
  ),
}).annotate({ identifier: "DynamoDBConfig_1" });

const EventBridgeConfig_1 = Schema.Struct({
  EventBusArn: Schema.String.annotate({
    description: "ARN for the EventBridge bus.",
  }),
}).annotate({ identifier: "EventBridgeConfig_1" });

const HttpConfig_1 = Schema.Struct({
  Endpoint: Schema.String.annotate({ description: "The endpoint." }),
  AuthorizationConfig: Schema.optionalKey(AuthorizationConfig),
}).annotate({ identifier: "HttpConfig_1" });

const LambdaConfig_1 = Schema.Struct({
  LambdaFunctionArn: Schema.String.annotate({
    description: "The ARN for the Lambda function.",
  }),
}).annotate({ identifier: "LambdaConfig_1" });

const RdsHttpEndpointConfig_1 = Schema.Struct({
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({ description: "Logical database name." }),
  ),
  AwsRegion: Schema.String.annotate({
    description: "AWS Region for RDS HTTP endpoint.",
  }),
  DbClusterIdentifier: Schema.String.annotate({
    description: "Amazon RDS cluster Amazon Resource Name (ARN).",
  }),
  AwsSecretStoreArn: Schema.String.annotate({
    description:
      "The ARN for database credentials stored in AWS Secrets Manager.",
  }),
  Schema: Schema.optionalKey(
    Schema.String.annotate({ description: "Logical schema name." }),
  ),
}).annotate({ identifier: "RdsHttpEndpointConfig_1" });

const RelationalDatabaseConfig_1 = Schema.Struct({
  RdsHttpEndpointConfig: Schema.optionalKey(RdsHttpEndpointConfig_1),
  RelationalDatabaseSourceType: Schema.String.annotate({
    description: "The type of relational data source.",
  }),
}).annotate({ identifier: "RelationalDatabaseConfig_1" });

export type AWSDataSourceProps = typeof AWSDataSourcePropsSchema.Type;

export const AWSDataSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "datasource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"], ["Name"]],
  },
  primaryIdentifier: ["/properties/DataSourceArn"],
});

export const AWSDataSourcePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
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
      Schema.String.annotate({
        description:
          "Unique AWS AppSync GraphQL API identifier where this data source will be created.",
      }),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the data source.",
      }),
    ),
    DynamoDBConfig: Schema.optionalKey(DynamoDBConfig),
    ElasticsearchConfig: Schema.optionalKey(ElasticsearchConfig),
    EventBridgeConfig: Schema.optionalKey(EventBridgeConfig),
    HttpConfig: Schema.optionalKey(HttpConfig),
    LambdaConfig: Schema.optionalKey(LambdaConfig),
    Name: Schema.String.annotate({
      description:
        "Friendly name for you to identify your AppSync data source after creation.",
    }),
    OpenSearchServiceConfig: Schema.optionalKey(OpenSearchServiceConfig),
    RelationalDatabaseConfig: Schema.optionalKey(RelationalDatabaseConfig),
    ServiceRoleArn: Schema.optionalKey(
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
        Schema.String.annotate({
          description:
            "The AWS Identity and Access Management service role ARN for the data source. The system assumes this role when accessing the data source.",
        }),
      ]),
    ),
    Type: Schema.String.annotate({
      description: "The type of the data source.",
    }),
    MetricsConfig: Schema.optionalKey(ResourceInputAlternatives),
  }),
  AWSDataSourceResourceSchema,
);

export type AWSDataSourceOutputs = typeof AWSDataSourceOutputsSchema.Type;

export const AWSDataSourceOutputsSchema = Schema.Struct({
  DataSourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the API key, such as arn:aws:appsync:us-east-1:123456789012:apis/graphqlapiid/datasources/datasourcename.",
    }),
  ),
});

export type AWSDataSourceRequest = typeof AWSDataSourceRequestSchema.Type;

export const AWSDataSourceRequestSchema = Schema.Struct({
  ApiId: Schema.String.annotate({
    description:
      "Unique AWS AppSync GraphQL API identifier where this data source will be created.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the data source.",
    }),
  ),
  DynamoDBConfig: Schema.optionalKey(DynamoDBConfig_1),
  ElasticsearchConfig: Schema.optionalKey(ElasticsearchConfig),
  EventBridgeConfig: Schema.optionalKey(EventBridgeConfig_1),
  HttpConfig: Schema.optionalKey(HttpConfig_1),
  LambdaConfig: Schema.optionalKey(LambdaConfig_1),
  Name: Schema.String.annotate({
    description:
      "Friendly name for you to identify your AppSync data source after creation.",
  }),
  OpenSearchServiceConfig: Schema.optionalKey(OpenSearchServiceConfig),
  RelationalDatabaseConfig: Schema.optionalKey(RelationalDatabaseConfig_1),
  ServiceRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Identity and Access Management service role ARN for the data source. The system assumes this role when accessing the data source.",
    }),
  ),
  Type: Schema.String.annotate({ description: "The type of the data source." }),
  MetricsConfig: Schema.optionalKey(ResourceInputAlternatives),
});

export const AWSDataSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("datasource"),
});

/**
 * The AWSDataSourceResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSDataSourceResource<
  Props = AWSDataSourceProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "datasource";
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
        resource: "datasource",
      },
    });
  }
  /**
   * The DataSourceArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DataSourceArn(): Required<AWSDataSourceOutputs>["DataSourceArn"] {
    const value: Required<AWSDataSourceOutputs>["DataSourceArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DataSourceArn",
        Schema.requiredKey(AWSDataSourceOutputsSchema.fields.DataSourceArn),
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
  output<Name extends keyof typeof AWSDataSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDataSourceOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSDataSourceDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSDataSourceDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataSourceResource<Props> {
  const resource: AWSDataSourceResource<Props> =
    new AWSDataSourceResource<Props>(key, props, binding);
  return resource;
}

export const AWSDataSource = Effect.fn("AWSDataSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSDataSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSDataSourcePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSDataSourceResourceTypeSchema, {
    propsSchema: AWSDataSourcePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSDataSourceRequestSchema,
    outputsSchema: AWSDataSourceOutputsSchema,
    props,
  });
  const resource: AWSDataSourceResource = createAWSDataSourceDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
