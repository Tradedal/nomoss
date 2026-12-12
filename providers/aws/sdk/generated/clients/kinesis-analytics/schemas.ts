// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kinesisanalytics:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:application\\/[a-zA-Z0-9_.-]{1,128}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^UTF-8$", "u")),
);

export const InvalidArgumentException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const ResourceInUseException = InvalidArgumentException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ResourceNotFoundException = InvalidArgumentException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const UnsupportedOperationException = InvalidArgumentException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const ConcurrentModificationException = InvalidArgumentException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const CodeValidationException = InvalidArgumentException;

export type CodeValidationException = typeof CodeValidationException.Type;

export const LimitExceededException = InvalidArgumentException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const TooManyTagsException = InvalidArgumentException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ResourceProvisionedThroughputExceededException =
  InvalidArgumentException;

export type ResourceProvisionedThroughputExceededException =
  typeof ResourceProvisionedThroughputExceededException.Type;

export const UnableToDetectSchemaException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
      RawInputRecords: Schema_optionalKey(Schema_Array(Schema_String)),
      ProcessedInputRecords: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
);

export type UnableToDetectSchemaException =
  typeof UnableToDetectSchemaException.Type;

export const ServiceUnavailableException = InvalidArgumentException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const InvalidApplicationConfigurationException =
  InvalidArgumentException;

export type InvalidApplicationConfigurationException =
  typeof InvalidApplicationConfigurationException.Type;

export const ApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ApplicationName" }),
  ),
);

export type ApplicationName = typeof ApplicationName.Type;

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "Id" }),
  ),
);

export type Id = typeof Id.Type;

export const ApplicationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "ApplicationDescription",
    }),
  ),
);

export type ApplicationDescription = typeof ApplicationDescription.Type;

export const ApplicationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(102400).annotate({ identifier: "ApplicationCode" }),
  ),
);

export type ApplicationCode = typeof ApplicationCode.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const KinesisAnalyticsARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "KinesisAnalyticsARN" }),
  ),
);

export type KinesisAnalyticsARN = typeof KinesisAnalyticsARN.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LogStreamARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "LogStreamARN" }),
  ),
);

export type LogStreamARN = typeof LogStreamARN.Type;

export const InAppStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32).annotate({ identifier: "InAppStreamName" }),
  ),
);

export type InAppStreamName = typeof InAppStreamName.Type;

export const InputParallelism = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
    ),
  }).annotate({ identifier: "InputParallelism" }),
);

export type InputParallelism = typeof InputParallelism.Type;

export const InAppTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32).annotate({ identifier: "InAppTableName" }),
  ),
);

export type InAppTableName = typeof InAppTableName.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DELETING"),
    Schema_Literal("STARTING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("READY"),
    Schema_Literal("RUNNING"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const InputStartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOW"),
    Schema_Literal("TRIM_HORIZON"),
    Schema_Literal("LAST_STOPPED_POINT"),
  ]).annotate({ identifier: "InputStartingPosition" }),
);

export type InputStartingPosition = typeof InputStartingPosition.Type;

export const BucketARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "BucketARN" }),
  ),
);

export type BucketARN = typeof BucketARN.Type;

export const FileKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "FileKey" }),
  ),
);

export type FileKey = typeof FileKey.Type;

export const RecordEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "RecordEncoding" }),
  ),
);

export type RecordEncoding = typeof RecordEncoding.Type;

export const RecordFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("JSON"), Schema_Literal("CSV")]).annotate({
    identifier: "RecordFormatType",
  }),
);

export type RecordFormatType = typeof RecordFormatType.Type;

export const RecordColumnSqlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "RecordColumnSqlType" }),
  ),
);

export type RecordColumnSqlType = typeof RecordColumnSqlType.Type;

export const InputParallelismUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CountUpdate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
    ),
  }).annotate({ identifier: "InputParallelismUpdate" }),
);

export type InputParallelismUpdate = typeof InputParallelismUpdate.Type;

export const RecordRowPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "RecordRowPath" }),
  ),
);

export type RecordRowPath = typeof RecordRowPath.Type;

export const RecordRowDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "RecordRowDelimiter" }),
  ),
);

export type RecordRowDelimiter = typeof RecordRowDelimiter.Type;

export const RecordColumnDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "RecordColumnDelimiter" }),
  ),
);

export type RecordColumnDelimiter = typeof RecordColumnDelimiter.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    CreateTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DescribeApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
  }),
);

