// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("\\S+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:iam:.*:[0-9]+:.*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(https?):\\/\\/[-a-zA-Z0-9+&amp;@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&amp;@#/%=~_|]",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\d{3}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[/\\w]*", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\w/!@#+=.-]*", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[\\w]{1,256}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[\\w]{1,128}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:secretsmanager:.*:[0-9]+:.*", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^[A-Za-z0-9-_=]+\\.[A-Za-z0-9-_=]+\\.[A-Za-z0-9-_.+/=]*$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("[\\w!@#.-]+", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("[\\w/!@#+=.-]+", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:kms:.*:[0-9]+:.*", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:appflow:.*:[0-9]+:.*", "u"),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:.*:.*:[0-9]+:.*", "u"),
);

const ConnectorType = Schema.Literals([
  "Salesforce",
  "Pardot",
  "Singular",
  "Slack",
  "Redshift",
  "Marketo",
  "Googleanalytics",
  "Zendesk",
  "Servicenow",
  "SAPOData",
  "Datadog",
  "Trendmicro",
  "Snowflake",
  "Dynatrace",
  "Infornexus",
  "Amplitude",
  "Veeva",
  "CustomConnector",
]).annotate({ identifier: "ConnectorType" });

const ResourceInputAlternatives = Schema.Literals([
  "Public",
  "Private",
]).annotate({
  description:
    "Mode in which data transfer should be enabled. Private connection mode is currently enabled for Salesforce, Snowflake, Trendmicro and Singular",
});

const InstanceUrl = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "InstanceUrl",
  }),
);

const DatadogConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "DatadogConnectorProfileProperties" });

const DynatraceConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "DynatraceConnectorProfileProperties" });

const InforNexusConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "InforNexusConnectorProfileProperties" });

const MarketoConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "MarketoConnectorProfileProperties" });

const DatabaseUrl = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "DatabaseUrl",
  }),
);

const BucketName = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "BucketName",
  }),
);

const BucketPrefix = Schema.String.check(
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "BucketPrefix",
  }),
);

const RoleArn = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp arn:aws:iam:.*:[0-9]+:.*",
    identifier: "RoleArn",
  }),
);

const DataApiRoleArn = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp arn:aws:iam:.*:[0-9]+:.*",
    identifier: "DataApiRoleArn",
  }),
);

const ClusterIdentifier = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "ClusterIdentifier",
  }),
);

const WorkgroupName = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "WorkgroupName",
  }),
);

const DatabaseName = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "DatabaseName",
  }),
);

const RedshiftConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({
    DatabaseUrl: Schema.optionalKey(DatabaseUrl),
    BucketName: BucketName,
    BucketPrefix: Schema.optionalKey(BucketPrefix),
    RoleArn: RoleArn,
    IsRedshiftServerless: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If Amazon AppFlow will connect to Amazon Redshift Serverless or Amazon Redshift cluster.",
      }),
    ),
    DataApiRoleArn: Schema.optionalKey(DataApiRoleArn),
    ClusterIdentifier: Schema.optionalKey(ClusterIdentifier),
    WorkgroupName: Schema.optionalKey(WorkgroupName),
    DatabaseName: Schema.optionalKey(DatabaseName),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "RedshiftConnectorProfileProperties" });

const ApplicationHostUrl = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^(https?):\\/\\/[-a-zA-Z0-9+&amp;@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&amp;@#/%=~_|]",
    identifier: "ApplicationHostUrl",
  }),
);

const ApplicationServicePath = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "ApplicationServicePath",
  }),
);

const PortNumber = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(65535).annotate({
    expected: "a value less than or equal to 65535",
    identifier: "PortNumber",
  }),
);

const ClientNumber = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(3),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^\\d{3}$",
    identifier: "ClientNumber",
  }),
);

const LogonLanguage = Schema.String.check(
  Schema.isMaxCodePoints(2),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_]*$",
    identifier: "LogonLanguage",
  }),
);

const PrivateLinkServiceName = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "PrivateLinkServiceName",
  }),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_6),
).check(Schema.isUnique());

const OAuthProperties = Schema.StructWithRest(
  Schema.Struct({
    AuthCodeUrl: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
    ),
    TokenUrl: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
    ),
    OAuthScopes: Schema.optionalKey(ResourceInputItems),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "OAuthProperties" });

const SAPODataConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({
    ApplicationHostUrl: Schema.optionalKey(ApplicationHostUrl),
    ApplicationServicePath: Schema.optionalKey(ApplicationServicePath),
    PortNumber: Schema.optionalKey(PortNumber),
    ClientNumber: Schema.optionalKey(ClientNumber),
    LogonLanguage: Schema.optionalKey(LogonLanguage),
    PrivateLinkServiceName: Schema.optionalKey(PrivateLinkServiceName),
    OAuthProperties: Schema.optionalKey(OAuthProperties),
    DisableSSO: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If you set this parameter to true, Amazon AppFlow bypasses the single sign-on (SSO) settings in your SAP account when it accesses your SAP OData instance.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SAPODataConnectorProfileProperties" });

const SalesforceConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({
    InstanceUrl: Schema.optionalKey(InstanceUrl),
    isSandboxEnvironment: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the connector profile applies to a sandbox or production environment",
      }),
    ),
    usePrivateLinkForMetadataAndAuthorization: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to make Metadata And Authorization calls over Pivate Network",
      }),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SalesforceConnectorProfileProperties" });

const BusinessUnitId = Schema.String.check(
  Schema.isMaxCodePoints(18),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "BusinessUnitId",
  }),
);

const PardotConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({
    InstanceUrl: Schema.optionalKey(InstanceUrl),
    IsSandboxEnvironment: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the connector profile applies to a demo or production environment",
      }),
    ),
    BusinessUnitId: BusinessUnitId,
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "PardotConnectorProfileProperties" });

const ServiceNowConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "ServiceNowConnectorProfileProperties" });

const SlackConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SlackConnectorProfileProperties" });

const Warehouse = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_7.annotate({
    expected: "a string matching the RegExp [\\s\\w/!@#+=.-]*",
    identifier: "Warehouse",
  }),
);

const Stage = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "Stage",
  }),
);

const AccountName = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "AccountName",
  }),
);

const Region = Schema.String.check(
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "Region",
  }),
);

const SnowflakeConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({
    Warehouse: Warehouse,
    Stage: Stage,
    BucketName: BucketName,
    BucketPrefix: Schema.optionalKey(BucketPrefix),
    PrivateLinkServiceName: Schema.optionalKey(PrivateLinkServiceName),
    AccountName: Schema.optionalKey(AccountName),
    Region: Schema.optionalKey(Region),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SnowflakeConnectorProfileProperties" });

const VeevaConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "VeevaConnectorProfileProperties" });

const ZendeskConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "ZendeskConnectorProfileProperties" });

const ProfileProperties = Schema.Record(
  Schema.String.check(resourcePattern_8),
  Schema.Union([
    Schema.String.annotate({
      description: "A string containing the value for the property",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "A string containing the value for the property",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_1,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map for properties for custom connector.",
  identifier: "ProfileProperties",
});

const OAuth2GrantType = Schema.Literals([
  "CLIENT_CREDENTIALS",
  "AUTHORIZATION_CODE",
  "JWT_BEARER",
]).annotate({ identifier: "OAuth2GrantType" });

const TokenUrlCustomProperties = Schema.Record(
  Schema.String.check(resourcePattern_9),
  Schema.Union([
    Schema.String.annotate({
      description: "A string containing the value for the property",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "A string containing the value for the property",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_1,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map for properties for custom connector Token Url.",
  identifier: "TokenUrlCustomProperties",
});

const OAuth2Properties = Schema.Struct({
  TokenUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  OAuth2GrantType: Schema.optionalKey(OAuth2GrantType),
  TokenUrlCustomProperties: Schema.optionalKey(TokenUrlCustomProperties),
}).annotate({ identifier: "OAuth2Properties" });

const CustomConnectorProfileProperties = Schema.Struct({
  ProfileProperties: Schema.optionalKey(ProfileProperties),
  OAuth2Properties: Schema.optionalKey(OAuth2Properties),
}).annotate({ identifier: "CustomConnectorProfileProperties" });

const ConnectorProfileProperties = Schema.StructWithRest(
  Schema.Struct({
    Datadog: Schema.optionalKey(DatadogConnectorProfileProperties),
    Dynatrace: Schema.optionalKey(DynatraceConnectorProfileProperties),
    InforNexus: Schema.optionalKey(InforNexusConnectorProfileProperties),
    Marketo: Schema.optionalKey(MarketoConnectorProfileProperties),
    Redshift: Schema.optionalKey(RedshiftConnectorProfileProperties),
    SAPOData: Schema.optionalKey(SAPODataConnectorProfileProperties),
    Salesforce: Schema.optionalKey(SalesforceConnectorProfileProperties),
    Pardot: Schema.optionalKey(PardotConnectorProfileProperties),
    ServiceNow: Schema.optionalKey(ServiceNowConnectorProfileProperties),
    Slack: Schema.optionalKey(SlackConnectorProfileProperties),
    Snowflake: Schema.optionalKey(SnowflakeConnectorProfileProperties),
    Veeva: Schema.optionalKey(VeevaConnectorProfileProperties),
    Zendesk: Schema.optionalKey(ZendeskConnectorProfileProperties),
    CustomConnector: Schema.optionalKey(CustomConnectorProfileProperties),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Connector specific properties needed to create connector profile - currently not needed for Amplitude, Trendmicro, Googleanalytics and Singular",
  identifier: "ConnectorProfileProperties",
});

const ApiKey = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "ApiKey",
  }),
);

const SecretKey = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "SecretKey",
  }),
);

const AmplitudeConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({ ApiKey: ApiKey, SecretKey: SecretKey }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "AmplitudeConnectorProfileCredentials" });

