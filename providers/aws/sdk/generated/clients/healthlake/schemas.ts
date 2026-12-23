// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-f0-9]{32}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{0,10000}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-zA-Z0-9-]+:[0-9]{12}:datastore\\/.+?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{1,5000}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\p{ASCII}{0,8192}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-z0-9-]+:\\d{12}:(datastore\\/fhir\\/.{32}|dataTransformationProfile\\/[a-f0-9]{32})$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:lambda:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9\\-_\\.]+(:(\\$LATEST|[a-zA-Z0-9\\-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9](\\/.+)?$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\\d:)?(\\d{12}:)?(((key\\/)?[a-zA-Z0-9-_]+)|(alias\\/[a-zA-Z0-9:/_-]+))$",
      "u",
    ),
  ),
);

export const SourceFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CCDA"), Literal("CSV")]).annotate({
    identifier: "SourceFormat",
  }),
);

export type SourceFormat = typeof SourceFormat.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const ProfileDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000).annotate({ identifier: "ProfileDescription" }),
  ),
);

export type ProfileDescription = typeof ProfileDescription.Type;

export const ProfileNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "ProfileNameString" }),
  ),
);

export type ProfileNameString = typeof ProfileNameString.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const ProfileIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32),
    isMaxCodePoints(32),
    schemaPattern_2.annotate({ identifier: "ProfileIdString" }),
  ),
);

export type ProfileIdString = typeof ProfileIdString.Type;

export const TargetFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("FHIR_R4").annotate({ identifier: "TargetFormat" }),
);

export type TargetFormat = typeof TargetFormat.Type;

export const HealthLakeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10000),
    schemaPattern_3.annotate({ identifier: "HealthLakeString" }),
  ),
);

export type HealthLakeString = typeof HealthLakeString.Type;

export const DatastoreName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "DatastoreName" }),
  ),
);

export type DatastoreName = typeof DatastoreName.Type;

export const FHIRVersion = /* @__PURE__ */ initializeSchema(() =>
  Literal("R4").annotate({ identifier: "FHIRVersion" }),
);

export type FHIRVersion = typeof FHIRVersion.Type;

export const ClientTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "ClientTokenString" }),
  ),
);

export type ClientTokenString = typeof ClientTokenString.Type;

export const DatastoreId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_4.annotate({ identifier: "DatastoreId" }),
  ),
);

export type DatastoreId = typeof DatastoreId.Type;

export const DatastoreArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "DatastoreArn" })),
);

export type DatastoreArn = typeof DatastoreArn.Type;

export const DatastoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("DELETING"),
    Literal("DELETED"),
    Literal("CREATE_FAILED"),
    Literal("UPDATING"),
    Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "DatastoreStatus" }),
);

export type DatastoreStatus = typeof DatastoreStatus.Type;

export const BoundedLengthString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5000),
    schemaPattern_6.annotate({ identifier: "BoundedLengthString" }),
  ),
);

export type BoundedLengthString = typeof BoundedLengthString.Type;

export const DataTransformationJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern.annotate({ identifier: "DataTransformationJobId" }),
  ),
);

export type DataTransformationJobId = typeof DataTransformationJobId.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_4.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const ChangeDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000).annotate({ identifier: "ChangeDescription" }),
  ),
);

export type ChangeDescription = typeof ChangeDescription.Type;

export const DataTransformationNextToken = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048).annotate({
        identifier: "DataTransformationNextToken",
      }),
    ),
);

export type DataTransformationNextToken =
  typeof DataTransformationNextToken.Type;

export const TransformationJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("QUEUED"),
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("COMPLETED_WITH_ERRORS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "TransformationJobStatus" }),
);

export type TransformationJobStatus = typeof TransformationJobStatus.Type;

export const DataTransformationJobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "DataTransformationJobName" }),
  ),
);

export type DataTransformationJobName = typeof DataTransformationJobName.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(8192),
    schemaPattern_8.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const JobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "JobName" }),
  ),
);

export type JobName = typeof JobName.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("QUEUED"),
    Literal("IN_PROGRESS"),
    Literal("COMPLETED_WITH_ERRORS"),
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("CANCEL_SUBMITTED"),
    Literal("CANCEL_IN_PROGRESS"),
    Literal("CANCEL_COMPLETED"),
    Literal("CANCEL_FAILED"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_9.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const DataTransformationIamRoleArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_10.annotate({ identifier: "DataTransformationIamRoleArn" }),
    ),
);

