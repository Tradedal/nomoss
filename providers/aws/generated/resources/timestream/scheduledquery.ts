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
  new globalThis.RegExp("[a-zA-Z0-9_.-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "[a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+",
    "u",
  ),
);

const ScheduledQueryName = Schema.String.annotate({
  description:
    "The name of the scheduled query. Scheduled query names must be unique within each Region.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [a-zA-Z0-9_.-]+",
    identifier: "ScheduledQueryName",
  }),
);

const QueryString = Schema.String.annotate({
  description:
    "The query string to run. Parameter names can be specified in the query string @ character followed by an identifier. The named Parameter @scheduled_runtime is reserved and can be used in the query to get the time at which the query is scheduled to run. The timestamp calculated according to the ScheduleConfiguration parameter, will be the value of @scheduled_runtime paramater for each query run. For example, consider an instance of a scheduled query executing on 2021-12-01 00:00:00. For this instance, the @scheduled_runtime parameter is initialized to the timestamp 2021-12-01 00:00:00 when invoking the query.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(262144).annotate({
    expected: "a string with at most 262144 code points",
    identifier: "QueryString",
  }),
);

const ScheduleExpression = Schema.String.annotate({
  description:
    "An expression that denotes when to trigger the scheduled query run. This can be a cron expression or a rate expression.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "ScheduleExpression",
  }),
);

const ScheduleConfiguration = Schema.Struct({
  ScheduleExpression: ScheduleExpression,
}).annotate({
  description: "Configuration for when the scheduled query is executed.",
  identifier: "ScheduleConfiguration",
});

const TopicArn = Schema.String.annotate({
  description:
    "SNS topic ARN that the scheduled query status notifications will be sent to.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "TopicArn",
  }),
);

const SnsConfiguration = Schema.Struct({
  TopicArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    TopicArn,
  ]),
}).annotate({
  description:
    "SNS configuration for notification upon scheduled query execution.",
  identifier: "SnsConfiguration",
});

const NotificationConfiguration = Schema.Struct({
  SnsConfiguration: SnsConfiguration,
}).annotate({
  description:
    "Notification configuration for the scheduled query. A notification is sent by Timestream when a query run finishes, when the state is updated or when you delete it.",
  identifier: "NotificationConfiguration",
});

const ClientToken = Schema.String.annotate({
  description:
    "Using a ClientToken makes the call to CreateScheduledQuery idempotent, in other words, making the same request repeatedly will produce the same result. Making multiple identical CreateScheduledQuery requests has the same effect as making a single request. If CreateScheduledQuery is called without a ClientToken, the Query SDK generates a ClientToken on your behalf. After 8 hours, any request with the same ClientToken is treated as a new request.",
}).check(
  Schema.isMinCodePoints(32),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "ClientToken",
  }),
);

const ScheduledQueryExecutionRoleArn = Schema.String.annotate({
  description:
    "The ARN for the IAM role that Timestream will assume when running the scheduled query.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "ScheduledQueryExecutionRoleArn",
  }),
);

const DatabaseName = Schema.String.annotate({
  description:
    "Name of Timestream database to which the query result will be written.",
  identifier: "DatabaseName",
});

const TableName = Schema.String.annotate({
  description:
    "Name of Timestream table that the query result will be written to. The table should be within the same database that is provided in Timestream configuration.",
  identifier: "TableName",
});

const TimeColumn = Schema.String.annotate({
  description:
    "Column from query result that should be used as the time column in destination table. Column type for this should be TIMESTAMP.",
  identifier: "TimeColumn",
});

const DimensionMappingName = Schema.String.annotate({
  description: "Column name from query result.",
  identifier: "DimensionMappingName",
});

const DimensionValueType = Schema.Literal("VARCHAR").annotate({
  description: "Type for the dimension.",
  identifier: "DimensionValueType",
});

const DimensionMapping = Schema.Struct({
  Name: DimensionMappingName,
  DimensionValueType: DimensionValueType,
}).annotate({
  description:
    "This type is used to map column(s) from the query result to a dimension in the destination table.",
  identifier: "DimensionMapping",
});