export type DescribeApplicationRequest = typeof DescribeApplicationRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    ExclusiveStartApplicationName: Schema_optionalKey(ApplicationName),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const StopApplicationRequest = DescribeApplicationRequest;

export type StopApplicationRequest = typeof StopApplicationRequest.Type;

export const DeleteApplicationCloudWatchLoggingOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      CloudWatchLoggingOptionId: Id,
    }),
  );

export type DeleteApplicationCloudWatchLoggingOptionRequest =
  typeof DeleteApplicationCloudWatchLoggingOptionRequest.Type;

export const DeleteApplicationInputProcessingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      InputId: Id,
    }),
  );

export type DeleteApplicationInputProcessingConfigurationRequest =
  typeof DeleteApplicationInputProcessingConfigurationRequest.Type;

export const DeleteApplicationOutputRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      OutputId: Id,
    }),
);

export type DeleteApplicationOutputRequest =
  typeof DeleteApplicationOutputRequest.Type;

export const DeleteApplicationReferenceDataSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      ReferenceId: Id,
    }),
  );

export type DeleteApplicationReferenceDataSourceRequest =
  typeof DeleteApplicationReferenceDataSourceRequest.Type;

export const KinesisStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
    RoleARN: RoleARN,
  }).annotate({ identifier: "KinesisStreamsInput" }),
);

export type KinesisStreamsInput = typeof KinesisStreamsInput.Type;

export const KinesisFirehoseInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
    RoleARN: RoleARN,
  }).annotate({ identifier: "KinesisFirehoseInput" }),
);

export type KinesisFirehoseInput = typeof KinesisFirehoseInput.Type;

export const InputLambdaProcessor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
    RoleARN: RoleARN,
  }).annotate({ identifier: "InputLambdaProcessor" }),
);

export type InputLambdaProcessor = typeof InputLambdaProcessor.Type;

export const KinesisStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
    RoleARN: RoleARN,
  }).annotate({ identifier: "KinesisStreamsOutput" }),
);

export type KinesisStreamsOutput = typeof KinesisStreamsOutput.Type;

export const KinesisFirehoseOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
    RoleARN: RoleARN,
  }).annotate({ identifier: "KinesisFirehoseOutput" }),
);

export type KinesisFirehoseOutput = typeof KinesisFirehoseOutput.Type;

export const LambdaOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceARN,
    RoleARN: RoleARN,
  }).annotate({ identifier: "LambdaOutput" }),
);

export type LambdaOutput = typeof LambdaOutput.Type;

export const KinesisStreamsInputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARN: Schema_optionalKey(ResourceARN),
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisStreamsInputDescription" }),
);

export type KinesisStreamsInputDescription =
  typeof KinesisStreamsInputDescription.Type;

export const KinesisFirehoseInputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARN: Schema_optionalKey(ResourceARN),
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisFirehoseInputDescription" }),
);

export type KinesisFirehoseInputDescription =
  typeof KinesisFirehoseInputDescription.Type;

export const KinesisStreamsOutputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARN: Schema_optionalKey(ResourceARN),
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisStreamsOutputDescription" }),
);

export type KinesisStreamsOutputDescription =
  typeof KinesisStreamsOutputDescription.Type;

export const KinesisFirehoseOutputDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceARN: Schema_optionalKey(ResourceARN),
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisFirehoseOutputDescription" }),
  );

export type KinesisFirehoseOutputDescription =
  typeof KinesisFirehoseOutputDescription.Type;

export const LambdaOutputDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_optionalKey(ResourceARN),
    RoleARN: Schema_optionalKey(RoleARN),
  }).annotate({ identifier: "LambdaOutputDescription" }),
);

export type LambdaOutputDescription = typeof LambdaOutputDescription.Type;

export const KinesisStreamsInputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: Schema_optionalKey(ResourceARN),
    RoleARNUpdate: Schema_optionalKey(RoleARN),
  }).annotate({ identifier: "KinesisStreamsInputUpdate" }),
);

export type KinesisStreamsInputUpdate = typeof KinesisStreamsInputUpdate.Type;

export const KinesisFirehoseInputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: Schema_optionalKey(ResourceARN),
    RoleARNUpdate: Schema_optionalKey(RoleARN),
  }).annotate({ identifier: "KinesisFirehoseInputUpdate" }),
);

export type KinesisFirehoseInputUpdate = typeof KinesisFirehoseInputUpdate.Type;

