// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { Function as Fn } from "effect";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
} from "effect/Schema";
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_3,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_7,
  schemaPattern_8,
  schemaPattern_9,
  schemaPattern_10,
  schemaPattern_11,
  schemaPattern_12,
  schemaPattern_13,
  schemaPattern_14,
  schemaPattern_15,
  schemaPattern_16,
  schemaPattern_17,
  schemaPattern_18,
  schemaPattern_19,
  schemaPattern_20,
  schemaPattern_21,
  schemaPattern_22,
  schemaPattern_23,
  schemaPattern_24,
  schemaPattern_25,
  schemaPattern_26,
  schemaPattern_27,
  schemaPattern_28,
  schemaPattern_29,
  schemaPattern_30,
  schemaPattern_31,
  schemaPattern_32,
  schemaPattern_33,
  schemaPattern_34,
  schemaPattern_35,
  schemaPattern_36,
  schemaPattern_37,
  schemaPattern_38,
  schemaPattern_39,
  schemaPattern_40,
  schemaPattern_41,
  schemaPattern_42,
  schemaPattern_43,
  schemaPattern_44,
  schemaPattern_45,
  schemaPattern_46,
  schemaPattern_47,
} from "./schemaPatterns.js";
import {
  AfterContactWorkConfigPerChannel,
  AgentAvailabilityTimer,
  AgentConfig,
  AgentStatus,
  AgentStatusSearchCriteria,
  AgentStatusSearchFilter,
  AgentStatusState,
  AgentStatusSummary,
  AgentStatusType,
  AIAgent,
  AiAgentInput,
  AliasConfiguration,
  AllowedAccessControlTags,
  AllowedCapabilities,
  AnalyticsConfiguration,
  AnalyticsDashboardDefinition,
  AnalyticsDashboardSearchCriteria,
  AnalyticsDashboardSearchFilter,
  AnalyticsDashboardStatus,
  AnalyticsDashboardSummary,
  AnalyticsDashboardType,
  AnalyticsDashboardWidget,
  AnalyticsDataAssociationResult,
  AnalyticsDataSegment,
  AnalyticsDataSetsResult,
  AnalyticsFilterOption,
  AnalyticsFilterSearchCriteria,
  AnalyticsMode,
  AnalyticsWidgetDefinition,
  AnalyticsWidgetMetricConfiguration,
  AnalyticsWidgetSearchCriteria,
  AnalyticsWidgetSearchFilter,
  AnalyticsWidgetStatus,
  AnalyticsWidgetSummary,
  AnalyticsWidgetType,
  AnswerMachineDetectionConfig,
  Application,
  ApproximateDriftedResourceCount,
  AssociatedContactSummary,
  AttachedFile,
  AttachedFileError,
  AttachedFilesConfiguration,
  AttachedFilesConfigurationSummary,
  AttachmentScope,
  Attribute,
  Attributes,
  AuthCodeEntityType,
  AuthenticationProfile,
  AuthenticationProfileSummary,
  AuthScope,
  AutoAcceptConfig,
  AutoEvaluationConfiguration,
  AvailableNumberSummary,
  BatchCreateDataTableValueFailureResult,
  BatchCreateDataTableValueSuccessResult,
  BatchDeleteDataTableValueFailureResult,
  BatchDeleteDataTableValueSuccessResult,
  BatchDescribeDataTableValueFailureResult,
  BatchDescribeDataTableValueSuccessResult,
  BatchUpdateDataTableValueFailureResult,
  BatchUpdateDataTableValueSuccessResult,
  Channel,
  ChannelsConfig,
  ChatEvent,
  ChatMessage,
  ChatStreamingConfiguration,
  ClaimedPhoneNumberSummary,
  ConfigurableNotificationPriority,
  ConnectionCredentials,
  ConnectionData,
  ConnectionType,
  Contact,
  ContactConfiguration,
  ContactDataRequest,
  ContactField,
  ContactFlow,
  ContactFlowAliasInfo,
  ContactFlowAliasSummary,
  ContactFlowModule,
  ContactFlowModuleAliasInfo,
  ContactFlowModuleAliasSummary,
  ContactFlowModuleSearchCriteria,
  ContactFlowModuleSearchFilter,
  ContactFlowModuleState,
  ContactFlowModuleSummary,
  ContactFlowModuleVersionSummary,
  ContactFlowSearchCriteria,
  ContactFlowSearchFilter,
  ContactFlowState,
  ContactFlowStatus,
  ContactFlowSummary,
  ContactFlowType,
  ContactFlowVersionSummary,
  ContactInitiationMethod,
  ContactInteractionType,
  ContactMediaProcessingFailureMode,
  ContactMetricInfo,
  ContactMetricResult,
  ContactRecordingType,
  ContactReferences,
  ContactSearchSummary,
  ContactTagMap,
  ContentDisposition,
  CreatedByInfo,
  Credentials,
  CurrentMetric,
  CurrentMetricResult,
  CurrentMetricSortCriteria,
  DataTable,
  DataTableAttribute,
  DataTableAttributeValueType,
  DataTableDeleteValueIdentifier,
  DataTableEvaluatedValue,
  DataTableLockLevel,
  DataTableLockVersion,
  DataTableSearchCriteria,
  DataTableSearchFilter,
  DataTableStatus,
  DataTableSummary,
  DataTableValue,
  DataTableValueEvaluationSet,
  DataTableValueIdentifier,
  DataTableValueSummary,
  DefaultVocabulary,
  DeviceType,
  DirectoryType,
  DisconnectOnCustomerExitParticipantType,
  DisconnectReason,
  DownloadUrlMetadata,
  EffectiveHoursOfOperations,
  EffectiveOverrideHours,
  EmailAddressConfig,
  EmailAddressInfo,
  EmailAddressMetadata,
  EmailAddressSearchCriteria,
  EmailAddressSearchFilter,
  EmailAddressSummary,
  EmailAttachment,
  Endpoint,
  EntityType,
  ErrorResult,
  Evaluation,
  EvaluationAnswersInputMap,
  EvaluationContactParticipant,
  EvaluationForm,
  EvaluationFormAIVersionSummary,
  EvaluationFormAutoEvaluationConfiguration,
  EvaluationFormContent,
  EvaluationFormItem,
  EvaluationFormLanguageConfiguration,
  EvaluationFormScoringStrategy,
  EvaluationFormSearchCriteria,
  EvaluationFormSearchFilter,
  EvaluationFormSearchSummary,
  EvaluationFormSummary,
  EvaluationFormTargetConfiguration,
  EvaluationFormValidationFinding,
  EvaluationFormValidationStatus,
  EvaluationFormVersionSummary,
  EvaluationNotesMap,
  EvaluationReviewConfiguration,
  EvaluationSearchCriteria,
  EvaluationSearchFilter,
  EvaluationSearchSummary,
  EvaluationSummary,
  EvaluatorUserUnion,
  EventSourceName,
  ExecutionRecord,
  ExtensionConfiguration,
  ExternalInvocationConfiguration,
  ExtractionConfiguration,
  ExtractionDefinition,
  ExtractionDefinitionDisplay,
  ExtractionDefinitionSummary,
  FailedBatchAssociationSummary,
  FailedRequest,
  FileStatusType,
  FileUseCaseType,
  Filters,
  FilterV2,
  FlowAssociationResourceType,
  FlowAssociationSummary,
  FlowModule,
  GranularAccessControlConfiguration,
  Grouping,
  HierarchyGroup,
  HierarchyGroupSummary,
  HierarchyStructure,
  HierarchyStructureUpdate,
  HistoricalMetric,
  HistoricalMetricResult,
  HoursOfOperation,
  HoursOfOperationConfig,
  HoursOfOperationOverride,
  HoursOfOperationOverrideConfig,
  HoursOfOperationOverrideSearchCriteria,
  HoursOfOperationSearchCriteria,
  HoursOfOperationSearchFilter,
  HoursOfOperationSummary,
  HoursOfOperationsIdentifier,
  InboundAdditionalRecipients,
  InboundEmailContent,
  InitiateAs,
  InputPredefinedAttributeConfiguration,
  Instance,
  InstanceAttributeType,
  InstanceStorageConfig,
  InstanceStorageResourceType,
  InstanceSummary,
  IntegrationAssociationSummary,
  IntegrationType,
  IntervalDetails,
  InvalidRequestExceptionReason,
  LexBot,
  LexBotConfig,
  LexV2Bot,
  LexVersion,
  ListFlowAssociationResourceType,
  ListPhoneNumbersSummary,
  MediaConcurrency,
  MediaItem,
  MediaType,
  MetricCalculation,
  MetricDefinition,
  MetricResultV2,
  MetricSearchCriteria,
  MetricSearchFilter,
  MetricStatus,
  MetricSummary,
  MetricType,
  MetricUnit,
  MetricV2,
  MonitorCapability,
  NewSessionDetails,
  Notification,
  NotificationContent,
  NotificationSearchCriteria,
  NotificationSearchFilter,
  NotificationSearchSummary,
  NotificationStatus,
  NullableAdditionalRecipients,
  ObservationSummary,
  OutboundAdditionalRecipients,
  OutboundCallerConfig,
  OutboundEmailConfig,
  OutboundEmailContent,
  OutboundStrategy,
  OverrideType,
  ParentHoursOfOperationConfig,
  ParticipantConfiguration,
  ParticipantDetails,
  ParticipantDetailsToAdd,
  ParticipantTokenCredentials,
  PersistentChat,
  PersistentConnectionConfig,
  PhoneNumberConfig,
  PhoneNumberCountryCode,
  PhoneNumberSummary,
  PhoneNumberType,
  PredefinedAttribute,
  PredefinedAttributeSearchCriteria,
  PredefinedAttributeSummary,
  PredefinedAttributeValues,
  PreEvaluationFilters,
  PrimaryAttributeValueFilter,
  PrimaryValue,
  ProblemDetail,
  Prompt,
  PromptSearchCriteria,
  PromptSearchFilter,
  PromptSummary,
  PropertyValidationExceptionProperty,
  Queue,
  QueueInfoInput,
  QueueSearchCriteria,
  QueueSearchFilter,
  QueueStatus,
  QueueSummary,
  QueueType,
  QuickConnect,
  QuickConnectConfig,
  QuickConnectSearchCriteria,
  QuickConnectSearchFilter,
  QuickConnectSummary,
  QuickConnectType,
  RealTimeContactAnalysisOutputType,
  RealTimeContactAnalysisSegmentsFilter,
  RealTimeContactAnalysisSegmentType,
  RealTimeContactAnalysisStatus,
  RealTimeContactAnalysisSupportedChannel,
  RealtimeContactAnalysisSegment,
  RecordPrimaryValue,
  RecurrenceConfig,
  ReferenceSummary,
  ReferenceType,
  RehydrationType,
  ReplicationConfiguration,
  ReplicationFinding,
  ResourceReplicationStatus,
  ResourceTagsSearchCriteria,
  ResourceType,
  RoutingCriteriaInput,
  RoutingProfile,
  RoutingProfileManualAssignmentQueueConfig,
  RoutingProfileManualAssignmentQueueConfigSummary,
  RoutingProfileQueueConfig,
  RoutingProfileQueueConfigSummary,
  RoutingProfileQueueReference,
  RoutingProfileSearchCriteria,
  RoutingProfileSearchFilter,
  RoutingProfileSummary,
  Rule,
  RuleAction,
  RulePublishStatus,
  RuleSearchSummary,
  RuleSummary,
  RulesSearchCriteria,
  RulesSearchFilter,
  RuleTriggerEventSource,
  SearchContactsTimeRange,
  SearchCriteria,
  SecurityKey,
  SecurityProfile,
  SecurityProfileItem,
  SecurityProfileSearchCriteria,
  SecurityProfileSearchSummary,
  SecurityProfileSummary,
  SecurityProfilesSearchFilter,
  SegmentAttributes,
  ServiceQuotaExceededExceptionReason,
  SessionEntityType,
  SignInConfig,
  Sort,
  SourceCampaign,
  SourceType,
  SuccessfulBatchAssociationSummary,
  SuccessfulRequest,
  SyntheticCustomerConfiguration,
  TagMap,
  TagSet,
  TaskAttachment,
  TaskTemplateConstraints,
  TaskTemplateContactHooks,
  TaskTemplateDefaults,
  TaskTemplateField,
  TaskTemplateMetadata,
  TaskTemplateStatus,
  TelephonyConfig,
  TemplatedMessageConfig,
  TestCase,
  TestCaseEntryPoint,
  TestCaseExecution,
  TestCaseExecutionStatus,
  TestCaseSearchCriteria,
  TestCaseSearchFilter,
  TestCaseStatus,
  TestCaseSummary,
  TrafficDistributionGroup,
  TrafficDistributionGroupSummary,
  TrafficDistributionGroupUserSummary,
  TrafficType,
  TrendIndicator,
  UpdateOutboundEmailContent,
  UpdateParticipantRoleConfigChannelInfo,
  UploadUrlMetadata,
  UseCase,
  UseCaseType,
  User,
  UserData,
  UserDataFilters,
  UserHierarchyGroupSearchCriteria,
  UserHierarchyGroupSearchFilter,
  UserIdentityInfo,
  UserInfo,
  UserNotificationSummary,
  UserPhoneConfig,
  UserProficiency,
  UserProficiencyDisassociate,
  UserSearchCriteria,
  UserSearchFilter,
  UserSearchSummary,
  UserSummary,
  Validation,
  View,
  ViewInputContent,
  ViewSearchCriteria,
  ViewSearchFilter,
  ViewStatus,
  ViewSummary,
  ViewType,
  ViewVersionSummary,
  Visibility,
  Vocabulary,
  VocabularyLanguageCode,
  VocabularyState,
  VocabularySummary,
  VoiceEnhancementConfig,
  VoiceRecordingConfiguration,
  WebNotificationContent,
  WebNotificationSource,
  Websocket,
  WidgetDestination,
  Workspace,
  WorkspaceAssociationSearchCriteria,
  WorkspaceAssociationSearchFilter,
  WorkspaceAssociationSearchSummary,
  WorkspacePage,
  WorkspaceSearchCriteria,
  WorkspaceSearchFilter,
  WorkspaceSearchSummary,
  WorkspaceSummary,
  WorkspaceTheme,
} from "./schemas-models.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const ActivateEvaluationFormRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EvaluationFormId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
    }),
);

export type ActivateEvaluationFormRequest =
  typeof ActivateEvaluationFormRequest.Type;

export const ActivateEvaluationFormResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationFormId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      EvaluationFormArn: Schema_String,
      EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type ActivateEvaluationFormResponseContent =
  typeof ActivateEvaluationFormResponseContent.Type;

export const InternalServiceException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServiceException = typeof InternalServiceException.Type;

export const InvalidParameterException = InternalServiceException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const ResourceConflictException = InternalServiceException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const ResourceNotFoundException = InternalServiceException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = InternalServiceException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const AssociateAnalyticsDataSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataSetId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      TargetAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AssociateAnalyticsDataSetRequest =
  typeof AssociateAnalyticsDataSetRequest.Type;

export const AssociateAnalyticsDataSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      TargetAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceShareId: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AssociateAnalyticsDataSetResponseContent =
  typeof AssociateAnalyticsDataSetResponseContent.Type;

export const AssociateApprovedOriginRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Origin: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(267)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type AssociateApprovedOriginRequest =
  typeof AssociateApprovedOriginRequest.Type;

export const LimitExceededException = InternalServiceException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const AssociateContactWithUserRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      UserId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }),
);

export type AssociateContactWithUserRequest =
  typeof AssociateContactWithUserRequest.Type;

export const AccessDeniedException = InternalServiceException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const IdempotencyException = InternalServiceException;

export type IdempotencyException = typeof IdempotencyException.Type;

export const ConditionalOperationFailedException = InternalServiceException;

export type ConditionalOperationFailedException =
  typeof ConditionalOperationFailedException.Type;

export const AssociateInstanceStorageConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
    }),
  );

export type AssociateInstanceStorageConfigResponseContent =
  typeof AssociateInstanceStorageConfigResponseContent.Type;

export const AssociateLambdaFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      FunctionArn: Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type AssociateLambdaFunctionRequest =
  typeof AssociateLambdaFunctionRequest.Type;

export const AssociatePhoneNumberContactFlowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PhoneNumberId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
    }),
  );

export type AssociatePhoneNumberContactFlowRequest =
  typeof AssociatePhoneNumberContactFlowRequest.Type;

export const AssociateQueueQuickConnectsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QueueId: Schema_String,
      QuickConnectIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    }),
  );

export type AssociateQueueQuickConnectsRequest =
  typeof AssociateQueueQuickConnectsRequest.Type;

export const AssociateSecurityKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Key: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type AssociateSecurityKeyRequest =
  typeof AssociateSecurityKeyRequest.Type;

export const AssociateSecurityKeyResponseContent =
  AssociateInstanceStorageConfigResponseContent;

export type AssociateSecurityKeyResponseContent =
  typeof AssociateSecurityKeyResponseContent.Type;

export const AssociateTrafficDistributionGroupUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficDistributionGroupId: Schema_String.check(schemaPattern),
      UserId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
  );

export type AssociateTrafficDistributionGroupUserRequest =
  typeof AssociateTrafficDistributionGroupUserRequest.Type;

export const AssociateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ResourceArns: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(25),
    ),
  }),
);

export type AssociateWorkspaceRequest = typeof AssociateWorkspaceRequest.Type;

export const DuplicateResourceException = InternalServiceException;

export type DuplicateResourceException = typeof DuplicateResourceException.Type;

export const BatchAssociateAnalyticsDataSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataSetIds: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      TargetAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type BatchAssociateAnalyticsDataSetRequest =
  typeof BatchAssociateAnalyticsDataSetRequest.Type;

export const ConflictException = InternalServiceException;

export type ConflictException = typeof ConflictException.Type;

export const BatchDisassociateAnalyticsDataSetRequest =
  BatchAssociateAnalyticsDataSetRequest;

export type BatchDisassociateAnalyticsDataSetRequest =
  typeof BatchDisassociateAnalyticsDataSetRequest.Type;

export const BatchGetAttachedFileMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileIds: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ).check(isMinLength(1), isMaxLength(100)),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AssociatedResourceArn: Schema_String,
    }),
  );

export type BatchGetAttachedFileMetadataRequest =
  typeof BatchGetAttachedFileMetadataRequest.Type;

export const ClaimPhoneNumberResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PhoneNumberId: optionalKey(optionalRestJsonMember(Schema_String)),
      PhoneNumberArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ClaimPhoneNumberResponseContent =
  typeof ClaimPhoneNumberResponseContent.Type;

export const CompleteAttachedFileUploadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      FileId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      AssociatedResourceArn: Schema_String,
    }),
  );

export type CompleteAttachedFileUploadRequest =
  typeof CompleteAttachedFileUploadRequest.Type;

export const CreateAgentStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgentStatusARN: optionalKey(optionalRestJsonMember(Schema_String)),
      AgentStatusId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateAgentStatusResponseContent =
  typeof CreateAgentStatusResponseContent.Type;

export const CreateAnalyticsDashboardResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DashboardArn: Schema_String,
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(150),
        schemaPattern_6,
      ),
    }),
  );

export type CreateAnalyticsDashboardResponseContent =
  typeof CreateAnalyticsDashboardResponseContent.Type;

export const CreateAnalyticsWidgetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WidgetArn: Schema_String,
      WidgetId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(150),
        schemaPattern_6,
      ),
    }),
  );

export type CreateAnalyticsWidgetResponseContent =
  typeof CreateAnalyticsWidgetResponseContent.Type;

export const CreateContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ContactArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateContactResponseContent =
  typeof CreateContactResponseContent.Type;

export const CreateContactFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      ContactFlowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      FlowContentSha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type CreateContactFlowResponseContent =
  typeof CreateContactFlowResponseContent.Type;

export const CreateContactFlowAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowId: Schema_String,
      ContactFlowVersion: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      AliasName: Schema_String.check(isMinLength(1)),
    }),
);

export type CreateContactFlowAliasRequest =
  typeof CreateContactFlowAliasRequest.Type;

export const CreateContactFlowAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type CreateContactFlowAliasResponseContent =
  typeof CreateContactFlowAliasResponseContent.Type;

export const CreateContactFlowModuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateContactFlowModuleResponseContent =
  typeof CreateContactFlowModuleResponseContent.Type;

export const CreateContactFlowModuleAliasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowModuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      ContactFlowModuleVersion: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      AliasName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_11,
      ),
    }),
  );

export type CreateContactFlowModuleAliasRequest =
  typeof CreateContactFlowModuleAliasRequest.Type;

export const CreateContactFlowModuleAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowModuleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type CreateContactFlowModuleAliasResponseContent =
  typeof CreateContactFlowModuleAliasResponseContent.Type;

export const CreateContactFlowModuleVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_10,
          ),
        ),
      ),
      ContactFlowModuleId: Schema_String,
      FlowModuleContentSha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type CreateContactFlowModuleVersionRequest =
  typeof CreateContactFlowModuleVersionRequest.Type;

export const CreateContactFlowModuleVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowModuleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type CreateContactFlowModuleVersionResponseContent =
  typeof CreateContactFlowModuleVersionResponseContent.Type;

export const CreateContactFlowVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowId: Schema_String,
      FlowContentSha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
      ContactFlowVersion: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
);

export type CreateContactFlowVersionRequest =
  typeof CreateContactFlowVersionRequest.Type;

export const CreateContactFlowVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type CreateContactFlowVersionResponseContent =
  typeof CreateContactFlowVersionResponseContent.Type;

export const CreateEmailAddressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailAddressId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      EmailAddressArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type CreateEmailAddressResponseContent =
  typeof CreateEmailAddressResponseContent.Type;

export const CreateEvaluationFormResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationFormId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      EvaluationFormArn: Schema_String,
    }),
  );

export type CreateEvaluationFormResponseContent =
  typeof CreateEvaluationFormResponseContent.Type;

export const CreateExtractionDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExtractionDefinitionArn: Schema_String,
      ExtractionDefinitionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
    }),
  );

export type CreateExtractionDefinitionResponseContent =
  typeof CreateExtractionDefinitionResponseContent.Type;

export const CreateHoursOfOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HoursOfOperationId: optionalKey(optionalRestJsonMember(Schema_String)),
      HoursOfOperationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateHoursOfOperationResponseContent =
  typeof CreateHoursOfOperationResponseContent.Type;

export const CreateHoursOfOperationOverrideResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HoursOfOperationOverrideId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
        ),
      ),
    }),
  );

