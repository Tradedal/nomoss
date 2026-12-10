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

interface DeltaSyncConfig {
  readonly BaseTableTTL: string;
  readonly DeltaSyncTableTTL: string;
  readonly DeltaSyncTableName: string;
}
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
interface DynamoDBConfig {
  readonly TableName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "dynamodb";
        readonly resource: "table";
      }>
    | string;
  readonly DeltaSyncConfig?: DeltaSyncConfig;
  readonly UseCallerCredentials?: boolean;
  readonly AwsRegion: string;
  readonly Versioned?: boolean;
}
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
interface ElasticsearchConfig {
  readonly AwsRegion: string;
  readonly Endpoint: string;
}
const ElasticsearchConfig = Schema.Struct({
  AwsRegion: Schema.String.annotate({ description: "The AWS Region." }),
  Endpoint: Schema.String.annotate({ description: "The endpoint." }),
}).annotate({ identifier: "ElasticsearchConfig" });
interface EventBridgeConfig {
  readonly EventBusArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "eventbus";
      }>
    | string;
}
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
interface AwsIamConfig {
  readonly SigningRegion?: string;
  readonly SigningServiceName?: string;
}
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
interface AuthorizationConfig {
  readonly AuthorizationType: string;
  readonly AwsIamConfig?: AwsIamConfig;
}
const AuthorizationConfig = Schema.Struct({
  AuthorizationType: Schema.String.annotate({
    description: "The authorization type that the HTTP endpoint requires.",
  }),
  AwsIamConfig: Schema.optionalKey(AwsIamConfig),
}).annotate({ identifier: "AuthorizationConfig" });
interface HttpConfig {
  readonly Endpoint:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "s3";
        readonly resource: "bucket";
      }>
    | string;
  readonly AuthorizationConfig?: AuthorizationConfig;
}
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
interface LambdaConfig {
  readonly LambdaFunctionArn:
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
    | string;
}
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
interface OpenSearchServiceConfig {
  readonly AwsRegion: string;
  readonly Endpoint: string;
}
const OpenSearchServiceConfig = Schema.Struct({
  AwsRegion: Schema.String.annotate({ description: "The AWS Region." }),
  Endpoint: Schema.String.annotate({ description: "The endpoint." }),
}).annotate({ identifier: "OpenSearchServiceConfig" });
interface RdsHttpEndpointConfig {
  readonly DatabaseName?: string;
  readonly AwsRegion: string;
  readonly DbClusterIdentifier:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "rds";
        readonly resource: "dbcluster";
      }>
    | string;
  readonly AwsSecretStoreArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "secretsmanager";
        readonly resource: "secret";
      }>
    | string;
  readonly Schema?: string;
}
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
interface RelationalDatabaseConfig {
  readonly RdsHttpEndpointConfig?: RdsHttpEndpointConfig;
  readonly RelationalDatabaseSourceType: string;
}
const RelationalDatabaseConfig = Schema.Struct({
  RdsHttpEndpointConfig: Schema.optionalKey(RdsHttpEndpointConfig),
  RelationalDatabaseSourceType: Schema.String.annotate({
    description: "The type of relational data source.",
  }),
}).annotate({ identifier: "RelationalDatabaseConfig" });
type ResourceInputAlternatives = "DISABLED" | "ENABLED";
const ResourceInputAlternatives = Schema.Literals([
  "DISABLED",
  "ENABLED",
]).annotate({ description: "" });
interface DynamoDBConfig_1 {
  readonly TableName: string;
  readonly DeltaSyncConfig?: DeltaSyncConfig;
  readonly UseCallerCredentials?: boolean;
  readonly AwsRegion: string;
  readonly Versioned?: boolean;
}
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
interface EventBridgeConfig_1 {
  readonly EventBusArn: string;
}
const EventBridgeConfig_1 = Schema.Struct({
  EventBusArn: Schema.String.annotate({
    description: "ARN for the EventBridge bus.",
  }),
}).annotate({ identifier: "EventBridgeConfig_1" });
interface HttpConfig_1 {
  readonly Endpoint: string;
  readonly AuthorizationConfig?: AuthorizationConfig;
}
const HttpConfig_1 = Schema.Struct({
  Endpoint: Schema.String.annotate({ description: "The endpoint." }),
  AuthorizationConfig: Schema.optionalKey(AuthorizationConfig),
}).annotate({ identifier: "HttpConfig_1" });
interface LambdaConfig_1 {
  readonly LambdaFunctionArn: string;
}
const LambdaConfig_1 = Schema.Struct({
  LambdaFunctionArn: Schema.String.annotate({
    description: "The ARN for the Lambda function.",
  }),
}).annotate({ identifier: "LambdaConfig_1" });
interface RdsHttpEndpointConfig_1 {
  readonly DatabaseName?: string;
  readonly AwsRegion: string;
  readonly DbClusterIdentifier: string;
  readonly AwsSecretStoreArn: string;
  readonly Schema?: string;
}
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
interface RelationalDatabaseConfig_1 {
  readonly RdsHttpEndpointConfig?: RdsHttpEndpointConfig_1;
  readonly RelationalDatabaseSourceType: string;
}
const RelationalDatabaseConfig_1 = Schema.Struct({
  RdsHttpEndpointConfig: Schema.optionalKey(RdsHttpEndpointConfig_1),
  RelationalDatabaseSourceType: Schema.String.annotate({
    description: "The type of relational data source.",
  }),
}).annotate({ identifier: "RelationalDatabaseConfig_1" });
export interface AWSDataSourceProps {
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "graphqlapi";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "api";
      }>
    | string;
  readonly Description?: string;
  readonly DynamoDBConfig?: DynamoDBConfig;
  readonly ElasticsearchConfig?: ElasticsearchConfig;
  readonly EventBridgeConfig?: EventBridgeConfig;
  readonly HttpConfig?: HttpConfig;
  readonly LambdaConfig?: LambdaConfig;
  readonly Name: string;
  readonly OpenSearchServiceConfig?: OpenSearchServiceConfig;
  readonly RelationalDatabaseConfig?: RelationalDatabaseConfig;
  readonly ServiceRoleArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly Type: string;
  readonly MetricsConfig?: ResourceInputAlternatives;
}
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
export interface AWSDataSourceOutputs {
  readonly DataSourceArn?: string;
}
export const AWSDataSourceOutputsSchema = Schema.Struct({
  DataSourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the API key, such as arn:aws:appsync:us-east-1:123456789012:apis/graphqlapiid/datasources/datasourcename.",
    }),
  ),
});
export interface AWSDataSourceRequest {
  readonly ApiId: string;
  readonly Description?: string;
  readonly DynamoDBConfig?: DynamoDBConfig_1;
  readonly ElasticsearchConfig?: ElasticsearchConfig;
  readonly EventBridgeConfig?: EventBridgeConfig_1;
  readonly HttpConfig?: HttpConfig_1;
  readonly LambdaConfig?: LambdaConfig_1;
  readonly Name: string;
  readonly OpenSearchServiceConfig?: OpenSearchServiceConfig;
  readonly RelationalDatabaseConfig?: RelationalDatabaseConfig_1;
  readonly ServiceRoleArn?: string;
  readonly Type: string;
  readonly MetricsConfig?: ResourceInputAlternatives;
}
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
/**
 * The AWSDataSourceRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDataSourceRelationshipIssues = [];
export const AWSDataSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("datasource"),
});
/**
 * The AWSDataSourceResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSDataSource resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDataSource = Effect.fn("AWSDataSource")(function* (input: {
  logicalId: string;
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
