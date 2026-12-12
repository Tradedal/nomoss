// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { Function as Fn } from "effect";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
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
  AnalyticsDataAssociationResult,
  AnalyticsDataSetsResult,
  AnalyticsMode,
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
  SignInConfig,
  Sort,
  SourceCampaign,
  SourceType,
  SuccessfulBatchAssociationSummary,
  SuccessfulRequest,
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      EvaluationFormId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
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
    Schema_Struct({
      EvaluationFormId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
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
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataSetId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      TargetAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type AssociateAnalyticsDataSetRequest =
  typeof AssociateAnalyticsDataSetRequest.Type;

export const AssociateAnalyticsDataSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      TargetAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ResourceShareId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ResourceShareArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type AssociateAnalyticsDataSetResponseContent =
  typeof AssociateAnalyticsDataSetResponseContent.Type;

export const AssociateApprovedOriginRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Origin: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(267),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      UserId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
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
    Schema_Struct({
      AssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
    }),
  );

export type AssociateInstanceStorageConfigResponseContent =
  typeof AssociateInstanceStorageConfigResponseContent.Type;

export const AssociateLambdaFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      FunctionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
);

export type AssociateLambdaFunctionRequest =
  typeof AssociateLambdaFunctionRequest.Type;

export const AssociatePhoneNumberContactFlowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
    }),
  );

export type AssociatePhoneNumberContactFlowRequest =
  typeof AssociatePhoneNumberContactFlowRequest.Type;

export const AssociateQueueQuickConnectsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QueueId: Schema_String,
      QuickConnectIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type AssociateQueueQuickConnectsRequest =
  typeof AssociateQueueQuickConnectsRequest.Type;

export const AssociateSecurityKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Key: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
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
    Schema_Struct({
      TrafficDistributionGroupId: Schema_String.check(schemaPattern),
      UserId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
  );

export type AssociateTrafficDistributionGroupUserRequest =
  typeof AssociateTrafficDistributionGroupUserRequest.Type;

export const AssociateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    WorkspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    ResourceArns: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type AssociateWorkspaceRequest = typeof AssociateWorkspaceRequest.Type;

export const DuplicateResourceException = InternalServiceException;

export type DuplicateResourceException = typeof DuplicateResourceException.Type;

export const BatchAssociateAnalyticsDataSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataSetIds: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      TargetAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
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
    Schema_Struct({
      FileIds: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AssociatedResourceArn: Schema_String,
    }),
  );

export type BatchGetAttachedFileMetadataRequest =
  typeof BatchGetAttachedFileMetadataRequest.Type;

export const ClaimPhoneNumberResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumberId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PhoneNumberArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ClaimPhoneNumberResponseContent =
  typeof ClaimPhoneNumberResponseContent.Type;

export const CompleteAttachedFileUploadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      FileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      AssociatedResourceArn: Schema_String,
    }),
  );

export type CompleteAttachedFileUploadRequest =
  typeof CompleteAttachedFileUploadRequest.Type;

export const CreateAgentStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AgentStatusARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AgentStatusId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateAgentStatusResponseContent =
  typeof CreateAgentStatusResponseContent.Type;

export const CreateContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ContactArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateContactResponseContent =
  typeof CreateContactResponseContent.Type;

export const CreateContactFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      ContactFlowArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FlowContentSha256: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateContactFlowResponseContent =
  typeof CreateContactFlowResponseContent.Type;

export const CreateContactFlowAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowId: Schema_String,
      ContactFlowVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      AliasName: Schema_String.check(Schema_isMinLength(1)),
    }),
);

export type CreateContactFlowAliasRequest =
  typeof CreateContactFlowAliasRequest.Type;

export const CreateContactFlowAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type CreateContactFlowAliasResponseContent =
  typeof CreateContactFlowAliasResponseContent.Type;

export const CreateContactFlowModuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateContactFlowModuleResponseContent =
  typeof CreateContactFlowModuleResponseContent.Type;

export const CreateContactFlowModuleAliasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowModuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      ContactFlowModuleVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      AliasName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_8,
      ),
    }),
  );

export type CreateContactFlowModuleAliasRequest =
  typeof CreateContactFlowModuleAliasRequest.Type;

export const CreateContactFlowModuleAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowModuleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type CreateContactFlowModuleAliasResponseContent =
  typeof CreateContactFlowModuleAliasResponseContent.Type;

export const CreateContactFlowModuleVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_7,
          ),
        ),
      ),
      ContactFlowModuleId: Schema_String,
      FlowModuleContentSha256: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateContactFlowModuleVersionRequest =
  typeof CreateContactFlowModuleVersionRequest.Type;

export const CreateContactFlowModuleVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowModuleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowId: Schema_String,
      FlowContentSha256: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      ContactFlowVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
);

export type CreateContactFlowVersionRequest =
  typeof CreateContactFlowVersionRequest.Type;

export const CreateContactFlowVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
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
    Schema_Struct({
      EmailAddressId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      EmailAddressArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type CreateEmailAddressResponseContent =
  typeof CreateEmailAddressResponseContent.Type;

export const CreateEvaluationFormResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EvaluationFormId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      EvaluationFormArn: Schema_String,
    }),
  );

export type CreateEvaluationFormResponseContent =
  typeof CreateEvaluationFormResponseContent.Type;

export const CreateExtractionDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExtractionDefinitionArn: Schema_String,
      ExtractionDefinitionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type CreateExtractionDefinitionResponseContent =
  typeof CreateExtractionDefinitionResponseContent.Type;

export const CreateHoursOfOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HoursOfOperationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      HoursOfOperationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateHoursOfOperationResponseContent =
  typeof CreateHoursOfOperationResponseContent.Type;

export const CreateHoursOfOperationOverrideResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HoursOfOperationOverrideId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
          ),
        ),
      ),
    }),
  );

export type CreateHoursOfOperationOverrideResponseContent =
  typeof CreateHoursOfOperationOverrideResponseContent.Type;

export const CreateInstanceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateInstanceResponseContent =
  typeof CreateInstanceResponseContent.Type;

export const CreateIntegrationAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IntegrationAssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      IntegrationAssociationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateIntegrationAssociationResponseContent =
  typeof CreateIntegrationAssociationResponseContent.Type;

export const CreateMetricResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MetricArn: Schema_String,
      MetricId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(150),
      ),
    }),
);

export type CreateMetricResponseContent =
  typeof CreateMetricResponseContent.Type;

export const CreateNotificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotificationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      NotificationArn: Schema_String,
    }),
  );

export type CreateNotificationResponseContent =
  typeof CreateNotificationResponseContent.Type;

export const CreatePersistentContactAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContinuedFromContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
  );

export type CreatePersistentContactAssociationResponseContent =
  typeof CreatePersistentContactAssociationResponseContent.Type;

export const CreatePromptResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PromptARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PromptId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
);

export type CreatePromptResponseContent =
  typeof CreatePromptResponseContent.Type;

export const CreatePushNotificationRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type CreatePushNotificationRegistrationResponseContent =
  typeof CreatePushNotificationRegistrationResponseContent.Type;

export const CreateQueueResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueueArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    QueueId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateQueueResponseContent = typeof CreateQueueResponseContent.Type;

export const CreateQuickConnectResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QuickConnectARN: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      QuickConnectId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateQuickConnectResponseContent =
  typeof CreateQuickConnectResponseContent.Type;

export const CreateRoutingProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoutingProfileArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RoutingProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateRoutingProfileResponseContent =
  typeof CreateRoutingProfileResponseContent.Type;

export const CreateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleArn: Schema_String,
    RuleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type CreateRuleResponseContent = typeof CreateRuleResponseContent.Type;

export const CreateSecurityProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SecurityProfileArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateSecurityProfileResponseContent =
  typeof CreateSecurityProfileResponseContent.Type;

export const CreateTaskTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
    }),
  );

export type CreateTaskTemplateResponseContent =
  typeof CreateTaskTemplateResponseContent.Type;

export const CreateTestCaseResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TestCaseId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      TestCaseArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateTestCaseResponseContent =
  typeof CreateTestCaseResponseContent.Type;

export const CreateTrafficDistributionGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
      ),
    }),
  );

export type CreateTrafficDistributionGroupResponseContent =
  typeof CreateTrafficDistributionGroupResponseContent.Type;

export const ResourceNotReadyException = InternalServiceException;

export type ResourceNotReadyException = typeof ResourceNotReadyException.Type;

export const CreateUseCaseResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UseCaseId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      UseCaseArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateUseCaseResponseContent =
  typeof CreateUseCaseResponseContent.Type;

export const CreateUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UserArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateUserResponseContent = typeof CreateUserResponseContent.Type;

export const CreateUserHierarchyGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HierarchyGroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      HierarchyGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateUserHierarchyGroupResponseContent =
  typeof CreateUserHierarchyGroupResponseContent.Type;

export const TooManyRequestsException = InternalServiceException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const CreateViewVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_27,
    ),
    ViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
      schemaPattern_31,
    ),
    VersionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_29,
        ),
      ),
    ),
    ViewContentSha256: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_32,
        ),
      ),
    ),
  }),
);

export type CreateViewVersionRequest = typeof CreateViewVersionRequest.Type;

export const CreateWorkspaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      WorkspaceArn: Schema_String,
    }),
);

export type CreateWorkspaceResponseContent =
  typeof CreateWorkspaceResponseContent.Type;

export const CreateWorkspacePageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    WorkspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    ResourceArn: Schema_String,
    Page: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(25),
      schemaPattern_36,
    ),
    Slug: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_37,
        ),
      ),
    ),
    InputData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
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

export const DeleteAttachedFileRequest = CompleteAttachedFileUploadRequest;

export type DeleteAttachedFileRequest = typeof DeleteAttachedFileRequest.Type;

export const ContactNotTerminatedException = InternalServiceException;

export type ContactNotTerminatedException =
  typeof ContactNotTerminatedException.Type;

export const DeleteContactEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      EvaluationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
    }),
);

export type DeleteContactEvaluationRequest =
  typeof DeleteContactEvaluationRequest.Type;

export const DeleteContactFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactFlowId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
  }),
);

export type DeleteContactFlowRequest = typeof DeleteContactFlowRequest.Type;

export const DeleteContactFlowAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      ContactFlowId: Schema_String,
      AliasId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
    }),
);

export type DeleteContactFlowAliasRequest =
  typeof DeleteContactFlowAliasRequest.Type;

export const DeleteContactFlowModuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowModuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
);

export type DeleteContactFlowModuleRequest =
  typeof DeleteContactFlowModuleRequest.Type;

export const DeleteContactFlowModuleAliasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      ContactFlowModuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      AliasId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
    }),
  );

export type DeleteContactFlowModuleAliasRequest =
  typeof DeleteContactFlowModuleAliasRequest.Type;

export const DeleteContactFlowModuleVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowModuleId: Schema_String,
      ContactFlowModuleVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type DeleteContactFlowModuleVersionRequest =
  typeof DeleteContactFlowModuleVersionRequest.Type;

export const DeleteContactFlowVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowId: Schema_String,
      ContactFlowVersion: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
);

export type DeleteContactFlowVersionRequest =
  typeof DeleteContactFlowVersionRequest.Type;

export const DeleteDataTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    DataTableId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type DeleteDataTableRequest = typeof DeleteDataTableRequest.Type;

export const DeleteDataTableAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      AttributeName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_10,
      ),
    }),
);

export type DeleteDataTableAttributeRequest =
  typeof DeleteDataTableAttributeRequest.Type;

export const DeleteEmailAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    EmailAddressId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
  }),
);

export type DeleteEmailAddressRequest = typeof DeleteEmailAddressRequest.Type;

export const DeleteEvaluationFormRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      EvaluationFormId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      EvaluationFormVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type DeleteEvaluationFormRequest =
  typeof DeleteEvaluationFormRequest.Type;

export const DeleteExtractionDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ExtractionDefinitionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type DeleteExtractionDefinitionRequest =
  typeof DeleteExtractionDefinitionRequest.Type;

export const DeleteHoursOfOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      HoursOfOperationId: Schema_String,
    }),
);

export type DeleteHoursOfOperationRequest =
  typeof DeleteHoursOfOperationRequest.Type;

export const DeleteHoursOfOperationOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      HoursOfOperationId: Schema_String,
      HoursOfOperationOverrideId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
      ),
    }),
  );

export type DeleteHoursOfOperationOverrideRequest =
  typeof DeleteHoursOfOperationOverrideRequest.Type;

export const DeleteInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type DeleteInstanceRequest = typeof DeleteInstanceRequest.Type;

export const DeleteIntegrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      IntegrationAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
      ),
    }),
  );

export type DeleteIntegrationAssociationRequest =
  typeof DeleteIntegrationAssociationRequest.Type;

export const DeleteMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    MetricId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
    ),
  }),
);

export type DeleteMetricRequest = typeof DeleteMetricRequest.Type;

export const DeleteNotificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NotificationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type DeleteNotificationRequest = typeof DeleteNotificationRequest.Type;

export const DeletePredefinedAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
  );

export type DeletePredefinedAttributeRequest =
  typeof DeletePredefinedAttributeRequest.Type;

export const DeletePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    PromptId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type DeletePromptRequest = typeof DeletePromptRequest.Type;

export const DeletePushNotificationRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RegistrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type DeletePushNotificationRegistrationRequest =
  typeof DeletePushNotificationRegistrationRequest.Type;

export const DeleteQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    QueueId: Schema_String,
  }),
);

export type DeleteQueueRequest = typeof DeleteQueueRequest.Type;

export const DeleteQuickConnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    QuickConnectId: Schema_String,
  }),
);

export type DeleteQuickConnectRequest = typeof DeleteQuickConnectRequest.Type;

export const DeleteRoutingProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RoutingProfileId: Schema_String,
    }),
);

export type DeleteRoutingProfileRequest =
  typeof DeleteRoutingProfileRequest.Type;

export const DeleteRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    RuleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type DeleteRuleRequest = typeof DeleteRuleRequest.Type;

export const DeleteSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      SecurityProfileId: Schema_String,
    }),
);

export type DeleteSecurityProfileRequest =
  typeof DeleteSecurityProfileRequest.Type;

export const DeleteSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    SessionId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(36),
    ),
  }),
);

export type DeleteSessionRequest = typeof DeleteSessionRequest.Type;

export const DeleteTaskTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    TaskTemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
  }),
);

export type DeleteTaskTemplateRequest = typeof DeleteTaskTemplateRequest.Type;

export const DeleteTestCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_6,
    ),
    TestCaseId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
  }),
);

export type DeleteTestCaseRequest = typeof DeleteTestCaseRequest.Type;

export const DeleteTrafficDistributionGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrafficDistributionGroupId: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteTrafficDistributionGroupRequest =
  typeof DeleteTrafficDistributionGroupRequest.Type;

export const DeleteUseCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    IntegrationAssociationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    UseCaseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
  }),
);

export type DeleteUseCaseRequest = typeof DeleteUseCaseRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    UserId: Schema_String,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DeleteUserHierarchyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HierarchyGroupId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
);

export type DeleteUserHierarchyGroupRequest =
  typeof DeleteUserHierarchyGroupRequest.Type;

export const DeleteViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_27,
    ),
    ViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
      schemaPattern_31,
    ),
  }),
);

export type DeleteViewRequest = typeof DeleteViewRequest.Type;

export const DeleteViewVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_27,
    ),
    ViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
      schemaPattern_31,
    ),
    ViewVersion: Schema_Number.check(Schema_isFinite()),
  }),
);

export type DeleteViewVersionRequest = typeof DeleteViewVersionRequest.Type;

export const DeleteVocabularyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    VocabularyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
  }),
);

export type DeleteVocabularyRequest = typeof DeleteVocabularyRequest.Type;