export type CreateHoursOfOperationOverrideResponseContent =
  typeof CreateHoursOfOperationOverrideResponseContent.Type;

export const CreateInstanceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateInstanceResponseContent =
  typeof CreateInstanceResponseContent.Type;

export const CreateIntegrationAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationAssociationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      IntegrationAssociationArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateIntegrationAssociationResponseContent =
  typeof CreateIntegrationAssociationResponseContent.Type;

export const CreateMetricResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetricArn: Schema_String,
      MetricId: Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
    }),
);

export type CreateMetricResponseContent =
  typeof CreateMetricResponseContent.Type;

export const CreateNotificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotificationId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      NotificationArn: Schema_String,
    }),
  );

export type CreateNotificationResponseContent =
  typeof CreateNotificationResponseContent.Type;

export const CreatePersistentContactAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContinuedFromContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
  );

export type CreatePersistentContactAssociationResponseContent =
  typeof CreatePersistentContactAssociationResponseContent.Type;

export const CreatePromptResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PromptARN: optionalKey(optionalRestJsonMember(Schema_String)),
      PromptId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
);

export type CreatePromptResponseContent =
  typeof CreatePromptResponseContent.Type;

export const CreatePushNotificationRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }),
  );

export type CreatePushNotificationRegistrationResponseContent =
  typeof CreatePushNotificationRegistrationResponseContent.Type;

export const CreateQueueResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueArn: optionalKey(optionalRestJsonMember(Schema_String)),
    QueueId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateQueueResponseContent = typeof CreateQueueResponseContent.Type;

export const CreateQuickConnectResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QuickConnectARN: optionalKey(optionalRestJsonMember(Schema_String)),
      QuickConnectId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateQuickConnectResponseContent =
  typeof CreateQuickConnectResponseContent.Type;

export const CreateRoutingProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoutingProfileArn: optionalKey(optionalRestJsonMember(Schema_String)),
      RoutingProfileId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateRoutingProfileResponseContent =
  typeof CreateRoutingProfileResponseContent.Type;

export const CreateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleArn: Schema_String,
    RuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type CreateRuleResponseContent = typeof CreateRuleResponseContent.Type;

export const CreateSecurityProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityProfileId: optionalKey(optionalRestJsonMember(Schema_String)),
      SecurityProfileArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateSecurityProfileResponseContent =
  typeof CreateSecurityProfileResponseContent.Type;

export const CreateTaskTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Arn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }),
  );

export type CreateTaskTemplateResponseContent =
  typeof CreateTaskTemplateResponseContent.Type;

export const CreateTestCaseResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TestCaseId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      TestCaseArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateTestCaseResponseContent =
  typeof CreateTestCaseResponseContent.Type;

export const CreateTrafficDistributionGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      Arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
      ),
    }),
  );

export type CreateTrafficDistributionGroupResponseContent =
  typeof CreateTrafficDistributionGroupResponseContent.Type;

export const ResourceNotReadyException = InternalServiceException;

export type ResourceNotReadyException = typeof ResourceNotReadyException.Type;

export const CreateUseCaseResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UseCaseId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      UseCaseArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateUseCaseResponseContent =
  typeof CreateUseCaseResponseContent.Type;

export const CreateUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserId: optionalKey(optionalRestJsonMember(Schema_String)),
    UserArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateUserResponseContent = typeof CreateUserResponseContent.Type;

export const CreateUserHierarchyGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HierarchyGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
      HierarchyGroupArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateUserHierarchyGroupResponseContent =
  typeof CreateUserHierarchyGroupResponseContent.Type;

export const TooManyRequestsException = InternalServiceException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const CreateViewVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_30,
    ),
    ViewId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_34,
    ),
    VersionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_32,
        ),
      ),
    ),
    ViewContentSha256: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_35,
        ),
      ),
    ),
  }),
);

export type CreateViewVersionRequest = typeof CreateViewVersionRequest.Type;

export const CreateWorkspaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      WorkspaceArn: Schema_String,
    }),
);

export type CreateWorkspaceResponseContent =
  typeof CreateWorkspaceResponseContent.Type;

export const CreateWorkspacePageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ResourceArn: Schema_String,
    Page: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(25),
      schemaPattern_39,
    ),
    Slug: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(63),
          schemaPattern_40,
        ),
      ),
    ),
    InputData: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }),
);

export type CreateWorkspacePageRequest = typeof CreateWorkspacePageRequest.Type;

export const DeactivateEvaluationFormRequest = ActivateEvaluationFormRequest;

export type DeactivateEvaluationFormRequest =
  typeof DeactivateEvaluationFormRequest.Type;

export const DeactivateEvaluationFormResponseContent =
  ActivateEvaluationFormResponseContent;

export type DeactivateEvaluationFormResponseContent =
  typeof DeactivateEvaluationFormResponseContent.Type;

export const DeleteAnalyticsDashboardRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(150),
        schemaPattern_6,
      ),
    }),
);

export type DeleteAnalyticsDashboardRequest =
  typeof DeleteAnalyticsDashboardRequest.Type;

export const DeleteAnalyticsWidgetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      WidgetId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(150),
        schemaPattern_6,
      ),
    }),
);

export type DeleteAnalyticsWidgetRequest =
  typeof DeleteAnalyticsWidgetRequest.Type;

export const DeleteAttachedFileRequest = CompleteAttachedFileUploadRequest;

export type DeleteAttachedFileRequest = typeof DeleteAttachedFileRequest.Type;

export const ContactNotTerminatedException = InternalServiceException;

export type ContactNotTerminatedException =
  typeof ContactNotTerminatedException.Type;

export const DeleteContactEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EvaluationId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }),
);

export type DeleteContactEvaluationRequest =
  typeof DeleteContactEvaluationRequest.Type;

export const DeleteContactFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactFlowId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
    ),
  }),
);

export type DeleteContactFlowRequest = typeof DeleteContactFlowRequest.Type;

export const DeleteContactFlowAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      ContactFlowId: Schema_String,
      AliasId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }),
);

export type DeleteContactFlowAliasRequest =
  typeof DeleteContactFlowAliasRequest.Type;

export const DeleteContactFlowModuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowModuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
    }),
);

export type DeleteContactFlowModuleRequest =
  typeof DeleteContactFlowModuleRequest.Type;

export const DeleteContactFlowModuleAliasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      ContactFlowModuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      AliasId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }),
  );

export type DeleteContactFlowModuleAliasRequest =
  typeof DeleteContactFlowModuleAliasRequest.Type;

export const DeleteContactFlowModuleVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowModuleId: Schema_String,
      ContactFlowModuleVersion: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type DeleteContactFlowModuleVersionRequest =
  typeof DeleteContactFlowModuleVersionRequest.Type;

export const DeleteContactFlowVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowId: Schema_String,
      ContactFlowVersion: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
);

export type DeleteContactFlowVersionRequest =
  typeof DeleteContactFlowVersionRequest.Type;

export const DeleteDataTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type DeleteDataTableRequest = typeof DeleteDataTableRequest.Type;

export const DeleteDataTableAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
    }),
);

export type DeleteDataTableAttributeRequest =
  typeof DeleteDataTableAttributeRequest.Type;

export const DeleteEmailAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    EmailAddressId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }),
);

export type DeleteEmailAddressRequest = typeof DeleteEmailAddressRequest.Type;

export const DeleteEvaluationFormRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EvaluationFormId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      EvaluationFormVersion: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type DeleteEvaluationFormRequest =
  typeof DeleteEvaluationFormRequest.Type;

export const DeleteExtractionDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ExtractionDefinitionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
    }),
  );

export type DeleteExtractionDefinitionRequest =
  typeof DeleteExtractionDefinitionRequest.Type;

export const DeleteHoursOfOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      HoursOfOperationId: Schema_String,
    }),
);

export type DeleteHoursOfOperationRequest =
  typeof DeleteHoursOfOperationRequest.Type;

export const DeleteHoursOfOperationOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      HoursOfOperationId: Schema_String,
      HoursOfOperationOverrideId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(36),
      ),
    }),
  );

export type DeleteHoursOfOperationOverrideRequest =
  typeof DeleteHoursOfOperationOverrideRequest.Type;

export const DeleteInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type DeleteInstanceRequest = typeof DeleteInstanceRequest.Type;

export const DeleteIntegrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      IntegrationAssociationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(200),
      ),
    }),
  );

export type DeleteIntegrationAssociationRequest =
  typeof DeleteIntegrationAssociationRequest.Type;

export const DeleteMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    MetricId: Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
  }),
);

export type DeleteMetricRequest = typeof DeleteMetricRequest.Type;

export const DeleteNotificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NotificationId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type DeleteNotificationRequest = typeof DeleteNotificationRequest.Type;

export const DeletePredefinedAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
  );

export type DeletePredefinedAttributeRequest =
  typeof DeletePredefinedAttributeRequest.Type;

export const DeletePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    PromptId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type DeletePromptRequest = typeof DeletePromptRequest.Type;

export const DeletePushNotificationRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RegistrationId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }),
  );

export type DeletePushNotificationRegistrationRequest =
  typeof DeletePushNotificationRegistrationRequest.Type;

export const DeleteQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    QueueId: Schema_String,
  }),
);

export type DeleteQueueRequest = typeof DeleteQueueRequest.Type;

export const DeleteQuickConnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    QuickConnectId: Schema_String,
  }),
);

export type DeleteQuickConnectRequest = typeof DeleteQuickConnectRequest.Type;

export const DeleteRoutingProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RoutingProfileId: Schema_String,
    }),
);

export type DeleteRoutingProfileRequest =
  typeof DeleteRoutingProfileRequest.Type;

export const DeleteRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    RuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type DeleteRuleRequest = typeof DeleteRuleRequest.Type;

export const DeleteSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      SecurityProfileId: Schema_String,
    }),
);

export type DeleteSecurityProfileRequest =
  typeof DeleteSecurityProfileRequest.Type;

export const DeleteSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    SessionId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(36)),
  }),
);

export type DeleteSessionRequest = typeof DeleteSessionRequest.Type;

export const DeleteTaskTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    TaskTemplateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }),
);

export type DeleteTaskTemplateRequest = typeof DeleteTaskTemplateRequest.Type;

export const DeleteTestCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_9,
    ),
    TestCaseId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
  }),
);

export type DeleteTestCaseRequest = typeof DeleteTestCaseRequest.Type;

export const DeleteTrafficDistributionGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficDistributionGroupId: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteTrafficDistributionGroupRequest =
  typeof DeleteTrafficDistributionGroupRequest.Type;

export const DeleteUseCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    IntegrationAssociationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    UseCaseId: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
  }),
);

export type DeleteUseCaseRequest = typeof DeleteUseCaseRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    UserId: Schema_String,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DeleteUserHierarchyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HierarchyGroupId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
);

export type DeleteUserHierarchyGroupRequest =
  typeof DeleteUserHierarchyGroupRequest.Type;

export const DeleteViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_30,
    ),
    ViewId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_34,
    ),
  }),
);

export type DeleteViewRequest = typeof DeleteViewRequest.Type;

export const DeleteViewVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_30,
    ),
    ViewId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_34,
    ),
    ViewVersion: Schema_Number.check(Schema_isFinite()),
  }),
);

export type DeleteViewVersionRequest = typeof DeleteViewVersionRequest.Type;

export const DeleteVocabularyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    VocabularyId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }),
);

export type DeleteVocabularyRequest = typeof DeleteVocabularyRequest.Type;

export const DeleteWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type DeleteWorkspaceRequest = typeof DeleteWorkspaceRequest.Type;

export const DeleteWorkspacePageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Page: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(25),
      schemaPattern_39,
    ),
  }),
);

export type DeleteWorkspacePageRequest = typeof DeleteWorkspacePageRequest.Type;

export const DescribeAgentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    AgentStatusId: Schema_String,
  }),
);

export type DescribeAgentStatusRequest = typeof DescribeAgentStatusRequest.Type;

export const DescribeAnalyticsDashboardRequest =
  DeleteAnalyticsDashboardRequest;

export type DescribeAnalyticsDashboardRequest =
  typeof DescribeAnalyticsDashboardRequest.Type;

export const DescribeAnalyticsWidgetRequest = DeleteAnalyticsWidgetRequest;

export type DescribeAnalyticsWidgetRequest =
  typeof DescribeAnalyticsWidgetRequest.Type;

export const DescribeAuthenticationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthenticationProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
      ),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
  );

export type DescribeAuthenticationProfileRequest =
  typeof DescribeAuthenticationProfileRequest.Type;

export const DescribeContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type DescribeContactRequest = typeof DescribeContactRequest.Type;

export const DescribeContactEvaluationRequest = DeleteContactEvaluationRequest;

export type DescribeContactEvaluationRequest =
  typeof DescribeContactEvaluationRequest.Type;

export const DescribeContactFlowRequest = DeleteContactFlowRequest;

export type DescribeContactFlowRequest = typeof DescribeContactFlowRequest.Type;

export const ContactFlowNotPublishedException = InternalServiceException;

export type ContactFlowNotPublishedException =
  typeof ContactFlowNotPublishedException.Type;

export const DescribeContactFlowAliasRequest = DeleteContactFlowAliasRequest;

export type DescribeContactFlowAliasRequest =
  typeof DescribeContactFlowAliasRequest.Type;

export const DescribeContactFlowModuleRequest = DeleteContactFlowModuleRequest;

export type DescribeContactFlowModuleRequest =
  typeof DescribeContactFlowModuleRequest.Type;

export const DescribeContactFlowModuleAliasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      ContactFlowModuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      AliasId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }),
  );

export type DescribeContactFlowModuleAliasRequest =
  typeof DescribeContactFlowModuleAliasRequest.Type;

export const DescribeDataTableRequest = DeleteDataTableRequest;

export type DescribeDataTableRequest = typeof DescribeDataTableRequest.Type;

export const DescribeDataTableAttributeRequest =
  DeleteDataTableAttributeRequest;

export type DescribeDataTableAttributeRequest =
  typeof DescribeDataTableAttributeRequest.Type;

export const DescribeEmailAddressRequest = DeleteEmailAddressRequest;

export type DescribeEmailAddressRequest =
  typeof DescribeEmailAddressRequest.Type;

export const DescribeEvaluationFormRequest = DeleteEvaluationFormRequest;

export type DescribeEvaluationFormRequest =
  typeof DescribeEvaluationFormRequest.Type;

export const DescribeExtractionDefinitionRequest =
  DeleteExtractionDefinitionRequest;

export type DescribeExtractionDefinitionRequest =
  typeof DescribeExtractionDefinitionRequest.Type;

export const DescribeHoursOfOperationRequest = DeleteHoursOfOperationRequest;

export type DescribeHoursOfOperationRequest =
  typeof DescribeHoursOfOperationRequest.Type;

export const DescribeHoursOfOperationOverrideRequest =
  DeleteHoursOfOperationOverrideRequest;

export type DescribeHoursOfOperationOverrideRequest =
  typeof DescribeHoursOfOperationOverrideRequest.Type;

export const DescribeInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }),
);

export type DescribeInstanceRequest = typeof DescribeInstanceRequest.Type;

export const DescribeMetricRequest = DeleteMetricRequest;

export type DescribeMetricRequest = typeof DescribeMetricRequest.Type;

export const DescribeNotificationRequest = DeleteNotificationRequest;

export type DescribeNotificationRequest =
  typeof DescribeNotificationRequest.Type;

export const DescribePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumberId: Schema_String,
  }),
);

export type DescribePhoneNumberRequest = typeof DescribePhoneNumberRequest.Type;

export const DescribePredefinedAttributeRequest =
  DeletePredefinedAttributeRequest;

export type DescribePredefinedAttributeRequest =
  typeof DescribePredefinedAttributeRequest.Type;

export const DescribePromptRequest = DeletePromptRequest;

export type DescribePromptRequest = typeof DescribePromptRequest.Type;

export const DescribeQueueRequest = DeleteQueueRequest;

export type DescribeQueueRequest = typeof DescribeQueueRequest.Type;

export const DescribeQuickConnectRequest = DeleteQuickConnectRequest;

export type DescribeQuickConnectRequest =
  typeof DescribeQuickConnectRequest.Type;

export const DescribeRoutingProfileRequest = DeleteRoutingProfileRequest;

export type DescribeRoutingProfileRequest =
  typeof DescribeRoutingProfileRequest.Type;

export const DescribeRuleRequest = DeleteRuleRequest;

export type DescribeRuleRequest = typeof DescribeRuleRequest.Type;

export const DescribeSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecurityProfileId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
);

export type DescribeSecurityProfileRequest =
  typeof DescribeSecurityProfileRequest.Type;

export const DescribeTrafficDistributionGroupRequest =
  DeleteTrafficDistributionGroupRequest;

export type DescribeTrafficDistributionGroupRequest =
  typeof DescribeTrafficDistributionGroupRequest.Type;

export const DescribeUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserId: Schema_String,
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }),
);

export type DescribeUserRequest = typeof DescribeUserRequest.Type;

export const DescribeUserHierarchyGroupRequest =
  DeleteUserHierarchyGroupRequest;

export type DescribeUserHierarchyGroupRequest =
  typeof DescribeUserHierarchyGroupRequest.Type;

export const DescribeUserHierarchyStructureRequest = DescribeInstanceRequest;

export type DescribeUserHierarchyStructureRequest =
  typeof DescribeUserHierarchyStructureRequest.Type;

export const DescribeViewRequest = DeleteViewRequest;

export type DescribeViewRequest = typeof DescribeViewRequest.Type;

export const DescribeVocabularyRequest = DeleteVocabularyRequest;

export type DescribeVocabularyRequest = typeof DescribeVocabularyRequest.Type;

export const DescribeWorkspaceRequest = DeleteWorkspaceRequest;

export type DescribeWorkspaceRequest = typeof DescribeWorkspaceRequest.Type;

export const DisassociateAnalyticsDataSetRequest =
  AssociateAnalyticsDataSetRequest;

export type DisassociateAnalyticsDataSetRequest =
  typeof DisassociateAnalyticsDataSetRequest.Type;

export const DisassociateApprovedOriginRequest = AssociateApprovedOriginRequest;

export type DisassociateApprovedOriginRequest =
  typeof DisassociateApprovedOriginRequest.Type;

export const DisassociateHoursOfOperationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      HoursOfOperationId: Schema_String,
      ParentHoursOfOperationIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(3),
      ),
    }),
  );

export type DisassociateHoursOfOperationsRequest =
  typeof DisassociateHoursOfOperationsRequest.Type;

export const DisassociateLambdaFunctionRequest = AssociateLambdaFunctionRequest;

export type DisassociateLambdaFunctionRequest =
  typeof DisassociateLambdaFunctionRequest.Type;

export const DisassociateLexBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    BotName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
    LexRegion: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(60)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type DisassociateLexBotRequest = typeof DisassociateLexBotRequest.Type;

export const DisassociatePhoneNumberContactFlowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PhoneNumberId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
  );

export type DisassociatePhoneNumberContactFlowRequest =
  typeof DisassociatePhoneNumberContactFlowRequest.Type;

export const DisassociateQueueEmailAddressesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QueueId: Schema_String,
      EmailAddressesId: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ).check(isMinLength(1), isMaxLength(50)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type DisassociateQueueEmailAddressesRequest =
  typeof DisassociateQueueEmailAddressesRequest.Type;

export const DisassociateQueueQuickConnectsRequest =
  AssociateQueueQuickConnectsRequest;

export type DisassociateQueueQuickConnectsRequest =
  typeof DisassociateQueueQuickConnectsRequest.Type;

export const DisassociateSecurityKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AssociationId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type DisassociateSecurityKeyRequest =
  typeof DisassociateSecurityKeyRequest.Type;

export const DisassociateTrafficDistributionGroupUserRequest =
  AssociateTrafficDistributionGroupUserRequest;

export type DisassociateTrafficDistributionGroupUserRequest =
  typeof DisassociateTrafficDistributionGroupUserRequest.Type;

export const DisassociateWorkspaceRequest = AssociateWorkspaceRequest;

export type DisassociateWorkspaceRequest =
  typeof DisassociateWorkspaceRequest.Type;

export const DismissUserContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserId: Schema_String,
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type DismissUserContactRequest = typeof DismissUserContactRequest.Type;

export const GetContactAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      InitialContactId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
    }),
);

export type GetContactAttributesRequest =
  typeof GetContactAttributesRequest.Type;

export const GetCrossRegionRoutingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_26,
      ),
    }),
);

export type GetCrossRegionRoutingRequest =
  typeof GetCrossRegionRoutingRequest.Type;

export const GetCrossRegionRoutingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IsolatedRegions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(8),
              isMaxCodePoints(31),
              schemaPattern_12,
            ),
          ),
        ),
      ),
    }),
  );

export type GetCrossRegionRoutingResponseContent =
  typeof GetCrossRegionRoutingResponseContent.Type;

export const GetEffectiveHoursOfOperationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      HoursOfOperationId: Schema_String,
      FromDate: Schema_String.check(schemaPattern_18),
      ToDate: Schema_String.check(schemaPattern_18),
    }),
  );

export type GetEffectiveHoursOfOperationsRequest =
  typeof GetEffectiveHoursOfOperationsRequest.Type;

export const GetEvaluationFormValidationRequest = DeleteEvaluationFormRequest;

export type GetEvaluationFormValidationRequest =
  typeof GetEvaluationFormValidationRequest.Type;

export const GetFederationTokenRequest = DescribeInstanceRequest;

export type GetFederationTokenRequest = typeof GetFederationTokenRequest.Type;

export const UserNotFoundException = InternalServiceException;

export type UserNotFoundException = typeof UserNotFoundException.Type;

export const GetPromptFileRequest = DeletePromptRequest;

export type GetPromptFileRequest = typeof GetPromptFileRequest.Type;

export const GetPromptFileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PromptPresignedUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
);

export type GetPromptFileResponseContent =
  typeof GetPromptFileResponseContent.Type;

export const GetTaskTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    TaskTemplateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    SnapshotVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetTaskTemplateRequest = typeof GetTaskTemplateRequest.Type;

export const GetTestCaseExecutionSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      TestCaseId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      TestCaseExecutionId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
    }),
  );

export type GetTestCaseExecutionSummaryRequest =
  typeof GetTestCaseExecutionSummaryRequest.Type;

export const GetTrafficDistributionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(schemaPattern),
    }),
);

export type GetTrafficDistributionRequest =
  typeof GetTrafficDistributionRequest.Type;

export const ImportPhoneNumberResponseContent = ClaimPhoneNumberResponseContent;

export type ImportPhoneNumberResponseContent =
  typeof ImportPhoneNumberResponseContent.Type;

