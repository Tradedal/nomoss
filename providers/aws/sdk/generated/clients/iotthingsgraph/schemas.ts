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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\\/[0-9]+\\/)*[A-Za-z0-9_]+(\\/[A-Za-z0-9_]+)*):([A-Za-z]*):([A-Za-z0-9_]+(\\/[A-Za-z0-9_]+)*)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

export const DeleteNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequest.Type;

export const GetNamespaceDeletionStatusRequest = DeleteNamespaceRequest;

export type GetNamespaceDeletionStatusRequest =
  typeof GetNamespaceDeletionStatusRequest.Type;

export const ListFlowExecutionMessagesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flowExecutionId: Schema_String,
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    }),
  );

export type ListFlowExecutionMessagesRequest =
  typeof ListFlowExecutionMessagesRequest.Type;

export const ThingName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ThingName" }),
  ),
);

export type ThingName = typeof ThingName.Type;

export const Urn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(160),
    schemaPattern_2.annotate({ identifier: "Urn" }),
  ),
);

export type Urn = typeof Urn.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const DeploymentTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GREENGRASS"),
    Schema_Literal("CLOUD"),
  ]).annotate({ identifier: "DeploymentTarget" }),
);

export type DeploymentTarget = typeof DeploymentTarget.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const NamespaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "NamespaceName" }),
  ),
);

export type NamespaceName = typeof NamespaceName.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEVICE"),
    Schema_Literal("SERVICE"),
    Schema_Literal("DEVICE_MODEL"),
    Schema_Literal("CAPABILITY"),
    Schema_Literal("STATE"),
    Schema_Literal("ACTION"),
    Schema_Literal("EVENT"),
    Schema_Literal("PROPERTY"),
    Schema_Literal("MAPPING"),
    Schema_Literal("ENUM"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const NamespaceDeletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "NamespaceDeletionStatus" }),
);

export type NamespaceDeletionStatus = typeof NamespaceDeletionStatus.Type;

export const NamespaceDeletionStatusErrorCodes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("VALIDATION_FAILED").annotate({
      identifier: "NamespaceDeletionStatusErrorCodes",
    }),
  );

export type NamespaceDeletionStatusErrorCodes =
  typeof NamespaceDeletionStatusErrorCodes.Type;

export const UploadId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(40).annotate({ identifier: "UploadId" }),
  ),
);

export type UploadId = typeof UploadId.Type;

export const UploadStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "UploadStatus" }),
);

export type UploadStatus = typeof UploadStatus.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DefinitionLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("GRAPHQL").annotate({ identifier: "DefinitionLanguage" }),
);

export type DefinitionLanguage = typeof DefinitionLanguage.Type;

export const DefinitionText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1048576).annotate({ identifier: "DefinitionText" }),
  ),
);

export type DefinitionText = typeof DefinitionText.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SystemInstanceDeploymentStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("NOT_DEPLOYED"),
      Schema_Literal("BOOTSTRAP"),
      Schema_Literal("DEPLOY_IN_PROGRESS"),
      Schema_Literal("DEPLOYED_IN_TARGET"),
      Schema_Literal("UNDEPLOY_IN_PROGRESS"),
      Schema_Literal("FAILED"),
      Schema_Literal("PENDING_DELETE"),
      Schema_Literal("DELETED_IN_TARGET"),
    ]).annotate({ identifier: "SystemInstanceDeploymentStatus" }),
);

export type SystemInstanceDeploymentStatus =
  typeof SystemInstanceDeploymentStatus.Type;

export const FlowExecutionEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EXECUTION_STARTED"),
    Schema_Literal("EXECUTION_FAILED"),
    Schema_Literal("EXECUTION_ABORTED"),
    Schema_Literal("EXECUTION_SUCCEEDED"),
    Schema_Literal("STEP_STARTED"),
    Schema_Literal("STEP_FAILED"),
    Schema_Literal("STEP_SUCCEEDED"),
    Schema_Literal("ACTIVITY_SCHEDULED"),
    Schema_Literal("ACTIVITY_STARTED"),
    Schema_Literal("ACTIVITY_FAILED"),
    Schema_Literal("ACTIVITY_SUCCEEDED"),
    Schema_Literal("START_FLOW_EXECUTION_TASK"),
    Schema_Literal("SCHEDULE_NEXT_READY_STEPS_TASK"),
    Schema_Literal("THING_ACTION_TASK"),
    Schema_Literal("THING_ACTION_TASK_FAILED"),
    Schema_Literal("THING_ACTION_TASK_SUCCEEDED"),
    Schema_Literal("ACKNOWLEDGE_TASK_MESSAGE"),
  ]).annotate({ identifier: "FlowExecutionEventType" }),
);

