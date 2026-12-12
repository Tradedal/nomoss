// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,80}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]|):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,20}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,10}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,50}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,100}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,200}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,2000}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:).+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9]{1,31}$", "u")),
);

export const CancelBatchJobExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(schemaPattern),
      executionId: Schema_String.check(schemaPattern),
      authSecretsManagerArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type CancelBatchJobExecutionRequest =
  typeof CancelBatchJobExecutionRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationArn: Schema_String.check(schemaPattern_4),
      applicationId: Schema_String.check(schemaPattern),
      applicationVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateDataSetExportTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_String.check(schemaPattern),
    }),
  );

export type CreateDataSetExportTaskResponseContent =
  typeof CreateDataSetExportTaskResponseContent.Type;

export const CreateDataSetImportTaskResponseContent =
  CreateDataSetExportTaskResponseContent;

export type CreateDataSetImportTaskResponseContent =
  typeof CreateDataSetImportTaskResponseContent.Type;

export const CreateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(schemaPattern),
    applicationId: Schema_String.check(schemaPattern),
    applicationVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
  }),
);

export type CreateDeploymentRequest = typeof CreateDeploymentRequest.Type;

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deploymentId: Schema_String.check(schemaPattern),
    }),
);

export type CreateDeploymentResponseContent =
  typeof CreateDeploymentResponseContent.Type;

export const CreateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(schemaPattern),
    }),
  );

export type CreateEnvironmentResponseContent =
  typeof CreateEnvironmentResponseContent.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteApplicationFromEnvironmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(schemaPattern),
      environmentId: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteApplicationFromEnvironmentRequest =
  typeof DeleteApplicationFromEnvironmentRequest.Type;

export const DeleteEnvironmentRequest = CreateEnvironmentResponseContent;

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequest.Type;

export const GetApplicationRequest = DeleteApplicationRequest;

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetApplicationVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(schemaPattern),
      applicationVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
);

export type GetApplicationVersionRequest =
  typeof GetApplicationVersionRequest.Type;

export const GetBatchJobExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(schemaPattern),
      executionId: Schema_String.check(schemaPattern),
    }),
);

export type GetBatchJobExecutionRequest =
  typeof GetBatchJobExecutionRequest.Type;

export const GetDataSetDetailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(schemaPattern),
    dataSetName: Schema_String.check(schemaPattern_10),
  }),
);

export type GetDataSetDetailsRequest = typeof GetDataSetDetailsRequest.Type;

export const ExecutionTimeoutException = AccessDeniedException;

export type ExecutionTimeoutException = typeof ExecutionTimeoutException.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const GetDataSetExportTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(schemaPattern),
      taskId: Schema_String.check(schemaPattern),
    }),
);

export type GetDataSetExportTaskRequest =
  typeof GetDataSetExportTaskRequest.Type;

export const GetDataSetImportTaskRequest = GetDataSetExportTaskRequest;

export type GetDataSetImportTaskRequest =
  typeof GetDataSetImportTaskRequest.Type;

export const GetDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deploymentId: Schema_String.check(schemaPattern),
    applicationId: Schema_String.check(schemaPattern),
  }),
);

export type GetDeploymentRequest = typeof GetDeploymentRequest.Type;

export const GetEnvironmentRequest = CreateEnvironmentResponseContent;

export type GetEnvironmentRequest = typeof GetEnvironmentRequest.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const GetSignedBluinsightsUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      signedBiUrl: Schema_String,
    }),
  );

export type GetSignedBluinsightsUrlResponseContent =
  typeof GetSignedBluinsightsUrlResponseContent.Type;

export const ListApplicationVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(2000).annotate({
              expected: "a value less than or equal to 2000",
            }),
          ),
        ),
      ),
      applicationId: Schema_String.check(schemaPattern),
    }),
);

export type ListApplicationVersionsRequest =
  typeof ListApplicationVersionsRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    names: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    environmentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ListBatchJobDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(2000).annotate({
              expected: "a value less than or equal to 2000",
            }),
          ),
        ),
      ),
      applicationId: Schema_String.check(schemaPattern),
      prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBatchJobDefinitionsRequest =
  typeof ListBatchJobDefinitionsRequest.Type;

export const ListBatchJobRestartPointsRequest = CancelBatchJobExecutionRequest;

