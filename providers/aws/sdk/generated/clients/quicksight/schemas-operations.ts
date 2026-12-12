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
  Json as Schema_Json,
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
} from "./schemaPatterns.js";
import {
  AccessControlConfiguration,
  AccountCustomization,
  AccountInfo,
  AccountSettings,
  ActionConnector,
  ActionConnectorSearchFilter,
  ActionConnectorSummary,
  ActionConnectorType,
  ActiveIAMPolicyAssignment,
  Agent,
  AgentLifecycle,
  AgentSearchFilter,
  AgentStatus,
  AgentSummary,
  Analysis,
  AnalysisDefinition,
  AnalysisError,
  AnalysisSearchFilter,
  AnalysisSourceEntity,
  AnalysisSummary,
  AnonymousUserEmbeddingExperienceConfiguration,
  ApplicableTo,
  ApprovalPolicy,
  AppSummary,
  AppVisibility,
  AssetBundleCloudFormationOverridePropertyConfiguration,
  AssetBundleExportFormat,
  AssetBundleExportJobError,
  AssetBundleExportJobStatus,
  AssetBundleExportJobSummary,
  AssetBundleExportJobValidationStrategy,
  AssetBundleExportJobWarning,
  AssetBundleImportFailureAction,
  AssetBundleImportJobError,
  AssetBundleImportJobOverrideParameters,
  AssetBundleImportJobOverridePermissions,
  AssetBundleImportJobOverrideTags,
  AssetBundleImportJobOverrideValidationStrategy,
  AssetBundleImportJobStatus,
  AssetBundleImportJobSummary,
  AssetBundleImportJobWarning,
  AssetBundleImportSource,
  AssetBundleImportSourceDescription,
  AssetType,
  AssignmentStatus,
  AuthConfig,
  AuthenticationMethodOption,
  AuthorizedTargetsByService,
  AutomationJobStatus,
  BatchDeleteKnowledgeBaseFailure,
  BatchDeleteKnowledgeBaseSuccess,
  BatchDescribeUserLimitsError,
  BrandDefinition,
  BrandDetail,
  BrandSummary,
  Capabilities,
  ColumnGroup,
  ColumnLevelPermissionRule,
  CreateLimitsProfileRequestResourceLimitsMap,
  CreateTopicReviewedAnswer,
  CustomInstructions,
  CustomPermissions,
  CustomPromptInput,
  Dashboard,
  DashboardError,
  DashboardPublishOptions,
  DashboardSearchFilter,
  DashboardSourceEntity,
  DashboardSummary,
  DashboardsQAStatus,
  DashboardVersionDefinition,
  DashboardVersionSummary,
  DataPrepConfiguration,
  DataSet,
  DataSetImportMode,
  DataSetRefreshProperties,
  DataSetSearchFilter,
  DataSetStatus,
  DataSetSummary,
  DataSetUsageConfiguration,
  DataSetUseAs,
  DataSource,
  DataSourceCredentials,
  DataSourceParameters,
  DataSourceSearchFilter,
  DataSourceSummary,
  DataSourceType,
  DatasetParameter,
  DlpAction,
  DlpProviderType,
  DlpSettingDetails,
  DlpSettingSummary,
  Edition,
  EmbeddingIdentityType,
  ExceptionResourceType,
  FailedKeyRegistrationEntry,
  FailedSpaceResourceOperation,
  FailedToUpdateAssociation,
  FieldFolderMap,
  FlowDetail,
  FlowPublishState,
  FlowSummary,
  Folder,
  FolderMember,
  FolderSearchFilter,
  FolderSummary,
  FolderType,
  Governance,
  GovernedAction,
  Group,
  GroupMember,
  GroupSearchFilter,
  IAMPolicyAssignment,
  IAMPolicyAssignmentSummary,
  IdentityMap,
  IdentityStore,
  IdentityType,
  IncludeFolderMembers,
  IncludeGeneratedAnswer,
  IncludeQuickSightQIndex,
  Ingestion,
  IngestionStatus,
  IngestionType,
  InvalidTopicReviewedAnswer,
  IpRestrictionRuleMap,
  KnowledgeBase,
  KnowledgeBaseConfiguration,
  KnowledgeBaseSearchFilter,
  KnowledgeBaseSortBy,
  KnowledgeBaseSummary,
  LimitsProfile,
  LinkSharingConfiguration,
  LogicalTableMap,
} from "./schemas-models-a-l.js";
import {
  MediaExtractionConfiguration,
  MemberIdArnPair,
  MemberType,
  NamespaceInfoV2,
  NamespaceStatus,
  OAuthClientApplication,
  OAuthClientApplicationSummary,
  OAuthClientAuthenticationType,
  Parameters,
  PerformanceConfiguration,
  Permission,
  PersonalizationMode,
  PhysicalTableMap,
  ProviderConfig,
  PurchaseMode,
  QAResult,
  QDataKey,
  QSearchStatus,
  RefreshSchedule,
  RegisteredCustomerManagedKey,
  RegisteredUserEmbeddingExperienceConfiguration,
  ResourceLimitsMap,
  ResourcePermission,
  ResourceStatus,
  ResourceType,
  Role,
  RowLevelPermissionDataSet,
  RowLevelPermissionTagConfiguration,
  SearchAppsFilter,
  SearchFlowsFilter,
  SelfUpgradeAdminAction,
  SelfUpgradeConfiguration,
  SelfUpgradeRequestDetail,
  SelfUpgradeStatus,
  SemanticModelConfiguration,
  ServiceType,
  SessionTag,
  SharingModel,
  SignupResponse,
  SnapshotConfiguration,
  SnapshotJobErrorInfo,
  SnapshotJobResult,
  SnapshotJobStatus,
  SnapshotUserConfiguration,
  SnapshotUserConfigurationRedacted,
  SpaceContributor,
  SpaceDetails,
  SpaceQuicksightSearchFilter,
  SpaceResourceOperation,
  SpaceResourceSummary,
  SpaceSummary,
  SslProperties,
  SucceededTopicReviewedAnswer,
  SuccessfulKeyRegistrationEntry,
  Tag,
  Template,
  TemplateAlias,
  TemplateError,
  TemplateSourceEntity,
  TemplateSummary,
  TemplateVersionDefinition,
  TemplateVersionSummary,
  Theme,
  ThemeAlias,
  ThemeConfiguration,
  ThemeSummary,
  ThemeType,
  ThemeVersionSummary,
  TopicDetails,
  TopicRefreshDetails,
  TopicRefreshSchedule,
  TopicRefreshScheduleSummary,
  TopicReviewedAnswer,
  TopicSearchFilter,
  TopicSummary,
  TopicV2Details,
  TopicV2PublishOption,
  TopicV2Summary,
  User,
  UserIdentifier,
  UserIndexCapacity,
  UserIndexCapacityFilter,
  UserIndexCapacitySortBy,
  UserIndexCapacitySortOrder,
  UserLimits,
  UserLimitsEntry,
  UserRole,
  ValidationStrategy,
  VPCConnection,
  VPCConnectionAvailabilityStatus,
  VPCConnectionResourceStatus,
  VPCConnectionSummary,
  VpcConnectionProperties,
  VpcEndpointIdRestrictionRuleMap,
  VpcIdRestrictionRuleMap,
} from "./schemas-models-m-z.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalFailureException = AccessDeniedException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const InvalidParameterValueException = AccessDeniedException;

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const BatchDeleteKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_3,
      ),
      KnowledgeBaseIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    }),
);

export type BatchDeleteKnowledgeBaseRequest =
  typeof BatchDeleteKnowledgeBaseRequest.Type;

export const InvalidRequestException = AccessDeniedException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const PreconditionNotMetException = AccessDeniedException;

export type PreconditionNotMetException =
  typeof PreconditionNotMetException.Type;

export const BatchDeleteTopicReviewedAnswerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      AnswerIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    }),
  );

export type BatchDeleteTopicReviewedAnswerRequest =
  typeof BatchDeleteTopicReviewedAnswerRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const CancelIngestionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSetId: Schema_String,
    IngestionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
  }),
);

export type CancelIngestionRequest = typeof CancelIngestionRequest.Type;

export const CancelIngestionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IngestionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CancelIngestionResponseContent =
  typeof CancelIngestionResponseContent.Type;

export const UnsupportedUserEditionException = AccessDeniedException;

export type UnsupportedUserEditionException =
  typeof UnsupportedUserEditionException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const CreateCustomPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateCustomPermissionsResponseContent =
  typeof CreateCustomPermissionsResponseContent.Type;

export const CreateDataSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IngestionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IngestionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateDataSetResponseContent =
  typeof CreateDataSetResponseContent.Type;

export const InvalidDataSetParameterValueException = AccessDeniedException;

export type InvalidDataSetParameterValueException =
  typeof InvalidDataSetParameterValueException.Type;

export const CustomerManagedKeyUnavailableException = AccessDeniedException;

export type CustomerManagedKeyUnavailableException =
  typeof CustomerManagedKeyUnavailableException.Type;

export const CreateDlpSettingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String,
      DlpSettingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_15,
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateDlpSettingResponseContent =
  typeof CreateDlpSettingResponseContent.Type;

export const CreateFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    FlowId: Schema_String.check(schemaPattern_20),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateFlowResponseContent = typeof CreateFlowResponseContent.Type;

export const CreateFolderResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FolderId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateFolderResponseContent =
  typeof CreateFolderResponseContent.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const CreateGroupMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MemberName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_21,
      ),
      GroupName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
);

export type CreateGroupMembershipRequest =
  typeof CreateGroupMembershipRequest.Type;

export const ConcurrentUpdatingException = AccessDeniedException;

export type ConcurrentUpdatingException =
  typeof ConcurrentUpdatingException.Type;

export const CreateLimitsProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String,
      profileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_24,
      ),
    }),
  );

export type CreateLimitsProfileResponseContent =
  typeof CreateLimitsProfileResponseContent.Type;

export const CreateRefreshScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ScheduleId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateRefreshScheduleResponseContent =
  typeof CreateRefreshScheduleResponseContent.Type;

export const CreateRoleMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateRoleMembershipResponseContent =
  typeof CreateRoleMembershipResponseContent.Type;

export const CreateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    SpaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_28,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_28,
        ),
      ),
    ),
  }),
);

export type CreateSpaceRequest = typeof CreateSpaceRequest.Type;

export const CreateSpaceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    spaceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      ),
    ),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateSpaceResponseContent = typeof CreateSpaceResponseContent.Type;

export const CreateTemplateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    AliasName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_29,
    ),
    TemplateVersionNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type CreateTemplateAliasRequest = typeof CreateTemplateAliasRequest.Type;

export const CreateThemeAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    AliasName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_29,
    ),
    ThemeVersionNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type CreateThemeAliasRequest = typeof CreateThemeAliasRequest.Type;

export const CreateTopicResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TopicId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    RefreshArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateTopicResponseContent = typeof CreateTopicResponseContent.Type;

export const CreateTopicRefreshScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DatasetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateTopicRefreshScheduleResponseContent =
  typeof CreateTopicRefreshScheduleResponseContent.Type;

export const CreateTopicV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateTopicV2ResponseContent =
  typeof CreateTopicV2ResponseContent.Type;

export const DeleteAccountCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
    }),
  );

export type DeleteAccountCustomPermissionRequest =
  typeof DeleteAccountCustomPermissionRequest.Type;

export const DeleteAccountCustomPermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DeleteAccountCustomPermissionResponseContent =
  typeof DeleteAccountCustomPermissionResponseContent.Type;

export const DeleteAccountCustomizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DeleteAccountCustomizationRequest =
  typeof DeleteAccountCustomizationRequest.Type;

export const DeleteAccountCustomizationResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteAccountCustomizationResponseContent =
  typeof DeleteAccountCustomizationResponseContent.Type;

export const DeleteAccountSubscriptionRequest =
  DeleteAccountCustomPermissionRequest;

export type DeleteAccountSubscriptionRequest =
  typeof DeleteAccountSubscriptionRequest.Type;

export const DeleteAccountSubscriptionResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteAccountSubscriptionResponseContent =
  typeof DeleteAccountSubscriptionResponseContent.Type;

export const DeleteActionConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      ActionConnectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
);

export type DeleteActionConnectorRequest =
  typeof DeleteActionConnectorRequest.Type;

export const DeleteActionConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ActionConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteActionConnectorResponseContent =
  typeof DeleteActionConnectorResponseContent.Type;

export const DeleteAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AgentId: Schema_String,
    AwsAccountId: Schema_String,
  }),
);

export type DeleteAgentRequest = typeof DeleteAgentRequest.Type;

export const DeleteAgentResponseContent = CreateRoleMembershipResponseContent;

export type DeleteAgentResponseContent = typeof DeleteAgentResponseContent.Type;

export const DeleteAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    RecoveryWindowInDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema_isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
    ForceDeleteWithoutRecovery: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteAnalysisRequest = typeof DeleteAnalysisRequest.Type;

export const DeleteAnalysisResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AnalysisId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      DeletionTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteAnalysisResponseContent =
  typeof DeleteAnalysisResponseContent.Type;

export const DeleteAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    AppId: Schema_String.check(schemaPattern_32),
  }),
);

export type DeleteAppRequest = typeof DeleteAppRequest.Type;

export const DeleteAppResponseContent = CreateRoleMembershipResponseContent;

export type DeleteAppResponseContent = typeof DeleteAppResponseContent.Type;

export const InvalidParameterException = AccessDeniedException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const DeleteApprovalPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_15,
      ),
    }),
);

export type DeleteApprovalPolicyRequest =
  typeof DeleteApprovalPolicyRequest.Type;

export const DeleteBrandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    BrandId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
  }),
);

export type DeleteBrandRequest = typeof DeleteBrandRequest.Type;

export const DeleteBrandResponseContent = CreateRoleMembershipResponseContent;

export type DeleteBrandResponseContent = typeof DeleteBrandResponseContent.Type;

export const DeleteBrandAssignmentRequest =
  DeleteAccountCustomPermissionRequest;

export type DeleteBrandAssignmentRequest =
  typeof DeleteBrandAssignmentRequest.Type;

export const DeleteBrandAssignmentResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteBrandAssignmentResponseContent =
  typeof DeleteBrandAssignmentResponseContent.Type;

export const DeleteCustomPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      CustomPermissionsName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_16,
      ),
    }),
);

export type DeleteCustomPermissionsRequest =
  typeof DeleteCustomPermissionsRequest.Type;

export const DeleteCustomPermissionsResponseContent =
  CreateCustomPermissionsResponseContent;

export type DeleteCustomPermissionsResponseContent =
  typeof DeleteCustomPermissionsResponseContent.Type;

export const DeleteDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DashboardId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: Schema_optionalKey(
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

export type DeleteDashboardRequest = typeof DeleteDashboardRequest.Type;

export const DeleteDashboardResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DashboardId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteDashboardResponseContent =
  typeof DeleteDashboardResponseContent.Type;

export const DeleteDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSetId: Schema_String,
  }),
);

export type DeleteDataSetRequest = typeof DeleteDataSetRequest.Type;

export const DeleteDataSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteDataSetResponseContent =
  typeof DeleteDataSetResponseContent.Type;

export const DeleteDataSetRefreshPropertiesRequest = DeleteDataSetRequest;

export type DeleteDataSetRefreshPropertiesRequest =
  typeof DeleteDataSetRefreshPropertiesRequest.Type;

export const DeleteDataSetRefreshPropertiesResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteDataSetRefreshPropertiesResponseContent =
  typeof DeleteDataSetRefreshPropertiesResponseContent.Type;

export const DeleteDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSourceId: Schema_String,
  }),
);

export type DeleteDataSourceRequest = typeof DeleteDataSourceRequest.Type;

export const DeleteDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteDataSourceResponseContent =
  typeof DeleteDataSourceResponseContent.Type;

export const DeleteDefaultQBusinessApplicationRequest =
  DeleteAccountCustomizationRequest;

export type DeleteDefaultQBusinessApplicationRequest =
  typeof DeleteDefaultQBusinessApplicationRequest.Type;

export const DeleteDefaultQBusinessApplicationResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteDefaultQBusinessApplicationResponseContent =
  typeof DeleteDefaultQBusinessApplicationResponseContent.Type;

export const DeleteDlpSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DlpSettingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_15,
    ),
  }),
);

export type DeleteDlpSettingRequest = typeof DeleteDlpSettingRequest.Type;

export const DeleteDlpSettingResponseContent = CreateDlpSettingResponseContent;

export type DeleteDlpSettingResponseContent =
  typeof DeleteDlpSettingResponseContent.Type;

export const DeleteFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    FlowId: Schema_String.check(schemaPattern_20),
  }),
);

export type DeleteFlowRequest = typeof DeleteFlowRequest.Type;

export const DeleteFlowResponseContent = CreateRoleMembershipResponseContent;

export type DeleteFlowResponseContent = typeof DeleteFlowResponseContent.Type;