export const ListAnalyticsDataAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataSetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListAnalyticsDataAssociationsRequest =
  typeof ListAnalyticsDataAssociationsRequest.Type;

export const ListAnalyticsDataLakeDataSetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListAnalyticsDataLakeDataSetsRequest =
  typeof ListAnalyticsDataLakeDataSetsRequest.Type;

export const ListApprovedOriginsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListApprovedOriginsRequest = typeof ListApprovedOriginsRequest.Type;

export const ListApprovedOriginsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Origins: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(267)),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListApprovedOriginsResponseContent =
  typeof ListApprovedOriginsResponseContent.Type;

export const ListAssociatedContactsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAssociatedContactsRequest =
  typeof ListAssociatedContactsRequest.Type;

export const ListAttachedFilesConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAttachedFilesConfigurationsRequest =
  typeof ListAttachedFilesConfigurationsRequest.Type;

export const ListAuthenticationProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuthenticationProfilesRequest =
  typeof ListAuthenticationProfilesRequest.Type;

export const ListChildHoursOfOperationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      HoursOfOperationId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
    }),
  );

export type ListChildHoursOfOperationsRequest =
  typeof ListChildHoursOfOperationsRequest.Type;

export const ListContactEvaluationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactEvaluationsRequest =
  typeof ListContactEvaluationsRequest.Type;

export const ListContactFlowAliasesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      ContactFlowId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListContactFlowAliasesRequest =
  typeof ListContactFlowAliasesRequest.Type;

export const ListContactFlowModuleAliasesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      ContactFlowModuleId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListContactFlowModuleAliasesRequest =
  typeof ListContactFlowModuleAliasesRequest.Type;

export const ListContactFlowModuleVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowModuleId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListContactFlowModuleVersionsRequest =
  typeof ListContactFlowModuleVersionsRequest.Type;

export const ListContactFlowVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListContactFlowVersionsRequest =
  typeof ListContactFlowVersionsRequest.Type;

export const ListDataTableAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      AttributeIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListDataTableAttributesRequest =
  typeof ListDataTableAttributesRequest.Type;

export const ListDataTablesRequest = ListAnalyticsDataLakeDataSetsRequest;

export type ListDataTablesRequest = typeof ListDataTablesRequest.Type;

export const ListEvaluationFormVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EvaluationFormId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEvaluationFormVersionsRequest =
  typeof ListEvaluationFormVersionsRequest.Type;

export const ListEvaluationFormsRequest =
  ListAttachedFilesConfigurationsRequest;

export type ListEvaluationFormsRequest = typeof ListEvaluationFormsRequest.Type;

export const ListExtractionDefinitionsRequest =
  ListAttachedFilesConfigurationsRequest;

export type ListExtractionDefinitionsRequest =
  typeof ListExtractionDefinitionsRequest.Type;

export const ListHoursOfOperationOverridesRequest =
  ListChildHoursOfOperationsRequest;

export type ListHoursOfOperationOverridesRequest =
  typeof ListHoursOfOperationOverridesRequest.Type;

export const ListHoursOfOperationsRequest =
  ListAnalyticsDataLakeDataSetsRequest;

export type ListHoursOfOperationsRequest =
  typeof ListHoursOfOperationsRequest.Type;

export const ListInstanceAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(7).annotate({
              expected: "a value less than or equal to 7",
            }),
          ),
        ),
      ),
    }),
);

export type ListInstanceAttributesRequest =
  typeof ListInstanceAttributesRequest.Type;

export const ListInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }),
);

export type ListInstancesRequest = typeof ListInstancesRequest.Type;

export const ListLambdaFunctionsRequest = ListApprovedOriginsRequest;

export type ListLambdaFunctionsRequest = typeof ListLambdaFunctionsRequest.Type;

export const ListLambdaFunctionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LambdaFunctions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLambdaFunctionsResponseContent =
  typeof ListLambdaFunctionsResponseContent.Type;

export const ListLexBotsRequest = ListApprovedOriginsRequest;

export type ListLexBotsRequest = typeof ListLexBotsRequest.Type;

export const ListNotificationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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
  }),
);

export type ListNotificationsRequest = typeof ListNotificationsRequest.Type;

export const ListPredefinedAttributesRequest = ListNotificationsRequest;

export type ListPredefinedAttributesRequest =
  typeof ListPredefinedAttributesRequest.Type;

export const ListPromptsRequest = ListAnalyticsDataLakeDataSetsRequest;

export type ListPromptsRequest = typeof ListPromptsRequest.Type;

export const ListQueueEmailAddressesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QueueId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
    }),
);

export type ListQueueEmailAddressesRequest =
  typeof ListQueueEmailAddressesRequest.Type;

export const ListQueueQuickConnectsRequest = ListQueueEmailAddressesRequest;

export type ListQueueQuickConnectsRequest =
  typeof ListQueueQuickConnectsRequest.Type;

export const OutputTypeNotFoundException = InternalServiceException;

export type OutputTypeNotFoundException =
  typeof OutputTypeNotFoundException.Type;

export const ListReplicationFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      ResourceType: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
        ),
      ),
    }),
);

export type ListReplicationFindingsRequest =
  typeof ListReplicationFindingsRequest.Type;

export const ListRoutingProfileManualAssignmentQueuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RoutingProfileId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
    }),
  );

export type ListRoutingProfileManualAssignmentQueuesRequest =
  typeof ListRoutingProfileManualAssignmentQueuesRequest.Type;

export const ListRoutingProfileQueuesRequest =
  ListRoutingProfileManualAssignmentQueuesRequest;

export type ListRoutingProfileQueuesRequest =
  typeof ListRoutingProfileQueuesRequest.Type;

export const ListRoutingProfilesRequest = ListAnalyticsDataLakeDataSetsRequest;

export type ListRoutingProfilesRequest = typeof ListRoutingProfilesRequest.Type;

export const ListSecurityKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
  }),
);

export type ListSecurityKeysRequest = typeof ListSecurityKeysRequest.Type;

export const ListSecurityProfileAIAgentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityProfileId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListSecurityProfileAIAgentsRequest =
  typeof ListSecurityProfileAIAgentsRequest.Type;

export const ListSecurityProfileApplicationsRequest =
  ListSecurityProfileAIAgentsRequest;

export type ListSecurityProfileApplicationsRequest =
  typeof ListSecurityProfileApplicationsRequest.Type;

export const ListSecurityProfileFlowModulesRequest =
  ListSecurityProfileAIAgentsRequest;

export type ListSecurityProfileFlowModulesRequest =
  typeof ListSecurityProfileFlowModulesRequest.Type;

export const ListSecurityProfilePermissionsRequest =
  ListSecurityProfileAIAgentsRequest;

export type ListSecurityProfilePermissionsRequest =
  typeof ListSecurityProfilePermissionsRequest.Type;

export const ListSecurityProfilePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(500)),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListSecurityProfilePermissionsResponseContent =
  typeof ListSecurityProfilePermissionsResponseContent.Type;

export const ListSecurityProfilesRequest = ListAnalyticsDataLakeDataSetsRequest;

export type ListSecurityProfilesRequest =
  typeof ListSecurityProfilesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTestCasesRequest = ListAnalyticsDataLakeDataSetsRequest;

export type ListTestCasesRequest = typeof ListTestCasesRequest.Type;

export const ListTrafficDistributionGroupUsersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficDistributionGroupId: Schema_String.check(schemaPattern),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTrafficDistributionGroupUsersRequest =
  typeof ListTrafficDistributionGroupUsersRequest.Type;

export const ListTrafficDistributionGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(250),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type ListTrafficDistributionGroupsRequest =
  typeof ListTrafficDistributionGroupsRequest.Type;

export const ListUseCasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    IntegrationAssociationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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
  }),
);

export type ListUseCasesRequest = typeof ListUseCasesRequest.Type;

export const ListUserHierarchyGroupsRequest =
  ListAnalyticsDataLakeDataSetsRequest;

export type ListUserHierarchyGroupsRequest =
  typeof ListUserHierarchyGroupsRequest.Type;

export const ListUserNotificationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      UserId: Schema_String,
    }),
);

export type ListUserNotificationsRequest =
  typeof ListUserNotificationsRequest.Type;

export const ListUserProficienciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      UserId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
    }),
);

export type ListUserProficienciesRequest =
  typeof ListUserProficienciesRequest.Type;

export const ListUsersRequest = ListAnalyticsDataLakeDataSetsRequest;

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const ListViewVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_30,
    ),
    ViewId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_34,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_43,
        ),
      ),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListViewVersionsRequest = typeof ListViewVersionsRequest.Type;

export const ListWorkspaceMediaRequest = DeleteWorkspaceRequest;

export type ListWorkspaceMediaRequest = typeof ListWorkspaceMediaRequest.Type;

export const ListWorkspacePagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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
  }),
);

export type ListWorkspacePagesRequest = typeof ListWorkspacePagesRequest.Type;

export const ListWorkspacesRequest = ListNotificationsRequest;

export type ListWorkspacesRequest = typeof ListWorkspacesRequest.Type;

export const MonitorContactResponseContent = CreateContactResponseContent;

export type MonitorContactResponseContent =
  typeof MonitorContactResponseContent.Type;

export const PauseContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type PauseContactRequest = typeof PauseContactRequest.Type;

export const PutUserStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserId: Schema_String,
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    AgentStatusId: Schema_String,
  }),
);

export type PutUserStatusRequest = typeof PutUserStatusRequest.Type;

export const ReleasePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumberId: Schema_String,
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type ReleasePhoneNumberRequest = typeof ReleasePhoneNumberRequest.Type;

export const ReplicateInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_26,
    ),
    ReplicaRegion: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(31),
      schemaPattern_12,
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    ReplicaAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(45),
          schemaPattern_19,
        ),
      ),
    ),
  }),
);

export type ReplicateInstanceRequest = typeof ReplicateInstanceRequest.Type;

export const ReplicateInstanceResponseContent = CreateInstanceResponseContent;

export type ReplicateInstanceResponseContent =
  typeof ReplicateInstanceResponseContent.Type;

export const ResumeContactRequest = PauseContactRequest;

export type ResumeContactRequest = typeof ResumeContactRequest.Type;

export const InvalidActiveRegionException = InternalServiceException;

export type InvalidActiveRegionException =
  typeof InvalidActiveRegionException.Type;

export const MaximumResultReturnedException = InternalServiceException;

export type MaximumResultReturnedException =
  typeof MaximumResultReturnedException.Type;

export const SendChatIntegrationEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InitialContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      NewChatCreated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type SendChatIntegrationEventResponseContent =
  typeof SendChatIntegrationEventResponseContent.Type;

export const StartAssistantContactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ParticipantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ParticipantToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      ContinuedFromContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
  );

export type StartAssistantContactResponseContent =
  typeof StartAssistantContactResponseContent.Type;

export const StartContactConversationalAnalyticsJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      ContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
  );

export type StartContactConversationalAnalyticsJobResponseContent =
  typeof StartContactConversationalAnalyticsJobResponseContent.Type;

export const StartContactEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      EvaluationArn: Schema_String,
    }),
  );

export type StartContactEvaluationResponseContent =
  typeof StartContactEvaluationResponseContent.Type;

export const StartContactStreamingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StreamingId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
  );

export type StartContactStreamingResponseContent =
  typeof StartContactStreamingResponseContent.Type;

export const StartEmailContactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
  );

export type StartEmailContactResponseContent =
  typeof StartEmailContactResponseContent.Type;

export const StartEvaluationFormValidationRequest =
  ActivateEvaluationFormRequest;

export type StartEvaluationFormValidationRequest =
  typeof StartEvaluationFormValidationRequest.Type;

export const StartEvaluationFormValidationResponseContent =
  ActivateEvaluationFormResponseContent;

export type StartEvaluationFormValidationResponseContent =
  typeof StartEvaluationFormValidationResponseContent.Type;

export const StartOutboundChatContactResponseContent =
  StartEmailContactResponseContent;

export type StartOutboundChatContactResponseContent =
  typeof StartOutboundChatContactResponseContent.Type;

export const StartOutboundEmailContactResponseContent =
  StartEmailContactResponseContent;

export type StartOutboundEmailContactResponseContent =
  typeof StartOutboundEmailContactResponseContent.Type;

export const StartOutboundVoiceContactResponseContent =
  StartEmailContactResponseContent;

export type StartOutboundVoiceContactResponseContent =
  typeof StartOutboundVoiceContactResponseContent.Type;

export const DestinationNotAllowedException = InternalServiceException;

export type DestinationNotAllowedException =
  typeof DestinationNotAllowedException.Type;

export const OutboundContactNotPermittedException = InternalServiceException;

export type OutboundContactNotPermittedException =
  typeof OutboundContactNotPermittedException.Type;

export const StartScreenSharingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type StartScreenSharingRequest = typeof StartScreenSharingRequest.Type;

export const StartTaskContactResponseContent = StartEmailContactResponseContent;

export type StartTaskContactResponseContent =
  typeof StartTaskContactResponseContent.Type;

export const StartTestCaseExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      TestCaseId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type StartTestCaseExecutionRequest =
  typeof StartTestCaseExecutionRequest.Type;

export const ContactNotFoundException = InternalServiceException;

export type ContactNotFoundException = typeof ContactNotFoundException.Type;

export const StopContactMediaProcessingRequest =
  StartContactConversationalAnalyticsJobResponseContent;

export type StopContactMediaProcessingRequest =
  typeof StopContactMediaProcessingRequest.Type;

export const StopContactStreamingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      StreamingId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
);

export type StopContactStreamingRequest =
  typeof StopContactStreamingRequest.Type;

export const StopTestCaseExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      TestCaseExecutionId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      TestCaseId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type StopTestCaseExecutionRequest =
  typeof StopTestCaseExecutionRequest.Type;

export const SubmitContactEvaluationResponseContent =
  StartContactEvaluationResponseContent;

export type SubmitContactEvaluationResponseContent =
  typeof SubmitContactEvaluationResponseContent.Type;

export const TransferContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    QueueId: optionalKey(optionalRestJsonMember(Schema_String)),
    UserId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    ContactFlowId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type TransferContactRequest = typeof TransferContactRequest.Type;

export const TransferContactResponseContent = CreateContactResponseContent;

export type TransferContactResponseContent =
  typeof TransferContactResponseContent.Type;

export const UntagContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_44,
      ),
    ).check(isMinLength(1), isMaxLength(6)),
  }),
);

export type UntagContactRequest = typeof UntagContactRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_45,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAuthenticationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthenticationProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
      ),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
        ),
      ),
      AllowedIps: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(2),
              isMaxCodePoints(50),
              schemaPattern_46,
            ),
          ),
        ),
      ),
      BlockedIps: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(2),
              isMaxCodePoints(50),
              schemaPattern_46,
            ),
          ),
        ),
      ),
      PeriodicSessionDuration: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(10).annotate({
              expected: "a value greater than or equal to 10",
            }),
            isLessThanOrEqualTo(60).annotate({
              expected: "a value less than or equal to 60",
            }),
          ),
        ),
      ),
      SessionInactivityDuration: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            isLessThanOrEqualTo(720).annotate({
              expected: "a value less than or equal to 720",
            }),
          ),
        ),
      ),
      SessionInactivityHandlingEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpdateAuthenticationProfileRequest =
  typeof UpdateAuthenticationProfileRequest.Type;

export const UpdateContactEvaluationResponseContent =
  StartContactEvaluationResponseContent;

export type UpdateContactEvaluationResponseContent =
  typeof UpdateContactEvaluationResponseContent.Type;

export const UpdateContactFlowAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      ContactFlowId: Schema_String,
      AliasId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowVersion: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
);

export type UpdateContactFlowAliasRequest =
  typeof UpdateContactFlowAliasRequest.Type;

export const UpdateContactFlowContentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      Content: Schema_String,
    }),
);

export type UpdateContactFlowContentRequest =
  typeof UpdateContactFlowContentRequest.Type;

export const UpdateContactFlowModuleAliasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_9,
      ),
      ContactFlowModuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      AliasId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_10,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_10,
          ),
        ),
      ),
      ContactFlowModuleVersion: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type UpdateContactFlowModuleAliasRequest =
  typeof UpdateContactFlowModuleAliasRequest.Type;

export const UpdateContactFlowModuleContentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowModuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      Content: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256000)),
        ),
      ),
      Settings: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateContactFlowModuleContentRequest =
  typeof UpdateContactFlowModuleContentRequest.Type;

export const UpdateContactFlowNameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateContactFlowNameRequest =
  typeof UpdateContactFlowNameRequest.Type;

export const UpdateContactScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ScheduledTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type UpdateContactScheduleRequest =
  typeof UpdateContactScheduleRequest.Type;

export const UpdateContactTaskTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      TaskTemplateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }),
  );

export type UpdateContactTaskTemplateRequest =
  typeof UpdateContactTaskTemplateRequest.Type;

export const UpdateCrossRegionRoutingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_26,
      ),
      IsolatedAll: Schema_Boolean.annotate({ default: false }),
    }),
);

export type UpdateCrossRegionRoutingRequest =
  typeof UpdateCrossRegionRoutingRequest.Type;

export const UpdateEmailAddressMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EmailAddressId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
          ),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type UpdateEmailAddressMetadataRequest =
  typeof UpdateEmailAddressMetadataRequest.Type;

export const UpdateEmailAddressMetadataResponseContent =
  CreateEmailAddressResponseContent;

export type UpdateEmailAddressMetadataResponseContent =
  typeof UpdateEmailAddressMetadataResponseContent.Type;

export const UpdateEvaluationFormResponseContent =
  ActivateEvaluationFormResponseContent;

export type UpdateEvaluationFormResponseContent =
  typeof UpdateEvaluationFormResponseContent.Type;

export const UpdateMetricMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      MetricId: Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type UpdateMetricMetadataRequest =
  typeof UpdateMetricMetadataRequest.Type;

export const UpdateOutboundEmailContactMessageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }),
  );

export type UpdateOutboundEmailContactMessageResponseContent =
  typeof UpdateOutboundEmailContactMessageResponseContent.Type;

export const UpdateParticipantAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      State: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Code: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
          ),
        ),
      ),
      Error: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_47,
          ),
        ),
      ),
      ErrorDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_47,
          ),
        ),
      ),
    }),
  );

export type UpdateParticipantAuthenticationRequest =
  typeof UpdateParticipantAuthenticationRequest.Type;

export const UpdatePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumberId: Schema_String,
    TargetArn: optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type UpdatePhoneNumberRequest = typeof UpdatePhoneNumberRequest.Type;

export const UpdatePhoneNumberResponseContent = ClaimPhoneNumberResponseContent;

export type UpdatePhoneNumberResponseContent =
  typeof UpdatePhoneNumberResponseContent.Type;

export const UpdatePhoneNumberMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PhoneNumberId: Schema_String,
      PhoneNumberDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type UpdatePhoneNumberMetadataRequest =
  typeof UpdatePhoneNumberMetadataRequest.Type;

export const UpdatePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    PromptId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
      ),
    ),
    S3Uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_22,
        ),
      ),
    ),
  }),
);

export type UpdatePromptRequest = typeof UpdatePromptRequest.Type;

export const UpdatePromptResponseContent = CreatePromptResponseContent;

export type UpdatePromptResponseContent =
  typeof UpdatePromptResponseContent.Type;

export const UpdateQueueHoursOfOperationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QueueId: Schema_String,
      HoursOfOperationId: Schema_String,
    }),
  );

export type UpdateQueueHoursOfOperationRequest =
  typeof UpdateQueueHoursOfOperationRequest.Type;

export const UpdateQueueMaxContactsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QueueId: Schema_String,
      MaxContacts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }),
);

export type UpdateQueueMaxContactsRequest =
  typeof UpdateQueueMaxContactsRequest.Type;

export const UpdateQueueNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    QueueId: Schema_String,
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
      ),
    ),
  }),
);

export type UpdateQueueNameRequest = typeof UpdateQueueNameRequest.Type;

export const UpdateQuickConnectNameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QuickConnectId: Schema_String,
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(250)),
        ),
      ),
    }),
);

export type UpdateQuickConnectNameRequest =
  typeof UpdateQuickConnectNameRequest.Type;

export const UpdateRoutingProfileDefaultOutboundQueueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RoutingProfileId: Schema_String,
      DefaultOutboundQueueId: Schema_String,
    }),
  );

export type UpdateRoutingProfileDefaultOutboundQueueRequest =
  typeof UpdateRoutingProfileDefaultOutboundQueueRequest.Type;

export const UpdateRoutingProfileNameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RoutingProfileId: Schema_String,
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
        ),
      ),
    }),
);

export type UpdateRoutingProfileNameRequest =
  typeof UpdateRoutingProfileNameRequest.Type;

export const UpdateUserHierarchyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HierarchyGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    UserId: Schema_String,
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }),
);

export type UpdateUserHierarchyRequest = typeof UpdateUserHierarchyRequest.Type;

export const UpdateUserHierarchyGroupNameRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String,
      HierarchyGroupId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
  );

export type UpdateUserHierarchyGroupNameRequest =
  typeof UpdateUserHierarchyGroupNameRequest.Type;

export const UpdateUserRoutingProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoutingProfileId: Schema_String,
      UserId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
);

export type UpdateUserRoutingProfileRequest =
  typeof UpdateUserRoutingProfileRequest.Type;

export const UpdateUserSecurityProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityProfileIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      UserId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
  );

export type UpdateUserSecurityProfilesRequest =
  typeof UpdateUserSecurityProfilesRequest.Type;

export const UpdateViewMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_30,
    ),
    ViewId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_34,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_33,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_32,
        ),
      ),
    ),
  }),
);

export type UpdateViewMetadataRequest = typeof UpdateViewMetadataRequest.Type;

export const UpdateWorkspaceMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_36,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_37,
          ),
        ),
      ),
      Title: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(127),
            schemaPattern_38,
          ),
        ),
      ),
    }),
);

export type UpdateWorkspaceMetadataRequest =
  typeof UpdateWorkspaceMetadataRequest.Type;

export const UpdateWorkspacePageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Page: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(25),
      schemaPattern_39,
    ),
    NewPage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(25),
          schemaPattern_39,
        ),
      ),
    ),
    ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Slug: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(63),
          schemaPattern_40,
        ),
      ),
    ),
    InputData: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }),
);

export type UpdateWorkspacePageRequest = typeof UpdateWorkspacePageRequest.Type;

export const AssociateLexBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    LexBot: LexBot,
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type AssociateLexBotRequest = typeof AssociateLexBotRequest.Type;

