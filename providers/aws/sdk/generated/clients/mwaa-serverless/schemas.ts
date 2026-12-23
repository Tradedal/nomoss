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
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+[a-zA-Z0-9\\.\\-_]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-(?:cn|us-gov|iso|iso-b|iso-e|iso-f))?:iam::[0-9]{12}:role(\\/[a-zA-Z0-9+=,.@_\\-]{1,512})*?\\/[a-zA-Z0-9+=,.@_\\-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-(?:cn|us-gov|iso|iso-b|iso-e|iso-f))?:airflow-serverless:([a-z]{2}-(?:[a-z]+-)+[0-9]{1}):([0-9]{12}):workflow\\/([a-zA-Z0-9][a-zA-Z0-9\\.\\-_]{0,254}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[a-z0-9]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[a-z0-9]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u")),
);

export const CreateAirflowUiUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExpiresInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    SessionDurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
  }),
);

export type CreateAirflowUiUrlRequest = typeof CreateAirflowUiUrlRequest.Type;

export const ListWorkflowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListWorkflowsRequest = typeof ListWorkflowsRequest.Type;

export const AuthorizedUrlString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "AuthorizedUrlString" }),
  ),
);

export type AuthorizedUrlString = typeof AuthorizedUrlString.Type;

export const SessionIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(32),
    isMaxCodePoints(32),
    schemaPattern.annotate({ identifier: "SessionIdString" }),
  ),
);

export type SessionIdString = typeof SessionIdString.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("unknownOperation"),
    Literal("cannotParse"),
    Literal("fieldValidationFailed"),
    Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const NameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "NameString" }),
  ),
);

export type NameString = typeof NameString.Type;

export const IdempotencyTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "IdempotencyTokenString" }),
  ),
);

export type IdempotencyTokenString = typeof IdempotencyTokenString.Type;

export const DefinitionS3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    ObjectKey: Schema_String,
    VersionId: optionalKey(Schema_String),
  }).annotate({ identifier: "DefinitionS3Location" }),
);

export type DefinitionS3Location = typeof DefinitionS3Location.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const DescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_6.annotate({ identifier: "DescriptionString" }),
  ),
);

export type DescriptionString = typeof DescriptionString.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogGroupName: Schema_String,
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const EngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Literal(1).annotate({ identifier: "EngineVersion", format: "int32" }),
);

export type EngineVersion = typeof EngineVersion.Type;

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof GenericString.Type;

export const OnBehalfOfIdentity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EXECUTION_ROLE"), Literal("ORIGIN_IDENTITY")]).annotate({
    identifier: "OnBehalfOfIdentity",
  }),
);

export type OnBehalfOfIdentity = typeof OnBehalfOfIdentity.Type;

export const WorkflowArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "WorkflowArn" }),
  ),
);

export type WorkflowArn = typeof WorkflowArn.Type;

export const WorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("READY"), Literal("DELETING")]).annotate({
    identifier: "WorkflowStatus",
  }),
);

export type WorkflowStatus = typeof WorkflowStatus.Type;

export const WorkflowVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32),
    isMaxCodePoints(32),
    schemaPattern.annotate({ identifier: "WorkflowVersion" }),
  ),
);

export type WorkflowVersion = typeof WorkflowVersion.Type;

export const IdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "IdString" }),
  ),
);

export type IdString = typeof IdString.Type;

export const VersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "VersionId" }),
  ),
);

export type VersionId = typeof VersionId.Type;

export const TaskInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("FAILED"),
    Literal("SCHEDULED"),
    Literal("RUNNING"),
    Literal("SUCCESS"),
    Literal("UP_FOR_RESCHEDULE"),
    Literal("UP_FOR_RETRY"),
    Literal("UPSTREAM_FAILED"),
    Literal("REMOVED"),
    Literal("RESTARTING"),
    Literal("DEFERRED"),
    Literal("NONE"),
    Literal("CANCELLED"),
    Literal("TIMEOUT"),
  ]).annotate({ identifier: "TaskInstanceStatus" }),
);

export type TaskInstanceStatus = typeof TaskInstanceStatus.Type;

export const ScheduleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CronExpression: optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = typeof ScheduleConfiguration.Type;

export const RunType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ON_DEMAND"), Literal("SCHEDULED")]).annotate({
    identifier: "RunType",
  }),
);

export type RunType = typeof RunType.Type;

export const ObjectMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" }))
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ObjectMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ObjectMap = typeof ObjectMap.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_7.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof TaggableResourceArn.Type;

