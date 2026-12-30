// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:([^:]*):([^:]*):([^:]*):([0-9]{12})?:(.+)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("\\w+:(\\/?\\/?)[^\\s]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^((rcfg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-zA-Z]{8,17}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^s3:\\/\\/.{1,2043}$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:lambda:([a-z]{2}(-gov)?-[a-z]+-\\d{1}):(\\d{12}):function:([a-zA-Z0-9-_.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^https:\\/\\/.*", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([1-9][0-9]{0,4})|([a-zA-Z][a-zA-Z0-9_]{0,47}))$",
    "u",
  ),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^https:\\/\\/[a-zA-Z0-9\\-\\.]+(:[0-9]{1,5})?(\\/.*)?$",
    "u",
  ),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourcegateway\\/rgw-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkresourceassociation\\/)?snra-[0-9a-f]{17}$",
    "u",
  ),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-z][-]?){1,100}-[0-9a-z]{10}$", "u"),
);

const resourcePattern_21 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][-]?){1,100}$", "u"),
);

const resourcePattern_22 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway\\/([0-9a-z][-]?){1,100}-[a-z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_23 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const CredentialProviderType = Schema.Literals([
  "GATEWAY_IAM_ROLE",
  "OAUTH",
  "API_KEY",
  "CALLER_IAM_CREDENTIALS",
  "JWT_PASSTHROUGH",
]).annotate({ identifier: "CredentialProviderType" });

const ResourceInputItems = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
).check(Schema.isMaxLength(100));

const OAuthCustomParameters = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(10).annotate({
    expected: "a value with at most 10 entries",
    identifier: "OAuthCustomParameters",
  }),
);

const OAuthGrantType = Schema.Literals([
  "AUTHORIZATION_CODE",
  "CLIENT_CREDENTIALS",
  "TOKEN_EXCHANGE",
]).annotate({ identifier: "OAuthGrantType" });

const OAuthCredentialProvider = Schema.Struct({
  ProviderArn: Schema.String.check(resourcePattern_2),
  Scopes: ResourceInputItems,
  CustomParameters: Schema.optionalKey(OAuthCustomParameters),
  GrantType: Schema.optionalKey(OAuthGrantType),
  DefaultReturnUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Return URL for OAuth callback.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "OAuthCredentialProvider" });

const ApiKeyCredentialLocation = Schema.Literals([
  "HEADER",
  "QUERY_PARAMETER",
]).annotate({ identifier: "ApiKeyCredentialLocation" });

const ApiKeyCredentialProvider = Schema.Struct({
  ProviderArn: Schema.String.check(resourcePattern_2),
  CredentialParameterName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  CredentialPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  CredentialLocation: Schema.optionalKey(ApiKeyCredentialLocation),
}).annotate({ identifier: "ApiKeyCredentialProvider" });

const ResourceInputProperties = Schema.Struct({
  ApiKeyCredentialProvider: ApiKeyCredentialProvider,
}).annotate({ title: "ApiKeyCredentialProvider" });

const IamCredentialProvider = Schema.Struct({
  Service: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_5,
    ),
  ),
}).annotate({ identifier: "IamCredentialProvider" });

const ResourceInputProperties_1 = Schema.Struct({
  IamCredentialProvider: IamCredentialProvider,
}).annotate({ title: "IamCredentialProvider" });