export const KinesisStreamsOutputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: Schema_optionalKey(ResourceARN),
    RoleARNUpdate: Schema_optionalKey(RoleARN),
  }).annotate({ identifier: "KinesisStreamsOutputUpdate" }),
);

export type KinesisStreamsOutputUpdate = typeof KinesisStreamsOutputUpdate.Type;

export const KinesisFirehoseOutputUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARNUpdate: Schema_optionalKey(ResourceARN),
      RoleARNUpdate: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "KinesisFirehoseOutputUpdate" }),
);

export type KinesisFirehoseOutputUpdate =
  typeof KinesisFirehoseOutputUpdate.Type;

export const LambdaOutputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: Schema_optionalKey(ResourceARN),
    RoleARNUpdate: Schema_optionalKey(RoleARN),
  }).annotate({ identifier: "LambdaOutputUpdate" }),
);

export type LambdaOutputUpdate = typeof LambdaOutputUpdate.Type;

export const InputLambdaProcessorDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARN: Schema_optionalKey(ResourceARN),
      RoleARN: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "InputLambdaProcessorDescription" }),
);

export type InputLambdaProcessorDescription =
  typeof InputLambdaProcessorDescription.Type;

export const InputLambdaProcessorUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNUpdate: Schema_optionalKey(ResourceARN),
    RoleARNUpdate: Schema_optionalKey(RoleARN),
  }).annotate({ identifier: "InputLambdaProcessorUpdate" }),
);

export type InputLambdaProcessorUpdate = typeof InputLambdaProcessorUpdate.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: KinesisAnalyticsARN,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: KinesisAnalyticsARN,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const CloudWatchLoggingOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogStreamARN: LogStreamARN,
    RoleARN: RoleARN,
  }).annotate({ identifier: "CloudWatchLoggingOption" }),
);

export type CloudWatchLoggingOption = typeof CloudWatchLoggingOption.Type;

export const CloudWatchLoggingOptionDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudWatchLoggingOptionId: Schema_optionalKey(Id),
      LogStreamARN: LogStreamARN,
      RoleARN: RoleARN,
    }).annotate({ identifier: "CloudWatchLoggingOptionDescription" }),
  );

export type CloudWatchLoggingOptionDescription =
  typeof CloudWatchLoggingOptionDescription.Type;

export const CloudWatchLoggingOptionUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CloudWatchLoggingOptionId: Id,
      LogStreamARNUpdate: Schema_optionalKey(LogStreamARN),
      RoleARNUpdate: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "CloudWatchLoggingOptionUpdate" }),
);

export type CloudWatchLoggingOptionUpdate =
  typeof CloudWatchLoggingOptionUpdate.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    ApplicationARN: ResourceARN,
    ApplicationStatus: ApplicationStatus,
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const InputStartingPositionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputStartingPosition: Schema_optionalKey(InputStartingPosition),
    }).annotate({ identifier: "InputStartingPositionConfiguration" }),
  );

export type InputStartingPositionConfiguration =
  typeof InputStartingPositionConfiguration.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleARN: RoleARN,
    BucketARN: BucketARN,
    FileKey: FileKey,
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const S3ReferenceDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketARN: BucketARN,
    FileKey: FileKey,
    ReferenceRoleARN: RoleARN,
  }).annotate({ identifier: "S3ReferenceDataSource" }),
);

export type S3ReferenceDataSource = typeof S3ReferenceDataSource.Type;

export const S3ReferenceDataSourceDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BucketARN: BucketARN,
      FileKey: FileKey,
      ReferenceRoleARN: RoleARN,
    }).annotate({ identifier: "S3ReferenceDataSourceDescription" }),
  );

export type S3ReferenceDataSourceDescription =
  typeof S3ReferenceDataSourceDescription.Type;

export const S3ReferenceDataSourceUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BucketARNUpdate: Schema_optionalKey(BucketARN),
      FileKeyUpdate: Schema_optionalKey(FileKey),
      ReferenceRoleARNUpdate: Schema_optionalKey(RoleARN),
    }).annotate({ identifier: "S3ReferenceDataSourceUpdate" }),
);

export type S3ReferenceDataSourceUpdate =
  typeof S3ReferenceDataSourceUpdate.Type;

export const DestinationSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordFormatType: RecordFormatType,
  }).annotate({ identifier: "DestinationSchema" }),
);

export type DestinationSchema = typeof DestinationSchema.Type;

export const RecordColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Mapping: Schema_optionalKey(Schema_String),
    SqlType: RecordColumnSqlType,
  }).annotate({ identifier: "RecordColumn" }),
);

