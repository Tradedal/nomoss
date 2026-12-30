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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("arn:.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:.*:secretsmanager:[a-zA-Z0-9\\-]+:\\d{12}:secret:[a-zA-Z0-9\\-/_+=.@]+",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:.*:iam::\\d{12}:role\\/[a-zA-Z_0-9+=,.@\\-_/]+",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("s3:\\/\\/.*", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("https:.*", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9\\._\\-]+", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^$|\\.[0-9a-z!\\-_.*'()]+", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "([a-zA-Z0-9_-]+\\.){2,3}vpce\\.[a-zA-Z0-9-]*\\.vpce-svc-[a-zA-Z0-9-]{17}$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(".+?\\.snowflakecomputing\\.com", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("[\\u0001-\\uFFFF]*", "u"),
);

const resourcePattern_13 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^\\S+$", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp("^(?!\\s*$).+", "u"),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*$", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*$", "u"),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9._-]+", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "AWS_OWNED_CMK",
  "CUSTOMER_MANAGED_CMK",
]);

const DeliveryStreamEncryptionConfigurationInput = Schema.Struct({
  KeyType: ResourceInputAlternatives,
  KeyARN: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kms"),
            resource: Schema.Literal("key"),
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
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_1,
      ),
    ]),
  ),
}).annotate({ identifier: "DeliveryStreamEncryptionConfigurationInput" });

const HttpEndpointCommonAttribute = Schema.Struct({
  AttributeValue: Schema.String.check(Schema.isMaxCodePoints(1024)),
  AttributeName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "HttpEndpointCommonAttribute" });

const HttpEndpointRequestConfiguration = Schema.Struct({
  CommonAttributes: Schema.optionalKey(
    Schema.Array(HttpEndpointCommonAttribute).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
  ContentEncoding: Schema.optionalKey(Schema.Literals(["NONE", "GZIP"])),
}).annotate({ identifier: "HttpEndpointRequestConfiguration" });

const BufferingHints = Schema.Struct({
  IntervalInSeconds: Schema.optionalKey(Schema.Int),
  SizeInMBs: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "BufferingHints" });

const ResourceInputAlternatives_1 = Schema.Literals([
  "UNCOMPRESSED",
  "GZIP",
  "ZIP",
  "Snappy",
  "HADOOP_SNAPPY",
]);

const KMSEncryptionConfig = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig" });

const EncryptionConfiguration = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration" });

const CloudWatchLoggingOptions = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions" });

const S3DestinationConfiguration = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration" });

const RetryOptions = Schema.Struct({
  DurationInSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RetryOptions" });

const SecretsManagerConfiguration = Schema.Struct({
  SecretARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  Enabled: Schema.Boolean,
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "SecretsManagerConfiguration" });

const HttpEndpointConfiguration = Schema.Struct({
  AccessKey: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(4096)),
  ),
  Url: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "HttpEndpointConfiguration" });

const ResourceInputAlternatives_2 = Schema.Literals([
  "RecordDeAggregation",
  "Decompression",
  "CloudWatchLogProcessing",
  "Lambda",
  "MetadataExtraction",
  "AppendDelimiterToRecord",
]);

const ResourceInputAlternatives_3 = Schema.Union([
  Schema.String,
  Schema.String,
  Schema.String,
]);

const ProcessorParameter = Schema.Struct({
  ParameterValue: Schema.Union([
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
    ResourceInputAlternatives_3,
  ]),
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter" });

const Processor = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor" });

const ProcessingConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration" });

const CloudWatchLoggingOptions_1 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_1" });

const HttpEndpointDestinationConfiguration = Schema.Struct({
  RequestConfiguration: Schema.optionalKey(HttpEndpointRequestConfiguration),
  S3Configuration: S3DestinationConfiguration,
  BufferingHints: Schema.optionalKey(BufferingHints),
  RetryOptions: Schema.optionalKey(RetryOptions),
  SecretsManagerConfiguration: Schema.optionalKey(SecretsManagerConfiguration),
  EndpointConfiguration: HttpEndpointConfiguration,
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_1),
  S3BackupMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpEndpointDestinationConfiguration" });

const KinesisStreamSourceConfiguration = Schema.Struct({
  KinesisStreamARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesis"),
          resource: Schema.Literal("stream"),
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "KinesisStreamSourceConfiguration" });

const ResourceInputAlternatives_4 = Schema.Literals([
  "DatabaseAsSource",
  "DirectPut",
  "KinesisStreamAsSource",
  "MSKAsSource",
]);

const CatalogConfiguration = Schema.Struct({
  CatalogArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
  WarehouseLocation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
}).annotate({ identifier: "CatalogConfiguration" });

const KMSEncryptionConfig_1 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_1" });

const EncryptionConfiguration_1 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_1),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_1" });

const CloudWatchLoggingOptions_2 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_2" });

const S3DestinationConfiguration_1 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_1),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_2),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_1" });

const UniqueKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "UniqueKey",
  }),
);

const PartitionField = Schema.Struct({
  SourceName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
}).annotate({ identifier: "PartitionField" });

const DestinationTableConfiguration = Schema.Struct({
  DestinationDatabaseName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  S3ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  DestinationTableName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  UniqueKeys: Schema.optionalKey(
    Schema.Array(UniqueKey).check(Schema.isUnique()),
  ),
  PartitionSpec: Schema.optionalKey(
    Schema.Struct({
      Identity: Schema.optionalKey(
        Schema.Array(PartitionField).check(Schema.isUnique()),
      ),
    }),
  ),
}).annotate({ identifier: "DestinationTableConfiguration" });

const DestinationTableConfigurationList = Schema.Array(
  DestinationTableConfiguration,
).annotate({ identifier: "DestinationTableConfigurationList" });

const TableCreationConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TableCreationConfiguration" });

const ResourceInputAlternatives_5 = Schema.Literals([
  "AllData",
  "FailedDataOnly",
]);

const ProcessorParameter_1 = Schema.Struct({
  ParameterValue: Schema.Union([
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
    ResourceInputAlternatives_3,
  ]),
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter_1" });

const Processor_1 = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter_1).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor_1" });

const ProcessingConfiguration_1 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor_1).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration_1" });

const SchemaEvolutionConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SchemaEvolutionConfiguration" });

const CloudWatchLoggingOptions_3 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_3" });

const IcebergDestinationConfiguration = Schema.Struct({
  CatalogConfiguration: CatalogConfiguration,
  S3Configuration: S3DestinationConfiguration_1,
  DestinationTableConfigurationList: Schema.optionalKey(
    DestinationTableConfigurationList,
  ),
  BufferingHints: Schema.optionalKey(BufferingHints),
  TableCreationConfiguration: Schema.optionalKey(TableCreationConfiguration),
  RetryOptions: Schema.optionalKey(RetryOptions),
  s3BackupMode: Schema.optionalKey(ResourceInputAlternatives_5),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_1),
  SchemaEvolutionConfiguration: Schema.optionalKey(
    SchemaEvolutionConfiguration,
  ),
  AppendOnly: Schema.optionalKey(Schema.Boolean),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_3),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
}).annotate({ identifier: "IcebergDestinationConfiguration" });

const KMSEncryptionConfig_2 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_2" });

const EncryptionConfiguration_2 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_2),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_2" });

const CloudWatchLoggingOptions_4 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_4" });

const S3DestinationConfiguration_2 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_2),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_4),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_2" });

const KMSEncryptionConfig_3 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_3" });

const EncryptionConfiguration_3 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_3),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_3" });

const CloudWatchLoggingOptions_5 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_5" });

const S3DestinationConfiguration_3 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_3),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_5),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_3" });

const CopyCommand = Schema.Struct({
  DataTableName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  CopyOptions: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(204800)),
  ),
  DataTableColumns: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(204800)),
  ),
}).annotate({ identifier: "CopyCommand" });

const RedshiftRetryOptions = Schema.Struct({
  DurationInSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RedshiftRetryOptions" });

const ProcessorParameter_2 = Schema.Struct({
  ParameterValue: Schema.Union([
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
    ResourceInputAlternatives_3,
  ]),
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter_2" });

const Processor_2 = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter_2).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor_2" });

const ProcessingConfiguration_2 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor_2).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration_2" });

const CloudWatchLoggingOptions_6 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_6" });

const ResourceInputAlternatives_6 = Schema.Literals(["Disabled", "Enabled"]);

const RedshiftDestinationConfiguration = Schema.Struct({
  S3BackupConfiguration: Schema.optionalKey(S3DestinationConfiguration_2),
  S3Configuration: S3DestinationConfiguration_3,
  Username: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  CopyCommand: CopyCommand,
  RetryOptions: Schema.optionalKey(RedshiftRetryOptions),
  SecretsManagerConfiguration: Schema.optionalKey(SecretsManagerConfiguration),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_2),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_6),
  ClusterJDBCURL: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
  Password: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(6), Schema.isMaxCodePoints(512)),
  ),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_6),
}).annotate({ identifier: "RedshiftDestinationConfiguration" });

const ResourceInputAlternatives_7 = Schema.Literals([
  "NoRotation",
  "OneHour",
  "OneDay",
  "OneWeek",
  "OneMonth",
]);

const ProcessorParameter_3 = Schema.Struct({
  ParameterValue: Schema.Union([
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
    ResourceInputAlternatives_3,
  ]),
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter_3" });

const Processor_3 = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter_3).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor_3" });

const ProcessingConfiguration_3 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor_3).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration_3" });

const ResourceInputAlternatives_8 = Schema.Literals([
  "FailedDocumentsOnly",
  "AllDocuments",
]);

const DocumentIdOptions = Schema.Struct({
  DefaultDocumentIdFormat: Schema.Literals([
    "FIREHOSE_DEFAULT",
    "NO_DOCUMENT_ID",
  ]),
}).annotate({ identifier: "DocumentIdOptions" });

const KMSEncryptionConfig_4 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_4" });

const EncryptionConfiguration_4 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_4),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_4" });

const CloudWatchLoggingOptions_7 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_7" });

const S3DestinationConfiguration_4 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_4),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_7),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_4" });

const AmazonopensearchserviceBufferingHints = Schema.Struct({
  IntervalInSeconds: Schema.optionalKey(Schema.Int),
  SizeInMBs: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AmazonopensearchserviceBufferingHints" });

const AmazonopensearchserviceRetryOptions = Schema.Struct({
  DurationInSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AmazonopensearchserviceRetryOptions" });

const ResourceInputItems = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique());

const VpcConfiguration = Schema.Struct({
  SubnetIds: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("subnet"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["SubnetId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ]),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique()),
  SecurityGroupIds: ResourceInputItems,
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "VpcConfiguration" });

const CloudWatchLoggingOptions_8 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_8" });

const AmazonopensearchserviceDestinationConfiguration = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  IndexRotationPeriod: Schema.optionalKey(ResourceInputAlternatives_7),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_3),
  ClusterEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
  DomainARN: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("opensearchservice"),
            resource: Schema.Literal("domain"),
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
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_1,
      ),
    ]),
  ),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_8),
  IndexName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(80),
  ),
  DocumentIdOptions: Schema.optionalKey(DocumentIdOptions),
  S3Configuration: S3DestinationConfiguration_4,
  BufferingHints: Schema.optionalKey(AmazonopensearchserviceBufferingHints),
  RetryOptions: Schema.optionalKey(AmazonopensearchserviceRetryOptions),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_8),
}).annotate({ identifier: "AmazonopensearchserviceDestinationConfiguration" });

const AuthenticationConfiguration = Schema.Struct({
  Connectivity: Schema.Literals(["PUBLIC", "PRIVATE"]),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
}).annotate({ identifier: "AuthenticationConfiguration" });

const MSKSourceConfiguration = Schema.Struct({
  AuthenticationConfiguration: AuthenticationConfiguration,
  ReadFromTimestamp: Schema.optionalKey(Schema.String),
  MSKClusterARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  TopicName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
}).annotate({ identifier: "MSKSourceConfiguration" });

const DirectPutSourceConfiguration = Schema.Struct({
  ThroughputHintInMBs: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ identifier: "DirectPutSourceConfiguration" });

const KMSEncryptionConfig_5 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_5" });

const EncryptionConfiguration_5 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_5),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_5" });

const CloudWatchLoggingOptions_9 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_9" });