const DimensionMappings = Schema.Array(DimensionMapping).annotate({
  description:
    "This is to allow mapping column(s) from the query result to the dimension in the destination table.",
  identifier: "DimensionMappings",
});

const TargetMultiMeasureName = Schema.String.annotate({
  description:
    "Name of the target multi-measure in the derived table. Required if MeasureNameColumn is not provided. If MeasureNameColumn is provided then the value from that column will be used as the multi-measure name.",
  identifier: "TargetMultiMeasureName",
});

const MultiMeasureAttributeMappingSourceColumn = Schema.String.annotate({
  description:
    "Source measure value column in the query result where the attribute value is to be read.",
  identifier: "MultiMeasureAttributeMappingSourceColumn",
});

const MultiMeasureAttributeMappingMeasureValueType = Schema.Literals([
  "BIGINT",
  "BOOLEAN",
  "DOUBLE",
  "VARCHAR",
  "TIMESTAMP",
]).annotate({
  description:
    "Value type of the measure value column to be read from the query result.",
  identifier: "MultiMeasureAttributeMappingMeasureValueType",
});

const TargetMultiMeasureAttributeName = Schema.String.annotate({
  description:
    "Custom name to be used for attribute name in derived table. If not provided, source column name would be used.",
  identifier: "TargetMultiMeasureAttributeName",
});

const MultiMeasureAttributeMapping = Schema.Struct({
  SourceColumn: MultiMeasureAttributeMappingSourceColumn,
  MeasureValueType: MultiMeasureAttributeMappingMeasureValueType,
  TargetMultiMeasureAttributeName: Schema.optionalKey(
    TargetMultiMeasureAttributeName,
  ),
}).annotate({
  description:
    "An attribute mapping to be used for mapping query results to ingest data for multi-measure attributes.",
  identifier: "MultiMeasureAttributeMapping",
});

const MultiMeasureAttributeMappingList = Schema.Array(
  MultiMeasureAttributeMapping,
)
  .annotate({
    description:
      "Required. Attribute mappings to be used for mapping query results to ingest data for multi-measure attributes.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "MultiMeasureAttributeMappingList",
    }),
  );

const MultiMeasureMappings = Schema.Struct({
  TargetMultiMeasureName: Schema.optionalKey(TargetMultiMeasureName),
  MultiMeasureAttributeMappings: MultiMeasureAttributeMappingList,
}).annotate({
  description:
    "Only one of MixedMeasureMappings or MultiMeasureMappings is to be provided. MultiMeasureMappings can be used to ingest data as multi measures in the derived table.",
  identifier: "MultiMeasureMappings",
});

const MixedMeasureMappingMeasureName = Schema.String.annotate({
  description:
    "Refers to the value of the measure name in a result row. This field is required if MeasureNameColumn is provided.",
  identifier: "MixedMeasureMappingMeasureName",
});

const MixedMeasureMappingSourceColumn = Schema.String.annotate({
  description:
    "This field refers to the source column from which the measure value is to be read for result materialization.",
  identifier: "MixedMeasureMappingSourceColumn",
});

const MixedMeasureMappingTargetMeasureName = Schema.String.annotate({
  description:
    "Target measure name to be used. If not provided, the target measure name by default would be MeasureName if provided, or SourceColumn otherwise.",
  identifier: "MixedMeasureMappingTargetMeasureName",
});

const MixedMeasureMappingMeasureValueType = Schema.Literals([
  "BIGINT",
  "BOOLEAN",
  "DOUBLE",
  "VARCHAR",
  "MULTI",
]).annotate({
  description:
    "Type of the value that is to be read from SourceColumn. If the mapping is for MULTI, use MeasureValueType.MULTI.",
  identifier: "MixedMeasureMappingMeasureValueType",
});

const MixedMeasureMapping = Schema.Struct({
  MeasureName: Schema.optionalKey(MixedMeasureMappingMeasureName),
  SourceColumn: Schema.optionalKey(MixedMeasureMappingSourceColumn),
  TargetMeasureName: Schema.optionalKey(MixedMeasureMappingTargetMeasureName),
  MeasureValueType: MixedMeasureMappingMeasureValueType,
  MultiMeasureAttributeMappings: Schema.optionalKey(
    MultiMeasureAttributeMappingList,
  ),
}).annotate({
  description:
    "MixedMeasureMappings are mappings that can be used to ingest data into a mixture of narrow and multi measures in the derived table.",
  identifier: "MixedMeasureMapping",
});