export const DeleteFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    FolderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
  }),
);

export type DeleteFolderRequest = typeof DeleteFolderRequest.Type;

export const DeleteFolderResponseContent = CreateFolderResponseContent;

export type DeleteFolderResponseContent =
  typeof DeleteFolderResponseContent.Type;

export const DeleteFolderMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteFolderMembershipResponseContent =
  typeof DeleteFolderMembershipResponseContent.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DeleteGroupResponseContent = CreateRoleMembershipResponseContent;

export type DeleteGroupResponseContent = typeof DeleteGroupResponseContent.Type;

export const DeleteGroupMembershipRequest = CreateGroupMembershipRequest;

export type DeleteGroupMembershipRequest =
  typeof DeleteGroupMembershipRequest.Type;

export const DeleteGroupMembershipResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteGroupMembershipResponseContent =
  typeof DeleteGroupMembershipResponseContent.Type;

export const DeleteIAMPolicyAssignmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AssignmentName: Schema_String.check(
        Schema_isMinLength(1),
        schemaPattern_22,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
  );

export type DeleteIAMPolicyAssignmentRequest =
  typeof DeleteIAMPolicyAssignmentRequest.Type;

export const DeleteIAMPolicyAssignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssignmentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_22),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteIAMPolicyAssignmentResponseContent =
  typeof DeleteIAMPolicyAssignmentResponseContent.Type;

export const DeleteIdentityPropagationConfigResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteIdentityPropagationConfigResponseContent =
  typeof DeleteIdentityPropagationConfigResponseContent.Type;

export const DeleteKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_3,
    ),
    KnowledgeBaseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
  }),
);

export type DeleteKnowledgeBaseRequest = typeof DeleteKnowledgeBaseRequest.Type;

export const DeleteKnowledgeBaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KnowledgeBaseArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_14,
      ),
      KnowledgeBaseId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteKnowledgeBaseResponseContent =
  typeof DeleteKnowledgeBaseResponseContent.Type;

export const DeleteLimitsProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_24,
    ),
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
  }),
);

export type DeleteLimitsProfileRequest = typeof DeleteLimitsProfileRequest.Type;

export const DeleteLimitsProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String,
    }),
  );

export type DeleteLimitsProfileResponseContent =
  typeof DeleteLimitsProfileResponseContent.Type;

export const DeleteNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
  }),
);

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequest.Type;

export const DeleteNamespaceResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteNamespaceResponseContent =
  typeof DeleteNamespaceResponseContent.Type;

export const DeleteOAuthClientApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      OAuthClientApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_25,
      ),
    }),
  );

export type DeleteOAuthClientApplicationRequest =
  typeof DeleteOAuthClientApplicationRequest.Type;

export const DeleteOAuthClientApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      OAuthClientApplicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteOAuthClientApplicationResponseContent =
  typeof DeleteOAuthClientApplicationResponseContent.Type;

export const DeleteRefreshScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSetId: Schema_String,
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      ScheduleId: Schema_String,
    }),
);

export type DeleteRefreshScheduleRequest =
  typeof DeleteRefreshScheduleRequest.Type;

export const DeleteRefreshScheduleResponseContent =
  CreateRefreshScheduleResponseContent;

export type DeleteRefreshScheduleResponseContent =
  typeof DeleteRefreshScheduleResponseContent.Type;

export const DeleteRoleCustomPermissionResponseContent =
  DeleteAccountCustomPermissionResponseContent;

export type DeleteRoleCustomPermissionResponseContent =
  typeof DeleteRoleCustomPermissionResponseContent.Type;

export const DeleteRoleMembershipResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteRoleMembershipResponseContent =
  typeof DeleteRoleMembershipResponseContent.Type;

export const DeleteSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    SpaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }),
);

export type DeleteSpaceRequest = typeof DeleteSpaceRequest.Type;

export const DeleteSpaceResponseContent = CreateSpaceResponseContent;

export type DeleteSpaceResponseContent = typeof DeleteSpaceResponseContent.Type;

export const DeleteTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: Schema_optionalKey(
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

export type DeleteTemplateRequest = typeof DeleteTemplateRequest.Type;

export const DeleteTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TemplateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type DeleteTemplateResponseContent =
  typeof DeleteTemplateResponseContent.Type;

export const DeleteTemplateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    AliasName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_29,
    ),
  }),
);

export type DeleteTemplateAliasRequest = typeof DeleteTemplateAliasRequest.Type;

export const DeleteTemplateAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      AliasName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_29,
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteTemplateAliasResponseContent =
  typeof DeleteTemplateAliasResponseContent.Type;

export const DeleteThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: Schema_optionalKey(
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

export type DeleteThemeRequest = typeof DeleteThemeRequest.Type;

export const DeleteThemeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ThemeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type DeleteThemeResponseContent = typeof DeleteThemeResponseContent.Type;

export const DeleteThemeAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    AliasName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_29,
    ),
  }),
);

export type DeleteThemeAliasRequest = typeof DeleteThemeAliasRequest.Type;

export const DeleteThemeAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AliasName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_29,
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ThemeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type DeleteThemeAliasResponseContent =
  typeof DeleteThemeAliasResponseContent.Type;

export const DeleteTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
  }),
);

export type DeleteTopicRequest = typeof DeleteTopicRequest.Type;

export const DeleteTopicResponseContent = CreateTopicV2ResponseContent;

export type DeleteTopicResponseContent = typeof DeleteTopicResponseContent.Type;

export const DeleteTopicRefreshScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      DatasetId: Schema_String,
    }),
  );

export type DeleteTopicRefreshScheduleRequest =
  typeof DeleteTopicRefreshScheduleRequest.Type;

export const DeleteTopicRefreshScheduleResponseContent =
  CreateTopicRefreshScheduleResponseContent;

export type DeleteTopicRefreshScheduleResponseContent =
  typeof DeleteTopicRefreshScheduleResponseContent.Type;

export const DeleteTopicV2Request = DeleteTopicRequest;

export type DeleteTopicV2Request = typeof DeleteTopicV2Request.Type;

export const DeleteTopicV2ResponseContent = CreateTopicV2ResponseContent;

export type DeleteTopicV2ResponseContent =
  typeof DeleteTopicV2ResponseContent.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DeleteUserResponseContent = CreateRoleMembershipResponseContent;

export type DeleteUserResponseContent = typeof DeleteUserResponseContent.Type;

export const DeleteUserByPrincipalIdRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PrincipalId: Schema_String,
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
);

export type DeleteUserByPrincipalIdRequest =
  typeof DeleteUserByPrincipalIdRequest.Type;

export const DeleteUserByPrincipalIdResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteUserByPrincipalIdResponseContent =
  typeof DeleteUserByPrincipalIdResponseContent.Type;

export const DeleteUserCustomPermissionRequest = DeleteUserRequest;

export type DeleteUserCustomPermissionRequest =
  typeof DeleteUserCustomPermissionRequest.Type;

export const DeleteUserCustomPermissionResponseContent =
  CreateRoleMembershipResponseContent;

export type DeleteUserCustomPermissionResponseContent =
  typeof DeleteUserCustomPermissionResponseContent.Type;

export const DeleteVPCConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    VPCConnectionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }),
);

export type DeleteVPCConnectionRequest = typeof DeleteVPCConnectionRequest.Type;

export const DescribeAccountCustomPermissionRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeAccountCustomPermissionRequest =
  typeof DescribeAccountCustomPermissionRequest.Type;

export const DescribeAccountCustomPermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomPermissionsName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_16,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeAccountCustomPermissionResponseContent =
  typeof DescribeAccountCustomPermissionResponseContent.Type;

export const DescribeAccountCustomizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      Resolved: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type DescribeAccountCustomizationRequest =
  typeof DescribeAccountCustomizationRequest.Type;

export const DescribeAccountSettingsRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeAccountSettingsRequest =
  typeof DescribeAccountSettingsRequest.Type;

export const DescribeAccountSubscriptionRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeAccountSubscriptionRequest =
  typeof DescribeAccountSubscriptionRequest.Type;

export const DescribeActionConnectorRequest = DeleteActionConnectorRequest;

export type DescribeActionConnectorRequest =
  typeof DescribeActionConnectorRequest.Type;

export const DescribeActionConnectorPermissionsRequest =
  DeleteActionConnectorRequest;

export type DescribeActionConnectorPermissionsRequest =
  typeof DescribeActionConnectorPermissionsRequest.Type;

export const DescribeAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AgentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
  }),
);

export type DescribeAgentRequest = typeof DescribeAgentRequest.Type;

export const DescribeAgentPermissionsRequest = DescribeAgentRequest;

export type DescribeAgentPermissionsRequest =
  typeof DescribeAgentPermissionsRequest.Type;

export const DescribeAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
  }),
);

export type DescribeAnalysisRequest = typeof DescribeAnalysisRequest.Type;

export const DescribeAnalysisDefinitionRequest = DescribeAnalysisRequest;

export type DescribeAnalysisDefinitionRequest =
  typeof DescribeAnalysisDefinitionRequest.Type;

export const DescribeAnalysisPermissionsRequest = DescribeAnalysisRequest;

export type DescribeAnalysisPermissionsRequest =
  typeof DescribeAnalysisPermissionsRequest.Type;

export const DescribeAppRequest = DeleteAppRequest;

export type DescribeAppRequest = typeof DescribeAppRequest.Type;

export const DescribeAppPermissionsRequest = DeleteAppRequest;

export type DescribeAppPermissionsRequest =
  typeof DescribeAppPermissionsRequest.Type;

export const DescribeApprovalPolicyRequest = DeleteApprovalPolicyRequest;

export type DescribeApprovalPolicyRequest =
  typeof DescribeApprovalPolicyRequest.Type;

export const DescribeAssetBundleExportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AssetBundleExportJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeAssetBundleExportJobRequest =
  typeof DescribeAssetBundleExportJobRequest.Type;

export const DescribeAssetBundleImportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AssetBundleImportJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeAssetBundleImportJobRequest =
  typeof DescribeAssetBundleImportJobRequest.Type;

export const DescribeAutomationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AutomationGroupId: Schema_String.check(schemaPattern_35),
      AutomationId: Schema_String.check(schemaPattern_35),
      IncludeInputPayload: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeOutputPayload: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      JobId: Schema_String.check(schemaPattern_35),
    }),
);

export type DescribeAutomationJobRequest =
  typeof DescribeAutomationJobRequest.Type;

export const DescribeBrandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    BrandId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type DescribeBrandRequest = typeof DescribeBrandRequest.Type;

export const DescribeBrandAssignmentRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeBrandAssignmentRequest =
  typeof DescribeBrandAssignmentRequest.Type;

export const DescribeBrandAssignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      BrandArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeBrandAssignmentResponseContent =
  typeof DescribeBrandAssignmentResponseContent.Type;

export const DescribeBrandPublishedVersionRequest = DeleteBrandRequest;

export type DescribeBrandPublishedVersionRequest =
  typeof DescribeBrandPublishedVersionRequest.Type;

export const DescribeCustomPermissionsRequest = DeleteCustomPermissionsRequest;

export type DescribeCustomPermissionsRequest =
  typeof DescribeCustomPermissionsRequest.Type;

export const DescribeDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DashboardId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AliasName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
  }),
);

export type DescribeDashboardRequest = typeof DescribeDashboardRequest.Type;

export const DescribeDashboardDefinitionRequest = DescribeDashboardRequest;

export type DescribeDashboardDefinitionRequest =
  typeof DescribeDashboardDefinitionRequest.Type;

export const DescribeDashboardPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeDashboardPermissionsRequest =
  typeof DescribeDashboardPermissionsRequest.Type;

export const DescribeDashboardSnapshotJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      SnapshotJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeDashboardSnapshotJobRequest =
  typeof DescribeDashboardSnapshotJobRequest.Type;

export const DescribeDashboardSnapshotJobResultRequest =
  DescribeDashboardSnapshotJobRequest;

export type DescribeDashboardSnapshotJobResultRequest =
  typeof DescribeDashboardSnapshotJobResultRequest.Type;

export const DescribeDashboardsQAConfigurationRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeDashboardsQAConfigurationRequest =
  typeof DescribeDashboardsQAConfigurationRequest.Type;

export const DescribeDataSetRequest = DeleteDataSetRequest;

export type DescribeDataSetRequest = typeof DescribeDataSetRequest.Type;

export const DescribeDataSetPermissionsRequest = DeleteDataSetRequest;

export type DescribeDataSetPermissionsRequest =
  typeof DescribeDataSetPermissionsRequest.Type;

export const DescribeDataSetRefreshPropertiesRequest = DeleteDataSetRequest;

export type DescribeDataSetRefreshPropertiesRequest =
  typeof DescribeDataSetRefreshPropertiesRequest.Type;

export const DescribeDataSourceRequest = DeleteDataSourceRequest;

export type DescribeDataSourceRequest = typeof DescribeDataSourceRequest.Type;

export const DescribeDataSourcePermissionsRequest = DeleteDataSourceRequest;

export type DescribeDataSourcePermissionsRequest =
  typeof DescribeDataSourcePermissionsRequest.Type;

export const DescribeDefaultQBusinessApplicationRequest =
  DeleteAccountCustomizationRequest;

export type DescribeDefaultQBusinessApplicationRequest =
  typeof DescribeDefaultQBusinessApplicationRequest.Type;

export const DescribeDefaultQBusinessApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApplicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDefaultQBusinessApplicationResponseContent =
  typeof DescribeDefaultQBusinessApplicationResponseContent.Type;

export const DescribeDlpSettingRequest = DeleteDlpSettingRequest;

export type DescribeDlpSettingRequest = typeof DescribeDlpSettingRequest.Type;

export const DescribeFolderRequest = DeleteFolderRequest;

export type DescribeFolderRequest = typeof DescribeFolderRequest.Type;

export const DescribeFolderPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      FolderId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeFolderPermissionsRequest =
  typeof DescribeFolderPermissionsRequest.Type;

export const InvalidNextTokenException = AccessDeniedException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const DescribeFolderResolvedPermissionsRequest =
  DescribeFolderPermissionsRequest;

export type DescribeFolderResolvedPermissionsRequest =
  typeof DescribeFolderResolvedPermissionsRequest.Type;

export const DescribeGroupRequest = DeleteGroupRequest;

export type DescribeGroupRequest = typeof DescribeGroupRequest.Type;

export const DescribeGroupMembershipRequest = CreateGroupMembershipRequest;

export type DescribeGroupMembershipRequest =
  typeof DescribeGroupMembershipRequest.Type;

export const DescribeIAMPolicyAssignmentRequest =
  DeleteIAMPolicyAssignmentRequest;

export type DescribeIAMPolicyAssignmentRequest =
  typeof DescribeIAMPolicyAssignmentRequest.Type;

export const DescribeIngestionRequest = CancelIngestionRequest;

export type DescribeIngestionRequest = typeof DescribeIngestionRequest.Type;

export const DescribeIpRestrictionRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeIpRestrictionRequest =
  typeof DescribeIpRestrictionRequest.Type;

export const DescribeKeyRegistrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DefaultKeyOnly: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type DescribeKeyRegistrationRequest =
  typeof DescribeKeyRegistrationRequest.Type;

export const DescribeKnowledgeBaseRequest = DeleteKnowledgeBaseRequest;

export type DescribeKnowledgeBaseRequest =
  typeof DescribeKnowledgeBaseRequest.Type;

export const DescribeKnowledgeBasePermissionsRequest =
  DeleteKnowledgeBaseRequest;

export type DescribeKnowledgeBasePermissionsRequest =
  typeof DescribeKnowledgeBasePermissionsRequest.Type;

export const DescribeLimitsProfileRequest = DeleteLimitsProfileRequest;

export type DescribeLimitsProfileRequest =
  typeof DescribeLimitsProfileRequest.Type;

export const DescribeNamespaceRequest = DeleteNamespaceRequest;

export type DescribeNamespaceRequest = typeof DescribeNamespaceRequest.Type;

export const DescribeOAuthClientApplicationRequest =
  DeleteOAuthClientApplicationRequest;

export type DescribeOAuthClientApplicationRequest =
  typeof DescribeOAuthClientApplicationRequest.Type;

export const DescribeQPersonalizationConfigurationRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeQPersonalizationConfigurationRequest =
  typeof DescribeQPersonalizationConfigurationRequest.Type;

export const DescribeQuickSightQSearchConfigurationRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeQuickSightQSearchConfigurationRequest =
  typeof DescribeQuickSightQSearchConfigurationRequest.Type;

export const DescribeRefreshScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DataSetId: Schema_String,
      ScheduleId: Schema_String,
    }),
);

export type DescribeRefreshScheduleRequest =
  typeof DescribeRefreshScheduleRequest.Type;

export const DescribeRoleCustomPermissionResponseContent =
  DescribeAccountCustomPermissionResponseContent;

export type DescribeRoleCustomPermissionResponseContent =
  typeof DescribeRoleCustomPermissionResponseContent.Type;