const ApplicationKey = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "ApplicationKey",
  }),
);

const DatadogConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({ ApiKey: ApiKey, ApplicationKey: ApplicationKey }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "DatadogConnectorProfileCredentials" });

const ApiToken = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "ApiToken",
  }),
);

const DynatraceConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({ ApiToken: ApiToken }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "DynatraceConnectorProfileCredentials" });

const ClientId = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "ClientId",
  }),
);

const ClientSecret = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "ClientSecret",
  }),
);

const AccessToken = Schema.String.check(
  Schema.isMaxCodePoints(4096),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "AccessToken",
  }),
);

const RefreshToken = Schema.String.check(
  Schema.isMaxCodePoints(4096),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "RefreshToken",
  }),
);

const ConnectorOAuthRequest = Schema.StructWithRest(
  Schema.Struct({
    AuthCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The code provided by the connector when it has been authenticated via the connected app.",
      }),
    ),
    RedirectUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to which the authentication server redirects the browser after authorization has been\ngranted.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "ConnectorOAuthRequest" });

const GoogleAnalyticsConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    ClientId: ClientId,
    ClientSecret: ClientSecret,
    AccessToken: Schema.optionalKey(AccessToken),
    RefreshToken: Schema.optionalKey(RefreshToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "GoogleAnalyticsConnectorProfileCredentials" });

const AccessKeyId = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "AccessKeyId",
  }),
);

const Username = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "Username",
  }),
);

const Key = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "Key",
  }),
);

const InforNexusConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    AccessKeyId: AccessKeyId,
    UserId: Username,
    SecretAccessKey: Key,
    Datakey: Key,
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "InforNexusConnectorProfileCredentials" });

const MarketoConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    ClientId: ClientId,
    ClientSecret: ClientSecret,
    AccessToken: Schema.optionalKey(AccessToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "MarketoConnectorProfileCredentials" });

const Password = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "Password",
  }),
);

const RedshiftConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    Username: Schema.optionalKey(Username),
    Password: Schema.optionalKey(Password),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "RedshiftConnectorProfileCredentials" });

const BasicAuthCredentials = Schema.Struct({
  Username: Username,
  Password: Password,
}).annotate({ identifier: "BasicAuthCredentials" });

const SAPODataConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    BasicAuthCredentials: Schema.optionalKey(BasicAuthCredentials),
    OAuthCredentials: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          AccessToken: Schema.optionalKey(AccessToken),
          RefreshToken: Schema.optionalKey(RefreshToken),
          ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest),
          ClientId: Schema.optionalKey(ClientId),
          ClientSecret: Schema.optionalKey(ClientSecret),
        }),
        [Schema.Record(Schema.String, ResourceInputJsonSchema)],
      ),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SAPODataConnectorProfileCredentials" });

const ClientCredentialsArn = Schema.String.check(
  Schema.isMaxCodePoints(2048),
  resourcePattern_10.annotate({
    expected:
      "a string matching the RegExp arn:aws:secretsmanager:.*:[0-9]+:.*",
    identifier: "ClientCredentialsArn",
  }),
);

const JwtToken = Schema.String.check(
  Schema.isMaxCodePoints(8000),
  resourcePattern_11.annotate({
    expected:
      "a string matching the RegExp ^[A-Za-z0-9-_=]+\\.[A-Za-z0-9-_=]+\\.[A-Za-z0-9-_.+/=]*$",
    identifier: "JwtToken",
  }),
);

const SalesforceConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    AccessToken: Schema.optionalKey(AccessToken),
    RefreshToken: Schema.optionalKey(RefreshToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest),
    ClientCredentialsArn: Schema.optionalKey(ClientCredentialsArn),
    OAuth2GrantType: Schema.optionalKey(OAuth2GrantType),
    JwtToken: Schema.optionalKey(JwtToken),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SalesforceConnectorProfileCredentials" });

const PardotConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    AccessToken: Schema.optionalKey(AccessToken),
    RefreshToken: Schema.optionalKey(RefreshToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest),
    ClientCredentialsArn: Schema.optionalKey(ClientCredentialsArn),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "PardotConnectorProfileCredentials" });

const OAuth2Credentials = Schema.Struct({
  ClientId: Schema.optionalKey(ClientId),
  ClientSecret: Schema.optionalKey(ClientSecret),
  AccessToken: Schema.optionalKey(AccessToken),
  RefreshToken: Schema.optionalKey(RefreshToken),
  OAuthRequest: Schema.optionalKey(ConnectorOAuthRequest),
}).annotate({ identifier: "OAuth2Credentials" });

const ServiceNowConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    Username: Schema.optionalKey(Username),
    Password: Schema.optionalKey(Password),
    OAuth2Credentials: Schema.optionalKey(OAuth2Credentials),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "ServiceNowConnectorProfileCredentials" });

const SingularConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({ ApiKey: ApiKey }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SingularConnectorProfileCredentials" });

const SlackConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    ClientId: ClientId,
    ClientSecret: ClientSecret,
    AccessToken: Schema.optionalKey(AccessToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SlackConnectorProfileCredentials" });

const SnowflakeConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({ Username: Username, Password: Password }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SnowflakeConnectorProfileCredentials" });

const ApiSecretKey = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "ApiSecretKey",
  }),
);

const TrendmicroConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({ ApiSecretKey: ApiSecretKey }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "TrendmicroConnectorProfileCredentials" });

const VeevaConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({ Username: Username, Password: Password }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "VeevaConnectorProfileCredentials" });

const ZendeskConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    ClientId: ClientId,
    ClientSecret: ClientSecret,
    AccessToken: Schema.optionalKey(AccessToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "ZendeskConnectorProfileCredentials" });

const AuthenticationType = Schema.Literals([
  "OAUTH2",
  "APIKEY",
  "BASIC",
  "CUSTOM",
]).annotate({ identifier: "AuthenticationType" });

const ApiKeyCredentials = Schema.Struct({
  ApiKey: ApiKey,
  ApiSecretKey: Schema.optionalKey(ApiSecretKey),
}).annotate({ identifier: "ApiKeyCredentials" });

const CustomAuthenticationType = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "CustomAuthenticationType",
  }),
);

const CredentialsMap = Schema.Record(
  Schema.String.check(resourcePattern_9),
  Schema.Union([
    Schema.String.annotate({
      description: "A string containing the value for the property",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "A string containing the value for the property",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_1,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map for properties for custom authentication.",
  identifier: "CredentialsMap",
});

const CustomAuthCredentials = Schema.Struct({
  CustomAuthenticationType: CustomAuthenticationType,
  CredentialsMap: Schema.optionalKey(CredentialsMap),
}).annotate({ identifier: "CustomAuthCredentials" });

const CustomConnectorProfileCredentials = Schema.Struct({
  AuthenticationType: AuthenticationType,
  Basic: Schema.optionalKey(BasicAuthCredentials),
  Oauth2: Schema.optionalKey(OAuth2Credentials),
  ApiKey: Schema.optionalKey(ApiKeyCredentials),
  Custom: Schema.optionalKey(CustomAuthCredentials),
}).annotate({ identifier: "CustomConnectorProfileCredentials" });

const ConnectorProfileCredentials = Schema.StructWithRest(
  Schema.Struct({
    Amplitude: Schema.optionalKey(AmplitudeConnectorProfileCredentials),
    Datadog: Schema.optionalKey(DatadogConnectorProfileCredentials),
    Dynatrace: Schema.optionalKey(DynatraceConnectorProfileCredentials),
    GoogleAnalytics: Schema.optionalKey(
      GoogleAnalyticsConnectorProfileCredentials,
    ),
    InforNexus: Schema.optionalKey(InforNexusConnectorProfileCredentials),
    Marketo: Schema.optionalKey(MarketoConnectorProfileCredentials),
    Redshift: Schema.optionalKey(RedshiftConnectorProfileCredentials),
    SAPOData: Schema.optionalKey(SAPODataConnectorProfileCredentials),
    Salesforce: Schema.optionalKey(SalesforceConnectorProfileCredentials),
    Pardot: Schema.optionalKey(PardotConnectorProfileCredentials),
    ServiceNow: Schema.optionalKey(ServiceNowConnectorProfileCredentials),
    Singular: Schema.optionalKey(SingularConnectorProfileCredentials),
    Slack: Schema.optionalKey(SlackConnectorProfileCredentials),
    Snowflake: Schema.optionalKey(SnowflakeConnectorProfileCredentials),
    Trendmicro: Schema.optionalKey(TrendmicroConnectorProfileCredentials),
    Veeva: Schema.optionalKey(VeevaConnectorProfileCredentials),
    Zendesk: Schema.optionalKey(ZendeskConnectorProfileCredentials),
    CustomConnector: Schema.optionalKey(CustomConnectorProfileCredentials),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Connector specific configuration needed to create connector profile based on Authentication mechanism",
  identifier: "ConnectorProfileCredentials",
});

const ConnectorProfileConfig = Schema.StructWithRest(
  Schema.Struct({
    ConnectorProfileProperties: Schema.optionalKey(ConnectorProfileProperties),
    ConnectorProfileCredentials: Schema.optionalKey(
      ConnectorProfileCredentials,
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Connector specific configurations needed to create connector profile",
  identifier: "ConnectorProfileConfig",
});

const DatadogConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DatadogConnectorProfileProperties_1" });

const DynatraceConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DynatraceConnectorProfileProperties_1" });

const InforNexusConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "InforNexusConnectorProfileProperties_1" });

const MarketoConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "MarketoConnectorProfileProperties_1" });

const RedshiftConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({
    DatabaseUrl: Schema.optionalKey(DatabaseUrl),
    BucketName: BucketName,
    BucketPrefix: Schema.optionalKey(BucketPrefix),
    RoleArn: RoleArn,
    IsRedshiftServerless: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If Amazon AppFlow will connect to Amazon Redshift Serverless or Amazon Redshift cluster.",
      }),
    ),
    DataApiRoleArn: Schema.optionalKey(DataApiRoleArn),
    ClusterIdentifier: Schema.optionalKey(ClusterIdentifier),
    WorkgroupName: Schema.optionalKey(WorkgroupName),
    DatabaseName: Schema.optionalKey(DatabaseName),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "RedshiftConnectorProfileProperties_1" });