export type DataTransformationIamRoleArn =
  typeof DataTransformationIamRoleArn.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const ValidationLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("strict"),
    Literal("structure-only"),
    Literal("minimal"),
  ]).annotate({ identifier: "ValidationLevel" }),
);

export type ValidationLevel = typeof ValidationLevel.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ConversationIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36).annotate({ identifier: "ConversationIdString" }),
  ),
);

export type ConversationIdString = typeof ConversationIdString.Type;

export const HeartbeatEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "HeartbeatEvent" }),
);

export type HeartbeatEvent = typeof HeartbeatEvent.Type;

export const StarterProfileSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StarterProfileName: Schema_String,
  }).annotate({ identifier: "StarterProfileSource" }),
);

export type StarterProfileSource = typeof StarterProfileSource.Type;

export const ExistingVersionedProfileSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfileId: Schema_String,
      Version: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    }).annotate({ identifier: "ExistingVersionedProfileSource" }),
);

export type ExistingVersionedProfileSource =
  typeof ExistingVersionedProfileSource.Type;

export const DataTransformationTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "DataTransformationTagValue" }),
  ),
);

export type DataTransformationTagValue = typeof DataTransformationTagValue.Type;

export const PreloadDataType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SYNTHEA").annotate({ identifier: "PreloadDataType" }),
);

export type PreloadDataType = typeof PreloadDataType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AuthorizationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SMART_ON_FHIR_V1"),
    Literal("SMART_ON_FHIR"),
    Literal("AWS_AUTH"),
  ]).annotate({ identifier: "AuthorizationStrategy" }),
);

export type AuthorizationStrategy = typeof AuthorizationStrategy.Type;

export const LambdaArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(49),
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "LambdaArn" }),
  ),
);

export type LambdaArn = typeof LambdaArn.Type;

export const AnalyticsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLED"),
    Literal("ENABLING"),
    Literal("DISABLED"),
    Literal("DISABLING"),
    Literal("PAUSING"),
    Literal("PAUSED"),
  ]).annotate({ identifier: "AnalyticsStatus" }),
);

export type AnalyticsStatus = typeof AnalyticsStatus.Type;

export const NlpStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLED"),
    Literal("ENABLING"),
    Literal("DISABLED"),
    Literal("DISABLING"),
  ]).annotate({ identifier: "NlpStatus" }),
);

export type NlpStatus = typeof NlpStatus.Type;

export const BackupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "BackupStatus",
  }),
);

export type BackupStatus = typeof BackupStatus.Type;

export const BackupType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CONTINUOUS").annotate({ identifier: "BackupType" }),
);

export type BackupType = typeof BackupType.Type;

export const BoundedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "BoundedString" }),
  ),
);

export type BoundedString = typeof BoundedString.Type;

export const TransformationJobProgressReport = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TotalFilesScanned: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
      ),
      TotalFilesConverted: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
      ),
      TotalFilesFailed: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
      ),
      TotalResourcesGenerated: Schema_Number.annotate({
        format: "int64",
      }).check(isInt()),
    }).annotate({ identifier: "TransformationJobProgressReport" }),
);

export type TransformationJobProgressReport =
  typeof TransformationJobProgressReport.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "Message" }),
  ),
);

export type Message = typeof Message.Type;

export const JobProgressReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalNumberOfScannedFiles: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalSizeOfScannedFilesInMB: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TotalNumberOfImportedFiles: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalNumberOfResourcesScanned: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalNumberOfResourcesImported: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalNumberOfResourcesWithCustomerError: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalNumberOfFilesReadWithCustomerError: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalNumberOfScannedNonFhirFiles: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalSizeOfScannedNonFhirFilesInMB: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TotalNumberOfImportedNonFhirFiles: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalNumberOfNonFhirResourcesScanned: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalNumberOfNonFhirResourcesImported: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalNumberOfNonFhirResourcesWithCustomerError: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalNumberOfNonFhirFilesReadWithCustomerError: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    Throughput: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TotalFilesConverted: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalResourcesGenerated: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "JobProgressReport" }),
);

export type JobProgressReport = typeof JobProgressReport.Type;

export const ProfileMappingValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(102400).annotate({ identifier: "ProfileMappingValue" }),
  ),
);

export type ProfileMappingValue = typeof ProfileMappingValue.Type;

export const ContinuousBackupRestoreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RestorePointTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ContinuousBackupRestoreConfiguration" }),
  );

export type ContinuousBackupRestoreConfiguration =
  typeof ContinuousBackupRestoreConfiguration.Type;

