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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-zA-Z0-9-_]{3,63})$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^-{5}BEGIN (ENCRYPTED )?PRIVATE KEY-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END (ENCRYPTED )?PRIVATE KEY-{5}(\\u000D?\\u000A)?$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource\\/.+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const DataSourceErrorInfoType = Schema.Literals([
  "ACCESS_DENIED",
  "COPY_SOURCE_NOT_FOUND",
  "TIMEOUT",
  "ENGINE_VERSION_NOT_SUPPORTED",
  "UNKNOWN_HOST",
  "GENERIC_SQL_FAILURE",
  "CONFLICT",
  "UNKNOWN",
]).annotate({ identifier: "DataSourceErrorInfoType" });

const DataSourceErrorInfo = Schema.Struct({
  Type: Schema.optionalKey(DataSourceErrorInfoType),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: "<p>Error message.</p>" }),
  ),
}).annotate({
  description:
    "<p>Error information for the data source creation or update.</p>",
  identifier: "DataSourceErrorInfo",
});

const ResourceInputItems = Schema.Array(Schema.String).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(10),
);

const S3TablesParameters = Schema.Struct({
  TableBucketArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "S3TablesParameters" });

const AuroraPostgreSqlParameters = Schema.Struct({
  Port: Schema.Number.annotate({
    description:
      "<p>The port that Amazon Aurora PostgreSQL is listening on.</p>",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Database: Schema.String.annotate({
    description: "<p>The Amazon Aurora PostgreSQL database to connect to.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Host: Schema.String.annotate({
    description:
      "<p>The Amazon Aurora PostgreSQL-Compatible host to connect to.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "<p>Parameters for Amazon Aurora PostgreSQL-Compatible Edition.</p>",
  identifier: "AuroraPostgreSqlParameters",
});

const TeradataParameters = Schema.Struct({
  Port: Schema.Number.annotate({ description: "<p>Port.</p>" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Database: Schema.String.annotate({ description: "<p>Database.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Host: Schema.String.annotate({ description: "<p>Host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "<p>The parameters for Teradata.</p>",
  identifier: "TeradataParameters",
});

const RdsParameters = Schema.Struct({
  InstanceId: Schema.String.annotate({
    description: "<p>Instance ID.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Database: Schema.String.annotate({ description: "<p>Database.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
}).annotate({
  description: "<p>The parameters for Amazon RDS.</p>",
  identifier: "RdsParameters",
});

const IdentityCenterConfiguration = Schema.Struct({
  EnableIdentityPropagation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>A Boolean option that controls whether Trusted Identity Propagation should be used.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>The parameters for an IAM Identity Center configuration.</p>",
  identifier: "IdentityCenterConfiguration",
});

const AthenaParameters = Schema.Struct({
  WorkGroup: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("athena"),
            resource: Schema.Literal("workgroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "<p>The workgroup that Amazon Athena uses.</p>",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ]),
  ),
  IdentityCenterConfiguration: Schema.optionalKey(IdentityCenterConfiguration),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Use the <code>RoleArn</code> structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.</p>",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description: "<p>Parameters for Amazon Athena.</p>",
  identifier: "AthenaParameters",
});

const SparkParameters = Schema.Struct({
  Port: Schema.Number.annotate({ description: "<p>Port.</p>" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Host: Schema.String.annotate({ description: "<p>Host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "<p>The parameters for Spark.</p>",
  identifier: "SparkParameters",
});

const MariaDbParameters = Schema.Struct({
  Port: Schema.Number.annotate({ description: "<p>Port.</p>" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Database: Schema.String.annotate({ description: "<p>Database.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Host: Schema.String.annotate({ description: "<p>Host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "<p>The parameters for MariaDB.</p>",
  identifier: "MariaDbParameters",
});

const OracleParameters = Schema.Struct({
  UseServiceName: Schema.optionalKey(Schema.Boolean),
  Port: Schema.Number.annotate({ description: "<p>The port.</p>" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Database: Schema.String.annotate({
    description: "<p>The database.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Host: Schema.String.annotate({ description: "<p>An Oracle host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "<p>The parameters for Oracle.</p>",
  identifier: "OracleParameters",
});

const PrestoParameters = Schema.Struct({
  Port: Schema.Number.annotate({ description: "<p>Port.</p>" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Host: Schema.String.annotate({ description: "<p>Host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Catalog: Schema.String.annotate({ description: "<p>Catalog.</p>" }).check(
    Schema.isMaxCodePoints(128),
  ),
}).annotate({
  description: "<p>The parameters for Presto.</p>",
  identifier: "PrestoParameters",
});

const StarburstProductType = Schema.Literals(["GALAXY", "ENTERPRISE"]).annotate(
  { identifier: "StarburstProductType" },
);

const VpcConnectionProperties = Schema.Struct({
  VpcConnectionArn: Schema.String.annotate({
    description:
      "<p>The Amazon Resource Name (ARN) for the VPC connection.</p>",
  }),
}).annotate({
  description: "<p>VPC connection properties.</p>",
  identifier: "VpcConnectionProperties",
});

const OAuthParameters = Schema.Struct({
  TokenProviderUrl: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  OAuthScope: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  IdentityProviderVpcConnectionProperties: Schema.optionalKey(
    VpcConnectionProperties,
  ),
  IdentityProviderResourceUri: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({ identifier: "OAuthParameters" });

const AuthenticationType = Schema.Literals([
  "PASSWORD",
  "TOKEN",
  "X509",
  "KEYPAIR",
]).annotate({ identifier: "AuthenticationType" });

const StarburstParameters = Schema.Struct({
  Port: Schema.Number.annotate({
    description: "<p>The port for the Starburst data source.</p>",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  DatabaseAccessControlRole: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128)),
  ),
  ProductType: Schema.optionalKey(StarburstProductType),
  OAuthParameters: Schema.optionalKey(OAuthParameters),
  Host: Schema.String.annotate({
    description: "<p>The host name of the Starburst data source.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Catalog: Schema.String.annotate({
    description: "<p>The catalog name for the Starburst data source.</p>",
  }).check(Schema.isMaxCodePoints(128)),
  AuthenticationType: Schema.optionalKey(AuthenticationType),
}).annotate({
  description:
    "<p>The parameters that are required to connect to a Starburst data source.</p>",
  identifier: "StarburstParameters",
});

const RedshiftIAMParameters = Schema.Struct({
  AutoCreateDatabaseUser: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>Automatically creates a database user. If your database doesn't have a <code>DatabaseUser</code>, set this parameter to <code>True</code>. If there is no <code>DatabaseUser</code>, Amazon QuickSight can't connect to your cluster. The <code>RoleArn</code> that you use for this operation must grant access to <code>redshift:CreateClusterUser</code> to successfully create the user.</p>",
    }),
  ),
  DatabaseUser: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The user whose permissions and group memberships will be used by Amazon QuickSight to access the cluster. If this user already exists in your database, Amazon QuickSight is granted the same permissions that the user has. If the user doesn't exist, set the value of <code>AutoCreateDatabaseUser</code> to <code>True</code> to create a new user with PUBLIC permissions.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "<p>Use the <code>RoleArn</code> structure to allow Amazon QuickSight to call <code>redshift:GetClusterCredentials</code> on your cluster. The calling principal must have <code>iam:PassRole</code> access to pass the role to Amazon QuickSight. The role's trust policy must allow the Amazon QuickSight service principal to assume the role.</p>",
  }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  DatabaseGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    )
      .annotate({
        description:
          "<p>A list of groups whose permissions will be granted to Amazon QuickSight to access the cluster. These permissions are combined with the permissions granted to Amazon QuickSight by the <code>DatabaseUser</code>. If you choose to include this parameter, the <code>RoleArn</code> must grant access to <code>redshift:JoinGroup</code>.</p>",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
}).annotate({
  description:
    '<p>A structure that grants Amazon QuickSight access to your cluster and make a call to the <code>redshift:GetClusterCredentials</code> API. For more information on the <code>redshift:GetClusterCredentials</code> API, see <a href="https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentials.html">\n               <code>GetClusterCredentials</code>\n            </a>.</p>',
  identifier: "RedshiftIAMParameters",
});

const RedshiftParameters = Schema.Struct({
  IAMParameters: Schema.optionalKey(RedshiftIAMParameters),
  ClusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Cluster ID. This field can be blank if the <code>Host</code> and <code>Port</code> are\n            provided.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>Port. This field can be blank if the <code>ClusterId</code> is provided.</p>",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  Database: Schema.String.annotate({ description: "<p>Database.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Host. This field can be blank if <code>ClusterId</code> is provided.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  IdentityCenterConfiguration: Schema.optionalKey(IdentityCenterConfiguration),
}).annotate({
  description:
    "<p>The parameters for Amazon Redshift. The <code>ClusterId</code> field can be blank if\n            <code>Host</code> and <code>Port</code> are both set. The <code>Host</code> and <code>Port</code> fields can be blank if the <code>ClusterId</code> field is set.</p>",
  identifier: "RedshiftParameters",
});

const MySqlParameters = Schema.Struct({
  Port: Schema.Number.annotate({ description: "<p>Port.</p>" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Database: Schema.String.annotate({ description: "<p>Database.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Host: Schema.String.annotate({ description: "<p>Host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "<p>The parameters for MySQL.</p>",
  identifier: "MySqlParameters",
});

const SqlServerParameters = Schema.Struct({
  Port: Schema.Number.annotate({ description: "<p>Port.</p>" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Database: Schema.String.annotate({ description: "<p>Database.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Host: Schema.String.annotate({ description: "<p>Host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "<p>The parameters for SQL Server.</p>",
  identifier: "SqlServerParameters",
});

const SnowflakeParameters = Schema.Struct({
  Warehouse: Schema.String.annotate({ description: "<p>Warehouse.</p>" }).check(
    Schema.isMaxCodePoints(128),
  ),
  DatabaseAccessControlRole: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128)),
  ),
  Database: Schema.String.annotate({ description: "<p>Database.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  OAuthParameters: Schema.optionalKey(OAuthParameters),
  Host: Schema.String.annotate({ description: "<p>Host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  AuthenticationType: Schema.optionalKey(AuthenticationType),
}).annotate({
  description: "<p>The parameters for Snowflake.</p>",
  identifier: "SnowflakeParameters",
});

const AmazonElasticsearchParameters = Schema.Struct({
  Domain: Schema.String.annotate({
    description: "<p>The OpenSearch domain.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
}).annotate({
  description: "<p>The parameters for OpenSearch.</p>",
  identifier: "AmazonElasticsearchParameters",
});

const AmazonOpenSearchParameters = Schema.Struct({
  Domain: Schema.String.annotate({
    description: "<p>The OpenSearch domain.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
}).annotate({
  description: "<p>The parameters for OpenSearch.</p>",
  identifier: "AmazonOpenSearchParameters",
});

const PostgreSqlParameters = Schema.Struct({
  Port: Schema.Number.annotate({ description: "<p>Port.</p>" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Database: Schema.String.annotate({ description: "<p>Database.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Host: Schema.String.annotate({ description: "<p>Host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "<p>The parameters for PostgreSQL.</p>",
  identifier: "PostgreSqlParameters",
});

const AuroraParameters = Schema.Struct({
  Port: Schema.Number.annotate({ description: "<p>Port.</p>" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Database: Schema.String.annotate({ description: "<p>Database.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Host: Schema.String.annotate({ description: "<p>Host.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "<p>Parameters for Amazon Aurora.</p>",
  identifier: "AuroraParameters",
});

const ManifestFileLocation = Schema.Struct({
  Bucket: Schema.String.annotate({
    description: "<p>Amazon S3 bucket.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  Key: Schema.String.annotate({
    description: "<p>Amazon S3 key that identifies an object.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
}).annotate({
  description: "<p>Amazon S3 manifest file location.</p>",
  identifier: "ManifestFileLocation",
});

const S3Parameters = Schema.Struct({
  ManifestFileLocation: ManifestFileLocation,
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Use the <code>RoleArn</code> structure to override an account-wide role for a specific S3 data source. For example, say an account administrator has turned off all S3 access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow S3 access for the single S3 data source that is specified in the structure, even if the account-wide role forbidding S3 access is still active.</p>",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description: "<p>The parameters for S3.</p>",
  identifier: "S3Parameters",
});

const TrinoParameters = Schema.Struct({
  Port: Schema.Number.annotate({
    description: "<p>The port for the Trino data source.</p>",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Host: Schema.String.annotate({
    description: "<p>The host name of the Trino data source.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Catalog: Schema.String.annotate({
    description: "<p>The catalog name for the Trino data source.</p>",
  }).check(Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "<p>The parameters that are required to connect to a Trino data source.</p>",
  identifier: "TrinoParameters",
});

const DatabricksParameters = Schema.Struct({
  Port: Schema.Number.annotate({
    description: "<p>The port for the Databricks data source.</p>",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Host: Schema.String.annotate({
    description: "<p>The host name of the Databricks data source.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  SqlEndpointPath: Schema.String.annotate({
    description: "<p>The HTTP path of the Databricks data source.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
}).annotate({
  description:
    "<p>The parameters that are required to connect to a Databricks data source.</p>",
  identifier: "DatabricksParameters",
});

const DataSourceParameters = Schema.Struct({
  S3TablesParameters: Schema.optionalKey(S3TablesParameters),
  AuroraPostgreSqlParameters: Schema.optionalKey(AuroraPostgreSqlParameters),
  TeradataParameters: Schema.optionalKey(TeradataParameters),
  RdsParameters: Schema.optionalKey(RdsParameters),
  AthenaParameters: Schema.optionalKey(AthenaParameters),
  SparkParameters: Schema.optionalKey(SparkParameters),
  MariaDbParameters: Schema.optionalKey(MariaDbParameters),
  OracleParameters: Schema.optionalKey(OracleParameters),
  PrestoParameters: Schema.optionalKey(PrestoParameters),
  StarburstParameters: Schema.optionalKey(StarburstParameters),
  RedshiftParameters: Schema.optionalKey(RedshiftParameters),
  MySqlParameters: Schema.optionalKey(MySqlParameters),
  SqlServerParameters: Schema.optionalKey(SqlServerParameters),
  SnowflakeParameters: Schema.optionalKey(SnowflakeParameters),
  AmazonElasticsearchParameters: Schema.optionalKey(
    AmazonElasticsearchParameters,
  ),
  AmazonOpenSearchParameters: Schema.optionalKey(AmazonOpenSearchParameters),
  PostgreSqlParameters: Schema.optionalKey(PostgreSqlParameters),
  AuroraParameters: Schema.optionalKey(AuroraParameters),
  S3Parameters: Schema.optionalKey(S3Parameters),
  TrinoParameters: Schema.optionalKey(TrinoParameters),
  DatabricksParameters: Schema.optionalKey(DatabricksParameters),
}).annotate({
  description:
    "<p>The parameters that Amazon QuickSight uses to connect to your underlying data source.\n            This is a variant type structure. For this structure to be valid, only one of the\n            attributes can be non-null.</p>",
  identifier: "DataSourceParameters",
});

const DataSourceType = Schema.Literals([
  "ADOBE_ANALYTICS",
  "AMAZON_ELASTICSEARCH",
  "AMAZON_OPENSEARCH",
  "ATHENA",
  "AURORA",
  "AURORA_POSTGRESQL",
  "AWS_IOT_ANALYTICS",
  "DATABRICKS",
  "DENODO",
  "DREMIO",
  "DYNAMODB",
  "SAPHANA",
  "DB2_AS400",
  "EXASOL",
  "FILE",
  "FULLY_MANAGED_KNOWLEDGE_BASE",
  "GITHUB",
  "INTERNATIONAL_DATA_CORPORATION",
  "JIRA",
  "MARIADB",
  "MYSQL",
  "ORACLE",
  "POSTGRESQL",
  "PRESTO",
  "QBUSINESS",
  "REDSHIFT",
  "S3",
  "S3_TABLES",
  "S3_KNOWLEDGE_BASE",
  "SALESFORCE",
  "SERVICENOW",
  "SNOWFLAKE",
  "SPARK",
  "SPICE",
  "SQLSERVER",
  "TERADATA",
  "TIMESTREAM",
  "TWITTER",
  "BIGQUERY",
  "GOOGLE_ANALYTICS",
  "TRINO",
  "STARBURST",
  "MONGO",
  "MONGO_ATLAS",
  "DOCUMENTDB",
  "APPFLOW",
  "IMPALA",
  "GLUE",
  "GOOGLE_DRIVE",
  "CONFLUENCE",
  "SHAREPOINT",
  "ONE_DRIVE",
  "WEB_CRAWLER",
  "BOX",
  "GOOGLESHEETS",
]).annotate({ identifier: "DataSourceType" });

const AthenaParameters_1 = Schema.Struct({
  WorkGroup: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("athena"),
            resource: Schema.Literal("workgroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "<p>The workgroup that Amazon Athena uses.</p>",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ]),
  ),
  IdentityCenterConfiguration: Schema.optionalKey(IdentityCenterConfiguration),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Use the <code>RoleArn</code> structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.</p>",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description: "<p>Parameters for Amazon Athena.</p>",
  identifier: "AthenaParameters_1",
});

const DataSourceParameters_1 = Schema.Struct({
  S3TablesParameters: Schema.optionalKey(S3TablesParameters),
  AuroraPostgreSqlParameters: Schema.optionalKey(AuroraPostgreSqlParameters),
  TeradataParameters: Schema.optionalKey(TeradataParameters),
  RdsParameters: Schema.optionalKey(RdsParameters),
  AthenaParameters: Schema.optionalKey(AthenaParameters_1),
  SparkParameters: Schema.optionalKey(SparkParameters),
  MariaDbParameters: Schema.optionalKey(MariaDbParameters),
  OracleParameters: Schema.optionalKey(OracleParameters),
  PrestoParameters: Schema.optionalKey(PrestoParameters),
  StarburstParameters: Schema.optionalKey(StarburstParameters),
  RedshiftParameters: Schema.optionalKey(RedshiftParameters),
  MySqlParameters: Schema.optionalKey(MySqlParameters),
  SqlServerParameters: Schema.optionalKey(SqlServerParameters),
  SnowflakeParameters: Schema.optionalKey(SnowflakeParameters),
  AmazonElasticsearchParameters: Schema.optionalKey(
    AmazonElasticsearchParameters,
  ),
  AmazonOpenSearchParameters: Schema.optionalKey(AmazonOpenSearchParameters),
  PostgreSqlParameters: Schema.optionalKey(PostgreSqlParameters),
  AuroraParameters: Schema.optionalKey(AuroraParameters),
  S3Parameters: Schema.optionalKey(S3Parameters),
  TrinoParameters: Schema.optionalKey(TrinoParameters),
  DatabricksParameters: Schema.optionalKey(DatabricksParameters),
}).annotate({
  description:
    "<p>The parameters that Amazon QuickSight uses to connect to your underlying data source.\n            This is a variant type structure. For this structure to be valid, only one of the\n            attributes can be non-null.</p>",
  identifier: "DataSourceParameters_1",
});

const ResourcePermission = Schema.Struct({
  Actions: Schema.Array(Schema.String)
    .annotate({
      description: "<p>The IAM action to grant or revoke permissions on.</p>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(30)),
  Resource: Schema.optionalKey(Schema.String),
  Principal: Schema.String.annotate({
    description:
      "<p>The Amazon Resource Name (ARN) of the principal. This can be one of the\n            following:</p>\n         <ul>\n            <li>\n               <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight\n                    ARN. Use this option only to share resources (templates) across Amazon Web Services accounts.\n                    (This is less common.) </p>\n            </li>\n         </ul>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "<p>Permission for the resource.</p>",
  identifier: "ResourcePermission",
});

const ResourceInputItems_1 = Schema.Array(ResourcePermission).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(64),
);

const SslProperties = Schema.Struct({
  DisableSsl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>A Boolean option to control whether SSL should be disabled.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your\n            underlying data source.</p>",
  identifier: "SslProperties",
});

const AthenaParameters_2 = Schema.Struct({
  WorkGroup: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("athena"),
            resource: Schema.Literal("workgroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "<p>The workgroup that Amazon Athena uses.</p>",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ]),
  ),
  IdentityCenterConfiguration: Schema.optionalKey(IdentityCenterConfiguration),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Use the <code>RoleArn</code> structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.</p>",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description: "<p>Parameters for Amazon Athena.</p>",
  identifier: "AthenaParameters_2",
});

const DataSourceParameters_2 = Schema.Struct({
  S3TablesParameters: Schema.optionalKey(S3TablesParameters),
  AuroraPostgreSqlParameters: Schema.optionalKey(AuroraPostgreSqlParameters),
  TeradataParameters: Schema.optionalKey(TeradataParameters),
  RdsParameters: Schema.optionalKey(RdsParameters),
  AthenaParameters: Schema.optionalKey(AthenaParameters_2),
  SparkParameters: Schema.optionalKey(SparkParameters),
  MariaDbParameters: Schema.optionalKey(MariaDbParameters),
  OracleParameters: Schema.optionalKey(OracleParameters),
  PrestoParameters: Schema.optionalKey(PrestoParameters),
  StarburstParameters: Schema.optionalKey(StarburstParameters),
  RedshiftParameters: Schema.optionalKey(RedshiftParameters),
  MySqlParameters: Schema.optionalKey(MySqlParameters),
  SqlServerParameters: Schema.optionalKey(SqlServerParameters),
  SnowflakeParameters: Schema.optionalKey(SnowflakeParameters),
  AmazonElasticsearchParameters: Schema.optionalKey(
    AmazonElasticsearchParameters,
  ),
  AmazonOpenSearchParameters: Schema.optionalKey(AmazonOpenSearchParameters),
  PostgreSqlParameters: Schema.optionalKey(PostgreSqlParameters),
  AuroraParameters: Schema.optionalKey(AuroraParameters),
  S3Parameters: Schema.optionalKey(S3Parameters),
  TrinoParameters: Schema.optionalKey(TrinoParameters),
  DatabricksParameters: Schema.optionalKey(DatabricksParameters),
}).annotate({
  description:
    "<p>The parameters that Amazon QuickSight uses to connect to your underlying data source.\n            This is a variant type structure. For this structure to be valid, only one of the\n            attributes can be non-null.</p>",
  identifier: "DataSourceParameters_2",
});

const CredentialPair = Schema.Struct({
  AlternateDataSourceParameters: Schema.optionalKey(
    Schema.Array(DataSourceParameters_2)
      .annotate({
        description:
          "<p>A set of alternate data source parameters that you want to share for these\n            credentials. The credentials are applied in tandem with the data source parameters when\n            you copy a data source by using a create or update request. The API operation compares\n            the <code>DataSourceParameters</code> structure that's in the request with the\n            structures in the <code>AlternateDataSourceParameters</code> allow list. If the\n            structures are an exact match, the request is allowed to use the new data source with\n            the existing credentials. If the <code>AlternateDataSourceParameters</code> list is\n            null, the <code>DataSourceParameters</code> originally used with these\n                <code>Credentials</code> is automatically allowed.</p>",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
  Username: Schema.String.annotate({ description: "<p>User name.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  Password: Schema.String.annotate({ description: "<p>Password.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
}).annotate({
  description:
    "<p>The combination of user name and password that are used as credentials.</p>",
  identifier: "CredentialPair",
});

const KeyPairCredentials = Schema.Struct({
  KeyPairUsername: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  PrivateKey: Schema.String.check(
    Schema.isMinCodePoints(1600),
    Schema.isMaxCodePoints(8000),
    resourcePattern_2,
  ),
  PrivateKeyPassphrase: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "KeyPairCredentials" });

const DataSourceCredentials = Schema.Struct({
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  CopySourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) of a data source that has the credential pair that you\n            want to use. When <code>CopySourceArn</code> is not null, the credential pair from the\n            data source in the ARN is used as the credentials for the\n            <code>DataSourceCredentials</code> structure.</p>",
    }).check(resourcePattern_4),
  ),
  CredentialPair: Schema.optionalKey(CredentialPair),
  KeyPairCredentials: Schema.optionalKey(KeyPairCredentials),
}).annotate({
  description:
    "<p>Data source credentials. This is a variant type structure. For this structure to be\n            valid, only one of the attributes can be non-null.</p>",
  identifier: "DataSourceCredentials",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "<p>Tag value.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Key: Schema.String.annotate({ description: "<p>Tag key.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
}).annotate({
  description:
    "<p>The key or keys of the key-value pairs for the resource tag or tags assigned to the\n            resource.</p>",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(200),
);

const ResourceStatus = Schema.Literals([
  "CREATION_IN_PROGRESS",
  "CREATION_SUCCESSFUL",
  "CREATION_FAILED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_SUCCESSFUL",
  "UPDATE_FAILED",
  "PENDING_UPDATE",
  "DELETED",
]).annotate({ identifier: "ResourceStatus" });

const AthenaParameters_3 = Schema.Struct({
  WorkGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The workgroup that Amazon Athena uses.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  IdentityCenterConfiguration: Schema.optionalKey(IdentityCenterConfiguration),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Use the <code>RoleArn</code> structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.</p>",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description: "<p>Parameters for Amazon Athena.</p>",
  identifier: "AthenaParameters_3",
});

const DataSourceParameters_3 = Schema.Struct({
  S3TablesParameters: Schema.optionalKey(S3TablesParameters),
  AuroraPostgreSqlParameters: Schema.optionalKey(AuroraPostgreSqlParameters),
  TeradataParameters: Schema.optionalKey(TeradataParameters),
  RdsParameters: Schema.optionalKey(RdsParameters),
  AthenaParameters: Schema.optionalKey(AthenaParameters_3),
  SparkParameters: Schema.optionalKey(SparkParameters),
  MariaDbParameters: Schema.optionalKey(MariaDbParameters),
  OracleParameters: Schema.optionalKey(OracleParameters),
  PrestoParameters: Schema.optionalKey(PrestoParameters),
  StarburstParameters: Schema.optionalKey(StarburstParameters),
  RedshiftParameters: Schema.optionalKey(RedshiftParameters),
  MySqlParameters: Schema.optionalKey(MySqlParameters),
  SqlServerParameters: Schema.optionalKey(SqlServerParameters),
  SnowflakeParameters: Schema.optionalKey(SnowflakeParameters),
  AmazonElasticsearchParameters: Schema.optionalKey(
    AmazonElasticsearchParameters,
  ),
  AmazonOpenSearchParameters: Schema.optionalKey(AmazonOpenSearchParameters),
  PostgreSqlParameters: Schema.optionalKey(PostgreSqlParameters),
  AuroraParameters: Schema.optionalKey(AuroraParameters),
  S3Parameters: Schema.optionalKey(S3Parameters),
  TrinoParameters: Schema.optionalKey(TrinoParameters),
  DatabricksParameters: Schema.optionalKey(DatabricksParameters),
}).annotate({
  description:
    "<p>The parameters that Amazon QuickSight uses to connect to your underlying data source.\n            This is a variant type structure. For this structure to be valid, only one of the\n            attributes can be non-null.</p>",
  identifier: "DataSourceParameters_3",
});

const CredentialPair_1 = Schema.Struct({
  AlternateDataSourceParameters: Schema.optionalKey(
    Schema.Array(DataSourceParameters_3)
      .annotate({
        description:
          "<p>A set of alternate data source parameters that you want to share for these\n            credentials. The credentials are applied in tandem with the data source parameters when\n            you copy a data source by using a create or update request. The API operation compares\n            the <code>DataSourceParameters</code> structure that's in the request with the\n            structures in the <code>AlternateDataSourceParameters</code> allow list. If the\n            structures are an exact match, the request is allowed to use the new data source with\n            the existing credentials. If the <code>AlternateDataSourceParameters</code> list is\n            null, the <code>DataSourceParameters</code> originally used with these\n                <code>Credentials</code> is automatically allowed.</p>",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
  Username: Schema.String.annotate({ description: "<p>User name.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  Password: Schema.String.annotate({ description: "<p>Password.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
}).annotate({
  description:
    "<p>The combination of user name and password that are used as credentials.</p>",
  identifier: "CredentialPair_1",
});

const DataSourceCredentials_1 = Schema.Struct({
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  CopySourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) of a data source that has the credential pair that you\n            want to use. When <code>CopySourceArn</code> is not null, the credential pair from the\n            data source in the ARN is used as the credentials for the\n            <code>DataSourceCredentials</code> structure.</p>",
    }).check(resourcePattern_4),
  ),
  CredentialPair: Schema.optionalKey(CredentialPair_1),
  KeyPairCredentials: Schema.optionalKey(KeyPairCredentials),
}).annotate({
  description:
    "<p>Data source credentials. This is a variant type structure. For this structure to be\n            valid, only one of the attributes can be non-null.</p>",
  identifier: "DataSourceCredentials_1",
});

export type AWSDataSourceProps = typeof AWSDataSourcePropsSchema.Type;

export const AWSDataSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "quicksight",
  resource: "datasource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AwsAccountId"], ["DataSourceId"], ["Type"]],
  },
  primaryIdentifier: ["/properties/AwsAccountId", "/properties/DataSourceId"],
});

export const AWSDataSourcePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ErrorInfo: Schema.optionalKey(DataSourceErrorInfo),
    FolderArns: Schema.optionalKey(ResourceInputItems),
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
    ),
    DataSourceParameters: Schema.optionalKey(DataSourceParameters),
    Type: DataSourceType,
    VpcConnectionProperties: Schema.optionalKey(VpcConnectionProperties),
    AlternateDataSourceParameters: Schema.optionalKey(
      Schema.Array(DataSourceParameters_1)
        .annotate({
          description:
            "<p>A set of alternate data source parameters that you want to share for the credentials\n            stored with this data source. The credentials are applied in tandem with the data source\n            parameters when you copy a data source by using a create or update request. The API\n            operation compares the <code>DataSourceParameters</code> structure that's in the request\n            with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the\n            structures are an exact match, the request is allowed to use the credentials from this\n            existing data source. If the <code>AlternateDataSourceParameters</code> list is null,\n            the <code>Credentials</code> originally used with this <code>DataSourceParameters</code>\n            are automatically allowed.</p>",
        })
        .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
    ),
    AwsAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(12),
        resourcePattern_5,
      ),
    ),
    Permissions: Schema.optionalKey(ResourceInputItems_1),
    SslProperties: Schema.optionalKey(SslProperties),
    Credentials: Schema.optionalKey(DataSourceCredentials),
    DataSourceId: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSDataSourceResourceSchema,
);

export type AWSDataSourceOutputs = typeof AWSDataSourceOutputsSchema.Type;

export const AWSDataSourceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The Amazon Resource Name (ARN) of the data source.</p>",
    }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The time that this data source was created.</p>",
      format: "date-time",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The last time that this data source was updated.</p>",
      format: "date-time",
    }),
  ),
  Status: Schema.optionalKey(ResourceStatus),
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_5,
    ),
  ),
  DataSourceId: Schema.optionalKey(Schema.String),
});

export type AWSDataSourceRequest = typeof AWSDataSourceRequestSchema.Type;

export const AWSDataSourceRequestSchema = Schema.Struct({
  ErrorInfo: Schema.optionalKey(DataSourceErrorInfo),
  FolderArns: Schema.optionalKey(ResourceInputItems),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  DataSourceParameters: Schema.optionalKey(DataSourceParameters_3),
  Type: DataSourceType,
  VpcConnectionProperties: Schema.optionalKey(VpcConnectionProperties),
  AlternateDataSourceParameters: Schema.optionalKey(
    Schema.Array(DataSourceParameters_3)
      .annotate({
        description:
          "<p>A set of alternate data source parameters that you want to share for the credentials\n            stored with this data source. The credentials are applied in tandem with the data source\n            parameters when you copy a data source by using a create or update request. The API\n            operation compares the <code>DataSourceParameters</code> structure that's in the request\n            with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the\n            structures are an exact match, the request is allowed to use the credentials from this\n            existing data source. If the <code>AlternateDataSourceParameters</code> list is null,\n            the <code>Credentials</code> originally used with this <code>DataSourceParameters</code>\n            are automatically allowed.</p>",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_5,
    ),
  ),
  Permissions: Schema.optionalKey(ResourceInputItems_1),
  SslProperties: Schema.optionalKey(SslProperties),
  Credentials: Schema.optionalKey(DataSourceCredentials_1),
  DataSourceId: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSDataSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("datasource"),
});

/**
 * The AWSDataSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataSourceResource<
  Props = AWSDataSourceProps,
> extends ResourceDeclaration<
  typeof AWSDataSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.Status),
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.AwsAccountId),
    );
  }
  /**
   * The DataSourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataSourceId() {
    return this.readOutput(
      "DataSourceId",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.DataSourceId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataSourceResource(fields);
}

/**
 * The AWSDataSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataSource = Effect.fn("AWSDataSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataSourceResourceTypeSchema,
    {
      propsSchema: AWSDataSourcePropsSchema,
      requestSchema: AWSDataSourceRequestSchema,
      outputsSchema: AWSDataSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataSourceResource = createAWSDataSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