export const DeleteWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    WorkspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type DeleteWorkspaceRequest = typeof DeleteWorkspaceRequest.Type;

export const DeleteWorkspacePageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    WorkspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Page: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(25),
      schemaPattern_36,
    ),
  }),
);

export type DeleteWorkspacePageRequest = typeof DeleteWorkspacePageRequest.Type;

export const DescribeAgentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    AgentStatusId: Schema_String,
  }),
);

export type DescribeAgentStatusRequest = typeof DescribeAgentStatusRequest.Type;

export const DescribeAuthenticationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
  );

export type DescribeAuthenticationProfileRequest =
  typeof DescribeAuthenticationProfileRequest.Type;

export const DescribeContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      ContactFlowModuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      AliasId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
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
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }),
);

export type DescribeInstanceRequest = typeof DescribeInstanceRequest.Type;

export const DescribeMetricRequest = DeleteMetricRequest;

export type DescribeMetricRequest = typeof DescribeMetricRequest.Type;

export const DescribeNotificationRequest = DeleteNotificationRequest;

export type DescribeNotificationRequest =
  typeof DescribeNotificationRequest.Type;

export const DescribePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      SecurityProfileId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
);

export type DescribeSecurityProfileRequest =
  typeof DescribeSecurityProfileRequest.Type;

export const DescribeTrafficDistributionGroupRequest =
  DeleteTrafficDistributionGroupRequest;

export type DescribeTrafficDistributionGroupRequest =
  typeof DescribeTrafficDistributionGroupRequest.Type;

export const DescribeUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_String,
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      HoursOfOperationId: Schema_String,
      ParentHoursOfOperationIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    }),
  );

export type DisassociateHoursOfOperationsRequest =
  typeof DisassociateHoursOfOperationsRequest.Type;

export const DisassociateLambdaFunctionRequest = AssociateLambdaFunctionRequest;

export type DisassociateLambdaFunctionRequest =
  typeof DisassociateLambdaFunctionRequest.Type;

export const DisassociateLexBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    BotName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
    ),
    LexRegion: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(60),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type DisassociateLexBotRequest = typeof DisassociateLexBotRequest.Type;

export const DisassociatePhoneNumberContactFlowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
  );

export type DisassociatePhoneNumberContactFlowRequest =
  typeof DisassociatePhoneNumberContactFlowRequest.Type;

export const DisassociateQueueEmailAddressesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QueueId: Schema_String,
      EmailAddressesId: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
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
  Schema_Struct({
    UserId: Schema_String,
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type DismissUserContactRequest = typeof DismissUserContactRequest.Type;

export const GetContactAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      InitialContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
);

export type GetContactAttributesRequest =
  typeof GetContactAttributesRequest.Type;

export const GetCrossRegionRoutingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_23,
      ),
    }),
);

export type GetCrossRegionRoutingRequest =
  typeof GetCrossRegionRoutingRequest.Type;

export const GetCrossRegionRoutingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IsolatedRegions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(8),
              Schema_isMaxCodePoints(31),
              schemaPattern_9,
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      HoursOfOperationId: Schema_String,
      FromDate: Schema_String.check(schemaPattern_15),
      ToDate: Schema_String.check(schemaPattern_15),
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
    Schema_Struct({
      PromptPresignedUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
);

export type GetPromptFileResponseContent =
  typeof GetPromptFileResponseContent.Type;

export const GetTaskTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    TaskTemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
    SnapshotVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetTaskTemplateRequest = typeof GetTaskTemplateRequest.Type;

export const GetTestCaseExecutionSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      TestCaseId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      TestCaseExecutionId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
    }),
  );

export type GetTestCaseExecutionSummaryRequest =
  typeof GetTestCaseExecutionSummaryRequest.Type;

export const GetTrafficDistributionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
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
    Schema_Struct({
      Origins: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(267),
            ),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListApprovedOriginsResponseContent =
  typeof ListApprovedOriginsResponseContent.Type;

export const ListAssociatedContactsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAssociatedContactsRequest =
  typeof ListAssociatedContactsRequest.Type;

export const ListAttachedFilesConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAttachedFilesConfigurationsRequest =
  typeof ListAttachedFilesConfigurationsRequest.Type;

export const ListAuthenticationProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuthenticationProfilesRequest =
  typeof ListAuthenticationProfilesRequest.Type;

export const ListChildHoursOfOperationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      HoursOfOperationId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
    }),
  );

export type ListChildHoursOfOperationsRequest =
  typeof ListChildHoursOfOperationsRequest.Type;

export const ListContactEvaluationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactEvaluationsRequest =
  typeof ListContactEvaluationsRequest.Type;

export const ListContactFlowAliasesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      ContactFlowId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      ContactFlowModuleId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowModuleId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      AttributeIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      EvaluationFormId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(7).annotate({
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
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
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
    Schema_Struct({
      LambdaFunctions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(140),
            ),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLambdaFunctionsResponseContent =
  typeof ListLambdaFunctionsResponseContent.Type;

export const ListLexBotsRequest = ListApprovedOriginsRequest;

export type ListLexBotsRequest = typeof ListLexBotsRequest.Type;

export const ListNotificationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QueueId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      ResourceType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100000),
          ),
        ),
      ),
    }),
);

export type ListReplicationFindingsRequest =
  typeof ListReplicationFindingsRequest.Type;

export const ListRoutingProfileManualAssignmentQueuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RoutingProfileId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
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
    Schema_Struct({
      SecurityProfileId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
    Schema_Struct({
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type ListSecurityProfilePermissionsResponseContent =
  typeof ListSecurityProfilePermissionsResponseContent.Type;

export const ListSecurityProfilesRequest = ListAnalyticsDataLakeDataSetsRequest;

export type ListSecurityProfilesRequest =
  typeof ListSecurityProfilesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTestCasesRequest = ListAnalyticsDataLakeDataSetsRequest;

export type ListTestCasesRequest = typeof ListTestCasesRequest.Type;

export const ListTrafficDistributionGroupUsersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrafficDistributionGroupId: Schema_String.check(schemaPattern),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTrafficDistributionGroupUsersRequest =
  typeof ListTrafficDistributionGroupUsersRequest.Type;

export const ListTrafficDistributionGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(250),
            schemaPattern_23,
          ),
        ),
      ),
    }),
  );

export type ListTrafficDistributionGroupsRequest =
  typeof ListTrafficDistributionGroupsRequest.Type;

export const ListUseCasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    IntegrationAssociationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListUseCasesRequest = typeof ListUseCasesRequest.Type;

export const ListUserHierarchyGroupsRequest =
  ListAnalyticsDataLakeDataSetsRequest;

export type ListUserHierarchyGroupsRequest =
  typeof ListUserHierarchyGroupsRequest.Type;

export const ListUserNotificationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      UserId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListUserProficienciesRequest =
  typeof ListUserProficienciesRequest.Type;

export const ListUsersRequest = ListAnalyticsDataLakeDataSetsRequest;

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const ListViewVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_27,
    ),
    ViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
      schemaPattern_31,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_40,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListViewVersionsRequest = typeof ListViewVersionsRequest.Type;

export const ListWorkspaceMediaRequest = DeleteWorkspaceRequest;

export type ListWorkspaceMediaRequest = typeof ListWorkspaceMediaRequest.Type;

export const ListWorkspacePagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    WorkspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListWorkspacePagesRequest = typeof ListWorkspacePagesRequest.Type;

export const ListWorkspacesRequest = ListNotificationsRequest;

export type ListWorkspacesRequest = typeof ListWorkspacesRequest.Type;

export const MonitorContactResponseContent = CreateContactResponseContent;

export type MonitorContactResponseContent =
  typeof MonitorContactResponseContent.Type;

export const PauseContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type PauseContactRequest = typeof PauseContactRequest.Type;

export const PutUserStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_String,
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    AgentStatusId: Schema_String,
  }),
);

export type PutUserStatusRequest = typeof PutUserStatusRequest.Type;

export const ReleasePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_String,
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type ReleasePhoneNumberRequest = typeof ReleasePhoneNumberRequest.Type;

export const ReplicateInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_23,
    ),
    ReplicaRegion: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(31),
      schemaPattern_9,
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    ReplicaAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(45),
          schemaPattern_16,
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
    Schema_Struct({
      InitialContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      NewChatCreated: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type SendChatIntegrationEventResponseContent =
  typeof SendChatIntegrationEventResponseContent.Type;

export const StartAssistantContactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ParticipantId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ParticipantToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      ContinuedFromContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
  );

export type StartAssistantContactResponseContent =
  typeof StartAssistantContactResponseContent.Type;

export const StartContactConversationalAnalyticsJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      ContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
  );

export type StartContactConversationalAnalyticsJobResponseContent =
  typeof StartContactConversationalAnalyticsJobResponseContent.Type;

export const StartContactEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EvaluationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      EvaluationArn: Schema_String,
    }),
  );

export type StartContactEvaluationResponseContent =
  typeof StartContactEvaluationResponseContent.Type;

export const StartContactStreamingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
  );

export type StartContactStreamingResponseContent =
  typeof StartContactStreamingResponseContent.Type;

export const StartEmailContactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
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
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type StartScreenSharingRequest = typeof StartScreenSharingRequest.Type;

export const StartTaskContactResponseContent = StartEmailContactResponseContent;

export type StartTaskContactResponseContent =
  typeof StartTaskContactResponseContent.Type;

export const StartTestCaseExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      TestCaseId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      StreamingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
);

export type StopContactStreamingRequest =
  typeof StopContactStreamingRequest.Type;

export const StopTestCaseExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      TestCaseExecutionId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      TestCaseId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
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
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    QueueId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    ContactFlowId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type TransferContactRequest = typeof TransferContactRequest.Type;

export const TransferContactResponseContent = CreateContactResponseContent;

export type TransferContactResponseContent =
  typeof TransferContactResponseContent.Type;

export const UntagContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_41,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(6)),
  }),
);

export type UntagContactRequest = typeof UntagContactRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_42,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAuthenticationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
      AllowedIps: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(2),
              Schema_isMaxCodePoints(50),
              schemaPattern_43,
            ),
          ),
        ),
      ),
      BlockedIps: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(2),
              Schema_isMaxCodePoints(50),
              schemaPattern_43,
            ),
          ),
        ),
      ),
      PeriodicSessionDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(10).annotate({
              expected: "a value greater than or equal to 10",
            }),
            Schema_isLessThanOrEqualTo(60).annotate({
              expected: "a value less than or equal to 60",
            }),
          ),
        ),
      ),
      SessionInactivityDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            Schema_isLessThanOrEqualTo(720).annotate({
              expected: "a value less than or equal to 720",
            }),
          ),
        ),
      ),
      SessionInactivityHandlingEnabled: Schema_optionalKey(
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      ContactFlowId: Schema_String,
      AliasId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      Content: Schema_String,
    }),
);

export type UpdateContactFlowContentRequest =
  typeof UpdateContactFlowContentRequest.Type;

export const UpdateContactFlowModuleAliasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_6,
      ),
      ContactFlowModuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      AliasId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_7,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_7,
          ),
        ),
      ),
      ContactFlowModuleVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowModuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Content: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256000),
          ),
        ),
      ),
      Settings: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateContactFlowModuleContentRequest =
  typeof UpdateContactFlowModuleContentRequest.Type;

export const UpdateContactFlowNameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateContactFlowNameRequest =
  typeof UpdateContactFlowNameRequest.Type;

export const UpdateContactScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      ScheduledTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type UpdateContactScheduleRequest =
  typeof UpdateContactScheduleRequest.Type;

export const UpdateContactTaskTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      TaskTemplateId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type UpdateContactTaskTemplateRequest =
  typeof UpdateContactTaskTemplateRequest.Type;

export const UpdateCrossRegionRoutingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_23,
      ),
      IsolatedAll: Schema_Boolean.annotate({ default: false }),
    }),
);

export type UpdateCrossRegionRoutingRequest =
  typeof UpdateCrossRegionRoutingRequest.Type;

export const UpdateEmailAddressMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      EmailAddressId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      DisplayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      MetricId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(150),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
);

export type UpdateMetricMetadataRequest =
  typeof UpdateMetricMetadataRequest.Type;

export const UpdateOutboundEmailContactMessageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type UpdateOutboundEmailContactMessageResponseContent =
  typeof UpdateOutboundEmailContactMessageResponseContent.Type;

export const UpdateParticipantAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      State: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1000),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Code: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Error: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_44,
          ),
        ),
      ),
      ErrorDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_44,
          ),
        ),
      ),
    }),
  );

export type UpdateParticipantAuthenticationRequest =
  typeof UpdateParticipantAuthenticationRequest.Type;

export const UpdatePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_String,
    TargetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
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
    Schema_Struct({
      PhoneNumberId: Schema_String,
      PhoneNumberDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type UpdatePhoneNumberMetadataRequest =
  typeof UpdatePhoneNumberMetadataRequest.Type;

export const UpdatePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    PromptId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(127)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    S3Uri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_19,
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QueueId: Schema_String,
      HoursOfOperationId: Schema_String,
    }),
  );

export type UpdateQueueHoursOfOperationRequest =
  typeof UpdateQueueHoursOfOperationRequest.Type;

export const UpdateQueueMaxContactsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QueueId: Schema_String,
      MaxContacts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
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
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    QueueId: Schema_String,
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(127)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
  }),
);

export type UpdateQueueNameRequest = typeof UpdateQueueNameRequest.Type;

export const UpdateQuickConnectNameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QuickConnectId: Schema_String,
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
    }),
);

export type UpdateQuickConnectNameRequest =
  typeof UpdateQuickConnectNameRequest.Type;

export const UpdateRoutingProfileDefaultOutboundQueueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RoutingProfileId: Schema_String,
      DefaultOutboundQueueId: Schema_String,
    }),
  );

export type UpdateRoutingProfileDefaultOutboundQueueRequest =
  typeof UpdateRoutingProfileDefaultOutboundQueueRequest.Type;

export const UpdateRoutingProfileNameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RoutingProfileId: Schema_String,
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
    }),
);

export type UpdateRoutingProfileNameRequest =
  typeof UpdateRoutingProfileNameRequest.Type;

export const UpdateUserHierarchyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HierarchyGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UserId: Schema_String,
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }),
);

export type UpdateUserHierarchyRequest = typeof UpdateUserHierarchyRequest.Type;

export const UpdateUserHierarchyGroupNameRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String,
      HierarchyGroupId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
  );

export type UpdateUserHierarchyGroupNameRequest =
  typeof UpdateUserHierarchyGroupNameRequest.Type;

export const UpdateUserRoutingProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoutingProfileId: Schema_String,
      UserId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
);

export type UpdateUserRoutingProfileRequest =
  typeof UpdateUserRoutingProfileRequest.Type;

export const UpdateUserSecurityProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityProfileIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      UserId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
  );

export type UpdateUserSecurityProfilesRequest =
  typeof UpdateUserSecurityProfilesRequest.Type;

export const UpdateViewMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_27,
    ),
    ViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
      schemaPattern_31,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_30,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_29,
        ),
      ),
    ),
  }),
);

export type UpdateViewMetadataRequest = typeof UpdateViewMetadataRequest.Type;

export const UpdateWorkspaceMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      WorkspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_33,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_34,
          ),
        ),
      ),
      Title: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(127),
            schemaPattern_35,
          ),
        ),
      ),
    }),
);

export type UpdateWorkspaceMetadataRequest =
  typeof UpdateWorkspaceMetadataRequest.Type;

export const UpdateWorkspacePageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    WorkspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Page: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(25),
      schemaPattern_36,
    ),
    NewPage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_36,
        ),
      ),
    ),
    ResourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Slug: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_37,
        ),
      ),
    ),
    InputData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type UpdateWorkspacePageRequest = typeof UpdateWorkspacePageRequest.Type;

