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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:]*:iam::\\d{12}:role(\\/[a-zA-Z0-9+=,.@_-]+)*\\/[a-zA-Z0-9+=,.@_-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]{2}-[a-z]{4,10}-\\d$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\u0020-\\uD7FF\\uE000-\\uFFFF\\t]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[\\w][\\w\\.\\-_]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[a-z0-9]+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^\\S+$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[\\x20-\\x7E]*$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^([a-zA-Z0-9_=]+)\\.([a-zA-Z0-9_=]+)\\.([a-zA-Z0-9_\\-\\+\\/=]*)$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp(
    "^(https?):\\/\\/[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]$",
    "u",
  ),
);

const resourcePattern_14 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-(cn|us-gov|iso(-[bef])?))?:secretsmanager:.*$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^$|arn:aws[a-z0-9-]*:kms:.*$", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp("^[\\u0020-\\uD7FF\\uE000-\\uFFFF\\r\\n\\t]*$", "u"),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-]+$", "u"),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp("^[\\S]*$", "u"),
);

const resourcePattern_21 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:]*:secretsmanager:[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]:\\d{12}:secret:.*$",
    "u",
  ),
);

const resourcePattern_22 = Schema.isPattern(
  new globalThis.RegExp(
    "^cron\\((\\b[0-5]?[0-9]\\b) (\\b2[0-3]\\b|\\b[0-1]?[0-9]\\b) ([-?*,/\\dLW]){1,83} ([-*,/\\d]|[a-zA-Z]{3}){1,23} ([-?#*,/\\dL]|[a-zA-Z]{3}){1,13} ([^\\)]+)\\)$",
    "u",
  ),
);

const resourcePattern_23 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9_-]+$", "u"),
);

const resourcePattern_24 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-(cn|us-gov|iso(-[bef])?))?:(elasticmapreduce|emr-serverless|emr-containers):.*",
    "u",
  ),
);

const resourcePattern_25 = Schema.isPattern(
  new globalThis.RegExp("^s3:\\/\\/.+$", "u"),
);

const resourcePattern_26 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:[a-z0-9\\-]+:[a-z0-9\\-]*:[0-9]*:.*",
    "u",
  ),
);

const resourcePattern_27 = Schema.isPattern(
  new globalThis.RegExp("^\\w+\\.\\w+$", "u"),
);

const resourcePattern_28 = Schema.isPattern(
  new globalThis.RegExp("^[G|Z].*$", "u"),
);

const resourcePattern_29 = Schema.isPattern(
  new globalThis.RegExp("s3:\\/\\/.+", "u"),
);

const resourcePattern_30 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9\\-]+", "u"),
);

const resourcePattern_31 = Schema.isPattern(
  new globalThis.RegExp("^[\\S\\s]*$", "u"),
);

const resourcePattern_32 = Schema.isPattern(
  new globalThis.RegExp("^dzd[_-][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_33 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9_\\-]+$", "u"),
);

const resourcePattern_34 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const AwsLocation = Schema.Struct({
  AccessRole: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  ),
  AwsAccountId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  AwsRegion: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  IamConnectionId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_4),
  ),
}).annotate({
  description: "AWS Location of project",
  identifier: "AwsLocation",
});

const PropertyMap = Schema.Record(
  Schema.String.check(resourcePattern_5),
  Schema.Union([
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_5,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ description: "Property Map", identifier: "PropertyMap" });

const ConnectionConfiguration = Schema.Struct({
  Classification: Schema.optionalKey(
    Schema.String.annotate({
      description: "The classification of the connection configuration.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_6),
  ),
  Properties: Schema.optionalKey(PropertyMap),
}).annotate({
  description: "A configuration of the connection.",
  identifier: "ConnectionConfiguration",
});

const AthenaPropertiesInput = Schema.Struct({
  WorkgroupName: Schema.String.check(
    Schema.isMaxCodePoints(128),
    resourcePattern_7,
  ),
}).annotate({
  description: "Athena Properties Input",
  identifier: "AthenaPropertiesInput",
});

const ResourceInputProperties = Schema.Struct({
  AthenaProperties: AthenaPropertiesInput,
}).annotate({ title: "AthenaProperties" });

const ConnectionProperties = Schema.Record(
  Schema.String.check(resourcePattern_8),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "Connection Properties",
  identifier: "ConnectionProperties",
});

const PhysicalConnectionRequirements = Schema.Struct({
  SubnetId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_9),
  ),
  SubnetIdList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_9),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
  SecurityGroupIdList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description: "Physical Connection Requirements",
  identifier: "PhysicalConnectionRequirements",
});