export const DataTransformationS3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    isMaxCodePoints(2048),
    schemaPattern_13.annotate({ identifier: "DataTransformationS3Uri" }),
  ),
);

export type DataTransformationS3Uri = typeof DataTransformationS3Uri.Type;

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(1024),
    schemaPattern_14.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof S3Uri.Type;

export const AgentMessageString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(40960).annotate({ identifier: "AgentMessageString" }),
  ),
);

export type AgentMessageString = typeof AgentMessageString.Type;

export const AgentInputMessageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("normal"), Literal("confirmation_response")]).annotate({
    identifier: "AgentInputMessageType",
  }),
);

export type AgentInputMessageType = typeof AgentInputMessageType.Type;

export const DataTransformationChatOptionString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1024).annotate({
        identifier: "DataTransformationChatOptionString",
      }),
    ),
  );

export type DataTransformationChatOptionString =
  typeof DataTransformationChatOptionString.Type;

export const AgentErrorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InternalServerException"),
    Literal("ResourceNotFoundException"),
    Literal("ValidationException"),
    Literal("AccessDeniedException"),
    Literal("ThrottlingException"),
  ]).annotate({ identifier: "AgentErrorType" }),
);

export type AgentErrorType = typeof AgentErrorType.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const SampleDataS3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_15.annotate({ identifier: "SampleDataS3Uri" }),
  ),
);

export type SampleDataS3Uri = typeof SampleDataS3Uri.Type;

export const CmkType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CUSTOMER_MANAGED_KMS_KEY"),
    Literal("AWS_OWNED_KMS_KEY"),
  ]).annotate({ identifier: "CmkType" }),
);

export type CmkType = typeof CmkType.Type;

export const EncryptionKeyID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(400),
    schemaPattern_16.annotate({ identifier: "EncryptionKeyID" }),
  ),
);

export type EncryptionKeyID = typeof EncryptionKeyID.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ErrorCategory = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RETRYABLE_ERROR"), Literal("NON_RETRYABLE_ERROR")]).annotate({
    identifier: "ErrorCategory",
  }),
);

export type ErrorCategory = typeof ErrorCategory.Type;

export const DeleteDataTransformationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
    }),
  );

export type DeleteDataTransformationProfileRequest =
  typeof DeleteDataTransformationProfileRequest.Type;

export const DeleteDataTransformationProfileResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      ProfileName: optionalKey(ProfileNameString),
      DeletionTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DeleteDataTransformationProfileResponse =
  typeof DeleteDataTransformationProfileResponse.Type;

export const GetDataTransformationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      ProfileVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    }),
  );

export type GetDataTransformationProfileRequest =
  typeof GetDataTransformationProfileRequest.Type;

export const CreateDataTransformationProfileResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      Version: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
      SourceFormat: SourceFormat,
      TargetFormat: TargetFormat,
      ProfileName: ProfileNameString,
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateDataTransformationProfileResponse =
  typeof CreateDataTransformationProfileResponse.Type;

export const PublishDataTransformationProfileResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      Version: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
      SourceFormat: SourceFormat,
      TargetFormat: TargetFormat,
      ProfileName: optionalKey(ProfileNameString),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type PublishDataTransformationProfileResponse =
  typeof PublishDataTransformationProfileResponse.Type;

export const UpdateDataTransformationProfileResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      SourceFormat: SourceFormat,
      TargetFormat: TargetFormat,
      ProfileName: optionalKey(ProfileNameString),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateDataTransformationProfileResponse =
  typeof UpdateDataTransformationProfileResponse.Type;

export const DataTransformationProfileSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      Version: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
      SourceFormat: SourceFormat,
      TargetFormat: TargetFormat,
      ProfileName: optionalKey(ProfileNameString),
      ProfileDescription: optionalKey(ProfileDescription),
      LastUpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DataTransformationProfileSummary" }),
  );

export type DataTransformationProfileSummary =
  typeof DataTransformationProfileSummary.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(HealthLakeString),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = ServiceQuotaExceededException;

export type ValidationException = typeof ValidationException.Type;

export const AccessDeniedException = ServiceQuotaExceededException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = ServiceQuotaExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ServiceQuotaExceededException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = ServiceQuotaExceededException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ServiceQuotaExceededException;

export type InternalServerException = typeof InternalServerException.Type;

export const FailedDependencyException = ServiceQuotaExceededException;

export type FailedDependencyException = typeof FailedDependencyException.Type;

