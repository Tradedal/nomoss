// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]+:[0-9]{12}:job\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+(\\.\\d{1,2})?$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]+:[0-9]{12}:spending-limit\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\.\\-_]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]*:[0-9]{12}:.*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\d{10,14}\\.dkr\\.ecr.[a-z0-9-]+\\.amazonaws\\.com\\/.+(@sha256)?:.+$",
      "u",
    ),
  ),
);

export const CancelJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: Schema_String.check(schemaPattern),
  }),
);

export type CancelJobRequest = typeof CancelJobRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServiceException = AccessDeniedException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelQuantumTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quantumTaskArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
    ),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type CancelQuantumTaskRequest = typeof CancelQuantumTaskRequest.Type;

export const CreateJobResponseContent = CancelJobRequest;

export type CreateJobResponseContent = typeof CreateJobResponseContent.Type;

export const DeviceOfflineException = AccessDeniedException;

export type DeviceOfflineException = typeof DeviceOfflineException.Type;

export const DeviceRetiredException = AccessDeniedException;

export type DeviceRetiredException = typeof DeviceRetiredException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateQuantumTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      quantumTaskArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
      ),
    }),
  );

export type CreateQuantumTaskResponseContent =
  typeof CreateQuantumTaskResponseContent.Type;

export const CreateSpendingLimitResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      spendingLimitArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
    }),
  );

export type CreateSpendingLimitResponseContent =
  typeof CreateSpendingLimitResponseContent.Type;

export const DeleteSpendingLimitRequest = CreateSpendingLimitResponseContent;

export type DeleteSpendingLimitRequest = typeof DeleteSpendingLimitRequest.Type;

export const GetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deviceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type GetDeviceRequest = typeof GetDeviceRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const CancellationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CancellationStatus" }),
);

export type CancellationStatus = typeof CancellationStatus.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ProgramSetValidationFailure = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      programIndex: Schema_Number.check(Schema_isFinite()),
      inputsIndex: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      errors: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "ProgramSetValidationFailure" }),
);

export type ProgramSetValidationFailure =
  typeof ProgramSetValidationFailure.Type;

export const JobOutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    s3Path: Schema_String.check(isMaxCodePoints(1024), schemaPattern_7),
  }).annotate({ identifier: "JobOutputDataConfig" }),
);

export type JobOutputDataConfig = typeof JobOutputDataConfig.Type;

export const JobCheckpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    localPath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    s3Uri: Schema_String.check(isMaxCodePoints(1024), schemaPattern_7),
  }).annotate({ identifier: "JobCheckpointConfig" }),
);

export type JobCheckpointConfig = typeof JobCheckpointConfig.Type;

export const JobStoppingCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxRuntimeInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(432000).annotate({
            expected: "a value less than or equal to 432000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "JobStoppingCondition" }),
);

export type JobStoppingCondition = typeof JobStoppingCondition.Type;

export const HyperParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(2500), schemaPattern_8),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).annotate({
      identifier: "HyperParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HyperParameters = typeof HyperParameters.Type;

export const DeviceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    device: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "DeviceConfig" }),
);

export type DeviceConfig = typeof DeviceConfig.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startAt: Schema_Number.check(Schema_isFinite()),
    endAt: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "TimePeriod" }),
);

export type TimePeriod = typeof TimePeriod.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceType" }),
);

export type DeviceType = typeof DeviceType.Type;

export const DeviceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceStatus" }),
);

export type DeviceStatus = typeof DeviceStatus.Type;

export const HybridJobAdditionalAttributeName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "HybridJobAdditionalAttributeName" }),
  );

export type HybridJobAdditionalAttributeName =
  typeof HybridJobAdditionalAttributeName.Type;

export const JobPrimaryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobPrimaryStatus" }),
);

export type JobPrimaryStatus = typeof JobPrimaryStatus.Type;

export const QuantumTaskAdditionalAttributeName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "QuantumTaskAdditionalAttributeName",
    }),
  );

export type QuantumTaskAdditionalAttributeName =
  typeof QuantumTaskAdditionalAttributeName.Type;

export const QuantumTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuantumTaskStatus" }),
);

export type QuantumTaskStatus = typeof QuantumTaskStatus.Type;

export const ActionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionType: Schema_String,
    programCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    executableCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ActionMetadata" }),
);

export type ActionMetadata = typeof ActionMetadata.Type;

export const SearchDevicesFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "SearchDevicesFilter" }),
);

export type SearchDevicesFilter = typeof SearchDevicesFilter.Type;

export const ContainerImage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "ContainerImage" }),
);