export const ListLexBotsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LexBots: optionalKey(optionalRestJsonMember(Schema_Array(LexBot))),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLexBotsResponseContent = typeof ListLexBotsResponseContent.Type;

export const AssociateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    LexBot: optionalKey(optionalRestJsonMember(LexBot)),
    LexV2Bot: optionalKey(optionalRestJsonMember(LexV2Bot)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type AssociateBotRequest = typeof AssociateBotRequest.Type;

export const DisassociateBotRequest = AssociateBotRequest;

export type DisassociateBotRequest = typeof DisassociateBotRequest.Type;

export const AssociateDefaultVocabularyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      LanguageCode: VocabularyLanguageCode,
      VocabularyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type AssociateDefaultVocabularyRequest =
  typeof AssociateDefaultVocabularyRequest.Type;

export const ListDefaultVocabulariesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      LanguageCode: optionalKey(optionalRestJsonMember(VocabularyLanguageCode)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(131070),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListDefaultVocabulariesRequest =
  typeof ListDefaultVocabulariesRequest.Type;

export const AssociateEmailAddressAliasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailAddressId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AliasConfiguration: AliasConfiguration,
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type AssociateEmailAddressAliasRequest =
  typeof AssociateEmailAddressAliasRequest.Type;

export const DisassociateEmailAddressAliasRequest =
  AssociateEmailAddressAliasRequest;

export type DisassociateEmailAddressAliasRequest =
  typeof DisassociateEmailAddressAliasRequest.Type;

export const AssociateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ResourceId: Schema_String,
    FlowId: Schema_String,
    ResourceType: FlowAssociationResourceType,
  }),
);

export type AssociateFlowRequest = typeof AssociateFlowRequest.Type;

export const DisassociateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ResourceId: Schema_String,
    ResourceType: FlowAssociationResourceType,
  }),
);

export type DisassociateFlowRequest = typeof DisassociateFlowRequest.Type;

export const GetFlowAssociationRequest = DisassociateFlowRequest;

export type GetFlowAssociationRequest = typeof GetFlowAssociationRequest.Type;

export const GetFlowAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      FlowId: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: optionalKey(
        optionalRestJsonMember(FlowAssociationResourceType),
      ),
    }),
  );

export type GetFlowAssociationResponseContent =
  typeof GetFlowAssociationResponseContent.Type;

export const AssociateHoursOfOperationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      HoursOfOperationId: Schema_String,
      ParentHoursOfOperationConfigs: Schema_Array(
        ParentHoursOfOperationConfig,
      ).check(isMinLength(0), isMaxLength(3)),
    }),
  );

export type AssociateHoursOfOperationsRequest =
  typeof AssociateHoursOfOperationsRequest.Type;

export const DescribeInstanceStorageConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AssociationId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ResourceType: InstanceStorageResourceType,
    }),
  );

export type DescribeInstanceStorageConfigRequest =
  typeof DescribeInstanceStorageConfigRequest.Type;

export const DisassociateInstanceStorageConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AssociationId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ResourceType: InstanceStorageResourceType,
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type DisassociateInstanceStorageConfigRequest =
  typeof DisassociateInstanceStorageConfigRequest.Type;

export const ListInstanceStorageConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ResourceType: InstanceStorageResourceType,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
    }),
  );

export type ListInstanceStorageConfigsRequest =
  typeof ListInstanceStorageConfigsRequest.Type;

export const AssociateQueueEmailAddressesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QueueId: Schema_String,
      EmailAddressesConfig: Schema_Array(EmailAddressConfig).check(
        isMinLength(1),
        isMaxLength(50),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type AssociateQueueEmailAddressesRequest =
  typeof AssociateQueueEmailAddressesRequest.Type;

export const ListEntitySecurityProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityProfiles: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SecurityProfileItem).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
    }),
  );

export type ListEntitySecurityProfilesResponseContent =
  typeof ListEntitySecurityProfilesResponseContent.Type;

export const AssociateSecurityProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      SecurityProfiles: Schema_Array(SecurityProfileItem).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      EntityType: EntityType,
      EntityArn: Schema_String.check(isMinLength(1)),
    }),
  );

export type AssociateSecurityProfilesRequest =
  typeof AssociateSecurityProfilesRequest.Type;

export const DisassociateSecurityProfilesRequest =
  AssociateSecurityProfilesRequest;

export type DisassociateSecurityProfilesRequest =
  typeof DisassociateSecurityProfilesRequest.Type;

export const ListEntitySecurityProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EntityType: EntityType,
      EntityArn: Schema_String.check(isMinLength(1)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MaxResults: optionalKey(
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
    }),
  );

export type ListEntitySecurityProfilesRequest =
  typeof ListEntitySecurityProfilesRequest.Type;

export const AssociateUserProficienciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      UserId: Schema_String,
      UserProficiencies: Schema_Array(UserProficiency),
    }),
  );

export type AssociateUserProficienciesRequest =
  typeof AssociateUserProficienciesRequest.Type;

export const ListUserProficienciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      UserProficiencyList: optionalKey(
        optionalRestJsonMember(Schema_Array(UserProficiency)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListUserProficienciesResponseContent =
  typeof ListUserProficienciesResponseContent.Type;

export const UpdateUserProficienciesRequest = AssociateUserProficienciesRequest;

export type UpdateUserProficienciesRequest =
  typeof UpdateUserProficienciesRequest.Type;

export const AssociateWorkspaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SuccessfulList: optionalKey(
        optionalRestJsonMember(Schema_Array(SuccessfulBatchAssociationSummary)),
      ),
      FailedList: optionalKey(
        optionalRestJsonMember(Schema_Array(FailedBatchAssociationSummary)),
      ),
    }),
  );

export type AssociateWorkspaceResponseContent =
  typeof AssociateWorkspaceResponseContent.Type;

export const DisassociateWorkspaceResponseContent =
  AssociateWorkspaceResponseContent;

export type DisassociateWorkspaceResponseContent =
  typeof DisassociateWorkspaceResponseContent.Type;

export const ListAnalyticsDataAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Results: optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsDataAssociationResult)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnalyticsDataAssociationsResponseContent =
  typeof ListAnalyticsDataAssociationsResponseContent.Type;

export const BatchAssociateAnalyticsDataSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Created: optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsDataAssociationResult)),
      ),
      Errors: optionalKey(optionalRestJsonMember(Schema_Array(ErrorResult))),
    }),
  );

export type BatchAssociateAnalyticsDataSetResponseContent =
  typeof BatchAssociateAnalyticsDataSetResponseContent.Type;

export const BatchDisassociateAnalyticsDataSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Deleted: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ),
        ),
      ),
      Errors: optionalKey(optionalRestJsonMember(Schema_Array(ErrorResult))),
    }),
  );

export type BatchDisassociateAnalyticsDataSetResponseContent =
  typeof BatchDisassociateAnalyticsDataSetResponseContent.Type;

export const BatchGetFlowAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ResourceIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(100),
      ),
      ResourceType: optionalKey(
        optionalRestJsonMember(ListFlowAssociationResourceType),
      ),
    }),
);

export type BatchGetFlowAssociationRequest =
  typeof BatchGetFlowAssociationRequest.Type;

export const ListFlowAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ResourceType: optionalKey(
        optionalRestJsonMember(ListFlowAssociationResourceType),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListFlowAssociationsRequest =
  typeof ListFlowAssociationsRequest.Type;

export const ClaimPhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetArn: optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    PhoneNumber: Schema_String.check(schemaPattern_2),
    PhoneNumberDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type ClaimPhoneNumberRequest = typeof ClaimPhoneNumberRequest.Type;

export const CreateEmailAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    EmailAddress: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_15,
    ),
    DisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type CreateEmailAddressRequest = typeof CreateEmailAddressRequest.Type;

export const CreatePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
      ),
    ),
    S3Uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2000),
      schemaPattern_22,
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreatePromptRequest = typeof CreatePromptRequest.Type;

export const CreateTrafficDistributionGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_25,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(250),
            schemaPattern_25,
          ),
        ),
      ),
      InstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern_26,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateTrafficDistributionGroupRequest =
  typeof CreateTrafficDistributionGroupRequest.Type;

export const CreateUserHierarchyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String,
      ParentGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateUserHierarchyGroupRequest =
  typeof CreateUserHierarchyGroupRequest.Type;

export const CreateVocabularyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    VocabularyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_23,
    ),
    LanguageCode: VocabularyLanguageCode,
    Content: Schema_String.check(isMinLength(1), isMaxCodePoints(60000)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateVocabularyRequest = typeof CreateVocabularyRequest.Type;

export const DescribeEmailAddressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailAddressId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      EmailAddressArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      EmailAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_15,
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      CreateTimestamp: optionalKey(optionalRestJsonMember(Schema_String)),
      ModifiedTimestamp: optionalKey(optionalRestJsonMember(Schema_String)),
      AliasConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AliasConfiguration).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type DescribeEmailAddressResponseContent =
  typeof DescribeEmailAddressResponseContent.Type;

export const ImportPhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    SourcePhoneNumberArn: Schema_String,
    PhoneNumberDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type ImportPhoneNumberRequest = typeof ImportPhoneNumberRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAgentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
      ),
    ),
    State: AgentStatusState,
    DisplayOrder: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAgentStatusRequest = typeof CreateAgentStatusRequest.Type;

export const UpdateAgentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    AgentStatusId: Schema_String,
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(250)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(AgentStatusState)),
    DisplayOrder: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    ResetOrderNumber: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type UpdateAgentStatusRequest = typeof UpdateAgentStatusRequest.Type;

export const UpdateAnalyticsDashboardMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(150),
        schemaPattern_6,
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(AnalyticsDashboardStatus)),
      OwnerId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(150),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type UpdateAnalyticsDashboardMetadataRequest =
  typeof UpdateAnalyticsDashboardMetadataRequest.Type;

export const UpdateAnalyticsWidgetMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      WidgetId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(150),
        schemaPattern_6,
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(AnalyticsWidgetStatus)),
    }),
  );

export type UpdateAnalyticsWidgetMetadataRequest =
  typeof UpdateAnalyticsWidgetMetadataRequest.Type;

export const CreateAttachedFileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    FileUseCaseType: FileUseCaseType,
    FileSourceUri: Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
    AssociatedResourceArn: Schema_String,
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAttachedFileRequest = typeof CreateAttachedFileRequest.Type;

export const CreateAttachedFileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileArn: optionalKey(optionalRestJsonMember(Schema_String)),
      FileId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      CreationTime: optionalKey(optionalRestJsonMember(Schema_String)),
      FileStatus: optionalKey(optionalRestJsonMember(FileStatusType)),
    }),
  );

export type CreateAttachedFileResponseContent =
  typeof CreateAttachedFileResponseContent.Type;

export const CreateAuthCodeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AuthCode: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      SessionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(36)),
        ),
      ),
      EntityType: optionalKey(optionalRestJsonMember(AuthCodeEntityType)),
      EntityId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type CreateAuthCodeResponseContent =
  typeof CreateAuthCodeResponseContent.Type;

export const GetContactAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Attributes: optionalKey(optionalRestJsonMember(Attributes)),
    }),
  );

export type GetContactAttributesResponseContent =
  typeof GetContactAttributesResponseContent.Type;

export const UpdateContactAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InitialContactId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Attributes: Attributes,
    }),
);

export type UpdateContactAttributesRequest =
  typeof UpdateContactAttributesRequest.Type;

export const ListContactFlowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactFlowTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContactFlowType).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListContactFlowsRequest = typeof ListContactFlowsRequest.Type;

export const CreateContactFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(isMinLength(1)),
    Type: ContactFlowType,
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    Content: Schema_String,
    Status: optionalKey(optionalRestJsonMember(ContactFlowStatus)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateContactFlowRequest = typeof CreateContactFlowRequest.Type;

export const InvalidContactFlowException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      problems: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProblemDetail).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
    }),
);

export type InvalidContactFlowException =
  typeof InvalidContactFlowException.Type;

export const InvalidContactFlowModuleException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Problems: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProblemDetail).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
    }),
  );

export type InvalidContactFlowModuleException =
  typeof InvalidContactFlowModuleException.Type;

export const InvalidTestCaseException = InvalidContactFlowModuleException;

export type InvalidTestCaseException = typeof InvalidTestCaseException.Type;

export const CreateContactFlowModuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_10,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_10,
          ),
        ),
      ),
      Content: Schema_String.check(isMinLength(1), isMaxCodePoints(256000)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Settings: optionalKey(optionalRestJsonMember(Schema_String)),
      ExternalInvocationConfiguration: optionalKey(
        optionalRestJsonMember(ExternalInvocationConfiguration),
      ),
    }),
);

export type CreateContactFlowModuleRequest =
  typeof CreateContactFlowModuleRequest.Type;

export const UpdateDataTableMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(250),
            schemaPattern_14,
          ),
        ),
      ),
      ValueLockLevel: DataTableLockLevel,
      TimeZone: Schema_String,
    }),
);

export type UpdateDataTableMetadataRequest =
  typeof UpdateDataTableMetadataRequest.Type;

export const CreateDataTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_13,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(250),
          schemaPattern_14,
        ),
      ),
    ),
    TimeZone: Schema_String,
    ValueLockLevel: DataTableLockLevel,
    Status: DataTableStatus,
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDataTableRequest = typeof CreateDataTableRequest.Type;

export const CreateDataTableResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Arn: Schema_String,
      LockVersion: DataTableLockVersion,
    }),
);

export type CreateDataTableResponseContent =
  typeof CreateDataTableResponseContent.Type;

export const CreateDataTableAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
      AttributeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      LockVersion: DataTableLockVersion,
    }),
  );

export type CreateDataTableAttributeResponseContent =
  typeof CreateDataTableAttributeResponseContent.Type;

export const DeleteDataTableAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LockVersion: DataTableLockVersion,
    }),
  );

export type DeleteDataTableAttributeResponseContent =
  typeof DeleteDataTableAttributeResponseContent.Type;

export const UpdateDataTableAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
      LockVersion: DataTableLockVersion,
    }),
  );

export type UpdateDataTableAttributeResponseContent =
  typeof UpdateDataTableAttributeResponseContent.Type;

export const UpdateDataTableMetadataResponseContent =
  DeleteDataTableAttributeResponseContent;

export type UpdateDataTableMetadataResponseContent =
  typeof UpdateDataTableMetadataResponseContent.Type;

export const UpdateDataTablePrimaryValuesResponseContent =
  DeleteDataTableAttributeResponseContent;

export type UpdateDataTablePrimaryValuesResponseContent =
  typeof UpdateDataTablePrimaryValuesResponseContent.Type;

export const CreateInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    IdentityManagementType: DirectoryType,
    InstanceAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(45),
          schemaPattern_19,
        ),
      ),
    ),
    DirectoryId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_20,
        ),
      ),
    ),
    InboundCallsEnabled: Schema_Boolean,
    OutboundCallsEnabled: Schema_Boolean,
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateInstanceRequest = typeof CreateInstanceRequest.Type;

export const ListIntegrationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      IntegrationType: optionalKey(optionalRestJsonMember(IntegrationType)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
      IntegrationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIntegrationAssociationsRequest =
  typeof ListIntegrationAssociationsRequest.Type;

export const CreateIntegrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      IntegrationType: IntegrationType,
      IntegrationArn: Schema_String,
      SourceApplicationUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
      SourceApplicationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_21,
          ),
        ),
      ),
      SourceType: optionalKey(optionalRestJsonMember(SourceType)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateIntegrationAssociationRequest =
  typeof CreateIntegrationAssociationRequest.Type;

export const CreateNotificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ExpiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Recipients: Schema_Array(Schema_String).check(
      isMinLength(0),
      isMaxLength(200),
    ),
    Priority: optionalKey(
      optionalRestJsonMember(ConfigurableNotificationPriority),
    ),
    Content: NotificationContent,
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    PredefinedNotificationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type CreateNotificationRequest = typeof CreateNotificationRequest.Type;

export const UpdateNotificationContentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NotificationId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Content: NotificationContent,
    }),
  );

export type UpdateNotificationContentRequest =
  typeof UpdateNotificationContentRequest.Type;

export const CreateParticipantResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ParticipantCredentials: optionalKey(
        optionalRestJsonMember(ParticipantTokenCredentials),
      ),
      ParticipantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
  );

export type CreateParticipantResponseContent =
  typeof CreateParticipantResponseContent.Type;

export const CreatePersistentContactAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      InitialContactId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      RehydrationType: RehydrationType,
      SourceContactId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type CreatePersistentContactAssociationRequest =
  typeof CreatePersistentContactAssociationRequest.Type;

export const CreatePredefinedAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Values: optionalKey(optionalRestJsonMember(PredefinedAttributeValues)),
      Purposes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      AttributeConfiguration: optionalKey(
        optionalRestJsonMember(InputPredefinedAttributeConfiguration),
      ),
    }),
  );

export type CreatePredefinedAttributeRequest =
  typeof CreatePredefinedAttributeRequest.Type;

export const UpdatePredefinedAttributeRequest =
  CreatePredefinedAttributeRequest;

export type UpdatePredefinedAttributeRequest =
  typeof UpdatePredefinedAttributeRequest.Type;

export const UpdateQueueOutboundCallerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QueueId: Schema_String,
      OutboundCallerConfig: OutboundCallerConfig,
    }),
  );

export type UpdateQueueOutboundCallerConfigRequest =
  typeof UpdateQueueOutboundCallerConfigRequest.Type;

export const CreateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
      ),
    ),
    OutboundCallerConfig: optionalKey(
      optionalRestJsonMember(OutboundCallerConfig),
    ),
    OutboundEmailConfig: optionalKey(
      optionalRestJsonMember(OutboundEmailConfig),
    ),
    HoursOfOperationId: Schema_String,
    MaxContacts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    QuickConnectIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    EmailAddressesConfig: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EmailAddressConfig).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateQueueRequest = typeof CreateQueueRequest.Type;

export const UpdateQueueOutboundEmailConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QueueId: Schema_String,
      OutboundEmailConfig: OutboundEmailConfig,
    }),
  );

export type UpdateQueueOutboundEmailConfigRequest =
  typeof UpdateQueueOutboundEmailConfigRequest.Type;

export const UpdateRoutingProfileAgentAvailabilityTimerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RoutingProfileId: Schema_String,
      AgentAvailabilityTimer: AgentAvailabilityTimer,
    }),
  );

export type UpdateRoutingProfileAgentAvailabilityTimerRequest =
  typeof UpdateRoutingProfileAgentAvailabilityTimerRequest.Type;

export const ListTaskTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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
    Status: optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type ListTaskTemplatesRequest = typeof ListTaskTemplatesRequest.Type;

export const DescribeTestCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_9,
    ),
    TestCaseId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
    Status: optionalKey(optionalRestJsonMember(TestCaseStatus)),
  }),
);

export type DescribeTestCaseRequest = typeof DescribeTestCaseRequest.Type;

export const CreateUseCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    IntegrationAssociationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    UseCaseType: UseCaseType,
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateUseCaseRequest = typeof CreateUseCaseRequest.Type;

export const UpdateUserIdentityInfoRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdentityInfo: UserIdentityInfo,
      UserId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
);

export type UpdateUserIdentityInfoRequest =
  typeof UpdateUserIdentityInfoRequest.Type;

export const UpdateUserPhoneConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PhoneConfig: UserPhoneConfig,
      UserId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
);

export type UpdateUserPhoneConfigRequest =
  typeof UpdateUserPhoneConfigRequest.Type;

export const CreateViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_30,
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_31,
        ),
      ),
    ),
    Status: ViewStatus,
    Content: ViewInputContent,
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_32,
        ),
      ),
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_33,
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateViewRequest = typeof CreateViewRequest.Type;

export const UpdateViewContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_30,
    ),
    ViewId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_34,
    ),
    Status: ViewStatus,
    Content: ViewInputContent,
  }),
);

export type UpdateViewContentRequest = typeof UpdateViewContentRequest.Type;

export const ResourceInUseException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(optionalRestJsonMember(ResourceType)),
    ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const CreateVocabularyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyArn: Schema_String,
      VocabularyId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      State: VocabularyState,
    }),
);

export type CreateVocabularyResponseContent =
  typeof CreateVocabularyResponseContent.Type;

export const DeleteVocabularyResponseContent = CreateVocabularyResponseContent;

export type DeleteVocabularyResponseContent =
  typeof DeleteVocabularyResponseContent.Type;

export const SearchVocabulariesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(131070),
          schemaPattern_10,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(VocabularyState)),
    NameStartsWith: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(140),
          schemaPattern_23,
        ),
      ),
    ),
    LanguageCode: optionalKey(optionalRestJsonMember(VocabularyLanguageCode)),
  }),
);

export type SearchVocabulariesRequest = typeof SearchVocabulariesRequest.Type;

export const DeleteAllEntitySessionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EntityId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_7,
      ),
      EntityType: SessionEntityType,
    }),
);

export type DeleteAllEntitySessionsRequest =
  typeof DeleteAllEntitySessionsRequest.Type;

export const DeleteContactDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ContactFields: Schema_Array(ContactField),
  }),
);

export type DeleteContactDataRequest = typeof DeleteContactDataRequest.Type;

export const DeleteWorkspaceMediaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      MediaType: MediaType,
    }),
);

export type DeleteWorkspaceMediaRequest =
  typeof DeleteWorkspaceMediaRequest.Type;

export const ImportWorkspaceMediaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      MediaType: MediaType,
      MediaSource: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(533333),
        schemaPattern_36,
      ),
    }),
);

export type ImportWorkspaceMediaRequest =
  typeof ImportWorkspaceMediaRequest.Type;

export const DescribeAttachedFilesConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AttachmentScope: AttachmentScope,
    }),
  );

export type DescribeAttachedFilesConfigurationRequest =
  typeof DescribeAttachedFilesConfigurationRequest.Type;

export const DescribeAuthenticationProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthenticationProfile: optionalKey(
        optionalRestJsonMember(AuthenticationProfile),
      ),
    }),
  );

export type DescribeAuthenticationProfileResponseContent =
  typeof DescribeAuthenticationProfileResponseContent.Type;

export const DescribeContactFlowAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowAlias: optionalKey(
        optionalRestJsonMember(ContactFlowAliasInfo),
      ),
    }),
  );

export type DescribeContactFlowAliasResponseContent =
  typeof DescribeContactFlowAliasResponseContent.Type;

export const DescribeContactFlowModuleAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowModuleAlias: optionalKey(
        optionalRestJsonMember(ContactFlowModuleAliasInfo),
      ),
    }),
  );