export type RecordColumn = typeof RecordColumn.Type;

export const JSONMappingParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordRowPath: RecordRowPath,
  }).annotate({ identifier: "JSONMappingParameters" }),
);

export type JSONMappingParameters = typeof JSONMappingParameters.Type;

export const CSVMappingParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordRowDelimiter: RecordRowDelimiter,
    RecordColumnDelimiter: RecordColumnDelimiter,
  }).annotate({ identifier: "CSVMappingParameters" }),
);

export type CSVMappingParameters = typeof CSVMappingParameters.Type;

export const InputProcessingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InputLambdaProcessor: InputLambdaProcessor,
    }).annotate({ identifier: "InputProcessingConfiguration" }),
);

export type InputProcessingConfiguration =
  typeof InputProcessingConfiguration.Type;

export const InputProcessingConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputLambdaProcessorDescription: Schema_optionalKey(
        InputLambdaProcessorDescription,
      ),
    }).annotate({ identifier: "InputProcessingConfigurationDescription" }),
  );

export type InputProcessingConfigurationDescription =
  typeof InputProcessingConfigurationDescription.Type;

export const InputProcessingConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputLambdaProcessorUpdate: InputLambdaProcessorUpdate,
    }).annotate({ identifier: "InputProcessingConfigurationUpdate" }),
  );

export type InputProcessingConfigurationUpdate =
  typeof InputProcessingConfigurationUpdate.Type;

export const AddApplicationCloudWatchLoggingOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      CloudWatchLoggingOption: CloudWatchLoggingOption,
    }),
  );

export type AddApplicationCloudWatchLoggingOptionRequest =
  typeof AddApplicationCloudWatchLoggingOptionRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: KinesisAnalyticsARN,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateApplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationSummary: ApplicationSummary,
  }),
);

export type CreateApplicationResponse = typeof CreateApplicationResponse.Type;

export const ListApplicationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationSummaries: Schema_Array(ApplicationSummary),
    HasMoreApplications: Schema_Boolean,
  }),
);

export type ListApplicationsResponse = typeof ListApplicationsResponse.Type;

export const InputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Id,
    InputStartingPositionConfiguration: InputStartingPositionConfiguration,
  }).annotate({ identifier: "InputConfiguration" }),
);

export type InputConfiguration = typeof InputConfiguration.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: InAppStreamName,
    KinesisStreamsOutput: Schema_optionalKey(KinesisStreamsOutput),
    KinesisFirehoseOutput: Schema_optionalKey(KinesisFirehoseOutput),
    LambdaOutput: Schema_optionalKey(LambdaOutput),
    DestinationSchema: DestinationSchema,
  }).annotate({ identifier: "Output" }),
);

export type Output = typeof Output.Type;

export const OutputDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputId: Schema_optionalKey(Id),
    Name: Schema_optionalKey(InAppStreamName),
    KinesisStreamsOutputDescription: Schema_optionalKey(
      KinesisStreamsOutputDescription,
    ),
    KinesisFirehoseOutputDescription: Schema_optionalKey(
      KinesisFirehoseOutputDescription,
    ),
    LambdaOutputDescription: Schema_optionalKey(LambdaOutputDescription),
    DestinationSchema: Schema_optionalKey(DestinationSchema),
  }).annotate({ identifier: "OutputDescription" }),
);

export type OutputDescription = typeof OutputDescription.Type;

export const OutputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputId: Id,
    NameUpdate: Schema_optionalKey(InAppStreamName),
    KinesisStreamsOutputUpdate: Schema_optionalKey(KinesisStreamsOutputUpdate),
    KinesisFirehoseOutputUpdate: Schema_optionalKey(
      KinesisFirehoseOutputUpdate,
    ),
    LambdaOutputUpdate: Schema_optionalKey(LambdaOutputUpdate),
    DestinationSchemaUpdate: Schema_optionalKey(DestinationSchema),
  }).annotate({ identifier: "OutputUpdate" }),
);

export type OutputUpdate = typeof OutputUpdate.Type;

export const MappingParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JSONMappingParameters: Schema_optionalKey(JSONMappingParameters),
    CSVMappingParameters: Schema_optionalKey(CSVMappingParameters),
  }).annotate({ identifier: "MappingParameters" }),
);

export type MappingParameters = typeof MappingParameters.Type;

export const AddApplicationInputProcessingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      InputId: Id,
      InputProcessingConfiguration: InputProcessingConfiguration,
    }),
  );