const GlueConnectionType = Schema.String.annotate({
  description: "Glue Connection Type",
  identifier: "GlueConnectionType",
});

const ComputeEnvironments = Schema.String.annotate({
  description: "Compute Environments",
  identifier: "ComputeEnvironments",
});

const ResourceInputItems = Schema.Array(ComputeEnvironments).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50),
);

const AuthenticationType = Schema.Literals([
  "BASIC",
  "OAUTH2",
  "CUSTOM",
]).annotate({
  description: "Authentication Type",
  identifier: "AuthenticationType",
});

const OAuth2GrantType = Schema.Literals([
  "AUTHORIZATION_CODE",
  "CLIENT_CREDENTIALS",
  "JWT_BEARER",
]).annotate({
  description: "OAuth2 Grant Type",
  identifier: "OAuth2GrantType",
});

const OAuth2ClientApplication = Schema.Struct({
  UserManagedClientApplicationClientId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_10),
  ),
  AWSManagedClientApplicationReference: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_10),
  ),
}).annotate({
  description: "OAuth2 Client Application",
  identifier: "OAuth2ClientApplication",
});

const TokenUrlParametersMap = Schema.Record(
  Schema.String.check(resourcePattern_8),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "The token URL parameters.",
  identifier: "TokenUrlParametersMap",
});

const AuthorizationCodeProperties = Schema.Struct({
  AuthorizationCode: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  RedirectUri: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512)),
  ),
}).annotate({
  description: "Authorization Code Properties",
  identifier: "AuthorizationCodeProperties",
});

const GlueOAuth2Credentials = Schema.Struct({
  UserManagedClientApplicationClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_11),
  ),
  AccessToken: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(4096), resourcePattern_11),
  ),
  RefreshToken: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(4096), resourcePattern_11),
  ),
  JwtToken: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(8000), resourcePattern_12),
  ),
}).annotate({
  description: "Glue OAuth2 Credentials",
  identifier: "GlueOAuth2Credentials",
});

const OAuth2Properties = Schema.Struct({
  OAuth2GrantType: Schema.optionalKey(OAuth2GrantType),
  OAuth2ClientApplication: Schema.optionalKey(OAuth2ClientApplication),
  TokenUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_13),
  ),
  TokenUrlParametersMap: Schema.optionalKey(TokenUrlParametersMap),
  AuthorizationCodeProperties: Schema.optionalKey(AuthorizationCodeProperties),
  OAuth2Credentials: Schema.optionalKey(GlueOAuth2Credentials),
}).annotate({
  description: "OAuth2 Properties",
  identifier: "OAuth2Properties",
});

const BasicAuthenticationCredentials = Schema.Struct({
  UserName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_10),
  ),
  Password: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_14),
  ),
}).annotate({
  description: "Basic Authentication Credentials",
  identifier: "BasicAuthenticationCredentials",
});

const CredentialMap = Schema.Record(
  Schema.String.check(resourcePattern_8),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ description: "Credential Map", identifier: "CredentialMap" });

const AuthenticationConfigurationInput = Schema.Struct({
  AuthenticationType: Schema.optionalKey(AuthenticationType),
  OAuth2Properties: Schema.optionalKey(OAuth2Properties),
  SecretArn: Schema.optionalKey(Schema.String.check(resourcePattern_15)),
  KmsKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_16)),
  BasicAuthenticationCredentials: Schema.optionalKey(
    BasicAuthenticationCredentials,
  ),
  CustomAuthenticationCredentials: Schema.optionalKey(CredentialMap),
}).annotate({
  description: "Authentication Configuration Input",
  identifier: "AuthenticationConfigurationInput",
});