export type ContainerImage = typeof ContainerImage.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceType" }),
);

export type InstanceType = typeof InstanceType.Type;

export const AssociationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationType" }),
);

export type AssociationType = typeof AssociationType.Type;

export const ExperimentalCapabilitiesEnablementType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ExperimentalCapabilitiesEnablementType",
    }),
  );

export type ExperimentalCapabilitiesEnablementType =
  typeof ExperimentalCapabilitiesEnablementType.Type;

export const DeviceStatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceStatusReasonCode" }),
);

export type DeviceStatusReasonCode = typeof DeviceStatusReasonCode.Type;

export const QueueName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueueName" }),
);

export type QueueName = typeof QueueName.Type;

export const QueuePriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueuePriority" }),
);

export type QueuePriority = typeof QueuePriority.Type;

export const JobEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobEventType" }),
);

export type JobEventType = typeof JobEventType.Type;

export const SearchJobsFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchJobsFilterOperator" }),
);

export type SearchJobsFilterOperator = typeof SearchJobsFilterOperator.Type;

export const SearchQuantumTasksFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SearchQuantumTasksFilterOperator" }),
  );

export type SearchQuantumTasksFilterOperator =
  typeof SearchQuantumTasksFilterOperator.Type;

export const SearchSpendingLimitsFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SearchSpendingLimitsFilterOperator",
    }),
  );

export type SearchSpendingLimitsFilterOperator =
  typeof SearchSpendingLimitsFilterOperator.Type;

export const CompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CompressionType" }),
);

export type CompressionType = typeof CompressionType.Type;

export const S3DataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: Schema_String.check(isMaxCodePoints(1024), schemaPattern_7),
  }).annotate({ identifier: "S3DataSource" }),
);

export type S3DataSource = typeof S3DataSource.Type;

export const CancelJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: Schema_String.check(schemaPattern),
    cancellationStatus: CancellationStatus,
  }),
);

export type CancelJobResponseContent = typeof CancelJobResponseContent.Type;

export const CancelQuantumTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      quantumTaskArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
      ),
      cancellationStatus: CancellationStatus,
    }),
  );

export type CancelQuantumTaskResponseContent =
  typeof CancelQuantumTaskResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    programSetValidationFailures: optionalKey(
      optionalRestJsonMember(Schema_Array(ProgramSetValidationFailure)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateSpendingLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    deviceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    spendingLimit: Schema_String.check(isMinLength(1), schemaPattern_4),
    timePeriod: optionalKey(optionalRestJsonMember(TimePeriod)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateSpendingLimitRequest = typeof CreateSpendingLimitRequest.Type;

export const UpdateSpendingLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spendingLimitArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    spendingLimit: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_4),
      ),
    ),
    timePeriod: optionalKey(optionalRestJsonMember(TimePeriod)),
  }),
);

export type UpdateSpendingLimitRequest = typeof UpdateSpendingLimitRequest.Type;

export const SpendingLimitSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spendingLimitArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    deviceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    timePeriod: TimePeriod,
    spendingLimit: Schema_String,
    queuedSpend: Schema_String,
    totalSpend: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "SpendingLimitSummary" }),
);

export type SpendingLimitSummary = typeof SpendingLimitSummary.Type;

export const DeviceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deviceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    deviceName: Schema_String,
    providerName: Schema_String,
    deviceType: DeviceType,
    deviceStatus: DeviceStatus,
  }).annotate({ identifier: "DeviceSummary" }),
);

export type DeviceSummary = typeof DeviceSummary.Type;

export const GetJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: Schema_String.check(schemaPattern),
    additionalAttributeNames: optionalKey(
      optionalRestJsonMember(Schema_Array(HybridJobAdditionalAttributeName)),
    ),
  }),
);

export type GetJobRequest = typeof GetJobRequest.Type;

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: JobPrimaryStatus,
    jobArn: Schema_String.check(schemaPattern),
    jobName: Schema_String,
    device: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = typeof JobSummary.Type;

export const GetQuantumTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quantumTaskArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
    ),
    additionalAttributeNames: optionalKey(
      optionalRestJsonMember(Schema_Array(QuantumTaskAdditionalAttributeName)),
    ),
  }),
);

export type GetQuantumTaskRequest = typeof GetQuantumTaskRequest.Type;

export const QuantumTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quantumTaskArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
    ),
    status: QuantumTaskStatus,
    deviceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    shots: Schema_Number.check(Schema_isFinite()),
    outputS3Bucket: Schema_String,
    outputS3Directory: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    endedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "QuantumTaskSummary" }),
);

export type QuantumTaskSummary = typeof QuantumTaskSummary.Type;