export type DescribeContactFlowModuleAliasResponseContent =
  typeof DescribeContactFlowModuleAliasResponseContent.Type;

export const DescribeInstanceAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AttributeType: InstanceAttributeType,
    }),
  );

export type DescribeInstanceAttributeRequest =
  typeof DescribeInstanceAttributeRequest.Type;

export const UpdateInstanceAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AttributeType: InstanceAttributeType,
      Value: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type UpdateInstanceAttributeRequest =
  typeof UpdateInstanceAttributeRequest.Type;

export const DisassociateUserProficienciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      UserId: Schema_String,
      UserProficiencies: Schema_Array(UserProficiencyDisassociate),
    }),
  );

export type DisassociateUserProficienciesRequest =
  typeof DisassociateUserProficienciesRequest.Type;

export const GetAttachedFileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    FileId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    UrlExpiryInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
    AssociatedResourceArn: Schema_String,
    UrlContentDisposition: optionalKey(
      optionalRestJsonMember(ContentDisposition),
    ),
  }),
);

export type GetAttachedFileRequest = typeof GetAttachedFileRequest.Type;

export const StartAttachedFileUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      FileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_41,
      ),
      FileSizeInBytes: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      UrlExpiryInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(5).annotate({
              expected: "a value greater than or equal to 5",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      FileUseCaseType: FileUseCaseType,
      AssociatedResourceArn: Schema_String,
      CreatedBy: optionalKey(optionalRestJsonMember(CreatedByInfo)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type StartAttachedFileUploadRequest =
  typeof StartAttachedFileUploadRequest.Type;

export const GetAttachedFileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FileArn: optionalKey(optionalRestJsonMember(Schema_String)),
      FileId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      CreationTime: optionalKey(optionalRestJsonMember(Schema_String)),
      FileStatus: optionalKey(optionalRestJsonMember(FileStatusType)),
      FileName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_41,
          ),
        ),
      ),
      FileSizeInBytes: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      AssociatedResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      FileUseCaseType: optionalKey(optionalRestJsonMember(FileUseCaseType)),
      CreatedBy: optionalKey(optionalRestJsonMember(CreatedByInfo)),
      DownloadUrlMetadata: optionalKey(
        optionalRestJsonMember(DownloadUrlMetadata),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetAttachedFileResponseContent =
  typeof GetAttachedFileResponseContent.Type;

export const GetFederationTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      UserArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Credentials: optionalKey(optionalRestJsonMember(Credentials)),
      SignInUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFederationTokenResponseContent =
  typeof GetFederationTokenResponseContent.Type;

export const ListTestCaseExecutionRecordsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      TestCaseId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      TestCaseExecutionId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      Status: optionalKey(optionalRestJsonMember(TestCaseExecutionStatus)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
    }),
  );

export type ListTestCaseExecutionRecordsRequest =
  typeof ListTestCaseExecutionRecordsRequest.Type;

export const ListTestCaseExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      TestCaseId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      TestCaseName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      EndTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(TestCaseExecutionStatus)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
    }),
);

export type ListTestCaseExecutionsRequest =
  typeof ListTestCaseExecutionsRequest.Type;

export const StartTestCaseExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TestCaseExecutionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      TestCaseId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(TestCaseExecutionStatus)),
    }),
  );

export type StartTestCaseExecutionResponseContent =
  typeof StartTestCaseExecutionResponseContent.Type;

export const GetTestCaseExecutionSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(TestCaseExecutionStatus)),
      ObservationSummary: optionalKey(
        optionalRestJsonMember(ObservationSummary),
      ),
    }),
  );

export type GetTestCaseExecutionSummaryResponseContent =
  typeof GetTestCaseExecutionSummaryResponseContent.Type;

export const ListAgentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    AgentStatusTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AgentStatusType).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
  }),
);

export type ListAgentStatusRequest = typeof ListAgentStatusRequest.Type;

export const ListAnalyticsDashboardsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Type: optionalKey(optionalRestJsonMember(AnalyticsDashboardType)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAnalyticsDashboardsRequest =
  typeof ListAnalyticsDashboardsRequest.Type;

export const ListAnalyticsDataLakeDataSetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Results: optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsDataSetsResult)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnalyticsDataLakeDataSetsResponseContent =
  typeof ListAnalyticsDataLakeDataSetsResponseContent.Type;

export const ListAnalyticsWidgetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Type: optionalKey(optionalRestJsonMember(AnalyticsWidgetType)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAnalyticsWidgetsRequest =
  typeof ListAnalyticsWidgetsRequest.Type;

export const ListAuthenticationProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthenticationProfileSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(AuthenticationProfileSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuthenticationProfilesResponseContent =
  typeof ListAuthenticationProfilesResponseContent.Type;

export const ListBotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    LexVersion: LexVersion,
  }),
);

export type ListBotsRequest = typeof ListBotsRequest.Type;

export const ListChildHoursOfOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ChildHoursOfOperationsSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperationsIdentifier)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListChildHoursOfOperationsResponseContent =
  typeof ListChildHoursOfOperationsResponseContent.Type;

export const ListContactFlowAliasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowAliasSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowAliasSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowAliasesResponseContent =
  typeof ListContactFlowAliasesResponseContent.Type;

export const ListContactFlowModuleAliasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowModuleAliasSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowModuleAliasSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowModuleAliasesResponseContent =
  typeof ListContactFlowModuleAliasesResponseContent.Type;

export const ListContactFlowModuleVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowModuleVersionSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowModuleVersionSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowModuleVersionsResponseContent =
  typeof ListContactFlowModuleVersionsResponseContent.Type;

export const ListContactFlowModulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      ContactFlowModuleState: optionalKey(
        optionalRestJsonMember(ContactFlowModuleState),
      ),
    }),
);

export type ListContactFlowModulesRequest =
  typeof ListContactFlowModulesRequest.Type;

export const UpdateContactFlowModuleMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowModuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_10,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_10,
          ),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(ContactFlowModuleState)),
    }),
  );

export type UpdateContactFlowModuleMetadataRequest =
  typeof UpdateContactFlowModuleMetadataRequest.Type;

export const ListContactFlowVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowVersionSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowVersionSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowVersionsResponseContent =
  typeof ListContactFlowVersionsResponseContent.Type;

export const ListContactReferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ReferenceTypes: Schema_Array(ReferenceType).check(
        isMinLength(0),
        isMaxLength(6),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactReferencesRequest =
  typeof ListContactReferencesRequest.Type;

export const ListDataTablePrimaryValuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      RecordIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
      ),
      PrimaryAttributeValues: optionalKey(
        optionalRestJsonMember(Schema_Array(PrimaryAttributeValueFilter)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListDataTablePrimaryValuesRequest =
  typeof ListDataTablePrimaryValuesRequest.Type;

export const ListDataTableValuesRequest = ListDataTablePrimaryValuesRequest;

export type ListDataTableValuesRequest = typeof ListDataTableValuesRequest.Type;

export const ListDataTablesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      DataTableSummaryList: Schema_Array(DataTableSummary),
    }),
);

export type ListDataTablesResponseContent =
  typeof ListDataTablesResponseContent.Type;

export const ListEvaluationFormAIVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactInteractionType: ContactInteractionType,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEvaluationFormAIVersionsRequest =
  typeof ListEvaluationFormAIVersionsRequest.Type;

export const ListEvaluationFormsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationFormSummaryList: Schema_Array(EvaluationFormSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEvaluationFormsResponseContent =
  typeof ListEvaluationFormsResponseContent.Type;

export const ListExtractionDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExtractionDefinitionSummaryList: Schema_Array(
        ExtractionDefinitionSummary,
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListExtractionDefinitionsResponseContent =
  typeof ListExtractionDefinitionsResponseContent.Type;

export const ListHoursOfOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HoursOfOperationSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListHoursOfOperationsResponseContent =
  typeof ListHoursOfOperationsResponseContent.Type;

export const ListMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Type: optionalKey(optionalRestJsonMember(MetricType)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMetricsRequest = typeof ListMetricsRequest.Type;

export const ListPhoneNumbersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    PhoneNumberTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhoneNumberType).check(isMinLength(0), isMaxLength(6)),
      ),
    ),
    PhoneNumberCountryCodes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhoneNumberCountryCode).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListPhoneNumbersRequest = typeof ListPhoneNumbersRequest.Type;

export const ListPhoneNumbersV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetArn: optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
      ),
    ),
    PhoneNumberCountryCodes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhoneNumberCountryCode).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
    PhoneNumberTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhoneNumberType).check(isMinLength(0), isMaxLength(6)),
      ),
    ),
    PhoneNumberPrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
    ),
  }),
);

export type ListPhoneNumbersV2Request = typeof ListPhoneNumbersV2Request.Type;

export const SearchAvailablePhoneNumbersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TargetArn: optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      PhoneNumberCountryCode: PhoneNumberCountryCode,
      PhoneNumberType: PhoneNumberType,
      PhoneNumberPrefix: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
        ),
      ),
    }),
  );

export type SearchAvailablePhoneNumbersRequest =
  typeof SearchAvailablePhoneNumbersRequest.Type;

export const ListPredefinedAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PredefinedAttributeSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(PredefinedAttributeSummary)),
      ),
    }),
  );

export type ListPredefinedAttributesResponseContent =
  typeof ListPredefinedAttributesResponseContent.Type;

export const ListPromptsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PromptSummaryList: optionalKey(
      optionalRestJsonMember(Schema_Array(PromptSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPromptsResponseContent = typeof ListPromptsResponseContent.Type;

export const ListQueueEmailAddressesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      EmailAddressMetadataList: optionalKey(
        optionalRestJsonMember(Schema_Array(EmailAddressSummary)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListQueueEmailAddressesResponseContent =
  typeof ListQueueEmailAddressesResponseContent.Type;

export const ListQueuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    QueueTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(QueueType).check(isMinLength(0), isMaxLength(2)),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListQueuesRequest = typeof ListQueuesRequest.Type;

export const ListQuickConnectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    QuickConnectTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuickConnectType).check(isMinLength(0), isMaxLength(4)),
      ),
    ),
  }),
);

export type ListQuickConnectsRequest = typeof ListQuickConnectsRequest.Type;

export const ListReplicationFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReplicationFindingsList: Schema_Array(ReplicationFinding),
      ApproximateDriftedResourceCounts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ApproximateDriftedResourceCount).check(
            isMinLength(1),
            isMaxLength(2),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
        ),
      ),
      ResourceReplicationStatuses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceReplicationStatus).check(
            isMinLength(1),
            isMaxLength(2),
          ),
        ),
      ),
    }),
  );

export type ListReplicationFindingsResponseContent =
  typeof ListReplicationFindingsResponseContent.Type;

export const ListRoutingProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoutingProfileSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfileSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRoutingProfilesResponseContent =
  typeof ListRoutingProfilesResponseContent.Type;

export const ListRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    PublishStatus: optionalKey(optionalRestJsonMember(RulePublishStatus)),
    EventSourceName: optionalKey(optionalRestJsonMember(EventSourceName)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRulesRequest = typeof ListRulesRequest.Type;

export const ListSecurityKeysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecurityKeys: optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityKey)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSecurityKeysResponseContent =
  typeof ListSecurityKeysResponseContent.Type;

export const ListTrafficDistributionGroupUsersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      TrafficDistributionGroupUserSummaryList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TrafficDistributionGroupUserSummary).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type ListTrafficDistributionGroupUsersResponseContent =
  typeof ListTrafficDistributionGroupUsersResponseContent.Type;

export const ListUserHierarchyGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserHierarchyGroupSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(HierarchyGroupSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListUserHierarchyGroupsResponseContent =
  typeof ListUserHierarchyGroupsResponseContent.Type;

export const ListUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserSummaryList: optionalKey(
      optionalRestJsonMember(Schema_Array(UserSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListUsersResponseContent = typeof ListUsersResponseContent.Type;

export const ListViewsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_30,
    ),
    Type: optionalKey(optionalRestJsonMember(ViewType)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_43,
        ),
      ),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListViewsRequest = typeof ListViewsRequest.Type;

export const ListWorkspacePagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      WorkspacePageList: Schema_Array(WorkspacePage),
    }),
  );

export type ListWorkspacePagesResponseContent =
  typeof ListWorkspacePagesResponseContent.Type;

export const ListWorkspacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      WorkspaceSummaryList: Schema_Array(WorkspaceSummary),
    }),
);

export type ListWorkspacesResponseContent =
  typeof ListWorkspacesResponseContent.Type;

export const MonitorContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    UserId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    AllowedMonitorCapabilities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MonitorCapability).check(isMinLength(0), isMaxLength(2)),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type MonitorContactRequest = typeof MonitorContactRequest.Type;

export const ResumeContactRecordingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      InitialContactId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      ContactRecordingType: optionalKey(
        optionalRestJsonMember(ContactRecordingType),
      ),
    }),
);

export type ResumeContactRecordingRequest =
  typeof ResumeContactRecordingRequest.Type;

export const StopContactRecordingRequest = ResumeContactRecordingRequest;

export type StopContactRecordingRequest =
  typeof StopContactRecordingRequest.Type;

export const SuspendContactRecordingRequest = ResumeContactRecordingRequest;

export type SuspendContactRecordingRequest =
  typeof SuspendContactRecordingRequest.Type;

export const SearchResourceTagsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(TagSet))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
    }),
  );

export type SearchResourceTagsResponseContent =
  typeof SearchResourceTagsResponseContent.Type;

export const SearchWorkspaceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      WorkspaceAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkspaceAssociationSearchSummary)),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchWorkspaceAssociationsResponseContent =
  typeof SearchWorkspaceAssociationsResponseContent.Type;

export const StartContactStreamingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ChatStreamingConfiguration: ChatStreamingConfiguration,
      ClientToken: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
    }),
);

export type StartContactStreamingRequest =
  typeof StartContactStreamingRequest.Type;

export const StartChatContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ParticipantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ParticipantToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      ContinuedFromContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ConnectionCredentials: optionalKey(
        optionalRestJsonMember(ConnectionCredentials),
      ),
      Websocket: optionalKey(optionalRestJsonMember(Websocket)),
      StreamingId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
    }),
);

export type StartChatContactResponseContent =
  typeof StartChatContactResponseContent.Type;

export const StartContactMediaProcessingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      ContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ProcessorArn: optionalKey(optionalRestJsonMember(Schema_String)),
      FailureMode: optionalKey(
        optionalRestJsonMember(ContactMediaProcessingFailureMode),
      ),
    }),
  );

export type StartContactMediaProcessingRequest =
  typeof StartContactMediaProcessingRequest.Type;

export const StopContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    DisconnectReason: optionalKey(optionalRestJsonMember(DisconnectReason)),
  }),
);

export type StopContactRequest = typeof StopContactRequest.Type;

export const TagContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Tags: ContactTagMap,
  }),
);

export type TagContactRequest = typeof TagContactRequest.Type;

export const UpdateContactFlowMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactFlowId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowState: optionalKey(optionalRestJsonMember(ContactFlowState)),
    }),
  );

export type UpdateContactFlowMetadataRequest =
  typeof UpdateContactFlowMetadataRequest.Type;

export const UpdateDataTablePrimaryValuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      PrimaryValues: Schema_Array(PrimaryValue),
      NewPrimaryValues: Schema_Array(PrimaryValue),
      LockVersion: DataTableLockVersion,
    }),
  );

export type UpdateDataTablePrimaryValuesRequest =
  typeof UpdateDataTablePrimaryValuesRequest.Type;

export const UpdateQueueStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    QueueId: Schema_String,
    Status: QueueStatus,
  }),
);

export type UpdateQueueStatusRequest = typeof UpdateQueueStatusRequest.Type;

export const UpdateUserNotificationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NotificationId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      UserId: Schema_String,
      Status: NotificationStatus,
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type UpdateUserNotificationStatusRequest =
  typeof UpdateUserNotificationStatusRequest.Type;

export const UpdateWorkspaceVisibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Visibility: Visibility,
    }),
  );

export type UpdateWorkspaceVisibilityRequest =
  typeof UpdateWorkspaceVisibilityRequest.Type;

export const ListBotsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LexBots: optionalKey(optionalRestJsonMember(Schema_Array(LexBotConfig))),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBotsResponseContent = typeof ListBotsResponseContent.Type;

export const ListDefaultVocabulariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DefaultVocabularyList: Schema_Array(DefaultVocabulary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(131070),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListDefaultVocabulariesResponseContent =
  typeof ListDefaultVocabulariesResponseContent.Type;

export const SearchEmailAddressesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      EmailAddresses: optionalKey(
        optionalRestJsonMember(Schema_Array(EmailAddressMetadata)),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchEmailAddressesResponseContent =
  typeof SearchEmailAddressesResponseContent.Type;

export const BatchGetFlowAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FlowAssociationSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(FlowAssociationSummary)),
      ),
    }),
  );

export type BatchGetFlowAssociationResponseContent =
  typeof BatchGetFlowAssociationResponseContent.Type;

export const ListFlowAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FlowAssociationSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(FlowAssociationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFlowAssociationsResponseContent =
  typeof ListFlowAssociationsResponseContent.Type;

export const DescribePromptResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Prompt: optionalKey(optionalRestJsonMember(Prompt)),
    }),
);

export type DescribePromptResponseContent =
  typeof DescribePromptResponseContent.Type;

export const SearchPromptsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Prompts: optionalKey(optionalRestJsonMember(Schema_Array(Prompt))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchPromptsResponseContent =
  typeof SearchPromptsResponseContent.Type;

export const CreateAuthCodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Scope: AuthScope,
    MaxSessionDurationMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1440).annotate({
            expected: "a value greater than or equal to 1440",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    ),
    SessionInactivityDurationMinutes: Schema_Number.annotate({
      default: 0,
    }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(20160).annotate({
        expected: "a value less than or equal to 20160",
      }),
    ),
  }),
);

export type CreateAuthCodeRequest = typeof CreateAuthCodeRequest.Type;

export const DisassociateRoutingProfileQueuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RoutingProfileId: Schema_String,
      QueueReferences: optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfileQueueReference)),
      ),
      ManualAssignmentQueueReferences: optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfileQueueReference)),
      ),
    }),
  );

export type DisassociateRoutingProfileQueuesRequest =
  typeof DisassociateRoutingProfileQueuesRequest.Type;

export const ListRoutingProfileManualAssignmentQueuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RoutingProfileManualAssignmentQueueConfigSummaryList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileManualAssignmentQueueConfigSummary),
        ),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListRoutingProfileManualAssignmentQueuesResponseContent =
  typeof ListRoutingProfileManualAssignmentQueuesResponseContent.Type;

export const ListRoutingProfileQueuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RoutingProfileQueueConfigSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfileQueueConfigSummary)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListRoutingProfileQueuesResponseContent =
  typeof ListRoutingProfileQueuesResponseContent.Type;

export const ListAssociatedContactsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedContactSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAssociatedContactsResponseContent =
  typeof ListAssociatedContactsResponseContent.Type;

export const DescribeDataTableResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataTable: DataTable,
    }),
  );

export type DescribeDataTableResponseContent =
  typeof DescribeDataTableResponseContent.Type;

export const SearchDataTablesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataTables: optionalKey(optionalRestJsonMember(Schema_Array(DataTable))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchDataTablesResponseContent =
  typeof SearchDataTablesResponseContent.Type;

export const ListIntegrationAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationAssociationSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(IntegrationAssociationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIntegrationAssociationsResponseContent =
  typeof ListIntegrationAssociationsResponseContent.Type;

export const StartAssistantContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AiAgent: AiAgentInput,
      ParticipantDetails: ParticipantDetails,
      InitialMessage: optionalKey(optionalRestJsonMember(ChatMessage)),
      Attributes: optionalKey(optionalRestJsonMember(Attributes)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      PersistentChat: optionalKey(optionalRestJsonMember(PersistentChat)),
      RelatedContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
);

export type StartAssistantContactRequest =
  typeof StartAssistantContactRequest.Type;

export const ListTaskTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskTemplates: optionalKey(
        optionalRestJsonMember(Schema_Array(TaskTemplateMetadata)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTaskTemplatesResponseContent =
  typeof ListTaskTemplatesResponseContent.Type;

export const ListTestCasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TestCaseSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(TestCaseSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListTestCasesResponseContent =
  typeof ListTestCasesResponseContent.Type;

export const ListUseCasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UseCaseSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(UseCase)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListUseCasesResponseContent =
  typeof ListUseCasesResponseContent.Type;

export const DescribeVocabularyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Vocabulary: Vocabulary,
    }),
  );

export type DescribeVocabularyResponseContent =
  typeof DescribeVocabularyResponseContent.Type;

export const SearchVocabulariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VocabularySummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(VocabularySummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(131070),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type SearchVocabulariesResponseContent =
  typeof SearchVocabulariesResponseContent.Type;

export const ListWorkspaceMediaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Media: optionalKey(optionalRestJsonMember(Schema_Array(MediaItem))),
    }),
  );

export type ListWorkspaceMediaResponseContent =
  typeof ListWorkspaceMediaResponseContent.Type;

export const DescribeInstanceAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Attribute: optionalKey(optionalRestJsonMember(Attribute)),
    }),
  );

export type DescribeInstanceAttributeResponseContent =
  typeof DescribeInstanceAttributeResponseContent.Type;

export const ListInstanceAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Attributes: optionalKey(optionalRestJsonMember(Schema_Array(Attribute))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInstanceAttributesResponseContent =
  typeof ListInstanceAttributesResponseContent.Type;

export const BatchGetAttachedFileMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Files: optionalKey(optionalRestJsonMember(Schema_Array(AttachedFile))),
      Errors: optionalKey(
        optionalRestJsonMember(Schema_Array(AttachedFileError)),
      ),
    }),
  );

export type BatchGetAttachedFileMetadataResponseContent =
  typeof BatchGetAttachedFileMetadataResponseContent.Type;

export const ListTestCaseExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TestCaseExecutions: optionalKey(
        optionalRestJsonMember(Schema_Array(TestCaseExecution)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTestCaseExecutionsResponseContent =
  typeof ListTestCaseExecutionsResponseContent.Type;

export const DescribeAgentStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgentStatus: optionalKey(optionalRestJsonMember(AgentStatus)),
    }),
  );

export type DescribeAgentStatusResponseContent =
  typeof DescribeAgentStatusResponseContent.Type;

export const SearchAgentStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgentStatuses: optionalKey(
        optionalRestJsonMember(Schema_Array(AgentStatus)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchAgentStatusesResponseContent =
  typeof SearchAgentStatusesResponseContent.Type;

export const ListAgentStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      AgentStatusSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(AgentStatusSummary)),
      ),
    }),
  );