const S3DestinationConfiguration_5 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_5),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_9),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_5" });

const SplunkBufferingHints = Schema.Struct({
  IntervalInSeconds: Schema.optionalKey(Schema.Int),
  SizeInMBs: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SplunkBufferingHints" });

const SplunkRetryOptions = Schema.Struct({
  DurationInSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SplunkRetryOptions" });

const ResourceInputAlternatives_9 = Schema.Literals(["Raw", "Event"]);

const ProcessorParameter_4 = Schema.Struct({
  ParameterValue: Schema.Union([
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
    ResourceInputAlternatives_3,
  ]),
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter_4" });

const Processor_4 = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter_4).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor_4" });

const ProcessingConfiguration_4 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor_4).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration_4" });

const CloudWatchLoggingOptions_10 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_10" });

const SplunkDestinationConfiguration = Schema.Struct({
  HECEndpoint: Schema.String.check(Schema.isMaxCodePoints(2048)),
  S3Configuration: S3DestinationConfiguration_5,
  BufferingHints: Schema.optionalKey(SplunkBufferingHints),
  HECToken: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  RetryOptions: Schema.optionalKey(SplunkRetryOptions),
  HECEndpointType: ResourceInputAlternatives_9,
  SecretsManagerConfiguration: Schema.optionalKey(SecretsManagerConfiguration),
  HECAcknowledgmentTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(180),
      Schema.isLessThanOrEqualTo(600),
    ),
  ),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_4),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_10),
  S3BackupMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SplunkDestinationConfiguration" });

const KMSEncryptionConfig_6 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_6" });

const EncryptionConfiguration_6 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_6),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_6" });

const CloudWatchLoggingOptions_11 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_11" });

const S3DestinationConfiguration_6 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_6),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_11),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_6" });

const ResourceInputAlternatives_10 = Schema.Literals([
  "UNCOMPRESSED",
  "GZIP",
  "ZIP",
  "Snappy",
  "HADOOP_SNAPPY",
]);

const HiveJsonSerDe = Schema.Struct({
  TimestampFormats: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "HiveJsonSerDe" });

const OpenXJsonSerDe = Schema.Struct({
  ConvertDotsInJsonKeysToUnderscores: Schema.optionalKey(Schema.Boolean),
  ColumnToJsonKeyMappings: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_7),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  CaseInsensitive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "OpenXJsonSerDe" });

const Deserializer = Schema.Struct({
  HiveJsonSerDe: Schema.optionalKey(HiveJsonSerDe),
  OpenXJsonSerDe: Schema.optionalKey(OpenXJsonSerDe),
}).annotate({ identifier: "Deserializer" });

const InputFormatConfiguration = Schema.Struct({
  Deserializer: Schema.optionalKey(Deserializer),
}).annotate({ identifier: "InputFormatConfiguration" });

const SchemaConfiguration = Schema.Struct({
  VersionId: Schema.optionalKey(Schema.String),
  TableName: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("database"),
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
      Schema.String,
    ]),
  ),
  Region: Schema.optionalKey(Schema.String),
  CatalogId: Schema.optionalKey(Schema.String),
  RoleARN: Schema.optionalKey(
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
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_1,
      ),
    ]),
  ),
}).annotate({ identifier: "SchemaConfiguration" });

const OrcSerDe = Schema.Struct({
  PaddingTolerance: Schema.optionalKey(Schema.Finite),
  Compression: Schema.optionalKey(Schema.String),
  StripeSizeBytes: Schema.optionalKey(Schema.Int),
  BloomFilterColumns: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  BloomFilterFalsePositiveProbability: Schema.optionalKey(Schema.Finite),
  EnablePadding: Schema.optionalKey(Schema.Boolean),
  FormatVersion: Schema.optionalKey(Schema.String),
  RowIndexStride: Schema.optionalKey(Schema.Int),
  BlockSizeBytes: Schema.optionalKey(Schema.Int),
  DictionaryKeyThreshold: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "OrcSerDe" });

const ParquetSerDe = Schema.Struct({
  Compression: Schema.optionalKey(Schema.String),
  BlockSizeBytes: Schema.optionalKey(Schema.Int),
  EnableDictionaryCompression: Schema.optionalKey(Schema.Boolean),
  PageSizeBytes: Schema.optionalKey(Schema.Int),
  MaxPaddingBytes: Schema.optionalKey(Schema.Int),
  WriterVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ParquetSerDe" });

const Serializer = Schema.Struct({
  OrcSerDe: Schema.optionalKey(OrcSerDe),
  ParquetSerDe: Schema.optionalKey(ParquetSerDe),
}).annotate({ identifier: "Serializer" });

const OutputFormatConfiguration = Schema.Struct({
  Serializer: Schema.optionalKey(Serializer),
}).annotate({ identifier: "OutputFormatConfiguration" });

const DataFormatConversionConfiguration = Schema.Struct({
  InputFormatConfiguration: Schema.optionalKey(InputFormatConfiguration),
  Enabled: Schema.optionalKey(Schema.Boolean),
  SchemaConfiguration: Schema.optionalKey(SchemaConfiguration),
  OutputFormatConfiguration: Schema.optionalKey(OutputFormatConfiguration),
}).annotate({ identifier: "DataFormatConversionConfiguration" });

const KMSEncryptionConfig_7 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_7" });

const EncryptionConfiguration_7 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_7),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_7" });

const DynamicPartitioningConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  RetryOptions: Schema.optionalKey(RetryOptions),
}).annotate({ identifier: "DynamicPartitioningConfiguration" });

const ProcessorParameter_5 = Schema.Struct({
  ParameterValue: Schema.Union([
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
    ResourceInputAlternatives_3,
  ]),
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter_5" });

const Processor_5 = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter_5).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor_5" });

const ProcessingConfiguration_5 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor_5).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration_5" });

const ResourceInputAlternatives_11 = Schema.Literals(["Disabled", "Enabled"]);

const CloudWatchLoggingOptions_12 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_12" });