export const SearchDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    filters: Schema_Array(SearchDevicesFilter).check(
      isMinLength(0),
      isMaxLength(10),
    ),
  }),
);

export type SearchDevicesRequest = typeof SearchDevicesRequest.Type;

export const InstanceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceType: InstanceType,
    volumeSizeInGb: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    instanceCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "InstanceConfig" }),
);

export type InstanceConfig = typeof InstanceConfig.Type;

export const Association = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(schemaPattern_9),
    type: AssociationType,
  }).annotate({ identifier: "Association" }),
);

export type Association = typeof Association.Type;

export const ExperimentalCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        enabled: ExperimentalCapabilitiesEnablementType,
      }).annotate({ title: "enabled" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExperimentalCapabilities" }),
);

export type ExperimentalCapabilities = typeof ExperimentalCapabilities.Type;

export const DeviceStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: DeviceStatusReasonCode,
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    estimatedEndAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "DeviceStatusReason" }),
);

export type DeviceStatusReason = typeof DeviceStatusReason.Type;

export const HybridJobQueueInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queue: QueueName,
    position: Schema_String,
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HybridJobQueueInfo" }),
);

export type HybridJobQueueInfo = typeof HybridJobQueueInfo.Type;

export const DeviceQueueInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queue: QueueName,
    queueSize: Schema_String,
    queuePriority: optionalKey(optionalRestJsonMember(QueuePriority)),
  }).annotate({ identifier: "DeviceQueueInfo" }),
);

export type DeviceQueueInfo = typeof DeviceQueueInfo.Type;

export const QuantumTaskQueueInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queue: QueueName,
    position: Schema_String,
    queuePriority: optionalKey(optionalRestJsonMember(QueuePriority)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QuantumTaskQueueInfo" }),
);

export type QuantumTaskQueueInfo = typeof QuantumTaskQueueInfo.Type;

export const JobEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventType: optionalKey(optionalRestJsonMember(JobEventType)),
    timeOfEvent: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2500)),
      ),
    ),
  }).annotate({ identifier: "JobEventDetails" }),
);

export type JobEventDetails = typeof JobEventDetails.Type;

export const SearchJobsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMinLength(1), isMaxLength(10)),
    operator: SearchJobsFilterOperator,
  }).annotate({ identifier: "SearchJobsFilter" }),
);

export type SearchJobsFilter = typeof SearchJobsFilter.Type;

export const SearchQuantumTasksFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMinLength(1), isMaxLength(10)),
    operator: SearchQuantumTasksFilterOperator,
  }).annotate({ identifier: "SearchQuantumTasksFilter" }),
);

export type SearchQuantumTasksFilter = typeof SearchQuantumTasksFilter.Type;

export const SearchSpendingLimitsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMinLength(1), isMaxLength(10)),
    operator: SearchSpendingLimitsFilterOperator,
  }).annotate({ identifier: "SearchSpendingLimitsFilter" }),
);

export type SearchSpendingLimitsFilter = typeof SearchSpendingLimitsFilter.Type;

export const ScriptModeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entryPoint: Schema_String,
    s3Uri: Schema_String.check(isMaxCodePoints(1024), schemaPattern_7),
    compressionType: optionalKey(optionalRestJsonMember(CompressionType)),
  }).annotate({ identifier: "ScriptModeConfig" }),
);

export type ScriptModeConfig = typeof ScriptModeConfig.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3DataSource: S3DataSource,
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = typeof DataSource.Type;

export const SearchSpendingLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      spendingLimits: Schema_Array(SpendingLimitSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SearchSpendingLimitsResponseContent =
  typeof SearchSpendingLimitsResponseContent.Type;

export const SearchDevicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      devices: Schema_Array(DeviceSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SearchDevicesResponseContent =
  typeof SearchDevicesResponseContent.Type;

export const SearchJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobs: Schema_Array(JobSummary),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchJobsResponseContent = typeof SearchJobsResponseContent.Type;

export const SearchQuantumTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      quantumTasks: Schema_Array(QuantumTaskSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SearchQuantumTasksResponseContent =
  typeof SearchQuantumTasksResponseContent.Type;

export const CreateQuantumTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    deviceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    deviceParameters: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(48000)),
      ),
    ),
    shots: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    outputS3Bucket: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
    ),
    outputS3KeyPrefix: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
    action: Schema_String,
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    jobToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    associations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Association).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    experimentalCapabilities: optionalKey(
      optionalRestJsonMember(ExperimentalCapabilities),
    ),
  }),
);

export type CreateQuantumTaskRequest = typeof CreateQuantumTaskRequest.Type;