const GlueConnectionInput = Schema.Struct({
  ConnectionProperties: Schema.optionalKey(ConnectionProperties),
  PhysicalConnectionRequirements: Schema.optionalKey(
    PhysicalConnectionRequirements,
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_5,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_17),
  ),
  ConnectionType: Schema.optionalKey(GlueConnectionType),
  MatchCriteria: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(10)),
  ),
  ValidateCredentials: Schema.optionalKey(Schema.Boolean),
  ValidateForComputeEnvironments: Schema.optionalKey(ResourceInputItems),
  SparkProperties: Schema.optionalKey(PropertyMap),
  AthenaProperties: Schema.optionalKey(PropertyMap),
  PythonProperties: Schema.optionalKey(PropertyMap),
  AuthenticationConfiguration: Schema.optionalKey(
    AuthenticationConfigurationInput,
  ),
}).annotate({
  description: "Glue Connection Input",
  identifier: "GlueConnectionInput",
});

const GluePropertiesInput = Schema.Struct({
  GlueConnectionInput: Schema.optionalKey(GlueConnectionInput),
}).annotate({
  description: "Glue Properties Input",
  identifier: "GluePropertiesInput",
});

const HyperPodPropertiesInput = Schema.Struct({
  ClusterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_18,
  ),
}).annotate({
  description: "HyperPod Properties Input",
  identifier: "HyperPodPropertiesInput",
});

const ResourceInputProperties_1 = Schema.Struct({
  HyperPodProperties: HyperPodPropertiesInput,
}).annotate({ title: "HyperPodProperties" });

const IamPropertiesInput = Schema.Struct({
  GlueLineageSyncEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "IAM Properties Input",
  identifier: "IamPropertiesInput",
});

const ResourceInputProperties_2 = Schema.Struct({
  IamProperties: IamPropertiesInput,
}).annotate({ title: "IamProperties" });

const RedshiftStorageProperties = Schema.Union(
  [
    Schema.Struct({
      ClusterName: Schema.String.check(
        Schema.isMaxCodePoints(63),
        resourcePattern_19,
      ),
    }).annotate({ title: "ClusterName" }),
    Schema.Struct({
      WorkgroupName: Schema.String.check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(64),
        resourcePattern_19,
      ),
    }).annotate({ title: "WorkgroupName" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RedshiftStorageProperties" });

const UsernamePassword = Schema.Struct({
  Password: Schema.String.check(Schema.isMaxCodePoints(64), resourcePattern_20),
  Username: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_20,
  ),
}).annotate({
  description: "The username and password to be used for authentication.",
  identifier: "UsernamePassword",
});

const RedshiftCredentials = Schema.Union(
  [
    Schema.Struct({
      SecretArn: Schema.String.check(
        Schema.isMaxCodePoints(2048),
        resourcePattern_21,
      ),
    }).annotate({ title: "SecretArn" }),
    Schema.Struct({ UsernamePassword: UsernamePassword }).annotate({
      title: "UsernamePassword",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RedshiftCredentials" });

const LineageSyncSchedule = Schema.Struct({
  Schedule: Schema.optionalKey(Schema.String.check(resourcePattern_22)),
}).annotate({
  description: "Lineage Sync Schedule",
  identifier: "LineageSyncSchedule",
});

const RedshiftLineageSyncConfigurationInput = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Schedule: Schema.optionalKey(LineageSyncSchedule),
}).annotate({
  description: "Redshift Lineage Sync Configuration Input",
  identifier: "RedshiftLineageSyncConfigurationInput",
});

const RedshiftPropertiesInput = Schema.Struct({
  Storage: Schema.optionalKey(RedshiftStorageProperties),
  DatabaseName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_23,
    ),
  ),
  Host: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_20),
  ),
  Port: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  Credentials: Schema.optionalKey(RedshiftCredentials),
  LineageSync: Schema.optionalKey(RedshiftLineageSyncConfigurationInput),
}).annotate({
  description: "Redshift Properties Input",
  identifier: "RedshiftPropertiesInput",
});

const ResourceInputProperties_3 = Schema.Struct({
  RedshiftProperties: RedshiftPropertiesInput,
}).annotate({ title: "RedshiftProperties" });

const SparkEmrPropertiesInput = Schema.Struct({
  ComputeArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_24),
  ),
  InstanceProfileArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  ),
  JavaVirtualEnv: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_20),
  ),
  LogUri: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_25),
  ),
  PythonVirtualEnv: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_20),
  ),
  RuntimeRole: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  ),
  TrustedCertificatesS3Uri: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_25),
  ),
  ManagedEndpointArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description: "Spark EMR Properties Input.",
  identifier: "SparkEmrPropertiesInput",
});

const ResourceInputProperties_4 = Schema.Struct({
  SparkEmrProperties: SparkEmrPropertiesInput,
}).annotate({ title: "SparkEmrProperties" });