export const AssociateLexBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    LexBot: LexBot,
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type AssociateLexBotRequest = typeof AssociateLexBotRequest.Type;

export const ListLexBotsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LexBots: Schema_optionalKey(optionalRestJsonMember(Schema_Array(LexBot))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLexBotsResponseContent = typeof ListLexBotsResponseContent.Type;

export const AssociateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    LexBot: Schema_optionalKey(optionalRestJsonMember(LexBot)),
    LexV2Bot: Schema_optionalKey(optionalRestJsonMember(LexV2Bot)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type AssociateBotRequest = typeof AssociateBotRequest.Type;

export const DisassociateBotRequest = AssociateBotRequest;

export type DisassociateBotRequest = typeof DisassociateBotRequest.Type;

export const AssociateDefaultVocabularyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      LanguageCode: VocabularyLanguageCode,
      VocabularyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type AssociateDefaultVocabularyRequest =
  typeof AssociateDefaultVocabularyRequest.Type;

export const ListDefaultVocabulariesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      LanguageCode: Schema_optionalKey(
        optionalRestJsonMember(VocabularyLanguageCode),
      ),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(131070),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListDefaultVocabulariesRequest =
  typeof ListDefaultVocabulariesRequest.Type;

export const AssociateEmailAddressAliasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailAddressId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AliasConfiguration: AliasConfiguration,
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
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
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ResourceId: Schema_String,
    FlowId: Schema_String,
    ResourceType: FlowAssociationResourceType,
  }),
);

export type AssociateFlowRequest = typeof AssociateFlowRequest.Type;

export const DisassociateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ResourceId: Schema_String,
    ResourceType: FlowAssociationResourceType,
  }),
);

export type DisassociateFlowRequest = typeof DisassociateFlowRequest.Type;

export const GetFlowAssociationRequest = DisassociateFlowRequest;

export type GetFlowAssociationRequest = typeof GetFlowAssociationRequest.Type;

export const GetFlowAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FlowId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(FlowAssociationResourceType),
      ),
    }),
  );

export type GetFlowAssociationResponseContent =
  typeof GetFlowAssociationResponseContent.Type;

export const AssociateHoursOfOperationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      HoursOfOperationId: Schema_String,
      ParentHoursOfOperationConfigs: Schema_Array(
        ParentHoursOfOperationConfig,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(3)),
    }),
  );

export type AssociateHoursOfOperationsRequest =
  typeof AssociateHoursOfOperationsRequest.Type;

export const DescribeInstanceStorageConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ResourceType: InstanceStorageResourceType,
    }),
  );

export type DescribeInstanceStorageConfigRequest =
  typeof DescribeInstanceStorageConfigRequest.Type;

export const DisassociateInstanceStorageConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ResourceType: InstanceStorageResourceType,
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type DisassociateInstanceStorageConfigRequest =
  typeof DisassociateInstanceStorageConfigRequest.Type;

export const ListInstanceStorageConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ResourceType: InstanceStorageResourceType,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QueueId: Schema_String,
      EmailAddressesConfig: Schema_Array(EmailAddressConfig).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type AssociateQueueEmailAddressesRequest =
  typeof AssociateQueueEmailAddressesRequest.Type;

export const ListEntitySecurityProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityProfiles: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SecurityProfileItem).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
    }),
  );

export type ListEntitySecurityProfilesResponseContent =
  typeof ListEntitySecurityProfilesResponseContent.Type;

export const AssociateSecurityProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      SecurityProfiles: Schema_Array(SecurityProfileItem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      EntityType: EntityType,
      EntityArn: Schema_String.check(Schema_isMinLength(1)),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      EntityType: EntityType,
      EntityArn: Schema_String.check(Schema_isMinLength(1)),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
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
    }),
  );

export type ListEntitySecurityProfilesRequest =
  typeof ListEntitySecurityProfilesRequest.Type;

export const AssociateUserProficienciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      UserId: Schema_String,
      UserProficiencies: Schema_Array(UserProficiency),
    }),
  );

export type AssociateUserProficienciesRequest =
  typeof AssociateUserProficienciesRequest.Type;

export const ListUserProficienciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      UserProficiencyList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserProficiency)),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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
    Schema_Struct({
      SuccessfulList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuccessfulBatchAssociationSummary)),
      ),
      FailedList: Schema_optionalKey(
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
    Schema_Struct({
      Results: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsDataAssociationResult)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnalyticsDataAssociationsResponseContent =
  typeof ListAnalyticsDataAssociationsResponseContent.Type;

export const BatchAssociateAnalyticsDataSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Created: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsDataAssociationResult)),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ErrorResult)),
      ),
    }),
  );

export type BatchAssociateAnalyticsDataSetResponseContent =
  typeof BatchAssociateAnalyticsDataSetResponseContent.Type;

export const BatchDisassociateAnalyticsDataSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Deleted: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ErrorResult)),
      ),
    }),
  );

export type BatchDisassociateAnalyticsDataSetResponseContent =
  typeof BatchDisassociateAnalyticsDataSetResponseContent.Type;

export const BatchGetFlowAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ResourceIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(ListFlowAssociationResourceType),
      ),
    }),
);

export type BatchGetFlowAssociationRequest =
  typeof BatchGetFlowAssociationRequest.Type;

export const ListFlowAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(ListFlowAssociationResourceType),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
  Schema_Struct({
    TargetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    PhoneNumber: Schema_String.check(schemaPattern_2),
    PhoneNumberDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type ClaimPhoneNumberRequest = typeof ClaimPhoneNumberRequest.Type;

export const CreateEmailAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    EmailAddress: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_12,
    ),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type CreateEmailAddressRequest = typeof CreateEmailAddressRequest.Type;

export const CreatePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    S3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
      schemaPattern_19,
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreatePromptRequest = typeof CreatePromptRequest.Type;

export const CreateTrafficDistributionGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_22,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(250),
            schemaPattern_22,
          ),
        ),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
        schemaPattern_23,
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateTrafficDistributionGroupRequest =
  typeof CreateTrafficDistributionGroupRequest.Type;

export const CreateUserHierarchyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String,
      ParentGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateUserHierarchyGroupRequest =
  typeof CreateUserHierarchyGroupRequest.Type;

export const CreateVocabularyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    VocabularyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_20,
    ),
    LanguageCode: VocabularyLanguageCode,
    Content: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(60000),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateVocabularyRequest = typeof CreateVocabularyRequest.Type;

export const DescribeEmailAddressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailAddressId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      EmailAddressArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      EmailAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_12,
          ),
        ),
      ),
      DisplayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      CreateTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ModifiedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AliasConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AliasConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type DescribeEmailAddressResponseContent =
  typeof DescribeEmailAddressResponseContent.Type;

export const ImportPhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    SourcePhoneNumberArn: Schema_String,
    PhoneNumberDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type ImportPhoneNumberRequest = typeof ImportPhoneNumberRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAgentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    State: AgentStatusState,
    DisplayOrder: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAgentStatusRequest = typeof CreateAgentStatusRequest.Type;

export const UpdateAgentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    AgentStatusId: Schema_String,
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(127)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(250),
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(AgentStatusState)),
    DisplayOrder: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    ResetOrderNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type UpdateAgentStatusRequest = typeof UpdateAgentStatusRequest.Type;

export const CreateAttachedFileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    FileUseCaseType: FileUseCaseType,
    FileSourceUri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
    ),
    AssociatedResourceArn: Schema_String,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAttachedFileRequest = typeof CreateAttachedFileRequest.Type;

export const CreateAttachedFileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FileArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FileId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      CreationTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FileStatus: Schema_optionalKey(optionalRestJsonMember(FileStatusType)),
    }),
  );

export type CreateAttachedFileResponseContent =
  typeof CreateAttachedFileResponseContent.Type;

export const CreateAuthCodeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AuthCode: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(36),
          ),
        ),
      ),
      EntityType: Schema_optionalKey(
        optionalRestJsonMember(AuthCodeEntityType),
      ),
      EntityId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type CreateAuthCodeResponseContent =
  typeof CreateAuthCodeResponseContent.Type;

export const GetContactAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    }),
  );

export type GetContactAttributesResponseContent =
  typeof GetContactAttributesResponseContent.Type;

export const UpdateContactAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InitialContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Attributes: Attributes,
    }),
);

export type UpdateContactAttributesRequest =
  typeof UpdateContactAttributesRequest.Type;

export const ListContactFlowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactFlowTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContactFlowType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListContactFlowsRequest = typeof ListContactFlowsRequest.Type;

export const CreateContactFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(Schema_isMinLength(1)),
    Type: ContactFlowType,
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Content: Schema_String,
    Status: Schema_optionalKey(optionalRestJsonMember(ContactFlowStatus)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateContactFlowRequest = typeof CreateContactFlowRequest.Type;

export const InvalidContactFlowException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      problems: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProblemDetail).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
);

export type InvalidContactFlowException =
  typeof InvalidContactFlowException.Type;

export const InvalidContactFlowModuleException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Problems: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProblemDetail).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_7,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_7,
          ),
        ),
      ),
      Content: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256000),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      Settings: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ExternalInvocationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExternalInvocationConfiguration),
      ),
    }),
);

export type CreateContactFlowModuleRequest =
  typeof CreateContactFlowModuleRequest.Type;

export const UpdateDataTableMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_10,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(250),
            schemaPattern_11,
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
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_10,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(250),
          schemaPattern_11,
        ),
      ),
    ),
    TimeZone: Schema_String,
    ValueLockLevel: DataTableLockLevel,
    Status: DataTableStatus,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDataTableRequest = typeof CreateDataTableRequest.Type;

export const CreateDataTableResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Arn: Schema_String,
      LockVersion: DataTableLockVersion,
    }),
);

export type CreateDataTableResponseContent =
  typeof CreateDataTableResponseContent.Type;

export const CreateDataTableAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_10,
      ),
      AttributeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      LockVersion: DataTableLockVersion,
    }),
  );

export type CreateDataTableAttributeResponseContent =
  typeof CreateDataTableAttributeResponseContent.Type;

export const DeleteDataTableAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LockVersion: DataTableLockVersion,
    }),
  );

export type DeleteDataTableAttributeResponseContent =
  typeof DeleteDataTableAttributeResponseContent.Type;

export const UpdateDataTableAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_10,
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
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    IdentityManagementType: DirectoryType,
    InstanceAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(45),
          schemaPattern_16,
        ),
      ),
    ),
    DirectoryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_17,
        ),
      ),
    ),
    InboundCallsEnabled: Schema_Boolean,
    OutboundCallsEnabled: Schema_Boolean,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateInstanceRequest = typeof CreateInstanceRequest.Type;

export const ListIntegrationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      IntegrationType: Schema_optionalKey(
        optionalRestJsonMember(IntegrationType),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
      IntegrationArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIntegrationAssociationsRequest =
  typeof ListIntegrationAssociationsRequest.Type;

export const CreateIntegrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      IntegrationType: IntegrationType,
      IntegrationArn: Schema_String,
      SourceApplicationUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      SourceApplicationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_18,
          ),
        ),
      ),
      SourceType: Schema_optionalKey(optionalRestJsonMember(SourceType)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateIntegrationAssociationRequest =
  typeof CreateIntegrationAssociationRequest.Type;

export const CreateNotificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ExpiresAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Recipients: Schema_Array(Schema_String).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
    Priority: Schema_optionalKey(
      optionalRestJsonMember(ConfigurableNotificationPriority),
    ),
    Content: NotificationContent,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    PredefinedNotificationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type CreateNotificationRequest = typeof CreateNotificationRequest.Type;

export const UpdateNotificationContentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NotificationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Content: NotificationContent,
    }),
  );

export type UpdateNotificationContentRequest =
  typeof UpdateNotificationContentRequest.Type;

export const CreateParticipantResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ParticipantCredentials: Schema_optionalKey(
        optionalRestJsonMember(ParticipantTokenCredentials),
      ),
      ParticipantId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
  );

export type CreateParticipantResponseContent =
  typeof CreateParticipantResponseContent.Type;

export const CreatePersistentContactAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      InitialContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      RehydrationType: RehydrationType,
      SourceContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type CreatePersistentContactAssociationRequest =
  typeof CreatePersistentContactAssociationRequest.Type;

export const CreatePredefinedAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Values: Schema_optionalKey(
        optionalRestJsonMember(PredefinedAttributeValues),
      ),
      Purposes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
      AttributeConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QueueId: Schema_String,
      OutboundCallerConfig: OutboundCallerConfig,
    }),
  );

export type UpdateQueueOutboundCallerConfigRequest =
  typeof UpdateQueueOutboundCallerConfigRequest.Type;

export const CreateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    OutboundCallerConfig: Schema_optionalKey(
      optionalRestJsonMember(OutboundCallerConfig),
    ),
    OutboundEmailConfig: Schema_optionalKey(
      optionalRestJsonMember(OutboundEmailConfig),
    ),
    HoursOfOperationId: Schema_String,
    MaxContacts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    QuickConnectIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    EmailAddressesConfig: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EmailAddressConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateQueueRequest = typeof CreateQueueRequest.Type;

export const UpdateQueueOutboundEmailConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QueueId: Schema_String,
      OutboundEmailConfig: OutboundEmailConfig,
    }),
  );

export type UpdateQueueOutboundEmailConfigRequest =
  typeof UpdateQueueOutboundEmailConfigRequest.Type;

export const UpdateRoutingProfileAgentAvailabilityTimerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RoutingProfileId: Schema_String,
      AgentAvailabilityTimer: AgentAvailabilityTimer,
    }),
  );

export type UpdateRoutingProfileAgentAvailabilityTimerRequest =
  typeof UpdateRoutingProfileAgentAvailabilityTimerRequest.Type;

export const ListTaskTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
    Status: Schema_optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type ListTaskTemplatesRequest = typeof ListTaskTemplatesRequest.Type;

export const DescribeTestCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_6,
    ),
    TestCaseId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(TestCaseStatus)),
  }),
);

export type DescribeTestCaseRequest = typeof DescribeTestCaseRequest.Type;

export const CreateUseCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    IntegrationAssociationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    UseCaseType: UseCaseType,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateUseCaseRequest = typeof CreateUseCaseRequest.Type;

export const UpdateUserIdentityInfoRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IdentityInfo: UserIdentityInfo,
      UserId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
);

export type UpdateUserIdentityInfoRequest =
  typeof UpdateUserIdentityInfoRequest.Type;

export const UpdateUserPhoneConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneConfig: UserPhoneConfig,
      UserId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
);

export type UpdateUserPhoneConfigRequest =
  typeof UpdateUserPhoneConfigRequest.Type;

export const CreateViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_27,
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_28,
        ),
      ),
    ),
    Status: ViewStatus,
    Content: ViewInputContent,
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_29,
        ),
      ),
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_30,
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateViewRequest = typeof CreateViewRequest.Type;

export const UpdateViewContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_27,
    ),
    ViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
      schemaPattern_31,
    ),
    Status: ViewStatus,
    Content: ViewInputContent,
  }),
);

export type UpdateViewContentRequest = typeof UpdateViewContentRequest.Type;

export const ResourceInUseException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const CreateVocabularyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyArn: Schema_String,
      VocabularyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      State: VocabularyState,
    }),
);

export type CreateVocabularyResponseContent =
  typeof CreateVocabularyResponseContent.Type;

export const DeleteVocabularyResponseContent = CreateVocabularyResponseContent;

export type DeleteVocabularyResponseContent =
  typeof DeleteVocabularyResponseContent.Type;

export const SearchVocabulariesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(131070),
          schemaPattern_7,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(VocabularyState)),
    NameStartsWith: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(140),
          schemaPattern_20,
        ),
      ),
    ),
    LanguageCode: Schema_optionalKey(
      optionalRestJsonMember(VocabularyLanguageCode),
    ),
  }),
);