export type ListBatchJobRestartPointsRequest =
  typeof ListBatchJobRestartPointsRequest.Type;

export const ListDataSetExportHistoryRequest = ListApplicationVersionsRequest;

export type ListDataSetExportHistoryRequest =
  typeof ListDataSetExportHistoryRequest.Type;

export const ListDataSetImportHistoryRequest = ListApplicationVersionsRequest;

export type ListDataSetImportHistoryRequest =
  typeof ListDataSetImportHistoryRequest.Type;

export const ListDataSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(schemaPattern),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    nameFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }),
);

export type ListDataSetsRequest = typeof ListDataSetsRequest.Type;

export const ListDeploymentsRequest = ListApplicationVersionsRequest;

export type ListDeploymentsRequest = typeof ListDeploymentsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_4),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartApplicationRequest = DeleteApplicationRequest;

export type StartApplicationRequest = typeof StartApplicationRequest.Type;

export const StartBatchJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      executionId: Schema_String.check(schemaPattern),
    }),
);

export type StartBatchJobResponseContent =
  typeof StartBatchJobResponseContent.Type;

export const StopApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(schemaPattern),
    forceStop: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type StopApplicationRequest = typeof StopApplicationRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_4),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type UpdateApplicationResponseContent =
  typeof UpdateApplicationResponseContent.Type;

export const UpdateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(schemaPattern),
    desiredCapacity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    instanceType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    engineVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    preferredMaintenanceWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    applyDuringMaintenanceWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    forceUpdate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequest.Type;

export const UpdateEnvironmentResponseContent =
  CreateEnvironmentResponseContent;

export type UpdateEnvironmentResponseContent =
  typeof UpdateEnvironmentResponseContent.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const EngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EngineType" }),
);

export type EngineType = typeof EngineType.Type;

export const Definition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3Location: Schema_String.check(schemaPattern_11),
      }).annotate({ title: "s3Location" }),
      Schema_Struct({
        content: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65000),
        ),
      }).annotate({ title: "content" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Definition" }),
);

export type Definition = typeof Definition.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const HighAvailabilityConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    desiredCapacity: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "HighAvailabilityConfig" }),
);

export type HighAvailabilityConfig = typeof HighAvailabilityConfig.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const ApplicationLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationLifecycle" }),
);

export type ApplicationLifecycle = typeof ApplicationLifecycle.Type;

export const LogGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logType: Schema_String.check(schemaPattern_6),
    logGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
  }).annotate({ identifier: "LogGroupSummary" }),
);

export type LogGroupSummary = typeof LogGroupSummary.Type;

export const ApplicationVersionLifecycle = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ApplicationVersionLifecycle" }),
);

export type ApplicationVersionLifecycle =
  typeof ApplicationVersionLifecycle.Type;

export const BatchJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchJobType" }),
);

export type BatchJobType = typeof BatchJobType.Type;

export const BatchJobExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchJobExecutionStatus" }),
);

export type BatchJobExecutionStatus = typeof BatchJobExecutionStatus.Type;

export const JobStepRestartMarker = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fromStep: Schema_String,
    fromProcStep: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    toStep: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    toProcStep: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stepCheckpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    skip: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "JobStepRestartMarker" }),
);

export type JobStepRestartMarker = typeof JobStepRestartMarker.Type;

export const DataSetTaskLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSetTaskLifecycle" }),
);

export type DataSetTaskLifecycle = typeof DataSetTaskLifecycle.Type;

export const DataSetExportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    total: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    succeeded: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    failed: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    pending: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    inProgress: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
  }).annotate({ identifier: "DataSetExportSummary" }),
);

export type DataSetExportSummary = typeof DataSetExportSummary.Type;

export const DataSetImportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    total: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    succeeded: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    failed: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    pending: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    inProgress: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
  }).annotate({ identifier: "DataSetImportSummary" }),
);

export type DataSetImportSummary = typeof DataSetImportSummary.Type;

export const DeploymentLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentLifecycle" }),
);

export type DeploymentLifecycle = typeof DeploymentLifecycle.Type;

export const EnvironmentLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentLifecycle" }),
);

export type EnvironmentLifecycle = typeof EnvironmentLifecycle.Type;