const AmazonQPropertiesInput = Schema.Struct({
  IsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Specifies whether Amazon Q is enabled for the connection",
    }),
  ),
  AuthMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The authentication mode of the connection's AmazonQ properties",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  ProfileArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_26),
  ),
}).annotate({
  description: "Amazon Q properties of the connection.",
  identifier: "AmazonQPropertiesInput",
});

const ResourceInputProperties_5 = Schema.Struct({
  AmazonQProperties: AmazonQPropertiesInput,
}).annotate({ title: "AmazonQProperties" });

const SparkGlueArgs = Schema.Struct({
  Connection: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_4),
  ),
}).annotate({ description: "Spark Glue Args.", identifier: "SparkGlueArgs" });

const SparkGluePropertiesInput = Schema.Struct({
  AdditionalArgs: Schema.optionalKey(SparkGlueArgs),
  GlueConnectionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_20,
    ),
  ),
  GlueVersion: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_27),
  ),
  IdleTimeout: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3000),
    ),
  ),
  JavaVirtualEnv: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_20),
  ),
  NumberOfWorkers: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  PythonVirtualEnv: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_20),
  ),
  WorkerType: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_28),
  ),
}).annotate({
  description: "Spark Glue Properties Input.",
  identifier: "SparkGluePropertiesInput",
});

const ResourceInputProperties_6 = Schema.Struct({
  SparkGlueProperties: SparkGluePropertiesInput,
}).annotate({ title: "SparkGlueProperties" });

const S3PropertiesInput = Schema.Struct({
  S3Uri: Schema.String.annotate({
    description:
      "The Amazon S3 URI that's part of the Amazon S3 properties of a connection.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_29),
  S3AccessGrantLocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon S3 Access Grant location ID that's part of the Amazon S3 properties of a connection.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_30),
  ),
  RegisterS3AccessGrantLocation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to register the S3 Access Grant location.",
    }),
  ),
}).annotate({
  description: "S3 Properties Input",
  identifier: "S3PropertiesInput",
});

const ResourceInputProperties_7 = Schema.Struct({
  S3Properties: S3PropertiesInput,
}).annotate({ title: "S3Properties" });

const MlflowPropertiesInput = Schema.Struct({
  TrackingServerArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the MLflow tracking server",
    }),
  ),
}).annotate({
  description: "MLflow Properties Input",
  identifier: "MlflowPropertiesInput",
});

const ResourceInputProperties_8 = Schema.Struct({
  MlflowProperties: MlflowPropertiesInput,
}).annotate({ title: "MlflowProperties" });

const WorkflowsMwaaPropertiesInput = Schema.Struct({
  MwaaEnvironmentName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the MWAA environment.",
    }),
  ),
}).annotate({
  description: "Workflows MWAA Properties Input",
  identifier: "WorkflowsMwaaPropertiesInput",
});

const ResourceInputProperties_9 = Schema.Struct({
  WorkflowsMwaaProperties: WorkflowsMwaaPropertiesInput,
}).annotate({ title: "WorkflowsMwaaProperties" });

const WorkflowsServerlessPropertiesInput = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Workflows Serverless Properties Input",
  identifier: "WorkflowsServerlessPropertiesInput",
});

const ResourceInputProperties_10 = Schema.Struct({
  WorkflowsServerlessProperties: WorkflowsServerlessPropertiesInput,
}).annotate({ title: "WorkflowsServerlessProperties" });

const LakehousePropertiesInput = Schema.Struct({
  GlueLineageSyncEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether Glue lineage sync is enabled for the lakehouse connection.",
    }),
  ),
}).annotate({
  description: "Lakehouse Properties Input",
  identifier: "LakehousePropertiesInput",
});

const ResourceInputProperties_11 = Schema.Struct({
  LakehouseProperties: LakehousePropertiesInput,
}).annotate({ title: "LakehouseProperties" });

const ConnectionPropertiesInput = Schema.Union(
  [
    ResourceInputProperties,
    Schema.Struct({ GlueProperties: GluePropertiesInput }).annotate({
      title: "GlueProperties",
    }),
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    ResourceInputProperties_4,
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    ResourceInputProperties_7,
    ResourceInputProperties_8,
    ResourceInputProperties_9,
    ResourceInputProperties_10,
    ResourceInputProperties_11,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ConnectionPropertiesInput" });

const ResourceInputAlternatives = Schema.Literals([
  "DOMAIN",
  "PROJECT",
]).annotate({ description: "The scope of the connection." });

const ConnectionType = Schema.String.annotate({
  description: "Connection Type",
  identifier: "ConnectionType",
});

const PropertyMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_5),
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
).annotate({ description: "Property Map", identifier: "PropertyMap_1" });