const OAuthProperties_1 = Schema.StructWithRest(
  Schema.Struct({
    AuthCodeUrl: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
    ),
    TokenUrl: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
    ),
    OAuthScopes: Schema.optionalKey(ResourceInputItems),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "OAuthProperties_1" });

const SAPODataConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({
    ApplicationHostUrl: Schema.optionalKey(ApplicationHostUrl),
    ApplicationServicePath: Schema.optionalKey(ApplicationServicePath),
    PortNumber: Schema.optionalKey(PortNumber),
    ClientNumber: Schema.optionalKey(ClientNumber),
    LogonLanguage: Schema.optionalKey(LogonLanguage),
    PrivateLinkServiceName: Schema.optionalKey(PrivateLinkServiceName),
    OAuthProperties: Schema.optionalKey(OAuthProperties_1),
    DisableSSO: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If you set this parameter to true, Amazon AppFlow bypasses the single sign-on (SSO) settings in your SAP account when it accesses your SAP OData instance.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SAPODataConnectorProfileProperties_1" });

const SalesforceConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({
    InstanceUrl: Schema.optionalKey(InstanceUrl),
    isSandboxEnvironment: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the connector profile applies to a sandbox or production environment",
      }),
    ),
    usePrivateLinkForMetadataAndAuthorization: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to make Metadata And Authorization calls over Pivate Network",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SalesforceConnectorProfileProperties_1" });

const PardotConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({
    InstanceUrl: Schema.optionalKey(InstanceUrl),
    IsSandboxEnvironment: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the connector profile applies to a demo or production environment",
      }),
    ),
    BusinessUnitId: BusinessUnitId,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PardotConnectorProfileProperties_1" });

const ServiceNowConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ServiceNowConnectorProfileProperties_1" });

const SlackConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SlackConnectorProfileProperties_1" });

const SnowflakeConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({
    Warehouse: Warehouse,
    Stage: Stage,
    BucketName: BucketName,
    BucketPrefix: Schema.optionalKey(BucketPrefix),
    PrivateLinkServiceName: Schema.optionalKey(PrivateLinkServiceName),
    AccountName: Schema.optionalKey(AccountName),
    Region: Schema.optionalKey(Region),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SnowflakeConnectorProfileProperties_1" });

const VeevaConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "VeevaConnectorProfileProperties_1" });

const ZendeskConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({ InstanceUrl: InstanceUrl }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ZendeskConnectorProfileProperties_1" });

const ProfileProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_8),
  Schema.String.annotate({
    description: "A string containing the value for the property",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
).annotate({
  description: "A map for properties for custom connector.",
  identifier: "ProfileProperties_1",
});

const TokenUrlCustomProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_9),
  Schema.String.annotate({
    description: "A string containing the value for the property",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
).annotate({
  description: "A map for properties for custom connector Token Url.",
  identifier: "TokenUrlCustomProperties_1",
});

const OAuth2Properties_1 = Schema.Struct({
  TokenUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  OAuth2GrantType: Schema.optionalKey(OAuth2GrantType),
  TokenUrlCustomProperties: Schema.optionalKey(TokenUrlCustomProperties_1),
}).annotate({ identifier: "OAuth2Properties_1" });

const CustomConnectorProfileProperties_1 = Schema.Struct({
  ProfileProperties: Schema.optionalKey(ProfileProperties_1),
  OAuth2Properties: Schema.optionalKey(OAuth2Properties_1),
}).annotate({ identifier: "CustomConnectorProfileProperties_1" });

const ConnectorProfileProperties_1 = Schema.StructWithRest(
  Schema.Struct({
    Datadog: Schema.optionalKey(DatadogConnectorProfileProperties_1),
    Dynatrace: Schema.optionalKey(DynatraceConnectorProfileProperties_1),
    InforNexus: Schema.optionalKey(InforNexusConnectorProfileProperties_1),
    Marketo: Schema.optionalKey(MarketoConnectorProfileProperties_1),
    Redshift: Schema.optionalKey(RedshiftConnectorProfileProperties_1),
    SAPOData: Schema.optionalKey(SAPODataConnectorProfileProperties_1),
    Salesforce: Schema.optionalKey(SalesforceConnectorProfileProperties_1),
    Pardot: Schema.optionalKey(PardotConnectorProfileProperties_1),
    ServiceNow: Schema.optionalKey(ServiceNowConnectorProfileProperties_1),
    Slack: Schema.optionalKey(SlackConnectorProfileProperties_1),
    Snowflake: Schema.optionalKey(SnowflakeConnectorProfileProperties_1),
    Veeva: Schema.optionalKey(VeevaConnectorProfileProperties_1),
    Zendesk: Schema.optionalKey(ZendeskConnectorProfileProperties_1),
    CustomConnector: Schema.optionalKey(CustomConnectorProfileProperties_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Connector specific properties needed to create connector profile - currently not needed for Amplitude, Trendmicro, Googleanalytics and Singular",
  identifier: "ConnectorProfileProperties_1",
});

const AmplitudeConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({ ApiKey: ApiKey, SecretKey: SecretKey }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AmplitudeConnectorProfileCredentials_1" });

const DatadogConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({ ApiKey: ApiKey, ApplicationKey: ApplicationKey }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DatadogConnectorProfileCredentials_1" });

const DynatraceConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({ ApiToken: ApiToken }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DynatraceConnectorProfileCredentials_1" });

const ConnectorOAuthRequest_1 = Schema.StructWithRest(
  Schema.Struct({
    AuthCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The code provided by the connector when it has been authenticated via the connected app.",
      }),
    ),
    RedirectUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to which the authentication server redirects the browser after authorization has been\ngranted.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ConnectorOAuthRequest_1" });

const GoogleAnalyticsConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    ClientId: ClientId,
    ClientSecret: ClientSecret,
    AccessToken: Schema.optionalKey(AccessToken),
    RefreshToken: Schema.optionalKey(RefreshToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GoogleAnalyticsConnectorProfileCredentials_1" });

const InforNexusConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    AccessKeyId: AccessKeyId,
    UserId: Username,
    SecretAccessKey: Key,
    Datakey: Key,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "InforNexusConnectorProfileCredentials_1" });

const MarketoConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    ClientId: ClientId,
    ClientSecret: ClientSecret,
    AccessToken: Schema.optionalKey(AccessToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "MarketoConnectorProfileCredentials_1" });

const RedshiftConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    Username: Schema.optionalKey(Username),
    Password: Schema.optionalKey(Password),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "RedshiftConnectorProfileCredentials_1" });

const SAPODataConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    BasicAuthCredentials: Schema.optionalKey(BasicAuthCredentials),
    OAuthCredentials: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          AccessToken: Schema.optionalKey(AccessToken),
          RefreshToken: Schema.optionalKey(RefreshToken),
          ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest_1),
          ClientId: Schema.optionalKey(ClientId),
          ClientSecret: Schema.optionalKey(ClientSecret),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SAPODataConnectorProfileCredentials_1" });

const SalesforceConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    AccessToken: Schema.optionalKey(AccessToken),
    RefreshToken: Schema.optionalKey(RefreshToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest_1),
    ClientCredentialsArn: Schema.optionalKey(ClientCredentialsArn),
    OAuth2GrantType: Schema.optionalKey(OAuth2GrantType),
    JwtToken: Schema.optionalKey(JwtToken),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SalesforceConnectorProfileCredentials_1" });

const PardotConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    AccessToken: Schema.optionalKey(AccessToken),
    RefreshToken: Schema.optionalKey(RefreshToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest_1),
    ClientCredentialsArn: Schema.optionalKey(ClientCredentialsArn),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PardotConnectorProfileCredentials_1" });

const OAuth2Credentials_1 = Schema.Struct({
  ClientId: Schema.optionalKey(ClientId),
  ClientSecret: Schema.optionalKey(ClientSecret),
  AccessToken: Schema.optionalKey(AccessToken),
  RefreshToken: Schema.optionalKey(RefreshToken),
  OAuthRequest: Schema.optionalKey(ConnectorOAuthRequest_1),
}).annotate({ identifier: "OAuth2Credentials_1" });

const ServiceNowConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    Username: Schema.optionalKey(Username),
    Password: Schema.optionalKey(Password),
    OAuth2Credentials: Schema.optionalKey(OAuth2Credentials_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ServiceNowConnectorProfileCredentials_1" });

const SingularConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({ ApiKey: ApiKey }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SingularConnectorProfileCredentials_1" });

const SlackConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    ClientId: ClientId,
    ClientSecret: ClientSecret,
    AccessToken: Schema.optionalKey(AccessToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SlackConnectorProfileCredentials_1" });

const SnowflakeConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({ Username: Username, Password: Password }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SnowflakeConnectorProfileCredentials_1" });

const TrendmicroConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({ ApiSecretKey: ApiSecretKey }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "TrendmicroConnectorProfileCredentials_1" });

const VeevaConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({ Username: Username, Password: Password }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "VeevaConnectorProfileCredentials_1" });

const ZendeskConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    ClientId: ClientId,
    ClientSecret: ClientSecret,
    AccessToken: Schema.optionalKey(AccessToken),
    ConnectorOAuthRequest: Schema.optionalKey(ConnectorOAuthRequest_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ZendeskConnectorProfileCredentials_1" });

const CredentialsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_9),
  Schema.String.annotate({
    description: "A string containing the value for the property",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
).annotate({
  description: "A map for properties for custom authentication.",
  identifier: "CredentialsMap_1",
});

const CustomAuthCredentials_1 = Schema.Struct({
  CustomAuthenticationType: CustomAuthenticationType,
  CredentialsMap: Schema.optionalKey(CredentialsMap_1),
}).annotate({ identifier: "CustomAuthCredentials_1" });

const CustomConnectorProfileCredentials_1 = Schema.Struct({
  AuthenticationType: AuthenticationType,
  Basic: Schema.optionalKey(BasicAuthCredentials),
  Oauth2: Schema.optionalKey(OAuth2Credentials_1),
  ApiKey: Schema.optionalKey(ApiKeyCredentials),
  Custom: Schema.optionalKey(CustomAuthCredentials_1),
}).annotate({ identifier: "CustomConnectorProfileCredentials_1" });

const ConnectorProfileCredentials_1 = Schema.StructWithRest(
  Schema.Struct({
    Amplitude: Schema.optionalKey(AmplitudeConnectorProfileCredentials_1),
    Datadog: Schema.optionalKey(DatadogConnectorProfileCredentials_1),
    Dynatrace: Schema.optionalKey(DynatraceConnectorProfileCredentials_1),
    GoogleAnalytics: Schema.optionalKey(
      GoogleAnalyticsConnectorProfileCredentials_1,
    ),
    InforNexus: Schema.optionalKey(InforNexusConnectorProfileCredentials_1),
    Marketo: Schema.optionalKey(MarketoConnectorProfileCredentials_1),
    Redshift: Schema.optionalKey(RedshiftConnectorProfileCredentials_1),
    SAPOData: Schema.optionalKey(SAPODataConnectorProfileCredentials_1),
    Salesforce: Schema.optionalKey(SalesforceConnectorProfileCredentials_1),
    Pardot: Schema.optionalKey(PardotConnectorProfileCredentials_1),
    ServiceNow: Schema.optionalKey(ServiceNowConnectorProfileCredentials_1),
    Singular: Schema.optionalKey(SingularConnectorProfileCredentials_1),
    Slack: Schema.optionalKey(SlackConnectorProfileCredentials_1),
    Snowflake: Schema.optionalKey(SnowflakeConnectorProfileCredentials_1),
    Trendmicro: Schema.optionalKey(TrendmicroConnectorProfileCredentials_1),
    Veeva: Schema.optionalKey(VeevaConnectorProfileCredentials_1),
    Zendesk: Schema.optionalKey(ZendeskConnectorProfileCredentials_1),
    CustomConnector: Schema.optionalKey(CustomConnectorProfileCredentials_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Connector specific configuration needed to create connector profile based on Authentication mechanism",
  identifier: "ConnectorProfileCredentials_1",
});

const ConnectorProfileConfig_1 = Schema.StructWithRest(
  Schema.Struct({
    ConnectorProfileProperties: Schema.optionalKey(
      ConnectorProfileProperties_1,
    ),
    ConnectorProfileCredentials: Schema.optionalKey(
      ConnectorProfileCredentials_1,
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Connector specific configurations needed to create connector profile",
  identifier: "ConnectorProfileConfig_1",
});

export type AWSConnectorProfileProps =
  typeof AWSConnectorProfilePropsSchema.Type;

export const AWSConnectorProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appflow",
    resource: "connectorprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ConnectorProfileName"],
        ["ConnectorType"],
        ["ConnectorLabel"],
      ],
    },
    primaryIdentifier: ["/properties/ConnectorProfileName"],
  });

export const AWSConnectorProfilePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ConnectorLabel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The label of the connector. The label is unique for each ConnectorRegistration in your AWS account. Only needed if calling for CUSTOMCONNECTOR connector type/.",
      }).check(Schema.isMaxCodePoints(256), resourcePattern_12),
    ),
    ConnectorProfileName: Schema.String.annotate({
      description: "The maximum number of items to retrieve in a single batch.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_13),
    KMSArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN of the AWS Key Management Service (AWS KMS) key that's used to encrypt your function's environment variables. If it's not provided, AWS Lambda uses a default service key.",
      }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_14,
      ),
    ),
    ConnectorType: ConnectorType,
    ConnectionMode: ResourceInputAlternatives,
    ConnectorProfileConfig: Schema.optionalKey(ConnectorProfileConfig),
  }),
  AWSConnectorProfileResourceSchema,
);