export const ProfileConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DefaultProfiles: optionalKey(Schema_Array(HealthLakeString)),
  }).annotate({ identifier: "ProfileConfiguration" }),
);

export type ProfileConfiguration = typeof ProfileConfiguration.Type;

export const DeleteFHIRDatastoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatastoreId: DatastoreId,
  }),
);

export type DeleteFHIRDatastoreRequest = typeof DeleteFHIRDatastoreRequest.Type;

export const DescribeFHIRDatastoreRequest = DeleteFHIRDatastoreRequest;

export type DescribeFHIRDatastoreRequest =
  typeof DescribeFHIRDatastoreRequest.Type;

export const DatastoreFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatastoreName: optionalKey(DatastoreName),
    DatastoreStatus: optionalKey(DatastoreStatus),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatastoreFilter" }),
);

export type DatastoreFilter = typeof DatastoreFilter.Type;

export const CreateFHIRDatastoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DatastoreId: DatastoreId,
      DatastoreArn: DatastoreArn,
      DatastoreStatus: DatastoreStatus,
      DatastoreEndpoint: BoundedLengthString,
    }),
);

export type CreateFHIRDatastoreResponse =
  typeof CreateFHIRDatastoreResponse.Type;

export const DeleteFHIRDatastoreResponse = CreateFHIRDatastoreResponse;

export type DeleteFHIRDatastoreResponse =
  typeof DeleteFHIRDatastoreResponse.Type;

export const RestoreFHIRDatastoreResponse = CreateFHIRDatastoreResponse;

export type RestoreFHIRDatastoreResponse =
  typeof RestoreFHIRDatastoreResponse.Type;

export const DescribeDataTransformationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: DataTransformationJobId,
    }),
  );

export type DescribeDataTransformationJobRequest =
  typeof DescribeDataTransformationJobRequest.Type;

export const DescribeFHIRExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DatastoreId: DatastoreId,
      JobId: JobId,
    }),
);

export type DescribeFHIRExportJobRequest =
  typeof DescribeFHIRExportJobRequest.Type;

export const DescribeFHIRImportJobRequest = DescribeFHIRExportJobRequest;

export type DescribeFHIRImportJobRequest =
  typeof DescribeFHIRImportJobRequest.Type;

export const PublishDataTransformationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      SourceFormat: SourceFormat,
      FromExistingVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
      ChangeDescription: optionalKey(ChangeDescription),
    }),
  );

export type PublishDataTransformationProfileRequest =
  typeof PublishDataTransformationProfileRequest.Type;

export const DataTransformationProfileVersionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      Version: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
      SourceFormat: SourceFormat,
      TargetFormat: TargetFormat,
      ProfileName: optionalKey(ProfileNameString),
      ChangeDescription: optionalKey(ChangeDescription),
      LastUpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DataTransformationProfileVersionSummary" }),
  );

export type DataTransformationProfileVersionSummary =
  typeof DataTransformationProfileVersionSummary.Type;

export const ListDataTransformationProfileVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(DataTransformationNextToken),
    }),
  );

export type ListDataTransformationProfileVersionsRequest =
  typeof ListDataTransformationProfileVersionsRequest.Type;

export const ListDataTransformationProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceFormat: SourceFormat,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(DataTransformationNextToken),
    }),
  );

export type ListDataTransformationProfilesRequest =
  typeof ListDataTransformationProfilesRequest.Type;

export const StartDataTransformationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: DataTransformationJobId,
      JobStatus: TransformationJobStatus,
    }),
  );

export type StartDataTransformationJobResponse =
  typeof StartDataTransformationJobResponse.Type;

export const ListDataTransformationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(DataTransformationNextToken),
      JobStatus: optionalKey(TransformationJobStatus),
      JobName: optionalKey(DataTransformationJobName),
      SubmittedAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmittedBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type ListDataTransformationJobsRequest =
  typeof ListDataTransformationJobsRequest.Type;

export const TransformationJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: DataTransformationJobId,
    JobStatus: TransformationJobStatus,
    SubmitTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    JobName: optionalKey(DataTransformationJobName),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SourceFormat: optionalKey(SourceFormat),
  }).annotate({ identifier: "TransformationJobSummary" }),
);

export type TransformationJobSummary = typeof TransformationJobSummary.Type;

export const ListFHIRExportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatastoreId: DatastoreId,
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    JobName: optionalKey(JobName),
    JobStatus: optionalKey(JobStatus),
    SubmittedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmittedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ListFHIRExportJobsRequest = typeof ListFHIRExportJobsRequest.Type;