const MixedMeasureMappings = Schema.Array(MixedMeasureMapping)
  .annotate({
    description: "Specifies how to map measures to multi-measure records.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "MixedMeasureMappings",
    }),
  );

const MeasureNameColumn = Schema.String.annotate({
  description: "Name of the measure name column from the query result.",
  identifier: "MeasureNameColumn",
});

const TimestreamConfiguration = Schema.Struct({
  DatabaseName: DatabaseName,
  TableName: TableName,
  TimeColumn: TimeColumn,
  DimensionMappings: DimensionMappings,
  MultiMeasureMappings: Schema.optionalKey(MultiMeasureMappings),
  MixedMeasureMappings: Schema.optionalKey(MixedMeasureMappings),
  MeasureNameColumn: Schema.optionalKey(MeasureNameColumn),
}).annotate({
  description:
    "Configuration needed to write data into the Timestream database and table.",
  identifier: "TimestreamConfiguration",
});

const TargetConfiguration = Schema.Struct({
  TimestreamConfiguration: TimestreamConfiguration,
}).annotate({
  description:
    "Configuration of target store where scheduled query results are written to.",
  identifier: "TargetConfiguration",
});

const BucketName = Schema.String.annotate({
  description:
    "Name of the S3 bucket under which error reports will be created.",
}).check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp [a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]",
    identifier: "BucketName",
  }),
);

const ObjectKeyPrefix = Schema.String.annotate({
  description: "Prefix for error report keys.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(896),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp [a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+",
    identifier: "ObjectKeyPrefix",
  }),
);

const EncryptionOption = Schema.Literals(["SSE_S3", "SSE_KMS"]).annotate({
  description:
    "Encryption at rest options for the error reports. If no encryption option is specified, Timestream will choose SSE_S3 as default.",
  identifier: "EncryptionOption",
});

const S3Configuration = Schema.Struct({
  BucketName: Schema.Union([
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
    BucketName,
  ]),
  ObjectKeyPrefix: Schema.optionalKey(ObjectKeyPrefix),
  EncryptionOption: Schema.optionalKey(EncryptionOption),
}).annotate({
  description:
    "Details on S3 location for error reports that result from running a query.",
  identifier: "S3Configuration",
});

const ErrorReportConfiguration = Schema.Struct({
  S3Configuration: S3Configuration,
}).annotate({
  description:
    "Configuration for error reporting. Error reports will be generated when a problem is encountered when writing the query results.",
  identifier: "ErrorReportConfiguration",
});

const KmsKeyId = Schema.String.annotate({
  description:
    "The Amazon KMS key used to encrypt the scheduled query resource, at-rest. If the Amazon KMS key is not specified, the scheduled query resource will be encrypted with a Timestream owned Amazon KMS key. To specify a KMS key, use the key ID, key ARN, alias name, or alias ARN. When using an alias name, prefix the name with alias/. If ErrorReportConfiguration uses SSE_KMS as encryption type, the same KmsKeyId is used to encrypt the error report at rest.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "KmsKeyId",
  }),
);

const Key = Schema.String.annotate({
  description:
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "Key",
  }),
);

const Value = Schema.String.annotate({
  description:
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
}).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "Value",
  }),
);

const Tag = Schema.Struct({ Key: Key, Value: Value }).annotate({
  description: "A key-value pair to label the scheduled query.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({
    description: "A list of key-value pairs to label the scheduled query.",
  })
  .check(
    Schema.isMaxLength(200).annotate({
      expected: "a value with a length of at most 200",
      identifier: "Tags",
    }),
  );

const Arn = Schema.String.annotate({
  description:
    "Amazon Resource Name of the scheduled query that is generated upon creation.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "Arn",
  }),
);

const SnsConfiguration_1 = Schema.Struct({ TopicArn: TopicArn }).annotate({
  description:
    "SNS configuration for notification upon scheduled query execution.",
  identifier: "SnsConfiguration_1",
});