export type AddApplicationInputProcessingConfigurationRequest =
  typeof AddApplicationInputProcessingConfigurationRequest.Type;

export const DiscoverInputSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_optionalKey(ResourceARN),
    RoleARN: Schema_optionalKey(RoleARN),
    InputStartingPositionConfiguration: Schema_optionalKey(
      InputStartingPositionConfiguration,
    ),
    S3Configuration: Schema_optionalKey(S3Configuration),
    InputProcessingConfiguration: Schema_optionalKey(
      InputProcessingConfiguration,
    ),
  }),
);

export type DiscoverInputSchemaRequest = typeof DiscoverInputSchemaRequest.Type;

export const StartApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    InputConfigurations: Schema_Array(InputConfiguration),
  }),
);

export type StartApplicationRequest = typeof StartApplicationRequest.Type;

export const AddApplicationOutputRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      Output: Output,
    }),
);

export type AddApplicationOutputRequest =
  typeof AddApplicationOutputRequest.Type;

export const RecordFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordFormatType: RecordFormatType,
    MappingParameters: Schema_optionalKey(MappingParameters),
  }).annotate({ identifier: "RecordFormat" }),
);

export type RecordFormat = typeof RecordFormat.Type;

export const SourceSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordFormat: RecordFormat,
    RecordEncoding: Schema_optionalKey(RecordEncoding),
    RecordColumns: Schema_Array(RecordColumn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1000),
    ),
  }).annotate({ identifier: "SourceSchema" }),
);

export type SourceSchema = typeof SourceSchema.Type;

export const InputSchemaUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordFormatUpdate: Schema_optionalKey(RecordFormat),
    RecordEncodingUpdate: Schema_optionalKey(RecordEncoding),
    RecordColumnUpdates: Schema_optionalKey(
      Schema_Array(RecordColumn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
  }).annotate({ identifier: "InputSchemaUpdate" }),
);

export type InputSchemaUpdate = typeof InputSchemaUpdate.Type;

export const DiscoverInputSchemaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InputSchema: Schema_optionalKey(SourceSchema),
      ParsedInputRecords: Schema_optionalKey(
        Schema_Array(Schema_Array(Schema_String)),
      ),
      ProcessedInputRecords: Schema_optionalKey(Schema_Array(Schema_String)),
      RawInputRecords: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
);

export type DiscoverInputSchemaResponse =
  typeof DiscoverInputSchemaResponse.Type;

export const Input = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: InAppStreamName,
    InputProcessingConfiguration: Schema_optionalKey(
      InputProcessingConfiguration,
    ),
    KinesisStreamsInput: Schema_optionalKey(KinesisStreamsInput),
    KinesisFirehoseInput: Schema_optionalKey(KinesisFirehoseInput),
    InputParallelism: Schema_optionalKey(InputParallelism),
    InputSchema: SourceSchema,
  }).annotate({ identifier: "Input" }),
);

export type Input = typeof Input.Type;

export const ReferenceDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableName: InAppTableName,
    S3ReferenceDataSource: Schema_optionalKey(S3ReferenceDataSource),
    ReferenceSchema: SourceSchema,
  }).annotate({ identifier: "ReferenceDataSource" }),
);

export type ReferenceDataSource = typeof ReferenceDataSource.Type;

export const InputDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputId: Schema_optionalKey(Id),
    NamePrefix: Schema_optionalKey(InAppStreamName),
    InAppStreamNames: Schema_optionalKey(Schema_Array(InAppStreamName)),
    InputProcessingConfigurationDescription: Schema_optionalKey(
      InputProcessingConfigurationDescription,
    ),
    KinesisStreamsInputDescription: Schema_optionalKey(
      KinesisStreamsInputDescription,
    ),
    KinesisFirehoseInputDescription: Schema_optionalKey(
      KinesisFirehoseInputDescription,
    ),
    InputSchema: Schema_optionalKey(SourceSchema),
    InputParallelism: Schema_optionalKey(InputParallelism),
    InputStartingPositionConfiguration: Schema_optionalKey(
      InputStartingPositionConfiguration,
    ),
  }).annotate({ identifier: "InputDescription" }),
);

export type InputDescription = typeof InputDescription.Type;

export const ReferenceDataSourceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReferenceId: Id,
      TableName: InAppTableName,
      S3ReferenceDataSourceDescription: S3ReferenceDataSourceDescription,
      ReferenceSchema: Schema_optionalKey(SourceSchema),
    }).annotate({ identifier: "ReferenceDataSourceDescription" }),
);