const CredentialProvider = Schema.Union(
  [
    Schema.Struct({
      OauthCredentialProvider: OAuthCredentialProvider,
    }).annotate({ title: "OauthCredentialProvider" }),
    ResourceInputProperties,
    ResourceInputProperties_1,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CredentialProvider" });

const CredentialProviderConfiguration = Schema.Struct({
  CredentialProviderType: CredentialProviderType,
  CredentialProvider: Schema.optionalKey(CredentialProvider),
}).annotate({ identifier: "CredentialProviderConfiguration" });

const MetadataConfiguration = Schema.Struct({
  AllowedRequestHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
  AllowedQueryParameters: Schema.optionalKey(Schema.Array(Schema.String)),
  AllowedResponseHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "MetadataConfiguration" });

const SelfManagedLatticeResource = Schema.Union(
  [
    Schema.Struct({
      ResourceConfigurationIdentifier: Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_6,
      ),
    }).annotate({ title: "ResourceConfigurationIdentifier" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SelfManagedLatticeResource" });

const EndpointIpAddressType = Schema.Literals(["IPV4", "IPV6"]).annotate({
  identifier: "EndpointIpAddressType",
});

const ManagedVpcResource = Schema.Struct({
  VpcIdentifier: Schema.String.check(resourcePattern_7),
  SubnetIds: Schema.Array(Schema.String.check(resourcePattern_8)).check(
    Schema.isMinLength(1),
  ),
  EndpointIpAddressType: EndpointIpAddressType,
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_9)).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(5),
    ),
  ),
  RoutingDomain: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "ManagedVpcResource" });

const PrivateEndpoint = Schema.Union(
  [
    Schema.Struct({
      SelfManagedLatticeResource: SelfManagedLatticeResource,
    }).annotate({ title: "SelfManagedLatticeResource" }),
    Schema.Struct({ ManagedVpcResource: ManagedVpcResource }).annotate({
      title: "ManagedVpcResource",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PrivateEndpoint" });

const S3Configuration = Schema.Struct({
  Uri: Schema.optionalKey(Schema.String.check(resourcePattern_10)),
  BucketOwnerAccountId: Schema.optionalKey(
    Schema.String.check(resourcePattern_11),
  ),
}).annotate({ identifier: "S3Configuration" });

const ApiSchemaConfiguration = Schema.Union(
  [
    Schema.Struct({ S3: S3Configuration }).annotate({ title: "S3" }),
    Schema.Struct({ InlinePayload: Schema.String }).annotate({
      title: "InlinePayload",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ApiSchemaConfiguration" });

const ResourceInputProperties_2 = Schema.Struct({
  OpenApiSchema: ApiSchemaConfiguration,
}).annotate({ title: "OpenApiSchema" });

const ResourceInputProperties_3 = Schema.Struct({
  SmithyModel: ApiSchemaConfiguration,
}).annotate({ title: "SmithyModel" });

const ResourceInputProperties_4 = Schema.Struct({
  S3: S3Configuration,
}).annotate({ title: "S3" });

const SchemaType = Schema.Literals([
  "string",
  "number",
  "object",
  "array",
  "boolean",
  "integer",
]).annotate({ identifier: "SchemaType" });

const ResourceInputItems_1 = Schema.Array(Schema.String);

const Suspend_ = Schema.suspend(
  (): Schema.Codec<SchemaDefinition_1> => SchemaDefinition_1,
);

const SchemaProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Suspend_,
).annotate({ identifier: "SchemaProperties" });

const SchemaDefinition_1 = Schema.Struct({
  Type: SchemaType,
  Properties: Schema.optionalKey(SchemaProperties),
  Required: Schema.optionalKey(ResourceInputItems_1),
  Items: Schema.optionalKey(Suspend_),
  Description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SchemaDefinition_1" });

const SchemaDefinition = Schema.Struct({
  Type: SchemaType,
  Properties: Schema.optionalKey(SchemaProperties),
  Required: Schema.optionalKey(ResourceInputItems_1),
  Items: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<SchemaDefinition> => SchemaDefinition),
  ),
  Description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SchemaDefinition" });

const SchemaDefinition_2 = Schema.Struct({
  Type: SchemaType,
  Properties: Schema.optionalKey(SchemaProperties),
  Required: Schema.optionalKey(ResourceInputItems_1),
  Items: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<SchemaDefinition> => SchemaDefinition),
  ),
  Description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SchemaDefinition_2" });

const ToolDefinition = Schema.Struct({
  Name: Schema.String,
  Description: Schema.String,
  InputSchema: SchemaDefinition,
  OutputSchema: Schema.optionalKey(SchemaDefinition_2),
}).annotate({ identifier: "ToolDefinition" });

const ToolSchema = Schema.Union(
  [
    ResourceInputProperties_4,
    Schema.Struct({ InlinePayload: Schema.Array(ToolDefinition) }).annotate({
      title: "InlinePayload",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ToolSchema" });

const McpLambdaTargetConfiguration = Schema.Struct({
  LambdaArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(170),
    resourcePattern_12,
  ),
  ToolSchema: ToolSchema,
}).annotate({ identifier: "McpLambdaTargetConfiguration" });

const McpToolSchemaConfiguration = Schema.Union(
  [
    Schema.Struct({ S3: S3Configuration }).annotate({ title: "S3" }),
    Schema.Struct({ InlinePayload: Schema.String }).annotate({
      title: "InlinePayload",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "McpToolSchemaConfiguration" });

const McpServerListingMode = Schema.Literals(["DEFAULT", "DYNAMIC"]).annotate({
  identifier: "McpServerListingMode",
});

const McpServerTargetConfiguration = Schema.Struct({
  Endpoint: Schema.String.check(resourcePattern_13),
  McpToolSchema: Schema.optionalKey(McpToolSchemaConfiguration),
  ListingMode: Schema.optionalKey(McpServerListingMode),
  ResourcePriority: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({ identifier: "McpServerTargetConfiguration" });

const ResourceInputProperties_5 = Schema.Struct({
  McpServer: McpServerTargetConfiguration,
}).annotate({ title: "McpServer" });

const RestApiMethod = Schema.Literals([
  "GET",
  "DELETE",
  "HEAD",
  "OPTIONS",
  "PATCH",
  "PUT",
  "POST",
]).annotate({ identifier: "RestApiMethod" });

const ApiGatewayToolOverride = Schema.Struct({
  Name: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  Path: Schema.String,
  Method: RestApiMethod,
}).annotate({ identifier: "ApiGatewayToolOverride" });

const ApiGatewayToolFilter = Schema.Struct({
  FilterPath: Schema.String,
  Methods: Schema.Array(RestApiMethod),
}).annotate({ identifier: "ApiGatewayToolFilter" });

const ApiGatewayToolConfiguration = Schema.Struct({
  ToolOverrides: Schema.optionalKey(Schema.Array(ApiGatewayToolOverride)),
  ToolFilters: Schema.Array(ApiGatewayToolFilter),
}).annotate({ identifier: "ApiGatewayToolConfiguration" });

const ApiGatewayTargetConfiguration = Schema.Struct({
  RestApiId: Schema.String,
  Stage: Schema.String,
  ApiGatewayToolConfiguration: ApiGatewayToolConfiguration,
}).annotate({ identifier: "ApiGatewayTargetConfiguration" });

const ResourceInputProperties_6 = Schema.Struct({
  ApiGateway: ApiGatewayTargetConfiguration,
}).annotate({ title: "ApiGateway" });

const ConnectorSource = Schema.Struct({
  ConnectorId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "ConnectorSource" });

const ResourceInputItems_2 = Schema.Array(Schema.String).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50),
);

const ConnectorParameterOverride = Schema.Struct({
  Path: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  Visible: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ConnectorParameterOverride" });

const ResourceInputItems_3 = Schema.Array(ConnectorParameterOverride);

const ConnectorConfiguration = Schema.Struct({
  Name: Schema.String.check(Schema.isMaxCodePoints(64), resourcePattern_14),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2000)),
  ),
  ParameterValues: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  ParameterOverrides: Schema.optionalKey(ResourceInputItems_3),
}).annotate({ identifier: "ConnectorConfiguration" });

const ConnectorTargetConfiguration = Schema.Struct({
  Source: ConnectorSource,
  Enabled: Schema.optionalKey(ResourceInputItems_2),
  Configurations: Schema.optionalKey(Schema.Array(ConnectorConfiguration)),
}).annotate({ identifier: "ConnectorTargetConfiguration" });

const McpTargetConfiguration = Schema.Union(
  [
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    Schema.Struct({ Lambda: McpLambdaTargetConfiguration }).annotate({
      title: "Lambda",
    }),
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    Schema.Struct({ Connector: ConnectorTargetConfiguration }).annotate({
      title: "Connector",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "McpTargetConfiguration" });

const HttpApiSchemaConfiguration = Schema.Struct({
  Source: ApiSchemaConfiguration,
}).annotate({ identifier: "HttpApiSchemaConfiguration" });

const RuntimeTargetConfiguration = Schema.Struct({
  Arn: Schema.String.check(resourcePattern_15),
  Qualifier: Schema.optionalKey(Schema.String.check(resourcePattern_16)),
  Schema: Schema.optionalKey(HttpApiSchemaConfiguration),
}).annotate({ identifier: "RuntimeTargetConfiguration" });

const PassthroughProtocolType = Schema.Literals([
  "MCP",
  "A2A",
  "INFERENCE",
  "CUSTOM",
]).annotate({ identifier: "PassthroughProtocolType" });

const StickinessConfiguration = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Timeout: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(86400),
    ),
  ),
}).annotate({ identifier: "StickinessConfiguration" });

const PassthroughTargetConfiguration = Schema.Struct({
  Endpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_17,
  ),
  ProtocolType: PassthroughProtocolType,
  Schema: Schema.optionalKey(HttpApiSchemaConfiguration),
  StickinessConfiguration: Schema.optionalKey(StickinessConfiguration),
}).annotate({ identifier: "PassthroughTargetConfiguration" });

const HttpTargetConfiguration = Schema.Union(
  [
    Schema.Struct({ AgentcoreRuntime: RuntimeTargetConfiguration }).annotate({
      title: "AgentcoreRuntime",
    }),
    Schema.Struct({ Passthrough: PassthroughTargetConfiguration }).annotate({
      title: "Passthrough",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "HttpTargetConfiguration" });

const ResourceInputProperties_7 = Schema.Struct({
  Http: HttpTargetConfiguration,
}).annotate({ title: "Http" });

const TargetConfiguration = Schema.Union(
  [
    Schema.Struct({ Mcp: McpTargetConfiguration }).annotate({ title: "Mcp" }),
    ResourceInputProperties_7,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TargetConfiguration" });

const TargetStatus = Schema.Literals([
  "CREATING",
  "UPDATING",
  "UPDATE_UNSUCCESSFUL",
  "DELETING",
  "READY",
  "FAILED",
  "SYNCHRONIZING",
  "SYNCHRONIZE_UNSUCCESSFUL",
  "CREATE_PENDING_AUTH",
  "UPDATE_PENDING_AUTH",
  "SYNCHRONIZE_PENDING_AUTH",
]).annotate({ identifier: "TargetStatus" });

const ManagedResourceDetails = Schema.Struct({
  Domain: Schema.optionalKey(Schema.String),
  ResourceGatewayArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_18),
  ),
  ResourceAssociationArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_19),
  ),
}).annotate({ identifier: "ManagedResourceDetails" });

const OAuth2AuthorizationData = Schema.Struct({
  AuthorizationUrl: Schema.String.check(Schema.isMinLength(1)),
  UserId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "OAuth2AuthorizationData" });

const AuthorizationData = Schema.Union(
  [
    Schema.Struct({ Oauth2: OAuth2AuthorizationData }).annotate({
      title: "Oauth2",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AuthorizationData" });

const TargetProtocolType = Schema.Literals(["MCP", "HTTP"]).annotate({
  identifier: "TargetProtocolType",
});

const OAuthCustomParameters_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(10).annotate({
    expected: "a value with at most 10 entries",
    identifier: "OAuthCustomParameters_1",
  }),
);

const OAuthCredentialProvider_1 = Schema.Struct({
  ProviderArn: Schema.String.check(resourcePattern_2),
  Scopes: ResourceInputItems,
  CustomParameters: Schema.optionalKey(OAuthCustomParameters_1),
  GrantType: Schema.optionalKey(OAuthGrantType),
  DefaultReturnUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Return URL for OAuth callback.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "OAuthCredentialProvider_1" });

const CredentialProvider_1 = Schema.Union(
  [
    Schema.Struct({
      OauthCredentialProvider: OAuthCredentialProvider_1,
    }).annotate({ title: "OauthCredentialProvider" }),
    ResourceInputProperties,
    ResourceInputProperties_1,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CredentialProvider_1" });

const CredentialProviderConfiguration_1 = Schema.Struct({
  CredentialProviderType: CredentialProviderType,
  CredentialProvider: Schema.optionalKey(CredentialProvider_1),
}).annotate({ identifier: "CredentialProviderConfiguration_1" });

const ToolDefinition_1 = Schema.Struct({
  Name: Schema.String,
  Description: Schema.String,
  InputSchema: SchemaDefinition_1,
  OutputSchema: Schema.optionalKey(SchemaDefinition_1),
}).annotate({ identifier: "ToolDefinition_1" });

const ToolSchema_1 = Schema.Union(
  [
    ResourceInputProperties_4,
    Schema.Struct({ InlinePayload: Schema.Array(ToolDefinition_1) }).annotate({
      title: "InlinePayload",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ToolSchema_1" });

const McpLambdaTargetConfiguration_1 = Schema.Struct({
  LambdaArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(170),
    resourcePattern_12,
  ),
  ToolSchema: ToolSchema_1,
}).annotate({ identifier: "McpLambdaTargetConfiguration_1" });

const ConnectorConfiguration_1 = Schema.Struct({
  Name: Schema.String.check(Schema.isMaxCodePoints(64), resourcePattern_14),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2000)),
  ),
  ParameterValues: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  ParameterOverrides: Schema.optionalKey(ResourceInputItems_3),
}).annotate({ identifier: "ConnectorConfiguration_1" });

const ConnectorTargetConfiguration_1 = Schema.Struct({
  Source: ConnectorSource,
  Enabled: Schema.optionalKey(ResourceInputItems_2),
  Configurations: Schema.optionalKey(Schema.Array(ConnectorConfiguration_1)),
}).annotate({ identifier: "ConnectorTargetConfiguration_1" });

const McpTargetConfiguration_1 = Schema.Union(
  [
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    Schema.Struct({ Lambda: McpLambdaTargetConfiguration_1 }).annotate({
      title: "Lambda",
    }),
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    Schema.Struct({ Connector: ConnectorTargetConfiguration_1 }).annotate({
      title: "Connector",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "McpTargetConfiguration_1" });

const TargetConfiguration_1 = Schema.Union(
  [
    Schema.Struct({ Mcp: McpTargetConfiguration_1 }).annotate({ title: "Mcp" }),
    ResourceInputProperties_7,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TargetConfiguration_1" });

export type AWSGatewayTargetProps = typeof AWSGatewayTargetPropsSchema.Type;

export const AWSGatewayTargetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "gatewaytarget",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GatewayIdentifier"]],
    },
    primaryIdentifier: [
      "/properties/GatewayIdentifier",
      "/properties/TargetId",
    ],
  });

export const AWSGatewayTargetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CredentialProviderConfigurations: Schema.optionalKey(
      Schema.Array(CredentialProviderConfiguration).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(1),
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    GatewayIdentifier: Schema.optionalKey(
      Schema.String.check(resourcePattern_20),
    ),
    MetadataConfiguration: Schema.optionalKey(MetadataConfiguration),
    Name: Schema.optionalKey(Schema.String.check(resourcePattern_21)),
    PrivateEndpoint: Schema.optionalKey(PrivateEndpoint),
    TargetConfiguration: TargetConfiguration,
  }),
  AWSGatewayTargetResourceSchema,
);

export type AWSGatewayTargetOutputs = typeof AWSGatewayTargetOutputsSchema.Type;

export const AWSGatewayTargetOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  GatewayArn: Schema.optionalKey(Schema.String.check(resourcePattern_22)),
  LastSynchronizedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Status: Schema.optionalKey(TargetStatus),
  StatusReasons: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(2048))).check(
      Schema.isMaxLength(100),
    ),
  ),
  TargetId: Schema.optionalKey(Schema.String.check(resourcePattern_23)),
  PrivateEndpointManagedResources: Schema.optionalKey(
    Schema.Array(ManagedResourceDetails),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  AuthorizationData: Schema.optionalKey(AuthorizationData),
  ProtocolType: Schema.optionalKey(TargetProtocolType),
  GatewayIdentifier: Schema.optionalKey(
    Schema.String.check(resourcePattern_20),
  ),
});

export type AWSGatewayTargetRequest = typeof AWSGatewayTargetRequestSchema.Type;

export const AWSGatewayTargetRequestSchema = Schema.Struct({
  CredentialProviderConfigurations: Schema.optionalKey(
    Schema.Array(CredentialProviderConfiguration_1).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  GatewayIdentifier: Schema.optionalKey(
    Schema.String.check(resourcePattern_20),
  ),
  MetadataConfiguration: Schema.optionalKey(MetadataConfiguration),
  Name: Schema.optionalKey(Schema.String.check(resourcePattern_21)),
  PrivateEndpoint: Schema.optionalKey(PrivateEndpoint),
  TargetConfiguration: TargetConfiguration_1,
});

/**
 * The AWSGatewayTargetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGatewayTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("gatewaytarget"),
});

/**
 * The AWSGatewayTargetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGatewayTargetResource<
  Props = AWSGatewayTargetProps,
> extends ResourceDeclaration<
  typeof AWSGatewayTargetResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSGatewayTargetOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The GatewayArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayArn() {
    return this.readOutput(
      "GatewayArn",
      Schema.requiredKey(AWSGatewayTargetOutputsSchema.fields.GatewayArn),
    );
  }
  /**
   * The LastSynchronizedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastSynchronizedAt() {
    return this.readOutput(
      "LastSynchronizedAt",
      Schema.requiredKey(
        AWSGatewayTargetOutputsSchema.fields.LastSynchronizedAt,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSGatewayTargetOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusReasons getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReasons() {
    return this.readOutput(
      "StatusReasons",
      Schema.requiredKey(AWSGatewayTargetOutputsSchema.fields.StatusReasons),
    );
  }
  /**
   * The TargetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetId() {
    return this.readOutput(
      "TargetId",
      Schema.requiredKey(AWSGatewayTargetOutputsSchema.fields.TargetId),
    );
  }
  /**
   * The PrivateEndpointManagedResources getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrivateEndpointManagedResources() {
    return this.readOutput(
      "PrivateEndpointManagedResources",
      Schema.requiredKey(
        AWSGatewayTargetOutputsSchema.fields.PrivateEndpointManagedResources,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSGatewayTargetOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The AuthorizationData getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthorizationData() {
    return this.readOutput(
      "AuthorizationData",
      Schema.requiredKey(
        AWSGatewayTargetOutputsSchema.fields.AuthorizationData,
      ),
    );
  }
  /**
   * The ProtocolType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProtocolType() {
    return this.readOutput(
      "ProtocolType",
      Schema.requiredKey(AWSGatewayTargetOutputsSchema.fields.ProtocolType),
    );
  }
  /**
   * The GatewayIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayIdentifier() {
    return this.readOutput(
      "GatewayIdentifier",
      Schema.requiredKey(
        AWSGatewayTargetOutputsSchema.fields.GatewayIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGatewayTargetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGatewayTargetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGatewayTargetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGatewayTargetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGatewayTargetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGatewayTargetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGatewayTargetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGatewayTargetResource(fields);
}

/**
 * The AWSGatewayTarget function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGatewayTarget = Effect.fn("AWSGatewayTarget")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGatewayTargetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGatewayTargetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGatewayTargetResourceTypeSchema,
      {
        propsSchema: AWSGatewayTargetPropsSchema,
        requestSchema: AWSGatewayTargetRequestSchema,
        outputsSchema: AWSGatewayTargetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGatewayTargetResource =
      createAWSGatewayTargetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

type CredentialProviderType =
  | "GATEWAY_IAM_ROLE"
  | "OAUTH"
  | "API_KEY"
  | "CALLER_IAM_CREDENTIALS"
  | "JWT_PASSTHROUGH";

type ResourceInputItems = globalThis.ReadonlyArray<string>;

type OAuthCustomParameters = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type OAuthGrantType =
  | "AUTHORIZATION_CODE"
  | "CLIENT_CREDENTIALS"
  | "TOKEN_EXCHANGE";

type OAuthCredentialProvider = {
  readonly ProviderArn: string;
  readonly Scopes: ResourceInputItems;
  readonly CustomParameters?: OAuthCustomParameters;
  readonly GrantType?: OAuthGrantType;
  readonly DefaultReturnUrl?: string;
};

type ApiKeyCredentialLocation = "HEADER" | "QUERY_PARAMETER";

type ApiKeyCredentialProvider = {
  readonly ProviderArn: string;
  readonly CredentialParameterName?: string;
  readonly CredentialPrefix?: string;
  readonly CredentialLocation?: ApiKeyCredentialLocation;
};

type ResourceInputProperties = {
  readonly ApiKeyCredentialProvider: ApiKeyCredentialProvider;
};

type IamCredentialProvider = {
  readonly Service: string;
  readonly Region?: string;
};

type ResourceInputProperties_1 = {
  readonly IamCredentialProvider: IamCredentialProvider;
};

type CredentialProvider =
  | {
      readonly OauthCredentialProvider: OAuthCredentialProvider;
    }
  | ResourceInputProperties
  | ResourceInputProperties_1;

type CredentialProviderConfiguration = {
  readonly CredentialProviderType: CredentialProviderType;
  readonly CredentialProvider?: CredentialProvider;
};

type MetadataConfiguration = {
  readonly AllowedRequestHeaders?: globalThis.ReadonlyArray<string>;
  readonly AllowedQueryParameters?: globalThis.ReadonlyArray<string>;
  readonly AllowedResponseHeaders?: globalThis.ReadonlyArray<string>;
};

type SelfManagedLatticeResource = {
  readonly ResourceConfigurationIdentifier: string;
};

type EndpointIpAddressType = "IPV4" | "IPV6";

type ManagedVpcResource = {
  readonly VpcIdentifier: string;
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
  readonly EndpointIpAddressType: EndpointIpAddressType;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly RoutingDomain?: string;
};

type PrivateEndpoint =
  | {
      readonly SelfManagedLatticeResource: SelfManagedLatticeResource;
    }
  | {
      readonly ManagedVpcResource: ManagedVpcResource;
    };

type S3Configuration = {
  readonly Uri?: string;
  readonly BucketOwnerAccountId?: string;
};

type ApiSchemaConfiguration =
  | {
      readonly S3: S3Configuration;
    }
  | {
      readonly InlinePayload: string;
    };

type ResourceInputProperties_2 = {
  readonly OpenApiSchema: ApiSchemaConfiguration;
};

type ResourceInputProperties_3 = {
  readonly SmithyModel: ApiSchemaConfiguration;
};

type ResourceInputProperties_4 = {
  readonly S3: S3Configuration;
};

type SchemaType =
  | "string"
  | "number"
  | "object"
  | "array"
  | "boolean"
  | "integer";

type ResourceInputItems_1 = globalThis.ReadonlyArray<string>;

type Suspend_ = SchemaDefinition_1;

type SchemaProperties = {
  readonly [x: string]: Suspend_;
};

type SchemaDefinition_1 = {
  readonly Type: SchemaType;
  readonly Properties?: SchemaProperties;
  readonly Required?: ResourceInputItems_1;
  readonly Items?: Suspend_;
  readonly Description?: string;
};

type SchemaDefinition = {
  readonly Type: SchemaType;
  readonly Properties?: SchemaProperties;
  readonly Required?: ResourceInputItems_1;
  readonly Items?: SchemaDefinition;
  readonly Description?: string;
};

type SchemaDefinition_2 = {
  readonly Type: SchemaType;
  readonly Properties?: SchemaProperties;
  readonly Required?: ResourceInputItems_1;
  readonly Items?: SchemaDefinition;
  readonly Description?: string;
};

type ToolDefinition = {
  readonly Name: string;
  readonly Description: string;
  readonly InputSchema: SchemaDefinition;
  readonly OutputSchema?: SchemaDefinition_2;
};

type ToolSchema =
  | ResourceInputProperties_4
  | {
      readonly InlinePayload: globalThis.ReadonlyArray<ToolDefinition>;
    };

type McpLambdaTargetConfiguration = {
  readonly LambdaArn: string;
  readonly ToolSchema: ToolSchema;
};

type McpToolSchemaConfiguration =
  | {
      readonly S3: S3Configuration;
    }
  | {
      readonly InlinePayload: string;
    };

type McpServerListingMode = "DEFAULT" | "DYNAMIC";

type McpServerTargetConfiguration = {
  readonly Endpoint: string;
  readonly McpToolSchema?: McpToolSchemaConfiguration;
  readonly ListingMode?: McpServerListingMode;
  readonly ResourcePriority?: number;
};

type ResourceInputProperties_5 = {
  readonly McpServer: McpServerTargetConfiguration;
};

type RestApiMethod =
  | "GET"
  | "DELETE"
  | "HEAD"
  | "OPTIONS"
  | "PATCH"
  | "PUT"
  | "POST";

type ApiGatewayToolOverride = {
  readonly Name: string;
  readonly Description?: string;
  readonly Path: string;
  readonly Method: RestApiMethod;
};

type ApiGatewayToolFilter = {
  readonly FilterPath: string;
  readonly Methods: globalThis.ReadonlyArray<RestApiMethod>;
};

type ApiGatewayToolConfiguration = {
  readonly ToolOverrides?: globalThis.ReadonlyArray<ApiGatewayToolOverride>;
  readonly ToolFilters: globalThis.ReadonlyArray<ApiGatewayToolFilter>;
};

type ApiGatewayTargetConfiguration = {
  readonly RestApiId: string;
  readonly Stage: string;
  readonly ApiGatewayToolConfiguration: ApiGatewayToolConfiguration;
};

type ResourceInputProperties_6 = {
  readonly ApiGateway: ApiGatewayTargetConfiguration;
};

type ConnectorSource = {
  readonly ConnectorId: string;
};

type ResourceInputItems_2 = globalThis.ReadonlyArray<string>;

type ConnectorParameterOverride = {
  readonly Path: string;
  readonly Description?: string;
  readonly Visible?: boolean;
};

type ResourceInputItems_3 =
  globalThis.ReadonlyArray<ConnectorParameterOverride>;

type ConnectorConfiguration = {
  readonly Name: string;
  readonly Description?: string;
  readonly ParameterValues?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly ParameterOverrides?: ResourceInputItems_3;
};

type ConnectorTargetConfiguration = {
  readonly Source: ConnectorSource;
  readonly Enabled?: ResourceInputItems_2;
  readonly Configurations?: globalThis.ReadonlyArray<ConnectorConfiguration>;
};

type McpTargetConfiguration =
  | ResourceInputProperties_2
  | ResourceInputProperties_3
  | {
      readonly Lambda: McpLambdaTargetConfiguration;
    }
  | ResourceInputProperties_5
  | ResourceInputProperties_6
  | {
      readonly Connector: ConnectorTargetConfiguration;
    };

type HttpApiSchemaConfiguration = {
  readonly Source: ApiSchemaConfiguration;
};

type RuntimeTargetConfiguration = {
  readonly Arn: string;
  readonly Qualifier?: string;
  readonly Schema?: HttpApiSchemaConfiguration;
};

type PassthroughProtocolType = "MCP" | "A2A" | "INFERENCE" | "CUSTOM";

type StickinessConfiguration = {
  readonly Identifier: string;
  readonly Timeout?: number;
};

type PassthroughTargetConfiguration = {
  readonly Endpoint: string;
  readonly ProtocolType: PassthroughProtocolType;
  readonly Schema?: HttpApiSchemaConfiguration;
  readonly StickinessConfiguration?: StickinessConfiguration;
};

type HttpTargetConfiguration =
  | {
      readonly AgentcoreRuntime: RuntimeTargetConfiguration;
    }
  | {
      readonly Passthrough: PassthroughTargetConfiguration;
    };

type ResourceInputProperties_7 = {
  readonly Http: HttpTargetConfiguration;
};

type TargetConfiguration =
  | {
      readonly Mcp: McpTargetConfiguration;
    }
  | ResourceInputProperties_7;

type TargetStatus =
  | "CREATING"
  | "UPDATING"
  | "UPDATE_UNSUCCESSFUL"
  | "DELETING"
  | "READY"
  | "FAILED"
  | "SYNCHRONIZING"
  | "SYNCHRONIZE_UNSUCCESSFUL"
  | "CREATE_PENDING_AUTH"
  | "UPDATE_PENDING_AUTH"
  | "SYNCHRONIZE_PENDING_AUTH";

type ManagedResourceDetails = {
  readonly Domain?: string;
  readonly ResourceGatewayArn?: string;
  readonly ResourceAssociationArn?: string;
};

type OAuth2AuthorizationData = {
  readonly AuthorizationUrl: string;
  readonly UserId?: string;
};

type AuthorizationData = {
  readonly Oauth2: OAuth2AuthorizationData;
};

type TargetProtocolType = "MCP" | "HTTP";

type OAuthCustomParameters_1 = {
  readonly [x: string]: string;
};

type OAuthCredentialProvider_1 = {
  readonly ProviderArn: string;
  readonly Scopes: ResourceInputItems;
  readonly CustomParameters?: OAuthCustomParameters_1;
  readonly GrantType?: OAuthGrantType;
  readonly DefaultReturnUrl?: string;
};

type CredentialProvider_1 =
  | {
      readonly OauthCredentialProvider: OAuthCredentialProvider_1;
    }
  | ResourceInputProperties
  | ResourceInputProperties_1;

type CredentialProviderConfiguration_1 = {
  readonly CredentialProviderType: CredentialProviderType;
  readonly CredentialProvider?: CredentialProvider_1;
};

type ToolDefinition_1 = {
  readonly Name: string;
  readonly Description: string;
  readonly InputSchema: SchemaDefinition_1;
  readonly OutputSchema?: SchemaDefinition_1;
};

type ToolSchema_1 =
  | ResourceInputProperties_4
  | {
      readonly InlinePayload: globalThis.ReadonlyArray<ToolDefinition_1>;
    };

type McpLambdaTargetConfiguration_1 = {
  readonly LambdaArn: string;
  readonly ToolSchema: ToolSchema_1;
};

type ConnectorConfiguration_1 = {
  readonly Name: string;
  readonly Description?: string;
  readonly ParameterValues?: {
    readonly [x: string]: Schema.Json;
  };
  readonly ParameterOverrides?: ResourceInputItems_3;
};

type ConnectorTargetConfiguration_1 = {
  readonly Source: ConnectorSource;
  readonly Enabled?: ResourceInputItems_2;
  readonly Configurations?: globalThis.ReadonlyArray<ConnectorConfiguration_1>;
};

type McpTargetConfiguration_1 =
  | ResourceInputProperties_2
  | ResourceInputProperties_3
  | {
      readonly Lambda: McpLambdaTargetConfiguration_1;
    }
  | ResourceInputProperties_5
  | ResourceInputProperties_6
  | {
      readonly Connector: ConnectorTargetConfiguration_1;
    };

type TargetConfiguration_1 =
  | {
      readonly Mcp: McpTargetConfiguration_1;
    }
  | ResourceInputProperties_7;