export const ListFHIRImportJobsRequest = ListFHIRExportJobsRequest;

export type ListFHIRImportJobsRequest = typeof ListFHIRImportJobsRequest.Type;

export const StartFHIRExportJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: JobId,
    JobStatus: JobStatus,
    DatastoreId: optionalKey(DatastoreId),
  }),
);

export type StartFHIRExportJobResponse = typeof StartFHIRExportJobResponse.Type;

export const StartFHIRImportJobResponse = StartFHIRExportJobResponse;

export type StartFHIRImportJobResponse = typeof StartFHIRImportJobResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DataTransformationTagValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const PreloadDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PreloadDataType: PreloadDataType,
  }).annotate({ identifier: "PreloadDataConfig" }),
);

export type PreloadDataConfig = typeof PreloadDataConfig.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const IdentityProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AuthorizationStrategy: AuthorizationStrategy,
      FineGrainedAuthorizationEnabled: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      Metadata: optionalKey(Schema_String),
      IdpLambdaArn: optionalKey(LambdaArn),
    }).annotate({ identifier: "IdentityProviderConfiguration" }),
);

export type IdentityProviderConfiguration =
  typeof IdentityProviderConfiguration.Type;

export const AnalyticsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(AnalyticsStatus),
  }).annotate({ identifier: "AnalyticsConfiguration" }),
);

export type AnalyticsConfiguration = typeof AnalyticsConfiguration.Type;

export const NlpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(NlpStatus),
  }).annotate({ identifier: "NlpConfiguration" }),
);

export type NlpConfiguration = typeof NlpConfiguration.Type;

export const BackupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(BackupStatus),
    BackupType: optionalKey(BackupType),
    RetentionPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    BackupTagsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "BackupConfiguration" }),
);

export type BackupConfiguration = typeof BackupConfiguration.Type;

export const ProfileMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ProfileMappingValue)
    .annotate({ format: "password" })
    .check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(500).annotate({
        expected: "a value with at most 500 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ).annotate({
        identifier: "ProfileMapping",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ProfileMapping = typeof ProfileMapping.Type;

export const RestoreConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ContinuousBackupRestoreConfiguration:
          ContinuousBackupRestoreConfiguration,
      }).annotate({ title: "ContinuousBackupRestoreConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RestoreConfiguration" }),
);

export type RestoreConfiguration = typeof RestoreConfiguration.Type;

export const TransformationInputDataConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      S3Uri: DataTransformationS3Uri,
      SourceFormat: optionalKey(SourceFormat),
    }).annotate({ identifier: "TransformationInputDataConfig" }),
);

export type TransformationInputDataConfig =
  typeof TransformationInputDataConfig.Type;

export const DataTransformationS3Configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3Uri: DataTransformationS3Uri,
      KmsKeyId: KmsKeyId,
    }).annotate({ identifier: "DataTransformationS3Configuration" }),
  );

export type DataTransformationS3Configuration =
  typeof DataTransformationS3Configuration.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        S3Uri: S3Uri,
      }).annotate({ title: "S3Uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const ProgressEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: AgentMessageString,
  }).annotate({ identifier: "ProgressEvent" }),
);

export type ProgressEvent = typeof ProgressEvent.Type;

export const TextMessageEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: AgentMessageString,
  }).annotate({ identifier: "TextMessageEvent" }),
);

export type TextMessageEvent = typeof TextMessageEvent.Type;

export const AgentInputMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Body: AgentMessageString,
    Type: AgentInputMessageType,
  }).annotate({ identifier: "AgentInputMessage" }),
);

export type AgentInputMessage = typeof AgentInputMessage.Type;

export const EndOfOutputEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FinalResponseMessage: AgentMessageString,
    Options: optionalKey(Schema_Array(DataTransformationChatOptionString)),
    ConversationId: optionalKey(ConversationIdString),
  }).annotate({ identifier: "EndOfOutputEvent" }),
);

export type EndOfOutputEvent = typeof EndOfOutputEvent.Type;

export const ErrorEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: AgentErrorType,
    Message: AgentMessageString,
  }).annotate({ identifier: "ErrorEvent" }),
);

export type ErrorEvent = typeof ErrorEvent.Type;

export const ProfileMappingSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileMapping: StringMap,
  }).annotate({ identifier: "ProfileMappingSource", format: "password" }),
);

export type ProfileMappingSource = typeof ProfileMappingSource.Type;