export type FlowExecutionEventType = typeof FlowExecutionEventType.Type;

export const EntityFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NAME"),
    Schema_Literal("NAMESPACE"),
    Schema_Literal("SEMANTIC_TYPE_PATH"),
    Schema_Literal("REFERENCED_ENTITY_ID"),
  ]).annotate({ identifier: "EntityFilterName" }),
);

export type EntityFilterName = typeof EntityFilterName.Type;

export const FlowExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RUNNING"),
    Schema_Literal("ABORTED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "FlowExecutionStatus" }),
);

export type FlowExecutionStatus = typeof FlowExecutionStatus.Type;

export const FlowTemplateFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("DEVICE_MODEL_ID").annotate({
    identifier: "FlowTemplateFilterName",
  }),
);

export type FlowTemplateFilterName = typeof FlowTemplateFilterName.Type;

export const FlowTemplateFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "FlowTemplateFilterValue" }),
  ),
);

export type FlowTemplateFilterValue = typeof FlowTemplateFilterValue.Type;

export const SystemInstanceFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SYSTEM_TEMPLATE_ID"),
    Schema_Literal("STATUS"),
    Schema_Literal("GREENGRASS_GROUP_NAME"),
  ]).annotate({ identifier: "SystemInstanceFilterName" }),
);

export type SystemInstanceFilterName = typeof SystemInstanceFilterName.Type;

export const SystemTemplateFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("FLOW_TEMPLATE_ID").annotate({
    identifier: "SystemTemplateFilterName",
  }),
);

export type SystemTemplateFilterName = typeof SystemTemplateFilterName.Type;

export const SystemTemplateFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "SystemTemplateFilterValue" }),
  ),
);

export type SystemTemplateFilterValue = typeof SystemTemplateFilterValue.Type;

export const Thing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingArn: Schema_optionalKey(Schema_String),
    thingName: Schema_optionalKey(ThingName),
  }).annotate({ identifier: "Thing" }),
);

export type Thing = typeof Thing.Type;

export const AssociateEntityToThingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingName: ThingName,
      entityId: Urn,
      namespaceVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
);

export type AssociateEntityToThingRequest =
  typeof AssociateEntityToThingRequest.Type;

export const DeleteFlowTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Urn,
  }),
);

export type DeleteFlowTemplateRequest = typeof DeleteFlowTemplateRequest.Type;

export const DeleteSystemInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(Urn),
    }),
);

export type DeleteSystemInstanceRequest =
  typeof DeleteSystemInstanceRequest.Type;

export const DeleteSystemTemplateRequest = DeleteFlowTemplateRequest;

export type DeleteSystemTemplateRequest =
  typeof DeleteSystemTemplateRequest.Type;

export const DeploySystemInstanceRequest = DeleteSystemInstanceRequest;

export type DeploySystemInstanceRequest =
  typeof DeploySystemInstanceRequest.Type;

export const DeprecateFlowTemplateRequest = DeleteFlowTemplateRequest;

export type DeprecateFlowTemplateRequest =
  typeof DeprecateFlowTemplateRequest.Type;

export const DeprecateSystemTemplateRequest = DeleteFlowTemplateRequest;

export type DeprecateSystemTemplateRequest =
  typeof DeprecateSystemTemplateRequest.Type;

export const GetEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ids: Schema_Array(Urn).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
    namespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type GetEntitiesRequest = typeof GetEntitiesRequest.Type;

export const GetFlowTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Urn,
    revisionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type GetFlowTemplateRequest = typeof GetFlowTemplateRequest.Type;

export const GetFlowTemplateRevisionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Urn,
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    }),
);

export type GetFlowTemplateRevisionsRequest =
  typeof GetFlowTemplateRevisionsRequest.Type;

export const GetSystemInstanceRequest = DeleteFlowTemplateRequest;

export type GetSystemInstanceRequest = typeof GetSystemInstanceRequest.Type;

export const GetSystemTemplateRequest = GetFlowTemplateRequest;

export type GetSystemTemplateRequest = typeof GetSystemTemplateRequest.Type;

export const GetSystemTemplateRevisionsRequest =
  GetFlowTemplateRevisionsRequest;

export type GetSystemTemplateRevisionsRequest =
  typeof GetSystemTemplateRevisionsRequest.Type;

export const SearchFlowExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      systemInstanceId: Urn,
      flowExecutionId: Schema_optionalKey(Schema_String),
      startTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    }),
);

export type SearchFlowExecutionsRequest =
  typeof SearchFlowExecutionsRequest.Type;