export type SearchVocabulariesRequest = typeof SearchVocabulariesRequest.Type;

export const DeleteContactDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    ContactFields: Schema_Array(ContactField),
  }),
);

export type DeleteContactDataRequest = typeof DeleteContactDataRequest.Type;

export const DeleteWorkspaceMediaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      WorkspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      MediaType: MediaType,
    }),
);

export type DeleteWorkspaceMediaRequest =
  typeof DeleteWorkspaceMediaRequest.Type;

export const ImportWorkspaceMediaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      WorkspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      MediaType: MediaType,
      MediaSource: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(533333),
        schemaPattern_33,
      ),
    }),
);

export type ImportWorkspaceMediaRequest =
  typeof ImportWorkspaceMediaRequest.Type;

export const DescribeAttachedFilesConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AttachmentScope: AttachmentScope,
    }),
  );

export type DescribeAttachedFilesConfigurationRequest =
  typeof DescribeAttachedFilesConfigurationRequest.Type;

export const DescribeAuthenticationProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationProfile: Schema_optionalKey(
        optionalRestJsonMember(AuthenticationProfile),
      ),
    }),
  );

export type DescribeAuthenticationProfileResponseContent =
  typeof DescribeAuthenticationProfileResponseContent.Type;

export const DescribeContactFlowAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowAlias: Schema_optionalKey(
        optionalRestJsonMember(ContactFlowAliasInfo),
      ),
    }),
  );

export type DescribeContactFlowAliasResponseContent =
  typeof DescribeContactFlowAliasResponseContent.Type;

export const DescribeContactFlowModuleAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowModuleAlias: Schema_optionalKey(
        optionalRestJsonMember(ContactFlowModuleAliasInfo),
      ),
    }),
  );

export type DescribeContactFlowModuleAliasResponseContent =
  typeof DescribeContactFlowModuleAliasResponseContent.Type;

export const DescribeInstanceAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AttributeType: InstanceAttributeType,
    }),
  );

export type DescribeInstanceAttributeRequest =
  typeof DescribeInstanceAttributeRequest.Type;

export const UpdateInstanceAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AttributeType: InstanceAttributeType,
      Value: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
);

export type UpdateInstanceAttributeRequest =
  typeof UpdateInstanceAttributeRequest.Type;

export const DisassociateUserProficienciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      UserId: Schema_String,
      UserProficiencies: Schema_Array(UserProficiencyDisassociate),
    }),
  );

export type DisassociateUserProficienciesRequest =
  typeof DisassociateUserProficienciesRequest.Type;

export const GetAttachedFileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    FileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    UrlExpiryInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
    AssociatedResourceArn: Schema_String,
    UrlContentDisposition: Schema_optionalKey(
      optionalRestJsonMember(ContentDisposition),
    ),
  }),
);

export type GetAttachedFileRequest = typeof GetAttachedFileRequest.Type;

export const StartAttachedFileUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      FileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_38,
      ),
      FileSizeInBytes: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      UrlExpiryInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(5).annotate({
              expected: "a value greater than or equal to 5",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      FileUseCaseType: FileUseCaseType,
      AssociatedResourceArn: Schema_String,
      CreatedBy: Schema_optionalKey(optionalRestJsonMember(CreatedByInfo)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type StartAttachedFileUploadRequest =
  typeof StartAttachedFileUploadRequest.Type;

export const GetAttachedFileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FileArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FileId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      CreationTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FileStatus: Schema_optionalKey(optionalRestJsonMember(FileStatusType)),
      FileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_38,
          ),
        ),
      ),
      FileSizeInBytes: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      AssociatedResourceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      FileUseCaseType: Schema_optionalKey(
        optionalRestJsonMember(FileUseCaseType),
      ),
      CreatedBy: Schema_optionalKey(optionalRestJsonMember(CreatedByInfo)),
      DownloadUrlMetadata: Schema_optionalKey(
        optionalRestJsonMember(DownloadUrlMetadata),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetAttachedFileResponseContent =
  typeof GetAttachedFileResponseContent.Type;

export const GetFederationTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      UserArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Credentials: Schema_optionalKey(optionalRestJsonMember(Credentials)),
      SignInUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFederationTokenResponseContent =
  typeof GetFederationTokenResponseContent.Type;

export const ListTestCaseExecutionRecordsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      TestCaseId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      TestCaseExecutionId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(TestCaseExecutionStatus),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
    }),
  );

export type ListTestCaseExecutionRecordsRequest =
  typeof ListTestCaseExecutionRecordsRequest.Type;

export const ListTestCaseExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      TestCaseId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      TestCaseName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(TestCaseExecutionStatus),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListTestCaseExecutionsRequest =
  typeof ListTestCaseExecutionsRequest.Type;

export const StartTestCaseExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TestCaseExecutionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      TestCaseId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(TestCaseExecutionStatus),
      ),
    }),
  );

export type StartTestCaseExecutionResponseContent =
  typeof StartTestCaseExecutionResponseContent.Type;

export const GetTestCaseExecutionSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(TestCaseExecutionStatus),
      ),
      ObservationSummary: Schema_optionalKey(
        optionalRestJsonMember(ObservationSummary),
      ),
    }),
  );

export type GetTestCaseExecutionSummaryResponseContent =
  typeof GetTestCaseExecutionSummaryResponseContent.Type;

export const ListAgentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    AgentStatusTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AgentStatusType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
  }),
);

export type ListAgentStatusRequest = typeof ListAgentStatusRequest.Type;

export const ListAnalyticsDataLakeDataSetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsDataSetsResult)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnalyticsDataLakeDataSetsResponseContent =
  typeof ListAnalyticsDataLakeDataSetsResponseContent.Type;

export const ListAuthenticationProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationProfileSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AuthenticationProfileSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuthenticationProfilesResponseContent =
  typeof ListAuthenticationProfilesResponseContent.Type;

export const ListBotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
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
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ChildHoursOfOperationsSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperationsIdentifier)),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type ListChildHoursOfOperationsResponseContent =
  typeof ListChildHoursOfOperationsResponseContent.Type;

export const ListContactFlowAliasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowAliasSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowAliasSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowAliasesResponseContent =
  typeof ListContactFlowAliasesResponseContent.Type;

export const ListContactFlowModuleAliasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowModuleAliasSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowModuleAliasSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowModuleAliasesResponseContent =
  typeof ListContactFlowModuleAliasesResponseContent.Type;

export const ListContactFlowModuleVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowModuleVersionSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowModuleVersionSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowModuleVersionsResponseContent =
  typeof ListContactFlowModuleVersionsResponseContent.Type;

export const ListContactFlowModulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      ContactFlowModuleState: Schema_optionalKey(
        optionalRestJsonMember(ContactFlowModuleState),
      ),
    }),
);

export type ListContactFlowModulesRequest =
  typeof ListContactFlowModulesRequest.Type;

export const UpdateContactFlowModuleMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowModuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_7,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_7,
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(ContactFlowModuleState)),
    }),
  );

export type UpdateContactFlowModuleMetadataRequest =
  typeof UpdateContactFlowModuleMetadataRequest.Type;

export const ListContactFlowVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowVersionSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowVersionSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowVersionsResponseContent =
  typeof ListContactFlowVersionsResponseContent.Type;

export const ListContactReferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      ReferenceTypes: Schema_Array(ReferenceType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(6),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactReferencesRequest =
  typeof ListContactReferencesRequest.Type;

export const ListDataTablePrimaryValuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      RecordIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      ),
      PrimaryAttributeValues: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PrimaryAttributeValueFilter)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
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
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataTableSummaryList: Schema_Array(DataTableSummary),
    }),
);

export type ListDataTablesResponseContent =
  typeof ListDataTablesResponseContent.Type;

export const ListEvaluationFormAIVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactInteractionType: ContactInteractionType,
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEvaluationFormAIVersionsRequest =
  typeof ListEvaluationFormAIVersionsRequest.Type;

export const ListEvaluationFormsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EvaluationFormSummaryList: Schema_Array(EvaluationFormSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEvaluationFormsResponseContent =
  typeof ListEvaluationFormsResponseContent.Type;

export const ListExtractionDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExtractionDefinitionSummaryList: Schema_Array(
        ExtractionDefinitionSummary,
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListExtractionDefinitionsResponseContent =
  typeof ListExtractionDefinitionsResponseContent.Type;

export const ListHoursOfOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HoursOfOperationSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperationSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListHoursOfOperationsResponseContent =
  typeof ListHoursOfOperationsResponseContent.Type;

export const ListMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(MetricType)),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMetricsRequest = typeof ListMetricsRequest.Type;

export const ListPhoneNumbersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    PhoneNumberTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhoneNumberType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(6),
        ),
      ),
    ),
    PhoneNumberCountryCodes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhoneNumberCountryCode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListPhoneNumbersRequest = typeof ListPhoneNumbersRequest.Type;

export const ListPhoneNumbersV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100000),
        ),
      ),
    ),
    PhoneNumberCountryCodes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhoneNumberCountryCode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    PhoneNumberTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhoneNumberType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(6),
        ),
      ),
    ),
    PhoneNumberPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_39)),
    ),
  }),
);

export type ListPhoneNumbersV2Request = typeof ListPhoneNumbersV2Request.Type;

export const SearchAvailablePhoneNumbersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TargetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      PhoneNumberCountryCode: PhoneNumberCountryCode,
      PhoneNumberType: PhoneNumberType,
      PhoneNumberPrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_39)),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100000),
          ),
        ),
      ),
    }),
  );

export type SearchAvailablePhoneNumbersRequest =
  typeof SearchAvailablePhoneNumbersRequest.Type;

export const ListPredefinedAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PredefinedAttributeSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PredefinedAttributeSummary)),
      ),
    }),
  );

export type ListPredefinedAttributesResponseContent =
  typeof ListPredefinedAttributesResponseContent.Type;

export const ListPromptsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PromptSummaryList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PromptSummary)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPromptsResponseContent = typeof ListPromptsResponseContent.Type;

export const ListQueueEmailAddressesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      EmailAddressMetadataList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EmailAddressSummary)),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type ListQueueEmailAddressesResponseContent =
  typeof ListQueueEmailAddressesResponseContent.Type;

export const ListQueuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    QueueTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QueueType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListQueuesRequest = typeof ListQueuesRequest.Type;

export const ListQuickConnectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    QuickConnectTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuickConnectType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
      ),
    ),
  }),
);

export type ListQuickConnectsRequest = typeof ListQuickConnectsRequest.Type;

export const ListReplicationFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationFindingsList: Schema_Array(ReplicationFinding),
      ApproximateDriftedResourceCounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ApproximateDriftedResourceCount).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100000),
          ),
        ),
      ),
      ResourceReplicationStatuses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceReplicationStatus).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
          ),
        ),
      ),
    }),
  );

export type ListReplicationFindingsResponseContent =
  typeof ListReplicationFindingsResponseContent.Type;

export const ListRoutingProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoutingProfileSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfileSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRoutingProfilesResponseContent =
  typeof ListRoutingProfilesResponseContent.Type;

export const ListRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    PublishStatus: Schema_optionalKey(
      optionalRestJsonMember(RulePublishStatus),
    ),
    EventSourceName: Schema_optionalKey(
      optionalRestJsonMember(EventSourceName),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRulesRequest = typeof ListRulesRequest.Type;

export const ListSecurityKeysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecurityKeys: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityKey)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSecurityKeysResponseContent =
  typeof ListSecurityKeysResponseContent.Type;

export const ListTrafficDistributionGroupUsersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TrafficDistributionGroupUserSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TrafficDistributionGroupUserSummary).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type ListTrafficDistributionGroupUsersResponseContent =
  typeof ListTrafficDistributionGroupUsersResponseContent.Type;

export const ListUserHierarchyGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserHierarchyGroupSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HierarchyGroupSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListUserHierarchyGroupsResponseContent =
  typeof ListUserHierarchyGroupsResponseContent.Type;

export const ListUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserSummaryList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserSummary)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListUsersResponseContent = typeof ListUsersResponseContent.Type;

export const ListViewsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_27,
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ViewType)),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_40,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListViewsRequest = typeof ListViewsRequest.Type;

export const ListWorkspacePagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      WorkspacePageList: Schema_Array(WorkspacePage),
    }),
  );

export type ListWorkspacePagesResponseContent =
  typeof ListWorkspacePagesResponseContent.Type;

export const ListWorkspacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      WorkspaceSummaryList: Schema_Array(WorkspaceSummary),
    }),
);

export type ListWorkspacesResponseContent =
  typeof ListWorkspacesResponseContent.Type;

export const MonitorContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    UserId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    AllowedMonitorCapabilities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MonitorCapability).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type MonitorContactRequest = typeof MonitorContactRequest.Type;

export const ResumeContactRecordingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      InitialContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      ContactRecordingType: Schema_optionalKey(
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
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(TagSet))),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
    }),
  );

export type SearchResourceTagsResponseContent =
  typeof SearchResourceTagsResponseContent.Type;

export const SearchWorkspaceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      WorkspaceAssociations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkspaceAssociationSearchSummary)),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchWorkspaceAssociationsResponseContent =
  typeof SearchWorkspaceAssociationsResponseContent.Type;

export const StartContactStreamingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      ChatStreamingConfiguration: ChatStreamingConfiguration,
      ClientToken: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
    }),
);

export type StartContactStreamingRequest =
  typeof StartContactStreamingRequest.Type;

export const StartChatContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ParticipantId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ParticipantToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      ContinuedFromContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ConnectionCredentials: Schema_optionalKey(
        optionalRestJsonMember(ConnectionCredentials),
      ),
      Websocket: Schema_optionalKey(optionalRestJsonMember(Websocket)),
      StreamingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
    }),
);

export type StartChatContactResponseContent =
  typeof StartChatContactResponseContent.Type;

export const StartContactEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      EvaluationFormId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      AutoEvaluationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AutoEvaluationConfiguration),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type StartContactEvaluationRequest =
  typeof StartContactEvaluationRequest.Type;

export const StartContactMediaProcessingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      ContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ProcessorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FailureMode: Schema_optionalKey(
        optionalRestJsonMember(ContactMediaProcessingFailureMode),
      ),
    }),
  );

export type StartContactMediaProcessingRequest =
  typeof StartContactMediaProcessingRequest.Type;

export const StopContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    DisconnectReason: Schema_optionalKey(
      optionalRestJsonMember(DisconnectReason),
    ),
  }),
);

export type StopContactRequest = typeof StopContactRequest.Type;

export const TagContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Tags: ContactTagMap,
  }),
);

export type TagContactRequest = typeof TagContactRequest.Type;

export const UpdateContactFlowMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactFlowId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ContactFlowState: Schema_optionalKey(
        optionalRestJsonMember(ContactFlowState),
      ),
    }),
  );

export type UpdateContactFlowMetadataRequest =
  typeof UpdateContactFlowMetadataRequest.Type;

export const UpdateDataTablePrimaryValuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      PrimaryValues: Schema_Array(PrimaryValue),
      NewPrimaryValues: Schema_Array(PrimaryValue),
      LockVersion: DataTableLockVersion,
    }),
  );

export type UpdateDataTablePrimaryValuesRequest =
  typeof UpdateDataTablePrimaryValuesRequest.Type;

export const UpdateQueueStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    QueueId: Schema_String,
    Status: QueueStatus,
  }),
);

export type UpdateQueueStatusRequest = typeof UpdateQueueStatusRequest.Type;

export const UpdateUserNotificationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NotificationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      UserId: Schema_String,
      Status: NotificationStatus,
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type UpdateUserNotificationStatusRequest =
  typeof UpdateUserNotificationStatusRequest.Type;

export const UpdateWorkspaceVisibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      WorkspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Visibility: Visibility,
    }),
  );