export const WorkflowRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STARTING"),
    Literal("QUEUED"),
    Literal("RUNNING"),
    Literal("SUCCESS"),
    Literal("FAILED"),
    Literal("TIMEOUT"),
    Literal("STOPPING"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "WorkflowRunStatus" }),
);

export type WorkflowRunStatus = typeof WorkflowRunStatus.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    ObjectKey: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    VersionId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS_MANAGED_KEY"), Literal("CUSTOMER_MANAGED_KEY")]).annotate(
    { identifier: "EncryptionType" },
  ),
);

export type EncryptionType = typeof EncryptionType.Type;

export const SecurityGroupString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "SecurityGroupString" }),
  ),
);

export type SecurityGroupString = typeof SecurityGroupString.Type;

export const SubnetString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_9.annotate({ identifier: "SubnetString" }),
  ),
);

export type SubnetString = typeof SubnetString.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const OnBehalfOfPrincipalString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "OnBehalfOfPrincipalString" }),
  ),
);

export type OnBehalfOfPrincipalString = typeof OnBehalfOfPrincipalString.Type;

export const IdentityContextStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("EXPIRED")]).annotate({
    identifier: "IdentityContextStatusValue",
  }),
);

export type IdentityContextStatusValue = typeof IdentityContextStatusValue.Type;

export const EnvironmentVariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "EnvironmentVariableValue" }),
  ),
);

export type EnvironmentVariableValue = typeof EnvironmentVariableValue.Type;

export const CreateAirflowUiUrlResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AuthorizedUrl: AuthorizedUrlString,
    SessionId: SessionIdString,
    UrlExpiresAt: Schema_String.annotate({ format: "date-time" }),
    SessionExpiresAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type CreateAirflowUiUrlResponse = typeof CreateAirflowUiUrlResponse.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: ErrorMessage,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: ErrorMessage,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: ErrorMessage,
    ServiceCode: Schema_String,
    QuotaCode: Schema_String,
    RetryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: ErrorMessage,
    RetryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const OperationTimeoutException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
  }),
);

export type OperationTimeoutException = typeof OperationTimeoutException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: ErrorMessage,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      ServiceCode: Schema_String,
      QuotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Message: ErrorMessage,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const GenericMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, GenericString).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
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
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      WorkflowArn: WorkflowArn,
    }),
);

export type ListWorkflowVersionsRequest =
  typeof ListWorkflowVersionsRequest.Type;

export const CreateWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    RevisionId: optionalKey(Schema_String),
    WorkflowStatus: optionalKey(WorkflowStatus),
    WorkflowVersion: optionalKey(WorkflowVersion),
    IsLatestVersion: optionalKey(Schema_Boolean),
    Warnings: optionalKey(Schema_Array(Schema_String)),
  }),
);

export type CreateWorkflowResponse = typeof CreateWorkflowResponse.Type;

export const DeleteWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    WorkflowVersion: optionalKey(WorkflowVersion),
  }),
);

export type DeleteWorkflowRequest = typeof DeleteWorkflowRequest.Type;

export const DeleteWorkflowResponse = DeleteWorkflowRequest;

export type DeleteWorkflowResponse = typeof DeleteWorkflowResponse.Type;

export const GetWorkflowRequest = DeleteWorkflowRequest;

export type GetWorkflowRequest = typeof GetWorkflowRequest.Type;

export const UpdateWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    WorkflowVersion: optionalKey(WorkflowVersion),
    Warnings: optionalKey(Schema_Array(Schema_String)),
  }),
);

export type UpdateWorkflowResponse = typeof UpdateWorkflowResponse.Type;

export const WorkflowSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    WorkflowVersion: optionalKey(WorkflowVersion),
    Name: optionalKey(NameString),
    Description: optionalKey(DescriptionString),
    CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    WorkflowStatus: optionalKey(WorkflowStatus),
    TriggerMode: optionalKey(GenericString),
  }).annotate({ identifier: "WorkflowSummary" }),
);

export type WorkflowSummary = typeof WorkflowSummary.Type;

export const GetTaskInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    TaskInstanceId: IdString,
    RunId: IdString,
  }),
);

export type GetTaskInstanceRequest = typeof GetTaskInstanceRequest.Type;

export const GetWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    RunId: IdString,
  }),
);

export type GetWorkflowRunRequest = typeof GetWorkflowRunRequest.Type;