export const SearchThingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityId: Urn,
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(250).annotate({
          expected: "a value less than or equal to 250",
        }),
      ),
    ),
    namespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type SearchThingsRequest = typeof SearchThingsRequest.Type;

export const UndeploySystemInstanceRequest = DeleteSystemInstanceRequest;

export type UndeploySystemInstanceRequest =
  typeof UndeploySystemInstanceRequest.Type;

export const FlowTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(Urn),
    arn: Schema_optionalKey(Schema_String),
    revisionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FlowTemplateSummary" }),
);

export type FlowTemplateSummary = typeof FlowTemplateSummary.Type;

export const SystemTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(Urn),
    arn: Schema_optionalKey(Schema_String),
    revisionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SystemTemplateSummary" }),
);

export type SystemTemplateSummary = typeof SystemTemplateSummary.Type;

export const DependencyRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(Urn),
    revisionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "DependencyRevision" }),
);

export type DependencyRevision = typeof DependencyRevision.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(ErrorMessage),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = InvalidRequestException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = InvalidRequestException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalFailureException = InvalidRequestException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const ResourceAlreadyExistsException = InvalidRequestException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const LimitExceededException = InvalidRequestException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceInUseException = InvalidRequestException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const MetricsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudMetricEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    metricRuleRoleArn: Schema_optionalKey(RoleArn),
  }).annotate({ identifier: "MetricsConfiguration" }),
);

export type MetricsConfiguration = typeof MetricsConfiguration.Type;

export const DeleteNamespaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceArn: Schema_optionalKey(Schema_String),
    namespaceName: Schema_optionalKey(NamespaceName),
  }),
);

export type DeleteNamespaceResponse = typeof DeleteNamespaceResponse.Type;

export const DescribeNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceName: Schema_optionalKey(NamespaceName),
  }),
);

export type DescribeNamespaceRequest = typeof DescribeNamespaceRequest.Type;

export const DescribeNamespaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespaceArn: Schema_optionalKey(Schema_String),
    namespaceName: Schema_optionalKey(NamespaceName),
    trackingNamespaceName: Schema_optionalKey(NamespaceName),
    trackingNamespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    namespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type DescribeNamespaceResponse = typeof DescribeNamespaceResponse.Type;

export const DissociateEntityFromThingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingName: ThingName,
      entityType: EntityType,
    }),
  );

export type DissociateEntityFromThingRequest =
  typeof DissociateEntityFromThingRequest.Type;

export const GetNamespaceDeletionStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespaceArn: Schema_optionalKey(Schema_String),
      namespaceName: Schema_optionalKey(NamespaceName),
      status: Schema_optionalKey(NamespaceDeletionStatus),
      errorCode: Schema_optionalKey(NamespaceDeletionStatusErrorCodes),
      errorMessage: Schema_optionalKey(Schema_String),
    }),
  );

export type GetNamespaceDeletionStatusResponse =
  typeof GetNamespaceDeletionStatusResponse.Type;

export const GetUploadStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uploadId: UploadId,
  }),
);

export type GetUploadStatusRequest = typeof GetUploadStatusRequest.Type;

export const UploadEntityDefinitionsResponse = GetUploadStatusRequest;

export type UploadEntityDefinitionsResponse =
  typeof UploadEntityDefinitionsResponse.Type;

export const GetUploadStatusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uploadId: UploadId,
    uploadStatus: UploadStatus,
    namespaceArn: Schema_optionalKey(Schema_String),
    namespaceName: Schema_optionalKey(NamespaceName),
    namespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    failureReason: Schema_optionalKey(Schema_Array(Schema_String)),
    createdDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetUploadStatusResponse = typeof GetUploadStatusResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(250).annotate({
          expected: "a value less than or equal to 250",
        }),
      ),
    ),
    resourceArn: ResourceArn,
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const DefinitionDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    language: DefinitionLanguage,
    text: DefinitionText,
  }).annotate({ identifier: "DefinitionDocument" }),
);

export type DefinitionDocument = typeof DefinitionDocument.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const SystemInstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(Urn),
    arn: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(SystemInstanceDeploymentStatus),
    target: Schema_optionalKey(DeploymentTarget),
    greengrassGroupName: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    greengrassGroupId: Schema_optionalKey(Schema_String),
    greengrassGroupVersionId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SystemInstanceSummary" }),
);

export type SystemInstanceSummary = typeof SystemInstanceSummary.Type;

export const FlowExecutionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messageId: Schema_optionalKey(Schema_String),
    eventType: Schema_optionalKey(FlowExecutionEventType),
    timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    payload: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FlowExecutionMessage" }),
);