export type UpdateWorkspaceVisibilityRequest =
  typeof UpdateWorkspaceVisibilityRequest.Type;

export const ListBotsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LexBots: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LexBotConfig)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBotsResponseContent = typeof ListBotsResponseContent.Type;

export const ListDefaultVocabulariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DefaultVocabularyList: Schema_Array(DefaultVocabulary),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(131070),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListDefaultVocabulariesResponseContent =
  typeof ListDefaultVocabulariesResponseContent.Type;

export const SearchEmailAddressesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      EmailAddresses: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EmailAddressMetadata)),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchEmailAddressesResponseContent =
  typeof SearchEmailAddressesResponseContent.Type;

export const BatchGetFlowAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FlowAssociationSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FlowAssociationSummary)),
      ),
    }),
  );

export type BatchGetFlowAssociationResponseContent =
  typeof BatchGetFlowAssociationResponseContent.Type;

export const ListFlowAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FlowAssociationSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FlowAssociationSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFlowAssociationsResponseContent =
  typeof ListFlowAssociationsResponseContent.Type;

export const DescribePromptResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Prompt: Schema_optionalKey(optionalRestJsonMember(Prompt)),
    }),
);

export type DescribePromptResponseContent =
  typeof DescribePromptResponseContent.Type;

export const SearchPromptsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Prompts: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Prompt))),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchPromptsResponseContent =
  typeof SearchPromptsResponseContent.Type;

export const CreateAuthCodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Scope: AuthScope,
    MaxSessionDurationMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1440).annotate({
            expected: "a value greater than or equal to 1440",
          }),
          Schema_isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    ),
    SessionInactivityDurationMinutes: Schema_Number.annotate({
      default: 0,
    }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(20160).annotate({
        expected: "a value less than or equal to 20160",
      }),
    ),
  }),
);

export type CreateAuthCodeRequest = typeof CreateAuthCodeRequest.Type;

export const DisassociateRoutingProfileQueuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RoutingProfileId: Schema_String,
      QueueReferences: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfileQueueReference)),
      ),
      ManualAssignmentQueueReferences: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfileQueueReference)),
      ),
    }),
  );

export type DisassociateRoutingProfileQueuesRequest =
  typeof DisassociateRoutingProfileQueuesRequest.Type;

export const ListRoutingProfileManualAssignmentQueuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RoutingProfileManualAssignmentQueueConfigSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileManualAssignmentQueueConfigSummary),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type ListRoutingProfileManualAssignmentQueuesResponseContent =
  typeof ListRoutingProfileManualAssignmentQueuesResponseContent.Type;

export const ListRoutingProfileQueuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RoutingProfileQueueConfigSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfileQueueConfigSummary)),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type ListRoutingProfileQueuesResponseContent =
  typeof ListRoutingProfileQueuesResponseContent.Type;

export const ListAssociatedContactsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedContactSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAssociatedContactsResponseContent =
  typeof ListAssociatedContactsResponseContent.Type;

export const DescribeDataTableResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataTable: DataTable,
    }),
  );

export type DescribeDataTableResponseContent =
  typeof DescribeDataTableResponseContent.Type;

export const SearchDataTablesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataTables: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataTable)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchDataTablesResponseContent =
  typeof SearchDataTablesResponseContent.Type;

export const ListIntegrationAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IntegrationAssociationSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IntegrationAssociationSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIntegrationAssociationsResponseContent =
  typeof ListIntegrationAssociationsResponseContent.Type;

export const StartAssistantContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AiAgent: AiAgentInput,
      ParticipantDetails: ParticipantDetails,
      InitialMessage: Schema_optionalKey(optionalRestJsonMember(ChatMessage)),
      Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      PersistentChat: Schema_optionalKey(
        optionalRestJsonMember(PersistentChat),
      ),
      RelatedContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
);

export type StartAssistantContactRequest =
  typeof StartAssistantContactRequest.Type;

export const ListTaskTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskTemplates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TaskTemplateMetadata)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTaskTemplatesResponseContent =
  typeof ListTaskTemplatesResponseContent.Type;

export const ListTestCasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TestCaseSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TestCaseSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListTestCasesResponseContent =
  typeof ListTestCasesResponseContent.Type;

export const ListUseCasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UseCaseSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UseCase)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListUseCasesResponseContent =
  typeof ListUseCasesResponseContent.Type;

export const DescribeVocabularyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Vocabulary: Vocabulary,
    }),
  );

export type DescribeVocabularyResponseContent =
  typeof DescribeVocabularyResponseContent.Type;

export const SearchVocabulariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VocabularySummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VocabularySummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(131070),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type SearchVocabulariesResponseContent =
  typeof SearchVocabulariesResponseContent.Type;

export const ListWorkspaceMediaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Media: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MediaItem)),
      ),
    }),
  );

export type ListWorkspaceMediaResponseContent =
  typeof ListWorkspaceMediaResponseContent.Type;

export const DescribeInstanceAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attribute: Schema_optionalKey(optionalRestJsonMember(Attribute)),
    }),
  );

export type DescribeInstanceAttributeResponseContent =
  typeof DescribeInstanceAttributeResponseContent.Type;

export const ListInstanceAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Attribute)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInstanceAttributesResponseContent =
  typeof ListInstanceAttributesResponseContent.Type;

export const BatchGetAttachedFileMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Files: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttachedFile)),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttachedFileError)),
      ),
    }),
  );

export type BatchGetAttachedFileMetadataResponseContent =
  typeof BatchGetAttachedFileMetadataResponseContent.Type;

export const ListTestCaseExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TestCaseExecutions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TestCaseExecution)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTestCaseExecutionsResponseContent =
  typeof ListTestCaseExecutionsResponseContent.Type;

export const DescribeAgentStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AgentStatus: Schema_optionalKey(optionalRestJsonMember(AgentStatus)),
    }),
  );

export type DescribeAgentStatusResponseContent =
  typeof DescribeAgentStatusResponseContent.Type;

export const SearchAgentStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AgentStatuses: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgentStatus)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchAgentStatusesResponseContent =
  typeof SearchAgentStatusesResponseContent.Type;

export const ListAgentStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AgentStatusSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgentStatusSummary)),
      ),
    }),
  );

export type ListAgentStatusesResponseContent =
  typeof ListAgentStatusesResponseContent.Type;

export const ListContactFlowModulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowModulesSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowModuleSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactFlowModulesResponseContent =
  typeof ListContactFlowModulesResponseContent.Type;

export const ListMetricsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricSummaryList: Schema_Array(MetricSummary),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMetricsResponseContent = typeof ListMetricsResponseContent.Type;

export const ListPhoneNumbersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumberSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPhoneNumbersResponseContent =
  typeof ListPhoneNumbersResponseContent.Type;

export const ListPhoneNumbersV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100000),
          ),
        ),
      ),
      ListPhoneNumbersSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ListPhoneNumbersSummary)),
      ),
    }),
  );

export type ListPhoneNumbersV2ResponseContent =
  typeof ListPhoneNumbersV2ResponseContent.Type;

export const SearchAvailablePhoneNumbersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100000),
          ),
        ),
      ),
      AvailableNumbersList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AvailableNumberSummary)),
      ),
    }),
  );

export type SearchAvailablePhoneNumbersResponseContent =
  typeof SearchAvailablePhoneNumbersResponseContent.Type;

export const ListQueuesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueueSummaryList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(QueueSummary)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListQueuesResponseContent = typeof ListQueuesResponseContent.Type;

export const ListQueueQuickConnectsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      QuickConnectSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QuickConnectSummary)),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type ListQueueQuickConnectsResponseContent =
  typeof ListQueueQuickConnectsResponseContent.Type;

export const ListQuickConnectsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QuickConnectSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QuickConnectSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListQuickConnectsResponseContent =
  typeof ListQuickConnectsResponseContent.Type;

export const ListViewVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ViewVersionSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ViewVersionSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_40,
          ),
        ),
      ),
    }),
);

export type ListViewVersionsResponseContent =
  typeof ListViewVersionsResponseContent.Type;

export const ListViewsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ViewsSummaryList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ViewSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_40,
        ),
      ),
    ),
  }),
);

export type ListViewsResponseContent = typeof ListViewsResponseContent.Type;

export const DescribeContactFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlow: Schema_optionalKey(optionalRestJsonMember(ContactFlow)),
    }),
  );

export type DescribeContactFlowResponseContent =
  typeof DescribeContactFlowResponseContent.Type;

export const SearchContactFlowsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlows: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlow)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchContactFlowsResponseContent =
  typeof SearchContactFlowsResponseContent.Type;

export const ListContactFlowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContactFlowSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactFlowsResponseContent =
  typeof ListContactFlowsResponseContent.Type;

export const BatchCreateDataTableValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Values: Schema_Array(DataTableValue).check(Schema_isMinLength(1)),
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
    Schema_Struct({
      Successful: Schema_Array(BatchCreateDataTableValueSuccessResult),
      Failed: Schema_Array(BatchCreateDataTableValueFailureResult),
    }),
  );

export type BatchCreateDataTableValueResponseContent =
  typeof BatchCreateDataTableValueResponseContent.Type;

export const BatchDeleteDataTableValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Values: Schema_Array(DataTableDeleteValueIdentifier),
    }),
  );

export type BatchDeleteDataTableValueRequest =
  typeof BatchDeleteDataTableValueRequest.Type;

export const BatchDeleteDataTableValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Successful: Schema_Array(BatchDeleteDataTableValueSuccessResult),
      Failed: Schema_Array(BatchDeleteDataTableValueFailureResult),
    }),
  );

export type BatchDeleteDataTableValueResponseContent =
  typeof BatchDeleteDataTableValueResponseContent.Type;

export const BatchDescribeDataTableValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Values: Schema_Array(DataTableValueIdentifier),
    }),
  );

export type BatchDescribeDataTableValueRequest =
  typeof BatchDescribeDataTableValueRequest.Type;

export const BatchUpdateDataTableValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Successful: Schema_Array(BatchUpdateDataTableValueSuccessResult),
      Failed: Schema_Array(BatchUpdateDataTableValueFailureResult),
    }),
  );

export type BatchUpdateDataTableValueResponseContent =
  typeof BatchUpdateDataTableValueResponseContent.Type;

export const EvaluateDataTableValuesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Values: Schema_Array(DataTableValueEvaluationSet),
      TimeZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type EvaluateDataTableValuesRequest =
  typeof EvaluateDataTableValuesRequest.Type;

export const EvaluateDataTableValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Values: Schema_Array(DataTableEvaluatedValue),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type EvaluateDataTableValuesResponseContent =
  typeof EvaluateDataTableValuesResponseContent.Type;

export const DescribeQueueResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Queue: Schema_optionalKey(optionalRestJsonMember(Queue)),
    }),
);

export type DescribeQueueResponseContent =
  typeof DescribeQueueResponseContent.Type;

export const SearchQueuesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Queues: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Queue))),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchQueuesResponseContent =
  typeof SearchQueuesResponseContent.Type;

export const SearchWorkspacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Workspaces: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkspaceSearchSummary)),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchWorkspacesResponseContent =
  typeof SearchWorkspacesResponseContent.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(InvalidRequestExceptionReason),
    ),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Reason: Schema_optionalKey(
        optionalRestJsonMember(ServiceQuotaExceededExceptionReason),
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const BatchDescribeDataTableValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Successful: Schema_Array(BatchDescribeDataTableValueSuccessResult),
      Failed: Schema_Array(BatchDescribeDataTableValueFailureResult),
    }),
  );

export type BatchDescribeDataTableValueResponseContent =
  typeof BatchDescribeDataTableValueResponseContent.Type;

export const ListDataTablePrimaryValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PrimaryValuesList: Schema_Array(RecordPrimaryValue),
    }),
  );

export type ListDataTablePrimaryValuesResponseContent =
  typeof ListDataTablePrimaryValuesResponseContent.Type;

export const ListDataTableValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Values: Schema_Array(DataTableValueSummary),
    }),
  );

export type ListDataTableValuesResponseContent =
  typeof ListDataTableValuesResponseContent.Type;

export const BatchPutContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SuccessfulRequestList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuccessfulRequest)),
      ),
      FailedRequestList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FailedRequest)),
      ),
    }),
);

export type BatchPutContactResponseContent =
  typeof BatchPutContactResponseContent.Type;

export const CreateDataTableAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_10,
      ),
      ValueType: DataTableAttributeValueType,
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(250),
            schemaPattern_11,
          ),
        ),
      ),
      Primary: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Validation: Schema_optionalKey(optionalRestJsonMember(Validation)),
    }),
);

export type CreateDataTableAttributeRequest =
  typeof CreateDataTableAttributeRequest.Type;

export const UpdateDataTableAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      DataTableId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      AttributeName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_10,
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_10,
      ),
      ValueType: DataTableAttributeValueType,
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(250),
            schemaPattern_11,
          ),
        ),
      ),
      Primary: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Validation: Schema_optionalKey(optionalRestJsonMember(Validation)),
    }),
);

export type UpdateDataTableAttributeRequest =
  typeof UpdateDataTableAttributeRequest.Type;

export const CreateHoursOfOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
      TimeZone: Schema_String,
      Config: Schema_Array(HoursOfOperationConfig).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      ParentHoursOfOperationConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParentHoursOfOperationConfig).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateHoursOfOperationRequest =
  typeof CreateHoursOfOperationRequest.Type;

export const UpdateHoursOfOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      HoursOfOperationId: Schema_String,
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
      TimeZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Config: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(HoursOfOperationConfig).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type UpdateHoursOfOperationRequest =
  typeof UpdateHoursOfOperationRequest.Type;

export const CreatePushNotificationRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      PinpointAppArn: Schema_String,
      DeviceToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      DeviceType: DeviceType,
      ContactConfiguration: ContactConfiguration,
    }),
  );

export type CreatePushNotificationRegistrationRequest =
  typeof CreatePushNotificationRegistrationRequest.Type;

export const CreateQuickConnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    QuickConnectConfig: QuickConnectConfig,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateQuickConnectRequest = typeof CreateQuickConnectRequest.Type;

export const UpdateQuickConnectConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      QuickConnectId: Schema_String,
      QuickConnectConfig: QuickConnectConfig,
    }),
);

export type UpdateQuickConnectConfigRequest =
  typeof UpdateQuickConnectConfigRequest.Type;

export const ListSecurityProfileApplicationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Applications: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Application).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type ListSecurityProfileApplicationsResponseContent =
  typeof ListSecurityProfileApplicationsResponseContent.Type;

export const ListSecurityProfileFlowModulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AllowedFlowModules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FlowModule).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type ListSecurityProfileFlowModulesResponseContent =
  typeof ListSecurityProfileFlowModulesResponseContent.Type;

export const ListSecurityProfileAIAgentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AllowedAIAgents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AIAgent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type ListSecurityProfileAIAgentsResponseContent =
  typeof ListSecurityProfileAIAgentsResponseContent.Type;

export const PropertyValidationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      PropertyList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PropertyValidationExceptionProperty),
        ),
      ),
    }),
);

export type PropertyValidationException =
  typeof PropertyValidationException.Type;

export const CreateTestCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_6,
    ),
    Name: Schema_String.check(Schema_isMinLength(1)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Content: Schema_String,
    EntryPoint: Schema_optionalKey(optionalRestJsonMember(TestCaseEntryPoint)),
    InitializationData: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(TestCaseStatus)),
    TestCaseId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }),
);

export type CreateTestCaseRequest = typeof CreateTestCaseRequest.Type;

export const UpdateTestCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_6,
    ),
    TestCaseId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EntryPoint: Schema_optionalKey(optionalRestJsonMember(TestCaseEntryPoint)),
    InitializationData: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(TestCaseStatus)),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }),
);