export const ListTaskInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    RunId: IdString,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTaskInstancesRequest = typeof ListTaskInstancesRequest.Type;

export const StopWorkflowRunRequest = GetWorkflowRunRequest;

export type StopWorkflowRunRequest = typeof StopWorkflowRunRequest.Type;

export const ListWorkflowRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    WorkflowArn: WorkflowArn,
    WorkflowVersion: optionalKey(VersionId),
  }),
);

export type ListWorkflowRunsRequest = typeof ListWorkflowRunsRequest.Type;

export const TaskInstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: optionalKey(WorkflowArn),
    WorkflowVersion: optionalKey(VersionId),
    RunId: optionalKey(IdString),
    TaskInstanceId: optionalKey(IdString),
    Status: optionalKey(TaskInstanceStatus),
    DurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    OperatorName: optionalKey(GenericString),
  }).annotate({ identifier: "TaskInstanceSummary" }),
);

export type TaskInstanceSummary = typeof TaskInstanceSummary.Type;

export const WorkflowVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowVersion: WorkflowVersion,
    WorkflowArn: WorkflowArn,
    IsLatestVersion: optionalKey(Schema_Boolean),
    CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    DefinitionS3Location: optionalKey(DefinitionS3Location),
    ScheduleConfiguration: optionalKey(ScheduleConfiguration),
    TriggerMode: optionalKey(GenericString),
  }).annotate({ identifier: "WorkflowVersionSummary" }),
);

export type WorkflowVersionSummary = typeof WorkflowVersionSummary.Type;

export const StartWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    ClientToken: optionalKey(IdempotencyTokenString),
    OverrideParameters: optionalKey(ObjectMap),
    WorkflowVersion: optionalKey(VersionId),
  }),
);

export type StartWorkflowRunRequest = typeof StartWorkflowRunRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RunId: optionalKey(IdString),
    Status: optionalKey(WorkflowRunStatus),
    StartedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }),
);

export type StartWorkflowRunResponse = typeof StartWorkflowRunResponse.Type;

export const StopWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: optionalKey(WorkflowArn),
    WorkflowVersion: optionalKey(VersionId),
    RunId: optionalKey(IdString),
    Status: optionalKey(WorkflowRunStatus),
  }),
);

export type StopWorkflowRunResponse = typeof StopWorkflowRunResponse.Type;

export const WorkflowRunDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: optionalKey(WorkflowArn),
    WorkflowVersion: optionalKey(VersionId),
    RunId: optionalKey(IdString),
    RunType: optionalKey(RunType),
    StartedOn: optionalKey(Schema_String.annotate({ format: "date-time" })),
    CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    CompletedOn: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ErrorMessage: optionalKey(GenericString),
    TaskInstances: optionalKey(Schema_Array(IdString)),
    RunState: optionalKey(WorkflowRunStatus),
  }).annotate({ identifier: "WorkflowRunDetail" }),
);

export type WorkflowRunDetail = typeof WorkflowRunDetail.Type;

export const RunDetailSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(WorkflowRunStatus),
    CreatedOn: optionalKey(Schema_String.annotate({ format: "date-time" })),
    StartedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "RunDetailSummary" }),
);

export type RunDetailSummary = typeof RunDetailSummary.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Code = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    Type: EncryptionType,
    KmsKeyId: optionalKey(Schema_String),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecurityGroupIds: optionalKey(Schema_Array(SecurityGroupString)),
    SubnetIds: optionalKey(Schema_Array(SubnetString)),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const OnBehalfOfDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subject: optionalKey(OnBehalfOfPrincipalString),
  }).annotate({ identifier: "OnBehalfOfDetails" }),
);

export type OnBehalfOfDetails = typeof OnBehalfOfDetails.Type;

export const IdentityContextStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(IdentityContextStatusValue),
    Reason: optionalKey(Schema_String),
    ExpiresAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "IdentityContextStatus" }),
);

export type IdentityContextStatus = typeof IdentityContextStatus.Type;

export const EnvironmentVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EnvironmentVariableValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "EnvironmentVariablesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnvironmentVariablesMap = typeof EnvironmentVariablesMap.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: ErrorMessage,
    Reason: ValidationExceptionReason,
    FieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const GetTaskInstanceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    RunId: IdString,
    TaskInstanceId: IdString,
    WorkflowVersion: optionalKey(VersionId),
    Status: optionalKey(TaskInstanceStatus),
    DurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    OperatorName: optionalKey(GenericString),
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    StartedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    AttemptNumber: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ErrorMessage: optionalKey(GenericString),
    TaskId: optionalKey(IdString),
    LogStream: optionalKey(IdString),
    Xcom: optionalKey(GenericMap),
  }),
);