export const JobStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    stepName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    procStepNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    procStepName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stepCondCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stepRestartable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    stepCheckpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stepCheckpointStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    stepCheckpointTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JobStep" }),
);

export type JobStep = typeof JobStep.Type;

export const DataSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSetName: Schema_String.check(schemaPattern_10),
    dataSetOrg: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    format: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastReferencedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DataSetSummary" }),
);

export type DataSetSummary = typeof DataSetSummary.Type;

export const EngineVersionsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    engineType: Schema_String,
    engineVersion: Schema_String,
  }).annotate({ identifier: "EngineVersionsSummary" }),
);

export type EngineVersionsSummary = typeof EngineVersionsSummary.Type;

export const BatchJobParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(500).annotate({
      expected: "a value with at most 500 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "BatchJobParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BatchJobParametersMap = typeof BatchJobParametersMap.Type;

export const EfsStorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    "file-system-id": Schema_String.check(schemaPattern_10),
    "mount-point": Schema_String.check(schemaPattern_10),
  }).annotate({ identifier: "EfsStorageConfiguration" }),
);

export type EfsStorageConfiguration = typeof EfsStorageConfiguration.Type;

export const FsxStorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    "file-system-id": Schema_String.check(schemaPattern_10),
    "mount-point": Schema_String.check(schemaPattern_10),
  }).annotate({ identifier: "FsxStorageConfiguration" }),
);

export type FsxStorageConfiguration = typeof FsxStorageConfiguration.Type;

export const FileBatchJobIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileName: Schema_String,
    folderPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FileBatchJobIdentifier" }),
);

export type FileBatchJobIdentifier = typeof FileBatchJobIdentifier.Type;

export const ScriptBatchJobIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scriptName: Schema_String,
  }).annotate({ identifier: "ScriptBatchJobIdentifier" }),
);

export type ScriptBatchJobIdentifier = typeof ScriptBatchJobIdentifier.Type;

export const GdgDetailAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    rollDisposition: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }).annotate({ identifier: "GdgDetailAttributes" }),
);

export type GdgDetailAttributes = typeof GdgDetailAttributes.Type;

export const PoDetailAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_String,
    encoding: Schema_String,
  }).annotate({ identifier: "PoDetailAttributes" }),
);

export type PoDetailAttributes = typeof PoDetailAttributes.Type;

export const PsDetailAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_String,
    encoding: Schema_String,
  }).annotate({ identifier: "PsDetailAttributes" }),
);

export type PsDetailAttributes = typeof PsDetailAttributes.Type;

export const MaintenanceSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MaintenanceSchedule" }),
);

export type MaintenanceSchedule = typeof MaintenanceSchedule.Type;

export const ApplicationDeploymentLifecycle = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ApplicationDeploymentLifecycle" }),
);

export type ApplicationDeploymentLifecycle =
  typeof ApplicationDeploymentLifecycle.Type;

export const FileBatchJobDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileName: Schema_String,
    folderPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FileBatchJobDefinition" }),
);

export type FileBatchJobDefinition = typeof FileBatchJobDefinition.Type;

export const ScriptBatchJobDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scriptName: Schema_String,
  }).annotate({ identifier: "ScriptBatchJobDefinition" }),
);

export type ScriptBatchJobDefinition = typeof ScriptBatchJobDefinition.Type;

export const ExternalLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3Location: Schema_String.check(schemaPattern_11),
      }).annotate({ title: "s3Location" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExternalLocation" }),
);

export type ExternalLocation = typeof ExternalLocation.Type;

export const JobIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        fileName: Schema_String,
      }).annotate({ title: "fileName" }),
      Schema_Struct({
        scriptName: Schema_String,
      }).annotate({ title: "scriptName" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "JobIdentifier" }),
);

export type JobIdentifier = typeof JobIdentifier.Type;

export const PrimaryKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    offset: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    length: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
  }).annotate({ identifier: "PrimaryKey" }),
);

export type PrimaryKey = typeof PrimaryKey.Type;

export const AlternateKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    offset: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    length: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    allowDuplicates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "AlternateKey" }),
);

export type AlternateKey = typeof AlternateKey.Type;

export const RecordLength = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    min: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    max: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
  }).annotate({ identifier: "RecordLength" }),
);

export type RecordLength = typeof RecordLength.Type;

export const GdgAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    rollDisposition: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GdgAttributes" }),
);