const ExtendedS3DestinationConfiguration = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  S3BackupConfiguration: Schema.optionalKey(S3DestinationConfiguration_6),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_10),
  DataFormatConversionConfiguration: Schema.optionalKey(
    DataFormatConversionConfiguration,
  ),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_7),
  CustomTimeZone: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(50)),
  ),
  DynamicPartitioningConfiguration: Schema.optionalKey(
    DynamicPartitioningConfiguration,
  ),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_5),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_11),
  BufferingHints: Schema.optionalKey(BufferingHints),
  FileExtension: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_8),
  ),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_12),
}).annotate({ identifier: "ExtendedS3DestinationConfiguration" });

const KMSEncryptionConfig_8 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_8" });

const EncryptionConfiguration_8 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_8),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_8" });

const CloudWatchLoggingOptions_13 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_13" });

const S3DestinationConfiguration_7 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_8),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_13),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_7" });

const AmazonOpenSearchServerlessBufferingHints = Schema.Struct({
  IntervalInSeconds: Schema.optionalKey(Schema.Int),
  SizeInMBs: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AmazonOpenSearchServerlessBufferingHints" });

const AmazonOpenSearchServerlessRetryOptions = Schema.Struct({
  DurationInSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AmazonOpenSearchServerlessRetryOptions" });

const VpcConfiguration_1 = Schema.Struct({
  SubnetIds: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("subnet"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["SubnetId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ]),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique()),
  SecurityGroupIds: ResourceInputItems,
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "VpcConfiguration_1" });

const ProcessorParameter_6 = Schema.Struct({
  ParameterValue: Schema.Union([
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
    ResourceInputAlternatives_3,
  ]),
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter_6" });

const Processor_6 = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter_6).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor_6" });

const ProcessingConfiguration_6 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor_6).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration_6" });

const CloudWatchLoggingOptions_14 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_14" });

const ResourceInputAlternatives_12 = Schema.Literals([
  "FailedDocumentsOnly",
  "AllDocuments",
]);

const AmazonOpenSearchServerlessDestinationConfiguration = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(80),
  ),
  S3Configuration: S3DestinationConfiguration_7,
  BufferingHints: Schema.optionalKey(AmazonOpenSearchServerlessBufferingHints),
  RetryOptions: Schema.optionalKey(AmazonOpenSearchServerlessRetryOptions),
  CollectionEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration_1),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_6),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_14),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_12),
}).annotate({
  identifier: "AmazonOpenSearchServerlessDestinationConfiguration",
});

const ResourceInputAlternatives_13 = Schema.Literals([
  "NoRotation",
  "OneHour",
  "OneDay",
  "OneWeek",
  "OneMonth",
]);

const ProcessorParameter_7 = Schema.Struct({
  ParameterValue: Schema.Union([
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
    ResourceInputAlternatives_3,
  ]),
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter_7" });

const Processor_7 = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter_7).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor_7" });

const ProcessingConfiguration_7 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor_7).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration_7" });

const ResourceInputAlternatives_14 = Schema.Union([
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
]);

const ResourceInputAlternatives_15 = Schema.Literals([
  "FailedDocumentsOnly",
  "AllDocuments",
]);

const KMSEncryptionConfig_9 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_9" });

const EncryptionConfiguration_9 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_9),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_9" });

const CloudWatchLoggingOptions_15 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_15" });

const S3DestinationConfiguration_8 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_9),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_15),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_8" });

const ElasticsearchBufferingHints = Schema.Struct({
  IntervalInSeconds: Schema.optionalKey(Schema.Int),
  SizeInMBs: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ElasticsearchBufferingHints" });

const ElasticsearchRetryOptions = Schema.Struct({
  DurationInSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ElasticsearchRetryOptions" });

const VpcConfiguration_2 = Schema.Struct({
  SubnetIds: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("subnet"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["SubnetId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ]),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique()),
  SecurityGroupIds: ResourceInputItems,
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "VpcConfiguration_2" });

const CloudWatchLoggingOptions_16 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_16" });

const ElasticsearchDestinationConfiguration = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  IndexRotationPeriod: Schema.optionalKey(ResourceInputAlternatives_13),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_7),
  ClusterEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
  DomainARN: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("elasticsearch"),
            resource: Schema.Literal("domain"),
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
            service: Schema.Literal("opensearchservice"),
            resource: Schema.Literal("domain"),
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
      ResourceInputAlternatives_14,
    ]),
  ),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_15),
  IndexName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(80),
  ),
  DocumentIdOptions: Schema.optionalKey(DocumentIdOptions),
  S3Configuration: S3DestinationConfiguration_8,
  BufferingHints: Schema.optionalKey(ElasticsearchBufferingHints),
  RetryOptions: Schema.optionalKey(ElasticsearchRetryOptions),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration_2),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_16),
}).annotate({ identifier: "ElasticsearchDestinationConfiguration" });

const SnowflakeVpcConfiguration = Schema.Struct({
  PrivateLinkVpceId: Schema.String.check(
    Schema.isMinCodePoints(47),
    Schema.isMaxCodePoints(255),
    resourcePattern_9,
  ),
}).annotate({ identifier: "SnowflakeVpcConfiguration" });

const ResourceInputAlternatives_16 = Schema.Literals([
  "JSON_MAPPING",
  "VARIANT_CONTENT_MAPPING",
  "VARIANT_CONTENT_AND_METADATA_MAPPING",
]);

const SnowflakeRoleConfiguration = Schema.Struct({
  SnowflakeRole: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SnowflakeRoleConfiguration" });

const ProcessorParameter_8 = Schema.Struct({
  ParameterValue: Schema.Union([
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
    ResourceInputAlternatives_3,
  ]),
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter_8" });

const Processor_8 = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter_8).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor_8" });

const ProcessingConfiguration_8 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor_8).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration_8" });

const ResourceInputAlternatives_17 = Schema.Literals([
  "FailedDataOnly",
  "AllData",
]);

const KMSEncryptionConfig_10 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_10" });

const EncryptionConfiguration_10 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_10),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_10" });

const CloudWatchLoggingOptions_17 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_17" });

const S3DestinationConfiguration_9 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_10),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_17),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_9" });