const NotificationConfiguration_1 = Schema.Struct({
  SnsConfiguration: SnsConfiguration_1,
}).annotate({
  description:
    "Notification configuration for the scheduled query. A notification is sent by Timestream when a query run finishes, when the state is updated or when you delete it.",
  identifier: "NotificationConfiguration_1",
});

const S3Configuration_1 = Schema.Struct({
  BucketName: BucketName,
  ObjectKeyPrefix: Schema.optionalKey(ObjectKeyPrefix),
  EncryptionOption: Schema.optionalKey(EncryptionOption),
}).annotate({
  description:
    "Details on S3 location for error reports that result from running a query.",
  identifier: "S3Configuration_1",
});

const ErrorReportConfiguration_1 = Schema.Struct({
  S3Configuration: S3Configuration_1,
}).annotate({
  description:
    "Configuration for error reporting. Error reports will be generated when a problem is encountered when writing the query results.",
  identifier: "ErrorReportConfiguration_1",
});

export type AWSScheduledQueryProps = typeof AWSScheduledQueryPropsSchema.Type;

export const AWSScheduledQueryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "timestream",
    resource: "scheduledquery",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ScheduledQueryName"],
        ["QueryString"],
        ["ScheduleConfiguration"],
        ["NotificationConfiguration"],
        ["ScheduledQueryExecutionRoleArn"],
        ["TargetConfiguration"],
        ["ErrorReportConfiguration"],
        ["KmsKeyId"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSScheduledQueryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ScheduledQueryName: Schema.optionalKey(ScheduledQueryName),
    QueryString: QueryString,
    ScheduleConfiguration: ScheduleConfiguration,
    NotificationConfiguration: NotificationConfiguration,
    ClientToken: Schema.optionalKey(ClientToken),
    ScheduledQueryExecutionRoleArn: Schema.Union([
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
      ScheduledQueryExecutionRoleArn,
    ]),
    TargetConfiguration: Schema.optionalKey(TargetConfiguration),
    ErrorReportConfiguration: ErrorReportConfiguration,
    KmsKeyId: Schema.optionalKey(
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
                  source: ["KeyId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        KmsKeyId,
      ]),
    ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSScheduledQueryResourceSchema,
);

export type AWSScheduledQueryOutputs =
  typeof AWSScheduledQueryOutputsSchema.Type;

export const AWSScheduledQueryOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  SQName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the scheduled query. Scheduled query names must be unique within each Region.",
    }),
  ),
  SQQueryString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The query string to run. Parameter names can be specified in the query string @ character followed by an identifier. The named Parameter @scheduled_runtime is reserved and can be used in the query to get the time at which the query is scheduled to run. The timestamp calculated according to the ScheduleConfiguration parameter, will be the value of @scheduled_runtime paramater for each query run. For example, consider an instance of a scheduled query executing on 2021-12-01 00:00:00. For this instance, the @scheduled_runtime parameter is initialized to the timestamp 2021-12-01 00:00:00 when invoking the query.",
    }),
  ),
  SQScheduleConfiguration: Schema.optionalKey(
    Schema.String.annotate({
      description: "Configuration for when the scheduled query is executed.",
    }),
  ),
  SQNotificationConfiguration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Notification configuration for the scheduled query. A notification is sent by Timestream when a query run finishes, when the state is updated or when you delete it.",
    }),
  ),
  SQScheduledQueryExecutionRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN for the IAM role that Timestream will assume when running the scheduled query.",
    }),
  ),
  SQTargetConfiguration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Configuration of target store where scheduled query results are written to.",
    }),
  ),
  SQErrorReportConfiguration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Configuration for error reporting. Error reports will be generated when a problem is encountered when writing the query results.",
    }),
  ),
  SQKmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon KMS key used to encrypt the scheduled query resource, at-rest. If the Amazon KMS key is not specified, the scheduled query resource will be encrypted with a Timestream owned Amazon KMS key. To specify a KMS key, use the key ID, key ARN, alias name, or alias ARN. When using an alias name, prefix the name with alias/. If ErrorReportConfiguration uses SSE_KMS as encryption type, the same KmsKeyId is used to encrypt the error report at rest.",
    }),
  ),
});