export type GdgAttributes = typeof GdgAttributes.Type;

export const PoAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_String,
    encoding: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    memberFileExtensions: Schema_Array(
      Schema_String.check(schemaPattern_6),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  }).annotate({ identifier: "PoAttributes" }),
);

export type PoAttributes = typeof PoAttributes.Type;

export const PsAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_String,
    encoding: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PsAttributes" }),
);

export type PsAttributes = typeof PsAttributes.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListEngineVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    engineType: Schema_optionalKey(optionalRestJsonMember(EngineType)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
  }),
);

export type ListEngineVersionsRequest = typeof ListEngineVersionsRequest.Type;

export const ListEnvironmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    names: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    engineType: Schema_optionalKey(optionalRestJsonMember(EngineType)),
  }),
);

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequest.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(schemaPattern),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    currentApplicationVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    definition: Schema_optionalKey(optionalRestJsonMember(Definition)),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_2),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    engineType: EngineType,
    definition: Definition,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_4),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetApplicationVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_2),
      applicationVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      definitionContent: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(65000),
      ),
      status: ApplicationVersionLifecycle,
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetApplicationVersionResponseContent =
  typeof GetApplicationVersionResponseContent.Type;

export const ApplicationVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    status: ApplicationVersionLifecycle,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ApplicationVersionSummary" }),
);

export type ApplicationVersionSummary = typeof ApplicationVersionSummary.Type;

export const ListBatchJobExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(2000).annotate({
              expected: "a value less than or equal to 2000",
            }),
          ),
        ),
      ),
      applicationId: Schema_String.check(schemaPattern),
      executionIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      jobName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(BatchJobExecutionStatus),
      ),
      startedAfter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      startedBefore: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type ListBatchJobExecutionsRequest =
  typeof ListBatchJobExecutionsRequest.Type;

export const RestartBatchJobIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionId: Schema_String.check(schemaPattern),
    jobStepRestartMarker: JobStepRestartMarker,
  }).annotate({ identifier: "RestartBatchJobIdentifier" }),
);

export type RestartBatchJobIdentifier = typeof RestartBatchJobIdentifier.Type;

export const GetDataSetExportTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_String.check(schemaPattern),
      status: DataSetTaskLifecycle,
      summary: Schema_optionalKey(optionalRestJsonMember(DataSetExportSummary)),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      kmsKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDataSetExportTaskResponseContent =
  typeof GetDataSetExportTaskResponseContent.Type;

export const DataSetExportTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String.check(schemaPattern),
    status: DataSetTaskLifecycle,
    summary: DataSetExportSummary,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataSetExportTask" }),
);

export type DataSetExportTask = typeof DataSetExportTask.Type;

export const GetDataSetImportTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_String.check(schemaPattern),
      status: DataSetTaskLifecycle,
      summary: Schema_optionalKey(optionalRestJsonMember(DataSetImportSummary)),
    }),
  );

export type GetDataSetImportTaskResponseContent =
  typeof GetDataSetImportTaskResponseContent.Type;

export const DataSetImportTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String.check(schemaPattern),
    status: DataSetTaskLifecycle,
    summary: DataSetImportSummary,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataSetImportTask" }),
);

export type DataSetImportTask = typeof DataSetImportTask.Type;

export const GetDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deploymentId: Schema_String.check(schemaPattern),
      applicationId: Schema_String.check(schemaPattern),
      environmentId: Schema_String.check(schemaPattern),
      applicationVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      status: DeploymentLifecycle,
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetDeploymentResponseContent =
  typeof GetDeploymentResponseContent.Type;

export const DeployedVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    status: DeploymentLifecycle,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeployedVersionSummary" }),
);

export type DeployedVersionSummary = typeof DeployedVersionSummary.Type;

export const DeploymentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deploymentId: Schema_String.check(schemaPattern),
    applicationId: Schema_String.check(schemaPattern),
    environmentId: Schema_String.check(schemaPattern),
    applicationVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    status: DeploymentLifecycle,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeploymentSummary" }),
);

export type DeploymentSummary = typeof DeploymentSummary.Type;

