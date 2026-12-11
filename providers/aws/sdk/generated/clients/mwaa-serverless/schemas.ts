// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]+[a-zA-Z0-9\\.\\-_]*$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-(?:cn|us-gov|iso|iso-b|iso-e|iso-f))?:iam::[0-9]{12}:role(\\/[a-zA-Z0-9+=,.@_\\-]{1,512})*?\\/[a-zA-Z0-9+=,.@_\\-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-(?:cn|us-gov|iso|iso-b|iso-e|iso-f))?:airflow-serverless:([a-z]{2}-[a-z]+-[0-9]{1}):([0-9]{12}):workflow\\/([a-zA-Z0-9][a-zA-Z0-9\\.\\-_]{0,254}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{32}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[a-z0-9]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[a-z0-9]*$", "u")),
);

export const ListWorkflowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListWorkflowsRequest = typeof ListWorkflowsRequest.Type;

export const NameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "NameString" }),
  ),
);

export type NameString = typeof NameString.Type;

export const IdempotencyTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "IdempotencyTokenString" }),
  ),
);

export type IdempotencyTokenString = typeof IdempotencyTokenString.Type;

export const DefinitionS3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_String,
    ObjectKey: Schema_String,
    VersionId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DefinitionS3Location" }),
);

export type DefinitionS3Location = typeof DefinitionS3Location.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const DescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "DescriptionString" }),
  ),
);

export type DescriptionString = typeof DescriptionString.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogGroupName: Schema_String,
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const EngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal(1).annotate({ identifier: "EngineVersion", format: "int32" }),
);

export type EngineVersion = typeof EngineVersion.Type;

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof GenericString.Type;

export const WorkflowArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "WorkflowArn" }),
  ),
);

export type WorkflowArn = typeof WorkflowArn.Type;

export const WorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("READY"), Schema_Literal("DELETING")]).annotate({
    identifier: "WorkflowStatus",
  }),
);

export type WorkflowStatus = typeof WorkflowStatus.Type;

export const WorkflowVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(32),
    schemaPattern_7.annotate({ identifier: "WorkflowVersion" }),
  ),
);

export type WorkflowVersion = typeof WorkflowVersion.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const IdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "IdString" }),
  ),
);

export type IdString = typeof IdString.Type;

export const VersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "VersionId" }),
  ),
);

export type VersionId = typeof VersionId.Type;

export const TaskInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUEUED"),
    Schema_Literal("FAILED"),
    Schema_Literal("SCHEDULED"),
    Schema_Literal("RUNNING"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("UP_FOR_RESCHEDULE"),
    Schema_Literal("UP_FOR_RETRY"),
    Schema_Literal("UPSTREAM_FAILED"),
    Schema_Literal("REMOVED"),
    Schema_Literal("RESTARTING"),
    Schema_Literal("DEFERRED"),
    Schema_Literal("NONE"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("TIMEOUT"),
  ]).annotate({ identifier: "TaskInstanceStatus" }),
);

export type TaskInstanceStatus = typeof TaskInstanceStatus.Type;

export const ScheduleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CronExpression: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = typeof ScheduleConfiguration.Type;

export const RunType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ON_DEMAND"),
    Schema_Literal("SCHEDULED"),
  ]).annotate({ identifier: "RunType" }),
);

export type RunType = typeof RunType.Type;

export const ObjectMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Json.annotate({ expected: "JSON value" }))
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ObjectMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ObjectMap = typeof ObjectMap.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_6.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof TaggableResourceArn.Type;

export const WorkflowRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("QUEUED"),
    Schema_Literal("RUNNING"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("TIMEOUT"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "WorkflowRunStatus" }),
);

export type WorkflowRunStatus = typeof WorkflowRunStatus.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    ObjectKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    VersionId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS_MANAGED_KEY"),
    Schema_Literal("CUSTOMER_MANAGED_KEY"),
  ]).annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const SecurityGroupString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "SecurityGroupString" }),
  ),
);

export type SecurityGroupString = typeof SecurityGroupString.Type;

export const SubnetString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_9.annotate({ identifier: "SubnetString" }),
  ),
);

export type SubnetString = typeof SubnetString.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const GenericMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, GenericString).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "GenericMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GenericMap = typeof GenericMap.Type;

export const ListWorkflowVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      WorkflowArn: WorkflowArn,
    }),
);

export type ListWorkflowVersionsRequest =
  typeof ListWorkflowVersionsRequest.Type;

export const CreateWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    RevisionId: Schema_optionalKey(Schema_String),
    WorkflowStatus: Schema_optionalKey(WorkflowStatus),
    WorkflowVersion: Schema_optionalKey(WorkflowVersion),
    IsLatestVersion: Schema_optionalKey(Schema_Boolean),
    Warnings: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type CreateWorkflowResponse = typeof CreateWorkflowResponse.Type;

export const DeleteWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    WorkflowVersion: Schema_optionalKey(WorkflowVersion),
  }),
);

export type DeleteWorkflowRequest = typeof DeleteWorkflowRequest.Type;

