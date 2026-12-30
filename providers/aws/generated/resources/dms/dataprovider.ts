// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const DmsSslModeValue = Schema.Literals([
  "none",
  "require",
  "verify-ca",
  "verify-full",
]).annotate({ identifier: "DmsSslModeValue" });

const MongoDbSslModeValue = Schema.Literals([
  "none",
  "require",
  "verify-full",
]).annotate({ identifier: "MongoDbSslModeValue" });

const MongoDbAuthType = Schema.Literals(["no", "password"]).annotate({
  identifier: "MongoDbAuthType",
});

const MongoDbAuthMechanism = Schema.Literals([
  "default",
  "mongodb_cr",
  "scram_sha_1",
]).annotate({ identifier: "MongoDbAuthMechanism" });

const Db2SslModeValue = Schema.Literals(["none", "verify-ca"]).annotate({
  identifier: "Db2SslModeValue",
});

const SybaseSslModeValue = Schema.Literals([
  "none",
  "require",
  "verify-ca",
]).annotate({ identifier: "SybaseSslModeValue" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DataProviderName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes a name to identify the data provider.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  DataProviderIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes an identifier for the data provider. It is used for describing/deleting/modifying can be name/arn",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The optional description of the data provider.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Engine: Schema.Literals([
    "aurora",
    "aurora_postgresql",
    "mysql",
    "oracle",
    "postgres",
    "sqlserver",
    "redshift",
    "mariadb",
    "mongodb",
    "docdb",
    "db2",
    "db2_zos",
    "sybase",
  ]).annotate({
    description: "The property describes a data engine for the data provider.",
  }),
  ExactSettings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The property describes the exact settings which can be modified",
    }),
  ),
  Settings: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        PostgreSqlSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          DatabaseName: Schema.String,
          SslMode: DmsSslModeValue,
          CertificateArn: Schema.optionalKey(Schema.String),
        }).annotate({ description: "PostgreSqlSettings property identifier." }),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          SslMode: DmsSslModeValue,
          CertificateArn: Schema.optionalKey(Schema.String),
        }).annotate({ description: "MySqlSettings property identifier." }),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          DatabaseName: Schema.String,
          SslMode: DmsSslModeValue,
          CertificateArn: Schema.optionalKey(Schema.String),
          AsmServer: Schema.optionalKey(Schema.String),
          SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
          SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
            Schema.String,
          ),
          SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
            Schema.String,
          ),
          SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
            Schema.String,
          ),
        }).annotate({ description: "OracleSettings property identifier." }),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          DatabaseName: Schema.String,
          SslMode: DmsSslModeValue,
          CertificateArn: Schema.optionalKey(Schema.String),
        }).annotate({
          description: "MicrosoftSqlServerSettings property identifier.",
        }),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          DatabaseName: Schema.String,
        }).annotate({ description: "RedshiftSettings property identifier." }),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          DatabaseName: Schema.String,
          SslMode: Schema.optionalKey(MongoDbSslModeValue),
          CertificateArn: Schema.optionalKey(Schema.String),
        }).annotate({ description: "DocDbSettings property identifier." }),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          SslMode: DmsSslModeValue,
          CertificateArn: Schema.optionalKey(Schema.String),
        }).annotate({ description: "MariaDbSettings property identifier." }),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          DatabaseName: Schema.optionalKey(Schema.String),
          SslMode: Schema.optionalKey(MongoDbSslModeValue),
          CertificateArn: Schema.optionalKey(Schema.String),
          AuthType: Schema.optionalKey(MongoDbAuthType),
          AuthSource: Schema.optionalKey(Schema.String),
          AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
        }).annotate({ description: "MongoDbSettings property identifier." }),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          DatabaseName: Schema.String,
          SslMode: Db2SslModeValue,
          CertificateArn: Schema.optionalKey(Schema.String),
        }).annotate({ description: "IbmDb2LuwSettings property identifier." }),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          DatabaseName: Schema.String,
          SslMode: Db2SslModeValue,
          CertificateArn: Schema.optionalKey(Schema.String),
        }).annotate({ description: "IbmDb2zOsSettings property identifier." }),
        SybaseAseSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            EncryptPassword: Schema.optionalKey(Schema.Boolean),
            SslMode: SybaseSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "SybaseAseSettings property identifier.",
          }),
        ),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
      Schema.Struct({
        PostgreSqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "PostgreSqlSettings property identifier.",
          }),
        ),
        MySqlSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MySqlSettings property identifier." }),
        ),
        OracleSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
            AsmServer: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
            SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionSecretId: Schema.optionalKey(
              Schema.String,
            ),
            SecretsManagerSecurityDbEncryptionAccessRoleArn: Schema.optionalKey(
              Schema.String,
            ),
          }).annotate({ description: "OracleSettings property identifier." }),
        ),
        MicrosoftSqlServerSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "MicrosoftSqlServerSettings property identifier.",
          }),
        ),
        RedshiftSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
          }).annotate({ description: "RedshiftSettings property identifier." }),
        ),
        MariaDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            SslMode: DmsSslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "MariaDbSettings property identifier." }),
        ),
        DocDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({ description: "DocDbSettings property identifier." }),
        ),
        MongoDbSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.optionalKey(Schema.String),
            SslMode: Schema.optionalKey(MongoDbSslModeValue),
            CertificateArn: Schema.optionalKey(Schema.String),
            AuthType: Schema.optionalKey(MongoDbAuthType),
            AuthSource: Schema.optionalKey(Schema.String),
            AuthMechanism: Schema.optionalKey(MongoDbAuthMechanism),
          }).annotate({ description: "MongoDbSettings property identifier." }),
        ),
        IbmDb2LuwSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2LuwSettings property identifier.",
          }),
        ),
        IbmDb2zOsSettings: Schema.optionalKey(
          Schema.Struct({
            ServerName: Schema.String,
            Port: Schema.Int,
            DatabaseName: Schema.String,
            SslMode: Db2SslModeValue,
            CertificateArn: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "IbmDb2zOsSettings property identifier.",
          }),
        ),
        SybaseAseSettings: Schema.Struct({
          ServerName: Schema.String,
          Port: Schema.Int,
          DatabaseName: Schema.optionalKey(Schema.String),
          EncryptPassword: Schema.optionalKey(Schema.Boolean),
          SslMode: SybaseSslModeValue,
          CertificateArn: Schema.optionalKey(Schema.String),
        }).annotate({ description: "SybaseAseSettings property identifier." }),
      }).annotate({
        description:
          "The property identifies the exact type of settings for the data provider.",
      }),
    ]),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSDataProviderProps = typeof AWSDataProviderPropsSchema.Type;

