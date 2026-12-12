// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,40}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,256}$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_/.-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):nova-act:[a-z0-9-]+:[0-9]{12}:workflow-definition\\/[a-zA-Z0-9_-]{1,40}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):nova-act:[a-z0-9-]+:[0-9]{12}:workflow-definition\\/[a-zA-Z0-9_-]{1,40}\\/workflow-run\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.-]*[a-z0-9]$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9!\\-_.*'()]+(?:\\/[a-zA-Z0-9!\\-_.*'()]+)*$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(schemaPattern_4),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(schemaPattern_4),
    resourceId: Schema_String.check(schemaPattern_4),
    resourceType: Schema_String.check(schemaPattern_4),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String.check(schemaPattern_4),
      resourceId: Schema_String.check(schemaPattern_4),
      resourceType: Schema_String.check(schemaPattern_4),
      serviceCode: Schema_String.check(schemaPattern_4),
      quotaCode: Schema_String.check(schemaPattern_4),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(schemaPattern_4),
    serviceCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    quotaCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    workflowRunId: Schema_String.check(schemaPattern_2),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateSessionRequest = typeof CreateSessionRequest.Type;

export const CreateSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionId: Schema_String.check(schemaPattern_2),
    }),
);

export type CreateSessionResponseContent =
  typeof CreateSessionResponseContent.Type;

export const DeleteWorkflowDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowDefinitionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(40),
        schemaPattern,
      ),
    }),
);

export type DeleteWorkflowDefinitionRequest =
  typeof DeleteWorkflowDefinitionRequest.Type;

export const DeleteWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    workflowRunId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteWorkflowRunRequest = typeof DeleteWorkflowRunRequest.Type;

export const GetWorkflowDefinitionRequest = DeleteWorkflowDefinitionRequest;

export type GetWorkflowDefinitionRequest =
  typeof GetWorkflowDefinitionRequest.Type;

export const GetWorkflowRunRequest = DeleteWorkflowRunRequest;

export type GetWorkflowRunRequest = typeof GetWorkflowRunRequest.Type;

export const ListModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientCompatibilityVersion: Schema_Number.check(Schema_isFinite()),
  }),
);

export type ListModelsRequest = typeof ListModelsRequest.Type;

export const ActStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActStatus" }),
);

export type ActStatus = typeof ActStatus.Type;

export const InternalServerExceptionReason = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "InternalServerExceptionReason" }),
);

export type InternalServerExceptionReason =
  typeof InternalServerExceptionReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_4),
    message: Schema_String.check(schemaPattern_4),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const WorkflowExportConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3BucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_10,
    ),
    s3KeyPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "WorkflowExportConfig" }),
);

export type WorkflowExportConfig = typeof WorkflowExportConfig.Type;

export const WorkflowDefinitionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowDefinitionStatus" }),
);

export type WorkflowDefinitionStatus = typeof WorkflowDefinitionStatus.Type;

export const ClientInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    compatibilityVersion: Schema_Number.check(Schema_isFinite()),
    sdkVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "ClientInfo" }),
);

export type ClientInfo = typeof ClientInfo.Type;

export const WorkflowRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowRunStatus" }),
);

export type WorkflowRunStatus = typeof WorkflowRunStatus.Type;

export const Call = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    callId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    input: Schema_Json.annotate({ expected: "JSON value", format: "password" }),
    name: Schema_String,
  }).annotate({ identifier: "Call" }),
);

export type Call = typeof Call.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const ModelAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    aliasName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    latestModelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    resolvedModelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "ModelAlias" }),
);

export type ModelAlias = typeof ModelAlias.Type;

export const CompatibilityInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientCompatibilityVersion: Schema_Number.check(Schema_isFinite()),
    supportedModelIds: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "CompatibilityInformation" }),
);

export type CompatibilityInformation = typeof CompatibilityInformation.Type;

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_2),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = typeof SessionSummary.Type;

export const ActError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10000),
    ),
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "ActError" }),
);

export type ActError = typeof ActError.Type;

export const ToolInputSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        json: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "json" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolInputSchema", format: "password" }),
);