export const DescribeSelfUpgradeConfigurationRequest = DeleteNamespaceRequest;

export type DescribeSelfUpgradeConfigurationRequest =
  typeof DescribeSelfUpgradeConfigurationRequest.Type;

export const DescribeSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    SpaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    MaxContributors: Schema_optionalKey(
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

export type DescribeSpaceRequest = typeof DescribeSpaceRequest.Type;

export const DescribeSpacePermissionsRequest = DeleteSpaceRequest;

export type DescribeSpacePermissionsRequest =
  typeof DescribeSpacePermissionsRequest.Type;

export const DescribeTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AliasName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
  }),
);

export type DescribeTemplateRequest = typeof DescribeTemplateRequest.Type;

export const DescribeTemplateAliasRequest = DeleteTemplateAliasRequest;

export type DescribeTemplateAliasRequest =
  typeof DescribeTemplateAliasRequest.Type;

export const DescribeTemplateDefinitionRequest = DescribeTemplateRequest;

export type DescribeTemplateDefinitionRequest =
  typeof DescribeTemplateDefinitionRequest.Type;

export const DescribeTemplatePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      TemplateId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeTemplatePermissionsRequest =
  typeof DescribeTemplatePermissionsRequest.Type;

export const DescribeThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(schemaPattern_37),
    ThemeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AliasName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
  }),
);

export type DescribeThemeRequest = typeof DescribeThemeRequest.Type;

export const DescribeThemeAliasRequest = DeleteThemeAliasRequest;

export type DescribeThemeAliasRequest = typeof DescribeThemeAliasRequest.Type;

export const DescribeThemePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      ThemeId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
);

export type DescribeThemePermissionsRequest =
  typeof DescribeThemePermissionsRequest.Type;

export const DescribeTopicRequest = DeleteTopicRequest;

export type DescribeTopicRequest = typeof DescribeTopicRequest.Type;

export const DescribeTopicPermissionsRequest = DeleteTopicRequest;

export type DescribeTopicPermissionsRequest =
  typeof DescribeTopicPermissionsRequest.Type;

export const DescribeTopicPermissionsV2Request = DeleteTopicRequest;

export type DescribeTopicPermissionsV2Request =
  typeof DescribeTopicPermissionsV2Request.Type;

export const DescribeTopicRefreshRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      RefreshId: Schema_String,
    }),
);

export type DescribeTopicRefreshRequest =
  typeof DescribeTopicRefreshRequest.Type;

export const DescribeTopicRefreshScheduleRequest =
  DeleteTopicRefreshScheduleRequest;

export type DescribeTopicRefreshScheduleRequest =
  typeof DescribeTopicRefreshScheduleRequest.Type;

export const DescribeTopicV2Request = DeleteTopicRequest;

export type DescribeTopicV2Request = typeof DescribeTopicV2Request.Type;

export const DescribeUserRequest = DeleteUserRequest;

export type DescribeUserRequest = typeof DescribeUserRequest.Type;

export const DescribeVPCConnectionRequest = DeleteVPCConnectionRequest;

export type DescribeVPCConnectionRequest =
  typeof DescribeVPCConnectionRequest.Type;

export const GenerateEmbedUrlForAnonymousUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmbedUrl: Schema_String.annotate({ format: "password" }),
      RequestId: Schema_String,
      AnonymousUserArn: Schema_String,
    }),
  );

export type GenerateEmbedUrlForAnonymousUserResponseContent =
  typeof GenerateEmbedUrlForAnonymousUserResponseContent.Type;

export const SessionLifetimeInMinutesInvalidException = AccessDeniedException;

export type SessionLifetimeInMinutesInvalidException =
  typeof SessionLifetimeInMinutesInvalidException.Type;

export const UnsupportedPricingPlanException = AccessDeniedException;

export type UnsupportedPricingPlanException =
  typeof UnsupportedPricingPlanException.Type;

export const GenerateEmbedUrlForRegisteredUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmbedUrl: Schema_String.annotate({ format: "password" }),
      RequestId: Schema_String,
    }),
  );

export type GenerateEmbedUrlForRegisteredUserResponseContent =
  typeof GenerateEmbedUrlForRegisteredUserResponseContent.Type;

export const QuickSightUserNotFoundException = AccessDeniedException;

export type QuickSightUserNotFoundException =
  typeof QuickSightUserNotFoundException.Type;

export const GenerateEmbedUrlForRegisteredUserWithIdentityResponseContent =
  GenerateEmbedUrlForRegisteredUserResponseContent;

export type GenerateEmbedUrlForRegisteredUserWithIdentityResponseContent =
  typeof GenerateEmbedUrlForRegisteredUserWithIdentityResponseContent.Type;

export const GetDashboardEmbedUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmbedUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDashboardEmbedUrlResponseContent =
  typeof GetDashboardEmbedUrlResponseContent.Type;

export const DomainNotWhitelistedException = AccessDeniedException;

export type DomainNotWhitelistedException =
  typeof DomainNotWhitelistedException.Type;

export const IdentityTypeNotSupportedException = AccessDeniedException;

export type IdentityTypeNotSupportedException =
  typeof IdentityTypeNotSupportedException.Type;

export const GetFlowMetadataInput = DeleteFlowRequest;

export type GetFlowMetadataInput = typeof GetFlowMetadataInput.Type;

export const GetFlowPermissionsInput = DeleteFlowRequest;

export type GetFlowPermissionsInput = typeof GetFlowPermissionsInput.Type;

export const GetIdentityContextResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_String,
      Context: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetIdentityContextResponseContent =
  typeof GetIdentityContextResponseContent.Type;

export const GetSessionEmbedUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    EntryPoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    SessionLifetimeInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(15).annotate({
            expected: "a value greater than or equal to 15",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    UserArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetSessionEmbedUrlRequest = typeof GetSessionEmbedUrlRequest.Type;

export const GetSessionEmbedUrlResponseContent =
  GetDashboardEmbedUrlResponseContent;

export type GetSessionEmbedUrlResponseContent =
  typeof GetSessionEmbedUrlResponseContent.Type;

export const ListActionConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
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

export type ListActionConnectorsRequest =
  typeof ListActionConnectorsRequest.Type;

export const ListAgentsRequest = ListActionConnectorsRequest;

export type ListAgentsRequest = typeof ListAgentsRequest.Type;

export const ListAnalysesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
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

export type ListAnalysesRequest = typeof ListAnalysesRequest.Type;

export const ListApprovalPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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

export type ListApprovalPoliciesRequest =
  typeof ListApprovalPoliciesRequest.Type;

export const ListAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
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
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
  }),
);

export type ListAppsRequest = typeof ListAppsRequest.Type;

export const ListAssetBundleExportJobsRequest = ListAnalysesRequest;

export type ListAssetBundleExportJobsRequest =
  typeof ListAssetBundleExportJobsRequest.Type;

export const ListAssetBundleImportJobsRequest = ListAnalysesRequest;

export type ListAssetBundleImportJobsRequest =
  typeof ListAssetBundleImportJobsRequest.Type;

export const ListBrandsRequest = ListActionConnectorsRequest;

export type ListBrandsRequest = typeof ListBrandsRequest.Type;

export const ListCustomPermissionsRequest = ListActionConnectorsRequest;

export type ListCustomPermissionsRequest =
  typeof ListCustomPermissionsRequest.Type;

export const ListDashboardVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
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

export type ListDashboardVersionsRequest =
  typeof ListDashboardVersionsRequest.Type;

export const ListDashboardsRequest = ListAnalysesRequest;

export type ListDashboardsRequest = typeof ListDashboardsRequest.Type;

export const ListDataSetsRequest = ListAnalysesRequest;

export type ListDataSetsRequest = typeof ListDataSetsRequest.Type;

export const ListDataSourcesRequest = ListAnalysesRequest;

export type ListDataSourcesRequest = typeof ListDataSourcesRequest.Type;

export const ListDlpSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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

export type ListDlpSettingsRequest = typeof ListDlpSettingsRequest.Type;

export const ListFlowsInput = ListAnalysesRequest;

export type ListFlowsInput = typeof ListFlowsInput.Type;

export const ListFolderMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    FolderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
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

export type ListFolderMembersRequest = typeof ListFolderMembersRequest.Type;

export const ListFoldersRequest = ListAnalysesRequest;

export type ListFoldersRequest = typeof ListFoldersRequest.Type;

export const ListFoldersForResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      ResourceArn: Schema_String,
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

export type ListFoldersForResourceRequest =
  typeof ListFoldersForResourceRequest.Type;

export const ListFoldersForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Folders: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFoldersForResourceResponseContent =
  typeof ListFoldersForResourceResponseContent.Type;

export const ListGroupMembershipsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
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
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
);

export type ListGroupMembershipsRequest =
  typeof ListGroupMembershipsRequest.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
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
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
  }),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListIAMPolicyAssignmentsForUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      UserName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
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
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
  );

export type ListIAMPolicyAssignmentsForUserRequest =
  typeof ListIAMPolicyAssignmentsForUserRequest.Type;

export const ListIdentityPropagationConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIdentityPropagationConfigsRequest =
  typeof ListIdentityPropagationConfigsRequest.Type;

export const ListIngestionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_String,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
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

export type ListIngestionsRequest = typeof ListIngestionsRequest.Type;

export const ListKnowledgeBasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_3,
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
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
  }),
);

export type ListKnowledgeBasesRequest = typeof ListKnowledgeBasesRequest.Type;

export const ListNamespacesRequest = ListAnalysesRequest;

export type ListNamespacesRequest = typeof ListNamespacesRequest.Type;

export const ListOAuthClientApplicationsRequest = ListAnalysesRequest;

export type ListOAuthClientApplicationsRequest =
  typeof ListOAuthClientApplicationsRequest.Type;

export const ListRefreshSchedulesRequest = DeleteDataSetRequest;

export type ListRefreshSchedulesRequest =
  typeof ListRefreshSchedulesRequest.Type;

export const ListRoleMembershipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MembersList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRoleMembershipsResponseContent =
  typeof ListRoleMembershipsResponseContent.Type;

export const ListSelfUpgradesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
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

export type ListSelfUpgradesRequest = typeof ListSelfUpgradesRequest.Type;

export const ListSpaceResourcesRequest = DeleteSpaceRequest;

export type ListSpaceResourcesRequest = typeof ListSpaceResourcesRequest.Type;

export const ListSpacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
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
  }),
);

export type ListSpacesRequest = typeof ListSpacesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTemplateAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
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

export type ListTemplateAliasesRequest = typeof ListTemplateAliasesRequest.Type;

export const ListTemplateVersionsRequest = ListTemplateAliasesRequest;

export type ListTemplateVersionsRequest =
  typeof ListTemplateVersionsRequest.Type;

export const ListTemplatesRequest = ListAnalysesRequest;

export type ListTemplatesRequest = typeof ListTemplatesRequest.Type;

export const ListThemeAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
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

export type ListThemeAliasesRequest = typeof ListThemeAliasesRequest.Type;

export const ListThemeVersionsRequest = ListThemeAliasesRequest;

export type ListThemeVersionsRequest = typeof ListThemeVersionsRequest.Type;

export const ListTopicRefreshSchedulesRequest = DeleteTopicRequest;

export type ListTopicRefreshSchedulesRequest =
  typeof ListTopicRefreshSchedulesRequest.Type;

export const ListTopicReviewedAnswersRequest = DeleteTopicRequest;

export type ListTopicReviewedAnswersRequest =
  typeof ListTopicReviewedAnswersRequest.Type;

export const ListTopicsRequest = ListAnalysesRequest;

export type ListTopicsRequest = typeof ListTopicsRequest.Type;

export const ListTopicsV2Request = ListAnalysesRequest;

export type ListTopicsV2Request = typeof ListTopicsV2Request.Type;

export const ListUserGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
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

export type ListUserGroupsRequest = typeof ListUserGroupsRequest.Type;

export const ListUsersRequest = ListGroupsRequest;

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const ListVPCConnectionsRequest = ListAnalysesRequest;

export type ListVPCConnectionsRequest = typeof ListVPCConnectionsRequest.Type;

export const PutDataSetRefreshPropertiesResponseContent =
  CreateRoleMembershipResponseContent;

export type PutDataSetRefreshPropertiesResponseContent =
  typeof PutDataSetRefreshPropertiesResponseContent.Type;

export const RestoreAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    RestoreToFolders: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type RestoreAnalysisRequest = typeof RestoreAnalysisRequest.Type;

export const RestoreAnalysisResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AnalysisId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RestorationFailedFolderArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }),
);

export type RestoreAnalysisResponseContent =
  typeof RestoreAnalysisResponseContent.Type;

export const StartAssetBundleExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AssetBundleExportJobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }),
  );

export type StartAssetBundleExportJobResponseContent =
  typeof StartAssetBundleExportJobResponseContent.Type;

export const StartAssetBundleImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AssetBundleImportJobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }),
  );

export type StartAssetBundleImportJobResponseContent =
  typeof StartAssetBundleImportJobResponseContent.Type;

export const StartAutomationJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    AutomationGroupId: Schema_String.check(schemaPattern_35),
    AutomationId: Schema_String.check(schemaPattern_35),
    InputPayload: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(7000000),
          schemaPattern_36,
        ),
      ),
    ),
  }),
);

export type StartAutomationJobRequest = typeof StartAutomationJobRequest.Type;

export const StartAutomationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String,
      JobId: Schema_String.check(schemaPattern_35),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type StartAutomationJobResponseContent =
  typeof StartAutomationJobResponseContent.Type;

export const StartDashboardSnapshotJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SnapshotJobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }),
  );

export type StartDashboardSnapshotJobResponseContent =
  typeof StartDashboardSnapshotJobResponseContent.Type;

export const StartDashboardSnapshotJobScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      ScheduleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type StartDashboardSnapshotJobScheduleRequest =
  typeof StartDashboardSnapshotJobScheduleRequest.Type;

export const StartDashboardSnapshotJobScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }),
  );

export type StartDashboardSnapshotJobScheduleResponseContent =
  typeof StartDashboardSnapshotJobScheduleResponseContent.Type;

export const TagResourceResponseContent = CreateRoleMembershipResponseContent;

export type TagResourceResponseContent = typeof TagResourceResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UntagResourceResponseContent = CreateRoleMembershipResponseContent;

export type UntagResourceResponseContent =
  typeof UntagResourceResponseContent.Type;

export const UpdateAccountCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomPermissionsName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_16,
      ),
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
    }),
  );

export type UpdateAccountCustomPermissionRequest =
  typeof UpdateAccountCustomPermissionRequest.Type;

export const UpdateAccountCustomPermissionResponseContent =
  DeleteAccountCustomPermissionResponseContent;

export type UpdateAccountCustomPermissionResponseContent =
  typeof UpdateAccountCustomPermissionResponseContent.Type;

export const UpdateAccountSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DefaultNamespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
      NotificationEmail: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TerminationProtectionEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type UpdateAccountSettingsRequest =
  typeof UpdateAccountSettingsRequest.Type;

export const UpdateAccountSettingsResponseContent =
  CreateRoleMembershipResponseContent;

export type UpdateAccountSettingsResponseContent =
  typeof UpdateAccountSettingsResponseContent.Type;

export const UpdateApplicationWithTokenExchangeGrantRequest =
  DeleteNamespaceRequest;

export type UpdateApplicationWithTokenExchangeGrantRequest =
  typeof UpdateApplicationWithTokenExchangeGrantRequest.Type;

export const UpdateApplicationWithTokenExchangeGrantResponseContent =
  CreateRoleMembershipResponseContent;

export type UpdateApplicationWithTokenExchangeGrantResponseContent =
  typeof UpdateApplicationWithTokenExchangeGrantResponseContent.Type;

export const UpdateBrandAssignmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      BrandArn: Schema_String,
    }),
);

export type UpdateBrandAssignmentRequest =
  typeof UpdateBrandAssignmentRequest.Type;

export const UpdateBrandAssignmentResponseContent =
  DescribeBrandAssignmentResponseContent;

export type UpdateBrandAssignmentResponseContent =
  typeof UpdateBrandAssignmentResponseContent.Type;

export const UpdateBrandPublishedVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      BrandId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      VersionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type UpdateBrandPublishedVersionRequest =
  typeof UpdateBrandPublishedVersionRequest.Type;

export const UpdateBrandPublishedVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VersionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type UpdateBrandPublishedVersionResponseContent =
  typeof UpdateBrandPublishedVersionResponseContent.Type;

export const UpdateCustomPermissionsResponseContent =
  CreateCustomPermissionsResponseContent;

export type UpdateCustomPermissionsResponseContent =
  typeof UpdateCustomPermissionsResponseContent.Type;

export const UpdateDashboardLinksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      LinkEntities: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
    }),
);

export type UpdateDashboardLinksRequest =
  typeof UpdateDashboardLinksRequest.Type;

export const UpdateDashboardLinksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DashboardArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LinkEntities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
              schemaPattern_17,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
        ),
      ),
    }),
  );