export type ReferenceDataSourceDescription =
  typeof ReferenceDataSourceDescription.Type;

export const ReferenceDataSourceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReferenceId: Id,
    TableNameUpdate: Schema_optionalKey(InAppTableName),
    S3ReferenceDataSourceUpdate: Schema_optionalKey(
      S3ReferenceDataSourceUpdate,
    ),
    ReferenceSchemaUpdate: Schema_optionalKey(SourceSchema),
  }).annotate({ identifier: "ReferenceDataSourceUpdate" }),
);

export type ReferenceDataSourceUpdate = typeof ReferenceDataSourceUpdate.Type;

export const InputUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputId: Id,
    NamePrefixUpdate: Schema_optionalKey(InAppStreamName),
    InputProcessingConfigurationUpdate: Schema_optionalKey(
      InputProcessingConfigurationUpdate,
    ),
    KinesisStreamsInputUpdate: Schema_optionalKey(KinesisStreamsInputUpdate),
    KinesisFirehoseInputUpdate: Schema_optionalKey(KinesisFirehoseInputUpdate),
    InputSchemaUpdate: Schema_optionalKey(InputSchemaUpdate),
    InputParallelismUpdate: Schema_optionalKey(InputParallelismUpdate),
  }).annotate({ identifier: "InputUpdate" }),
);

export type InputUpdate = typeof InputUpdate.Type;

export const AddApplicationInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    CurrentApplicationVersionId: Schema_Number.annotate({
      format: "int64",
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    Input: Input,
  }),
);

export type AddApplicationInputRequest = typeof AddApplicationInputRequest.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    ApplicationDescription: Schema_optionalKey(ApplicationDescription),
    Inputs: Schema_optionalKey(Schema_Array(Input)),
    Outputs: Schema_optionalKey(Schema_Array(Output)),
    CloudWatchLoggingOptions: Schema_optionalKey(
      Schema_Array(CloudWatchLoggingOption),
    ),
    ApplicationCode: Schema_optionalKey(ApplicationCode),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const AddApplicationReferenceDataSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationName: ApplicationName,
      CurrentApplicationVersionId: Schema_Number.annotate({
        format: "int64",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
      ReferenceDataSource: ReferenceDataSource,
    }),
  );

export type AddApplicationReferenceDataSourceRequest =
  typeof AddApplicationReferenceDataSourceRequest.Type;

export const ApplicationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    ApplicationDescription: Schema_optionalKey(ApplicationDescription),
    ApplicationARN: ResourceARN,
    ApplicationStatus: ApplicationStatus,
    CreateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InputDescriptions: Schema_optionalKey(Schema_Array(InputDescription)),
    OutputDescriptions: Schema_optionalKey(Schema_Array(OutputDescription)),
    ReferenceDataSourceDescriptions: Schema_optionalKey(
      Schema_Array(ReferenceDataSourceDescription),
    ),
    CloudWatchLoggingOptionDescriptions: Schema_optionalKey(
      Schema_Array(CloudWatchLoggingOptionDescription),
    ),
    ApplicationCode: Schema_optionalKey(ApplicationCode),
    ApplicationVersionId: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
  }).annotate({ identifier: "ApplicationDetail" }),
);

export type ApplicationDetail = typeof ApplicationDetail.Type;

export const ApplicationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputUpdates: Schema_optionalKey(Schema_Array(InputUpdate)),
    ApplicationCodeUpdate: Schema_optionalKey(ApplicationCode),
    OutputUpdates: Schema_optionalKey(Schema_Array(OutputUpdate)),
    ReferenceDataSourceUpdates: Schema_optionalKey(
      Schema_Array(ReferenceDataSourceUpdate),
    ),
    CloudWatchLoggingOptionUpdates: Schema_optionalKey(
      Schema_Array(CloudWatchLoggingOptionUpdate),
    ),
  }).annotate({ identifier: "ApplicationUpdate" }),
);

export type ApplicationUpdate = typeof ApplicationUpdate.Type;

export const DescribeApplicationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationDetail: ApplicationDetail,
    }),
);

export type DescribeApplicationResponse =
  typeof DescribeApplicationResponse.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationName: ApplicationName,
    CurrentApplicationVersionId: Schema_Number.annotate({
      format: "int64",
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(999999999).annotate({
        expected: "a value less than or equal to 999999999",
      }),
    ),
    ApplicationUpdate: ApplicationUpdate,
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;