export type FlowExecutionMessage = typeof FlowExecutionMessage.Type;

export const EntityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(EntityFilterName),
    value: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EntityFilter" }),
);

export type EntityFilter = typeof EntityFilter.Type;

export const FlowExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowExecutionId: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(FlowExecutionStatus),
    systemInstanceId: Schema_optionalKey(Urn),
    flowTemplateId: Schema_optionalKey(Urn),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FlowExecutionSummary" }),
);

export type FlowExecutionSummary = typeof FlowExecutionSummary.Type;

export const FlowTemplateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: FlowTemplateFilterName,
    value: Schema_Array(FlowTemplateFilterValue),
  }).annotate({ identifier: "FlowTemplateFilter" }),
);

export type FlowTemplateFilter = typeof FlowTemplateFilter.Type;

export const SystemInstanceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(SystemInstanceFilterName),
    value: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "SystemInstanceFilter" }),
);

export type SystemInstanceFilter = typeof SystemInstanceFilter.Type;

export const SystemTemplateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: SystemTemplateFilterName,
    value: Schema_Array(SystemTemplateFilterValue),
  }).annotate({ identifier: "SystemTemplateFilter" }),
);

export type SystemTemplateFilter = typeof SystemTemplateFilter.Type;

export const SearchThingsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    things: Schema_optionalKey(Schema_Array(Thing)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type SearchThingsResponse = typeof SearchThingsResponse.Type;

export const CreateFlowTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summary: Schema_optionalKey(FlowTemplateSummary),
  }),
);

export type CreateFlowTemplateResponse = typeof CreateFlowTemplateResponse.Type;

export const GetFlowTemplateRevisionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      summaries: Schema_optionalKey(Schema_Array(FlowTemplateSummary)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetFlowTemplateRevisionsResponse =
  typeof GetFlowTemplateRevisionsResponse.Type;

export const SearchFlowTemplatesResponse = GetFlowTemplateRevisionsResponse;

export type SearchFlowTemplatesResponse =
  typeof SearchFlowTemplatesResponse.Type;

export const UpdateFlowTemplateResponse = CreateFlowTemplateResponse;

export type UpdateFlowTemplateResponse = typeof UpdateFlowTemplateResponse.Type;

export const CreateSystemTemplateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      summary: Schema_optionalKey(SystemTemplateSummary),
    }),
);

export type CreateSystemTemplateResponse =
  typeof CreateSystemTemplateResponse.Type;

export const GetSystemTemplateRevisionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      summaries: Schema_optionalKey(Schema_Array(SystemTemplateSummary)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetSystemTemplateRevisionsResponse =
  typeof GetSystemTemplateRevisionsResponse.Type;

export const SearchSystemTemplatesResponse = GetSystemTemplateRevisionsResponse;

export type SearchSystemTemplatesResponse =
  typeof SearchSystemTemplatesResponse.Type;

export const UpdateSystemTemplateResponse = CreateSystemTemplateResponse;

export type UpdateSystemTemplateResponse =
  typeof UpdateSystemTemplateResponse.Type;

export const CreateFlowTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    definition: DefinitionDocument,
    compatibleNamespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type CreateFlowTemplateRequest = typeof CreateFlowTemplateRequest.Type;

export const CreateSystemTemplateRequest = CreateFlowTemplateRequest;

export type CreateSystemTemplateRequest =
  typeof CreateSystemTemplateRequest.Type;

export const UpdateFlowTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Urn,
    definition: DefinitionDocument,
    compatibleNamespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type UpdateFlowTemplateRequest = typeof UpdateFlowTemplateRequest.Type;

export const UpdateSystemTemplateRequest = UpdateFlowTemplateRequest;

export type UpdateSystemTemplateRequest =
  typeof UpdateSystemTemplateRequest.Type;

export const UploadEntityDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      document: Schema_optionalKey(DefinitionDocument),
      syncWithPublicNamespace: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      deprecateExistingEntities: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type UploadEntityDefinitionsRequest =
  typeof UploadEntityDefinitionsRequest.Type;

export const EntityDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(Urn),
    arn: Schema_optionalKey(Schema_String),
    type: Schema_optionalKey(EntityType),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    definition: Schema_optionalKey(DefinitionDocument),
  }).annotate({ identifier: "EntityDescription" }),
);

export type EntityDescription = typeof EntityDescription.Type;

export const FlowTemplateDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summary: Schema_optionalKey(FlowTemplateSummary),
    definition: Schema_optionalKey(DefinitionDocument),
    validatedNamespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "FlowTemplateDescription" }),
);

export type FlowTemplateDescription = typeof FlowTemplateDescription.Type;