export type UpdateDashboardLinksResponseContent =
  typeof UpdateDashboardLinksResponseContent.Type;

export const UpdateDashboardPublishedVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      VersionNumber: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type UpdateDashboardPublishedVersionRequest =
  typeof UpdateDashboardPublishedVersionRequest.Type;

export const UpdateDashboardPublishedVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      DashboardArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateDashboardPublishedVersionResponseContent =
  typeof UpdateDashboardPublishedVersionResponseContent.Type;

export const UpdateDataSetResponseContent = CreateDataSetResponseContent;

export type UpdateDataSetResponseContent =
  typeof UpdateDataSetResponseContent.Type;

export const UpdateDataSetPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateDataSetPermissionsResponseContent =
  typeof UpdateDataSetPermissionsResponseContent.Type;

export const UpdateDataSourcePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateDataSourcePermissionsResponseContent =
  typeof UpdateDataSourcePermissionsResponseContent.Type;

export const UpdateDefaultQBusinessApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      ApplicationId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type UpdateDefaultQBusinessApplicationRequest =
  typeof UpdateDefaultQBusinessApplicationRequest.Type;

export const UpdateDefaultQBusinessApplicationResponseContent =
  CreateRoleMembershipResponseContent;

export type UpdateDefaultQBusinessApplicationResponseContent =
  typeof UpdateDefaultQBusinessApplicationResponseContent.Type;

export const UpdateDlpSettingResponseContent = CreateDlpSettingResponseContent;

export type UpdateDlpSettingResponseContent =
  typeof UpdateDlpSettingResponseContent.Type;

export const UpdateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    FlowId: Schema_String.check(schemaPattern_20),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_19,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_19,
        ),
      ),
    ),
    FlowDefinition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type UpdateFlowRequest = typeof UpdateFlowRequest.Type;

export const UpdateFlowResponseContent = CreateFlowResponseContent;

export type UpdateFlowResponseContent = typeof UpdateFlowResponseContent.Type;

export const UpdateFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    FolderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
  }),
);

export type UpdateFolderRequest = typeof UpdateFolderRequest.Type;

export const UpdateFolderResponseContent = CreateFolderResponseContent;

export type UpdateFolderResponseContent =
  typeof UpdateFolderResponseContent.Type;

export const UpdateGroupRequest = CreateGroupRequest;

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateIdentityPropagationConfigResponseContent =
  CreateRoleMembershipResponseContent;

export type UpdateIdentityPropagationConfigResponseContent =
  typeof UpdateIdentityPropagationConfigResponseContent.Type;

export const UpdateIpRestrictionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateIpRestrictionResponseContent =
  typeof UpdateIpRestrictionResponseContent.Type;

export const UpdateKnowledgeBaseResponseContent =
  DeleteKnowledgeBaseResponseContent;

export type UpdateKnowledgeBaseResponseContent =
  typeof UpdateKnowledgeBaseResponseContent.Type;

export const UpdateLimitsProfileResponseContent =
  DeleteLimitsProfileResponseContent;

export type UpdateLimitsProfileResponseContent =
  typeof UpdateLimitsProfileResponseContent.Type;

export const UpdatePublicSharingSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      PublicSharingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type UpdatePublicSharingSettingsRequest =
  typeof UpdatePublicSharingSettingsRequest.Type;

export const UpdatePublicSharingSettingsResponseContent =
  CreateRoleMembershipResponseContent;

export type UpdatePublicSharingSettingsResponseContent =
  typeof UpdatePublicSharingSettingsResponseContent.Type;

export const UpdateRefreshScheduleResponseContent =
  CreateRefreshScheduleResponseContent;

export type UpdateRefreshScheduleResponseContent =
  typeof UpdateRefreshScheduleResponseContent.Type;

export const UpdateRoleCustomPermissionResponseContent =
  DeleteAccountCustomPermissionResponseContent;

export type UpdateRoleCustomPermissionResponseContent =
  typeof UpdateRoleCustomPermissionResponseContent.Type;

export const UpdateSPICECapacityConfigurationResponseContent =
  CreateRoleMembershipResponseContent;

export type UpdateSPICECapacityConfigurationResponseContent =
  typeof UpdateSPICECapacityConfigurationResponseContent.Type;

export const UpdateSelfUpgradeConfigurationResponseContent =
  CreateRoleMembershipResponseContent;

export type UpdateSelfUpgradeConfigurationResponseContent =
  typeof UpdateSelfUpgradeConfigurationResponseContent.Type;

export const UpdateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    SpaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_28,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_28,
        ),
      ),
    ),
  }),
);

export type UpdateSpaceRequest = typeof UpdateSpaceRequest.Type;

export const UpdateSpaceResponseContent = CreateSpaceResponseContent;

export type UpdateSpaceResponseContent = typeof UpdateSpaceResponseContent.Type;

export const UpdateTemplateAliasRequest = CreateTemplateAliasRequest;

export type UpdateTemplateAliasRequest = typeof UpdateTemplateAliasRequest.Type;

export const UpdateThemeAliasRequest = CreateThemeAliasRequest;

export type UpdateThemeAliasRequest = typeof UpdateThemeAliasRequest.Type;

export const UpdateTopicResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RefreshArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateTopicResponseContent = typeof UpdateTopicResponseContent.Type;

export const UpdateTopicRefreshScheduleResponseContent =
  CreateTopicRefreshScheduleResponseContent;

export type UpdateTopicRefreshScheduleResponseContent =
  typeof UpdateTopicRefreshScheduleResponseContent.Type;

export const UpdateTopicV2ResponseContent = CreateTopicV2ResponseContent;

export type UpdateTopicV2ResponseContent =
  typeof UpdateTopicV2ResponseContent.Type;

export const UpdateUserCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
      CustomPermissionsName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_16,
      ),
    }),
  );

export type UpdateUserCustomPermissionRequest =
  typeof UpdateUserCustomPermissionRequest.Type;

export const UpdateUserCustomPermissionResponseContent =
  CreateRoleMembershipResponseContent;

export type UpdateUserCustomPermissionResponseContent =
  typeof UpdateUserCustomPermissionResponseContent.Type;

export const UpdateVPCConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    VPCConnectionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    SubnetIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_30,
      ),
    ).check(Schema_isMinLength(2), Schema_isMaxLength(15)),
    SecurityGroupIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_31,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(16)),
    DnsResolvers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(7),
            Schema_isMaxCodePoints(15),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
      ),
    ),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type UpdateVPCConnectionRequest = typeof UpdateVPCConnectionRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(ExceptionResourceType),
    ),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const LimitExceededException = ResourceNotFoundException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceExistsException = ResourceNotFoundException;

export type ResourceExistsException = typeof ResourceExistsException.Type;

export const ResourceUnavailableException = ResourceNotFoundException;

export type ResourceUnavailableException =
  typeof ResourceUnavailableException.Type;

export const BatchDeleteKnowledgeBaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Deleted: Schema_Array(BatchDeleteKnowledgeBaseSuccess),
      Errors: Schema_Array(BatchDeleteKnowledgeBaseFailure),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type BatchDeleteKnowledgeBaseResponseContent =
  typeof BatchDeleteKnowledgeBaseResponseContent.Type;

export const BatchDescribeUserLimitsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      users: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(UserLimitsEntry).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      resourceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceType)),
      ),
    }),
);

export type BatchDescribeUserLimitsRequest =
  typeof BatchDescribeUserLimitsRequest.Type;

export const ListLimitsProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLimitsProfilesRequest = typeof ListLimitsProfilesRequest.Type;

export const CreateAccountCustomizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AwsAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      AccountCustomization: Schema_optionalKey(
        optionalRestJsonMember(AccountCustomization),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateAccountCustomizationResponseContent =
  typeof CreateAccountCustomizationResponseContent.Type;

export const DescribeAccountCustomizationResponseContent =
  CreateAccountCustomizationResponseContent;

export type DescribeAccountCustomizationResponseContent =
  typeof DescribeAccountCustomizationResponseContent.Type;

export const UpdateAccountCustomizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      AccountCustomization: AccountCustomization,
    }),
  );

export type UpdateAccountCustomizationRequest =
  typeof UpdateAccountCustomizationRequest.Type;

export const UpdateAccountCustomizationResponseContent =
  CreateAccountCustomizationResponseContent;

export type UpdateAccountCustomizationResponseContent =
  typeof UpdateAccountCustomizationResponseContent.Type;

export const CreateAccountCustomizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      AccountCustomization: AccountCustomization,
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateAccountCustomizationRequest =
  typeof CreateAccountCustomizationRequest.Type;

export const CreateVPCConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    VPCConnectionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_8,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    SubnetIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_30,
      ),
    ).check(Schema_isMinLength(2), Schema_isMaxLength(15)),
    SecurityGroupIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_31,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(16)),
    DnsResolvers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(7),
            Schema_isMaxCodePoints(15),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
      ),
    ),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateVPCConnectionRequest = typeof CreateVPCConnectionRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAccountSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Edition: Schema_optionalKey(optionalRestJsonMember(Edition)),
      AuthenticationMethod: AuthenticationMethodOption,
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AccountName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(62),
        schemaPattern_7,
      ),
      NotificationEmail: Schema_String,
      ActiveDirectoryName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Realm: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DirectoryId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AdminGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      AuthorGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      ReaderGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      AdminProGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      AuthorProGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      ReaderProGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      FirstName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      EmailAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ContactNumber: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IAMIdentityCenterInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateAccountSubscriptionRequest =
  typeof CreateAccountSubscriptionRequest.Type;

export const CreateAccountSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SignupResponse: Schema_optionalKey(
        optionalRestJsonMember(SignupResponse),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateAccountSubscriptionResponseContent =
  typeof CreateAccountSubscriptionResponseContent.Type;

export const DescribeActionConnectorPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ActionConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeActionConnectorPermissionsResponseContent =
  typeof DescribeActionConnectorPermissionsResponseContent.Type;

export const DescribeAgentPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_14,
      ),
      AgentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_11,
      ),
      Permissions: Schema_Array(ResourcePermission).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(64),
      ),
      RequestId: Schema_String,
    }),
  );

export type DescribeAgentPermissionsResponseContent =
  typeof DescribeAgentPermissionsResponseContent.Type;

export const DescribeAnalysisPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AnalysisId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      AnalysisArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAnalysisPermissionsResponseContent =
  typeof DescribeAnalysisPermissionsResponseContent.Type;

export const DescribeAppPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAppPermissionsResponseContent =
  typeof DescribeAppPermissionsResponseContent.Type;

export const DescribeDataSetPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDataSetPermissionsResponseContent =
  typeof DescribeDataSetPermissionsResponseContent.Type;

export const DescribeDataSourcePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDataSourcePermissionsResponseContent =
  typeof DescribeDataSourcePermissionsResponseContent.Type;

export const DescribeFolderPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FolderId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeFolderPermissionsResponseContent =
  typeof DescribeFolderPermissionsResponseContent.Type;

export const DescribeFolderResolvedPermissionsResponseContent =
  DescribeFolderPermissionsResponseContent;

export type DescribeFolderResolvedPermissionsResponseContent =
  typeof DescribeFolderResolvedPermissionsResponseContent.Type;

export const DescribeKnowledgeBasePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KnowledgeBaseArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_14,
      ),
      KnowledgeBaseId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeKnowledgeBasePermissionsResponseContent =
  typeof DescribeKnowledgeBasePermissionsResponseContent.Type;

export const DescribeSpacePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_14,
          ),
        ),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeSpacePermissionsResponseContent =
  typeof DescribeSpacePermissionsResponseContent.Type;

export const DescribeTemplatePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      TemplateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTemplatePermissionsResponseContent =
  typeof DescribeTemplatePermissionsResponseContent.Type;

export const DescribeThemePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ThemeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeThemePermissionsResponseContent =
  typeof DescribeThemePermissionsResponseContent.Type;

export const DescribeTopicPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTopicPermissionsResponseContent =
  typeof DescribeTopicPermissionsResponseContent.Type;

export const DescribeTopicPermissionsV2ResponseContent =
  DescribeTopicPermissionsResponseContent;

export type DescribeTopicPermissionsV2ResponseContent =
  typeof DescribeTopicPermissionsV2ResponseContent.Type;

export const UpdateActionConnectorPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      ActionConnectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateActionConnectorPermissionsRequest =
  typeof UpdateActionConnectorPermissionsRequest.Type;

export const UpdateActionConnectorPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ActionConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateActionConnectorPermissionsResponseContent =
  typeof UpdateActionConnectorPermissionsResponseContent.Type;

export const UpdateAgentPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AgentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_11,
      ),
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type UpdateAgentPermissionsRequest =
  typeof UpdateAgentPermissionsRequest.Type;

export const UpdateAgentPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_14,
      ),
      AgentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_11,
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateAgentPermissionsResponseContent =
  typeof UpdateAgentPermissionsResponseContent.Type;

export const UpdateAnalysisPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AnalysisId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type UpdateAnalysisPermissionsRequest =
  typeof UpdateAnalysisPermissionsRequest.Type;

export const UpdateAnalysisPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AnalysisArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AnalysisId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateAnalysisPermissionsResponseContent =
  typeof UpdateAnalysisPermissionsResponseContent.Type;

export const UpdateDashboardPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      GrantLinkPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RevokeLinkPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type UpdateDashboardPermissionsRequest =
  typeof UpdateDashboardPermissionsRequest.Type;

export const UpdateDataSetPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DataSetId: Schema_String,
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
    }),
);

export type UpdateDataSetPermissionsRequest =
  typeof UpdateDataSetPermissionsRequest.Type;

export const UpdateDataSourcePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DataSourceId: Schema_String,
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateDataSourcePermissionsRequest =
  typeof UpdateDataSourcePermissionsRequest.Type;

export const UpdateFolderPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      FolderId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
    }),
);

export type UpdateFolderPermissionsRequest =
  typeof UpdateFolderPermissionsRequest.Type;

export const UpdateFolderPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FolderId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateFolderPermissionsResponseContent =
  typeof UpdateFolderPermissionsResponseContent.Type;

export const UpdateKnowledgeBasePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_3,
      ),
      KnowledgeBaseId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateKnowledgeBasePermissionsRequest =
  typeof UpdateKnowledgeBasePermissionsRequest.Type;

export const UpdateKnowledgeBasePermissionsResponseContent =
  DescribeKnowledgeBasePermissionsResponseContent;

export type UpdateKnowledgeBasePermissionsResponseContent =
  typeof UpdateKnowledgeBasePermissionsResponseContent.Type;

export const UpdateSpacePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      SpaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
    }),
);

export type UpdateSpacePermissionsRequest =
  typeof UpdateSpacePermissionsRequest.Type;

export const UpdateSpacePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_14,
          ),
        ),
      ),
      permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      requestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateSpacePermissionsResponseContent =
  typeof UpdateSpacePermissionsResponseContent.Type;

export const UpdateTemplatePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      TemplateId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type UpdateTemplatePermissionsRequest =
  typeof UpdateTemplatePermissionsRequest.Type;

export const UpdateTemplatePermissionsResponseContent =
  DescribeTemplatePermissionsResponseContent;

export type UpdateTemplatePermissionsResponseContent =
  typeof UpdateTemplatePermissionsResponseContent.Type;

export const UpdateThemePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      ThemeId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type UpdateThemePermissionsRequest =
  typeof UpdateThemePermissionsRequest.Type;

export const UpdateThemePermissionsResponseContent =
  DescribeThemePermissionsResponseContent;

export type UpdateThemePermissionsResponseContent =
  typeof UpdateThemePermissionsResponseContent.Type;

export const UpdateTopicPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type UpdateTopicPermissionsRequest =
  typeof UpdateTopicPermissionsRequest.Type;

export const UpdateTopicPermissionsResponseContent =
  DescribeTopicPermissionsResponseContent;

export type UpdateTopicPermissionsResponseContent =
  typeof UpdateTopicPermissionsResponseContent.Type;

export const UpdateTopicPermissionsV2Request = UpdateTopicPermissionsRequest;

export type UpdateTopicPermissionsV2Request =
  typeof UpdateTopicPermissionsV2Request.Type;

export const UpdateTopicPermissionsV2ResponseContent =
  DescribeTopicPermissionsResponseContent;

export type UpdateTopicPermissionsV2ResponseContent =
  typeof UpdateTopicPermissionsV2ResponseContent.Type;

export const CreateActionConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      ActionConnectorId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateActionConnectorResponseContent =
  typeof CreateActionConnectorResponseContent.Type;

export const CreateAnalysisResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AnalysisId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateAnalysisResponseContent =
  typeof CreateAnalysisResponseContent.Type;

export const CreateDashboardResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VersionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DashboardId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateDashboardResponseContent =
  typeof CreateDashboardResponseContent.Type;

export const CreateDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateDataSourceResponseContent =
  typeof CreateDataSourceResponseContent.Type;