export type GetTaskInstanceResponse = typeof GetTaskInstanceResponse.Type;

export const ListWorkflowsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workflows: Schema_Array(WorkflowSummary),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListWorkflowsResponse = typeof ListWorkflowsResponse.Type;

export const ListTaskInstancesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskInstances: optionalKey(Schema_Array(TaskInstanceSummary)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTaskInstancesResponse = typeof ListTaskInstancesResponse.Type;

export const ListWorkflowVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkflowVersions: optionalKey(Schema_Array(WorkflowVersionSummary)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListWorkflowVersionsResponse =
  typeof ListWorkflowVersionsResponse.Type;

export const WorkflowRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RunId: optionalKey(IdString),
    WorkflowArn: optionalKey(WorkflowArn),
    WorkflowVersion: optionalKey(VersionId),
    RunType: optionalKey(RunType),
    RunDetailSummary: optionalKey(RunDetailSummary),
  }).annotate({ identifier: "WorkflowRunSummary" }),
);

export type WorkflowRunSummary = typeof WorkflowRunSummary.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(Tags),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: optionalKey(WorkflowArn),
    WorkflowVersion: optionalKey(VersionId),
    RunId: optionalKey(IdString),
    RunType: optionalKey(RunType),
    OverrideParameters: optionalKey(ObjectMap),
    RunDetail: optionalKey(WorkflowRunDetail),
    OnBehalfOf: optionalKey(OnBehalfOfDetails),
  }),
);

export type GetWorkflowRunResponse = typeof GetWorkflowRunResponse.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Variables: optionalKey(EnvironmentVariablesMap),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const ListWorkflowRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowRuns: optionalKey(Schema_Array(WorkflowRunSummary)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListWorkflowRunsResponse = typeof ListWorkflowRunsResponse.Type;

export const CreateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    ClientToken: optionalKey(IdempotencyTokenString),
    DefinitionS3Location: DefinitionS3Location,
    Code: optionalKey(Code),
    RoleArn: RoleARN,
    Description: optionalKey(DescriptionString),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    LoggingConfiguration: optionalKey(LoggingConfiguration),
    EngineVersion: optionalKey(EngineVersion),
    NetworkConfiguration: optionalKey(NetworkConfiguration),
    Environment: optionalKey(Environment),
    Tags: optionalKey(Tags),
    TriggerMode: optionalKey(GenericString),
    OnBehalfOf: optionalKey(OnBehalfOfIdentity),
  }),
);

export type CreateWorkflowRequest = typeof CreateWorkflowRequest.Type;

export const GetWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    WorkflowVersion: optionalKey(WorkflowVersion),
    Name: optionalKey(NameString),
    Description: optionalKey(DescriptionString),
    CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    LoggingConfiguration: optionalKey(LoggingConfiguration),
    EngineVersion: optionalKey(EngineVersion),
    WorkflowStatus: optionalKey(WorkflowStatus),
    DefinitionS3Location: optionalKey(DefinitionS3Location),
    Code: optionalKey(Code),
    CodeSnapshottedAt: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ScheduleConfiguration: optionalKey(ScheduleConfiguration),
    RoleArn: optionalKey(RoleARN),
    NetworkConfiguration: optionalKey(NetworkConfiguration),
    Environment: optionalKey(Environment),
    TriggerMode: optionalKey(GenericString),
    WorkflowDefinition: optionalKey(GenericString),
    OnBehalfOf: optionalKey(OnBehalfOfDetails),
    IdentityContextStatus: optionalKey(IdentityContextStatus),
  }),
);

export type GetWorkflowResponse = typeof GetWorkflowResponse.Type;

export const UpdateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowArn: WorkflowArn,
    DefinitionS3Location: DefinitionS3Location,
    Code: optionalKey(Code),
    RoleArn: RoleARN,
    Description: optionalKey(DescriptionString),
    LoggingConfiguration: optionalKey(LoggingConfiguration),
    EngineVersion: optionalKey(EngineVersion),
    NetworkConfiguration: optionalKey(NetworkConfiguration),
    Environment: optionalKey(Environment),
    TriggerMode: optionalKey(GenericString),
    OnBehalfOf: optionalKey(OnBehalfOfIdentity),
  }),
);

export type UpdateWorkflowRequest = typeof UpdateWorkflowRequest.Type;