export const DeleteWorkflowResponse = DeleteWorkflowRequest;

export type DeleteWorkflowResponse = typeof DeleteWorkflowResponse.Type;

export const GetWorkflowRequest = DeleteWorkflowRequest;

export type GetWorkflowRequest = typeof GetWorkflowRequest.Type;

export const UpdateWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    ModifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    WorkflowVersion: Schema_optionalKey(WorkflowVersion),
    Warnings: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type UpdateWorkflowResponse = typeof UpdateWorkflowResponse.Type;

export const WorkflowSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    WorkflowVersion: Schema_optionalKey(WorkflowVersion),
    Name: Schema_optionalKey(NameString),
    Description: Schema_optionalKey(DescriptionString),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ModifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    WorkflowStatus: Schema_optionalKey(WorkflowStatus),
    TriggerMode: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "WorkflowSummary" }),
);

export type WorkflowSummary = typeof WorkflowSummary.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: ErrorMessage,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      ServiceCode: Schema_String,
      QuotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: ErrorMessage,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: ErrorMessage,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: ErrorMessage,
    ServiceCode: Schema_String,
    QuotaCode: Schema_String,
    RetryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: ErrorMessage,
    RetryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const OperationTimeoutException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(ErrorMessage),
  }),
);

export type OperationTimeoutException = typeof OperationTimeoutException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Message: ErrorMessage,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const GetTaskInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    TaskInstanceId: IdString,
    RunId: IdString,
  }),
);

export type GetTaskInstanceRequest = typeof GetTaskInstanceRequest.Type;

export const GetWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    RunId: IdString,
  }),
);

export type GetWorkflowRunRequest = typeof GetWorkflowRunRequest.Type;

export const ListTaskInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    RunId: IdString,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTaskInstancesRequest = typeof ListTaskInstancesRequest.Type;

export const StopWorkflowRunRequest = GetWorkflowRunRequest;

export type StopWorkflowRunRequest = typeof StopWorkflowRunRequest.Type;

export const ListWorkflowRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(Schema_String),
    WorkflowArn: WorkflowArn,
    WorkflowVersion: Schema_optionalKey(VersionId),
  }),
);

export type ListWorkflowRunsRequest = typeof ListWorkflowRunsRequest.Type;

export const TaskInstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: Schema_optionalKey(WorkflowArn),
    WorkflowVersion: Schema_optionalKey(VersionId),
    RunId: Schema_optionalKey(IdString),
    TaskInstanceId: Schema_optionalKey(IdString),
    Status: Schema_optionalKey(TaskInstanceStatus),
    DurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    OperatorName: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "TaskInstanceSummary" }),
);

export type TaskInstanceSummary = typeof TaskInstanceSummary.Type;

export const WorkflowVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowVersion: WorkflowVersion,
    WorkflowArn: WorkflowArn,
    IsLatestVersion: Schema_optionalKey(Schema_Boolean),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ModifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    DefinitionS3Location: Schema_optionalKey(DefinitionS3Location),
    ScheduleConfiguration: Schema_optionalKey(ScheduleConfiguration),
    TriggerMode: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "WorkflowVersionSummary" }),
);

export type WorkflowVersionSummary = typeof WorkflowVersionSummary.Type;

export const StartWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    ClientToken: Schema_optionalKey(IdempotencyTokenString),
    OverrideParameters: Schema_optionalKey(ObjectMap),
    WorkflowVersion: Schema_optionalKey(VersionId),
  }),
);

export type StartWorkflowRunRequest = typeof StartWorkflowRunRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RunId: Schema_optionalKey(IdString),
    Status: Schema_optionalKey(WorkflowRunStatus),
    StartedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type StartWorkflowRunResponse = typeof StartWorkflowRunResponse.Type;

export const StopWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: Schema_optionalKey(WorkflowArn),
    WorkflowVersion: Schema_optionalKey(VersionId),
    RunId: Schema_optionalKey(IdString),
    Status: Schema_optionalKey(WorkflowRunStatus),
  }),
);

export type StopWorkflowRunResponse = typeof StopWorkflowRunResponse.Type;

export const WorkflowRunDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: Schema_optionalKey(WorkflowArn),
    WorkflowVersion: Schema_optionalKey(VersionId),
    RunId: Schema_optionalKey(IdString),
    RunType: Schema_optionalKey(RunType),
    StartedOn: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CompletedOn: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ModifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    Duration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ErrorMessage: Schema_optionalKey(GenericString),
    TaskInstances: Schema_optionalKey(Schema_Array(IdString)),
    RunState: Schema_optionalKey(WorkflowRunStatus),
  }).annotate({ identifier: "WorkflowRunDetail" }),
);

export type WorkflowRunDetail = typeof WorkflowRunDetail.Type;

export const RunDetailSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(WorkflowRunStatus),
    CreatedOn: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    StartedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    EndedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "RunDetailSummary" }),
);