export const CreateOAuthClientApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      OAuthClientApplicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ),
      ),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateOAuthClientApplicationResponseContent =
  typeof CreateOAuthClientApplicationResponseContent.Type;

export const CreateTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VersionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TemplateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateTemplateResponseContent =
  typeof CreateTemplateResponseContent.Type;

export const CreateThemeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VersionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ThemeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    CreationStatus: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateThemeResponseContent = typeof CreateThemeResponseContent.Type;

export const UpdateActionConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ActionConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      UpdateStatus: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
    }),
  );

export type UpdateActionConnectorResponseContent =
  typeof UpdateActionConnectorResponseContent.Type;

export const UpdateAnalysisResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AnalysisId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      UpdateStatus: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateAnalysisResponseContent =
  typeof UpdateAnalysisResponseContent.Type;

export const UpdateDashboardResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VersionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DashboardId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateDashboardResponseContent =
  typeof UpdateDashboardResponseContent.Type;

export const UpdateDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      UpdateStatus: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateDataSourceResponseContent =
  typeof UpdateDataSourceResponseContent.Type;

export const UpdateOAuthClientApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      OAuthClientApplicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ),
      ),
      UpdateStatus: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateOAuthClientApplicationResponseContent =
  typeof UpdateOAuthClientApplicationResponseContent.Type;

export const UpdateTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TemplateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VersionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateTemplateResponseContent =
  typeof UpdateTemplateResponseContent.Type;

export const UpdateThemeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ThemeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VersionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationStatus: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateThemeResponseContent = typeof UpdateThemeResponseContent.Type;

export const CreateAgentResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1284),
      schemaPattern_14,
    ),
    AgentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
    AgentStatus: AgentStatus,
    AgentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_12,
    ),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateAgentResponseContent = typeof CreateAgentResponseContent.Type;

export const UpdateOAuthClientApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      OAuthClientApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_25,
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      ClientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_26,
          ),
        ),
      ),
      ClientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
      OAuthTokenEndpointUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_27,
          ),
        ),
      ),
      OAuthAuthorizationEndpointUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_27,
          ),
        ),
      ),
      OAuthScopes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_26,
          ),
        ),
      ),
      DataSourceType: Schema_optionalKey(
        optionalRestJsonMember(DataSourceType),
      ),
      IdentityProviderVpcConnectionProperties: Schema_optionalKey(
        optionalRestJsonMember(VpcConnectionProperties),
      ),
    }),
  );

export type UpdateOAuthClientApplicationRequest =
  typeof UpdateOAuthClientApplicationRequest.Type;

export const CreateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_19,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_19,
        ),
      ),
    ),
    FlowDefinition: Schema_Json.annotate({
      expected: "JSON value",
      format: "password",
    }),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Permission)),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type CreateFlowRequest = typeof CreateFlowRequest.Type;

export const GetFlowPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String,
      FlowId: Schema_String.check(schemaPattern_20),
      Permissions: Schema_Array(Permission),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFlowPermissionsResponseContent =
  typeof GetFlowPermissionsResponseContent.Type;

export const UpdateFlowPermissionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    FlowId: Schema_String.check(schemaPattern_20),
    GrantPermissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Permission).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    RevokePermissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Permission).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }),
);

export type UpdateFlowPermissionsInput = typeof UpdateFlowPermissionsInput.Type;

export const UpdateFlowPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String,
      Permissions: Schema_Array(Permission),
      RequestId: Schema_String,
      FlowId: Schema_String.check(schemaPattern_20),
    }),
  );

export type UpdateFlowPermissionsResponseContent =
  typeof UpdateFlowPermissionsResponseContent.Type;

export const CreateFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    FolderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    FolderType: Schema_optionalKey(optionalRestJsonMember(FolderType)),
    ParentFolderArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(64),
        ),
      ),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    SharingModel: Schema_optionalKey(optionalRestJsonMember(SharingModel)),
  }),
);

export type CreateFolderRequest = typeof CreateFolderRequest.Type;

export const CreateFolderMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      FolderId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      MemberId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      MemberType: MemberType,
    }),
);

export type CreateFolderMembershipRequest =
  typeof CreateFolderMembershipRequest.Type;

export const DeleteFolderMembershipRequest = CreateFolderMembershipRequest;

export type DeleteFolderMembershipRequest =
  typeof DeleteFolderMembershipRequest.Type;

export const CreateGroupResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_optionalKey(optionalRestJsonMember(Group)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateGroupResponseContent = typeof CreateGroupResponseContent.Type;

export const DescribeGroupResponseContent = CreateGroupResponseContent;

export type DescribeGroupResponseContent =
  typeof DescribeGroupResponseContent.Type;

export const ListGroupsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Group))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListGroupsResponseContent = typeof ListGroupsResponseContent.Type;

export const ListUserGroupsResponseContent = ListGroupsResponseContent;

export type ListUserGroupsResponseContent =
  typeof ListUserGroupsResponseContent.Type;

export const SearchGroupsResponseContent = ListGroupsResponseContent;

export type SearchGroupsResponseContent =
  typeof SearchGroupsResponseContent.Type;

export const UpdateGroupResponseContent = CreateGroupResponseContent;

export type UpdateGroupResponseContent = typeof UpdateGroupResponseContent.Type;

export const CreateGroupMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupMember: Schema_optionalKey(optionalRestJsonMember(GroupMember)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateGroupMembershipResponseContent =
  typeof CreateGroupMembershipResponseContent.Type;

export const DescribeGroupMembershipResponseContent =
  CreateGroupMembershipResponseContent;

export type DescribeGroupMembershipResponseContent =
  typeof DescribeGroupMembershipResponseContent.Type;

export const ListGroupMembershipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupMemberList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupMember)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListGroupMembershipsResponseContent =
  typeof ListGroupMembershipsResponseContent.Type;

export const ListIAMPolicyAssignmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AssignmentStatus: Schema_optionalKey(
        optionalRestJsonMember(AssignmentStatus),
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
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

export type ListIAMPolicyAssignmentsRequest =
  typeof ListIAMPolicyAssignmentsRequest.Type;

export const CreateIAMPolicyAssignmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AssignmentName: Schema_String.check(
        Schema_isMinLength(1),
        schemaPattern_22,
      ),
      AssignmentStatus: AssignmentStatus,
      PolicyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Identities: Schema_optionalKey(optionalRestJsonMember(IdentityMap)),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
  );

export type CreateIAMPolicyAssignmentRequest =
  typeof CreateIAMPolicyAssignmentRequest.Type;

export const CreateIAMPolicyAssignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssignmentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_22),
        ),
      ),
      AssignmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AssignmentStatus: Schema_optionalKey(
        optionalRestJsonMember(AssignmentStatus),
      ),
      PolicyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Identities: Schema_optionalKey(optionalRestJsonMember(IdentityMap)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateIAMPolicyAssignmentResponseContent =
  typeof CreateIAMPolicyAssignmentResponseContent.Type;

export const UpdateIAMPolicyAssignmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AssignmentName: Schema_String.check(
        Schema_isMinLength(1),
        schemaPattern_22,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
      AssignmentStatus: Schema_optionalKey(
        optionalRestJsonMember(AssignmentStatus),
      ),
      PolicyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Identities: Schema_optionalKey(optionalRestJsonMember(IdentityMap)),
    }),
  );

export type UpdateIAMPolicyAssignmentRequest =
  typeof UpdateIAMPolicyAssignmentRequest.Type;

export const UpdateIAMPolicyAssignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssignmentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_22),
        ),
      ),
      AssignmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PolicyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Identities: Schema_optionalKey(optionalRestJsonMember(IdentityMap)),
      AssignmentStatus: Schema_optionalKey(
        optionalRestJsonMember(AssignmentStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateIAMPolicyAssignmentResponseContent =
  typeof UpdateIAMPolicyAssignmentResponseContent.Type;

export const CreateIngestionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_String,
    IngestionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    IngestionType: Schema_optionalKey(optionalRestJsonMember(IngestionType)),
  }),
);

export type CreateIngestionRequest = typeof CreateIngestionRequest.Type;

export const CreateIngestionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IngestionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      IngestionStatus: Schema_optionalKey(
        optionalRestJsonMember(IngestionStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateIngestionResponseContent =
  typeof CreateIngestionResponseContent.Type;

export const CreateKnowledgeBaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KnowledgeBaseArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_14,
      ),
      KnowledgeBaseId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      CreationStatus: DataSetStatus,
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateKnowledgeBaseResponseContent =
  typeof CreateKnowledgeBaseResponseContent.Type;

export const CreateNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    IdentityStore: IdentityStore,
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateNamespaceRequest = typeof CreateNamespaceRequest.Type;

export const CreateNamespaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      CapacityRegion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(NamespaceStatus),
      ),
      IdentityStore: Schema_optionalKey(optionalRestJsonMember(IdentityStore)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateNamespaceResponseContent =
  typeof CreateNamespaceResponseContent.Type;

export const CreateOAuthClientApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      OAuthClientApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_25,
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      OAuthClientAuthenticationType: OAuthClientAuthenticationType,
      ClientId: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_26,
      ),
      ClientSecret: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_26,
      ),
      OAuthTokenEndpointUrl: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_27,
      ),
      OAuthAuthorizationEndpointUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_27,
          ),
        ),
      ),
      OAuthScopes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_26,
          ),
        ),
      ),
      DataSourceType: Schema_optionalKey(
        optionalRestJsonMember(DataSourceType),
      ),
      IdentityProviderVpcConnectionProperties: Schema_optionalKey(
        optionalRestJsonMember(VpcConnectionProperties),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateOAuthClientApplicationRequest =
  typeof CreateOAuthClientApplicationRequest.Type;

export const CreateRoleMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MemberName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
      Role: Role,
    }),
);

export type CreateRoleMembershipRequest =
  typeof CreateRoleMembershipRequest.Type;

export const DeleteRoleCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Role: Role,
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
  );

export type DeleteRoleCustomPermissionRequest =
  typeof DeleteRoleCustomPermissionRequest.Type;

export const DeleteRoleMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MemberName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
      Role: Role,
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
);

export type DeleteRoleMembershipRequest =
  typeof DeleteRoleMembershipRequest.Type;

export const DescribeRoleCustomPermissionRequest =
  DeleteRoleCustomPermissionRequest;

export type DescribeRoleCustomPermissionRequest =
  typeof DescribeRoleCustomPermissionRequest.Type;

export const ListRoleMembershipsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Role: Role,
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
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
  }),
);

export type ListRoleMembershipsRequest = typeof ListRoleMembershipsRequest.Type;

export const UpdateRoleCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomPermissionsName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_16,
      ),
      Role: Role,
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
  );

export type UpdateRoleCustomPermissionRequest =
  typeof UpdateRoleCustomPermissionRequest.Type;

export const CreateTemplateAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateAlias: Schema_optionalKey(optionalRestJsonMember(TemplateAlias)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateTemplateAliasResponseContent =
  typeof CreateTemplateAliasResponseContent.Type;

export const DescribeTemplateAliasResponseContent =
  CreateTemplateAliasResponseContent;

export type DescribeTemplateAliasResponseContent =
  typeof DescribeTemplateAliasResponseContent.Type;

export const ListTemplateAliasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateAliasList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateAlias).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTemplateAliasesResponseContent =
  typeof ListTemplateAliasesResponseContent.Type;

export const UpdateTemplateAliasResponseContent =
  CreateTemplateAliasResponseContent;

export type UpdateTemplateAliasResponseContent =
  typeof UpdateTemplateAliasResponseContent.Type;

export const CreateThemeAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ThemeAlias: Schema_optionalKey(optionalRestJsonMember(ThemeAlias)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateThemeAliasResponseContent =
  typeof CreateThemeAliasResponseContent.Type;

export const DescribeThemeAliasResponseContent =
  CreateThemeAliasResponseContent;

export type DescribeThemeAliasResponseContent =
  typeof DescribeThemeAliasResponseContent.Type;

export const ListThemeAliasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ThemeAliasList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ThemeAlias).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListThemeAliasesResponseContent =
  typeof ListThemeAliasesResponseContent.Type;

export const UpdateThemeAliasResponseContent = CreateThemeAliasResponseContent;

export type UpdateThemeAliasResponseContent =
  typeof UpdateThemeAliasResponseContent.Type;

export const CreateVPCConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VPCConnectionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      CreationStatus: Schema_optionalKey(
        optionalRestJsonMember(VPCConnectionResourceStatus),
      ),
      AvailabilityStatus: Schema_optionalKey(
        optionalRestJsonMember(VPCConnectionAvailabilityStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateVPCConnectionResponseContent =
  typeof CreateVPCConnectionResponseContent.Type;

export const DeleteVPCConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VPCConnectionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      DeletionStatus: Schema_optionalKey(
        optionalRestJsonMember(VPCConnectionResourceStatus),
      ),
      AvailabilityStatus: Schema_optionalKey(
        optionalRestJsonMember(VPCConnectionAvailabilityStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteVPCConnectionResponseContent =
  typeof DeleteVPCConnectionResponseContent.Type;

export const UpdateVPCConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VPCConnectionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      UpdateStatus: Schema_optionalKey(
        optionalRestJsonMember(VPCConnectionResourceStatus),
      ),
      AvailabilityStatus: Schema_optionalKey(
        optionalRestJsonMember(VPCConnectionAvailabilityStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateVPCConnectionResponseContent =
  typeof UpdateVPCConnectionResponseContent.Type;

export const DeleteIdentityPropagationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Service: ServiceType,
    }),
  );

export type DeleteIdentityPropagationConfigRequest =
  typeof DeleteIdentityPropagationConfigRequest.Type;

export const UpdateIdentityPropagationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Service: ServiceType,
      AuthorizedTargets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type UpdateIdentityPropagationConfigRequest =
  typeof UpdateIdentityPropagationConfigRequest.Type;

export const DescribeAutomationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String,
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StartedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      JobStatus: AutomationJobStatus,
      InputPayload: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(7000000),
            schemaPattern_36,
          ),
        ),
      ),
      OutputPayload: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(7000000),
            schemaPattern_36,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAutomationJobResponseContent =
  typeof DescribeAutomationJobResponseContent.Type;

export const DescribeDashboardsQAConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardsQAStatus: Schema_optionalKey(
        optionalRestJsonMember(DashboardsQAStatus),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDashboardsQAConfigurationResponseContent =
  typeof DescribeDashboardsQAConfigurationResponseContent.Type;

export const UpdateDashboardsQAConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardsQAStatus: DashboardsQAStatus,
    }),
  );

export type UpdateDashboardsQAConfigurationRequest =
  typeof UpdateDashboardsQAConfigurationRequest.Type;

export const UpdateDashboardsQAConfigurationResponseContent =
  DescribeDashboardsQAConfigurationResponseContent;

export type UpdateDashboardsQAConfigurationResponseContent =
  typeof UpdateDashboardsQAConfigurationResponseContent.Type;

export const DescribeFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    FlowId: Schema_String.check(schemaPattern_20),
    PublishState: FlowPublishState,
  }),
);

export type DescribeFlowRequest = typeof DescribeFlowRequest.Type;

export const GetFlowMetadataResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String,
      FlowId: Schema_String.check(schemaPattern_20),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      PublishState: Schema_optionalKey(
        optionalRestJsonMember(FlowPublishState),
      ),
      UserCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RunCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetFlowMetadataResponseContent =
  typeof GetFlowMetadataResponseContent.Type;

export const DescribeIpRestrictionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      IpRestrictionRuleMap: Schema_optionalKey(
        optionalRestJsonMember(IpRestrictionRuleMap),
      ),
      VpcIdRestrictionRuleMap: Schema_optionalKey(
        optionalRestJsonMember(VpcIdRestrictionRuleMap),
      ),
      VpcEndpointIdRestrictionRuleMap: Schema_optionalKey(
        optionalRestJsonMember(VpcEndpointIdRestrictionRuleMap),
      ),
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeIpRestrictionResponseContent =
  typeof DescribeIpRestrictionResponseContent.Type;

export const UpdateIpRestrictionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    IpRestrictionRuleMap: Schema_optionalKey(
      optionalRestJsonMember(IpRestrictionRuleMap),
    ),
    VpcIdRestrictionRuleMap: Schema_optionalKey(
      optionalRestJsonMember(VpcIdRestrictionRuleMap),
    ),
    VpcEndpointIdRestrictionRuleMap: Schema_optionalKey(
      optionalRestJsonMember(VpcEndpointIdRestrictionRuleMap),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateIpRestrictionRequest = typeof UpdateIpRestrictionRequest.Type;

export const UpdateKeyRegistrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      KeyRegistration: Schema_Array(RegisteredCustomerManagedKey),
    }),
);

export type UpdateKeyRegistrationRequest =
  typeof UpdateKeyRegistrationRequest.Type;