export const SystemTemplateDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summary: Schema_optionalKey(SystemTemplateSummary),
    definition: Schema_optionalKey(DefinitionDocument),
    validatedNamespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "SystemTemplateDescription" }),
);

export type SystemTemplateDescription = typeof SystemTemplateDescription.Type;

export const CreateSystemInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      definition: DefinitionDocument,
      target: DeploymentTarget,
      greengrassGroupName: Schema_optionalKey(Schema_String),
      s3BucketName: Schema_optionalKey(Schema_String),
      metricsConfiguration: Schema_optionalKey(MetricsConfiguration),
      flowActionsRoleArn: Schema_optionalKey(RoleArn),
    }),
);

export type CreateSystemInstanceRequest =
  typeof CreateSystemInstanceRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateSystemInstanceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      summary: Schema_optionalKey(SystemInstanceSummary),
    }),
);

export type CreateSystemInstanceResponse =
  typeof CreateSystemInstanceResponse.Type;

export const DeploySystemInstanceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      summary: SystemInstanceSummary,
      greengrassDeploymentId: Schema_optionalKey(Schema_String),
    }),
);

export type DeploySystemInstanceResponse =
  typeof DeploySystemInstanceResponse.Type;

export const SearchSystemInstancesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      summaries: Schema_optionalKey(Schema_Array(SystemInstanceSummary)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type SearchSystemInstancesResponse =
  typeof SearchSystemInstancesResponse.Type;

export const UndeploySystemInstanceResponse = CreateSystemInstanceResponse;

export type UndeploySystemInstanceResponse =
  typeof UndeploySystemInstanceResponse.Type;

export const SystemInstanceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summary: Schema_optionalKey(SystemInstanceSummary),
    definition: Schema_optionalKey(DefinitionDocument),
    s3BucketName: Schema_optionalKey(Schema_String),
    metricsConfiguration: Schema_optionalKey(MetricsConfiguration),
    validatedNamespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    validatedDependencyRevisions: Schema_optionalKey(
      Schema_Array(DependencyRevision),
    ),
    flowActionsRoleArn: Schema_optionalKey(RoleArn),
  }).annotate({ identifier: "SystemInstanceDescription" }),
);

export type SystemInstanceDescription = typeof SystemInstanceDescription.Type;

export const ListFlowExecutionMessagesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      messages: Schema_optionalKey(Schema_Array(FlowExecutionMessage)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListFlowExecutionMessagesResponse =
  typeof ListFlowExecutionMessagesResponse.Type;

export const SearchEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityTypes: Schema_Array(EntityType),
    filters: Schema_optionalKey(Schema_Array(EntityFilter)),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(250).annotate({
          expected: "a value less than or equal to 250",
        }),
      ),
    ),
    namespaceVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type SearchEntitiesRequest = typeof SearchEntitiesRequest.Type;

export const SearchFlowExecutionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      summaries: Schema_optionalKey(Schema_Array(FlowExecutionSummary)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type SearchFlowExecutionsResponse =
  typeof SearchFlowExecutionsResponse.Type;

export const SearchFlowTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(Schema_Array(FlowTemplateFilter)),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(250).annotate({
          expected: "a value less than or equal to 250",
        }),
      ),
    ),
  }),
);

export type SearchFlowTemplatesRequest = typeof SearchFlowTemplatesRequest.Type;

export const SearchSystemInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filters: Schema_optionalKey(Schema_Array(SystemInstanceFilter)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    }),
);

export type SearchSystemInstancesRequest =
  typeof SearchSystemInstancesRequest.Type;

export const SearchSystemTemplatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filters: Schema_optionalKey(Schema_Array(SystemTemplateFilter)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    }),
);

export type SearchSystemTemplatesRequest =
  typeof SearchSystemTemplatesRequest.Type;

export const GetEntitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    descriptions: Schema_optionalKey(Schema_Array(EntityDescription)),
  }),
);

export type GetEntitiesResponse = typeof GetEntitiesResponse.Type;

export const SearchEntitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    descriptions: Schema_optionalKey(Schema_Array(EntityDescription)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type SearchEntitiesResponse = typeof SearchEntitiesResponse.Type;

export const GetFlowTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(FlowTemplateDescription),
  }),
);

export type GetFlowTemplateResponse = typeof GetFlowTemplateResponse.Type;

export const GetSystemTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(SystemTemplateDescription),
  }),
);

export type GetSystemTemplateResponse = typeof GetSystemTemplateResponse.Type;

export const GetSystemInstanceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(SystemInstanceDescription),
  }),
);

export type GetSystemInstanceResponse = typeof GetSystemInstanceResponse.Type;