export const SampleDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: SampleDataS3Uri,
  }).annotate({ identifier: "SampleDataSource" }),
);

export type SampleDataSource = typeof SampleDataSource.Type;

export const KmsEncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CmkType: CmkType,
    KmsKeyId: optionalKey(EncryptionKeyID),
  }).annotate({ identifier: "KmsEncryptionConfig" }),
);

export type KmsEncryptionConfig = typeof KmsEncryptionConfig.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: S3Uri,
    KmsKeyId: EncryptionKeyID,
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const ErrorCause = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorMessage: optionalKey(ErrorMessage),
    ErrorCategory: optionalKey(ErrorCategory),
  }).annotate({ identifier: "ErrorCause" }),
);

export type ErrorCause = typeof ErrorCause.Type;

export const ListDataTransformationProfilesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(DataTransformationProfileSummary),
      NextToken: optionalKey(DataTransformationNextToken),
    }),
  );

export type ListDataTransformationProfilesResponse =
  typeof ListDataTransformationProfilesResponse.Type;

export const ListFHIRDatastoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filter: optionalKey(DatastoreFilter),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  }),
);

export type ListFHIRDatastoresRequest = typeof ListFHIRDatastoresRequest.Type;

export const ListDataTransformationProfileVersionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(DataTransformationProfileVersionSummary),
      NextToken: optionalKey(DataTransformationNextToken),
    }),
  );

export type ListDataTransformationProfileVersionsResponse =
  typeof ListDataTransformationProfileVersionsResponse.Type;

export const ListDataTransformationJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(TransformationJobSummary),
      NextToken: optionalKey(DataTransformationNextToken),
    }),
  );

export type ListDataTransformationJobsResponse =
  typeof ListDataTransformationJobsResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateFHIRDatastoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatastoreId: DatastoreId,
    DatastoreName: optionalKey(DatastoreName),
    AnalyticsConfiguration: optionalKey(AnalyticsConfiguration),
    NlpConfiguration: optionalKey(NlpConfiguration),
    ProfileConfiguration: optionalKey(ProfileConfiguration),
    IdentityProviderConfiguration: optionalKey(IdentityProviderConfiguration),
    BackupConfiguration: optionalKey(BackupConfiguration),
  }),
);

export type UpdateFHIRDatastoreRequest = typeof UpdateFHIRDatastoreRequest.Type;

export const DatastoreBackupStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Configuration: optionalKey(BackupConfiguration),
    BackupEnabledAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EarliestRestorePoint: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestRestorePoint: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ScheduledPermanentDeletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatastoreBackupStatus" }),
);

export type DatastoreBackupStatus = typeof DatastoreBackupStatus.Type;

export const GetDataTransformationProfileResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      Version: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
      SourceFormat: SourceFormat,
      TargetFormat: TargetFormat,
      ProfileMapping: ProfileMapping,
      ProfileName: optionalKey(ProfileNameString),
      ProfileDescription: optionalKey(ProfileDescription),
      ChangeDescription: optionalKey(ChangeDescription),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetDataTransformationProfileResponse =
  typeof GetDataTransformationProfileResponse.Type;

export const UpdateDataTransformationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: ProfileIdString,
      ProfileMapping: ProfileMapping,
      ChangeDescription: optionalKey(ChangeDescription),
    }),
  );

export type UpdateDataTransformationProfileRequest =
  typeof UpdateDataTransformationProfileRequest.Type;

export const TransformationOutputDataConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      S3Configuration: DataTransformationS3Configuration,
    }).annotate({ identifier: "TransformationOutputDataConfig" }),
);

export type TransformationOutputDataConfig =
  typeof TransformationOutputDataConfig.Type;

export const UpdateProfileWithAgentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfileId: ProfileIdString,
      InputMessage: AgentInputMessage,
      ConversationId: optionalKey(ConversationIdString),
    }),
);

export type UpdateProfileWithAgentRequest =
  typeof UpdateProfileWithAgentRequest.Type;

export const CreateDataTransformationProfileSource =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          StarterProfile: StarterProfileSource,
        }).annotate({ title: "StarterProfile" }),
        Struct({
          ExistingVersionedProfileId: ExistingVersionedProfileSource,
        }).annotate({ title: "ExistingVersionedProfileId" }),
        Struct({
          ProfileMapping: ProfileMappingSource,
        }).annotate({ title: "ProfileMapping" }),
        Struct({
          SampleData: SampleDataSource,
        }).annotate({ title: "SampleData" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CreateDataTransformationProfileSource" }),
  );

export type CreateDataTransformationProfileSource =
  typeof CreateDataTransformationProfileSource.Type;

export const SseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KmsEncryptionConfig: KmsEncryptionConfig,
  }).annotate({ identifier: "SseConfiguration" }),
);