export type ListAgentStatusesResponseContent =
  typeof ListAgentStatusesResponseContent.Type;

export const ListAnalyticsDashboardsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DashboardSummaryList: Schema_Array(AnalyticsDashboardSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnalyticsDashboardsResponseContent =
  typeof ListAnalyticsDashboardsResponseContent.Type;

export const ListAnalyticsWidgetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WidgetSummaryList: Schema_Array(AnalyticsWidgetSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnalyticsWidgetsResponseContent =
  typeof ListAnalyticsWidgetsResponseContent.Type;

export const ListContactFlowModulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowModulesSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowModuleSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowModulesResponseContent =
  typeof ListContactFlowModulesResponseContent.Type;

export const ListMetricsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricSummaryList: Schema_Array(MetricSummary),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMetricsResponseContent = typeof ListMetricsResponseContent.Type;

export const ListPhoneNumbersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PhoneNumberSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPhoneNumbersResponseContent =
  typeof ListPhoneNumbersResponseContent.Type;

export const ListPhoneNumbersV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
        ),
      ),
      ListPhoneNumbersSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ListPhoneNumbersSummary)),
      ),
    }),
  );

export type ListPhoneNumbersV2ResponseContent =
  typeof ListPhoneNumbersV2ResponseContent.Type;

export const SearchAvailablePhoneNumbersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
        ),
      ),
      AvailableNumbersList: optionalKey(
        optionalRestJsonMember(Schema_Array(AvailableNumberSummary)),
      ),
    }),
  );

export type SearchAvailablePhoneNumbersResponseContent =
  typeof SearchAvailablePhoneNumbersResponseContent.Type;

export const ListQueuesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueSummaryList: optionalKey(
      optionalRestJsonMember(Schema_Array(QueueSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListQueuesResponseContent = typeof ListQueuesResponseContent.Type;

export const ListQueueQuickConnectsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      QuickConnectSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(QuickConnectSummary)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListQueueQuickConnectsResponseContent =
  typeof ListQueueQuickConnectsResponseContent.Type;

export const ListQuickConnectsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QuickConnectSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(QuickConnectSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListQuickConnectsResponseContent =
  typeof ListQuickConnectsResponseContent.Type;

export const ListViewVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ViewVersionSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ViewVersionSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_43,
          ),
        ),
      ),
    }),
);

export type ListViewVersionsResponseContent =
  typeof ListViewVersionsResponseContent.Type;

export const ListViewsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ViewsSummaryList: optionalKey(
      optionalRestJsonMember(Schema_Array(ViewSummary)),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_43,
        ),
      ),
    ),
  }),
);

export type ListViewsResponseContent = typeof ListViewsResponseContent.Type;

export const DescribeContactFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlow: optionalKey(optionalRestJsonMember(ContactFlow)),
    }),
  );

export type DescribeContactFlowResponseContent =
  typeof DescribeContactFlowResponseContent.Type;

export const SearchContactFlowsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlows: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlow)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchContactFlowsResponseContent =
  typeof SearchContactFlowsResponseContent.Type;

export const ListContactFlowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContactFlowSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactFlowsResponseContent =
  typeof ListContactFlowsResponseContent.Type;

export const BatchCreateDataTableValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Values: Schema_Array(DataTableValue).check(isMinLength(1)),
    }),
  );

export type BatchCreateDataTableValueRequest =
  typeof BatchCreateDataTableValueRequest.Type;

export const BatchUpdateDataTableValueRequest =
  BatchCreateDataTableValueRequest;

export type BatchUpdateDataTableValueRequest =
  typeof BatchUpdateDataTableValueRequest.Type;

export const BatchCreateDataTableValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: Schema_Array(BatchCreateDataTableValueSuccessResult),
      Failed: Schema_Array(BatchCreateDataTableValueFailureResult),
    }),
  );

export type BatchCreateDataTableValueResponseContent =
  typeof BatchCreateDataTableValueResponseContent.Type;

export const BatchDeleteDataTableValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Values: Schema_Array(DataTableDeleteValueIdentifier),
    }),
  );

export type BatchDeleteDataTableValueRequest =
  typeof BatchDeleteDataTableValueRequest.Type;

export const BatchDeleteDataTableValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: Schema_Array(BatchDeleteDataTableValueSuccessResult),
      Failed: Schema_Array(BatchDeleteDataTableValueFailureResult),
    }),
  );

export type BatchDeleteDataTableValueResponseContent =
  typeof BatchDeleteDataTableValueResponseContent.Type;

export const BatchDescribeDataTableValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Values: Schema_Array(DataTableValueIdentifier),
    }),
  );

export type BatchDescribeDataTableValueRequest =
  typeof BatchDescribeDataTableValueRequest.Type;

export const BatchUpdateDataTableValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: Schema_Array(BatchUpdateDataTableValueSuccessResult),
      Failed: Schema_Array(BatchUpdateDataTableValueFailureResult),
    }),
  );

export type BatchUpdateDataTableValueResponseContent =
  typeof BatchUpdateDataTableValueResponseContent.Type;

export const EvaluateDataTableValuesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Values: Schema_Array(DataTableValueEvaluationSet),
      TimeZone: optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
    }),
);

export type EvaluateDataTableValuesRequest =
  typeof EvaluateDataTableValuesRequest.Type;

export const EvaluateDataTableValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Values: Schema_Array(DataTableEvaluatedValue),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type EvaluateDataTableValuesResponseContent =
  typeof EvaluateDataTableValuesResponseContent.Type;

export const DescribeQueueResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Queue: optionalKey(optionalRestJsonMember(Queue)),
    }),
);

export type DescribeQueueResponseContent =
  typeof DescribeQueueResponseContent.Type;

export const SearchQueuesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Queues: optionalKey(optionalRestJsonMember(Schema_Array(Queue))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchQueuesResponseContent =
  typeof SearchQueuesResponseContent.Type;

export const SearchWorkspacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Workspaces: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkspaceSearchSummary)),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchWorkspacesResponseContent =
  typeof SearchWorkspacesResponseContent.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: optionalKey(optionalRestJsonMember(InvalidRequestExceptionReason)),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
      Reason: optionalKey(
        optionalRestJsonMember(ServiceQuotaExceededExceptionReason),
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const BatchDescribeDataTableValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: Schema_Array(BatchDescribeDataTableValueSuccessResult),
      Failed: Schema_Array(BatchDescribeDataTableValueFailureResult),
    }),
  );

export type BatchDescribeDataTableValueResponseContent =
  typeof BatchDescribeDataTableValueResponseContent.Type;

export const ListDataTablePrimaryValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PrimaryValuesList: Schema_Array(RecordPrimaryValue),
    }),
  );

export type ListDataTablePrimaryValuesResponseContent =
  typeof ListDataTablePrimaryValuesResponseContent.Type;

export const ListDataTableValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Values: Schema_Array(DataTableValueSummary),
    }),
  );

export type ListDataTableValuesResponseContent =
  typeof ListDataTableValuesResponseContent.Type;

export const BatchPutContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SuccessfulRequestList: optionalKey(
        optionalRestJsonMember(Schema_Array(SuccessfulRequest)),
      ),
      FailedRequestList: optionalKey(
        optionalRestJsonMember(Schema_Array(FailedRequest)),
      ),
    }),
);

export type BatchPutContactResponseContent =
  typeof BatchPutContactResponseContent.Type;

export const CreateDataTableAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
      ValueType: DataTableAttributeValueType,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(250),
            schemaPattern_14,
          ),
        ),
      ),
      Primary: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Validation: optionalKey(optionalRestJsonMember(Validation)),
    }),
);

export type CreateDataTableAttributeRequest =
  typeof CreateDataTableAttributeRequest.Type;

export const UpdateDataTableAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DataTableId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
      ValueType: DataTableAttributeValueType,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(250),
            schemaPattern_14,
          ),
        ),
      ),
      Primary: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Validation: optionalKey(optionalRestJsonMember(Validation)),
    }),
);

export type UpdateDataTableAttributeRequest =
  typeof UpdateDataTableAttributeRequest.Type;

export const CreateHoursOfOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
        ),
      ),
      TimeZone: Schema_String,
      Config: Schema_Array(HoursOfOperationConfig).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      ParentHoursOfOperationConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParentHoursOfOperationConfig).check(
            isMinLength(0),
            isMaxLength(3),
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateHoursOfOperationRequest =
  typeof CreateHoursOfOperationRequest.Type;

export const UpdateHoursOfOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      HoursOfOperationId: Schema_String,
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(250)),
        ),
      ),
      TimeZone: optionalKey(optionalRestJsonMember(Schema_String)),
      Config: optionalKey(
        optionalRestJsonMember(
          Schema_Array(HoursOfOperationConfig).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type UpdateHoursOfOperationRequest =
  typeof UpdateHoursOfOperationRequest.Type;

export const CreatePushNotificationRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      PinpointAppArn: Schema_String,
      DeviceToken: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      DeviceType: DeviceType,
      ContactConfiguration: ContactConfiguration,
    }),
  );

export type CreatePushNotificationRegistrationRequest =
  typeof CreatePushNotificationRegistrationRequest.Type;

export const CreateQuickConnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
      ),
    ),
    QuickConnectConfig: QuickConnectConfig,
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateQuickConnectRequest = typeof CreateQuickConnectRequest.Type;

export const UpdateQuickConnectConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      QuickConnectId: Schema_String,
      QuickConnectConfig: QuickConnectConfig,
    }),
);

export type UpdateQuickConnectConfigRequest =
  typeof UpdateQuickConnectConfigRequest.Type;

export const ListSecurityProfileApplicationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Applications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Application).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListSecurityProfileApplicationsResponseContent =
  typeof ListSecurityProfileApplicationsResponseContent.Type;

export const ListSecurityProfileFlowModulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AllowedFlowModules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FlowModule).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListSecurityProfileFlowModulesResponseContent =
  typeof ListSecurityProfileFlowModulesResponseContent.Type;

export const ListSecurityProfileAIAgentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AllowedAIAgents: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AIAgent).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type ListSecurityProfileAIAgentsResponseContent =
  typeof ListSecurityProfileAIAgentsResponseContent.Type;

export const PropertyValidationException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      PropertyList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PropertyValidationExceptionProperty),
        ),
      ),
    }),
);

export type PropertyValidationException =
  typeof PropertyValidationException.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Username: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Password: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_29),
      ),
    ),
    IdentityInfo: optionalKey(optionalRestJsonMember(UserIdentityInfo)),
    PhoneConfig: optionalKey(optionalRestJsonMember(UserPhoneConfig)),
    DirectoryUserId: optionalKey(optionalRestJsonMember(Schema_String)),
    SecurityProfileIds: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    RoutingProfileId: Schema_String,
    HierarchyGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    AutoAcceptConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(AutoAcceptConfig)),
    ),
    AfterContactWorkConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(AfterContactWorkConfigPerChannel)),
    ),
    PhoneNumberConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(PhoneNumberConfig)),
    ),
    PersistentConnectionConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(PersistentConnectionConfig)),
    ),
    VoiceEnhancementConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(VoiceEnhancementConfig)),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const UpdateUserConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoAcceptConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(AutoAcceptConfig)),
    ),
    AfterContactWorkConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(AfterContactWorkConfigPerChannel)),
    ),
    PhoneNumberConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(PhoneNumberConfig)),
    ),
    PersistentConnectionConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(PersistentConnectionConfig)),
    ),
    VoiceEnhancementConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(VoiceEnhancementConfig)),
    ),
    UserId: Schema_String,
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }),
);

export type UpdateUserConfigRequest = typeof UpdateUserConfigRequest.Type;

export const CreateViewResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    View: optionalKey(optionalRestJsonMember(View)),
  }),
);

export type CreateViewResponseContent = typeof CreateViewResponseContent.Type;

export const CreateViewVersionResponseContent = CreateViewResponseContent;

export type CreateViewVersionResponseContent =
  typeof CreateViewVersionResponseContent.Type;

export const DescribeViewResponseContent = CreateViewResponseContent;

export type DescribeViewResponseContent =
  typeof DescribeViewResponseContent.Type;

export const SearchViewsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Views: optionalKey(optionalRestJsonMember(Schema_Array(View))),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    ApproximateTotalCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type SearchViewsResponseContent = typeof SearchViewsResponseContent.Type;

export const UpdateViewContentResponseContent = CreateViewResponseContent;

export type UpdateViewContentResponseContent =
  typeof UpdateViewContentResponseContent.Type;

export const DescribeContactFlowModuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowModule: optionalKey(optionalRestJsonMember(ContactFlowModule)),
    }),
  );

export type DescribeContactFlowModuleResponseContent =
  typeof DescribeContactFlowModuleResponseContent.Type;

export const SearchContactFlowModulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactFlowModules: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowModule)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchContactFlowModulesResponseContent =
  typeof SearchContactFlowModulesResponseContent.Type;

export const ListEvaluationFormVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationFormVersionSummaryList: Schema_Array(
        EvaluationFormVersionSummary,
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEvaluationFormVersionsResponseContent =
  typeof ListEvaluationFormVersionsResponseContent.Type;

export const SearchEvaluationFormsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationFormSearchSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(EvaluationFormSearchSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchEvaluationFormsResponseContent =
  typeof SearchEvaluationFormsResponseContent.Type;

export const ListInstancesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInstancesResponseContent =
  typeof ListInstancesResponseContent.Type;

export const DescribeNotificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Notification: Notification,
    }),
  );

export type DescribeNotificationResponseContent =
  typeof DescribeNotificationResponseContent.Type;

export const ListNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      NotificationSummaryList: Schema_Array(Notification),
    }),
  );

export type ListNotificationsResponseContent =
  typeof ListNotificationsResponseContent.Type;

export const SearchNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Notifications: optionalKey(
        optionalRestJsonMember(Schema_Array(NotificationSearchSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchNotificationsResponseContent =
  typeof SearchNotificationsResponseContent.Type;

export const DescribePredefinedAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PredefinedAttribute: optionalKey(
        optionalRestJsonMember(PredefinedAttribute),
      ),
    }),
  );

export type DescribePredefinedAttributeResponseContent =
  typeof DescribePredefinedAttributeResponseContent.Type;

export const SearchPredefinedAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PredefinedAttributes: optionalKey(
        optionalRestJsonMember(Schema_Array(PredefinedAttribute)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchPredefinedAttributesResponseContent =
  typeof SearchPredefinedAttributesResponseContent.Type;

export const ListSecurityProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityProfileSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityProfileSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSecurityProfilesResponseContent =
  typeof ListSecurityProfilesResponseContent.Type;

export const SearchSecurityProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityProfiles: optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityProfileSearchSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchSecurityProfilesResponseContent =
  typeof SearchSecurityProfilesResponseContent.Type;

export const DescribeTrafficDistributionGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficDistributionGroup: optionalKey(
        optionalRestJsonMember(TrafficDistributionGroup),
      ),
    }),
  );

export type DescribeTrafficDistributionGroupResponseContent =
  typeof DescribeTrafficDistributionGroupResponseContent.Type;

export const ListTrafficDistributionGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      TrafficDistributionGroupSummaryList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TrafficDistributionGroupSummary).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type ListTrafficDistributionGroupsResponseContent =
  typeof ListTrafficDistributionGroupsResponseContent.Type;

export const DescribeUserHierarchyStructureResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HierarchyStructure: optionalKey(
        optionalRestJsonMember(HierarchyStructure),
      ),
    }),
  );

export type DescribeUserHierarchyStructureResponseContent =
  typeof DescribeUserHierarchyStructureResponseContent.Type;

export const GetContactMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_9,
    ),
    ContactId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_9,
    ),
    Metrics: Schema_Array(ContactMetricInfo).check(isMinLength(1)),
  }),
);

export type GetContactMetricsRequest = typeof GetContactMetricsRequest.Type;

export const GetContactMetricsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetricResults: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactMetricResult)),
      ),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetContactMetricsResponseContent =
  typeof GetContactMetricsResponseContent.Type;

export const GetCurrentMetricDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Filters: Filters,
      Groupings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Grouping).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      CurrentMetrics: Schema_Array(CurrentMetric),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
      SortCriteria: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CurrentMetricSortCriteria).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
    }),
);

export type GetCurrentMetricDataRequest =
  typeof GetCurrentMetricDataRequest.Type;

export const GetEvaluationFormValidationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: EvaluationFormValidationStatus,
      FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      EvaluationFormId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      StartedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Findings: optionalKey(
        optionalRestJsonMember(Schema_Array(EvaluationFormValidationFinding)),
      ),
    }),
  );

export type GetEvaluationFormValidationResponseContent =
  typeof GetEvaluationFormValidationResponseContent.Type;

export const GetTrafficDistributionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TelephonyConfig: optionalKey(optionalRestJsonMember(TelephonyConfig)),
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      Arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
      ),
      SignInConfig: optionalKey(optionalRestJsonMember(SignInConfig)),
      AgentConfig: optionalKey(optionalRestJsonMember(AgentConfig)),
      ChannelsConfig: optionalKey(optionalRestJsonMember(ChannelsConfig)),
      LastFailoverTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetTrafficDistributionResponseContent =
  typeof GetTrafficDistributionResponseContent.Type;

export const UpdateTrafficDistributionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(schemaPattern),
      TelephonyConfig: optionalKey(optionalRestJsonMember(TelephonyConfig)),
      SignInConfig: optionalKey(optionalRestJsonMember(SignInConfig)),
      AgentConfig: optionalKey(optionalRestJsonMember(AgentConfig)),
      ChannelsConfig: optionalKey(optionalRestJsonMember(ChannelsConfig)),
    }),
  );

export type UpdateTrafficDistributionRequest =
  typeof UpdateTrafficDistributionRequest.Type;

export const ListTestCaseExecutionRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExecutionRecords: optionalKey(
        optionalRestJsonMember(Schema_Array(ExecutionRecord)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
        ),
      ),
    }),
  );

export type ListTestCaseExecutionRecordsResponseContent =
  typeof ListTestCaseExecutionRecordsResponseContent.Type;

export const ListUserNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserNotifications: optionalKey(
        optionalRestJsonMember(Schema_Array(UserNotificationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListUserNotificationsResponseContent =
  typeof ListUserNotificationsResponseContent.Type;

export const SendChatIntegrationEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      DestinationId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Subtype: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Event: ChatEvent,
      NewSessionDetails: optionalKey(optionalRestJsonMember(NewSessionDetails)),
    }),
);

export type SendChatIntegrationEventRequest =
  typeof SendChatIntegrationEventRequest.Type;

export const StartAttachedFileUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileArn: optionalKey(optionalRestJsonMember(Schema_String)),
      FileId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      CreationTime: optionalKey(optionalRestJsonMember(Schema_String)),
      FileStatus: optionalKey(optionalRestJsonMember(FileStatusType)),
      CreatedBy: optionalKey(optionalRestJsonMember(CreatedByInfo)),
      UploadUrlMetadata: optionalKey(optionalRestJsonMember(UploadUrlMetadata)),
    }),
  );

export type StartAttachedFileUploadResponseContent =
  typeof StartAttachedFileUploadResponseContent.Type;

export const StartContactEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      EvaluationFormId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      ContactParticipant: optionalKey(
        optionalRestJsonMember(EvaluationContactParticipant),
      ),
      AutoEvaluationConfiguration: optionalKey(
        optionalRestJsonMember(AutoEvaluationConfiguration),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type StartContactEvaluationRequest =
  typeof StartContactEvaluationRequest.Type;

export const StartContactRecordingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      InitialContactId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      VoiceRecordingConfiguration: VoiceRecordingConfiguration,
    }),
);

export type StartContactRecordingRequest =
  typeof StartContactRecordingRequest.Type;

export const UpdateAttachedFilesConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AttachmentScope: AttachmentScope,
      MaximumSizeLimitInBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(104857600).annotate({
              expected: "a value less than or equal to 104857600",
            }),
          ),
        ),
      ),
      ExtensionConfiguration: optionalKey(
        optionalRestJsonMember(ExtensionConfiguration),
      ),
    }),
  );

export type UpdateAttachedFilesConfigurationRequest =
  typeof UpdateAttachedFilesConfigurationRequest.Type;

export const UpdateAttachedFilesConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AttachmentScope: AttachmentScope,
      MaximumSizeLimitInBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(104857600).annotate({
              expected: "a value less than or equal to 104857600",
            }),
          ),
        ),
      ),
      ExtensionConfiguration: optionalKey(
        optionalRestJsonMember(ExtensionConfiguration),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateAttachedFilesConfigurationResponseContent =
  typeof UpdateAttachedFilesConfigurationResponseContent.Type;

export const UpdateOutboundEmailContactMessageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      EmailMessage: UpdateOutboundEmailContent,
    }),
  );

export type UpdateOutboundEmailContactMessageRequest =
  typeof UpdateOutboundEmailContactMessageRequest.Type;

export const UpdateUserHierarchyStructureRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HierarchyStructure: HierarchyStructureUpdate,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }),
  );

export type UpdateUserHierarchyStructureRequest =
  typeof UpdateUserHierarchyStructureRequest.Type;

export const UpdateRoutingProfileQueuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RoutingProfileId: Schema_String,
      QueueConfigs: Schema_Array(RoutingProfileQueueConfig).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type UpdateRoutingProfileQueuesRequest =
  typeof UpdateRoutingProfileQueuesRequest.Type;

export const AssociateRoutingProfileQueuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RoutingProfileId: Schema_String,
      QueueConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileQueueConfig).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
      ManualAssignmentQueueConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileManualAssignmentQueueConfig).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type AssociateRoutingProfileQueuesRequest =
  typeof AssociateRoutingProfileQueuesRequest.Type;

export const DescribeUserHierarchyGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HierarchyGroup: optionalKey(optionalRestJsonMember(HierarchyGroup)),
    }),
  );

export type DescribeUserHierarchyGroupResponseContent =
  typeof DescribeUserHierarchyGroupResponseContent.Type;

export const SearchUserHierarchyGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserHierarchyGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(HierarchyGroup)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchUserHierarchyGroupsResponseContent =
  typeof SearchUserHierarchyGroupsResponseContent.Type;

export const DescribeDataTableAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Attribute: DataTableAttribute,
    }),
  );

export type DescribeDataTableAttributeResponseContent =
  typeof DescribeDataTableAttributeResponseContent.Type;

export const ListDataTableAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Attributes: Schema_Array(DataTableAttribute),
    }),
  );

export type ListDataTableAttributesResponseContent =
  typeof ListDataTableAttributesResponseContent.Type;