export const DescribeQPersonalizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PersonalizationMode: Schema_optionalKey(
        optionalRestJsonMember(PersonalizationMode),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeQPersonalizationConfigurationResponseContent =
  typeof DescribeQPersonalizationConfigurationResponseContent.Type;

export const UpdateQPersonalizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      PersonalizationMode: PersonalizationMode,
    }),
  );

export type UpdateQPersonalizationConfigurationRequest =
  typeof UpdateQPersonalizationConfigurationRequest.Type;

export const UpdateQPersonalizationConfigurationResponseContent =
  DescribeQPersonalizationConfigurationResponseContent;

export type UpdateQPersonalizationConfigurationResponseContent =
  typeof UpdateQPersonalizationConfigurationResponseContent.Type;

export const DescribeQuickSightQSearchConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QSearchStatus: Schema_optionalKey(optionalRestJsonMember(QSearchStatus)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeQuickSightQSearchConfigurationResponseContent =
  typeof DescribeQuickSightQSearchConfigurationResponseContent.Type;

export const UpdateQuickSightQSearchConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      QSearchStatus: QSearchStatus,
    }),
  );

export type UpdateQuickSightQSearchConfigurationRequest =
  typeof UpdateQuickSightQSearchConfigurationRequest.Type;

export const UpdateQuickSightQSearchConfigurationResponseContent =
  DescribeQuickSightQSearchConfigurationResponseContent;

export type UpdateQuickSightQSearchConfigurationResponseContent =
  typeof UpdateQuickSightQSearchConfigurationResponseContent.Type;

export const GetDashboardEmbedUrlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      IdentityType: EmbeddingIdentityType,
      SessionLifetimeInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            Schema_isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      UndoRedoDisabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ResetDisabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      StatePersistenceEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      UserArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      AdditionalDashboardIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
        ),
      ),
    }),
);

export type GetDashboardEmbedUrlRequest =
  typeof GetDashboardEmbedUrlRequest.Type;

export const GetIdentityContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    UserIdentifier: UserIdentifier,
    Namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    SessionExpiresAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContextRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
    ),
  }),
);

export type GetIdentityContextRequest = typeof GetIdentityContextRequest.Type;

export const ListAgentsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AgentSummaries: Schema_Array(AgentSummary),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAgentsResponseContent = typeof ListAgentsResponseContent.Type;

export const SearchAgentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AgentSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgentSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SearchAgentsResponseContent =
  typeof SearchAgentsResponseContent.Type;

export const ListDashboardsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DashboardSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashboardSummary).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDashboardsResponseContent =
  typeof ListDashboardsResponseContent.Type;

export const SearchDashboardsResponseContent = ListDashboardsResponseContent;

export type SearchDashboardsResponseContent =
  typeof SearchDashboardsResponseContent.Type;

export const ListFolderMembersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FolderMemberList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MemberIdArnPair).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFolderMembersResponseContent =
  typeof ListFolderMembersResponseContent.Type;

export const ListIAMPolicyAssignmentsForUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ActiveAssignments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActiveIAMPolicyAssignment)),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIAMPolicyAssignmentsForUserResponseContent =
  typeof ListIAMPolicyAssignmentsForUserResponseContent.Type;

export const ListSpacesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    spaceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      ),
    ),
    SpaceSummaries: Schema_Array(SpaceSummary),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSpacesResponseContent = typeof ListSpacesResponseContent.Type;

export const SearchSpacesResponseContent = ListSpacesResponseContent;

export type SearchSpacesResponseContent =
  typeof SearchSpacesResponseContent.Type;

export const ListTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TemplateSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateSummary).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListTemplatesResponseContent =
  typeof ListTemplatesResponseContent.Type;

export const ListThemesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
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
    Type: Schema_optionalKey(optionalRestJsonMember(ThemeType)),
  }),
);

export type ListThemesRequest = typeof ListThemesRequest.Type;

export const ListThemesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ThemeSummaryList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThemeSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListThemesResponseContent = typeof ListThemesResponseContent.Type;

export const ListTopicsV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TopicSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TopicV2Summary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListTopicsV2ResponseContent =
  typeof ListTopicsV2ResponseContent.Type;

export const SearchTopicsV2ResponseContent = ListTopicsV2ResponseContent;

export type SearchTopicsV2ResponseContent =
  typeof SearchTopicsV2ResponseContent.Type;

export const ListUsersIndexCapacityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      users: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserIndexCapacity)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      requestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListUsersIndexCapacityResponseContent =
  typeof ListUsersIndexCapacityResponseContent.Type;

export const PredictQAResultsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    QueryText: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    IncludeQuickSightQIndex: Schema_optionalKey(
      optionalRestJsonMember(IncludeQuickSightQIndex),
    ),
    IncludeGeneratedAnswer: Schema_optionalKey(
      optionalRestJsonMember(IncludeGeneratedAnswer),
    ),
    MaxTopicsToConsider: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
    ),
  }),
);

export type PredictQAResultsRequest = typeof PredictQAResultsRequest.Type;

export const RegisterUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityType: IdentityType,
    Email: Schema_String,
    UserRole: UserRole,
    IamArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SessionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
          schemaPattern_39,
        ),
      ),
    ),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    UserName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
      ),
    ),
    CustomPermissionsName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_16,
        ),
      ),
    ),
    ExternalLoginFederationProviderType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    CustomFederationProviderUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ExternalLoginId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type RegisterUserRequest = typeof RegisterUserRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    Email: Schema_String,
    Role: UserRole,
    CustomPermissionsName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_16,
        ),
      ),
    ),
    UnapplyCustomPermissions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ExternalLoginFederationProviderType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    CustomFederationProviderUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ExternalLoginId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const UpdateAgentResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1284),
      schemaPattern_14,
    ),
    AgentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
    AgentStatus: AgentStatus,
    FailedToAddSpaces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FailedToUpdateAssociation)),
    ),
    FailedToRemoveSpaces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FailedToUpdateAssociation)),
    ),
    FailedToAddActionConnectors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FailedToUpdateAssociation)),
    ),
    FailedToRemoveActionConnectors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FailedToUpdateAssociation)),
    ),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateAgentResponseContent = typeof UpdateAgentResponseContent.Type;

export const UpdateAppPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AppId: Schema_String.check(schemaPattern_32),
      GrantPermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      Visibility: Schema_optionalKey(optionalRestJsonMember(AppVisibility)),
    }),
);

export type UpdateAppPermissionsRequest =
  typeof UpdateAppPermissionsRequest.Type;

export const UpdateAppPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AppId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      Visibility: Schema_optionalKey(optionalRestJsonMember(AppVisibility)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateAppPermissionsResponseContent =
  typeof UpdateAppPermissionsResponseContent.Type;

export const UpdateKeyRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FailedKeyRegistration: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FailedKeyRegistrationEntry)),
      ),
      SuccessfulKeyRegistration: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuccessfulKeyRegistrationEntry)),
      ),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }),
  );

export type UpdateKeyRegistrationResponseContent =
  typeof UpdateKeyRegistrationResponseContent.Type;

export const UpdateSPICECapacityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      PurchaseMode: PurchaseMode,
    }),
  );

export type UpdateSPICECapacityConfigurationRequest =
  typeof UpdateSPICECapacityConfigurationRequest.Type;

export const UpdateSelfUpgradeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    UpgradeRequestId: Schema_String,
    Action: SelfUpgradeAdminAction,
  }),
);

export type UpdateSelfUpgradeRequest = typeof UpdateSelfUpgradeRequest.Type;

export const UpdateSelfUpgradeConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
      SelfUpgradeStatus: SelfUpgradeStatus,
    }),
  );

export type UpdateSelfUpgradeConfigurationRequest =
  typeof UpdateSelfUpgradeConfigurationRequest.Type;

export const DescribeAccountSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountSettings: Schema_optionalKey(
        optionalRestJsonMember(AccountSettings),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAccountSettingsResponseContent =
  typeof DescribeAccountSettingsResponseContent.Type;

export const DescribeAccountSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountInfo: Schema_optionalKey(optionalRestJsonMember(AccountInfo)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAccountSubscriptionResponseContent =
  typeof DescribeAccountSubscriptionResponseContent.Type;

export const DescribeDashboardPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      DashboardArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LinkSharingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LinkSharingConfiguration),
      ),
    }),
  );

export type DescribeDashboardPermissionsResponseContent =
  typeof DescribeDashboardPermissionsResponseContent.Type;

export const UpdateDashboardPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DashboardId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LinkSharingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LinkSharingConfiguration),
      ),
    }),
  );

export type UpdateDashboardPermissionsResponseContent =
  typeof UpdateDashboardPermissionsResponseContent.Type;

export const ListAnalysesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AnalysisSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalysisSummary).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAnalysesResponseContent =
  typeof ListAnalysesResponseContent.Type;

export const SearchAnalysesResponseContent = ListAnalysesResponseContent;

export type SearchAnalysesResponseContent =
  typeof SearchAnalysesResponseContent.Type;

export const ListDashboardVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardVersionSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashboardVersionSummary).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDashboardVersionsResponseContent =
  typeof ListDashboardVersionsResponseContent.Type;

export const ListTemplateVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateVersionSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateVersionSummary).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTemplateVersionsResponseContent =
  typeof ListTemplateVersionsResponseContent.Type;

export const ListThemeVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ThemeVersionSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ThemeVersionSummary).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThemeVersionsResponseContent =
  typeof ListThemeVersionsResponseContent.Type;

export const SearchDataSourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSourceSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SearchDataSourcesResponseContent =
  typeof SearchDataSourcesResponseContent.Type;

export const DescribeFolderResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Folder: Schema_optionalKey(optionalRestJsonMember(Folder)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeFolderResponseContent =
  typeof DescribeFolderResponseContent.Type;

export const ListFoldersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FolderSummaryList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FolderSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFoldersResponseContent = typeof ListFoldersResponseContent.Type;

export const SearchFoldersResponseContent = ListFoldersResponseContent;

export type SearchFoldersResponseContent =
  typeof SearchFoldersResponseContent.Type;

export const CreateFolderMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      FolderMember: Schema_optionalKey(optionalRestJsonMember(FolderMember)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateFolderMembershipResponseContent =
  typeof CreateFolderMembershipResponseContent.Type;

export const ListIAMPolicyAssignmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IAMPolicyAssignments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IAMPolicyAssignmentSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIAMPolicyAssignmentsResponseContent =
  typeof ListIAMPolicyAssignmentsResponseContent.Type;

export const DescribeIAMPolicyAssignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IAMPolicyAssignment: Schema_optionalKey(
        optionalRestJsonMember(IAMPolicyAssignment),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeIAMPolicyAssignmentResponseContent =
  typeof DescribeIAMPolicyAssignmentResponseContent.Type;

export const ListKnowledgeBasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KnowledgeBaseSummaries: Schema_Array(KnowledgeBaseSummary),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListKnowledgeBasesResponseContent =
  typeof ListKnowledgeBasesResponseContent.Type;

export const SearchKnowledgeBasesResponseContent =
  ListKnowledgeBasesResponseContent;

export type SearchKnowledgeBasesResponseContent =
  typeof SearchKnowledgeBasesResponseContent.Type;

export const DescribeOAuthClientApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OAuthClientApplication: Schema_optionalKey(
        optionalRestJsonMember(OAuthClientApplication),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeOAuthClientApplicationResponseContent =
  typeof DescribeOAuthClientApplicationResponseContent.Type;

export const ListOAuthClientApplicationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OAuthClientApplications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OAuthClientApplicationSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOAuthClientApplicationsResponseContent =
  typeof ListOAuthClientApplicationsResponseContent.Type;

export const ListIdentityPropagationConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Services: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AuthorizedTargetsByService)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIdentityPropagationConfigsResponseContent =
  typeof ListIdentityPropagationConfigsResponseContent.Type;

export const ListAssetBundleExportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetBundleExportJobSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleExportJobSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }),
  );

export type ListAssetBundleExportJobsResponseContent =
  typeof ListAssetBundleExportJobsResponseContent.Type;

export const ListAssetBundleImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetBundleImportJobSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleImportJobSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }),
  );

export type ListAssetBundleImportJobsResponseContent =
  typeof ListAssetBundleImportJobsResponseContent.Type;

export const ListFlowsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlowSummaryList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FlowSummary)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFlowsResponseContent = typeof ListFlowsResponseContent.Type;

export const SearchFlowsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlowSummaryList: Schema_Array(FlowSummary),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchFlowsResponseContent = typeof SearchFlowsResponseContent.Type;

export const DescribeUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      User: Schema_optionalKey(optionalRestJsonMember(User)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeUserResponseContent =
  typeof DescribeUserResponseContent.Type;

export const ListUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(User))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListUsersResponseContent = typeof ListUsersResponseContent.Type;

export const RegisterUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      User: Schema_optionalKey(optionalRestJsonMember(User)),
      UserInvitationUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type RegisterUserResponseContent =
  typeof RegisterUserResponseContent.Type;

export const UpdateUserResponseContent = DescribeUserResponseContent;

export type UpdateUserResponseContent = typeof UpdateUserResponseContent.Type;

export const DescribeAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    App: AppSummary,
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeAppResponseContent = typeof DescribeAppResponseContent.Type;

export const ListAppsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppSummaryList: Schema_Array(AppSummary),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAppsResponseContent = typeof ListAppsResponseContent.Type;

export const SearchAppsResponseContent = ListAppsResponseContent;

export type SearchAppsResponseContent = typeof SearchAppsResponseContent.Type;

export const DescribeSelfUpgradeConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SelfUpgradeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SelfUpgradeConfiguration),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeSelfUpgradeConfigurationResponseContent =
  typeof DescribeSelfUpgradeConfigurationResponseContent.Type;

export const BatchCreateTopicReviewedAnswerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SucceededAnswers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SucceededTopicReviewedAnswer)),
      ),
      InvalidAnswers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InvalidTopicReviewedAnswer)),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type BatchCreateTopicReviewedAnswerResponseContent =
  typeof BatchCreateTopicReviewedAnswerResponseContent.Type;

export const BatchDeleteTopicReviewedAnswerResponseContent =
  BatchCreateTopicReviewedAnswerResponseContent;

export type BatchDeleteTopicReviewedAnswerResponseContent =
  typeof BatchDeleteTopicReviewedAnswerResponseContent.Type;

export const CreateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Spaces: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    ActionConnectors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    AgentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_12,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_13,
        ),
      ),
    ),
    IconId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    StarterPrompts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(100),
          ),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(0), Schema_isMaxLength(3)),
      ),
    ),
    WelcomeMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
        ),
      ),
    ),
    AgentLifecycle: Schema_optionalKey(optionalRestJsonMember(AgentLifecycle)),
    CustomPromptInput: Schema_optionalKey(
      optionalRestJsonMember(CustomPromptInput),
    ),
  }),
);

export type CreateAgentRequest = typeof CreateAgentRequest.Type;

export const UpdateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AgentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_12,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_13,
        ),
      ),
    ),
    IconId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    StarterPrompts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(100),
          ),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(0), Schema_isMaxLength(3)),
      ),
    ),
    WelcomeMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
        ),
      ),
    ),
    CustomPromptInput: Schema_optionalKey(
      optionalRestJsonMember(CustomPromptInput),
    ),
    SpacesToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    SpacesToRemove: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    ActionConnectorsToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    ActionConnectorsToRemove: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type UpdateAgentRequest = typeof UpdateAgentRequest.Type;

export const CreateApprovalPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_15,
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Actions: Schema_Array(GovernedAction).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      AssetTypes: Schema_Array(AssetType).check(Schema_isMinLength(1)),
      ApplicableTo: ApplicableTo,
      ApprovalGroups: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    }),
);

export type CreateApprovalPolicyRequest =
  typeof CreateApprovalPolicyRequest.Type;

export const UpdateApprovalPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_15,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Actions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GovernedAction).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      AssetTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AssetType).check(Schema_isMinLength(1)),
        ),
      ),
      ApplicableTo: Schema_optionalKey(optionalRestJsonMember(ApplicableTo)),
      ApprovalGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(Schema_isMinLength(1)),
        ),
      ),
    }),
);

export type UpdateApprovalPolicyRequest =
  typeof UpdateApprovalPolicyRequest.Type;

export const ListBrandsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Brands: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BrandSummary)),
    ),
  }),
);

export type ListBrandsResponseContent = typeof ListBrandsResponseContent.Type;

export const ListTopicsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicsSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TopicSummary)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTopicsResponseContent = typeof ListTopicsResponseContent.Type;

export const SearchTopicsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TopicSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TopicSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SearchTopicsResponseContent =
  typeof SearchTopicsResponseContent.Type;

export const CreateTopicRefreshScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      DatasetArn: Schema_String,
      DatasetName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RefreshSchedule: TopicRefreshSchedule,
    }),
  );

export type CreateTopicRefreshScheduleRequest =
  typeof CreateTopicRefreshScheduleRequest.Type;