export type SseConfiguration = typeof SseConfiguration.Type;

export const OutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        S3Configuration: S3Configuration,
      }).annotate({ title: "S3Configuration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutputDataConfig" }),
);

export type OutputDataConfig = typeof OutputDataConfig.Type;

export const StartDataTransformationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputDataConfig: TransformationInputDataConfig,
      OutputDataConfig: TransformationOutputDataConfig,
      DataAccessRoleArn: DataTransformationIamRoleArn,
      ClientToken: ClientToken,
      JobName: optionalKey(DataTransformationJobName),
      ProfileId: ProfileIdString,
      DriftDetectionEnabled: optionalKey(Schema_Boolean),
      ProvenanceEnabled: optionalKey(
        Schema_Boolean.annotate({ default: true }),
      ),
    }),
  );

export type StartDataTransformationJobRequest =
  typeof StartDataTransformationJobRequest.Type;

export const TransformationJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: DataTransformationJobId,
      JobStatus: TransformationJobStatus,
      InputDataConfig: TransformationInputDataConfig,
      OutputDataConfig: TransformationOutputDataConfig,
      DataAccessRoleArn: DataTransformationIamRoleArn,
      SubmitTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      JobName: optionalKey(DataTransformationJobName),
      ProfileId: optionalKey(ProfileIdString),
      ProfileName: optionalKey(ProfileNameString),
      ProfileVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DriftDetectionEnabled: optionalKey(Schema_Boolean),
      ProvenanceEnabled: optionalKey(Schema_Boolean),
      Message: optionalKey(BoundedString),
      JobProgressReport: optionalKey(TransformationJobProgressReport),
    }).annotate({ identifier: "TransformationJobProperties" }),
);

export type TransformationJobProperties =
  typeof TransformationJobProperties.Type;

export const CreateDataTransformationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceFormat: SourceFormat,
      Source: CreateDataTransformationProfileSource,
      KmsKeyId: optionalKey(KmsKeyId),
      ProfileDescription: optionalKey(ProfileDescription),
      ProfileName: ProfileNameString,
      Tags: optionalKey(TagMap),
      ClientToken: optionalKey(ClientToken),
    }),
  );

export type CreateDataTransformationProfileRequest =
  typeof CreateDataTransformationProfileRequest.Type;

export const CreateFHIRDatastoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatastoreName: optionalKey(DatastoreName),
    DatastoreTypeVersion: FHIRVersion,
    SseConfiguration: optionalKey(SseConfiguration),
    PreloadDataConfig: optionalKey(PreloadDataConfig),
    ClientToken: optionalKey(ClientTokenString),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    IdentityProviderConfiguration: optionalKey(IdentityProviderConfiguration),
    AnalyticsConfiguration: optionalKey(AnalyticsConfiguration),
    NlpConfiguration: optionalKey(NlpConfiguration),
    ProfileConfiguration: optionalKey(ProfileConfiguration),
    BackupConfiguration: optionalKey(BackupConfiguration),
  }),
);

export type CreateFHIRDatastoreRequest = typeof CreateFHIRDatastoreRequest.Type;

export const RestoreFHIRDatastoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceDatastoreId: DatastoreId,
      RestoreConfiguration: RestoreConfiguration,
      DatastoreName: optionalKey(DatastoreName),
      SseConfiguration: optionalKey(SseConfiguration),
      ClientToken: optionalKey(ClientTokenString),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
      IdentityProviderConfiguration: optionalKey(IdentityProviderConfiguration),
      AnalyticsConfiguration: optionalKey(AnalyticsConfiguration),
      NlpConfiguration: optionalKey(NlpConfiguration),
      ProfileConfiguration: optionalKey(ProfileConfiguration),
    }),
);

export type RestoreFHIRDatastoreRequest =
  typeof RestoreFHIRDatastoreRequest.Type;