const SnowflakeBufferingHints = Schema.Struct({
  IntervalInSeconds: Schema.optionalKey(Schema.Int),
  SizeInMBs: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SnowflakeBufferingHints" });

const SnowflakeRetryOptions = Schema.Struct({
  DurationInSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SnowflakeRetryOptions" });

const CloudWatchLoggingOptions_18 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_18" });

const SnowflakeDestinationConfiguration = Schema.Struct({
  PrivateKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(256),
      Schema.isMaxCodePoints(4096),
      resourcePattern_10,
    ),
  ),
  User: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Table: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  SnowflakeVpcConfiguration: Schema.optionalKey(SnowflakeVpcConfiguration),
  DataLoadingOption: Schema.optionalKey(ResourceInputAlternatives_16),
  Schema: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  ContentColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  SecretsManagerConfiguration: Schema.optionalKey(SecretsManagerConfiguration),
  SnowflakeRoleConfiguration: Schema.optionalKey(SnowflakeRoleConfiguration),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_8),
  AccountUrl: Schema.String.check(
    Schema.isMinCodePoints(24),
    Schema.isMaxCodePoints(2048),
    resourcePattern_11,
  ),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_17),
  S3Configuration: S3DestinationConfiguration_9,
  BufferingHints: Schema.optionalKey(SnowflakeBufferingHints),
  MetaDataColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Database: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  RetryOptions: Schema.optionalKey(SnowflakeRetryOptions),
  KeyPassphrase: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(7), Schema.isMaxCodePoints(255)),
  ),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_18),
}).annotate({ identifier: "SnowflakeDestinationConfiguration" });

const DatabaseColumnName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(194),
  resourcePattern_12.annotate({
    expected: "a string matching the RegExp [\\u0001-\\uFFFF]*",
    identifier: "DatabaseColumnName",
  }),
);

const DatabaseColumns = Schema.Struct({
  Exclude: Schema.optionalKey(Schema.Array(DatabaseColumnName)),
  Include: Schema.optionalKey(Schema.Array(DatabaseColumnName)),
}).annotate({ identifier: "DatabaseColumns" });

const DatabaseName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_12.annotate({
    expected: "a string matching the RegExp [\\u0001-\\uFFFF]*",
    identifier: "DatabaseName",
  }),
);

const Databases = Schema.Struct({
  Exclude: Schema.optionalKey(Schema.Array(DatabaseName)),
  Include: Schema.optionalKey(Schema.Array(DatabaseName)),
}).annotate({ identifier: "Databases" });

const DatabaseTableName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(129),
  resourcePattern_12.annotate({
    expected: "a string matching the RegExp [\\u0001-\\uFFFF]*",
    identifier: "DatabaseTableName",
  }),
);

const DatabaseSourceAuthenticationConfiguration = Schema.Struct({
  SecretsManagerConfiguration: SecretsManagerConfiguration,
}).annotate({ identifier: "DatabaseSourceAuthenticationConfiguration" });

const DatabaseTables = Schema.Struct({
  Exclude: Schema.optionalKey(Schema.Array(DatabaseTableName)),
  Include: Schema.optionalKey(Schema.Array(DatabaseTableName)),
}).annotate({ identifier: "DatabaseTables" });

const VpcEndpointServiceName = Schema.String.check(
  Schema.isMinCodePoints(47),
  Schema.isMaxCodePoints(255),
  resourcePattern_9.annotate({
    expected:
      "a string matching the RegExp ([a-zA-Z0-9_-]+\\.){2,3}vpce\\.[a-zA-Z0-9-]*\\.vpce-svc-[a-zA-Z0-9-]{17}$",
    identifier: "VpcEndpointServiceName",
  }),
);

const DatabaseSourceVPCConfiguration = Schema.Struct({
  VpcEndpointServiceName: VpcEndpointServiceName,
}).annotate({ identifier: "DatabaseSourceVPCConfiguration" });

const DatabaseSourceConfiguration = Schema.Struct({
  Digest: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_13,
    ),
  ),
  Port: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  ),
  PublicCertificate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(4096),
      resourcePattern_13,
    ),
  ),
  Columns: Schema.optionalKey(DatabaseColumns),
  Type: Schema.Literals(["MySQL", "PostgreSQL"]),
  SurrogateKeys: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_14,
      ),
    ),
  ),
  Databases: Databases,
  Endpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_15,
  ),
  SSLMode: Schema.optionalKey(Schema.Literals(["Disabled", "Enabled"])),
  SnapshotWatermarkTable: DatabaseTableName,
  DatabaseSourceAuthenticationConfiguration:
    DatabaseSourceAuthenticationConfiguration,
  Tables: DatabaseTables,
  DatabaseSourceVPCConfiguration: DatabaseSourceVPCConfiguration,
}).annotate({ identifier: "DatabaseSourceConfiguration" });

const KMSEncryptionConfig_11 = Schema.Struct({
  AWSKMSKeyARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
    Schema.String,
  ]),
}).annotate({ identifier: "KMSEncryptionConfig_11" });

const EncryptionConfiguration_11 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_11),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_11" });

const CloudWatchLoggingOptions_19 = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CloudWatchLoggingOptions_19" });

const S3DestinationConfiguration_10 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_11),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_19),
  RoleARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration_10" });

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_16),
  ),
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_17,
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50),
);

const DeliveryStreamEncryptionConfigurationInput_1 = Schema.Struct({
  KeyType: ResourceInputAlternatives,
  KeyARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "DeliveryStreamEncryptionConfigurationInput_1" });

const KMSEncryptionConfig_12 = Schema.Struct({
  AWSKMSKeyARN: Schema.String,
}).annotate({ identifier: "KMSEncryptionConfig_12" });

const EncryptionConfiguration_12 = Schema.Struct({
  KMSEncryptionConfig: Schema.optionalKey(KMSEncryptionConfig_12),
  NoEncryptionConfig: Schema.optionalKey(Schema.Literal("NoEncryption")),
}).annotate({ identifier: "EncryptionConfiguration_12" });

const CloudWatchLoggingOptions_20 = Schema.Struct({
  LogStreamName: Schema.optionalKey(Schema.String),
  Enabled: Schema.optionalKey(Schema.Boolean),
  LogGroupName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CloudWatchLoggingOptions_20" });

const S3DestinationConfiguration_11 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  BucketARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  BufferingHints: Schema.optionalKey(BufferingHints),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_12),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
}).annotate({ identifier: "S3DestinationConfiguration_11" });