export const DescribeHoursOfOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HoursOfOperation: optionalKey(optionalRestJsonMember(HoursOfOperation)),
    }),
  );

export type DescribeHoursOfOperationResponseContent =
  typeof DescribeHoursOfOperationResponseContent.Type;

export const SearchHoursOfOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HoursOfOperations: optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperation)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchHoursOfOperationsResponseContent =
  typeof SearchHoursOfOperationsResponseContent.Type;

export const DescribeQuickConnectResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QuickConnect: optionalKey(optionalRestJsonMember(QuickConnect)),
    }),
  );

export type DescribeQuickConnectResponseContent =
  typeof DescribeQuickConnectResponseContent.Type;

export const SearchQuickConnectsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QuickConnects: optionalKey(
        optionalRestJsonMember(Schema_Array(QuickConnect)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchQuickConnectsResponseContent =
  typeof SearchQuickConnectsResponseContent.Type;

export const ListRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleSummaryList: Schema_Array(RuleSummary),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRulesResponseContent = typeof ListRulesResponseContent.Type;

export const CreateTaskTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    ContactFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    SelfAssignFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    ContactHooks: optionalKey(optionalRestJsonMember(TaskTemplateContactHooks)),
    Constraints: optionalKey(optionalRestJsonMember(TaskTemplateConstraints)),
    Defaults: optionalKey(optionalRestJsonMember(TaskTemplateDefaults)),
    Status: optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
    Fields: Schema_Array(TaskTemplateField),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type CreateTaskTemplateRequest = typeof CreateTaskTemplateRequest.Type;

export const GetTaskTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Arn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      ContactFlowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      SelfAssignFlowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      ContactHooks: optionalKey(
        optionalRestJsonMember(TaskTemplateContactHooks),
      ),
      Constraints: optionalKey(optionalRestJsonMember(TaskTemplateConstraints)),
      Defaults: optionalKey(optionalRestJsonMember(TaskTemplateDefaults)),
      Fields: optionalKey(
        optionalRestJsonMember(Schema_Array(TaskTemplateField)),
      ),
      Status: optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetTaskTemplateResponseContent =
  typeof GetTaskTemplateResponseContent.Type;

export const UpdateTaskTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskTemplateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    ContactFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    SelfAssignFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    ContactHooks: optionalKey(optionalRestJsonMember(TaskTemplateContactHooks)),
    Constraints: optionalKey(optionalRestJsonMember(TaskTemplateConstraints)),
    Defaults: optionalKey(optionalRestJsonMember(TaskTemplateDefaults)),
    Status: optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
    Fields: optionalKey(
      optionalRestJsonMember(Schema_Array(TaskTemplateField)),
    ),
  }),
);

export type UpdateTaskTemplateRequest = typeof UpdateTaskTemplateRequest.Type;

export const UpdateTaskTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      ContactFlowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      SelfAssignFlowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      ContactHooks: optionalKey(
        optionalRestJsonMember(TaskTemplateContactHooks),
      ),
      Constraints: optionalKey(optionalRestJsonMember(TaskTemplateConstraints)),
      Defaults: optionalKey(optionalRestJsonMember(TaskTemplateDefaults)),
      Fields: optionalKey(
        optionalRestJsonMember(Schema_Array(TaskTemplateField)),
      ),
      Status: optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateTaskTemplateResponseContent =
  typeof UpdateTaskTemplateResponseContent.Type;

export const DescribeUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      User: optionalKey(optionalRestJsonMember(User)),
    }),
);

export type DescribeUserResponseContent =
  typeof DescribeUserResponseContent.Type;

export const SearchUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Users: optionalKey(optionalRestJsonMember(Schema_Array(UserSearchSummary))),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    ApproximateTotalCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type SearchUsersResponseContent = typeof SearchUsersResponseContent.Type;

export const DescribeAttachedFilesConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachedFilesConfiguration: AttachedFilesConfiguration,
    }),
  );

export type DescribeAttachedFilesConfigurationResponseContent =
  typeof DescribeAttachedFilesConfigurationResponseContent.Type;

export const ListAttachedFilesConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachedFilesConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(AttachedFilesConfigurationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAttachedFilesConfigurationsResponseContent =
  typeof ListAttachedFilesConfigurationsResponseContent.Type;

export const ListContactReferencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReferenceSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ReferenceSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactReferencesResponseContent =
  typeof ListContactReferencesResponseContent.Type;

export const CreateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    RelatedContactId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Attributes: optionalKey(optionalRestJsonMember(Attributes)),
    References: optionalKey(optionalRestJsonMember(ContactReferences)),
    Channel: Channel,
    InitiationMethod: ContactInitiationMethod,
    ExpiryDurationInMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    UserInfo: optionalKey(optionalRestJsonMember(UserInfo)),
    InitiateAs: optionalKey(optionalRestJsonMember(InitiateAs)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    SegmentAttributes: optionalKey(optionalRestJsonMember(SegmentAttributes)),
    PreviousContactId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type CreateContactRequest = typeof CreateContactRequest.Type;

export const StartChatContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactFlowId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
    ),
    Attributes: optionalKey(optionalRestJsonMember(Attributes)),
    ParticipantDetails: ParticipantDetails,
    ParticipantConfiguration: optionalKey(
      optionalRestJsonMember(ParticipantConfiguration),
    ),
    InitialMessage: optionalKey(optionalRestJsonMember(ChatMessage)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    ChatDurationInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(10080).annotate({
            expected: "a value less than or equal to 10080",
          }),
        ),
      ),
    ),
    SupportedMessagingContentTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(100))),
      ),
    ),
    PersistentChat: optionalKey(optionalRestJsonMember(PersistentChat)),
    RelatedContactId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    SegmentAttributes: optionalKey(optionalRestJsonMember(SegmentAttributes)),
    CustomerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(128),
        ),
      ),
    ),
    DisconnectOnCustomerExit: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DisconnectOnCustomerExitParticipantType).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
    ConnectionTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConnectionType).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
    ChatStreamingConfiguration: optionalKey(
      optionalRestJsonMember(ChatStreamingConfiguration),
    ),
  }),
);

export type StartChatContactRequest = typeof StartChatContactRequest.Type;

export const StartOutboundChatContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceEndpoint: Endpoint,
      DestinationEndpoint: Endpoint,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      SegmentAttributes: SegmentAttributes,
      Attributes: optionalKey(optionalRestJsonMember(Attributes)),
      ContactFlowId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      ChatDurationInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(10080).annotate({
              expected: "a value less than or equal to 10080",
            }),
          ),
        ),
      ),
      ParticipantDetails: optionalKey(
        optionalRestJsonMember(ParticipantDetails),
      ),
      InitialSystemMessage: optionalKey(optionalRestJsonMember(ChatMessage)),
      InitialTemplatedSystemMessage: optionalKey(
        optionalRestJsonMember(TemplatedMessageConfig),
      ),
      RelatedContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      SupportedMessagingContentTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type StartOutboundChatContactRequest =
  typeof StartOutboundChatContactRequest.Type;

export const StartTaskContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    PreviousContactId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    ContactFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    Attributes: optionalKey(optionalRestJsonMember(Attributes)),
    Name: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(1024),
    ),
    References: optionalKey(optionalRestJsonMember(ContactReferences)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    ScheduledTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TaskTemplateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    QuickConnectId: optionalKey(optionalRestJsonMember(Schema_String)),
    RelatedContactId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    SegmentAttributes: optionalKey(optionalRestJsonMember(SegmentAttributes)),
    Attachments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TaskAttachment)
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(5)),
      ),
    ),
  }),
);

export type StartTaskContactRequest = typeof StartTaskContactRequest.Type;

export const UpdateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    References: optionalKey(optionalRestJsonMember(ContactReferences)),
    SegmentAttributes: optionalKey(optionalRestJsonMember(SegmentAttributes)),
    QueueInfo: optionalKey(optionalRestJsonMember(QueueInfoInput)),
    UserInfo: optionalKey(optionalRestJsonMember(UserInfo)),
    CustomerEndpoint: optionalKey(optionalRestJsonMember(Endpoint)),
    SystemEndpoint: optionalKey(optionalRestJsonMember(Endpoint)),
    AdditionalRecipients: optionalKey(
      optionalRestJsonMember(NullableAdditionalRecipients),
    ),
  }),
);

export type UpdateContactRequest = typeof UpdateContactRequest.Type;

export const ListContactEvaluationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationSummaryList: Schema_Array(EvaluationSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactEvaluationsResponseContent =
  typeof ListContactEvaluationsResponseContent.Type;

export const SearchContactEvaluationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationSearchSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(EvaluationSearchSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchContactEvaluationsResponseContent =
  typeof SearchContactEvaluationsResponseContent.Type;

export const CreateExtractionDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ExtractionConfiguration: ExtractionConfiguration,
      Display: optionalKey(optionalRestJsonMember(ExtractionDefinitionDisplay)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateExtractionDefinitionRequest =
  typeof CreateExtractionDefinitionRequest.Type;

export const UpdateExtractionDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      ExtractionDefinitionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ExtractionConfiguration: ExtractionConfiguration,
      Display: optionalKey(optionalRestJsonMember(ExtractionDefinitionDisplay)),
    }),
  );

export type UpdateExtractionDefinitionRequest =
  typeof UpdateExtractionDefinitionRequest.Type;

export const CreateHoursOfOperationOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      HoursOfOperationId: Schema_String,
      Name: Schema_String.check(schemaPattern_16),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      Config: Schema_Array(HoursOfOperationOverrideConfig).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      EffectiveFrom: Schema_String.check(schemaPattern_18),
      EffectiveTill: Schema_String.check(schemaPattern_18),
      RecurrenceConfig: optionalKey(optionalRestJsonMember(RecurrenceConfig)),
      OverrideType: optionalKey(optionalRestJsonMember(OverrideType)),
    }),
  );

export type CreateHoursOfOperationOverrideRequest =
  typeof CreateHoursOfOperationOverrideRequest.Type;

export const UpdateHoursOfOperationOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      HoursOfOperationId: Schema_String,
      HoursOfOperationOverrideId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(36),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      Config: optionalKey(
        optionalRestJsonMember(
          Schema_Array(HoursOfOperationOverrideConfig).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      EffectiveFrom: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      EffectiveTill: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      RecurrenceConfig: optionalKey(optionalRestJsonMember(RecurrenceConfig)),
      OverrideType: optionalKey(optionalRestJsonMember(OverrideType)),
    }),
  );

export type UpdateHoursOfOperationOverrideRequest =
  typeof UpdateHoursOfOperationOverrideRequest.Type;

export const CreateParticipantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    ParticipantDetails: ParticipantDetailsToAdd,
  }),
);

export type CreateParticipantRequest = typeof CreateParticipantRequest.Type;

export const StartWebRTCContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attributes: optionalKey(optionalRestJsonMember(Attributes)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    ContactFlowId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
    ),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    AllowedCapabilities: optionalKey(
      optionalRestJsonMember(AllowedCapabilities),
    ),
    ParticipantDetails: ParticipantDetails,
    RelatedContactId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    References: optionalKey(optionalRestJsonMember(ContactReferences)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    SegmentAttributes: optionalKey(optionalRestJsonMember(SegmentAttributes)),
  }),
);

export type StartWebRTCContactRequest = typeof StartWebRTCContactRequest.Type;

export const CreateTestCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_9,
    ),
    Name: Schema_String.check(isMinLength(1)),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    Content: Schema_String,
    EntryPoint: optionalKey(optionalRestJsonMember(TestCaseEntryPoint)),
    InitializationData: optionalKey(optionalRestJsonMember(Schema_String)),
    SyntheticCustomerConfiguration: optionalKey(
      optionalRestJsonMember(SyntheticCustomerConfiguration),
    ),
    Status: optionalKey(optionalRestJsonMember(TestCaseStatus)),
    TestCaseId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }),
);

export type CreateTestCaseRequest = typeof CreateTestCaseRequest.Type;

export const UpdateTestCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_9,
    ),
    TestCaseId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
    Content: optionalKey(optionalRestJsonMember(Schema_String)),
    EntryPoint: optionalKey(optionalRestJsonMember(TestCaseEntryPoint)),
    InitializationData: optionalKey(optionalRestJsonMember(Schema_String)),
    SyntheticCustomerConfiguration: optionalKey(
      optionalRestJsonMember(SyntheticCustomerConfiguration),
    ),
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(TestCaseStatus)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }),
);

export type UpdateTestCaseRequest = typeof UpdateTestCaseRequest.Type;

export const DescribeInstanceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Instance: optionalKey(optionalRestJsonMember(Instance)),
      ReplicationConfiguration: optionalKey(
        optionalRestJsonMember(ReplicationConfiguration),
      ),
    }),
);

export type DescribeInstanceResponseContent =
  typeof DescribeInstanceResponseContent.Type;

export const DescribePhoneNumberResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClaimedPhoneNumberSummary: optionalKey(
        optionalRestJsonMember(ClaimedPhoneNumberSummary),
      ),
    }),
  );

export type DescribePhoneNumberResponseContent =
  typeof DescribePhoneNumberResponseContent.Type;

export const GetCurrentUserDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Filters: UserDataFilters,
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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
  }),
);

export type GetCurrentUserDataRequest = typeof GetCurrentUserDataRequest.Type;

export const GetCurrentUserDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      UserDataList: optionalKey(optionalRestJsonMember(Schema_Array(UserData))),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetCurrentUserDataResponseContent =
  typeof GetCurrentUserDataResponseContent.Type;

export const GetEffectiveHoursOfOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EffectiveHoursOfOperationList: optionalKey(
        optionalRestJsonMember(Schema_Array(EffectiveHoursOfOperations)),
      ),
      EffectiveOverrideHoursList: optionalKey(
        optionalRestJsonMember(Schema_Array(EffectiveOverrideHours)),
      ),
      TimeZone: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetEffectiveHoursOfOperationsResponseContent =
  typeof GetEffectiveHoursOfOperationsResponseContent.Type;

export const GetMetricDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Filters: Filters,
    Groupings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Grouping).check(isMinLength(0), isMaxLength(2)),
      ),
    ),
    HistoricalMetrics: Schema_Array(HistoricalMetric),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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
  }),
);

export type GetMetricDataRequest = typeof GetMetricDataRequest.Type;

export const GetMetricDataV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Interval: optionalKey(optionalRestJsonMember(IntervalDetails)),
    Filters: Schema_Array(FilterV2).check(isMinLength(1), isMaxLength(5)),
    Groupings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(4)),
      ),
    ),
    Metrics: Schema_Array(MetricV2),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type GetMetricDataV2Request = typeof GetMetricDataV2Request.Type;

export const ListEvaluationFormAIVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AIVersionSummaries: Schema_Array(EvaluationFormAIVersionSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEvaluationFormAIVersionsResponseContent =
  typeof ListEvaluationFormAIVersionsResponseContent.Type;

export const SearchContactFlowModulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MaxResults: optionalKey(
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
      SearchFilter: optionalKey(
        optionalRestJsonMember(ContactFlowModuleSearchFilter),
      ),
      SearchCriteria: optionalKey(
        optionalRestJsonMember(ContactFlowModuleSearchCriteria),
      ),
    }),
);

export type SearchContactFlowModulesRequest =
  typeof SearchContactFlowModulesRequest.Type;

export const SearchEmailAddressesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      SearchCriteria: optionalKey(
        optionalRestJsonMember(EmailAddressSearchCriteria),
      ),
      SearchFilter: optionalKey(
        optionalRestJsonMember(EmailAddressSearchFilter),
      ),
    }),
);

export type SearchEmailAddressesRequest =
  typeof SearchEmailAddressesRequest.Type;

export const SearchHoursOfOperationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MaxResults: optionalKey(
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
      SearchFilter: optionalKey(
        optionalRestJsonMember(HoursOfOperationSearchFilter),
      ),
      SearchCriteria: optionalKey(
        optionalRestJsonMember(HoursOfOperationSearchCriteria),
      ),
    }),
);

export type SearchHoursOfOperationsRequest =
  typeof SearchHoursOfOperationsRequest.Type;

export const SearchPredefinedAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MaxResults: optionalKey(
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
      SearchCriteria: optionalKey(
        optionalRestJsonMember(PredefinedAttributeSearchCriteria),
      ),
    }),
  );

export type SearchPredefinedAttributesRequest =
  typeof SearchPredefinedAttributesRequest.Type;

export const SearchPromptsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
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
    SearchFilter: optionalKey(optionalRestJsonMember(PromptSearchFilter)),
    SearchCriteria: optionalKey(optionalRestJsonMember(PromptSearchCriteria)),
  }),
);

export type SearchPromptsRequest = typeof SearchPromptsRequest.Type;

export const SearchQueuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    SearchFilter: optionalKey(optionalRestJsonMember(QueueSearchFilter)),
    SearchCriteria: optionalKey(optionalRestJsonMember(QueueSearchCriteria)),
  }),
);

export type SearchQueuesRequest = typeof SearchQueuesRequest.Type;

export const SearchQuickConnectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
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
    SearchFilter: optionalKey(optionalRestJsonMember(QuickConnectSearchFilter)),
    SearchCriteria: optionalKey(
      optionalRestJsonMember(QuickConnectSearchCriteria),
    ),
  }),
);

export type SearchQuickConnectsRequest = typeof SearchQuickConnectsRequest.Type;

export const SearchRoutingProfilesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      SearchFilter: optionalKey(
        optionalRestJsonMember(RoutingProfileSearchFilter),
      ),
      SearchCriteria: optionalKey(
        optionalRestJsonMember(RoutingProfileSearchCriteria),
      ),
    }),
);

export type SearchRoutingProfilesRequest =
  typeof SearchRoutingProfilesRequest.Type;

export const SearchSecurityProfilesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MaxResults: optionalKey(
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
      SearchCriteria: optionalKey(
        optionalRestJsonMember(SecurityProfileSearchCriteria),
      ),
      SearchFilter: optionalKey(
        optionalRestJsonMember(SecurityProfilesSearchFilter),
      ),
    }),
);

export type SearchSecurityProfilesRequest =
  typeof SearchSecurityProfilesRequest.Type;

export const SearchTestCasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_9,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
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
    SearchFilter: optionalKey(optionalRestJsonMember(TestCaseSearchFilter)),
    SearchCriteria: optionalKey(optionalRestJsonMember(TestCaseSearchCriteria)),
  }),
);

export type SearchTestCasesRequest = typeof SearchTestCasesRequest.Type;

export const SearchResourceTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_9,
    ),
    ResourceTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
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
    SearchCriteria: optionalKey(
      optionalRestJsonMember(ResourceTagsSearchCriteria),
    ),
  }),
);

export type SearchResourceTagsRequest = typeof SearchResourceTagsRequest.Type;

export const SearchAnalyticsDashboardsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
      SearchFilter: optionalKey(
        optionalRestJsonMember(AnalyticsDashboardSearchFilter),
      ),
      SearchCriteria: optionalKey(
        optionalRestJsonMember(AnalyticsDashboardSearchCriteria),
      ),
    }),
  );

export type SearchAnalyticsDashboardsRequest =
  typeof SearchAnalyticsDashboardsRequest.Type;

export const SearchAnalyticsWidgetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
      SearchFilter: optionalKey(
        optionalRestJsonMember(AnalyticsWidgetSearchFilter),
      ),
      SearchCriteria: optionalKey(
        optionalRestJsonMember(AnalyticsWidgetSearchCriteria),
      ),
    }),
);

export type SearchAnalyticsWidgetsRequest =
  typeof SearchAnalyticsWidgetsRequest.Type;

export const SearchMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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
    SearchFilter: optionalKey(optionalRestJsonMember(MetricSearchFilter)),
    SearchCriteria: optionalKey(optionalRestJsonMember(MetricSearchCriteria)),
  }),
);

export type SearchMetricsRequest = typeof SearchMetricsRequest.Type;

export const SearchHoursOfOperationOverridesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MaxResults: optionalKey(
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
      SearchFilter: optionalKey(
        optionalRestJsonMember(HoursOfOperationSearchFilter),
      ),
      SearchCriteria: optionalKey(
        optionalRestJsonMember(HoursOfOperationOverrideSearchCriteria),
      ),
    }),
  );

export type SearchHoursOfOperationOverridesRequest =
  typeof SearchHoursOfOperationOverridesRequest.Type;

export const StartContactConversationalAnalyticsJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      AnalyticsModes: Schema_Array(AnalyticsMode),
      AnalyticsConfiguration: AnalyticsConfiguration,
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type StartContactConversationalAnalyticsJobRequest =
  typeof StartContactConversationalAnalyticsJobRequest.Type;

export const StartEmailContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    FromEmailAddress: EmailAddressInfo,
    DestinationEmailAddress: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(255), schemaPattern_15),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    References: optionalKey(optionalRestJsonMember(ContactReferences)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    EmailMessage: InboundEmailContent,
    AdditionalRecipients: optionalKey(
      optionalRestJsonMember(InboundAdditionalRecipients),
    ),
    Attachments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EmailAttachment)
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    ContactFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    RelatedContactId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Attributes: optionalKey(optionalRestJsonMember(Attributes)),
    SegmentAttributes: optionalKey(optionalRestJsonMember(SegmentAttributes)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type StartEmailContactRequest = typeof StartEmailContactRequest.Type;

export const SubmitContactEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EvaluationId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Answers: optionalKey(optionalRestJsonMember(EvaluationAnswersInputMap)),
      Notes: optionalKey(optionalRestJsonMember(EvaluationNotesMap)),
      SubmittedBy: optionalKey(optionalRestJsonMember(EvaluatorUserUnion)),
    }),
);

export type SubmitContactEvaluationRequest =
  typeof SubmitContactEvaluationRequest.Type;

export const UpdateContactEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EvaluationId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Answers: optionalKey(optionalRestJsonMember(EvaluationAnswersInputMap)),
      Notes: optionalKey(optionalRestJsonMember(EvaluationNotesMap)),
      UpdatedBy: optionalKey(optionalRestJsonMember(EvaluatorUserUnion)),
    }),
);

export type UpdateContactEvaluationRequest =
  typeof UpdateContactEvaluationRequest.Type;