export type UpdateTestCaseRequest = typeof UpdateTestCaseRequest.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Password: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_26),
      ),
    ),
    IdentityInfo: Schema_optionalKey(optionalRestJsonMember(UserIdentityInfo)),
    PhoneConfig: Schema_optionalKey(optionalRestJsonMember(UserPhoneConfig)),
    DirectoryUserId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SecurityProfileIds: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    RoutingProfileId: Schema_String,
    HierarchyGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    AutoAcceptConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AutoAcceptConfig)),
    ),
    AfterContactWorkConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AfterContactWorkConfigPerChannel)),
    ),
    PhoneNumberConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PhoneNumberConfig)),
    ),
    PersistentConnectionConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PersistentConnectionConfig)),
    ),
    VoiceEnhancementConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VoiceEnhancementConfig)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const UpdateUserConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoAcceptConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AutoAcceptConfig)),
    ),
    AfterContactWorkConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AfterContactWorkConfigPerChannel)),
    ),
    PhoneNumberConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PhoneNumberConfig)),
    ),
    PersistentConnectionConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PersistentConnectionConfig)),
    ),
    VoiceEnhancementConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VoiceEnhancementConfig)),
    ),
    UserId: Schema_String,
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }),
);

export type UpdateUserConfigRequest = typeof UpdateUserConfigRequest.Type;

export const CreateViewResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    View: Schema_optionalKey(optionalRestJsonMember(View)),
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
  Schema_Struct({
    Views: Schema_optionalKey(optionalRestJsonMember(Schema_Array(View))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    ApproximateTotalCount: Schema_optionalKey(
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
    Schema_Struct({
      ContactFlowModule: Schema_optionalKey(
        optionalRestJsonMember(ContactFlowModule),
      ),
    }),
  );

export type DescribeContactFlowModuleResponseContent =
  typeof DescribeContactFlowModuleResponseContent.Type;

export const SearchContactFlowModulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContactFlowModules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactFlowModule)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchContactFlowModulesResponseContent =
  typeof SearchContactFlowModulesResponseContent.Type;

export const ListEvaluationFormVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EvaluationFormVersionSummaryList: Schema_Array(
        EvaluationFormVersionSummary,
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEvaluationFormVersionsResponseContent =
  typeof ListEvaluationFormVersionsResponseContent.Type;

export const SearchEvaluationFormsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EvaluationFormSearchSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EvaluationFormSearchSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchEvaluationFormsResponseContent =
  typeof SearchEvaluationFormsResponseContent.Type;

export const ListInstancesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInstancesResponseContent =
  typeof ListInstancesResponseContent.Type;

export const DescribeNotificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Notification: Notification,
    }),
  );

export type DescribeNotificationResponseContent =
  typeof DescribeNotificationResponseContent.Type;

export const ListNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NotificationSummaryList: Schema_Array(Notification),
    }),
  );

export type ListNotificationsResponseContent =
  typeof ListNotificationsResponseContent.Type;

export const SearchNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Notifications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NotificationSearchSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchNotificationsResponseContent =
  typeof SearchNotificationsResponseContent.Type;

export const DescribePredefinedAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredefinedAttribute: Schema_optionalKey(
        optionalRestJsonMember(PredefinedAttribute),
      ),
    }),
  );

export type DescribePredefinedAttributeResponseContent =
  typeof DescribePredefinedAttributeResponseContent.Type;

export const SearchPredefinedAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredefinedAttributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PredefinedAttribute)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchPredefinedAttributesResponseContent =
  typeof SearchPredefinedAttributesResponseContent.Type;

export const ListSecurityProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityProfileSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityProfileSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSecurityProfilesResponseContent =
  typeof ListSecurityProfilesResponseContent.Type;

export const SearchSecurityProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityProfiles: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityProfileSearchSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchSecurityProfilesResponseContent =
  typeof SearchSecurityProfilesResponseContent.Type;

export const DescribeTrafficDistributionGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrafficDistributionGroup: Schema_optionalKey(
        optionalRestJsonMember(TrafficDistributionGroup),
      ),
    }),
  );

export type DescribeTrafficDistributionGroupResponseContent =
  typeof DescribeTrafficDistributionGroupResponseContent.Type;

export const ListTrafficDistributionGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TrafficDistributionGroupSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TrafficDistributionGroupSummary).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type ListTrafficDistributionGroupsResponseContent =
  typeof ListTrafficDistributionGroupsResponseContent.Type;

export const DescribeUserHierarchyStructureResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HierarchyStructure: Schema_optionalKey(
        optionalRestJsonMember(HierarchyStructure),
      ),
    }),
  );

export type DescribeUserHierarchyStructureResponseContent =
  typeof DescribeUserHierarchyStructureResponseContent.Type;

export const GetContactMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_6,
    ),
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_6,
    ),
    Metrics: Schema_Array(ContactMetricInfo).check(Schema_isMinLength(1)),
  }),
);

export type GetContactMetricsRequest = typeof GetContactMetricsRequest.Type;

export const GetContactMetricsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MetricResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactMetricResult)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetContactMetricsResponseContent =
  typeof GetContactMetricsResponseContent.Type;

export const GetCurrentMetricDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Filters: Filters,
      Groupings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Grouping).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      CurrentMetrics: Schema_Array(CurrentMetric),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
      SortCriteria: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CurrentMetricSortCriteria).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }),
);

export type GetCurrentMetricDataRequest =
  typeof GetCurrentMetricDataRequest.Type;

export const GetEvaluationFormValidationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: EvaluationFormValidationStatus,
      FailureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      EvaluationFormId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      StartedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Findings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EvaluationFormValidationFinding)),
      ),
    }),
  );

export type GetEvaluationFormValidationResponseContent =
  typeof GetEvaluationFormValidationResponseContent.Type;

export const GetTrafficDistributionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TelephonyConfig: Schema_optionalKey(
        optionalRestJsonMember(TelephonyConfig),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
      ),
      SignInConfig: Schema_optionalKey(optionalRestJsonMember(SignInConfig)),
      AgentConfig: Schema_optionalKey(optionalRestJsonMember(AgentConfig)),
      LastFailoverTime: Schema_optionalKey(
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
    Schema_Struct({
      Id: Schema_String.check(schemaPattern),
      TelephonyConfig: Schema_optionalKey(
        optionalRestJsonMember(TelephonyConfig),
      ),
      SignInConfig: Schema_optionalKey(optionalRestJsonMember(SignInConfig)),
      AgentConfig: Schema_optionalKey(optionalRestJsonMember(AgentConfig)),
    }),
  );

export type UpdateTrafficDistributionRequest =
  typeof UpdateTrafficDistributionRequest.Type;

export const ListTestCaseExecutionRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExecutionRecords: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExecutionRecord)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100000),
          ),
        ),
      ),
    }),
  );

export type ListTestCaseExecutionRecordsResponseContent =
  typeof ListTestCaseExecutionRecordsResponseContent.Type;

export const ListUserNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserNotifications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserNotificationSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListUserNotificationsResponseContent =
  typeof ListUserNotificationsResponseContent.Type;

export const SendChatIntegrationEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      DestinationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Subtype: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      Event: ChatEvent,
      NewSessionDetails: Schema_optionalKey(
        optionalRestJsonMember(NewSessionDetails),
      ),
    }),
);

export type SendChatIntegrationEventRequest =
  typeof SendChatIntegrationEventRequest.Type;

export const StartAttachedFileUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FileArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FileId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      CreationTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FileStatus: Schema_optionalKey(optionalRestJsonMember(FileStatusType)),
      CreatedBy: Schema_optionalKey(optionalRestJsonMember(CreatedByInfo)),
      UploadUrlMetadata: Schema_optionalKey(
        optionalRestJsonMember(UploadUrlMetadata),
      ),
    }),
  );

export type StartAttachedFileUploadResponseContent =
  typeof StartAttachedFileUploadResponseContent.Type;

export const StartContactRecordingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      InitialContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      VoiceRecordingConfiguration: VoiceRecordingConfiguration,
    }),
);

export type StartContactRecordingRequest =
  typeof StartContactRecordingRequest.Type;

export const UpdateAttachedFilesConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AttachmentScope: AttachmentScope,
      MaximumSizeLimitInBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(104857600).annotate({
              expected: "a value less than or equal to 104857600",
            }),
          ),
        ),
      ),
      ExtensionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExtensionConfiguration),
      ),
    }),
  );

export type UpdateAttachedFilesConfigurationRequest =
  typeof UpdateAttachedFilesConfigurationRequest.Type;

export const UpdateAttachedFilesConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AttachmentScope: AttachmentScope,
      MaximumSizeLimitInBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(104857600).annotate({
              expected: "a value less than or equal to 104857600",
            }),
          ),
        ),
      ),
      ExtensionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExtensionConfiguration),
      ),
      LastModifiedTime: Schema_optionalKey(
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
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      EmailMessage: UpdateOutboundEmailContent,
    }),
  );

export type UpdateOutboundEmailContactMessageRequest =
  typeof UpdateOutboundEmailContactMessageRequest.Type;

export const UpdateUserHierarchyStructureRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HierarchyStructure: HierarchyStructureUpdate,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }),
  );

export type UpdateUserHierarchyStructureRequest =
  typeof UpdateUserHierarchyStructureRequest.Type;

export const UpdateRoutingProfileQueuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RoutingProfileId: Schema_String,
      QueueConfigs: Schema_Array(RoutingProfileQueueConfig).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type UpdateRoutingProfileQueuesRequest =
  typeof UpdateRoutingProfileQueuesRequest.Type;

export const AssociateRoutingProfileQueuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RoutingProfileId: Schema_String,
      QueueConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileQueueConfig).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      ManualAssignmentQueueConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileManualAssignmentQueueConfig).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type AssociateRoutingProfileQueuesRequest =
  typeof AssociateRoutingProfileQueuesRequest.Type;

export const DescribeUserHierarchyGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HierarchyGroup: Schema_optionalKey(
        optionalRestJsonMember(HierarchyGroup),
      ),
    }),
  );

export type DescribeUserHierarchyGroupResponseContent =
  typeof DescribeUserHierarchyGroupResponseContent.Type;

export const SearchUserHierarchyGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserHierarchyGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HierarchyGroup)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchUserHierarchyGroupsResponseContent =
  typeof SearchUserHierarchyGroupsResponseContent.Type;

export const DescribeDataTableAttributeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attribute: DataTableAttribute,
    }),
  );

export type DescribeDataTableAttributeResponseContent =
  typeof DescribeDataTableAttributeResponseContent.Type;

export const ListDataTableAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Attributes: Schema_Array(DataTableAttribute),
    }),
  );

export type ListDataTableAttributesResponseContent =
  typeof ListDataTableAttributesResponseContent.Type;

export const DescribeHoursOfOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HoursOfOperation: Schema_optionalKey(
        optionalRestJsonMember(HoursOfOperation),
      ),
    }),
  );

export type DescribeHoursOfOperationResponseContent =
  typeof DescribeHoursOfOperationResponseContent.Type;

export const SearchHoursOfOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HoursOfOperations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchHoursOfOperationsResponseContent =
  typeof SearchHoursOfOperationsResponseContent.Type;

export const DescribeQuickConnectResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QuickConnect: Schema_optionalKey(optionalRestJsonMember(QuickConnect)),
    }),
  );

export type DescribeQuickConnectResponseContent =
  typeof DescribeQuickConnectResponseContent.Type;

export const SearchQuickConnectsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QuickConnects: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QuickConnect)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchQuickConnectsResponseContent =
  typeof SearchQuickConnectsResponseContent.Type;

export const ListRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleSummaryList: Schema_Array(RuleSummary),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRulesResponseContent = typeof ListRulesResponseContent.Type;

export const CreateTaskTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    ContactFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    SelfAssignFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    ContactHooks: Schema_optionalKey(
      optionalRestJsonMember(TaskTemplateContactHooks),
    ),
    Constraints: Schema_optionalKey(
      optionalRestJsonMember(TaskTemplateConstraints),
    ),
    Defaults: Schema_optionalKey(optionalRestJsonMember(TaskTemplateDefaults)),
    Status: Schema_optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
    Fields: Schema_Array(TaskTemplateField),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type CreateTaskTemplateRequest = typeof CreateTaskTemplateRequest.Type;

export const GetTaskTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      ContactFlowId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      SelfAssignFlowId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      ContactHooks: Schema_optionalKey(
        optionalRestJsonMember(TaskTemplateContactHooks),
      ),
      Constraints: Schema_optionalKey(
        optionalRestJsonMember(TaskTemplateConstraints),
      ),
      Defaults: Schema_optionalKey(
        optionalRestJsonMember(TaskTemplateDefaults),
      ),
      Fields: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TaskTemplateField)),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetTaskTemplateResponseContent =
  typeof GetTaskTemplateResponseContent.Type;

export const UpdateTaskTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskTemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    ContactFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    SelfAssignFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    ContactHooks: Schema_optionalKey(
      optionalRestJsonMember(TaskTemplateContactHooks),
    ),
    Constraints: Schema_optionalKey(
      optionalRestJsonMember(TaskTemplateConstraints),
    ),
    Defaults: Schema_optionalKey(optionalRestJsonMember(TaskTemplateDefaults)),
    Status: Schema_optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaskTemplateField)),
    ),
  }),
);

export type UpdateTaskTemplateRequest = typeof UpdateTaskTemplateRequest.Type;

export const UpdateTaskTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      ContactFlowId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      SelfAssignFlowId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      ContactHooks: Schema_optionalKey(
        optionalRestJsonMember(TaskTemplateContactHooks),
      ),
      Constraints: Schema_optionalKey(
        optionalRestJsonMember(TaskTemplateConstraints),
      ),
      Defaults: Schema_optionalKey(
        optionalRestJsonMember(TaskTemplateDefaults),
      ),
      Fields: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TaskTemplateField)),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateTaskTemplateResponseContent =
  typeof UpdateTaskTemplateResponseContent.Type;

export const DescribeTestCaseResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TestCase: Schema_optionalKey(optionalRestJsonMember(TestCase)),
    }),
);

export type DescribeTestCaseResponseContent =
  typeof DescribeTestCaseResponseContent.Type;

export const SearchTestCasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TestCases: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TestCase)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchTestCasesResponseContent =
  typeof SearchTestCasesResponseContent.Type;

export const DescribeUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      User: Schema_optionalKey(optionalRestJsonMember(User)),
    }),
);

export type DescribeUserResponseContent =
  typeof DescribeUserResponseContent.Type;

export const SearchUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Users: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserSearchSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    ApproximateTotalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type SearchUsersResponseContent = typeof SearchUsersResponseContent.Type;

export const DescribeAttachedFilesConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachedFilesConfiguration: AttachedFilesConfiguration,
    }),
  );

export type DescribeAttachedFilesConfigurationResponseContent =
  typeof DescribeAttachedFilesConfigurationResponseContent.Type;

export const ListAttachedFilesConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachedFilesConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttachedFilesConfigurationSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAttachedFilesConfigurationsResponseContent =
  typeof ListAttachedFilesConfigurationsResponseContent.Type;

export const ListContactReferencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReferenceSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReferenceSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactReferencesResponseContent =
  typeof ListContactReferencesResponseContent.Type;