const ProcessorParameter_9 = Schema.Struct({
  ParameterValue: ResourceInputAlternatives_3,
  ParameterName: Schema.String,
}).annotate({ identifier: "ProcessorParameter_9" });

const Processor_9 = Schema.Struct({
  Type: ResourceInputAlternatives_2,
  Parameters: Schema.optionalKey(
    Schema.Array(ProcessorParameter_9).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "Processor_9" });

const ProcessingConfiguration_9 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Processors: Schema.optionalKey(
    Schema.Array(Processor_9).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ProcessingConfiguration_9" });

const HttpEndpointDestinationConfiguration_1 = Schema.Struct({
  RequestConfiguration: Schema.optionalKey(HttpEndpointRequestConfiguration),
  S3Configuration: S3DestinationConfiguration_11,
  BufferingHints: Schema.optionalKey(BufferingHints),
  RetryOptions: Schema.optionalKey(RetryOptions),
  SecretsManagerConfiguration: Schema.optionalKey(SecretsManagerConfiguration),
  EndpointConfiguration: HttpEndpointConfiguration,
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_9),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
  S3BackupMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpEndpointDestinationConfiguration_1" });

const KinesisStreamSourceConfiguration_1 = Schema.Struct({
  KinesisStreamARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
}).annotate({ identifier: "KinesisStreamSourceConfiguration_1" });

const IcebergDestinationConfiguration_1 = Schema.Struct({
  CatalogConfiguration: CatalogConfiguration,
  S3Configuration: S3DestinationConfiguration_11,
  DestinationTableConfigurationList: Schema.optionalKey(
    DestinationTableConfigurationList,
  ),
  BufferingHints: Schema.optionalKey(BufferingHints),
  TableCreationConfiguration: Schema.optionalKey(TableCreationConfiguration),
  RetryOptions: Schema.optionalKey(RetryOptions),
  s3BackupMode: Schema.optionalKey(ResourceInputAlternatives_5),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_9),
  SchemaEvolutionConfiguration: Schema.optionalKey(
    SchemaEvolutionConfiguration,
  ),
  AppendOnly: Schema.optionalKey(Schema.Boolean),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
}).annotate({ identifier: "IcebergDestinationConfiguration_1" });

const RedshiftDestinationConfiguration_1 = Schema.Struct({
  S3BackupConfiguration: Schema.optionalKey(S3DestinationConfiguration_11),
  S3Configuration: S3DestinationConfiguration_11,
  Username: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  CopyCommand: CopyCommand,
  RetryOptions: Schema.optionalKey(RedshiftRetryOptions),
  SecretsManagerConfiguration: Schema.optionalKey(SecretsManagerConfiguration),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_9),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
  ClusterJDBCURL: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  Password: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(6), Schema.isMaxCodePoints(512)),
  ),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_6),
}).annotate({ identifier: "RedshiftDestinationConfiguration_1" });

const VpcConfiguration_3 = Schema.Struct({
  SubnetIds: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique()),
  SecurityGroupIds: ResourceInputItems,
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
}).annotate({ identifier: "VpcConfiguration_3" });

const AmazonopensearchserviceDestinationConfiguration_1 = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  IndexRotationPeriod: Schema.optionalKey(ResourceInputAlternatives_7),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_9),
  ClusterEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
  DomainARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_8),
  IndexName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(80),
  ),
  DocumentIdOptions: Schema.optionalKey(DocumentIdOptions),
  S3Configuration: S3DestinationConfiguration_11,
  BufferingHints: Schema.optionalKey(AmazonopensearchserviceBufferingHints),
  RetryOptions: Schema.optionalKey(AmazonopensearchserviceRetryOptions),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration_3),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
}).annotate({
  identifier: "AmazonopensearchserviceDestinationConfiguration_1",
});

const SplunkDestinationConfiguration_1 = Schema.Struct({
  HECEndpoint: Schema.String.check(Schema.isMaxCodePoints(2048)),
  S3Configuration: S3DestinationConfiguration_11,
  BufferingHints: Schema.optionalKey(SplunkBufferingHints),
  HECToken: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  RetryOptions: Schema.optionalKey(SplunkRetryOptions),
  HECEndpointType: ResourceInputAlternatives_9,
  SecretsManagerConfiguration: Schema.optionalKey(SecretsManagerConfiguration),
  HECAcknowledgmentTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(180),
      Schema.isLessThanOrEqualTo(600),
    ),
  ),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_9),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
  S3BackupMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SplunkDestinationConfiguration_1" });

const OpenXJsonSerDe_1 = Schema.Struct({
  ConvertDotsInJsonKeysToUnderscores: Schema.optionalKey(Schema.Boolean),
  ColumnToJsonKeyMappings: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_7), Schema.String),
  ),
  CaseInsensitive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "OpenXJsonSerDe_1" });

const Deserializer_1 = Schema.Struct({
  HiveJsonSerDe: Schema.optionalKey(HiveJsonSerDe),
  OpenXJsonSerDe: Schema.optionalKey(OpenXJsonSerDe_1),
}).annotate({ identifier: "Deserializer_1" });

const InputFormatConfiguration_1 = Schema.Struct({
  Deserializer: Schema.optionalKey(Deserializer_1),
}).annotate({ identifier: "InputFormatConfiguration_1" });

const SchemaConfiguration_1 = Schema.Struct({
  VersionId: Schema.optionalKey(Schema.String),
  TableName: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  CatalogId: Schema.optionalKey(Schema.String),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "SchemaConfiguration_1" });

const DataFormatConversionConfiguration_1 = Schema.Struct({
  InputFormatConfiguration: Schema.optionalKey(InputFormatConfiguration_1),
  Enabled: Schema.optionalKey(Schema.Boolean),
  SchemaConfiguration: Schema.optionalKey(SchemaConfiguration_1),
  OutputFormatConfiguration: Schema.optionalKey(OutputFormatConfiguration),
}).annotate({ identifier: "DataFormatConversionConfiguration_1" });