export const DescribeTopicRefreshScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DatasetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RefreshSchedule: Schema_optionalKey(
        optionalRestJsonMember(TopicRefreshSchedule),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTopicRefreshScheduleResponseContent =
  typeof DescribeTopicRefreshScheduleResponseContent.Type;

export const UpdateTopicRefreshScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      DatasetId: Schema_String,
      RefreshSchedule: TopicRefreshSchedule,
    }),
  );

export type UpdateTopicRefreshScheduleRequest =
  typeof UpdateTopicRefreshScheduleRequest.Type;

export const DescribeAgentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Agent: Agent,
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeAgentResponseContent =
  typeof DescribeAgentResponseContent.Type;

export const ListDlpSettingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DlpSettingSummaries: Schema_Array(DlpSettingSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDlpSettingsResponseContent =
  typeof ListDlpSettingsResponseContent.Type;

export const DescribeFlowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Flow: FlowDetail,
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeFlowResponseContent =
  typeof DescribeFlowResponseContent.Type;

export const DescribeKeyRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      KeyRegistration: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RegisteredCustomerManagedKey)),
      ),
      QDataKey: Schema_optionalKey(optionalRestJsonMember(QDataKey)),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeKeyRegistrationResponseContent =
  typeof DescribeKeyRegistrationResponseContent.Type;

export const DescribeTopicRefreshResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RefreshDetails: Schema_optionalKey(
        optionalRestJsonMember(TopicRefreshDetails),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTopicRefreshResponseContent =
  typeof DescribeTopicRefreshResponseContent.Type;

export const ListSelfUpgradesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SelfUpgradeRequestDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SelfUpgradeRequestDetail)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSelfUpgradesResponseContent =
  typeof ListSelfUpgradesResponseContent.Type;

export const UpdateSelfUpgradeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SelfUpgradeRequestDetail: Schema_optionalKey(
        optionalRestJsonMember(SelfUpgradeRequestDetail),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateSelfUpgradeResponseContent =
  typeof UpdateSelfUpgradeResponseContent.Type;

export const ListSpaceResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_14,
          ),
        ),
      ),
      SpaceResources: Schema_Array(SpaceResourceSummary),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSpaceResourcesResponseContent =
  typeof ListSpaceResourcesResponseContent.Type;

export const UpdateSpaceResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      SpaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      AddResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SpaceResourceOperation)),
      ),
      RemoveResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SpaceResourceOperation)),
      ),
    }),
);

export type UpdateSpaceResourcesRequest =
  typeof UpdateSpaceResourcesRequest.Type;

export const UpdateSpaceResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_14,
          ),
        ),
      ),
      FailedResourceOperations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FailedSpaceResourceOperation)),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateSpaceResourcesResponseContent =
  typeof UpdateSpaceResourcesResponseContent.Type;

export const ListUsersIndexCapacityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      awsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserIndexCapacityFilter)),
      ),
      sortBy: Schema_optionalKey(
        optionalRestJsonMember(UserIndexCapacitySortBy),
      ),
      sortOrder: Schema_optionalKey(
        optionalRestJsonMember(UserIndexCapacitySortOrder),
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListUsersIndexCapacityRequest =
  typeof ListUsersIndexCapacityRequest.Type;

export const SearchActionConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Filters: Schema_Array(ActionConnectorSearchFilter).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    }),
);

export type SearchActionConnectorsRequest =
  typeof SearchActionConnectorsRequest.Type;

export const SearchAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(AgentSearchFilter).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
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

export type SearchAgentsRequest = typeof SearchAgentsRequest.Type;

export const SearchAnalysesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(AnalysisSearchFilter).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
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

export type SearchAnalysesRequest = typeof SearchAnalysesRequest.Type;

export const SearchAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(SearchAppsFilter),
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
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
  }),
);

export type SearchAppsRequest = typeof SearchAppsRequest.Type;

export const SearchDashboardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(DashboardSearchFilter).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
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

export type SearchDashboardsRequest = typeof SearchDashboardsRequest.Type;

export const SearchDataSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(DataSetSearchFilter).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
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

export type SearchDataSetsRequest = typeof SearchDataSetsRequest.Type;

export const SearchDataSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(DataSourceSearchFilter).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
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

export type SearchDataSourcesRequest = typeof SearchDataSourcesRequest.Type;

export const SearchFlowsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(SearchFlowsFilter),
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

export type SearchFlowsInput = typeof SearchFlowsInput.Type;

export const SearchFoldersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(FolderSearchFilter).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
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

export type SearchFoldersRequest = typeof SearchFoldersRequest.Type;

export const SearchGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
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
    Namespace: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    Filters: Schema_Array(GroupSearchFilter).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }),
);

export type SearchGroupsRequest = typeof SearchGroupsRequest.Type;

export const SearchKnowledgeBasesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_3,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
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
      Filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(KnowledgeBaseSearchFilter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(6),
          ),
        ),
      ),
      SortBy: Schema_optionalKey(optionalRestJsonMember(KnowledgeBaseSortBy)),
    }),
);

export type SearchKnowledgeBasesRequest =
  typeof SearchKnowledgeBasesRequest.Type;

export const SearchSpacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    Filters: Schema_Array(SpaceQuicksightSearchFilter).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
  }),
);

export type SearchSpacesRequest = typeof SearchSpacesRequest.Type;

export const SearchTopicsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(TopicSearchFilter).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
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

export type SearchTopicsRequest = typeof SearchTopicsRequest.Type;

export const SearchTopicsV2Request = SearchTopicsRequest;

export type SearchTopicsV2Request = typeof SearchTopicsV2Request.Type;

export const CreateApprovalPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policy: ApprovalPolicy,
    }),
  );

export type CreateApprovalPolicyResponseContent =
  typeof CreateApprovalPolicyResponseContent.Type;

export const DescribeApprovalPolicyResponseContent =
  CreateApprovalPolicyResponseContent;

export type DescribeApprovalPolicyResponseContent =
  typeof DescribeApprovalPolicyResponseContent.Type;

export const ListApprovalPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policies: Schema_Array(ApprovalPolicy),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type ListApprovalPoliciesResponseContent =
  typeof ListApprovalPoliciesResponseContent.Type;

export const UpdateApprovalPolicyResponseContent =
  CreateApprovalPolicyResponseContent;

export type UpdateApprovalPolicyResponseContent =
  typeof UpdateApprovalPolicyResponseContent.Type;

export const ListTopicRefreshSchedulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RefreshSchedules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TopicRefreshScheduleSummary)),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTopicRefreshSchedulesResponseContent =
  typeof ListTopicRefreshSchedulesResponseContent.Type;

export const DescribeSpaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_14,
          ),
        ),
      ),
      Space: SpaceDetails,
      Contributors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SpaceContributor)),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeSpaceResponseContent =
  typeof DescribeSpaceResponseContent.Type;

export const CreateLimitsProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    profileName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    resourceLimits: CreateLimitsProfileRequestResourceLimitsMap,
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }),
);

export type CreateLimitsProfileRequest = typeof CreateLimitsProfileRequest.Type;

export const UpdateLimitsProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_24,
    ),
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    profileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    resourceLimits: Schema_optionalKey(
      optionalRestJsonMember(ResourceLimitsMap),
    ),
  }),
);

export type UpdateLimitsProfileRequest = typeof UpdateLimitsProfileRequest.Type;

export const BatchDescribeUserLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userLimits: Schema_Array(UserLimits),
      errors: Schema_Array(BatchDescribeUserLimitsError),
    }),
  );

export type BatchDescribeUserLimitsResponseContent =
  typeof BatchDescribeUserLimitsResponseContent.Type;

export const CreateCustomPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      CustomPermissionsName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_16,
      ),
      Capabilities: Schema_optionalKey(optionalRestJsonMember(Capabilities)),
      Governance: Schema_optionalKey(optionalRestJsonMember(Governance)),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
);

export type CreateCustomPermissionsRequest =
  typeof CreateCustomPermissionsRequest.Type;

export const UpdateCustomPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      CustomPermissionsName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_16,
      ),
      Capabilities: Schema_optionalKey(optionalRestJsonMember(Capabilities)),
      Governance: Schema_optionalKey(optionalRestJsonMember(Governance)),
    }),
);

export type UpdateCustomPermissionsRequest =
  typeof UpdateCustomPermissionsRequest.Type;

export const CreateKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_3,
    ),
    KnowledgeBaseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    Name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_23,
    ),
    DataSourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1284),
      schemaPattern_14,
    ),
    KnowledgeBaseConfiguration: KnowledgeBaseConfiguration,
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_13,
        ),
      ),
    ),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(64),
        ),
      ),
    ),
    MediaExtractionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MediaExtractionConfiguration),
    ),
    AccessControlConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AccessControlConfiguration),
    ),
    PrimaryOwnerArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateKnowledgeBaseRequest = typeof CreateKnowledgeBaseRequest.Type;

export const UpdateKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_3,
    ),
    KnowledgeBaseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_23,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_13,
        ),
      ),
    ),
    KnowledgeBaseConfiguration: Schema_optionalKey(
      optionalRestJsonMember(KnowledgeBaseConfiguration),
    ),
    MediaExtractionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MediaExtractionConfiguration),
    ),
    IsEmailNotificationOptedForIngestionFailures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    AccessControlConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AccessControlConfiguration),
    ),
  }),
);

export type UpdateKnowledgeBaseRequest = typeof UpdateKnowledgeBaseRequest.Type;

export const CreateTopicV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Topic: TopicV2Details,
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    FolderArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    CustomInstructions: Schema_optionalKey(
      optionalRestJsonMember(CustomInstructions),
    ),
  }),
);

export type CreateTopicV2Request = typeof CreateTopicV2Request.Type;

export const DescribeTopicV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Topic: Schema_optionalKey(optionalRestJsonMember(TopicV2Details)),
      CustomInstructions: Schema_optionalKey(
        optionalRestJsonMember(CustomInstructions),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeTopicV2ResponseContent =
  typeof DescribeTopicV2ResponseContent.Type;

export const UpdateTopicV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Topic: TopicV2Details,
    CustomInstructions: Schema_optionalKey(
      optionalRestJsonMember(CustomInstructions),
    ),
    PublishOption: Schema_optionalKey(
      optionalRestJsonMember(TopicV2PublishOption),
    ),
  }),
);

export type UpdateTopicV2Request = typeof UpdateTopicV2Request.Type;

export const ListActionConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ActionConnectorSummaries: Schema_Array(ActionConnectorSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListActionConnectorsResponseContent =
  typeof ListActionConnectorsResponseContent.Type;

export const SearchActionConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ActionConnectorSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActionConnectorSummary)),
      ),
    }),
  );

export type SearchActionConnectorsResponseContent =
  typeof SearchActionConnectorsResponseContent.Type;

export const DescribeAssetBundleExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobStatus: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleExportJobStatus),
      ),
      DownloadUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_33,
          ),
        ),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleExportJobError)),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AssetBundleExportJobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      AwsAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      ResourceArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      IncludeAllDependencies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ExportFormat: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleExportFormat),
      ),
      CloudFormationOverridePropertyConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          AssetBundleCloudFormationOverridePropertyConfiguration,
        ),
      ),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
      IncludePermissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeTags: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ValidationStrategy: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleExportJobValidationStrategy),
      ),
      Warnings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleExportJobWarning)),
      ),
      IncludeFolderMemberships: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeFolderMembers: Schema_optionalKey(
        optionalRestJsonMember(IncludeFolderMembers),
      ),
    }),
  );

export type DescribeAssetBundleExportJobResponseContent =
  typeof DescribeAssetBundleExportJobResponseContent.Type;

export const StartAssetBundleExportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AssetBundleExportJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      ResourceArns: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
      IncludeAllDependencies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ExportFormat: AssetBundleExportFormat,
      CloudFormationOverridePropertyConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          AssetBundleCloudFormationOverridePropertyConfiguration,
        ),
      ),
      IncludePermissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeTags: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ValidationStrategy: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleExportJobValidationStrategy),
      ),
      IncludeFolderMemberships: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeFolderMembers: Schema_optionalKey(
        optionalRestJsonMember(IncludeFolderMembers),
      ),
    }),
  );

export type StartAssetBundleExportJobRequest =
  typeof StartAssetBundleExportJobRequest.Type;

export const DescribeIngestionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Ingestion: Schema_optionalKey(optionalRestJsonMember(Ingestion)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeIngestionResponseContent =
  typeof DescribeIngestionResponseContent.Type;

export const ListIngestionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Ingestions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Ingestion)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListIngestionsResponseContent =
  typeof ListIngestionsResponseContent.Type;

export const DescribeNamespaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Namespace: Schema_optionalKey(optionalRestJsonMember(NamespaceInfoV2)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeNamespaceResponseContent =
  typeof DescribeNamespaceResponseContent.Type;

export const ListNamespacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Namespaces: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NamespaceInfoV2)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListNamespacesResponseContent =
  typeof ListNamespacesResponseContent.Type;

export const DescribeVPCConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VPCConnection: Schema_optionalKey(optionalRestJsonMember(VPCConnection)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeVPCConnectionResponseContent =
  typeof DescribeVPCConnectionResponseContent.Type;

export const ListVPCConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VPCConnectionSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VPCConnectionSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVPCConnectionsResponseContent =
  typeof ListVPCConnectionsResponseContent.Type;

export const PredictQAResultsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PrimaryResult: Schema_optionalKey(optionalRestJsonMember(QAResult)),
      AdditionalResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QAResult)),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type PredictQAResultsResponseContent =
  typeof PredictQAResultsResponseContent.Type;

export const CreateDlpSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DlpSettingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_15,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_18,
    ),
    ProviderType: DlpProviderType,
    ProviderConfig: ProviderConfig,
    ProviderOutageAction: DlpAction,
    Enabled: Schema_Boolean.annotate({ default: false }),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateDlpSettingRequest = typeof CreateDlpSettingRequest.Type;

export const UpdateDlpSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DlpSettingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_15,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_18,
        ),
      ),
    ),
    ProviderType: Schema_optionalKey(optionalRestJsonMember(DlpProviderType)),
    ProviderConfig: Schema_optionalKey(optionalRestJsonMember(ProviderConfig)),
    ProviderOutageAction: Schema_optionalKey(optionalRestJsonMember(DlpAction)),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateDlpSettingRequest = typeof UpdateDlpSettingRequest.Type;

export const ListDataSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSetSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSetSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDataSetsResponseContent =
  typeof ListDataSetsResponseContent.Type;

export const SearchDataSetsResponseContent = ListDataSetsResponseContent;

export type SearchDataSetsResponseContent =
  typeof SearchDataSetsResponseContent.Type;

export const DescribeLimitsProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profile: LimitsProfile,
    }),
  );

export type DescribeLimitsProfileResponseContent =
  typeof DescribeLimitsProfileResponseContent.Type;

export const ListLimitsProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profiles: Schema_Array(LimitsProfile),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLimitsProfilesResponseContent =
  typeof ListLimitsProfilesResponseContent.Type;

export const DescribeCustomPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      CustomPermissions: Schema_optionalKey(
        optionalRestJsonMember(CustomPermissions),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeCustomPermissionsResponseContent =
  typeof DescribeCustomPermissionsResponseContent.Type;

export const ListCustomPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomPermissionsList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CustomPermissions)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomPermissionsResponseContent =
  typeof ListCustomPermissionsResponseContent.Type;

export const DescribeKnowledgeBaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KnowledgeBase: KnowledgeBase,
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeKnowledgeBaseResponseContent =
  typeof DescribeKnowledgeBaseResponseContent.Type;

export const CreateRefreshScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSetId: Schema_String,
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      Schedule: RefreshSchedule,
    }),
);

export type CreateRefreshScheduleRequest =
  typeof CreateRefreshScheduleRequest.Type;

export const DescribeRefreshScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RefreshSchedule: Schema_optionalKey(
        optionalRestJsonMember(RefreshSchedule),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeRefreshScheduleResponseContent =
  typeof DescribeRefreshScheduleResponseContent.Type;

export const ListRefreshSchedulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RefreshSchedules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RefreshSchedule)),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRefreshSchedulesResponseContent =
  typeof ListRefreshSchedulesResponseContent.Type;

export const UpdateRefreshScheduleRequest = CreateRefreshScheduleRequest;

export type UpdateRefreshScheduleRequest =
  typeof UpdateRefreshScheduleRequest.Type;

export const GenerateEmbedUrlForAnonymousUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      SessionLifetimeInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            Schema_isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      Namespace: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
      SessionTags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SessionTag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      AuthorizedResourceArns: Schema_Array(Schema_String),
      ExperienceConfiguration: AnonymousUserEmbeddingExperienceConfiguration,
      AllowedDomains: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type GenerateEmbedUrlForAnonymousUserRequest =
  typeof GenerateEmbedUrlForAnonymousUserRequest.Type;

export const DescribeDataSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSource: Schema_optionalKey(optionalRestJsonMember(DataSource)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDataSourceResponseContent =
  typeof DescribeDataSourceResponseContent.Type;

export const ListDataSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSource)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDataSourcesResponseContent =
  typeof ListDataSourcesResponseContent.Type;