const ConnectionConfiguration_1 = Schema.Struct({
  Classification: Schema.optionalKey(
    Schema.String.annotate({
      description: "The classification of the connection configuration.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_6),
  ),
  Properties: Schema.optionalKey(PropertyMap_1),
}).annotate({
  description: "A configuration of the connection.",
  identifier: "ConnectionConfiguration_1",
});

const ConnectionProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_8),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
).annotate({
  description: "Connection Properties",
  identifier: "ConnectionProperties_1",
});

const TokenUrlParametersMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_8),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
).annotate({
  description: "The token URL parameters.",
  identifier: "TokenUrlParametersMap_1",
});

const OAuth2Properties_1 = Schema.Struct({
  OAuth2GrantType: Schema.optionalKey(OAuth2GrantType),
  OAuth2ClientApplication: Schema.optionalKey(OAuth2ClientApplication),
  TokenUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_13),
  ),
  TokenUrlParametersMap: Schema.optionalKey(TokenUrlParametersMap_1),
  AuthorizationCodeProperties: Schema.optionalKey(AuthorizationCodeProperties),
  OAuth2Credentials: Schema.optionalKey(GlueOAuth2Credentials),
}).annotate({
  description: "OAuth2 Properties",
  identifier: "OAuth2Properties_1",
});

const CredentialMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_8),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
).annotate({ description: "Credential Map", identifier: "CredentialMap_1" });

const AuthenticationConfigurationInput_1 = Schema.Struct({
  AuthenticationType: Schema.optionalKey(AuthenticationType),
  OAuth2Properties: Schema.optionalKey(OAuth2Properties_1),
  SecretArn: Schema.optionalKey(Schema.String.check(resourcePattern_15)),
  KmsKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_16)),
  BasicAuthenticationCredentials: Schema.optionalKey(
    BasicAuthenticationCredentials,
  ),
  CustomAuthenticationCredentials: Schema.optionalKey(CredentialMap_1),
}).annotate({
  description: "Authentication Configuration Input",
  identifier: "AuthenticationConfigurationInput_1",
});

const GlueConnectionInput_1 = Schema.Struct({
  ConnectionProperties: Schema.optionalKey(ConnectionProperties_1),
  PhysicalConnectionRequirements: Schema.optionalKey(
    PhysicalConnectionRequirements,
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_5,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_17),
  ),
  ConnectionType: Schema.optionalKey(GlueConnectionType),
  MatchCriteria: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(10)),
  ),
  ValidateCredentials: Schema.optionalKey(Schema.Boolean),
  ValidateForComputeEnvironments: Schema.optionalKey(ResourceInputItems),
  SparkProperties: Schema.optionalKey(PropertyMap_1),
  AthenaProperties: Schema.optionalKey(PropertyMap_1),
  PythonProperties: Schema.optionalKey(PropertyMap_1),
  AuthenticationConfiguration: Schema.optionalKey(
    AuthenticationConfigurationInput_1,
  ),
}).annotate({
  description: "Glue Connection Input",
  identifier: "GlueConnectionInput_1",
});

const GluePropertiesInput_1 = Schema.Struct({
  GlueConnectionInput: Schema.optionalKey(GlueConnectionInput_1),
}).annotate({
  description: "Glue Properties Input",
  identifier: "GluePropertiesInput_1",
});

const ConnectionPropertiesInput_1 = Schema.Union(
  [
    ResourceInputProperties,
    Schema.Struct({ GlueProperties: GluePropertiesInput_1 }).annotate({
      title: "GlueProperties",
    }),
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    ResourceInputProperties_4,
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    ResourceInputProperties_7,
    ResourceInputProperties_8,
    ResourceInputProperties_9,
    ResourceInputProperties_10,
    ResourceInputProperties_11,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ConnectionPropertiesInput_1" });

export type AWSConnectionProps = typeof AWSConnectionPropsSchema.Type;

export const AWSConnectionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datazone",
  resource: "connection",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DomainIdentifier"],
      ["EnableTrustedIdentityPropagation"],
      ["EnvironmentIdentifier"],
      ["ProjectIdentifier"],
      ["Name"],
      ["Scope"],
    ],
  },
  primaryIdentifier: ["/properties/DomainId", "/properties/ConnectionId"],
});