export const AWSDataProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dms",
    resource: "dataprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/DataProviderArn"],
  });

export const AWSDataProviderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataProviderResourceSchema,
);

export type AWSDataProviderOutputs = typeof AWSDataProviderOutputsSchema.Type;

export const AWSDataProviderOutputsSchema = Schema.Struct({
  DataProviderArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The data provider ARN." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
  DataProviderCreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The data provider creation time.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(40)),
  ),
});

export type AWSDataProviderRequest = typeof AWSDataProviderRequestSchema.Type;

export const AWSDataProviderRequestSchema = ResourceInputProperties;

/**
 * The AWSDataProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("dataprovider"),
});

/**
 * The AWSDataProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataProviderResource<
  Props = AWSDataProviderProps,
> extends ResourceDeclaration<
  typeof AWSDataProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The DataProviderArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataProviderArn() {
    return this.readOutput(
      "DataProviderArn",
      Schema.requiredKey(AWSDataProviderOutputsSchema.fields.DataProviderArn),
    );
  }
  /**
   * The DataProviderCreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataProviderCreationTime() {
    return this.readOutput(
      "DataProviderCreationTime",
      Schema.requiredKey(
        AWSDataProviderOutputsSchema.fields.DataProviderCreationTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataProviderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataProviderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataProviderResource(fields);
}

/**
 * The AWSDataProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataProvider = Effect.fn("AWSDataProvider")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataProviderPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataProviderResourceTypeSchema,
    {
      propsSchema: AWSDataProviderPropsSchema,
      requestSchema: AWSDataProviderRequestSchema,
      outputsSchema: AWSDataProviderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataProviderResource = createAWSDataProviderDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