export type AWSConnectorProfileOutputs =
  typeof AWSConnectorProfileOutputsSchema.Type;

export const AWSConnectorProfileOutputsSchema = Schema.Struct({
  ConnectorProfileArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for connector profile resources",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_15),
  ),
  CredentialsArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique Arn for Connector-Profile resource",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_16),
  ),
  ConnectorProfileName: Schema.String.annotate({
    description: "The maximum number of items to retrieve in a single batch.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_13),
});

export type AWSConnectorProfileRequest =
  typeof AWSConnectorProfileRequestSchema.Type;

export const AWSConnectorProfileRequestSchema = Schema.Struct({
  ConnectorLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The label of the connector. The label is unique for each ConnectorRegistration in your AWS account. Only needed if calling for CUSTOMCONNECTOR connector type/.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_12),
  ),
  ConnectorProfileName: Schema.String.annotate({
    description: "The maximum number of items to retrieve in a single batch.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_13),
  KMSArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the AWS Key Management Service (AWS KMS) key that's used to encrypt your function's environment variables. If it's not provided, AWS Lambda uses a default service key.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_14,
    ),
  ),
  ConnectorType: ConnectorType,
  ConnectionMode: ResourceInputAlternatives,
  ConnectorProfileConfig: Schema.optionalKey(ConnectorProfileConfig_1),
});