export const CreateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    RelatedContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    References: Schema_optionalKey(optionalRestJsonMember(ContactReferences)),
    Channel: Channel,
    InitiationMethod: ContactInitiationMethod,
    ExpiryDurationInMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    UserInfo: Schema_optionalKey(optionalRestJsonMember(UserInfo)),
    InitiateAs: Schema_optionalKey(optionalRestJsonMember(InitiateAs)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    SegmentAttributes: Schema_optionalKey(
      optionalRestJsonMember(SegmentAttributes),
    ),
    PreviousContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type CreateContactRequest = typeof CreateContactRequest.Type;

export const StartChatContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactFlowId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    ParticipantDetails: ParticipantDetails,
    ParticipantConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ParticipantConfiguration),
    ),
    InitialMessage: Schema_optionalKey(optionalRestJsonMember(ChatMessage)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    ChatDurationInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(10080).annotate({
            expected: "a value less than or equal to 10080",
          }),
        ),
      ),
    ),
    SupportedMessagingContentTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
    ),
    PersistentChat: Schema_optionalKey(optionalRestJsonMember(PersistentChat)),
    RelatedContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    SegmentAttributes: Schema_optionalKey(
      optionalRestJsonMember(SegmentAttributes),
    ),
    CustomerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    DisconnectOnCustomerExit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DisconnectOnCustomerExitParticipantType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    ConnectionTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConnectionType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    ChatStreamingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ChatStreamingConfiguration),
    ),
  }),
);

export type StartChatContactRequest = typeof StartChatContactRequest.Type;

export const StartOutboundChatContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourceEndpoint: Endpoint,
      DestinationEndpoint: Endpoint,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      SegmentAttributes: SegmentAttributes,
      Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      ContactFlowId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      ChatDurationInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(10080).annotate({
              expected: "a value less than or equal to 10080",
            }),
          ),
        ),
      ),
      ParticipantDetails: Schema_optionalKey(
        optionalRestJsonMember(ParticipantDetails),
      ),
      InitialSystemMessage: Schema_optionalKey(
        optionalRestJsonMember(ChatMessage),
      ),
      InitialTemplatedSystemMessage: Schema_optionalKey(
        optionalRestJsonMember(TemplatedMessageConfig),
      ),
      RelatedContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      SupportedMessagingContentTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
);

export type StartOutboundChatContactRequest =
  typeof StartOutboundChatContactRequest.Type;

export const StartTaskContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    PreviousContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    ContactFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
    References: Schema_optionalKey(optionalRestJsonMember(ContactReferences)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    ScheduledTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TaskTemplateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    QuickConnectId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RelatedContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    SegmentAttributes: Schema_optionalKey(
      optionalRestJsonMember(SegmentAttributes),
    ),
    Attachments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TaskAttachment)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
  }),
);

export type StartTaskContactRequest = typeof StartTaskContactRequest.Type;

export const UpdateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    References: Schema_optionalKey(optionalRestJsonMember(ContactReferences)),
    SegmentAttributes: Schema_optionalKey(
      optionalRestJsonMember(SegmentAttributes),
    ),
    QueueInfo: Schema_optionalKey(optionalRestJsonMember(QueueInfoInput)),
    UserInfo: Schema_optionalKey(optionalRestJsonMember(UserInfo)),
    CustomerEndpoint: Schema_optionalKey(optionalRestJsonMember(Endpoint)),
    SystemEndpoint: Schema_optionalKey(optionalRestJsonMember(Endpoint)),
    AdditionalRecipients: Schema_optionalKey(
      optionalRestJsonMember(NullableAdditionalRecipients),
    ),
  }),
);

export type UpdateContactRequest = typeof UpdateContactRequest.Type;

export const CreateExtractionDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
      ),
      ExtractionConfiguration: ExtractionConfiguration,
      Display: Schema_optionalKey(
        optionalRestJsonMember(ExtractionDefinitionDisplay),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateExtractionDefinitionRequest =
  typeof CreateExtractionDefinitionRequest.Type;

export const UpdateExtractionDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      ExtractionDefinitionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
      ),
      ExtractionConfiguration: ExtractionConfiguration,
      Display: Schema_optionalKey(
        optionalRestJsonMember(ExtractionDefinitionDisplay),
      ),
    }),
  );

export type UpdateExtractionDefinitionRequest =
  typeof UpdateExtractionDefinitionRequest.Type;

export const CreateHoursOfOperationOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      HoursOfOperationId: Schema_String,
      Name: Schema_String.check(schemaPattern_13),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      Config: Schema_Array(HoursOfOperationOverrideConfig).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      EffectiveFrom: Schema_String.check(schemaPattern_15),
      EffectiveTill: Schema_String.check(schemaPattern_15),
      RecurrenceConfig: Schema_optionalKey(
        optionalRestJsonMember(RecurrenceConfig),
      ),
      OverrideType: Schema_optionalKey(optionalRestJsonMember(OverrideType)),
    }),
  );

export type CreateHoursOfOperationOverrideRequest =
  typeof CreateHoursOfOperationOverrideRequest.Type;

export const UpdateHoursOfOperationOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      HoursOfOperationId: Schema_String,
      HoursOfOperationOverrideId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      Config: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(HoursOfOperationOverrideConfig).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      EffectiveFrom: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      EffectiveTill: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      RecurrenceConfig: Schema_optionalKey(
        optionalRestJsonMember(RecurrenceConfig),
      ),
      OverrideType: Schema_optionalKey(optionalRestJsonMember(OverrideType)),
    }),
  );

export type UpdateHoursOfOperationOverrideRequest =
  typeof UpdateHoursOfOperationOverrideRequest.Type;

export const CreateParticipantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    ParticipantDetails: ParticipantDetailsToAdd,
  }),
);

export type CreateParticipantRequest = typeof CreateParticipantRequest.Type;

export const StartWebRTCContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    ContactFlowId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    AllowedCapabilities: Schema_optionalKey(
      optionalRestJsonMember(AllowedCapabilities),
    ),
    ParticipantDetails: ParticipantDetails,
    RelatedContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    References: Schema_optionalKey(optionalRestJsonMember(ContactReferences)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    SegmentAttributes: Schema_optionalKey(
      optionalRestJsonMember(SegmentAttributes),
    ),
  }),
);

export type StartWebRTCContactRequest = typeof StartWebRTCContactRequest.Type;

export const DescribeInstanceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Instance: Schema_optionalKey(optionalRestJsonMember(Instance)),
      ReplicationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfiguration),
      ),
    }),
);

export type DescribeInstanceResponseContent =
  typeof DescribeInstanceResponseContent.Type;

export const DescribePhoneNumberResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClaimedPhoneNumberSummary: Schema_optionalKey(
        optionalRestJsonMember(ClaimedPhoneNumberSummary),
      ),
    }),
  );

export type DescribePhoneNumberResponseContent =
  typeof DescribePhoneNumberResponseContent.Type;

export const GetCurrentUserDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Filters: UserDataFilters,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type GetCurrentUserDataRequest = typeof GetCurrentUserDataRequest.Type;

export const GetCurrentUserDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      UserDataList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserData)),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetCurrentUserDataResponseContent =
  typeof GetCurrentUserDataResponseContent.Type;

export const GetEffectiveHoursOfOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EffectiveHoursOfOperationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EffectiveHoursOfOperations)),
      ),
      EffectiveOverrideHoursList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EffectiveOverrideHours)),
      ),
      TimeZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetEffectiveHoursOfOperationsResponseContent =
  typeof GetEffectiveHoursOfOperationsResponseContent.Type;

export const GetMetricDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Filters: Filters,
    Groupings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Grouping).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    HistoricalMetrics: Schema_Array(HistoricalMetric),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type GetMetricDataRequest = typeof GetMetricDataRequest.Type;

export const GetMetricDataV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Interval: Schema_optionalKey(optionalRestJsonMember(IntervalDetails)),
    Filters: Schema_Array(FilterV2).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    Groupings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
      ),
    ),
    Metrics: Schema_Array(MetricV2),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type GetMetricDataV2Request = typeof GetMetricDataV2Request.Type;

export const ListContactEvaluationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EvaluationSummaryList: Schema_Array(EvaluationSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListContactEvaluationsResponseContent =
  typeof ListContactEvaluationsResponseContent.Type;

export const SearchContactEvaluationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EvaluationSearchSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EvaluationSearchSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchContactEvaluationsResponseContent =
  typeof SearchContactEvaluationsResponseContent.Type;

export const ListEvaluationFormAIVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AIVersionSummaries: Schema_Array(EvaluationFormAIVersionSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEvaluationFormAIVersionsResponseContent =
  typeof ListEvaluationFormAIVersionsResponseContent.Type;

export const SearchContactFlowModulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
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
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(ContactFlowModuleSearchFilter),
      ),
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(ContactFlowModuleSearchCriteria),
      ),
    }),
);

export type SearchContactFlowModulesRequest =
  typeof SearchContactFlowModulesRequest.Type;

export const SearchEmailAddressesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressSearchCriteria),
      ),
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressSearchFilter),
      ),
    }),
);

export type SearchEmailAddressesRequest =
  typeof SearchEmailAddressesRequest.Type;

export const SearchHoursOfOperationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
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
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(HoursOfOperationSearchFilter),
      ),
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(HoursOfOperationSearchCriteria),
      ),
    }),
);

export type SearchHoursOfOperationsRequest =
  typeof SearchHoursOfOperationsRequest.Type;

export const SearchPredefinedAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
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
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(PredefinedAttributeSearchCriteria),
      ),
    }),
  );

export type SearchPredefinedAttributesRequest =
  typeof SearchPredefinedAttributesRequest.Type;

export const SearchPromptsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    SearchFilter: Schema_optionalKey(
      optionalRestJsonMember(PromptSearchFilter),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(PromptSearchCriteria),
    ),
  }),
);

export type SearchPromptsRequest = typeof SearchPromptsRequest.Type;

export const SearchQueuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    SearchFilter: Schema_optionalKey(optionalRestJsonMember(QueueSearchFilter)),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(QueueSearchCriteria),
    ),
  }),
);

export type SearchQueuesRequest = typeof SearchQueuesRequest.Type;

export const SearchQuickConnectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    SearchFilter: Schema_optionalKey(
      optionalRestJsonMember(QuickConnectSearchFilter),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(QuickConnectSearchCriteria),
    ),
  }),
);

export type SearchQuickConnectsRequest = typeof SearchQuickConnectsRequest.Type;

export const SearchRoutingProfilesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(RoutingProfileSearchFilter),
      ),
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(RoutingProfileSearchCriteria),
      ),
    }),
);

export type SearchRoutingProfilesRequest =
  typeof SearchRoutingProfilesRequest.Type;

export const SearchSecurityProfilesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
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
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(SecurityProfileSearchCriteria),
      ),
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(SecurityProfilesSearchFilter),
      ),
    }),
);

export type SearchSecurityProfilesRequest =
  typeof SearchSecurityProfilesRequest.Type;

export const SearchTestCasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_6,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    SearchFilter: Schema_optionalKey(
      optionalRestJsonMember(TestCaseSearchFilter),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(TestCaseSearchCriteria),
    ),
  }),
);

export type SearchTestCasesRequest = typeof SearchTestCasesRequest.Type;

export const SearchResourceTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_6,
    ),
    ResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(ResourceTagsSearchCriteria),
    ),
  }),
);

export type SearchResourceTagsRequest = typeof SearchResourceTagsRequest.Type;

export const SearchMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
    SearchFilter: Schema_optionalKey(
      optionalRestJsonMember(MetricSearchFilter),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(MetricSearchCriteria),
    ),
  }),
);

export type SearchMetricsRequest = typeof SearchMetricsRequest.Type;

export const SearchHoursOfOperationOverridesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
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
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(HoursOfOperationSearchFilter),
      ),
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(HoursOfOperationOverrideSearchCriteria),
      ),
    }),
  );

export type SearchHoursOfOperationOverridesRequest =
  typeof SearchHoursOfOperationOverridesRequest.Type;

export const StartContactConversationalAnalyticsJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      AnalyticsModes: Schema_Array(AnalyticsMode),
      AnalyticsConfiguration: AnalyticsConfiguration,
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type StartContactConversationalAnalyticsJobRequest =
  typeof StartContactConversationalAnalyticsJobRequest.Type;

export const StartEmailContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    FromEmailAddress: EmailAddressInfo,
    DestinationEmailAddress: Schema_String.annotate({
      format: "password",
    }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_12,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    References: Schema_optionalKey(optionalRestJsonMember(ContactReferences)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    EmailMessage: InboundEmailContent,
    AdditionalRecipients: Schema_optionalKey(
      optionalRestJsonMember(InboundAdditionalRecipients),
    ),
    Attachments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EmailAttachment)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    ContactFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    RelatedContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    SegmentAttributes: Schema_optionalKey(
      optionalRestJsonMember(SegmentAttributes),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type StartEmailContactRequest = typeof StartEmailContactRequest.Type;

export const SubmitContactEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      EvaluationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      Answers: Schema_optionalKey(
        optionalRestJsonMember(EvaluationAnswersInputMap),
      ),
      Notes: Schema_optionalKey(optionalRestJsonMember(EvaluationNotesMap)),
      SubmittedBy: Schema_optionalKey(
        optionalRestJsonMember(EvaluatorUserUnion),
      ),
    }),
);

export type SubmitContactEvaluationRequest =
  typeof SubmitContactEvaluationRequest.Type;

export const UpdateContactEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      EvaluationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      Answers: Schema_optionalKey(
        optionalRestJsonMember(EvaluationAnswersInputMap),
      ),
      Notes: Schema_optionalKey(optionalRestJsonMember(EvaluationNotesMap)),
      UpdatedBy: Schema_optionalKey(optionalRestJsonMember(EvaluatorUserUnion)),
    }),
);

export type UpdateContactEvaluationRequest =
  typeof UpdateContactEvaluationRequest.Type;

export const SendOutboundEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    FromEmailAddress: EmailAddressInfo,
    DestinationEmailAddress: EmailAddressInfo,
    AdditionalRecipients: Schema_optionalKey(
      optionalRestJsonMember(OutboundAdditionalRecipients),
    ),
    EmailMessage: OutboundEmailContent,
    TrafficType: TrafficType,
    SourceCampaign: Schema_optionalKey(optionalRestJsonMember(SourceCampaign)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }),
);

export type SendOutboundEmailRequest = typeof SendOutboundEmailRequest.Type;

export const StartOutboundEmailContactRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      FromEmailAddress: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressInfo),
      ),
      DestinationEmailAddress: EmailAddressInfo,
      AdditionalRecipients: Schema_optionalKey(
        optionalRestJsonMember(OutboundAdditionalRecipients),
      ),
      EmailMessage: OutboundEmailContent,
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type StartOutboundEmailContactRequest =
  typeof StartOutboundEmailContactRequest.Type;

export const GetCurrentMetricDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MetricResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CurrentMetricResult)),
      ),
      DataSnapshotTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetCurrentMetricDataResponseContent =
  typeof GetCurrentMetricDataResponseContent.Type;

export const GetMetricDataV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MetricResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricResultV2)),
      ),
    }),
);

export type GetMetricDataV2ResponseContent =
  typeof GetMetricDataV2ResponseContent.Type;

export const DescribeExtractionDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExtractionDefinition: ExtractionDefinition,
    }),
  );

export type DescribeExtractionDefinitionResponseContent =
  typeof DescribeExtractionDefinitionResponseContent.Type;

export const DescribeHoursOfOperationOverrideResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HoursOfOperationOverride: Schema_optionalKey(
        optionalRestJsonMember(HoursOfOperationOverride),
      ),
    }),
  );

export type DescribeHoursOfOperationOverrideResponseContent =
  typeof DescribeHoursOfOperationOverrideResponseContent.Type;

export const ListHoursOfOperationOverridesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      HoursOfOperationOverrideList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperationOverride)),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      LastModifiedTime: Schema_optionalKey(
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
    Schema_Struct({
      HoursOfOperationOverrides: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HoursOfOperationOverride)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchHoursOfOperationOverridesResponseContent =
  typeof SearchHoursOfOperationOverridesResponseContent.Type;

export const SearchRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rules: Schema_Array(RuleSearchSummary),
    ApproximateTotalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
  }),
);