export type ToolInputSchema = typeof ToolInputSchema.Type;

export const CallResultContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CallResultContent", format: "password" }),
);

export type CallResultContent = typeof CallResultContent.Type;

export const TraceLocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TraceLocationType" }),
);

export type TraceLocationType = typeof TraceLocationType.Type;

export const ModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelStatus" }),
);

export type ModelStatus = typeof ModelStatus.Type;

export const CreateActResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actId: Schema_String.check(schemaPattern_2),
    status: ActStatus,
  }),
);

export type CreateActResponseContent = typeof CreateActResponseContent.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(schemaPattern_4),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(InternalServerExceptionReason),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(schemaPattern_4),
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateWorkflowDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(40),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4000),
          ),
        ),
      ),
      exportConfig: Schema_optionalKey(
        optionalRestJsonMember(WorkflowExportConfig),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type CreateWorkflowDefinitionRequest =
  typeof CreateWorkflowDefinitionRequest.Type;

export const CreateWorkflowDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: WorkflowDefinitionStatus,
    }),
  );

export type CreateWorkflowDefinitionResponseContent =
  typeof CreateWorkflowDefinitionResponseContent.Type;

export const DeleteWorkflowDefinitionResponseContent =
  CreateWorkflowDefinitionResponseContent;

export type DeleteWorkflowDefinitionResponseContent =
  typeof DeleteWorkflowDefinitionResponseContent.Type;

export const GetWorkflowDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(40),
        schemaPattern,
      ),
      arn: Schema_String.check(schemaPattern_6),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4000),
          ),
        ),
      ),
      exportConfig: Schema_optionalKey(
        optionalRestJsonMember(WorkflowExportConfig),
      ),
      status: WorkflowDefinitionStatus,
    }),
  );

export type GetWorkflowDefinitionResponseContent =
  typeof GetWorkflowDefinitionResponseContent.Type;

export const WorkflowDefinitionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionArn: Schema_String.check(schemaPattern_6),
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    status: WorkflowDefinitionStatus,
  }).annotate({ identifier: "WorkflowDefinitionSummary" }),
);

export type WorkflowDefinitionSummary = typeof WorkflowDefinitionSummary.Type;

export const CreateWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    modelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    logGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_5,
        ),
      ),
    ),
    clientInfo: ClientInfo,
  }),
);

export type CreateWorkflowRunRequest = typeof CreateWorkflowRunRequest.Type;

export const CreateWorkflowRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowRunId: Schema_String.check(schemaPattern_2),
      status: WorkflowRunStatus,
    }),
  );

export type CreateWorkflowRunResponseContent =
  typeof CreateWorkflowRunResponseContent.Type;

export const DeleteWorkflowRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: WorkflowRunStatus,
    }),
  );

export type DeleteWorkflowRunResponseContent =
  typeof DeleteWorkflowRunResponseContent.Type;

export const GetWorkflowRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowRunArn: Schema_String.check(schemaPattern_7),
      workflowRunId: Schema_String.check(schemaPattern_2),
      status: WorkflowRunStatus,
      startedAt: Schema_String.annotate({ format: "date-time" }),
      endedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      modelId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      logGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type GetWorkflowRunResponseContent =
  typeof GetWorkflowRunResponseContent.Type;

export const UpdateWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    workflowRunId: Schema_String.check(schemaPattern_2),
    status: WorkflowRunStatus,
  }),
);

export type UpdateWorkflowRunRequest = typeof UpdateWorkflowRunRequest.Type;

export const InvokeActStepResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      calls: Schema_Array(Call),
      stepId: Schema_String.check(schemaPattern_2),
    }),
);

export type InvokeActStepResponseContent =
  typeof InvokeActStepResponseContent.Type;

export const ListActsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    workflowRunId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }),
);

export type ListActsRequest = typeof ListActsRequest.Type;

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    workflowRunId: Schema_String.check(schemaPattern_2),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }),
);

export type ListSessionsRequest = typeof ListSessionsRequest.Type;

export const ListWorkflowDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
    }),
);

export type ListWorkflowDefinitionsRequest =
  typeof ListWorkflowDefinitionsRequest.Type;