export type AWSScheduledQueryRequest =
  typeof AWSScheduledQueryRequestSchema.Type;

export const AWSScheduledQueryRequestSchema = Schema.Struct({
  ScheduledQueryName: Schema.optionalKey(ScheduledQueryName),
  QueryString: QueryString,
  ScheduleConfiguration: ScheduleConfiguration,
  NotificationConfiguration: NotificationConfiguration_1,
  ClientToken: Schema.optionalKey(ClientToken),
  ScheduledQueryExecutionRoleArn: ScheduledQueryExecutionRoleArn,
  TargetConfiguration: Schema.optionalKey(TargetConfiguration),
  ErrorReportConfiguration: ErrorReportConfiguration_1,
  KmsKeyId: Schema.optionalKey(KmsKeyId),
  Tags: Schema.optionalKey(Tags),
});

/**
 * The AWSScheduledQueryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScheduledQueryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("timestream"),
  resource: Schema.tag("scheduledquery"),
});

/**
 * The AWSScheduledQueryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScheduledQueryResource<
  Props = AWSScheduledQueryProps,
> extends ResourceDeclaration<
  typeof AWSScheduledQueryResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSScheduledQueryOutputsSchema.fields.Arn),
    );
  }
  /**
   * The SQName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SQName() {
    return this.readOutput(
      "SQName",
      Schema.requiredKey(AWSScheduledQueryOutputsSchema.fields.SQName),
    );
  }
  /**
   * The SQQueryString getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SQQueryString() {
    return this.readOutput(
      "SQQueryString",
      Schema.requiredKey(AWSScheduledQueryOutputsSchema.fields.SQQueryString),
    );
  }
  /**
   * The SQScheduleConfiguration getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SQScheduleConfiguration() {
    return this.readOutput(
      "SQScheduleConfiguration",
      Schema.requiredKey(
        AWSScheduledQueryOutputsSchema.fields.SQScheduleConfiguration,
      ),
    );
  }
  /**
   * The SQNotificationConfiguration getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SQNotificationConfiguration() {
    return this.readOutput(
      "SQNotificationConfiguration",
      Schema.requiredKey(
        AWSScheduledQueryOutputsSchema.fields.SQNotificationConfiguration,
      ),
    );
  }
  /**
   * The SQScheduledQueryExecutionRoleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SQScheduledQueryExecutionRoleArn() {
    return this.readOutput(
      "SQScheduledQueryExecutionRoleArn",
      Schema.requiredKey(
        AWSScheduledQueryOutputsSchema.fields.SQScheduledQueryExecutionRoleArn,
      ),
    );
  }
  /**
   * The SQTargetConfiguration getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SQTargetConfiguration() {
    return this.readOutput(
      "SQTargetConfiguration",
      Schema.requiredKey(
        AWSScheduledQueryOutputsSchema.fields.SQTargetConfiguration,
      ),
    );
  }
  /**
   * The SQErrorReportConfiguration getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SQErrorReportConfiguration() {
    return this.readOutput(
      "SQErrorReportConfiguration",
      Schema.requiredKey(
        AWSScheduledQueryOutputsSchema.fields.SQErrorReportConfiguration,
      ),
    );
  }
  /**
   * The SQKmsKeyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SQKmsKeyId() {
    return this.readOutput(
      "SQKmsKeyId",
      Schema.requiredKey(AWSScheduledQueryOutputsSchema.fields.SQKmsKeyId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScheduledQueryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSScheduledQueryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScheduledQueryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScheduledQueryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScheduledQueryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScheduledQueryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScheduledQueryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScheduledQueryResource(fields);
}

/**
 * The AWSScheduledQuery function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScheduledQuery = Effect.fn("AWSScheduledQuery")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSScheduledQueryProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSScheduledQueryPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSScheduledQueryResourceTypeSchema,
      {
        propsSchema: AWSScheduledQueryPropsSchema,
        requestSchema: AWSScheduledQueryRequestSchema,
        outputsSchema: AWSScheduledQueryOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSScheduledQueryResource =
      createAWSScheduledQueryDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