export const AWSConnectionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AwsLocation: Schema.optionalKey(AwsLocation),
    Configurations: Schema.optionalKey(
      Schema.Array(ConnectionConfiguration).annotate({
        description: "The configurations of the connection.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the connection.",
      }).check(Schema.isMaxCodePoints(128), resourcePattern_31),
    ),
    DomainIdentifier: Schema.String.annotate({
      description:
        "The identifier of the domain in which the connection is created.",
    }).check(resourcePattern_32),
    EnableTrustedIdentityPropagation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether the trusted identity propagation is enabled",
      }),
    ),
    EnvironmentIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of the environment in which the connection is created.",
      }),
    ),
    ProjectIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of the project in which the connection should be created. If ",
      }),
    ),
    Name: Schema.String.annotate({
      description: "The name of the connection.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_6),
    Props: Schema.optionalKey(ConnectionPropertiesInput),
    Scope: Schema.optionalKey(ResourceInputAlternatives),
  }),
  AWSConnectionResourceSchema,
);

export type AWSConnectionOutputs = typeof AWSConnectionOutputsSchema.Type;

export const AWSConnectionOutputsSchema = Schema.Struct({
  ConnectionId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the connection." }).check(
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the domain in which the connection is created.",
    }).check(resourcePattern_32),
  ),
  DomainUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the domain unit in which the connection is created.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_33,
    ),
  ),
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the environment in which the connection is created.",
    }).check(resourcePattern_34),
  ),
  EnvironmentUserRole: Schema.optionalKey(
    Schema.String.annotate({
      description: "The role of the user in the environment.",
    }),
  ),
  ProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the project in which the connection is created.",
    }).check(resourcePattern_34),
  ),
  Type: Schema.optionalKey(ConnectionType),
});

export type AWSConnectionRequest = typeof AWSConnectionRequestSchema.Type;

export const AWSConnectionRequestSchema = Schema.Struct({
  AwsLocation: Schema.optionalKey(AwsLocation),
  Configurations: Schema.optionalKey(
    Schema.Array(ConnectionConfiguration_1).annotate({
      description: "The configurations of the connection.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the connection.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_31),
  ),
  DomainIdentifier: Schema.String.annotate({
    description:
      "The identifier of the domain in which the connection is created.",
  }).check(resourcePattern_32),
  EnableTrustedIdentityPropagation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the trusted identity propagation is enabled",
    }),
  ),
  EnvironmentIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the environment in which the connection is created.",
    }),
  ),
  ProjectIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the project in which the connection should be created. If ",
    }),
  ),
  Name: Schema.String.annotate({
    description: "The name of the connection.",
  }).check(Schema.isMaxCodePoints(64), resourcePattern_6),
  Props: Schema.optionalKey(ConnectionPropertiesInput_1),
  Scope: Schema.optionalKey(ResourceInputAlternatives),
});

/**
 * The AWSConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("connection"),
});

/**
 * The AWSConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectionResource<
  Props = AWSConnectionProps,
> extends ResourceDeclaration<
  typeof AWSConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionId() {
    return this.readOutput(
      "ConnectionId",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.ConnectionId),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The DomainUnitId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainUnitId() {
    return this.readOutput(
      "DomainUnitId",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.DomainUnitId),
    );
  }
  /**
   * The EnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentId() {
    return this.readOutput(
      "EnvironmentId",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.EnvironmentId),
    );
  }
  /**
   * The EnvironmentUserRole getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentUserRole() {
    return this.readOutput(
      "EnvironmentUserRole",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.EnvironmentUserRole),
    );
  }
  /**
   * The ProjectId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectId() {
    return this.readOutput(
      "ProjectId",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.ProjectId),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.Type),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectionResource(fields);
}

/**
 * The AWSConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnection = Effect.fn("AWSConnection")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectionResourceTypeSchema,
    {
      propsSchema: AWSConnectionPropsSchema,
      requestSchema: AWSConnectionRequestSchema,
      outputsSchema: AWSConnectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectionResource = createAWSConnectionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