const ExtendedS3DestinationConfiguration_1 = Schema.Struct({
  ErrorOutputPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  S3BackupConfiguration: Schema.optionalKey(S3DestinationConfiguration_11),
  BucketARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  CompressionFormat: Schema.optionalKey(ResourceInputAlternatives_10),
  DataFormatConversionConfiguration: Schema.optionalKey(
    DataFormatConversionConfiguration_1,
  ),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_12),
  CustomTimeZone: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(50)),
  ),
  DynamicPartitioningConfiguration: Schema.optionalKey(
    DynamicPartitioningConfiguration,
  ),
  Prefix: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_9),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_11),
  BufferingHints: Schema.optionalKey(BufferingHints),
  FileExtension: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_8),
  ),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
}).annotate({ identifier: "ExtendedS3DestinationConfiguration_1" });

const AmazonOpenSearchServerlessDestinationConfiguration_1 = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(80),
  ),
  S3Configuration: S3DestinationConfiguration_11,
  BufferingHints: Schema.optionalKey(AmazonOpenSearchServerlessBufferingHints),
  RetryOptions: Schema.optionalKey(AmazonOpenSearchServerlessRetryOptions),
  CollectionEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration_3),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_9),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_12),
}).annotate({
  identifier: "AmazonOpenSearchServerlessDestinationConfiguration_1",
});

const ElasticsearchDestinationConfiguration_1 = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  IndexRotationPeriod: Schema.optionalKey(ResourceInputAlternatives_13),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_9),
  ClusterEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
  DomainARN: Schema.optionalKey(ResourceInputAlternatives_14),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_15),
  IndexName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(80),
  ),
  DocumentIdOptions: Schema.optionalKey(DocumentIdOptions),
  S3Configuration: S3DestinationConfiguration_11,
  BufferingHints: Schema.optionalKey(ElasticsearchBufferingHints),
  RetryOptions: Schema.optionalKey(ElasticsearchRetryOptions),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration_3),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
}).annotate({ identifier: "ElasticsearchDestinationConfiguration_1" });

const SnowflakeDestinationConfiguration_1 = Schema.Struct({
  PrivateKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(256),
      Schema.isMaxCodePoints(4096),
      resourcePattern_10,
    ),
  ),
  User: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Table: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  SnowflakeVpcConfiguration: Schema.optionalKey(SnowflakeVpcConfiguration),
  DataLoadingOption: Schema.optionalKey(ResourceInputAlternatives_16),
  Schema: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  ContentColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  SecretsManagerConfiguration: Schema.optionalKey(SecretsManagerConfiguration),
  SnowflakeRoleConfiguration: Schema.optionalKey(SnowflakeRoleConfiguration),
  ProcessingConfiguration: Schema.optionalKey(ProcessingConfiguration_9),
  AccountUrl: Schema.String.check(
    Schema.isMinCodePoints(24),
    Schema.isMaxCodePoints(2048),
    resourcePattern_11,
  ),
  RoleARN: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  S3BackupMode: Schema.optionalKey(ResourceInputAlternatives_17),
  S3Configuration: S3DestinationConfiguration_11,
  BufferingHints: Schema.optionalKey(SnowflakeBufferingHints),
  MetaDataColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Database: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  RetryOptions: Schema.optionalKey(SnowflakeRetryOptions),
  KeyPassphrase: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(7), Schema.isMaxCodePoints(255)),
  ),
  CloudWatchLoggingOptions: Schema.optionalKey(CloudWatchLoggingOptions_20),
}).annotate({ identifier: "SnowflakeDestinationConfiguration_1" });

export type AWSDeliveryStreamProps = typeof AWSDeliveryStreamPropsSchema.Type;

export const AWSDeliveryStreamResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "kinesisfirehose",
    resource: "deliverystream",
    operation: "create",
    stateSecretOutputKeys: [],
    stateSecretInputKeys: [
      "HttpEndpointDestinationConfiguration",
      "RedshiftDestinationConfiguration",
      "SnowflakeDestinationConfiguration",
      "SplunkDestinationConfiguration",
    ],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DeliveryStreamName"],
        ["DeliveryStreamType"],
        ["ElasticsearchDestinationConfiguration", "VpcConfiguration"],
        ["AmazonopensearchserviceDestinationConfiguration", "VpcConfiguration"],
        [
          "AmazonOpenSearchServerlessDestinationConfiguration",
          "VpcConfiguration",
        ],
        ["DatabaseSourceConfiguration"],
        ["KinesisStreamSourceConfiguration"],
        ["DirectPutSourceConfiguration"],
        ["MSKSourceConfiguration"],
        ["IcebergDestinationConfiguration", "CatalogConfiguration"],
        ["SnowflakeDestinationConfiguration", "SnowflakeVpcConfiguration"],
      ],
    },
    primaryIdentifier: ["/properties/DeliveryStreamName"],
  });

export const AWSDeliveryStreamPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DeliveryStreamEncryptionConfigurationInput: Schema.optionalKey(
      DeliveryStreamEncryptionConfigurationInput,
    ),
    HttpEndpointDestinationConfiguration: Schema.optionalKey(
      HttpEndpointDestinationConfiguration,
    ),
    KinesisStreamSourceConfiguration: Schema.optionalKey(
      KinesisStreamSourceConfiguration,
    ),
    DeliveryStreamType: Schema.optionalKey(ResourceInputAlternatives_4),
    IcebergDestinationConfiguration: Schema.optionalKey(
      IcebergDestinationConfiguration,
    ),
    RedshiftDestinationConfiguration: Schema.optionalKey(
      RedshiftDestinationConfiguration,
    ),
    AmazonopensearchserviceDestinationConfiguration: Schema.optionalKey(
      AmazonopensearchserviceDestinationConfiguration,
    ),
    MSKSourceConfiguration: Schema.optionalKey(MSKSourceConfiguration),
    DirectPutSourceConfiguration: Schema.optionalKey(
      DirectPutSourceConfiguration,
    ),
    SplunkDestinationConfiguration: Schema.optionalKey(
      SplunkDestinationConfiguration,
    ),
    ExtendedS3DestinationConfiguration: Schema.optionalKey(
      ExtendedS3DestinationConfiguration,
    ),
    AmazonOpenSearchServerlessDestinationConfiguration: Schema.optionalKey(
      AmazonOpenSearchServerlessDestinationConfiguration,
    ),
    ElasticsearchDestinationConfiguration: Schema.optionalKey(
      ElasticsearchDestinationConfiguration,
    ),
    SnowflakeDestinationConfiguration: Schema.optionalKey(
      SnowflakeDestinationConfiguration,
    ),
    DatabaseSourceConfiguration: Schema.optionalKey(
      DatabaseSourceConfiguration,
    ),
    S3DestinationConfiguration: Schema.optionalKey(
      S3DestinationConfiguration_10,
    ),
    DeliveryStreamName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kinesis"),
              resource: Schema.Literal("stream"),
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
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(64),
          resourcePattern_18,
        ),
      ]),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSDeliveryStreamResourceSchema,
);