export type RunDetailSummary = typeof RunDetailSummary.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Code = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        S3Location: S3Location,
      }).annotate({ title: "S3Location" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Code" }),
);

export type Code = typeof Code.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: EncryptionType,
    KmsKeyId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecurityGroupIds: Schema_optionalKey(Schema_Array(SecurityGroupString)),
    SubnetIds: Schema_optionalKey(Schema_Array(SubnetString)),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const GetTaskInstanceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    RunId: IdString,
    TaskInstanceId: IdString,
    WorkflowVersion: Schema_optionalKey(VersionId),
    Status: Schema_optionalKey(TaskInstanceStatus),
    DurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    OperatorName: Schema_optionalKey(GenericString),
    ModifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    EndedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    StartedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    AttemptNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ErrorMessage: Schema_optionalKey(GenericString),
    TaskId: Schema_optionalKey(IdString),
    LogStream: Schema_optionalKey(IdString),
    Xcom: Schema_optionalKey(GenericMap),
  }),
);

export type GetTaskInstanceResponse = typeof GetTaskInstanceResponse.Type;

export const ListWorkflowsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workflows: Schema_Array(WorkflowSummary),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListWorkflowsResponse = typeof ListWorkflowsResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: ErrorMessage,
    Reason: ValidationExceptionReason,
    FieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTaskInstancesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskInstances: Schema_optionalKey(Schema_Array(TaskInstanceSummary)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTaskInstancesResponse = typeof ListTaskInstancesResponse.Type;

export const ListWorkflowVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkflowVersions: Schema_optionalKey(
        Schema_Array(WorkflowVersionSummary),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListWorkflowVersionsResponse =
  typeof ListWorkflowVersionsResponse.Type;

export const GetWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: Schema_optionalKey(WorkflowArn),
    WorkflowVersion: Schema_optionalKey(VersionId),
    RunId: Schema_optionalKey(IdString),
    RunType: Schema_optionalKey(RunType),
    OverrideParameters: Schema_optionalKey(ObjectMap),
    RunDetail: Schema_optionalKey(WorkflowRunDetail),
  }),
);

export type GetWorkflowRunResponse = typeof GetWorkflowRunResponse.Type;

export const WorkflowRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RunId: Schema_optionalKey(IdString),
    WorkflowArn: Schema_optionalKey(WorkflowArn),
    WorkflowVersion: Schema_optionalKey(VersionId),
    RunType: Schema_optionalKey(RunType),
    RunDetailSummary: Schema_optionalKey(RunDetailSummary),
  }).annotate({ identifier: "WorkflowRunSummary" }),
);

export type WorkflowRunSummary = typeof WorkflowRunSummary.Type;

export const GetWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    WorkflowVersion: Schema_optionalKey(WorkflowVersion),
    Name: Schema_optionalKey(NameString),
    Description: Schema_optionalKey(DescriptionString),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ModifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    LoggingConfiguration: Schema_optionalKey(LoggingConfiguration),
    EngineVersion: Schema_optionalKey(EngineVersion),
    WorkflowStatus: Schema_optionalKey(WorkflowStatus),
    DefinitionS3Location: Schema_optionalKey(DefinitionS3Location),
    Code: Schema_optionalKey(Code),
    CodeSnapshottedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ScheduleConfiguration: Schema_optionalKey(ScheduleConfiguration),
    RoleArn: Schema_optionalKey(RoleARN),
    NetworkConfiguration: Schema_optionalKey(NetworkConfiguration),
    TriggerMode: Schema_optionalKey(GenericString),
    WorkflowDefinition: Schema_optionalKey(GenericString),
  }),
);

export type GetWorkflowResponse = typeof GetWorkflowResponse.Type;

export const UpdateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowArn: WorkflowArn,
    DefinitionS3Location: DefinitionS3Location,
    Code: Schema_optionalKey(Code),
    RoleArn: RoleARN,
    Description: Schema_optionalKey(DescriptionString),
    LoggingConfiguration: Schema_optionalKey(LoggingConfiguration),
    EngineVersion: Schema_optionalKey(EngineVersion),
    NetworkConfiguration: Schema_optionalKey(NetworkConfiguration),
    TriggerMode: Schema_optionalKey(GenericString),
  }),
);

export type UpdateWorkflowRequest = typeof UpdateWorkflowRequest.Type;

export const CreateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    ClientToken: Schema_optionalKey(IdempotencyTokenString),
    DefinitionS3Location: DefinitionS3Location,
    Code: Schema_optionalKey(Code),
    RoleArn: RoleARN,
    Description: Schema_optionalKey(DescriptionString),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    LoggingConfiguration: Schema_optionalKey(LoggingConfiguration),
    EngineVersion: Schema_optionalKey(EngineVersion),
    NetworkConfiguration: Schema_optionalKey(NetworkConfiguration),
    Tags: Schema_optionalKey(Tags),
    TriggerMode: Schema_optionalKey(GenericString),
  }),
);

export type CreateWorkflowRequest = typeof CreateWorkflowRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(Tags),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListWorkflowRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowRuns: Schema_optionalKey(Schema_Array(WorkflowRunSummary)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListWorkflowRunsResponse = typeof ListWorkflowRunsResponse.Type;