export const EnvironmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_2),
    environmentArn: Schema_String.check(schemaPattern_4),
    environmentId: Schema_String.check(schemaPattern),
    instanceType: Schema_String.check(schemaPattern_6),
    status: EnvironmentLifecycle,
    engineType: EngineType,
    engineVersion: Schema_String.check(schemaPattern_7),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    networkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
  }).annotate({ identifier: "EnvironmentSummary" }),
);

export type EnvironmentSummary = typeof EnvironmentSummary.Type;

export const ListBatchJobRestartPointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      batchJobSteps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobStep)),
      ),
    }),
  );

export type ListBatchJobRestartPointsResponseContent =
  typeof ListBatchJobRestartPointsResponseContent.Type;

export const ListDataSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataSets: Schema_Array(DataSetSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
);

export type ListDataSetsResponseContent =
  typeof ListDataSetsResponseContent.Type;

export const ListEngineVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      engineVersions: Schema_Array(EngineVersionsSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type ListEngineVersionsResponseContent =
  typeof ListEngineVersionsResponseContent.Type;

export const StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        efs: EfsStorageConfiguration,
      }).annotate({ title: "efs" }),
      Schema_Struct({
        fsx: FsxStorageConfiguration,
      }).annotate({ title: "fsx" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "StorageConfiguration" }),
);

export type StorageConfiguration = typeof StorageConfiguration.Type;

export const PendingMaintenance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schedule: Schema_optionalKey(optionalRestJsonMember(MaintenanceSchedule)),
    engineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PendingMaintenance" }),
);

export type PendingMaintenance = typeof PendingMaintenance.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_2),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    applicationId: Schema_String.check(schemaPattern),
    applicationArn: Schema_String.check(schemaPattern_4),
    applicationVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    status: ApplicationLifecycle,
    engineType: EngineType,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    environmentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    lastStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    versionStatus: Schema_optionalKey(
      optionalRestJsonMember(ApplicationVersionLifecycle),
    ),
    deploymentStatus: Schema_optionalKey(
      optionalRestJsonMember(ApplicationDeploymentLifecycle),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const BatchJobDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        fileBatchJobDefinition: FileBatchJobDefinition,
      }).annotate({ title: "fileBatchJobDefinition" }),
      Schema_Struct({
        scriptBatchJobDefinition: ScriptBatchJobDefinition,
      }).annotate({ title: "scriptBatchJobDefinition" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BatchJobDefinition" }),
);

export type BatchJobDefinition = typeof BatchJobDefinition.Type;

export const DataSetExportItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetName: Schema_String.check(schemaPattern_10),
    externalLocation: ExternalLocation,
  }).annotate({ identifier: "DataSetExportItem" }),
);

export type DataSetExportItem = typeof DataSetExportItem.Type;

export const S3BatchJobIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String,
    keyPrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    identifier: JobIdentifier,
  }).annotate({ identifier: "S3BatchJobIdentifier" }),
);

export type S3BatchJobIdentifier = typeof S3BatchJobIdentifier.Type;

export const VsamDetailAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encoding: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    recordFormat: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    compressed: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    cacheAtStartup: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    primaryKey: Schema_optionalKey(optionalRestJsonMember(PrimaryKey)),
    alternateKeys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AlternateKey)),
    ),
  }).annotate({ identifier: "VsamDetailAttributes" }),
);

export type VsamDetailAttributes = typeof VsamDetailAttributes.Type;

export const VsamAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_String,
    encoding: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    compressed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    primaryKey: Schema_optionalKey(optionalRestJsonMember(PrimaryKey)),
    alternateKeys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AlternateKey)),
    ),
  }).annotate({ identifier: "VsamAttributes" }),
);

export type VsamAttributes = typeof VsamAttributes.Type;