export type SearchRulesResponseContent = typeof SearchRulesResponseContent.Type;

export const ListRealtimeContactAnalysisSegmentsV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100000),
          ),
        ),
      ),
      OutputType: RealTimeContactAnalysisOutputType,
      SegmentTypes: Schema_Array(RealTimeContactAnalysisSegmentType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(7),
      ),
      ListFilter: Schema_optionalKey(
        optionalRestJsonMember(RealTimeContactAnalysisSegmentsFilter),
      ),
    }),
  );

export type ListRealtimeContactAnalysisSegmentsV2Request =
  typeof ListRealtimeContactAnalysisSegmentsV2Request.Type;

export const SearchAgentStatusesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    SearchFilter: Schema_optionalKey(
      optionalRestJsonMember(AgentStatusSearchFilter),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(AgentStatusSearchCriteria),
    ),
  }),
);

export type SearchAgentStatusesRequest = typeof SearchAgentStatusesRequest.Type;

export const SearchDataTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    SearchFilter: Schema_optionalKey(
      optionalRestJsonMember(DataTableSearchFilter),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(DataTableSearchCriteria),
    ),
  }),
);

export type SearchDataTablesRequest = typeof SearchDataTablesRequest.Type;

export const SearchEvaluationFormsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormSearchCriteria),
      ),
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormSearchFilter),
      ),
    }),
);

export type SearchEvaluationFormsRequest =
  typeof SearchEvaluationFormsRequest.Type;

export const SearchNotificationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
    SearchFilter: Schema_optionalKey(
      optionalRestJsonMember(NotificationSearchFilter),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(NotificationSearchCriteria),
    ),
  }),
);

export type SearchNotificationsRequest = typeof SearchNotificationsRequest.Type;

export const SearchUserHierarchyGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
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
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(UserHierarchyGroupSearchFilter),
      ),
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(UserHierarchyGroupSearchCriteria),
      ),
    }),
  );

export type SearchUserHierarchyGroupsRequest =
  typeof SearchUserHierarchyGroupsRequest.Type;

export const SearchViewsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
      schemaPattern_6,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    SearchFilter: Schema_optionalKey(optionalRestJsonMember(ViewSearchFilter)),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(ViewSearchCriteria),
    ),
  }),
);

export type SearchViewsRequest = typeof SearchViewsRequest.Type;

export const SearchWorkspaceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(WorkspaceAssociationSearchFilter),
      ),
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(WorkspaceAssociationSearchCriteria),
      ),
    }),
  );

export type SearchWorkspaceAssociationsRequest =
  typeof SearchWorkspaceAssociationsRequest.Type;

export const SearchWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    SearchFilter: Schema_optionalKey(
      optionalRestJsonMember(WorkspaceSearchFilter),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(WorkspaceSearchCriteria),
    ),
  }),
);

export type SearchWorkspacesRequest = typeof SearchWorkspacesRequest.Type;

export const SearchRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(RulesSearchCriteria),
    ),
    SearchFilter: Schema_optionalKey(optionalRestJsonMember(RulesSearchFilter)),
  }),
);

export type SearchRulesRequest = typeof SearchRulesRequest.Type;

export const AssociateInstanceStorageConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ResourceType: InstanceStorageResourceType,
      StorageConfig: InstanceStorageConfig,
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type AssociateInstanceStorageConfigRequest =
  typeof AssociateInstanceStorageConfigRequest.Type;

export const DescribeInstanceStorageConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StorageConfig: Schema_optionalKey(
        optionalRestJsonMember(InstanceStorageConfig),
      ),
    }),
  );

export type DescribeInstanceStorageConfigResponseContent =
  typeof DescribeInstanceStorageConfigResponseContent.Type;

export const ListInstanceStorageConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StorageConfigs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceStorageConfig)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInstanceStorageConfigsResponseContent =
  typeof ListInstanceStorageConfigsResponseContent.Type;

export const UpdateInstanceStorageConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ResourceType: InstanceStorageResourceType,
      StorageConfig: InstanceStorageConfig,
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type UpdateInstanceStorageConfigRequest =
  typeof UpdateInstanceStorageConfigRequest.Type;

export const CreateRoutingProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
      ),
      Description: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(250),
      ),
      DefaultOutboundQueueId: Schema_String,
      QueueConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileQueueConfig).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      ManualAssignmentQueueConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RoutingProfileManualAssignmentQueueConfig).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      MediaConcurrencies: Schema_Array(MediaConcurrency),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      AgentAvailabilityTimer: Schema_optionalKey(
        optionalRestJsonMember(AgentAvailabilityTimer),
      ),
    }),
);

export type CreateRoutingProfileRequest =
  typeof CreateRoutingProfileRequest.Type;

export const UpdateRoutingProfileConcurrencyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      RoutingProfileId: Schema_String,
      MediaConcurrencies: Schema_Array(MediaConcurrency),
    }),
  );

export type UpdateRoutingProfileConcurrencyRequest =
  typeof UpdateRoutingProfileConcurrencyRequest.Type;

export const SendOutboundWebNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      BrowserId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
      ),
      SessionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
      ),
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
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    SearchFilter: Schema_optionalKey(
      optionalRestJsonMember(ContactFlowSearchFilter),
    ),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(ContactFlowSearchCriteria),
    ),
  }),
);

export type SearchContactFlowsRequest = typeof SearchContactFlowsRequest.Type;

export const GetMetricDataResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MetricResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HistoricalMetricResult)),
      ),
    }),
);

export type GetMetricDataResponseContent =
  typeof GetMetricDataResponseContent.Type;

export const SearchUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    SearchFilter: Schema_optionalKey(optionalRestJsonMember(UserSearchFilter)),
    SearchCriteria: Schema_optionalKey(
      optionalRestJsonMember(UserSearchCriteria),
    ),
  }),
);

export type SearchUsersRequest = typeof SearchUsersRequest.Type;

export const DescribeRoutingProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoutingProfile: Schema_optionalKey(
        optionalRestJsonMember(RoutingProfile),
      ),
    }),
  );

export type DescribeRoutingProfileResponseContent =
  typeof DescribeRoutingProfileResponseContent.Type;

export const SearchRoutingProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoutingProfiles: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingProfile)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2500),
          ),
        ),
      ),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SearchRoutingProfilesResponseContent =
  typeof SearchRoutingProfilesResponseContent.Type;

export const SearchContactEvaluationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
      SearchCriteria: Schema_optionalKey(
        optionalRestJsonMember(EvaluationSearchCriteria),
      ),
      SearchFilter: Schema_optionalKey(
        optionalRestJsonMember(EvaluationSearchFilter),
      ),
    }),
);

export type SearchContactEvaluationsRequest =
  typeof SearchContactEvaluationsRequest.Type;

export const CreateMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    MetricCalculation: MetricCalculation,
    Unit: MetricUnit,
    Status: Schema_optionalKey(optionalRestJsonMember(MetricStatus)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    PositiveTrendIndicator: Schema_optionalKey(
      optionalRestJsonMember(TrendIndicator),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateMetricRequest = typeof CreateMetricRequest.Type;

export const UpdateMetricContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    MetricId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
    ),
    MetricCalculation: Schema_optionalKey(
      optionalRestJsonMember(MetricCalculation),
    ),
    Unit: Schema_optionalKey(optionalRestJsonMember(MetricUnit)),
    PositiveTrendIndicator: Schema_optionalKey(
      optionalRestJsonMember(TrendIndicator),
    ),
  }),
);

export type UpdateMetricContentRequest = typeof UpdateMetricContentRequest.Type;

export const CreateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_20,
    ),
    TriggerEventSource: RuleTriggerEventSource,
    Function: Schema_String,
    Actions: Schema_Array(RuleAction),
    PublishStatus: RulePublishStatus,
    PreEvaluationFilters: Schema_optionalKey(
      optionalRestJsonMember(PreEvaluationFilters),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRuleRequest = typeof CreateRuleRequest.Type;

export const UpdateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_20,
    ),
    Function: Schema_String,
    Actions: Schema_Array(RuleAction),
    PublishStatus: RulePublishStatus,
    PreEvaluationFilters: Schema_optionalKey(
      optionalRestJsonMember(PreEvaluationFilters),
    ),
  }),
);

export type UpdateRuleRequest = typeof UpdateRuleRequest.Type;

export const CreateSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecurityProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_21,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
        ),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      AllowedAccessControlTags: Schema_optionalKey(
        optionalRestJsonMember(AllowedAccessControlTags),
      ),
      TagRestrictedResources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
      Applications: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Application).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      HierarchyRestrictedResources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
      ),
      AllowedAccessControlHierarchyGroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AllowedFlowModules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FlowModule).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      AllowedAIAgents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AIAgent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      GranularAccessControlConfiguration: Schema_optionalKey(
        optionalRestJsonMember(GranularAccessControlConfiguration),
      ),
    }),
);

export type CreateSecurityProfileRequest =
  typeof CreateSecurityProfileRequest.Type;

export const UpdateSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
        ),
      ),
      SecurityProfileId: Schema_String,
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AllowedAccessControlTags: Schema_optionalKey(
        optionalRestJsonMember(AllowedAccessControlTags),
      ),
      TagRestrictedResources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
      Applications: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Application).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      HierarchyRestrictedResources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
      ),
      AllowedAccessControlHierarchyGroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AllowedFlowModules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FlowModule).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      AllowedAIAgents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AIAgent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      GranularAccessControlConfiguration: Schema_optionalKey(
        optionalRestJsonMember(GranularAccessControlConfiguration),
      ),
    }),
);

export type UpdateSecurityProfileRequest =
  typeof UpdateSecurityProfileRequest.Type;

export const CreateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_33,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_34,
        ),
      ),
    ),
    Theme: Schema_optionalKey(optionalRestJsonMember(WorkspaceTheme)),
    Title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(127),
          schemaPattern_35,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateWorkspaceRequest = typeof CreateWorkspaceRequest.Type;

export const UpdateWorkspaceThemeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      WorkspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Theme: Schema_optionalKey(optionalRestJsonMember(WorkspaceTheme)),
    }),
);

export type UpdateWorkspaceThemeRequest =
  typeof UpdateWorkspaceThemeRequest.Type;

export const SearchContactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    TimeRange: SearchContactsTimeRange,
    SearchCriteria: Schema_optionalKey(optionalRestJsonMember(SearchCriteria)),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100000),
        ),
      ),
    ),
    Sort: Schema_optionalKey(optionalRestJsonMember(Sort)),
  }),
);

export type SearchContactsRequest = typeof SearchContactsRequest.Type;

export const StartOutboundVoiceContactRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      References: Schema_optionalKey(optionalRestJsonMember(ContactReferences)),
      RelatedContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      DestinationPhoneNumber: Schema_String.check(schemaPattern_2),
      ContactFlowId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      SourcePhoneNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      QueueId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      AnswerMachineDetectionConfig: Schema_optionalKey(
        optionalRestJsonMember(AnswerMachineDetectionConfig),
      ),
      CampaignId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      TrafficType: Schema_optionalKey(optionalRestJsonMember(TrafficType)),
      OutboundStrategy: Schema_optionalKey(
        optionalRestJsonMember(OutboundStrategy),
      ),
      RingTimeoutInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            Schema_isLessThanOrEqualTo(60).annotate({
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
    Schema_Struct({
      ConnectionData: Schema_optionalKey(
        optionalRestJsonMember(ConnectionData),
      ),
      ContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ParticipantId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ParticipantToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
  );

export type StartWebRTCContactResponseContent =
  typeof StartWebRTCContactResponseContent.Type;

export const UpdateParticipantRoleConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      ChannelConfiguration: UpdateParticipantRoleConfigChannelInfo,
    }),
  );

export type UpdateParticipantRoleConfigRequest =
  typeof UpdateParticipantRoleConfigRequest.Type;

export const DescribeMetricResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Metric: MetricDefinition,
    }),
);

export type DescribeMetricResponseContent =
  typeof DescribeMetricResponseContent.Type;

export const SearchMetricsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Metrics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDefinition)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApproximateTotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchMetricsResponseContent =
  typeof SearchMetricsResponseContent.Type;

export const DescribeRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Rule: Rule,
    }),
);

export type DescribeRuleResponseContent =
  typeof DescribeRuleResponseContent.Type;

export const DescribeSecurityProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityProfile: Schema_optionalKey(
        optionalRestJsonMember(SecurityProfile),
      ),
    }),
  );

export type DescribeSecurityProfileResponseContent =
  typeof DescribeSecurityProfileResponseContent.Type;

export const DescribeWorkspaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Workspace: Workspace,
    }),
  );

export type DescribeWorkspaceResponseContent =
  typeof DescribeWorkspaceResponseContent.Type;

export const BatchPutContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    ContactDataRequestList: Schema_Array(ContactDataRequest).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type BatchPutContactRequest = typeof BatchPutContactRequest.Type;

export const UpdateContactRoutingDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      ContactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      QueueTimeAdjustmentSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      QueuePriority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(9223372036854776000).annotate({
              expected: "a value less than or equal to 9223372036854776000",
            }),
          ),
        ),
      ),
      RoutingCriteria: Schema_optionalKey(
        optionalRestJsonMember(RoutingCriteriaInput),
      ),
    }),
);

export type UpdateContactRoutingDataRequest =
  typeof UpdateContactRoutingDataRequest.Type;

export const ListRealtimeContactAnalysisSegmentsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Channel: RealTimeContactAnalysisSupportedChannel,
      Status: RealTimeContactAnalysisStatus,
      Segments: Schema_Array(RealtimeContactAnalysisSegment),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100000),
          ),
        ),
      ),
    }),
  );

export type ListRealtimeContactAnalysisSegmentsV2ResponseContent =
  typeof ListRealtimeContactAnalysisSegmentsV2ResponseContent.Type;

export const DescribeContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Contact: Schema_optionalKey(optionalRestJsonMember(Contact)),
    }),
);

export type DescribeContactResponseContent =
  typeof DescribeContactResponseContent.Type;

export const SearchContactsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Contacts: Schema_Array(ContactSearchSummary),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100000),
          ),
        ),
      ),
      TotalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type SearchContactsResponseContent =
  typeof SearchContactsResponseContent.Type;

export const CreateEvaluationFormRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Title: Schema_String,
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Items: Schema_Array(EvaluationFormItem),
      ScoringStrategy: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormScoringStrategy),
      ),
      AutoEvaluationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormAutoEvaluationConfiguration),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      AsDraft: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      ReviewConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EvaluationReviewConfiguration),
      ),
      TargetConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormTargetConfiguration),
      ),
      LanguageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormLanguageConfiguration),
      ),
      AIVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
);

export type CreateEvaluationFormRequest =
  typeof CreateEvaluationFormRequest.Type;

export const UpdateEvaluationFormRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      EvaluationFormId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      CreateNewVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Title: Schema_String,
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Items: Schema_Array(EvaluationFormItem),
      ScoringStrategy: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormScoringStrategy),
      ),
      AutoEvaluationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormAutoEvaluationConfiguration),
      ),
      ReviewConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EvaluationReviewConfiguration),
      ),
      AsDraft: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      TargetConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormTargetConfiguration),
      ),
      LanguageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EvaluationFormLanguageConfiguration),
      ),
      AIVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
);

export type UpdateEvaluationFormRequest =
  typeof UpdateEvaluationFormRequest.Type;

export const DescribeEvaluationFormResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EvaluationForm: EvaluationForm,
    }),
  );

export type DescribeEvaluationFormResponseContent =
  typeof DescribeEvaluationFormResponseContent.Type;

export const DescribeContactEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Evaluation: Evaluation,
      EvaluationForm: EvaluationFormContent,
    }),
  );

export type DescribeContactEvaluationResponseContent =
  typeof DescribeContactEvaluationResponseContent.Type;