export const DescribeDlpSettingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DlpSetting: DlpSettingDetails,
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDlpSettingResponseContent =
  typeof DescribeDlpSettingResponseContent.Type;

export const CreateActionConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      ActionConnectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Name: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      Type: ActionConnectorType,
      AuthenticationConfig: AuthConfig,
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(64),
          ),
        ),
      ),
      VpcConnectionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
);

export type CreateActionConnectorRequest =
  typeof CreateActionConnectorRequest.Type;

export const UpdateActionConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      ActionConnectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Name: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      AuthenticationConfig: AuthConfig,
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      VpcConnectionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type UpdateActionConnectorRequest =
  typeof UpdateActionConnectorRequest.Type;

export const DescribeDashboardSnapshotJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      DashboardId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      SnapshotJobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      UserConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SnapshotUserConfigurationRedacted),
      ),
      SnapshotConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SnapshotConfiguration),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      JobStatus: Schema_optionalKey(optionalRestJsonMember(SnapshotJobStatus)),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeDashboardSnapshotJobResponseContent =
  typeof DescribeDashboardSnapshotJobResponseContent.Type;

export const StartDashboardSnapshotJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      SnapshotJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      UserConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SnapshotUserConfiguration),
      ),
      SnapshotConfiguration: SnapshotConfiguration,
    }),
  );

export type StartDashboardSnapshotJobRequest =
  typeof StartDashboardSnapshotJobRequest.Type;

export const DescribeDataSetRefreshPropertiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetRefreshProperties: Schema_optionalKey(
        optionalRestJsonMember(DataSetRefreshProperties),
      ),
    }),
  );

export type DescribeDataSetRefreshPropertiesResponseContent =
  typeof DescribeDataSetRefreshPropertiesResponseContent.Type;

export const PutDataSetRefreshPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      DataSetId: Schema_String,
      DataSetRefreshProperties: DataSetRefreshProperties,
    }),
  );

export type PutDataSetRefreshPropertiesRequest =
  typeof PutDataSetRefreshPropertiesRequest.Type;

export const GenerateEmbedUrlForRegisteredUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      SessionLifetimeInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            Schema_isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      UserArn: Schema_String,
      ExperienceConfiguration: RegisteredUserEmbeddingExperienceConfiguration,
      AllowedDomains: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type GenerateEmbedUrlForRegisteredUserRequest =
  typeof GenerateEmbedUrlForRegisteredUserRequest.Type;

export const GenerateEmbedUrlForRegisteredUserWithIdentityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      SessionLifetimeInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            Schema_isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      ExperienceConfiguration: RegisteredUserEmbeddingExperienceConfiguration,
      AllowedDomains: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type GenerateEmbedUrlForRegisteredUserWithIdentityRequest =
  typeof GenerateEmbedUrlForRegisteredUserWithIdentityRequest.Type;

export const CreateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSourceId: Schema_String,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Type: DataSourceType,
    DataSourceParameters: Schema_optionalKey(
      optionalRestJsonMember(DataSourceParameters),
    ),
    Credentials: Schema_optionalKey(
      optionalRestJsonMember(DataSourceCredentials),
    ),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(64),
        ),
      ),
    ),
    VpcConnectionProperties: Schema_optionalKey(
      optionalRestJsonMember(VpcConnectionProperties),
    ),
    SslProperties: Schema_optionalKey(optionalRestJsonMember(SslProperties)),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    FolderArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }),
);

export type CreateDataSourceRequest = typeof CreateDataSourceRequest.Type;

export const UpdateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSourceId: Schema_String,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    DataSourceParameters: Schema_optionalKey(
      optionalRestJsonMember(DataSourceParameters),
    ),
    Credentials: Schema_optionalKey(
      optionalRestJsonMember(DataSourceCredentials),
    ),
    VpcConnectionProperties: Schema_optionalKey(
      optionalRestJsonMember(VpcConnectionProperties),
    ),
    SslProperties: Schema_optionalKey(optionalRestJsonMember(SslProperties)),
  }),
);

export type UpdateDataSourceRequest = typeof UpdateDataSourceRequest.Type;

export const CreateThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    BaseThemeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Configuration: ThemeConfiguration,
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(64),
        ),
      ),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateThemeRequest = typeof CreateThemeRequest.Type;

export const UpdateThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    BaseThemeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Configuration: Schema_optionalKey(
      optionalRestJsonMember(ThemeConfiguration),
    ),
  }),
);

export type UpdateThemeRequest = typeof UpdateThemeRequest.Type;

export const DescribeDashboardSnapshotJobResultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      JobStatus: Schema_optionalKey(optionalRestJsonMember(SnapshotJobStatus)),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Result: Schema_optionalKey(optionalRestJsonMember(SnapshotJobResult)),
      ErrorInfo: Schema_optionalKey(
        optionalRestJsonMember(SnapshotJobErrorInfo),
      ),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }),
  );

export type DescribeDashboardSnapshotJobResultResponseContent =
  typeof DescribeDashboardSnapshotJobResultResponseContent.Type;

export const CreateBrandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    BrandId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    BrandDefinition: Schema_optionalKey(
      optionalRestJsonMember(BrandDefinition),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateBrandRequest = typeof CreateBrandRequest.Type;

export const UpdateBrandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    BrandId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    BrandDefinition: Schema_optionalKey(
      optionalRestJsonMember(BrandDefinition),
    ),
  }),
);

export type UpdateBrandRequest = typeof UpdateBrandRequest.Type;

export const CreateBrandResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    BrandDetail: Schema_optionalKey(optionalRestJsonMember(BrandDetail)),
    BrandDefinition: Schema_optionalKey(
      optionalRestJsonMember(BrandDefinition),
    ),
  }),
);

export type CreateBrandResponseContent = typeof CreateBrandResponseContent.Type;

export const DescribeBrandResponseContent = CreateBrandResponseContent;

export type DescribeBrandResponseContent =
  typeof DescribeBrandResponseContent.Type;

export const DescribeBrandPublishedVersionResponseContent =
  CreateBrandResponseContent;

export type DescribeBrandPublishedVersionResponseContent =
  typeof DescribeBrandPublishedVersionResponseContent.Type;

export const UpdateBrandResponseContent = CreateBrandResponseContent;

export type UpdateBrandResponseContent = typeof UpdateBrandResponseContent.Type;

export const CreateTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Topic: TopicDetails,
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    FolderArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    CustomInstructions: Schema_optionalKey(
      optionalRestJsonMember(CustomInstructions),
    ),
  }),
);

export type CreateTopicRequest = typeof CreateTopicRequest.Type;

export const DescribeTopicResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Topic: Schema_optionalKey(optionalRestJsonMember(TopicDetails)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CustomInstructions: Schema_optionalKey(
        optionalRestJsonMember(CustomInstructions),
      ),
    }),
);

export type DescribeTopicResponseContent =
  typeof DescribeTopicResponseContent.Type;

export const UpdateTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Topic: TopicDetails,
    CustomInstructions: Schema_optionalKey(
      optionalRestJsonMember(CustomInstructions),
    ),
  }),
);

export type UpdateTopicRequest = typeof UpdateTopicRequest.Type;

export const DescribeActionConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ActionConnector: Schema_optionalKey(
        optionalRestJsonMember(ActionConnector),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeActionConnectorResponseContent =
  typeof DescribeActionConnectorResponseContent.Type;

export const DescribeAssetBundleImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobStatus: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportJobStatus),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleImportJobError)),
      ),
      RollbackErrors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleImportJobError)),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AssetBundleImportJobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      AwsAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      AssetBundleImportSource: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportSourceDescription),
      ),
      OverrideParameters: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideParameters),
      ),
      FailureAction: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportFailureAction),
      ),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
      OverridePermissions: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverridePermissions),
      ),
      OverrideTags: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideTags),
      ),
      OverrideValidationStrategy: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideValidationStrategy),
      ),
      Warnings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleImportJobWarning)),
      ),
    }),
  );

export type DescribeAssetBundleImportJobResponseContent =
  typeof DescribeAssetBundleImportJobResponseContent.Type;

export const StartAssetBundleImportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      AssetBundleImportJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
      AssetBundleImportSource: AssetBundleImportSource,
      OverrideParameters: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideParameters),
      ),
      FailureAction: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportFailureAction),
      ),
      OverridePermissions: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverridePermissions),
      ),
      OverrideTags: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideTags),
      ),
      OverrideValidationStrategy: Schema_optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideValidationStrategy),
      ),
    }),
  );

export type StartAssetBundleImportJobRequest =
  typeof StartAssetBundleImportJobRequest.Type;

export const DescribeThemeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Theme: Schema_optionalKey(optionalRestJsonMember(Theme)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeThemeResponseContent =
  typeof DescribeThemeResponseContent.Type;

export const CreateDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSetId: Schema_String,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    PhysicalTableMap: PhysicalTableMap,
    LogicalTableMap: Schema_optionalKey(
      optionalRestJsonMember(LogicalTableMap),
    ),
    ImportMode: DataSetImportMode,
    ColumnGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnGroup).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(8),
        ),
      ),
    ),
    FieldFolders: Schema_optionalKey(optionalRestJsonMember(FieldFolderMap)),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(64),
        ),
      ),
    ),
    RowLevelPermissionDataSet: Schema_optionalKey(
      optionalRestJsonMember(RowLevelPermissionDataSet),
    ),
    RowLevelPermissionTagConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RowLevelPermissionTagConfiguration),
    ),
    ColumnLevelPermissionRules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnLevelPermissionRule).check(Schema_isMinLength(1)),
      ),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    DataSetUsageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataSetUsageConfiguration),
    ),
    DatasetParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatasetParameter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
      ),
    ),
    FolderArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    PerformanceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
    UseAs: Schema_optionalKey(optionalRestJsonMember(DataSetUseAs)),
    DataPrepConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataPrepConfiguration),
    ),
    SemanticModelConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SemanticModelConfiguration),
    ),
  }),
);

export type CreateDataSetRequest = typeof CreateDataSetRequest.Type;

export const UpdateDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSetId: Schema_String,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    PhysicalTableMap: PhysicalTableMap,
    LogicalTableMap: Schema_optionalKey(
      optionalRestJsonMember(LogicalTableMap),
    ),
    ImportMode: DataSetImportMode,
    ColumnGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnGroup).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(8),
        ),
      ),
    ),
    FieldFolders: Schema_optionalKey(optionalRestJsonMember(FieldFolderMap)),
    RowLevelPermissionDataSet: Schema_optionalKey(
      optionalRestJsonMember(RowLevelPermissionDataSet),
    ),
    RowLevelPermissionTagConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RowLevelPermissionTagConfiguration),
    ),
    ColumnLevelPermissionRules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnLevelPermissionRule).check(Schema_isMinLength(1)),
      ),
    ),
    DataSetUsageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataSetUsageConfiguration),
    ),
    DatasetParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatasetParameter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
      ),
    ),
    PerformanceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
    DataPrepConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataPrepConfiguration),
    ),
    SemanticModelConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SemanticModelConfiguration),
    ),
  }),
);

export type UpdateDataSetRequest = typeof UpdateDataSetRequest.Type;

export const BatchCreateTopicReviewedAnswerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      Answers: Schema_Array(CreateTopicReviewedAnswer).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type BatchCreateTopicReviewedAnswerRequest =
  typeof BatchCreateTopicReviewedAnswerRequest.Type;

export const ListTopicReviewedAnswersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Answers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TopicReviewedAnswer)),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTopicReviewedAnswersResponseContent =
  typeof ListTopicReviewedAnswersResponseContent.Type;

export const DescribeDataSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSet: Schema_optionalKey(optionalRestJsonMember(DataSet)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeDataSetResponseContent =
  typeof DescribeDataSetResponseContent.Type;

export const DescribeAnalysisResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Analysis: Schema_optionalKey(optionalRestJsonMember(Analysis)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeAnalysisResponseContent =
  typeof DescribeAnalysisResponseContent.Type;

export const DescribeDashboardResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Dashboard: Schema_optionalKey(optionalRestJsonMember(Dashboard)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDashboardResponseContent =
  typeof DescribeDashboardResponseContent.Type;

export const DescribeTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Template: Schema_optionalKey(optionalRestJsonMember(Template)),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeTemplateResponseContent =
  typeof DescribeTemplateResponseContent.Type;

export const CreateAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Parameters: Schema_optionalKey(optionalRestJsonMember(Parameters)),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(64),
        ),
      ),
    ),
    SourceEntity: Schema_optionalKey(
      optionalRestJsonMember(AnalysisSourceEntity),
    ),
    ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    Definition: Schema_optionalKey(optionalRestJsonMember(AnalysisDefinition)),
    ValidationStrategy: Schema_optionalKey(
      optionalRestJsonMember(ValidationStrategy),
    ),
    FolderArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }),
);

export type CreateAnalysisRequest = typeof CreateAnalysisRequest.Type;

export const DescribeAnalysisDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AnalysisId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalysisError).check(Schema_isMinLength(1)),
        ),
      ),
      ResourceStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(AnalysisDefinition),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAnalysisDefinitionResponseContent =
  typeof DescribeAnalysisDefinitionResponseContent.Type;

export const UpdateAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Parameters: Schema_optionalKey(optionalRestJsonMember(Parameters)),
    SourceEntity: Schema_optionalKey(
      optionalRestJsonMember(AnalysisSourceEntity),
    ),
    ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Definition: Schema_optionalKey(optionalRestJsonMember(AnalysisDefinition)),
    ValidationStrategy: Schema_optionalKey(
      optionalRestJsonMember(ValidationStrategy),
    ),
  }),
);

export type UpdateAnalysisRequest = typeof UpdateAnalysisRequest.Type;

export const CreateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DashboardId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Parameters: Schema_optionalKey(optionalRestJsonMember(Parameters)),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(64),
        ),
      ),
    ),
    SourceEntity: Schema_optionalKey(
      optionalRestJsonMember(DashboardSourceEntity),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    VersionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    DashboardPublishOptions: Schema_optionalKey(
      optionalRestJsonMember(DashboardPublishOptions),
    ),
    ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Definition: Schema_optionalKey(
      optionalRestJsonMember(DashboardVersionDefinition),
    ),
    ValidationStrategy: Schema_optionalKey(
      optionalRestJsonMember(ValidationStrategy),
    ),
    FolderArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    LinkSharingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LinkSharingConfiguration),
    ),
    LinkEntities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_17,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
  }),
);

export type CreateDashboardRequest = typeof CreateDashboardRequest.Type;

export const DescribeDashboardDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashboardError).check(Schema_isMinLength(1)),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ResourceStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(DashboardVersionDefinition),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DashboardPublishOptions: Schema_optionalKey(
        optionalRestJsonMember(DashboardPublishOptions),
      ),
    }),
  );

export type DescribeDashboardDefinitionResponseContent =
  typeof DescribeDashboardDefinitionResponseContent.Type;

export const UpdateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    DashboardId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    SourceEntity: Schema_optionalKey(
      optionalRestJsonMember(DashboardSourceEntity),
    ),
    Parameters: Schema_optionalKey(optionalRestJsonMember(Parameters)),
    VersionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    DashboardPublishOptions: Schema_optionalKey(
      optionalRestJsonMember(DashboardPublishOptions),
    ),
    ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Definition: Schema_optionalKey(
      optionalRestJsonMember(DashboardVersionDefinition),
    ),
    ValidationStrategy: Schema_optionalKey(
      optionalRestJsonMember(ValidationStrategy),
    ),
  }),
);

export type UpdateDashboardRequest = typeof UpdateDashboardRequest.Type;

export const CreateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(64),
        ),
      ),
    ),
    SourceEntity: Schema_optionalKey(
      optionalRestJsonMember(TemplateSourceEntity),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    VersionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Definition: Schema_optionalKey(
      optionalRestJsonMember(TemplateVersionDefinition),
    ),
    ValidationStrategy: Schema_optionalKey(
      optionalRestJsonMember(ValidationStrategy),
    ),
  }),
);

export type CreateTemplateRequest = typeof CreateTemplateRequest.Type;

export const DescribeTemplateDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      TemplateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateError).check(Schema_isMinLength(1)),
        ),
      ),
      ResourceStatus: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatus),
      ),
      ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(TemplateVersionDefinition),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTemplateDefinitionResponseContent =
  typeof DescribeTemplateDefinitionResponseContent.Type;

export const UpdateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    SourceEntity: Schema_optionalKey(
      optionalRestJsonMember(TemplateSourceEntity),
    ),
    VersionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Definition: Schema_optionalKey(
      optionalRestJsonMember(TemplateVersionDefinition),
    ),
    ValidationStrategy: Schema_optionalKey(
      optionalRestJsonMember(ValidationStrategy),
    ),
  }),
);

export type UpdateTemplateRequest = typeof UpdateTemplateRequest.Type;