export const ListWorkflowRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }),
);

export type ListWorkflowRunsRequest = typeof ListWorkflowRunsRequest.Type;

export const ListSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionSummaries: Schema_Array(SessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListSessionsResponseContent =
  typeof ListSessionsResponseContent.Type;

export const UpdateActRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    workflowRunId: Schema_String.check(schemaPattern_2),
    sessionId: Schema_String.check(schemaPattern_2),
    actId: Schema_String.check(schemaPattern_2),
    status: ActStatus,
    error: Schema_optionalKey(optionalRestJsonMember(ActError)),
  }),
);

export type UpdateActRequest = typeof UpdateActRequest.Type;

export const ToolSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_9,
    ),
    description: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10000),
    ),
    inputSchema: ToolInputSchema,
  }).annotate({ identifier: "ToolSpec" }),
);

export type ToolSpec = typeof ToolSpec.Type;

export const CallResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    callId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    content: Schema_Array(CallResultContent).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "CallResult" }),
);

export type CallResult = typeof CallResult.Type;

export const TraceLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locationType: TraceLocationType,
    location: Schema_String.check(schemaPattern_4),
  }).annotate({ identifier: "TraceLocation" }),
);

export type TraceLocation = typeof TraceLocation.Type;

export const ModelLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: ModelStatus,
  }).annotate({ identifier: "ModelLifecycle" }),
);

export type ModelLifecycle = typeof ModelLifecycle.Type;

export const ListWorkflowDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowDefinitionSummaries: Schema_Array(WorkflowDefinitionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListWorkflowDefinitionsResponseContent =
  typeof ListWorkflowDefinitionsResponseContent.Type;

export const CreateActRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    workflowRunId: Schema_String.check(schemaPattern_2),
    sessionId: Schema_String.check(schemaPattern_2),
    task: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10000),
    ),
    toolSpecs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ToolSpec).check(Schema_isMaxLength(100)),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateActRequest = typeof CreateActRequest.Type;

export const InvokeActStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowDefinitionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern,
    ),
    workflowRunId: Schema_String.check(schemaPattern_2),
    sessionId: Schema_String.check(schemaPattern_2),
    actId: Schema_String.check(schemaPattern_2),
    callResults: Schema_Array(CallResult).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    previousStepId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }),
);

export type InvokeActStepRequest = typeof InvokeActStepRequest.Type;

export const ActSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowRunId: Schema_String.check(schemaPattern_2),
    sessionId: Schema_String.check(schemaPattern_2),
    actId: Schema_String.check(schemaPattern_2),
    status: ActStatus,
    startedAt: Schema_String.annotate({ format: "date-time" }),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    traceLocation: Schema_optionalKey(optionalRestJsonMember(TraceLocation)),
  }).annotate({ identifier: "ActSummary" }),
);

export type ActSummary = typeof ActSummary.Type;

export const WorkflowRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowRunArn: Schema_String.check(schemaPattern_7),
    workflowRunId: Schema_String.check(schemaPattern_2),
    status: WorkflowRunStatus,
    startedAt: Schema_String.annotate({ format: "date-time" }),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    traceLocation: Schema_optionalKey(optionalRestJsonMember(TraceLocation)),
  }).annotate({ identifier: "WorkflowRunSummary" }),
);

export type WorkflowRunSummary = typeof WorkflowRunSummary.Type;

export const ModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    modelLifecycle: ModelLifecycle,
    minimumCompatibilityVersion: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ModelSummary" }),
);

export type ModelSummary = typeof ModelSummary.Type;

export const ListActsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actSummaries: Schema_Array(ActSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListActsResponseContent = typeof ListActsResponseContent.Type;

export const ListWorkflowRunsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowRunSummaries: Schema_Array(WorkflowRunSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListWorkflowRunsResponseContent =
  typeof ListWorkflowRunsResponseContent.Type;

export const ListModelsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelSummaries: Schema_Array(ModelSummary),
    modelAliases: Schema_Array(ModelAlias),
    compatibilityInformation: CompatibilityInformation,
  }),
);

export type ListModelsResponseContent = typeof ListModelsResponseContent.Type;