export const ListApplicationVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationVersions: Schema_Array(ApplicationVersionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type ListApplicationVersionsResponseContent =
  typeof ListApplicationVersionsResponseContent.Type;

export const ListDataSetExportHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataSetExportTasks: Schema_Array(DataSetExportTask),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type ListDataSetExportHistoryResponseContent =
  typeof ListDataSetExportHistoryResponseContent.Type;

export const ListDataSetImportHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataSetImportTasks: Schema_Array(DataSetImportTask),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type ListDataSetImportHistoryResponseContent =
  typeof ListDataSetImportHistoryResponseContent.Type;

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_2),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      applicationId: Schema_String.check(schemaPattern),
      applicationArn: Schema_String.check(schemaPattern_4),
      status: ApplicationLifecycle,
      latestVersion: ApplicationVersionSummary,
      deployedVersion: Schema_optionalKey(
        optionalRestJsonMember(DeployedVersionSummary),
      ),
      engineType: EngineType,
      logGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LogGroupSummary)),
      ),
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      environmentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      targetGroupArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)).check(
            Schema_isMinLength(1),
          ),
        ),
      ),
      listenerArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)).check(
            Schema_isMinLength(1),
          ),
        ),
      ),
      listenerPorts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ).check(Schema_isMinLength(1)),
        ),
      ),
      loadBalancerDnsName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
);

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const ListDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deployments: Schema_Array(DeploymentSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
);

export type ListDeploymentsResponseContent =
  typeof ListDeploymentsResponseContent.Type;

export const ListEnvironmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environments: Schema_Array(EnvironmentSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
);

export type ListEnvironmentsResponseContent =
  typeof ListEnvironmentsResponseContent.Type;

export const CreateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_2),
    instanceType: Schema_String.check(schemaPattern_6),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    engineType: EngineType,
    engineVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_8)),
      ),
    ),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_8)),
      ),
    ),
    storageConfigurations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StorageConfiguration)),
    ),
    publiclyAccessible: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    highAvailabilityConfig: Schema_optionalKey(
      optionalRestJsonMember(HighAvailabilityConfig),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    preferredMaintenanceWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    networkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequest.Type;

export const GetEnvironmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_2),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      environmentArn: Schema_String.check(schemaPattern_4),
      environmentId: Schema_String.check(schemaPattern),
      instanceType: Schema_String.check(schemaPattern_6),
      status: EnvironmentLifecycle,
      engineType: EngineType,
      engineVersion: Schema_String.check(schemaPattern_7),
      vpcId: Schema_String.check(schemaPattern_8),
      subnetIds: Schema_Array(Schema_String.check(schemaPattern_8)),
      securityGroupIds: Schema_Array(Schema_String.check(schemaPattern_8)),
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      storageConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StorageConfiguration)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      highAvailabilityConfig: Schema_optionalKey(
        optionalRestJsonMember(HighAvailabilityConfig),
      ),
      publiclyAccessible: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      actualCapacity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      loadBalancerArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      preferredMaintenanceWindow: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      pendingMaintenance: Schema_optionalKey(
        optionalRestJsonMember(PendingMaintenance),
      ),
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      networkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
    }),
);

export type GetEnvironmentResponseContent =
  typeof GetEnvironmentResponseContent.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applications: Schema_Array(ApplicationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const ListBatchJobDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      batchJobDefinitions: Schema_Array(BatchJobDefinition),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type ListBatchJobDefinitionsResponseContent =
  typeof ListBatchJobDefinitionsResponseContent.Type;

export const DataSetExportConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3Location: Schema_String,
      }).annotate({ title: "s3Location" }),
      Schema_Struct({
        dataSets: Schema_Array(DataSetExportItem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1024),
        ),
      }).annotate({ title: "dataSets" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataSetExportConfig" }),
);

export type DataSetExportConfig = typeof DataSetExportConfig.Type;

export const BatchJobIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        fileBatchJobIdentifier: FileBatchJobIdentifier,
      }).annotate({ title: "fileBatchJobIdentifier" }),
      Schema_Struct({
        scriptBatchJobIdentifier: ScriptBatchJobIdentifier,
      }).annotate({ title: "scriptBatchJobIdentifier" }),
      Schema_Struct({
        s3BatchJobIdentifier: S3BatchJobIdentifier,
      }).annotate({ title: "s3BatchJobIdentifier" }),
      Schema_Struct({
        restartBatchJobIdentifier: RestartBatchJobIdentifier,
      }).annotate({ title: "restartBatchJobIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BatchJobIdentifier" }),
);

export type BatchJobIdentifier = typeof BatchJobIdentifier.Type;