export const DatastoreProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatastoreId: DatastoreId,
    DatastoreArn: DatastoreArn,
    DatastoreName: optionalKey(DatastoreName),
    DatastoreStatus: DatastoreStatus,
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DatastoreTypeVersion: FHIRVersion,
    DatastoreEndpoint: HealthLakeString,
    SseConfiguration: optionalKey(SseConfiguration),
    PreloadDataConfig: optionalKey(PreloadDataConfig),
    IdentityProviderConfiguration: optionalKey(IdentityProviderConfiguration),
    ErrorCause: optionalKey(ErrorCause),
    NlpConfiguration: optionalKey(NlpConfiguration),
    AnalyticsConfiguration: optionalKey(AnalyticsConfiguration),
    ProfileConfiguration: optionalKey(ProfileConfiguration),
    BackupStatusInfo: optionalKey(DatastoreBackupStatus),
  }).annotate({ identifier: "DatastoreProperties" }),
);

export type DatastoreProperties = typeof DatastoreProperties.Type;

export const StartFHIRExportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: optionalKey(JobName),
    OutputDataConfig: OutputDataConfig,
    DatastoreId: DatastoreId,
    DataAccessRoleArn: IamRoleArn,
    ClientToken: optionalKey(ClientTokenString),
  }),
);

export type StartFHIRExportJobRequest = typeof StartFHIRExportJobRequest.Type;

export const StartFHIRImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: optionalKey(JobName),
    InputDataConfig: InputDataConfig,
    JobOutputDataConfig: OutputDataConfig,
    DatastoreId: DatastoreId,
    DataAccessRoleArn: IamRoleArn,
    ClientToken: optionalKey(ClientTokenString),
    ValidationLevel: optionalKey(ValidationLevel),
    ProfileId: optionalKey(BoundedLengthString),
    InputFormat: optionalKey(BoundedLengthString),
    DriftDetectionEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ProvenanceEnabled: optionalKey(Schema_Boolean.annotate({ default: true })),
  }),
);

export type StartFHIRImportJobRequest = typeof StartFHIRImportJobRequest.Type;

export const ExportJobProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: JobId,
    JobName: optionalKey(JobName),
    JobStatus: JobStatus,
    SubmitTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DatastoreId: DatastoreId,
    OutputDataConfig: OutputDataConfig,
    DataAccessRoleArn: optionalKey(IamRoleArn),
    Message: optionalKey(Message),
  }).annotate({ identifier: "ExportJobProperties" }),
);

export type ExportJobProperties = typeof ExportJobProperties.Type;

export const ImportJobProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: JobId,
    JobName: optionalKey(JobName),
    JobStatus: JobStatus,
    SubmitTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DatastoreId: DatastoreId,
    InputDataConfig: InputDataConfig,
    JobOutputDataConfig: optionalKey(OutputDataConfig),
    JobProgressReport: optionalKey(JobProgressReport),
    DataAccessRoleArn: optionalKey(IamRoleArn),
    Message: optionalKey(Message),
    ValidationLevel: optionalKey(ValidationLevel),
  }).annotate({ identifier: "ImportJobProperties" }),
);

export type ImportJobProperties = typeof ImportJobProperties.Type;

export const DescribeDataTransformationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransformationJobProperties: TransformationJobProperties,
    }),
  );

export type DescribeDataTransformationJobResponse =
  typeof DescribeDataTransformationJobResponse.Type;

export const DescribeFHIRDatastoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DatastoreProperties: DatastoreProperties,
    }),
);

export type DescribeFHIRDatastoreResponse =
  typeof DescribeFHIRDatastoreResponse.Type;

export const ListFHIRDatastoresResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatastorePropertiesList: Schema_Array(DatastoreProperties),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListFHIRDatastoresResponse = typeof ListFHIRDatastoresResponse.Type;

export const UpdateFHIRDatastoreResponse = DescribeFHIRDatastoreResponse;

export type UpdateFHIRDatastoreResponse =
  typeof UpdateFHIRDatastoreResponse.Type;

export const DescribeFHIRExportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExportJobProperties: ExportJobProperties,
    }),
);

export type DescribeFHIRExportJobResponse =
  typeof DescribeFHIRExportJobResponse.Type;

export const ListFHIRExportJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportJobPropertiesList: Schema_Array(ExportJobProperties),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListFHIRExportJobsResponse = typeof ListFHIRExportJobsResponse.Type;

export const DescribeFHIRImportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImportJobProperties: ImportJobProperties,
    }),
);

export type DescribeFHIRImportJobResponse =
  typeof DescribeFHIRImportJobResponse.Type;

export const ListFHIRImportJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImportJobPropertiesList: Schema_Array(ImportJobProperties),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListFHIRImportJobsResponse = typeof ListFHIRImportJobsResponse.Type;