export type AWSDeliveryStreamOutputs =
  typeof AWSDeliveryStreamOutputsSchema.Type;

export const AWSDeliveryStreamOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  DeliveryStreamName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_18,
    ),
  ),
});

export type AWSDeliveryStreamRequest =
  typeof AWSDeliveryStreamRequestSchema.Type;

export const AWSDeliveryStreamRequestSchema = Schema.Struct({
  DeliveryStreamEncryptionConfigurationInput: Schema.optionalKey(
    DeliveryStreamEncryptionConfigurationInput_1,
  ),
  HttpEndpointDestinationConfiguration: Schema.optionalKey(
    HttpEndpointDestinationConfiguration_1,
  ),
  KinesisStreamSourceConfiguration: Schema.optionalKey(
    KinesisStreamSourceConfiguration_1,
  ),
  DeliveryStreamType: Schema.optionalKey(ResourceInputAlternatives_4),
  IcebergDestinationConfiguration: Schema.optionalKey(
    IcebergDestinationConfiguration_1,
  ),
  RedshiftDestinationConfiguration: Schema.optionalKey(
    RedshiftDestinationConfiguration_1,
  ),
  AmazonopensearchserviceDestinationConfiguration: Schema.optionalKey(
    AmazonopensearchserviceDestinationConfiguration_1,
  ),
  MSKSourceConfiguration: Schema.optionalKey(MSKSourceConfiguration),
  DirectPutSourceConfiguration: Schema.optionalKey(
    DirectPutSourceConfiguration,
  ),
  SplunkDestinationConfiguration: Schema.optionalKey(
    SplunkDestinationConfiguration_1,
  ),
  ExtendedS3DestinationConfiguration: Schema.optionalKey(
    ExtendedS3DestinationConfiguration_1,
  ),
  AmazonOpenSearchServerlessDestinationConfiguration: Schema.optionalKey(
    AmazonOpenSearchServerlessDestinationConfiguration_1,
  ),
  ElasticsearchDestinationConfiguration: Schema.optionalKey(
    ElasticsearchDestinationConfiguration_1,
  ),
  SnowflakeDestinationConfiguration: Schema.optionalKey(
    SnowflakeDestinationConfiguration_1,
  ),
  DatabaseSourceConfiguration: Schema.optionalKey(DatabaseSourceConfiguration),
  S3DestinationConfiguration: Schema.optionalKey(S3DestinationConfiguration_11),
  DeliveryStreamName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_18,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSDeliveryStreamRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSDeliveryStreamRelationshipIssues = [
  {
    propertyPath: [
      "HttpEndpointDestinationConfiguration",
      "S3Configuration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "HttpEndpointDestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "IcebergDestinationConfiguration",
      "S3Configuration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "IcebergDestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "RedshiftDestinationConfiguration",
      "S3BackupConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "RedshiftDestinationConfiguration",
      "S3Configuration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "RedshiftDestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "AmazonopensearchserviceDestinationConfiguration",
      "S3Configuration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "AmazonopensearchserviceDestinationConfiguration",
      "VpcConfiguration",
      "SecurityGroupIds",
      "*",
    ],
    sourceType: "AWS::EC2::SecurityGroup",
    sourceProperties: [["GroupId"], ["Id"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "AmazonopensearchserviceDestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "SplunkDestinationConfiguration",
      "S3Configuration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "SplunkDestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "ExtendedS3DestinationConfiguration",
      "S3BackupConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "ExtendedS3DestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "AmazonOpenSearchServerlessDestinationConfiguration",
      "S3Configuration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "AmazonOpenSearchServerlessDestinationConfiguration",
      "VpcConfiguration",
      "SecurityGroupIds",
      "*",
    ],
    sourceType: "AWS::EC2::SecurityGroup",
    sourceProperties: [["GroupId"], ["Id"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "AmazonOpenSearchServerlessDestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "ElasticsearchDestinationConfiguration",
      "S3Configuration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "ElasticsearchDestinationConfiguration",
      "VpcConfiguration",
      "SecurityGroupIds",
      "*",
    ],
    sourceType: "AWS::EC2::SecurityGroup",
    sourceProperties: [["GroupId"], ["Id"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "ElasticsearchDestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "SnowflakeDestinationConfiguration",
      "S3Configuration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "SnowflakeDestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "S3DestinationConfiguration",
      "CloudWatchLoggingOptions",
      "LogStreamName",
    ],
    sourceType: "AWS::Logs::LogStream",
    sourceProperties: [["LogStreamName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSDeliveryStreamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeliveryStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kinesisfirehose"),
  resource: Schema.tag("deliverystream"),
});

/**
 * The AWSDeliveryStreamResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeliveryStreamResource<
  Props = AWSDeliveryStreamProps,
> extends ResourceDeclaration<
  typeof AWSDeliveryStreamResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDeliveryStreamOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DeliveryStreamName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeliveryStreamName() {
    return this.readOutput(
      "DeliveryStreamName",
      Schema.requiredKey(
        AWSDeliveryStreamOutputsSchema.fields.DeliveryStreamName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeliveryStreamOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeliveryStreamOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeliveryStreamDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeliveryStreamDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeliveryStreamResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeliveryStreamResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeliveryStreamResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeliveryStreamResource(fields);
}

/**
 * The AWSDeliveryStream function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeliveryStream = Effect.fn("AWSDeliveryStream")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDeliveryStreamProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDeliveryStreamPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDeliveryStreamResourceTypeSchema,
      {
        propsSchema: AWSDeliveryStreamPropsSchema,
        requestSchema: AWSDeliveryStreamRequestSchema,
        outputsSchema: AWSDeliveryStreamOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDeliveryStreamResource =
      createAWSDeliveryStreamDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