export const DatasetDetailOrgAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        vsam: VsamDetailAttributes,
      }).annotate({ title: "vsam" }),
      Schema_Struct({
        gdg: GdgDetailAttributes,
      }).annotate({ title: "gdg" }),
      Schema_Struct({
        po: PoDetailAttributes,
      }).annotate({ title: "po" }),
      Schema_Struct({
        ps: PsDetailAttributes,
      }).annotate({ title: "ps" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DatasetDetailOrgAttributes" }),
);

export type DatasetDetailOrgAttributes = typeof DatasetDetailOrgAttributes.Type;

export const DatasetOrgAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        vsam: VsamAttributes,
      }).annotate({ title: "vsam" }),
      Schema_Struct({
        gdg: GdgAttributes,
      }).annotate({ title: "gdg" }),
      Schema_Struct({
        po: PoAttributes,
      }).annotate({ title: "po" }),
      Schema_Struct({
        ps: PsAttributes,
      }).annotate({ title: "ps" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DatasetOrgAttributes" }),
);

export type DatasetOrgAttributes = typeof DatasetOrgAttributes.Type;

export const CreateDataSetExportTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(schemaPattern),
      exportConfig: DataSetExportConfig,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type CreateDataSetExportTaskRequest =
  typeof CreateDataSetExportTaskRequest.Type;

export const GetBatchJobExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionId: Schema_String.check(schemaPattern),
      applicationId: Schema_String.check(schemaPattern),
      jobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      jobName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      jobUser: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      jobType: Schema_optionalKey(optionalRestJsonMember(BatchJobType)),
      status: BatchJobExecutionStatus,
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      returnCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      batchJobIdentifier: Schema_optionalKey(
        optionalRestJsonMember(BatchJobIdentifier),
      ),
      jobStepRestartMarker: Schema_optionalKey(
        optionalRestJsonMember(JobStepRestartMarker),
      ),
    }),
  );

export type GetBatchJobExecutionResponseContent =
  typeof GetBatchJobExecutionResponseContent.Type;

export const StartBatchJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(schemaPattern),
    batchJobIdentifier: BatchJobIdentifier,
    jobParams: Schema_optionalKey(
      optionalRestJsonMember(BatchJobParametersMap),
    ),
    authSecretsManagerArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type StartBatchJobRequest = typeof StartBatchJobRequest.Type;

export const BatchJobExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionId: Schema_String.check(schemaPattern),
    applicationId: Schema_String.check(schemaPattern),
    jobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    jobName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    jobType: Schema_optionalKey(optionalRestJsonMember(BatchJobType)),
    status: BatchJobExecutionStatus,
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    returnCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    batchJobIdentifier: Schema_optionalKey(
      optionalRestJsonMember(BatchJobIdentifier),
    ),
  }).annotate({ identifier: "BatchJobExecutionSummary" }),
);

export type BatchJobExecutionSummary = typeof BatchJobExecutionSummary.Type;

export const GetDataSetDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataSetName: Schema_String.check(schemaPattern_10),
      dataSetOrg: Schema_optionalKey(
        optionalRestJsonMember(DatasetDetailOrgAttributes),
      ),
      recordLength: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      location: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      blocksize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastReferencedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      fileSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetDataSetDetailsResponseContent =
  typeof GetDataSetDetailsResponseContent.Type;

export const DataSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    storageType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    datasetName: Schema_String,
    datasetOrg: DatasetOrgAttributes,
    relativePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    recordLength: RecordLength,
  }).annotate({ identifier: "DataSet" }),
);

export type DataSet = typeof DataSet.Type;

export const ListBatchJobExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      batchJobExecutions: Schema_Array(BatchJobExecutionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type ListBatchJobExecutionsResponseContent =
  typeof ListBatchJobExecutionsResponseContent.Type;

export const DataSetImportItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSet: DataSet,
    externalLocation: ExternalLocation,
  }).annotate({ identifier: "DataSetImportItem" }),
);

export type DataSetImportItem = typeof DataSetImportItem.Type;

export const DataSetImportConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3Location: Schema_String.check(schemaPattern_11),
      }).annotate({ title: "s3Location" }),
      Schema_Struct({
        dataSets: Schema_Array(DataSetImportItem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      }).annotate({ title: "dataSets" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataSetImportConfig" }),
);

export type DataSetImportConfig = typeof DataSetImportConfig.Type;

export const CreateDataSetImportTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(schemaPattern),
      importConfig: DataSetImportConfig,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
    }),
);

export type CreateDataSetImportTaskRequest =
  typeof CreateDataSetImportTaskRequest.Type;