/**
 * The AWSConnectorProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectorProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appflow"),
  resource: Schema.tag("connectorprofile"),
});

/**
 * The AWSConnectorProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectorProfileResource<
  Props = AWSConnectorProfileProps,
> extends ResourceDeclaration<
  typeof AWSConnectorProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectorProfileArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorProfileArn() {
    return this.readOutput(
      "ConnectorProfileArn",
      Schema.requiredKey(
        AWSConnectorProfileOutputsSchema.fields.ConnectorProfileArn,
      ),
    );
  }
  /**
   * The CredentialsArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CredentialsArn() {
    return this.readOutput(
      "CredentialsArn",
      Schema.requiredKey(
        AWSConnectorProfileOutputsSchema.fields.CredentialsArn,
      ),
    );
  }
  /**
   * The ConnectorProfileName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorProfileName() {
    return this.readOutput(
      "ConnectorProfileName",
      AWSConnectorProfileOutputsSchema.fields.ConnectorProfileName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectorProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectorProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectorProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectorProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectorProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectorProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectorProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectorProfileResource(fields);
}

/**
 * The AWSConnectorProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnectorProfile = Effect.fn("AWSConnectorProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConnectorProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConnectorProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConnectorProfileResourceTypeSchema,
      {
        propsSchema: AWSConnectorProfilePropsSchema,
        requestSchema: AWSConnectorProfileRequestSchema,
        outputsSchema: AWSConnectorProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConnectorProfileResource =
      createAWSConnectorProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