export const SendOutboundEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    FromEmailAddress: EmailAddressInfo,
    DestinationEmailAddress: EmailAddressInfo,
    AdditionalRecipients: optionalKey(
      optionalRestJsonMember(OutboundAdditionalRecipients),
    ),
    EmailMessage: OutboundEmailContent,
    TrafficType: TrafficType,
    SourceCampaign: optionalKey(optionalRestJsonMember(SourceCampaign)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type SendOutboundEmailRequest = typeof SendOutboundEmailRequest.Type;

export const StartOutboundEmailContactRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      FromEmailAddress: optionalKey(optionalRestJsonMember(EmailAddressInfo)),
      DestinationEmailAddress: EmailAddressInfo,
      AdditionalRecipients: optionalKey(
        optionalRestJsonMember(OutboundAdditionalRecipients),
      ),
      EmailMessage: OutboundEmailContent,
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type StartOutboundEmailContactRequest =
  typeof StartOutboundEmailContactRequest.Type;

export const GetCurrentMetricDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MetricResults: optionalKey(
        optionalRestJsonMember(Schema_Array(CurrentMetricResult)),
      ),
      DataSnapshotTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetCurrentMetricDataResponseContent =
  typeof GetCurrentMetricDataResponseContent.Type;

export const GetMetricDataV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MetricResults: optionalKey(
        optionalRestJsonMember(Schema_Array(MetricResultV2)),
      ),
    }),
);

export type GetMetricDataV2ResponseContent =
  typeof GetMetricDataV2ResponseContent.Type;

export const DescribeExtractionDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExtractionDefinition: ExtractionDefinition,
    }),
  );

export type DescribeExtractionDefinitionResponseContent =
  typeof DescribeExtractionDefinitionResponseContent.Type;

export const DescribeHoursOfOperationOverrideResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HoursOfOperationOverride: optionalKey(
        optionalRestJsonMember(HoursOfOperationOverride),
      ),
    }),
  );

export type DescribeHoursOfOperationOverrideResponseContent =
  typeof DescribeHoursOfOperationOverrideResponseContent.Type;

export const ListHoursOfOperationOverridesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      HoursOfOperationOverrideList: optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperationOverride)),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type ListHoursOfOperationOverridesResponseContent =
  typeof ListHoursOfOperationOverridesResponseContent.Type;

export const SearchHoursOfOperationOverridesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HoursOfOperationOverrides: optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperationOverride)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchHoursOfOperationOverridesResponseContent =
  typeof SearchHoursOfOperationOverridesResponseContent.Type;

export const SearchRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Rules: Schema_Array(RuleSearchSummary),
    ApproximateTotalCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
  }),
);

export type SearchRulesResponseContent = typeof SearchRulesResponseContent.Type;

export const DescribeTestCaseResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TestCase: optionalKey(optionalRestJsonMember(TestCase)),
    }),
);

export type DescribeTestCaseResponseContent =
  typeof DescribeTestCaseResponseContent.Type;

export const SearchTestCasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TestCases: optionalKey(optionalRestJsonMember(Schema_Array(TestCase))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchTestCasesResponseContent =
  typeof SearchTestCasesResponseContent.Type;

export const ListRealtimeContactAnalysisSegmentsV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
        ),
      ),
      OutputType: RealTimeContactAnalysisOutputType,
      SegmentTypes: Schema_Array(RealTimeContactAnalysisSegmentType).check(
        isMinLength(0),
        isMaxLength(7),
      ),
      ListFilter: optionalKey(
        optionalRestJsonMember(RealTimeContactAnalysisSegmentsFilter),
      ),
    }),
  );

export type ListRealtimeContactAnalysisSegmentsV2Request =
  typeof ListRealtimeContactAnalysisSegmentsV2Request.Type;

export const SearchAgentStatusesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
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
    SearchFilter: optionalKey(optionalRestJsonMember(AgentStatusSearchFilter)),
    SearchCriteria: optionalKey(
      optionalRestJsonMember(AgentStatusSearchCriteria),
    ),
  }),
);

export type SearchAgentStatusesRequest = typeof SearchAgentStatusesRequest.Type;

export const SearchDataTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    SearchFilter: optionalKey(optionalRestJsonMember(DataTableSearchFilter)),
    SearchCriteria: optionalKey(
      optionalRestJsonMember(DataTableSearchCriteria),
    ),
  }),
);

export type SearchDataTablesRequest = typeof SearchDataTablesRequest.Type;

export const SearchEvaluationFormsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
      SearchCriteria: optionalKey(
        optionalRestJsonMember(EvaluationFormSearchCriteria),
      ),
      SearchFilter: optionalKey(
        optionalRestJsonMember(EvaluationFormSearchFilter),
      ),
    }),
);

export type SearchEvaluationFormsRequest =
  typeof SearchEvaluationFormsRequest.Type;

export const SearchNotificationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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
    SearchFilter: optionalKey(optionalRestJsonMember(NotificationSearchFilter)),
    SearchCriteria: optionalKey(
      optionalRestJsonMember(NotificationSearchCriteria),
    ),
  }),
);

export type SearchNotificationsRequest = typeof SearchNotificationsRequest.Type;

export const SearchUserHierarchyGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MaxResults: optionalKey(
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
      SearchFilter: optionalKey(
        optionalRestJsonMember(UserHierarchyGroupSearchFilter),
      ),
      SearchCriteria: optionalKey(
        optionalRestJsonMember(UserHierarchyGroupSearchCriteria),
      ),
    }),
  );

export type SearchUserHierarchyGroupsRequest =
  typeof SearchUserHierarchyGroupsRequest.Type;

export const SearchViewsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern_9,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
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
    SearchFilter: optionalKey(optionalRestJsonMember(ViewSearchFilter)),
    SearchCriteria: optionalKey(optionalRestJsonMember(ViewSearchCriteria)),
  }),
);

export type SearchViewsRequest = typeof SearchViewsRequest.Type;

export const SearchWorkspaceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      SearchFilter: optionalKey(
        optionalRestJsonMember(WorkspaceAssociationSearchFilter),
      ),
      SearchCriteria: optionalKey(
        optionalRestJsonMember(WorkspaceAssociationSearchCriteria),
      ),
    }),
  );

export type SearchWorkspaceAssociationsRequest =
  typeof SearchWorkspaceAssociationsRequest.Type;

export const SearchWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    SearchFilter: optionalKey(optionalRestJsonMember(WorkspaceSearchFilter)),
    SearchCriteria: optionalKey(
      optionalRestJsonMember(WorkspaceSearchCriteria),
    ),
  }),
);

export type SearchWorkspacesRequest = typeof SearchWorkspacesRequest.Type;

export const SearchRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    SearchCriteria: optionalKey(optionalRestJsonMember(RulesSearchCriteria)),
    SearchFilter: optionalKey(optionalRestJsonMember(RulesSearchFilter)),
  }),
);

export type SearchRulesRequest = typeof SearchRulesRequest.Type;

export const AssociateInstanceStorageConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ResourceType: InstanceStorageResourceType,
      StorageConfig: InstanceStorageConfig,
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type AssociateInstanceStorageConfigRequest =
  typeof AssociateInstanceStorageConfigRequest.Type;

export const DescribeInstanceStorageConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageConfig: optionalKey(optionalRestJsonMember(InstanceStorageConfig)),
    }),
  );

export type DescribeInstanceStorageConfigResponseContent =
  typeof DescribeInstanceStorageConfigResponseContent.Type;

export const ListInstanceStorageConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceStorageConfig)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInstanceStorageConfigsResponseContent =
  typeof ListInstanceStorageConfigsResponseContent.Type;

export const UpdateInstanceStorageConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AssociationId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ResourceType: InstanceStorageResourceType,
      StorageConfig: InstanceStorageConfig,
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type UpdateInstanceStorageConfigRequest =
  typeof UpdateInstanceStorageConfigRequest.Type;

export const CreateRoutingProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      Description: Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
      DefaultOutboundQueueId: Schema_String,
      QueueConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileQueueConfig).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
      ManualAssignmentQueueConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileManualAssignmentQueueConfig).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
      MediaConcurrencies: Schema_Array(MediaConcurrency),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      AgentAvailabilityTimer: optionalKey(
        optionalRestJsonMember(AgentAvailabilityTimer),
      ),
    }),
);

export type CreateRoutingProfileRequest =
  typeof CreateRoutingProfileRequest.Type;

export const UpdateRoutingProfileConcurrencyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      RoutingProfileId: Schema_String,
      MediaConcurrencies: Schema_Array(MediaConcurrency),
    }),
  );

export type UpdateRoutingProfileConcurrencyRequest =
  typeof UpdateRoutingProfileConcurrencyRequest.Type;

export const SendOutboundWebNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      BrowserId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      SessionId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      ExpiresAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Source: WebNotificationSource,
      Destination: WidgetDestination,
      Content: WebNotificationContent,
    }),
  );

export type SendOutboundWebNotificationRequest =
  typeof SendOutboundWebNotificationRequest.Type;

export const SearchContactFlowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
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
    SearchFilter: optionalKey(optionalRestJsonMember(ContactFlowSearchFilter)),
    SearchCriteria: optionalKey(
      optionalRestJsonMember(ContactFlowSearchCriteria),
    ),
  }),
);

export type SearchContactFlowsRequest = typeof SearchContactFlowsRequest.Type;

export const GetMetricDataResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MetricResults: optionalKey(
        optionalRestJsonMember(Schema_Array(HistoricalMetricResult)),
      ),
    }),
);

export type GetMetricDataResponseContent =
  typeof GetMetricDataResponseContent.Type;

export const SearchUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    SearchFilter: optionalKey(optionalRestJsonMember(UserSearchFilter)),
    SearchCriteria: optionalKey(optionalRestJsonMember(UserSearchCriteria)),
  }),
);

export type SearchUsersRequest = typeof SearchUsersRequest.Type;

export const DescribeRoutingProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoutingProfile: optionalKey(optionalRestJsonMember(RoutingProfile)),
    }),
  );

export type DescribeRoutingProfileResponseContent =
  typeof DescribeRoutingProfileResponseContent.Type;

export const SearchRoutingProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoutingProfiles: optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfile)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
        ),
      ),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchRoutingProfilesResponseContent =
  typeof SearchRoutingProfilesResponseContent.Type;

export const SearchContactEvaluationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
      SearchCriteria: optionalKey(
        optionalRestJsonMember(EvaluationSearchCriteria),
      ),
      SearchFilter: optionalKey(optionalRestJsonMember(EvaluationSearchFilter)),
    }),
);

export type SearchContactEvaluationsRequest =
  typeof SearchContactEvaluationsRequest.Type;

export const CreateMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    MetricCalculation: MetricCalculation,
    Unit: MetricUnit,
    Status: optionalKey(optionalRestJsonMember(MetricStatus)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    PositiveTrendIndicator: optionalKey(optionalRestJsonMember(TrendIndicator)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateMetricRequest = typeof CreateMetricRequest.Type;

export const UpdateMetricContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    MetricId: Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
    MetricCalculation: optionalKey(optionalRestJsonMember(MetricCalculation)),
    Unit: optionalKey(optionalRestJsonMember(MetricUnit)),
    PositiveTrendIndicator: optionalKey(optionalRestJsonMember(TrendIndicator)),
  }),
);

export type UpdateMetricContentRequest = typeof UpdateMetricContentRequest.Type;

export const CreateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
      schemaPattern_23,
    ),
    TriggerEventSource: RuleTriggerEventSource,
    Function: Schema_String,
    Actions: Schema_Array(RuleAction),
    PublishStatus: RulePublishStatus,
    PreEvaluationFilters: optionalKey(
      optionalRestJsonMember(PreEvaluationFilters),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRuleRequest = typeof CreateRuleRequest.Type;

export const UpdateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
      schemaPattern_23,
    ),
    Function: Schema_String,
    Actions: Schema_Array(RuleAction),
    PublishStatus: RulePublishStatus,
    PreEvaluationFilters: optionalKey(
      optionalRestJsonMember(PreEvaluationFilters),
    ),
  }),
);

export type UpdateRuleRequest = typeof UpdateRuleRequest.Type;

export const CreateSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecurityProfileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_24,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(250)),
        ),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(500)),
        ),
      ),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      AllowedAccessControlTags: optionalKey(
        optionalRestJsonMember(AllowedAccessControlTags),
      ),
      TagRestrictedResources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      Applications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Application).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      HierarchyRestrictedResources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
      ),
      AllowedAccessControlHierarchyGroupId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AllowedFlowModules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FlowModule).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      AllowedAIAgents: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AIAgent).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      GranularAccessControlConfiguration: optionalKey(
        optionalRestJsonMember(GranularAccessControlConfiguration),
      ),
    }),
);

export type CreateSecurityProfileRequest =
  typeof CreateSecurityProfileRequest.Type;

export const UpdateSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(250)),
        ),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(500)),
        ),
      ),
      SecurityProfileId: Schema_String,
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AllowedAccessControlTags: optionalKey(
        optionalRestJsonMember(AllowedAccessControlTags),
      ),
      TagRestrictedResources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      Applications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Application).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      HierarchyRestrictedResources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
      ),
      AllowedAccessControlHierarchyGroupId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AllowedFlowModules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FlowModule).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      AllowedAIAgents: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AIAgent).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      GranularAccessControlConfiguration: optionalKey(
        optionalRestJsonMember(GranularAccessControlConfiguration),
      ),
    }),
);

export type UpdateSecurityProfileRequest =
  typeof UpdateSecurityProfileRequest.Type;

export const CreateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_36,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_37,
        ),
      ),
    ),
    Theme: optionalKey(optionalRestJsonMember(WorkspaceTheme)),
    Title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(127),
          schemaPattern_38,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateWorkspaceRequest = typeof CreateWorkspaceRequest.Type;

export const UpdateWorkspaceThemeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      WorkspaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Theme: optionalKey(optionalRestJsonMember(WorkspaceTheme)),
    }),
);

export type UpdateWorkspaceThemeRequest =
  typeof UpdateWorkspaceThemeRequest.Type;

export const SearchContactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    TimeRange: SearchContactsTimeRange,
    SearchCriteria: optionalKey(optionalRestJsonMember(SearchCriteria)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
      ),
    ),
    Sort: optionalKey(optionalRestJsonMember(Sort)),
  }),
);

export type SearchContactsRequest = typeof SearchContactsRequest.Type;

export const StartOutboundVoiceContactRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      References: optionalKey(optionalRestJsonMember(ContactReferences)),
      RelatedContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      DestinationPhoneNumber: Schema_String.check(schemaPattern_2),
      ContactFlowId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      SourcePhoneNumber: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      QueueId: optionalKey(optionalRestJsonMember(Schema_String)),
      Attributes: optionalKey(optionalRestJsonMember(Attributes)),
      AnswerMachineDetectionConfig: optionalKey(
        optionalRestJsonMember(AnswerMachineDetectionConfig),
      ),
      CampaignId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      TrafficType: optionalKey(optionalRestJsonMember(TrafficType)),
      OutboundStrategy: optionalKey(optionalRestJsonMember(OutboundStrategy)),
      RingTimeoutInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            isLessThanOrEqualTo(60).annotate({
              expected: "a value less than or equal to 60",
            }),
          ),
        ),
      ),
    }),
  );

export type StartOutboundVoiceContactRequest =
  typeof StartOutboundVoiceContactRequest.Type;

export const StartWebRTCContactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectionData: optionalKey(optionalRestJsonMember(ConnectionData)),
      ContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ParticipantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ParticipantToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
    }),
  );

export type StartWebRTCContactResponseContent =
  typeof StartWebRTCContactResponseContent.Type;

export const UpdateParticipantRoleConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ChannelConfiguration: UpdateParticipantRoleConfigChannelInfo,
    }),
  );

export type UpdateParticipantRoleConfigRequest =
  typeof UpdateParticipantRoleConfigRequest.Type;

export const CreateAnalyticsWidgetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Status: AnalyticsWidgetStatus,
      Presentation: Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
      MetricConfiguration: AnalyticsWidgetMetricConfiguration,
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      TemplateType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      TemplateVersion: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type CreateAnalyticsWidgetRequest =
  typeof CreateAnalyticsWidgetRequest.Type;

export const UpdateAnalyticsWidgetContentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      WidgetId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(150),
        schemaPattern_6,
      ),
      Presentation: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
        ),
      ),
      MetricConfiguration: optionalKey(
        optionalRestJsonMember(AnalyticsWidgetMetricConfiguration),
      ),
      TemplateType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      TemplateVersion: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type UpdateAnalyticsWidgetContentRequest =
  typeof UpdateAnalyticsWidgetContentRequest.Type;

export const DescribeMetricResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Metric: MetricDefinition,
    }),
);

export type DescribeMetricResponseContent =
  typeof DescribeMetricResponseContent.Type;

export const SearchMetricsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Metrics: optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDefinition)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchMetricsResponseContent =
  typeof SearchMetricsResponseContent.Type;

export const DescribeRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Rule: Rule,
    }),
);

export type DescribeRuleResponseContent =
  typeof DescribeRuleResponseContent.Type;

export const DescribeSecurityProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityProfile: optionalKey(optionalRestJsonMember(SecurityProfile)),
    }),
  );

export type DescribeSecurityProfileResponseContent =
  typeof DescribeSecurityProfileResponseContent.Type;

export const DescribeWorkspaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Workspace: Workspace,
    }),
  );

export type DescribeWorkspaceResponseContent =
  typeof DescribeWorkspaceResponseContent.Type;

export const BatchPutContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ContactDataRequestList: Schema_Array(ContactDataRequest).check(
      isMinLength(1),
      isMaxLength(25),
    ),
  }),
);

export type BatchPutContactRequest = typeof BatchPutContactRequest.Type;

export const UpdateContactRoutingDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      QueueTimeAdjustmentSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      QueuePriority: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(9223372036854776000).annotate({
              expected: "a value less than or equal to 9223372036854776000",
            }),
          ),
        ),
      ),
      RoutingCriteria: optionalKey(
        optionalRestJsonMember(RoutingCriteriaInput),
      ),
    }),
);

export type UpdateContactRoutingDataRequest =
  typeof UpdateContactRoutingDataRequest.Type;

export const ListRealtimeContactAnalysisSegmentsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Channel: RealTimeContactAnalysisSupportedChannel,
      Status: RealTimeContactAnalysisStatus,
      Segments: Schema_Array(RealtimeContactAnalysisSegment),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
        ),
      ),
    }),
  );

export type ListRealtimeContactAnalysisSegmentsV2ResponseContent =
  typeof ListRealtimeContactAnalysisSegmentsV2ResponseContent.Type;

export const DescribeAnalyticsWidgetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Widget: AnalyticsWidgetDefinition,
    }),
  );

export type DescribeAnalyticsWidgetResponseContent =
  typeof DescribeAnalyticsWidgetResponseContent.Type;

export const SearchAnalyticsWidgetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Widgets: Schema_Array(AnalyticsWidgetDefinition),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchAnalyticsWidgetsResponseContent =
  typeof SearchAnalyticsWidgetsResponseContent.Type;

export const CreateAnalyticsDashboardRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Status: AnalyticsDashboardStatus,
      OwnerId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(150),
            schemaPattern_4,
          ),
        ),
      ),
      DataSegments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsDataSegment).check(
            isMinLength(0),
            isMaxLength(2),
          ),
        ),
      ),
      Filters: optionalKey(
        optionalRestJsonMember(AnalyticsFilterSearchCriteria),
      ),
      FilterOptions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsFilterOption).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      TemplateType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      TemplateVersion: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      Widgets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsDashboardWidget).check(
            isMinLength(1),
            isMaxLength(11),
          ),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type CreateAnalyticsDashboardRequest =
  typeof CreateAnalyticsDashboardRequest.Type;

export const UpdateAnalyticsDashboardContentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(150),
        schemaPattern_6,
      ),
      DataSegments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsDataSegment).check(
            isMinLength(0),
            isMaxLength(2),
          ),
        ),
      ),
      Filters: optionalKey(
        optionalRestJsonMember(AnalyticsFilterSearchCriteria),
      ),
      FilterOptions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsFilterOption).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      TemplateType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      TemplateVersion: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Widgets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsDashboardWidget).check(
            isMinLength(1),
            isMaxLength(11),
          ),
        ),
      ),
    }),
  );

export type UpdateAnalyticsDashboardContentRequest =
  typeof UpdateAnalyticsDashboardContentRequest.Type;

export const DescribeContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Contact: optionalKey(optionalRestJsonMember(Contact)),
    }),
);

export type DescribeContactResponseContent =
  typeof DescribeContactResponseContent.Type;

export const SearchContactsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Contacts: Schema_Array(ContactSearchSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
        ),
      ),
      TotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchContactsResponseContent =
  typeof SearchContactsResponseContent.Type;

export const DescribeAnalyticsDashboardResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Dashboard: AnalyticsDashboardDefinition,
    }),
  );

export type DescribeAnalyticsDashboardResponseContent =
  typeof DescribeAnalyticsDashboardResponseContent.Type;

export const SearchAnalyticsDashboardsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Dashboards: Schema_Array(AnalyticsDashboardDefinition),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchAnalyticsDashboardsResponseContent =
  typeof SearchAnalyticsDashboardsResponseContent.Type;

export const CreateEvaluationFormRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      Title: Schema_String,
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      Items: Schema_Array(EvaluationFormItem),
      ScoringStrategy: optionalKey(
        optionalRestJsonMember(EvaluationFormScoringStrategy),
      ),
      AutoEvaluationConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationFormAutoEvaluationConfiguration),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      AsDraft: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      ReviewConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationReviewConfiguration),
      ),
      TargetConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationFormTargetConfiguration),
      ),
      LanguageConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationFormLanguageConfiguration),
      ),
      AIVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
);

export type CreateEvaluationFormRequest =
  typeof CreateEvaluationFormRequest.Type;

export const UpdateEvaluationFormRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      EvaluationFormId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      CreateNewVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Title: Schema_String,
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      Items: Schema_Array(EvaluationFormItem),
      ScoringStrategy: optionalKey(
        optionalRestJsonMember(EvaluationFormScoringStrategy),
      ),
      AutoEvaluationConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationFormAutoEvaluationConfiguration),
      ),
      ReviewConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationReviewConfiguration),
      ),
      AsDraft: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      TargetConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationFormTargetConfiguration),
      ),
      LanguageConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationFormLanguageConfiguration),
      ),
      AIVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
);

export type UpdateEvaluationFormRequest =
  typeof UpdateEvaluationFormRequest.Type;

export const DescribeContactEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Evaluation: Evaluation,
      EvaluationForm: EvaluationFormContent,
    }),
  );

export type DescribeContactEvaluationResponseContent =
  typeof DescribeContactEvaluationResponseContent.Type;

export const DescribeEvaluationFormResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationForm: EvaluationForm,
    }),
  );

export type DescribeEvaluationFormResponseContent =
  typeof DescribeEvaluationFormResponseContent.Type;