export const GetDeviceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deviceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    deviceName: Schema_String,
    providerName: Schema_String,
    deviceType: DeviceType,
    deviceStatus: DeviceStatus,
    deviceStatusReason: optionalKey(optionalRestJsonMember(DeviceStatusReason)),
    deviceCapabilities: Schema_String,
    deviceQueueInfo: optionalKey(
      optionalRestJsonMember(Schema_Array(DeviceQueueInfo)),
    ),
  }),
);

export type GetDeviceResponseContent = typeof GetDeviceResponseContent.Type;

export const GetQuantumTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      quantumTaskArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
      ),
      status: QuantumTaskStatus,
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      deviceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      deviceParameters: Schema_String,
      shots: Schema_Number.check(Schema_isFinite()),
      outputS3Bucket: Schema_String,
      outputS3Directory: Schema_String,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      endedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      jobArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      queueInfo: optionalKey(optionalRestJsonMember(QuantumTaskQueueInfo)),
      associations: optionalKey(
        optionalRestJsonMember(Schema_Array(Association)),
      ),
      numSuccessfulShots: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      actionMetadata: optionalKey(optionalRestJsonMember(ActionMetadata)),
      experimentalCapabilities: optionalKey(
        optionalRestJsonMember(ExperimentalCapabilities),
      ),
    }),
);

export type GetQuantumTaskResponseContent =
  typeof GetQuantumTaskResponseContent.Type;

export const SearchJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    filters: Schema_Array(SearchJobsFilter).check(
      isMinLength(0),
      isMaxLength(10),
    ),
  }),
);

export type SearchJobsRequest = typeof SearchJobsRequest.Type;

export const SearchQuantumTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    filters: Schema_Array(SearchQuantumTasksFilter).check(
      isMinLength(0),
      isMaxLength(10),
    ),
  }),
);

export type SearchQuantumTasksRequest = typeof SearchQuantumTasksRequest.Type;

export const SearchSpendingLimitsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SearchSpendingLimitsFilter).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
    }),
);

export type SearchSpendingLimitsRequest =
  typeof SearchSpendingLimitsRequest.Type;

export const AlgorithmSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scriptModeConfig: optionalKey(optionalRestJsonMember(ScriptModeConfig)),
    containerImage: optionalKey(optionalRestJsonMember(ContainerImage)),
  }).annotate({ identifier: "AlgorithmSpecification" }),
);

export type AlgorithmSpecification = typeof AlgorithmSpecification.Type;

export const InputFileConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    contentType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    dataSource: DataSource,
  }).annotate({ identifier: "InputFileConfig" }),
);

export type InputFileConfig = typeof InputFileConfig.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    algorithmSpecification: AlgorithmSpecification,
    inputDataConfig: optionalKey(
      optionalRestJsonMember(
        Schema_Array(InputFileConfig).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
    outputDataConfig: JobOutputDataConfig,
    checkpointConfig: optionalKey(optionalRestJsonMember(JobCheckpointConfig)),
    jobName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    roleArn: Schema_String.check(schemaPattern_3),
    stoppingCondition: optionalKey(
      optionalRestJsonMember(JobStoppingCondition),
    ),
    instanceConfig: InstanceConfig,
    hyperParameters: optionalKey(optionalRestJsonMember(HyperParameters)),
    deviceConfig: DeviceConfig,
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    associations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Association).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
  }),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const GetJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: JobPrimaryStatus,
    jobArn: Schema_String.check(schemaPattern),
    roleArn: Schema_String.check(schemaPattern_3),
    failureReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    jobName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    hyperParameters: optionalKey(optionalRestJsonMember(HyperParameters)),
    inputDataConfig: optionalKey(
      optionalRestJsonMember(Schema_Array(InputFileConfig)),
    ),
    outputDataConfig: JobOutputDataConfig,
    stoppingCondition: optionalKey(
      optionalRestJsonMember(JobStoppingCondition),
    ),
    checkpointConfig: optionalKey(optionalRestJsonMember(JobCheckpointConfig)),
    algorithmSpecification: AlgorithmSpecification,
    instanceConfig: InstanceConfig,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    billableDuration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    deviceConfig: optionalKey(optionalRestJsonMember(DeviceConfig)),
    events: optionalKey(
      optionalRestJsonMember(
        Schema_Array(JobEventDetails).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    queueInfo: optionalKey(optionalRestJsonMember(HybridJobQueueInfo)),
    associations: optionalKey(
      optionalRestJsonMember(Schema_Array(Association)),
    ),
  }),
);

export type GetJobResponseContent = typeof GetJobResponseContent.Type;
