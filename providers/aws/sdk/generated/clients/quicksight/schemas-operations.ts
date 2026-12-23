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
  Json,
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
} from "./schemaPatterns.js";
import {
  AccessControlApplication,
  AccessControlApplicationAuthenticationType,
  AccessControlApplicationStatus,
  AccessControlApplicationSummary,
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
  BatchDeletePolicyAssignmentError,
  BatchDeletePolicyAssignmentSuccess,
  BatchDescribeUserLimitsError,
  BatchPutPolicyAssignmentError,
  BatchPutPolicyAssignmentSuccess,
  BrandDefinition,
  BrandDetail,
  BrandSummary,
  Capabilities,
  ClientSecretConfiguration,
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
  IdpAuthorizingConfigInput,
  IdpAuthorizingConfigUpdateInput,
  InboundConnector,
  InboundConnectorApplicationAssociationSummary,
  InboundConnectorConfig,
  InboundConnectorStatus,
  InboundConnectorSummary,
  InboundConnectorType,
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
  KnowledgeBaseRefreshFrequency,
  KnowledgeBaseRefreshScheduleSummary,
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
  PolicyPrincipal,
  PolicyType,
  PrincipalType,
  ProviderConfig,
  PurchaseMode,
  PutAssignmentEntry,
  QAResult,
  QDataKey,
  QSearchStatus,
  QuickAuthenticationConfigCreateOutput,
  QuickAuthenticationConfigInput,
  RefreshSchedule,
  RegionalSecretManagerArnMap,
  RegisteredCustomerManagedKey,
  RegisteredUserEmbeddingExperienceConfiguration,
  ResourceLimitsMap,
  ResourcePermission,
  ResourceStatus,
  ResourceType,
  Role,
  RowLevelPermissionDataSet,
  RowLevelPermissionTagConfiguration,
  ScheduleState,
  SearchAppsFilter,
  SearchFlowsFilter,
  SelfUpgradeAdminAction,
  SelfUpgradeConfiguration,
  SelfUpgradeRequestDetail,
  SelfUpgradeStatus,
  SemanticModelConfiguration,
  ServiceRoleType,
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
  UnmaterializedCalculatedColumn,
  User,
  UserIdentifier,
  UserIndexCapacity,
  UserIndexCapacityFilter,
  UserIndexCapacitySortBy,
  UserIndexCapacitySortOrder,
  UserLimits,
  UserLimitsEntry,
  UserRole,
  ValidationExceptionField,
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
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_3,
      ),
      KnowledgeBaseIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ).check(isMinLength(1), isMaxLength(10)),
    }),
);

export type BatchDeleteKnowledgeBaseRequest =
  typeof BatchDeleteKnowledgeBaseRequest.Type;

export const InvalidRequestException = AccessDeniedException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const PreconditionNotMetException = AccessDeniedException;

export type PreconditionNotMetException =
  typeof PreconditionNotMetException.Type;

export const BatchDeletePolicyAssignmentByPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      PolicyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      PrincipalArns: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
    }),
  );

export type BatchDeletePolicyAssignmentByPolicyRequest =
  typeof BatchDeletePolicyAssignmentByPolicyRequest.Type;

export const BatchDeleteTopicReviewedAnswerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      AnswerIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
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
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSetId: Schema_String,
    IngestionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }),
);

export type CancelIngestionRequest = typeof CancelIngestionRequest.Type;

export const CancelIngestionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    IngestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CancelIngestionResponse = typeof CancelIngestionResponse.Type;

export const CreateAccessControlApplicationSecretResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      ClientSecretId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateAccessControlApplicationSecretResponse =
  typeof CreateAccessControlApplicationSecretResponse.Type;

export const UnsupportedUserEditionException = AccessDeniedException;

export type UnsupportedUserEditionException =
  typeof UnsupportedUserEditionException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const CreateCustomPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateCustomPermissionsResponseContent =
  typeof CreateCustomPermissionsResponseContent.Type;

export const CreateDataSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    DataSetId: optionalKey(optionalRestJsonMember(Schema_String)),
    IngestionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    IngestionId: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateDataSetResponse = typeof CreateDataSetResponse.Type;

export const InvalidDataSetParameterValueException = AccessDeniedException;

export type InvalidDataSetParameterValueException =
  typeof InvalidDataSetParameterValueException.Type;

export const CustomerManagedKeyUnavailableException = AccessDeniedException;

export type CustomerManagedKeyUnavailableException =
  typeof CustomerManagedKeyUnavailableException.Type;

export const CreateDlpSettingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String,
      DlpSettingId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_18,
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateDlpSettingResponseContent =
  typeof CreateDlpSettingResponseContent.Type;

export const CreateFlowResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    FlowId: Schema_String.check(schemaPattern_23),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateFlowResponse = typeof CreateFlowResponse.Type;

export const CreateFolderResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    FolderId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateFolderResponse = typeof CreateFolderResponse.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: Schema_String.check(isMinLength(1), schemaPattern_24),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const CreateGroupMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MemberName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_24,
      ),
      GroupName: Schema_String.check(isMinLength(1), schemaPattern_24),
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    }),
);

export type CreateGroupMembershipRequest =
  typeof CreateGroupMembershipRequest.Type;

export const ConcurrentUpdatingException = AccessDeniedException;

export type ConcurrentUpdatingException =
  typeof ConcurrentUpdatingException.Type;

export const CreateKnowledgeBaseRefreshScheduleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScheduleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_27,
      ),
      KnowledgeBaseArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type CreateKnowledgeBaseRefreshScheduleResponse =
  typeof CreateKnowledgeBaseRefreshScheduleResponse.Type;

export const CreateLimitsProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String,
      profileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_28,
      ),
    }),
  );

export type CreateLimitsProfileResponseContent =
  typeof CreateLimitsProfileResponseContent.Type;

export const CreateRefreshScheduleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      ScheduleId: optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateRefreshScheduleResponse =
  typeof CreateRefreshScheduleResponse.Type;

export const CreateRoleMembershipResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateRoleMembershipResponse =
  typeof CreateRoleMembershipResponse.Type;

export const CreateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    SpaceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_32,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_32,
        ),
      ),
    ),
  }),
);

export type CreateSpaceRequest = typeof CreateSpaceRequest.Type;

export const CreateSpaceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    spaceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_17,
        ),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateSpaceResponseContent = typeof CreateSpaceResponseContent.Type;

export const CreateTemplateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    AliasName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_33,
    ),
    TemplateVersionNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type CreateTemplateAliasRequest = typeof CreateTemplateAliasRequest.Type;

export const CreateThemeAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    AliasName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_33,
    ),
    ThemeVersionNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type CreateThemeAliasRequest = typeof CreateThemeAliasRequest.Type;

export const CreateTopicResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    TopicId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    RefreshArn: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateTopicResponse = typeof CreateTopicResponse.Type;

export const CreateTopicRefreshScheduleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: optionalKey(optionalRestJsonMember(Schema_String)),
      DatasetArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateTopicRefreshScheduleResponse =
  typeof CreateTopicRefreshScheduleResponse.Type;

export const CreateTopicV2Response = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    TopicId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateTopicV2Response = typeof CreateTopicV2Response.Type;

export const DeleteAccessControlApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ApplicationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      IdcApplicationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteAccessControlApplicationRequest =
  typeof DeleteAccessControlApplicationRequest.Type;

export const DeleteAccessControlApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      ApplicationId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteAccessControlApplicationResponse =
  typeof DeleteAccessControlApplicationResponse.Type;

export const DeleteAccessControlApplicationSecretRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      ClientSecretId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DeleteAccessControlApplicationSecretRequest =
  typeof DeleteAccessControlApplicationSecretRequest.Type;

export const DeleteAccessControlApplicationSecretResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
    }),
  );

export type DeleteAccessControlApplicationSecretResponse =
  typeof DeleteAccessControlApplicationSecretResponse.Type;

export const DeleteAccountCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
    }),
  );

export type DeleteAccountCustomPermissionRequest =
  typeof DeleteAccountCustomPermissionRequest.Type;

export const DeleteAccountCustomPermissionResponseContent =
  CreateRoleMembershipResponse;

export type DeleteAccountCustomPermissionResponseContent =
  typeof DeleteAccountCustomPermissionResponseContent.Type;

export const DeleteAccountCustomizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type DeleteAccountCustomizationRequest =
  typeof DeleteAccountCustomizationRequest.Type;

export const DeleteAccountCustomizationResponse = CreateRoleMembershipResponse;

export type DeleteAccountCustomizationResponse =
  typeof DeleteAccountCustomizationResponse.Type;

export const DeleteAccountSubscriptionRequest =
  DeleteAccountCustomPermissionRequest;

export type DeleteAccountSubscriptionRequest =
  typeof DeleteAccountSubscriptionRequest.Type;

export const DeleteAccountSubscriptionResponse = CreateRoleMembershipResponse;

export type DeleteAccountSubscriptionResponse =
  typeof DeleteAccountSubscriptionResponse.Type;

export const DeleteActionConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ActionConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
);

export type DeleteActionConnectorRequest =
  typeof DeleteActionConnectorRequest.Type;

export const DeleteActionConnectorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      ActionConnectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DeleteActionConnectorResponse =
  typeof DeleteActionConnectorResponse.Type;

export const DeleteAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentId: Schema_String,
    AwsAccountId: Schema_String,
  }),
);

export type DeleteAgentRequest = typeof DeleteAgentRequest.Type;

export const DeleteAgentResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteAgentResponseContent = typeof DeleteAgentResponseContent.Type;

export const DeleteAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    RecoveryWindowInDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
    ForceDeleteWithoutRecovery: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteAnalysisRequest = typeof DeleteAnalysisRequest.Type;

export const DeleteAnalysisResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    AnalysisId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    DeletionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteAnalysisResponse = typeof DeleteAnalysisResponse.Type;

export const DeleteAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    AppId: Schema_String.check(schemaPattern_36),
  }),
);

export type DeleteAppRequest = typeof DeleteAppRequest.Type;

export const DeleteAppResponseContent = DeleteAgentResponseContent;

export type DeleteAppResponseContent = typeof DeleteAppResponseContent.Type;

export const InvalidParameterException = AccessDeniedException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const DeleteApprovalPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
    }),
);

export type DeleteApprovalPolicyRequest =
  typeof DeleteApprovalPolicyRequest.Type;

export const DeleteBrandRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    BrandId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
  }),
);

export type DeleteBrandRequest = typeof DeleteBrandRequest.Type;

export const DeleteBrandResponseContent = DeleteAgentResponseContent;

export type DeleteBrandResponseContent = typeof DeleteBrandResponseContent.Type;

export const DeleteBrandAssignmentRequest =
  DeleteAccountCustomPermissionRequest;

export type DeleteBrandAssignmentRequest =
  typeof DeleteBrandAssignmentRequest.Type;

export const DeleteBrandAssignmentResponseContent = DeleteAgentResponseContent;

export type DeleteBrandAssignmentResponseContent =
  typeof DeleteBrandAssignmentResponseContent.Type;

export const DeleteCustomPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      CustomPermissionsName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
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
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DashboardId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: optionalKey(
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

export type DeleteDashboardRequest = typeof DeleteDashboardRequest.Type;

export const DeleteDashboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    DashboardId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteDashboardResponse = typeof DeleteDashboardResponse.Type;

export const DeleteDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSetId: Schema_String,
  }),
);

export type DeleteDataSetRequest = typeof DeleteDataSetRequest.Type;

export const DeleteDataSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    DataSetId: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DeleteDataSetResponse = typeof DeleteDataSetResponse.Type;

export const DeleteDataSetRefreshPropertiesRequest = DeleteDataSetRequest;

export type DeleteDataSetRefreshPropertiesRequest =
  typeof DeleteDataSetRefreshPropertiesRequest.Type;

export const DeleteDataSetRefreshPropertiesResponse =
  CreateRoleMembershipResponse;

export type DeleteDataSetRefreshPropertiesResponse =
  typeof DeleteDataSetRefreshPropertiesResponse.Type;

export const DeleteDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSourceId: Schema_String,
  }),
);

export type DeleteDataSourceRequest = typeof DeleteDataSourceRequest.Type;

export const DeleteDataSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    DataSourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DeleteDataSourceResponse = typeof DeleteDataSourceResponse.Type;

export const DeleteDefaultQBusinessApplicationRequest =
  DeleteAccountCustomizationRequest;

export type DeleteDefaultQBusinessApplicationRequest =
  typeof DeleteDefaultQBusinessApplicationRequest.Type;

export const DeleteDefaultQBusinessApplicationResponse =
  CreateRoleMembershipResponse;

export type DeleteDefaultQBusinessApplicationResponse =
  typeof DeleteDefaultQBusinessApplicationResponse.Type;

export const DeleteDlpSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DlpSettingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_18,
    ),
  }),
);

export type DeleteDlpSettingRequest = typeof DeleteDlpSettingRequest.Type;

export const DeleteDlpSettingResponseContent = CreateDlpSettingResponseContent;

export type DeleteDlpSettingResponseContent =
  typeof DeleteDlpSettingResponseContent.Type;

export const DeleteFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    FlowId: Schema_String.check(schemaPattern_23),
  }),
);

export type DeleteFlowRequest = typeof DeleteFlowRequest.Type;

export const DeleteFlowResponse = CreateRoleMembershipResponse;

export type DeleteFlowResponse = typeof DeleteFlowResponse.Type;

export const DeleteFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    FolderId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
  }),
);

export type DeleteFolderRequest = typeof DeleteFolderRequest.Type;

export const DeleteFolderResponse = CreateFolderResponse;

export type DeleteFolderResponse = typeof DeleteFolderResponse.Type;

export const DeleteFolderMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteFolderMembershipResponseContent =
  typeof DeleteFolderMembershipResponseContent.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: Schema_String.check(isMinLength(1), schemaPattern_24),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DeleteGroupResponse = CreateRoleMembershipResponse;

export type DeleteGroupResponse = typeof DeleteGroupResponse.Type;

export const DeleteGroupMembershipRequest = CreateGroupMembershipRequest;

export type DeleteGroupMembershipRequest =
  typeof DeleteGroupMembershipRequest.Type;

export const DeleteGroupMembershipResponse = CreateRoleMembershipResponse;

export type DeleteGroupMembershipResponse =
  typeof DeleteGroupMembershipResponse.Type;

export const DeleteIAMPolicyAssignmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AssignmentName: Schema_String.check(isMinLength(1), schemaPattern_25),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    }),
  );

export type DeleteIAMPolicyAssignmentRequest =
  typeof DeleteIAMPolicyAssignmentRequest.Type;

export const DeleteIAMPolicyAssignmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssignmentName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_25),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DeleteIAMPolicyAssignmentResponse =
  typeof DeleteIAMPolicyAssignmentResponse.Type;

export const DeleteIdentityPropagationConfigResponse =
  CreateRoleMembershipResponse;

export type DeleteIdentityPropagationConfigResponse =
  typeof DeleteIdentityPropagationConfigResponse.Type;

export const DeleteInboundConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      InboundConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
);

export type DeleteInboundConnectorRequest =
  typeof DeleteInboundConnectorRequest.Type;

export const DeleteInboundConnectorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      InboundConnectorId: Schema_String,
    }),
);

export type DeleteInboundConnectorResponse =
  typeof DeleteInboundConnectorResponse.Type;

export const DeleteKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_3,
    ),
    KnowledgeBaseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_4,
    ),
  }),
);

export type DeleteKnowledgeBaseRequest = typeof DeleteKnowledgeBaseRequest.Type;

export const DeleteKnowledgeBaseResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KnowledgeBaseArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type DeleteKnowledgeBaseResponse =
  typeof DeleteKnowledgeBaseResponse.Type;

export const DeleteKnowledgeBaseRefreshScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_3,
      ),
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      ScheduleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_27,
      ),
    }),
  );

export type DeleteKnowledgeBaseRefreshScheduleRequest =
  typeof DeleteKnowledgeBaseRefreshScheduleRequest.Type;

export const DeleteKnowledgeBaseRefreshScheduleResponse =
  CreateKnowledgeBaseRefreshScheduleResponse;

export type DeleteKnowledgeBaseRefreshScheduleResponse =
  typeof DeleteKnowledgeBaseRefreshScheduleResponse.Type;

export const DeleteLimitsProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_28,
    ),
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
  }),
);

export type DeleteLimitsProfileRequest = typeof DeleteLimitsProfileRequest.Type;

export const DeleteLimitsProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String,
    }),
  );

export type DeleteLimitsProfileResponseContent =
  typeof DeleteLimitsProfileResponseContent.Type;

export const DeleteNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
  }),
);

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequest.Type;

export const DeleteNamespaceResponse = CreateRoleMembershipResponse;

export type DeleteNamespaceResponse = typeof DeleteNamespaceResponse.Type;

export const DeleteOAuthClientApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      OAuthClientApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_29,
      ),
    }),
  );

export type DeleteOAuthClientApplicationRequest =
  typeof DeleteOAuthClientApplicationRequest.Type;

export const DeleteOAuthClientApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      OAuthClientApplicationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_29,
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DeleteOAuthClientApplicationResponse =
  typeof DeleteOAuthClientApplicationResponse.Type;

export const DeletePolicyAssignmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      PolicyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      PrincipalArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      Revision: optionalKey(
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

export type DeletePolicyAssignmentRequest =
  typeof DeletePolicyAssignmentRequest.Type;

export const DeleteRefreshScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataSetId: Schema_String,
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ScheduleId: Schema_String,
    }),
);

export type DeleteRefreshScheduleRequest =
  typeof DeleteRefreshScheduleRequest.Type;

export const DeleteRefreshScheduleResponse = CreateRefreshScheduleResponse;

export type DeleteRefreshScheduleResponse =
  typeof DeleteRefreshScheduleResponse.Type;

export const DeleteRoleCustomPermissionResponseContent =
  CreateRoleMembershipResponse;

export type DeleteRoleCustomPermissionResponseContent =
  typeof DeleteRoleCustomPermissionResponseContent.Type;

export const DeleteRoleMembershipResponse = CreateRoleMembershipResponse;

export type DeleteRoleMembershipResponse =
  typeof DeleteRoleMembershipResponse.Type;

export const DeleteSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    SpaceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }),
);

export type DeleteSpaceRequest = typeof DeleteSpaceRequest.Type;

export const DeleteSpaceResponseContent = CreateSpaceResponseContent;

export type DeleteSpaceResponseContent = typeof DeleteSpaceResponseContent.Type;

export const DeleteTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: optionalKey(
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

export type DeleteTemplateRequest = typeof DeleteTemplateRequest.Type;

export const DeleteTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DeleteTemplateResponse = typeof DeleteTemplateResponse.Type;

export const DeleteTemplateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    AliasName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_33,
    ),
  }),
);

export type DeleteTemplateAliasRequest = typeof DeleteTemplateAliasRequest.Type;

export const DeleteTemplateAliasResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      TemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      AliasName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteTemplateAliasResponse =
  typeof DeleteTemplateAliasResponse.Type;

export const DeleteThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: optionalKey(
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

export type DeleteThemeRequest = typeof DeleteThemeRequest.Type;

export const DeleteThemeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    ThemeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type DeleteThemeResponse = typeof DeleteThemeResponse.Type;

export const DeleteThemeAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    AliasName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_33,
    ),
  }),
);

export type DeleteThemeAliasRequest = typeof DeleteThemeAliasRequest.Type;

export const DeleteThemeAliasResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_33,
        ),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    ThemeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type DeleteThemeAliasResponse = typeof DeleteThemeAliasResponse.Type;

export const DeleteTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
  }),
);

export type DeleteTopicRequest = typeof DeleteTopicRequest.Type;

export const DeleteTopicResponse = CreateTopicV2Response;

export type DeleteTopicResponse = typeof DeleteTopicResponse.Type;

export const DeleteTopicRefreshScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      DatasetId: Schema_String,
    }),
  );

export type DeleteTopicRefreshScheduleRequest =
  typeof DeleteTopicRefreshScheduleRequest.Type;

export const DeleteTopicRefreshScheduleResponse =
  CreateTopicRefreshScheduleResponse;

export type DeleteTopicRefreshScheduleResponse =
  typeof DeleteTopicRefreshScheduleResponse.Type;

export const DeleteTopicV2Request = DeleteTopicRequest;

export type DeleteTopicV2Request = typeof DeleteTopicV2Request.Type;

export const DeleteTopicV2Response = CreateTopicV2Response;

export type DeleteTopicV2Response = typeof DeleteTopicV2Response.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: Schema_String.check(isMinLength(1), schemaPattern_24),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DeleteUserResponse = CreateRoleMembershipResponse;

export type DeleteUserResponse = typeof DeleteUserResponse.Type;

export const DeleteUserByPrincipalIdRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrincipalId: Schema_String,
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    }),
);

export type DeleteUserByPrincipalIdRequest =
  typeof DeleteUserByPrincipalIdRequest.Type;

export const DeleteUserByPrincipalIdResponse = CreateRoleMembershipResponse;

export type DeleteUserByPrincipalIdResponse =
  typeof DeleteUserByPrincipalIdResponse.Type;

export const DeleteUserCustomPermissionRequest = DeleteUserRequest;

export type DeleteUserCustomPermissionRequest =
  typeof DeleteUserCustomPermissionRequest.Type;

export const DeleteUserCustomPermissionResponse = CreateRoleMembershipResponse;

export type DeleteUserCustomPermissionResponse =
  typeof DeleteUserCustomPermissionResponse.Type;

export const DeleteVPCConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    VPCConnectionId: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }),
);

export type DeleteVPCConnectionRequest = typeof DeleteVPCConnectionRequest.Type;

export const DescribeAccessControlApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeAccessControlApplicationRequest =
  typeof DescribeAccessControlApplicationRequest.Type;

export const DescribeAccountCustomPermissionRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeAccountCustomPermissionRequest =
  typeof DescribeAccountCustomPermissionRequest.Type;

export const DescribeAccountCustomPermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomPermissionsName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_19,
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      Resolved: optionalKey(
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
  Struct({
    AgentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_14,
    ),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
  }),
);

export type DescribeAgentRequest = typeof DescribeAgentRequest.Type;

export const DescribeAgentPermissionsRequest = DescribeAgentRequest;

export type DescribeAgentPermissionsRequest =
  typeof DescribeAgentPermissionsRequest.Type;

export const DescribeAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AssetBundleExportJobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeAssetBundleExportJobRequest =
  typeof DescribeAssetBundleExportJobRequest.Type;

export const DescribeAssetBundleImportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AssetBundleImportJobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeAssetBundleImportJobRequest =
  typeof DescribeAssetBundleImportJobRequest.Type;

export const DescribeAutomationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AutomationGroupId: Schema_String.check(schemaPattern_39),
      AutomationId: Schema_String.check(schemaPattern_39),
      IncludeInputPayload: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeOutputPayload: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      JobId: Schema_String.check(schemaPattern_39),
    }),
);

export type DescribeAutomationJobRequest =
  typeof DescribeAutomationJobRequest.Type;

export const DescribeBrandRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    BrandId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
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
    Struct({
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      BrandArn: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DashboardId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_33,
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeDashboardPermissionsRequest =
  typeof DescribeDashboardPermissionsRequest.Type;

export const DescribeDashboardSnapshotJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      SnapshotJobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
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

export const DescribeDefaultQBusinessApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      ApplicationId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDefaultQBusinessApplicationResponse =
  typeof DescribeDefaultQBusinessApplicationResponse.Type;

export const DescribeDlpSettingRequest = DeleteDlpSettingRequest;

export type DescribeDlpSettingRequest = typeof DescribeDlpSettingRequest.Type;

export const DescribeFolderRequest = DeleteFolderRequest;

export type DescribeFolderRequest = typeof DescribeFolderRequest.Type;

export const DescribeFolderPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      FolderId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const DescribeInboundConnectorRequest = DeleteInboundConnectorRequest;

export type DescribeInboundConnectorRequest =
  typeof DescribeInboundConnectorRequest.Type;

export const DescribeIngestionRequest = CancelIngestionRequest;

export type DescribeIngestionRequest = typeof DescribeIngestionRequest.Type;

export const DescribeIpRestrictionRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeIpRestrictionRequest =
  typeof DescribeIpRestrictionRequest.Type;

export const DescribeKeyRegistrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DefaultKeyOnly: optionalKey(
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

export const DescribeKnowledgeBaseRefreshScheduleRequest =
  DeleteKnowledgeBaseRefreshScheduleRequest;

export type DescribeKnowledgeBaseRefreshScheduleRequest =
  typeof DescribeKnowledgeBaseRefreshScheduleRequest.Type;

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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DataSetId: Schema_String,
      ScheduleId: Schema_String,
    }),
);

export type DescribeRefreshScheduleRequest =
  typeof DescribeRefreshScheduleRequest.Type;

export const DescribeResourcePermissionsRequest =
  DeleteAccountCustomPermissionRequest;

export type DescribeResourcePermissionsRequest =
  typeof DescribeResourcePermissionsRequest.Type;

export const DescribeRoleCustomPermissionResponseContent =
  DescribeAccountCustomPermissionResponseContent;

export type DescribeRoleCustomPermissionResponseContent =
  typeof DescribeRoleCustomPermissionResponseContent.Type;

export const DescribeSelfUpgradeConfigurationRequest = DeleteNamespaceRequest;

export type DescribeSelfUpgradeConfigurationRequest =
  typeof DescribeSelfUpgradeConfigurationRequest.Type;

export const DescribeSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    SpaceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    MaxContributors: optionalKey(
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

export type DescribeSpaceRequest = typeof DescribeSpaceRequest.Type;

export const DescribeSpacePermissionsRequest = DeleteSpaceRequest;

export type DescribeSpacePermissionsRequest =
  typeof DescribeSpacePermissionsRequest.Type;

export const DescribeTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_33,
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      TemplateId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type DescribeTemplatePermissionsRequest =
  typeof DescribeTemplatePermissionsRequest.Type;

export const DescribeThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(schemaPattern_41),
    ThemeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_33,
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ThemeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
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

export const GenerateEmbedUrlForAnonymousUserResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmbedUrl: Schema_String.annotate({ format: "password" }),
      Status: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      RequestId: Schema_String,
      AnonymousUserArn: Schema_String,
    }),
  );

export type GenerateEmbedUrlForAnonymousUserResponse =
  typeof GenerateEmbedUrlForAnonymousUserResponse.Type;

export const SessionLifetimeInMinutesInvalidException = AccessDeniedException;

export type SessionLifetimeInMinutesInvalidException =
  typeof SessionLifetimeInMinutesInvalidException.Type;

export const UnsupportedPricingPlanException = AccessDeniedException;

export type UnsupportedPricingPlanException =
  typeof UnsupportedPricingPlanException.Type;

export const GenerateEmbedUrlForRegisteredUserResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmbedUrl: Schema_String.annotate({ format: "password" }),
      Status: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      RequestId: Schema_String,
    }),
  );

export type GenerateEmbedUrlForRegisteredUserResponse =
  typeof GenerateEmbedUrlForRegisteredUserResponse.Type;

export const QuickSightUserNotFoundException = AccessDeniedException;

export type QuickSightUserNotFoundException =
  typeof QuickSightUserNotFoundException.Type;

export const GenerateEmbedUrlForRegisteredUserWithIdentityResponse =
  GenerateEmbedUrlForRegisteredUserResponse;

export type GenerateEmbedUrlForRegisteredUserWithIdentityResponse =
  typeof GenerateEmbedUrlForRegisteredUserWithIdentityResponse.Type;

export const GetDashboardEmbedUrlResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EmbedUrl: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetDashboardEmbedUrlResponse =
  typeof GetDashboardEmbedUrlResponse.Type;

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

export const GetIdentityContextResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: Schema_Number.check(Schema_isFinite()),
    RequestId: Schema_String,
    Context: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetIdentityContextResponse = typeof GetIdentityContextResponse.Type;

export const GetPolicyAssignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      PolicyName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Revision: optionalKey(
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

export type GetPolicyAssignmentResponseContent =
  typeof GetPolicyAssignmentResponseContent.Type;

export const GetSessionEmbedUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    EntryPoint: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    SessionLifetimeInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(15).annotate({
            expected: "a value greater than or equal to 15",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    UserArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetSessionEmbedUrlRequest = typeof GetSessionEmbedUrlRequest.Type;

export const GetSessionEmbedUrlResponse = GetDashboardEmbedUrlResponse;

export type GetSessionEmbedUrlResponse = typeof GetSessionEmbedUrlResponse.Type;

export const ListAccessControlApplicationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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

export type ListAccessControlApplicationsRequest =
  typeof ListAccessControlApplicationsRequest.Type;

export const ListActionConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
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

export type ListActionConnectorsRequest =
  typeof ListActionConnectorsRequest.Type;

export const ListAgentsRequest = ListActionConnectorsRequest;

export type ListAgentsRequest = typeof ListAgentsRequest.Type;

export const ListAnalysesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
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

export type ListAnalysesRequest = typeof ListAnalysesRequest.Type;

export const ListApprovalPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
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

export type ListApprovalPoliciesRequest =
  typeof ListApprovalPoliciesRequest.Type;

export const ListAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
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

export type ListDashboardVersionsRequest =
  typeof ListDashboardVersionsRequest.Type;

export const ListDashboardsRequest = ListAnalysesRequest;

export type ListDashboardsRequest = typeof ListDashboardsRequest.Type;

export const ListDataSetsRequest = ListAnalysesRequest;

export type ListDataSetsRequest = typeof ListDataSetsRequest.Type;

export const ListDataSourcesRequest = ListAnalysesRequest;

export type ListDataSourcesRequest = typeof ListDataSourcesRequest.Type;

export const ListDlpSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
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

export type ListDlpSettingsRequest = typeof ListDlpSettingsRequest.Type;

export const ListFlowsInput = ListAnalysesRequest;

export type ListFlowsInput = typeof ListFlowsInput.Type;

export const ListFolderMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    FolderId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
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

export type ListFolderMembersRequest = typeof ListFolderMembersRequest.Type;

export const ListFoldersRequest = ListAnalysesRequest;

export type ListFoldersRequest = typeof ListFoldersRequest.Type;

export const ListFoldersForResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ResourceArn: Schema_String,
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

export type ListFoldersForResourceRequest =
  typeof ListFoldersForResourceRequest.Type;

export const ListFoldersForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Folders: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(20)),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFoldersForResourceResponse =
  typeof ListFoldersForResourceResponse.Type;

export const ListGroupMembershipsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupName: Schema_String.check(isMinLength(1), schemaPattern_24),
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
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    }),
);

export type ListGroupMembershipsRequest =
  typeof ListGroupMembershipsRequest.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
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
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
  }),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListIAMPolicyAssignmentsForUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      UserName: Schema_String.check(isMinLength(1), schemaPattern_24),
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
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    }),
  );

export type ListIAMPolicyAssignmentsForUserRequest =
  typeof ListIAMPolicyAssignmentsForUserRequest.Type;

export const ListIdentityPropagationConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIdentityPropagationConfigsRequest =
  typeof ListIdentityPropagationConfigsRequest.Type;

export const ListInboundConnectorApplicationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      InboundConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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

export type ListInboundConnectorApplicationAssociationsRequest =
  typeof ListInboundConnectorApplicationAssociationsRequest.Type;

export const ListIngestionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSetId: Schema_String,
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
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

export type ListIngestionsRequest = typeof ListIngestionsRequest.Type;

export const ListKnowledgeBaseRefreshSchedulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_3,
      ),
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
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

export type ListKnowledgeBaseRefreshSchedulesRequest =
  typeof ListKnowledgeBaseRefreshSchedulesRequest.Type;

export const ListKnowledgeBasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_3,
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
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

export const ListRoleMembershipsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MembersList: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type ListRoleMembershipsResponse =
  typeof ListRoleMembershipsResponse.Type;

export const ListSelfUpgradesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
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

export type ListSelfUpgradesRequest = typeof ListSelfUpgradesRequest.Type;

export const ListSpaceResourcesRequest = DeleteSpaceRequest;

export type ListSpaceResourcesRequest = typeof ListSpaceResourcesRequest.Type;

export const ListSpacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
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
  }),
);

export type ListSpacesRequest = typeof ListSpacesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTemplateAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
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

export type ListTemplateAliasesRequest = typeof ListTemplateAliasesRequest.Type;

export const ListTemplateVersionsRequest = ListTemplateAliasesRequest;

export type ListTemplateVersionsRequest =
  typeof ListTemplateVersionsRequest.Type;

export const ListTemplatesRequest = ListAnalysesRequest;

export type ListTemplatesRequest = typeof ListTemplatesRequest.Type;

export const ListThemeAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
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
  Struct({
    UserName: Schema_String.check(isMinLength(1), schemaPattern_24),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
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

export type ListUserGroupsRequest = typeof ListUserGroupsRequest.Type;

export const ListUsersRequest = ListGroupsRequest;

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const ListVPCConnectionsRequest = ListAnalysesRequest;

export type ListVPCConnectionsRequest = typeof ListVPCConnectionsRequest.Type;

export const PutDataSetRefreshPropertiesResponse = CreateRoleMembershipResponse;

export type PutDataSetRefreshPropertiesResponse =
  typeof PutDataSetRefreshPropertiesResponse.Type;

export const PutPolicyAssignmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    PolicyArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    PrincipalArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    ExistingPolicyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Revision: optionalKey(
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

export type PutPolicyAssignmentRequest = typeof PutPolicyAssignmentRequest.Type;

export const PutPolicyAssignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      ReplacedPolicyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Revision: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type PutPolicyAssignmentResponseContent =
  typeof PutPolicyAssignmentResponseContent.Type;

export const RestoreAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    RestoreToFolders: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type RestoreAnalysisRequest = typeof RestoreAnalysisRequest.Type;

export const RestoreAnalysisResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    AnalysisId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    RestorationFailedFolderArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
  }),
);

export type RestoreAnalysisResponse = typeof RestoreAnalysisResponse.Type;

export const StartAssetBundleExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      AssetBundleExportJobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartAssetBundleExportJobResponse =
  typeof StartAssetBundleExportJobResponse.Type;

export const StartAssetBundleImportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      AssetBundleImportJobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartAssetBundleImportJobResponse =
  typeof StartAssetBundleImportJobResponse.Type;

export const StartAutomationJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    AutomationGroupId: Schema_String.check(schemaPattern_39),
    AutomationId: Schema_String.check(schemaPattern_39),
    InputPayload: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(7000000),
          schemaPattern_40,
        ),
      ),
    ),
  }),
);

export type StartAutomationJobRequest = typeof StartAutomationJobRequest.Type;

export const StartAutomationJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    JobId: Schema_String.check(schemaPattern_39),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type StartAutomationJobResponse = typeof StartAutomationJobResponse.Type;

export const StartDashboardSnapshotJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      SnapshotJobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartDashboardSnapshotJobResponse =
  typeof StartDashboardSnapshotJobResponse.Type;

export const StartDashboardSnapshotJobScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      ScheduleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type StartDashboardSnapshotJobScheduleRequest =
  typeof StartDashboardSnapshotJobScheduleRequest.Type;

export const StartDashboardSnapshotJobScheduleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartDashboardSnapshotJobScheduleResponse =
  typeof StartDashboardSnapshotJobScheduleResponse.Type;

export const TagResourceResponse = CreateRoleMembershipResponse;

export type TagResourceResponse = typeof TagResourceResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UntagResourceResponse = CreateRoleMembershipResponse;

export type UntagResourceResponse = typeof UntagResourceResponse.Type;

export const UpdateAccountCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomPermissionsName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
    }),
  );

export type UpdateAccountCustomPermissionRequest =
  typeof UpdateAccountCustomPermissionRequest.Type;

export const UpdateAccountCustomPermissionResponseContent =
  CreateRoleMembershipResponse;

export type UpdateAccountCustomPermissionResponseContent =
  typeof UpdateAccountCustomPermissionResponseContent.Type;

export const UpdateAccountSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DefaultNamespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
      NotificationEmail: optionalKey(optionalRestJsonMember(Schema_String)),
      TerminationProtectionEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type UpdateAccountSettingsRequest =
  typeof UpdateAccountSettingsRequest.Type;

export const UpdateAccountSettingsResponse = CreateRoleMembershipResponse;

export type UpdateAccountSettingsResponse =
  typeof UpdateAccountSettingsResponse.Type;

export const UpdateApplicationWithTokenExchangeGrantRequest =
  DeleteNamespaceRequest;

export type UpdateApplicationWithTokenExchangeGrantRequest =
  typeof UpdateApplicationWithTokenExchangeGrantRequest.Type;

export const UpdateApplicationWithTokenExchangeGrantResponse =
  DeleteFolderMembershipResponseContent;

export type UpdateApplicationWithTokenExchangeGrantResponse =
  typeof UpdateApplicationWithTokenExchangeGrantResponse.Type;

export const UpdateBrandAssignmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      BrandId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      VersionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }),
  );

export type UpdateBrandPublishedVersionRequest =
  typeof UpdateBrandPublishedVersionRequest.Type;

export const UpdateBrandPublishedVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      VersionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      LinkEntities: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ).check(isMinLength(0), isMaxLength(5)),
    }),
);

export type UpdateDashboardLinksRequest =
  typeof UpdateDashboardLinksRequest.Type;

export const UpdateDashboardLinksResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      DashboardArn: optionalKey(optionalRestJsonMember(Schema_String)),
      LinkEntities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(1024),
              schemaPattern_20,
            ),
          ).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
    }),
);

export type UpdateDashboardLinksResponse =
  typeof UpdateDashboardLinksResponse.Type;

export const UpdateDashboardPublishedVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      VersionNumber: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type UpdateDashboardPublishedVersionRequest =
  typeof UpdateDashboardPublishedVersionRequest.Type;

export const UpdateDashboardPublishedVersionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DashboardId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      DashboardArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateDashboardPublishedVersionResponse =
  typeof UpdateDashboardPublishedVersionResponse.Type;

export const UpdateDataSetResponse = CreateDataSetResponse;

export type UpdateDataSetResponse = typeof UpdateDataSetResponse.Type;

export const UpdateDataSetPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSetArn: optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetId: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateDataSetPermissionsResponse =
  typeof UpdateDataSetPermissionsResponse.Type;

export const UpdateDataSourcePermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      DataSourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateDataSourcePermissionsResponse =
  typeof UpdateDataSourcePermissionsResponse.Type;

export const UpdateDefaultQBusinessApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      ApplicationId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
      ),
    }),
  );

export type UpdateDefaultQBusinessApplicationRequest =
  typeof UpdateDefaultQBusinessApplicationRequest.Type;

export const UpdateDefaultQBusinessApplicationResponse =
  CreateRoleMembershipResponse;

export type UpdateDefaultQBusinessApplicationResponse =
  typeof UpdateDefaultQBusinessApplicationResponse.Type;

export const UpdateDlpSettingResponseContent = CreateDlpSettingResponseContent;

export type UpdateDlpSettingResponseContent =
  typeof UpdateDlpSettingResponseContent.Type;

export const UpdateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    FlowId: Schema_String.check(schemaPattern_23),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_22,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_22,
        ),
      ),
    ),
    FlowDefinition: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type UpdateFlowRequest = typeof UpdateFlowRequest.Type;

export const UpdateFlowResponse = CreateFlowResponse;

export type UpdateFlowResponse = typeof UpdateFlowResponse.Type;

export const UpdateFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    FolderId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
  }),
);

export type UpdateFolderRequest = typeof UpdateFolderRequest.Type;

export const UpdateFolderResponse = CreateFolderResponse;

export type UpdateFolderResponse = typeof UpdateFolderResponse.Type;

export const UpdateGroupRequest = CreateGroupRequest;

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateIdentityPropagationConfigResponse =
  CreateRoleMembershipResponse;

export type UpdateIdentityPropagationConfigResponse =
  typeof UpdateIdentityPropagationConfigResponse.Type;

export const UpdateInboundConnectorApplicationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      InboundConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      AssociateAccessControlApplications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(20)),
        ),
      ),
      DisassociateAccessControlApplications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(20)),
        ),
      ),
    }),
  );

export type UpdateInboundConnectorApplicationAssociationsRequest =
  typeof UpdateInboundConnectorApplicationAssociationsRequest.Type;

export const UpdateInboundConnectorApplicationAssociationsResponse =
  DeleteAccessControlApplicationSecretResponse;

export type UpdateInboundConnectorApplicationAssociationsResponse =
  typeof UpdateInboundConnectorApplicationAssociationsResponse.Type;

export const UpdateIpRestrictionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type UpdateIpRestrictionResponse =
  typeof UpdateIpRestrictionResponse.Type;

export const UpdateKnowledgeBaseResponse = DeleteKnowledgeBaseResponse;

export type UpdateKnowledgeBaseResponse =
  typeof UpdateKnowledgeBaseResponse.Type;

export const UpdateKnowledgeBaseRefreshScheduleResponse =
  CreateKnowledgeBaseRefreshScheduleResponse;

export type UpdateKnowledgeBaseRefreshScheduleResponse =
  typeof UpdateKnowledgeBaseRefreshScheduleResponse.Type;

export const UpdateLimitsProfileResponseContent =
  DeleteLimitsProfileResponseContent;

export type UpdateLimitsProfileResponseContent =
  typeof UpdateLimitsProfileResponseContent.Type;

export const UpdatePublicSharingSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      PublicSharingEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type UpdatePublicSharingSettingsRequest =
  typeof UpdatePublicSharingSettingsRequest.Type;

export const UpdatePublicSharingSettingsResponse = CreateRoleMembershipResponse;

export type UpdatePublicSharingSettingsResponse =
  typeof UpdatePublicSharingSettingsResponse.Type;

export const UpdateRefreshScheduleResponse = CreateRefreshScheduleResponse;

export type UpdateRefreshScheduleResponse =
  typeof UpdateRefreshScheduleResponse.Type;

export const UpdateRoleCustomPermissionResponseContent =
  CreateRoleMembershipResponse;

export type UpdateRoleCustomPermissionResponseContent =
  typeof UpdateRoleCustomPermissionResponseContent.Type;

export const UpdateSPICECapacityConfigurationResponse =
  CreateRoleMembershipResponse;

export type UpdateSPICECapacityConfigurationResponse =
  typeof UpdateSPICECapacityConfigurationResponse.Type;

export const UpdateSelfUpgradeConfigurationResponse =
  CreateRoleMembershipResponse;

export type UpdateSelfUpgradeConfigurationResponse =
  typeof UpdateSelfUpgradeConfigurationResponse.Type;

export const UpdateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    SpaceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_32,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_32,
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

export const UpdateTopicResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    RefreshArn: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type UpdateTopicResponse = typeof UpdateTopicResponse.Type;

export const UpdateTopicRefreshScheduleResponse =
  CreateTopicRefreshScheduleResponse;

export type UpdateTopicRefreshScheduleResponse =
  typeof UpdateTopicRefreshScheduleResponse.Type;

export const UpdateTopicV2Response = CreateTopicV2Response;

export type UpdateTopicV2Response = typeof UpdateTopicV2Response.Type;

export const UpdateUserCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserName: Schema_String.check(isMinLength(1), schemaPattern_24),
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
      CustomPermissionsName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
    }),
  );

export type UpdateUserCustomPermissionRequest =
  typeof UpdateUserCustomPermissionRequest.Type;

export const UpdateUserCustomPermissionResponse = CreateRoleMembershipResponse;

export type UpdateUserCustomPermissionResponse =
  typeof UpdateUserCustomPermissionResponse.Type;

export const UpdateVPCConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    VPCConnectionId: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    SubnetIds: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_34,
      ),
    ).check(isMinLength(2), isMaxLength(15)),
    SecurityGroupIds: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_35,
      ),
    ).check(isMinLength(1), isMaxLength(16)),
    DnsResolvers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(7), isMaxCodePoints(15)),
        ).check(isMinLength(0), isMaxLength(15)),
      ),
    ),
    RoleArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
  }),
);

export type UpdateVPCConnectionRequest = typeof UpdateVPCConnectionRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(optionalRestJsonMember(ExceptionResourceType)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const BatchDeleteKnowledgeBaseResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Deleted: Schema_Array(BatchDeleteKnowledgeBaseSuccess),
      Errors: Schema_Array(BatchDeleteKnowledgeBaseFailure),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type BatchDeleteKnowledgeBaseResponse =
  typeof BatchDeleteKnowledgeBaseResponse.Type;

export const BatchDeletePolicyAssignmentByPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      Success: Schema_Array(BatchDeletePolicyAssignmentSuccess),
      Errors: Schema_Array(BatchDeletePolicyAssignmentError),
    }),
  );

export type BatchDeletePolicyAssignmentByPolicyResponseContent =
  typeof BatchDeletePolicyAssignmentByPolicyResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    FieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const BatchDescribeUserLimitsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      users: optionalKey(
        optionalRestJsonMember(
          Schema_Array(UserLimitsEntry).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      resourceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceType)),
      ),
    }),
);

export type BatchDescribeUserLimitsRequest =
  typeof BatchDescribeUserLimitsRequest.Type;

export const ListLimitsProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    resourceType: optionalKey(optionalRestJsonMember(ResourceType)),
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLimitsProfilesRequest = typeof ListLimitsProfilesRequest.Type;

export const BatchPutPolicyAssignmentByPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      PolicyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      Assignments: Schema_Array(PutAssignmentEntry).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    }),
  );

export type BatchPutPolicyAssignmentByPolicyRequest =
  typeof BatchPutPolicyAssignmentByPolicyRequest.Type;

export const BatchPutPolicyAssignmentByPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      Success: Schema_Array(BatchPutPolicyAssignmentSuccess),
      Errors: Schema_Array(BatchPutPolicyAssignmentError),
    }),
  );

export type BatchPutPolicyAssignmentByPolicyResponseContent =
  typeof BatchPutPolicyAssignmentByPolicyResponseContent.Type;

export const CreateVPCConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    VPCConnectionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_8,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    SubnetIds: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_34,
      ),
    ).check(isMinLength(2), isMaxLength(15)),
    SecurityGroupIds: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_35,
      ),
    ).check(isMinLength(1), isMaxLength(16)),
    DnsResolvers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(7), isMaxCodePoints(15)),
        ).check(isMinLength(0), isMaxLength(15)),
      ),
    ),
    RoleArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateVPCConnectionRequest = typeof CreateVPCConnectionRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateAccessControlApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      ApplicationId: Schema_String,
      Arn: Schema_String,
      AccessControlApplicationStatus: AccessControlApplicationStatus,
      LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateAccessControlApplicationResponse =
  typeof UpdateAccessControlApplicationResponse.Type;

export const CreateAccountCustomizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      AccountCustomization: AccountCustomization,
      Tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
    }),
  );

export type CreateAccountCustomizationRequest =
  typeof CreateAccountCustomizationRequest.Type;

export const CreateAccountCustomizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      AwsAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      AccountCustomization: optionalKey(
        optionalRestJsonMember(AccountCustomization),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateAccountCustomizationResponse =
  typeof CreateAccountCustomizationResponse.Type;

export const DescribeAccountCustomizationResponse =
  CreateAccountCustomizationResponse;

export type DescribeAccountCustomizationResponse =
  typeof DescribeAccountCustomizationResponse.Type;

export const UpdateAccountCustomizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      AccountCustomization: AccountCustomization,
    }),
  );

export type UpdateAccountCustomizationRequest =
  typeof UpdateAccountCustomizationRequest.Type;

export const UpdateAccountCustomizationResponse =
  CreateAccountCustomizationResponse;

export type UpdateAccountCustomizationResponse =
  typeof UpdateAccountCustomizationResponse.Type;

export const CreateAccountSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Edition: optionalKey(optionalRestJsonMember(Edition)),
      AuthenticationMethod: AuthenticationMethodOption,
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AccountName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(62),
        schemaPattern_11,
      ),
      NotificationEmail: Schema_String,
      ActiveDirectoryName: optionalKey(optionalRestJsonMember(Schema_String)),
      Realm: optionalKey(optionalRestJsonMember(Schema_String)),
      DirectoryId: optionalKey(optionalRestJsonMember(Schema_String)),
      AdminGroup: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      AuthorGroup: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      ReaderGroup: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      AdminProGroup: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      AuthorProGroup: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      ReaderProGroup: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      FirstName: optionalKey(optionalRestJsonMember(Schema_String)),
      LastName: optionalKey(optionalRestJsonMember(Schema_String)),
      EmailAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      ContactNumber: optionalKey(optionalRestJsonMember(Schema_String)),
      IAMIdentityCenterInstanceArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateAccountSubscriptionRequest =
  typeof CreateAccountSubscriptionRequest.Type;

export const CreateAccountSubscriptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SignupResponse: optionalKey(optionalRestJsonMember(SignupResponse)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateAccountSubscriptionResponse =
  typeof CreateAccountSubscriptionResponse.Type;

export const DescribeActionConnectorPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      ActionConnectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeActionConnectorPermissionsResponse =
  typeof DescribeActionConnectorPermissionsResponse.Type;

export const DescribeAgentPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      AgentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_14,
      ),
      Permissions: Schema_Array(ResourcePermission).check(
        isMinLength(1),
        isMaxLength(64),
      ),
      RequestId: Schema_String,
    }),
  );

export type DescribeAgentPermissionsResponseContent =
  typeof DescribeAgentPermissionsResponseContent.Type;

export const DescribeAnalysisPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AnalysisId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      AnalysisArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAnalysisPermissionsResponse =
  typeof DescribeAnalysisPermissionsResponse.Type;

export const DescribeAppPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_36)),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAppPermissionsResponseContent =
  typeof DescribeAppPermissionsResponseContent.Type;

export const DescribeDataSetPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSetArn: optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetId: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeDataSetPermissionsResponse =
  typeof DescribeDataSetPermissionsResponse.Type;

export const DescribeDataSourcePermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      DataSourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeDataSourcePermissionsResponse =
  typeof DescribeDataSourcePermissionsResponse.Type;

export const DescribeFolderPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      FolderId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeFolderPermissionsResponse =
  typeof DescribeFolderPermissionsResponse.Type;

export const DescribeFolderResolvedPermissionsResponse =
  DescribeFolderPermissionsResponse;

export type DescribeFolderResolvedPermissionsResponse =
  typeof DescribeFolderResolvedPermissionsResponse.Type;

export const DescribeKnowledgeBasePermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KnowledgeBaseArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type DescribeKnowledgeBasePermissionsResponse =
  typeof DescribeKnowledgeBasePermissionsResponse.Type;

export const DescribeSpacePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      spaceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_17,
          ),
        ),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeSpacePermissionsResponseContent =
  typeof DescribeSpacePermissionsResponseContent.Type;

export const DescribeTemplatePermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      TemplateArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeTemplatePermissionsResponse =
  typeof DescribeTemplatePermissionsResponse.Type;

export const DescribeThemePermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ThemeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeThemePermissionsResponse =
  typeof DescribeThemePermissionsResponse.Type;

export const DescribeTopicPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTopicPermissionsResponse =
  typeof DescribeTopicPermissionsResponse.Type;

export const DescribeTopicPermissionsV2Response =
  DescribeTopicPermissionsResponse;

export type DescribeTopicPermissionsV2Response =
  typeof DescribeTopicPermissionsV2Response.Type;

export const UpdateActionConnectorPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ActionConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateActionConnectorPermissionsRequest =
  typeof UpdateActionConnectorPermissionsRequest.Type;

export const UpdateActionConnectorPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      ActionConnectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateActionConnectorPermissionsResponse =
  typeof UpdateActionConnectorPermissionsResponse.Type;

export const UpdateAgentPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AgentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_14,
      ),
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type UpdateAgentPermissionsRequest =
  typeof UpdateAgentPermissionsRequest.Type;

export const UpdateAgentPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      AgentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_14,
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateAgentPermissionsResponseContent =
  typeof UpdateAgentPermissionsResponseContent.Type;

export const UpdateAnalysisPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AnalysisId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type UpdateAnalysisPermissionsRequest =
  typeof UpdateAnalysisPermissionsRequest.Type;

export const UpdateAnalysisPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AnalysisArn: optionalKey(optionalRestJsonMember(Schema_String)),
      AnalysisId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateAnalysisPermissionsResponse =
  typeof UpdateAnalysisPermissionsResponse.Type;

export const UpdateDashboardPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      GrantLinkPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RevokeLinkPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type UpdateDashboardPermissionsRequest =
  typeof UpdateDashboardPermissionsRequest.Type;

export const UpdateDataSetPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DataSetId: Schema_String,
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
    }),
);

export type UpdateDataSetPermissionsRequest =
  typeof UpdateDataSetPermissionsRequest.Type;

export const UpdateDataSourcePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DataSourceId: Schema_String,
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateDataSourcePermissionsRequest =
  typeof UpdateDataSourcePermissionsRequest.Type;

export const UpdateFolderPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      FolderId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
    }),
);

export type UpdateFolderPermissionsRequest =
  typeof UpdateFolderPermissionsRequest.Type;

export const UpdateFolderPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      FolderId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateFolderPermissionsResponseContent =
  typeof UpdateFolderPermissionsResponseContent.Type;

export const UpdateKnowledgeBasePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_3,
      ),
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
    }),
  );

export type UpdateKnowledgeBasePermissionsRequest =
  typeof UpdateKnowledgeBasePermissionsRequest.Type;

export const UpdateKnowledgeBasePermissionsResponse =
  DescribeKnowledgeBasePermissionsResponse;

export type UpdateKnowledgeBasePermissionsResponse =
  typeof UpdateKnowledgeBasePermissionsResponse.Type;

export const UpdateSpacePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      SpaceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
    }),
);

export type UpdateSpacePermissionsRequest =
  typeof UpdateSpacePermissionsRequest.Type;

export const UpdateSpacePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      spaceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_17,
          ),
        ),
      ),
      permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateSpacePermissionsResponseContent =
  typeof UpdateSpacePermissionsResponseContent.Type;

export const UpdateTemplatePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      TemplateId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type UpdateTemplatePermissionsRequest =
  typeof UpdateTemplatePermissionsRequest.Type;

export const UpdateTemplatePermissionsResponse =
  DescribeTemplatePermissionsResponse;

export type UpdateTemplatePermissionsResponse =
  typeof UpdateTemplatePermissionsResponse.Type;

export const UpdateThemePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ThemeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type UpdateThemePermissionsRequest =
  typeof UpdateThemePermissionsRequest.Type;

export const UpdateThemePermissionsResponse = DescribeThemePermissionsResponse;

export type UpdateThemePermissionsResponse =
  typeof UpdateThemePermissionsResponse.Type;

export const UpdateTopicPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type UpdateTopicPermissionsRequest =
  typeof UpdateTopicPermissionsRequest.Type;

export const UpdateTopicPermissionsResponse = DescribeTopicPermissionsResponse;

export type UpdateTopicPermissionsResponse =
  typeof UpdateTopicPermissionsResponse.Type;

export const UpdateTopicPermissionsV2Request = UpdateTopicPermissionsRequest;

export type UpdateTopicPermissionsV2Request =
  typeof UpdateTopicPermissionsV2Request.Type;

export const UpdateTopicPermissionsV2Response =
  DescribeTopicPermissionsResponse;

export type UpdateTopicPermissionsV2Response =
  typeof UpdateTopicPermissionsV2Response.Type;

export const CreateActionConnectorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
      ActionConnectorId: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateActionConnectorResponse =
  typeof CreateActionConnectorResponse.Type;

export const CreateAnalysisResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    AnalysisId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    CreationStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateAnalysisResponse = typeof CreateAnalysisResponse.Type;

export const CreateDashboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    VersionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    DashboardId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    CreationStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateDashboardResponse = typeof CreateDashboardResponse.Type;

export const CreateDataSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    DataSourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateDataSourceResponse = typeof CreateDataSourceResponse.Type;

export const CreateOAuthClientApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      OAuthClientApplicationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_29,
          ),
        ),
      ),
      CreationStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateOAuthClientApplicationResponse =
  typeof CreateOAuthClientApplicationResponse.Type;

export const CreateTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    VersionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    CreationStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateTemplateResponse = typeof CreateTemplateResponse.Type;

export const CreateThemeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    VersionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ThemeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    CreationStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateThemeResponse = typeof CreateThemeResponse.Type;

export const UpdateActionConnectorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      ActionConnectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      UpdateStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type UpdateActionConnectorResponse =
  typeof UpdateActionConnectorResponse.Type;

export const UpdateAnalysisResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    AnalysisId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    UpdateStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateAnalysisResponse = typeof UpdateAnalysisResponse.Type;

export const UpdateDashboardResponseContent = CreateDashboardResponse;

export type UpdateDashboardResponseContent =
  typeof UpdateDashboardResponseContent.Type;

export const UpdateDataSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    DataSourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    UpdateStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type UpdateDataSourceResponse = typeof UpdateDataSourceResponse.Type;

export const UpdateOAuthClientApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      OAuthClientApplicationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_29,
          ),
        ),
      ),
      UpdateStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateOAuthClientApplicationResponse =
  typeof UpdateOAuthClientApplicationResponse.Type;

export const UpdateTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    VersionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateTemplateResponse = typeof UpdateTemplateResponse.Type;

export const UpdateThemeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ThemeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    VersionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateThemeResponse = typeof UpdateThemeResponse.Type;

export const CreateAgentResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1284),
      schemaPattern_17,
    ),
    AgentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_14,
    ),
    AgentStatus: AgentStatus,
    AgentName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_15,
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateAgentResponseContent = typeof CreateAgentResponseContent.Type;

export const UpdateOAuthClientApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      OAuthClientApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_29,
      ),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ClientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_30,
          ),
        ),
      ),
      ClientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_30,
          ),
        ),
      ),
      OAuthTokenEndpointUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_31,
          ),
        ),
      ),
      OAuthAuthorizationEndpointUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_31,
          ),
        ),
      ),
      OAuthScopes: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_30,
          ),
        ),
      ),
      DataSourceType: optionalKey(optionalRestJsonMember(DataSourceType)),
      IdentityProviderVpcConnectionProperties: optionalKey(
        optionalRestJsonMember(VpcConnectionProperties),
      ),
    }),
  );

export type UpdateOAuthClientApplicationRequest =
  typeof UpdateOAuthClientApplicationRequest.Type;

export const CreateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_22,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_22,
        ),
      ),
    ),
    FlowDefinition: Json.annotate({
      expected: "JSON value",
      format: "password",
    }),
    Permissions: optionalKey(optionalRestJsonMember(Schema_Array(Permission))),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type CreateFlowRequest = typeof CreateFlowRequest.Type;

export const GetFlowPermissionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    FlowId: Schema_String.check(schemaPattern_23),
    Permissions: Schema_Array(Permission),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetFlowPermissionsOutput = typeof GetFlowPermissionsOutput.Type;

export const UpdateFlowPermissionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    FlowId: Schema_String.check(schemaPattern_23),
    GrantPermissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Permission).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    RevokePermissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Permission).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
  }),
);

export type UpdateFlowPermissionsInput = typeof UpdateFlowPermissionsInput.Type;

export const UpdateFlowPermissionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Arn: Schema_String,
      Permissions: Schema_Array(Permission),
      RequestId: Schema_String,
      FlowId: Schema_String.check(schemaPattern_23),
    }),
);

export type UpdateFlowPermissionsOutput =
  typeof UpdateFlowPermissionsOutput.Type;

export const CreateFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    FolderId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    FolderType: optionalKey(optionalRestJsonMember(FolderType)),
    ParentFolderArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(isMinLength(1), isMaxLength(64)),
      ),
    ),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    SharingModel: optionalKey(optionalRestJsonMember(SharingModel)),
  }),
);

export type CreateFolderRequest = typeof CreateFolderRequest.Type;

export const CreateFolderMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      FolderId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      MemberId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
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

export const CreateGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Group: optionalKey(optionalRestJsonMember(Group)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateGroupResponse = typeof CreateGroupResponse.Type;

export const DescribeGroupResponse = CreateGroupResponse;

export type DescribeGroupResponse = typeof DescribeGroupResponse.Type;

export const ListGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupList: optionalKey(optionalRestJsonMember(Schema_Array(Group))),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListGroupsResponse = typeof ListGroupsResponse.Type;

export const ListUserGroupsResponse = ListGroupsResponse;

export type ListUserGroupsResponse = typeof ListUserGroupsResponse.Type;

export const SearchGroupsResponse = ListGroupsResponse;

export type SearchGroupsResponse = typeof SearchGroupsResponse.Type;

export const UpdateGroupResponse = CreateGroupResponse;

export type UpdateGroupResponse = typeof UpdateGroupResponse.Type;

export const CreateGroupMembershipResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupMember: optionalKey(optionalRestJsonMember(GroupMember)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateGroupMembershipResponse =
  typeof CreateGroupMembershipResponse.Type;

export const DescribeGroupMembershipResponse = CreateGroupMembershipResponse;

export type DescribeGroupMembershipResponse =
  typeof DescribeGroupMembershipResponse.Type;

export const ListGroupMembershipsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupMemberList: optionalKey(
        optionalRestJsonMember(Schema_Array(GroupMember)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type ListGroupMembershipsResponse =
  typeof ListGroupMembershipsResponse.Type;

export const ListIAMPolicyAssignmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AssignmentStatus: optionalKey(optionalRestJsonMember(AssignmentStatus)),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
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

export type ListIAMPolicyAssignmentsRequest =
  typeof ListIAMPolicyAssignmentsRequest.Type;

export const CreateIAMPolicyAssignmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AssignmentName: Schema_String.check(isMinLength(1), schemaPattern_25),
      AssignmentStatus: AssignmentStatus,
      PolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Identities: optionalKey(optionalRestJsonMember(IdentityMap)),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    }),
  );

export type CreateIAMPolicyAssignmentRequest =
  typeof CreateIAMPolicyAssignmentRequest.Type;

export const CreateIAMPolicyAssignmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssignmentName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_25),
        ),
      ),
      AssignmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      AssignmentStatus: optionalKey(optionalRestJsonMember(AssignmentStatus)),
      PolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Identities: optionalKey(optionalRestJsonMember(IdentityMap)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateIAMPolicyAssignmentResponse =
  typeof CreateIAMPolicyAssignmentResponse.Type;

export const UpdateIAMPolicyAssignmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AssignmentName: Schema_String.check(isMinLength(1), schemaPattern_25),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
      AssignmentStatus: optionalKey(optionalRestJsonMember(AssignmentStatus)),
      PolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Identities: optionalKey(optionalRestJsonMember(IdentityMap)),
    }),
  );

export type UpdateIAMPolicyAssignmentRequest =
  typeof UpdateIAMPolicyAssignmentRequest.Type;

export const UpdateIAMPolicyAssignmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssignmentName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_25),
        ),
      ),
      AssignmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      PolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Identities: optionalKey(optionalRestJsonMember(IdentityMap)),
      AssignmentStatus: optionalKey(optionalRestJsonMember(AssignmentStatus)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateIAMPolicyAssignmentResponse =
  typeof UpdateIAMPolicyAssignmentResponse.Type;

export const CreateInboundConnectorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      InboundConnectorId: Schema_String,
      Arn: Schema_String,
      TenantUrl: Schema_String,
      InboundConnectorStatus: InboundConnectorStatus,
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type CreateInboundConnectorResponse =
  typeof CreateInboundConnectorResponse.Type;

export const UpdateInboundConnectorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      InboundConnectorId: Schema_String,
      Arn: Schema_String,
      InboundConnectorStatus: InboundConnectorStatus,
      LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type UpdateInboundConnectorResponse =
  typeof UpdateInboundConnectorResponse.Type;

export const CreateIngestionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSetId: Schema_String,
    IngestionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    IngestionType: optionalKey(optionalRestJsonMember(IngestionType)),
  }),
);

export type CreateIngestionRequest = typeof CreateIngestionRequest.Type;

export const CreateIngestionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    IngestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    IngestionStatus: optionalKey(optionalRestJsonMember(IngestionStatus)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateIngestionResponse = typeof CreateIngestionResponse.Type;

export const CreateKnowledgeBaseResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KnowledgeBaseArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      CreationStatus: DataSetStatus,
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type CreateKnowledgeBaseResponse =
  typeof CreateKnowledgeBaseResponse.Type;

export const CreateNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    IdentityStore: IdentityStore,
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateNamespaceRequest = typeof CreateNamespaceRequest.Type;

export const CreateNamespaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
    CapacityRegion: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationStatus: optionalKey(optionalRestJsonMember(NamespaceStatus)),
    IdentityStore: optionalKey(optionalRestJsonMember(IdentityStore)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateNamespaceResponse = typeof CreateNamespaceResponse.Type;

export const CreateOAuthClientApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      OAuthClientApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_29,
      ),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      OAuthClientAuthenticationType: OAuthClientAuthenticationType,
      ClientId: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_30,
      ),
      ClientSecret: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_30,
      ),
      OAuthTokenEndpointUrl: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(2048), schemaPattern_31),
      OAuthAuthorizationEndpointUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_31,
          ),
        ),
      ),
      OAuthScopes: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_30,
          ),
        ),
      ),
      DataSourceType: optionalKey(optionalRestJsonMember(DataSourceType)),
      IdentityProviderVpcConnectionProperties: optionalKey(
        optionalRestJsonMember(VpcConnectionProperties),
      ),
      Tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
    }),
  );

export type CreateOAuthClientApplicationRequest =
  typeof CreateOAuthClientApplicationRequest.Type;

export const CreateRoleMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MemberName: Schema_String.check(isMinLength(1), schemaPattern_24),
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
      Role: Role,
    }),
);

export type CreateRoleMembershipRequest =
  typeof CreateRoleMembershipRequest.Type;

export const DeleteRoleCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Role: Role,
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    }),
  );

export type DeleteRoleCustomPermissionRequest =
  typeof DeleteRoleCustomPermissionRequest.Type;

export const DeleteRoleMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MemberName: Schema_String.check(isMinLength(1), schemaPattern_24),
      Role: Role,
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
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
  Struct({
    Role: Role,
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
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
  }),
);

export type ListRoleMembershipsRequest = typeof ListRoleMembershipsRequest.Type;

export const UpdateRoleCustomPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomPermissionsName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
      Role: Role,
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    }),
  );

export type UpdateRoleCustomPermissionRequest =
  typeof UpdateRoleCustomPermissionRequest.Type;

export const CreateTemplateAliasResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateAlias: optionalKey(optionalRestJsonMember(TemplateAlias)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateTemplateAliasResponse =
  typeof CreateTemplateAliasResponse.Type;

export const DescribeTemplateAliasResponse = CreateTemplateAliasResponse;

export type DescribeTemplateAliasResponse =
  typeof DescribeTemplateAliasResponse.Type;

export const ListTemplateAliasesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateAliasList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateAlias).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListTemplateAliasesResponse =
  typeof ListTemplateAliasesResponse.Type;

export const UpdateTemplateAliasResponse = CreateTemplateAliasResponse;

export type UpdateTemplateAliasResponse =
  typeof UpdateTemplateAliasResponse.Type;

export const CreateThemeAliasResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ThemeAlias: optionalKey(optionalRestJsonMember(ThemeAlias)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateThemeAliasResponse = typeof CreateThemeAliasResponse.Type;

export const DescribeThemeAliasResponse = CreateThemeAliasResponse;

export type DescribeThemeAliasResponse = typeof DescribeThemeAliasResponse.Type;

export const ListThemeAliasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ThemeAliasList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThemeAlias).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListThemeAliasesResponse = typeof ListThemeAliasesResponse.Type;

export const UpdateThemeAliasResponse = CreateThemeAliasResponse;

export type UpdateThemeAliasResponse = typeof UpdateThemeAliasResponse.Type;

export const CreateVPCConnectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      VPCConnectionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      CreationStatus: optionalKey(
        optionalRestJsonMember(VPCConnectionResourceStatus),
      ),
      AvailabilityStatus: optionalKey(
        optionalRestJsonMember(VPCConnectionAvailabilityStatus),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateVPCConnectionResponse =
  typeof CreateVPCConnectionResponse.Type;

export const DeleteVPCConnectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      VPCConnectionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      DeletionStatus: optionalKey(
        optionalRestJsonMember(VPCConnectionResourceStatus),
      ),
      AvailabilityStatus: optionalKey(
        optionalRestJsonMember(VPCConnectionAvailabilityStatus),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DeleteVPCConnectionResponse =
  typeof DeleteVPCConnectionResponse.Type;

export const UpdateVPCConnectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      VPCConnectionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      UpdateStatus: optionalKey(
        optionalRestJsonMember(VPCConnectionResourceStatus),
      ),
      AvailabilityStatus: optionalKey(
        optionalRestJsonMember(VPCConnectionAvailabilityStatus),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type UpdateVPCConnectionResponse =
  typeof UpdateVPCConnectionResponse.Type;

export const DeleteIdentityPropagationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Service: ServiceType,
    }),
  );

export type DeleteIdentityPropagationConfigRequest =
  typeof DeleteIdentityPropagationConfigRequest.Type;

export const UpdateIdentityPropagationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Service: ServiceType,
      AuthorizedTargets: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type UpdateIdentityPropagationConfigRequest =
  typeof UpdateIdentityPropagationConfigRequest.Type;

export const DescribeAutomationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String,
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      JobStatus: AutomationJobStatus,
      InputPayload: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(7000000),
            schemaPattern_40,
          ),
        ),
      ),
      OutputPayload: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(7000000),
            schemaPattern_40,
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAutomationJobResponseContent =
  typeof DescribeAutomationJobResponseContent.Type;

export const DescribeDashboardsQAConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DashboardsQAStatus: optionalKey(
        optionalRestJsonMember(DashboardsQAStatus),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeDashboardsQAConfigurationResponse =
  typeof DescribeDashboardsQAConfigurationResponse.Type;

export const UpdateDashboardsQAConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardsQAStatus: DashboardsQAStatus,
    }),
  );

export type UpdateDashboardsQAConfigurationRequest =
  typeof UpdateDashboardsQAConfigurationRequest.Type;

export const UpdateDashboardsQAConfigurationResponse =
  DescribeDashboardsQAConfigurationResponse;

export type UpdateDashboardsQAConfigurationResponse =
  typeof UpdateDashboardsQAConfigurationResponse.Type;

export const DescribeFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    FlowId: Schema_String.check(schemaPattern_23),
    PublishState: FlowPublishState,
  }),
);

export type DescribeFlowRequest = typeof DescribeFlowRequest.Type;

export const GetFlowMetadataOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    FlowId: Schema_String.check(schemaPattern_23),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    PublishState: optionalKey(optionalRestJsonMember(FlowPublishState)),
    UserCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RunCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    CreatedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetFlowMetadataOutput = typeof GetFlowMetadataOutput.Type;

export const DescribeIpRestrictionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      IpRestrictionRuleMap: optionalKey(
        optionalRestJsonMember(IpRestrictionRuleMap),
      ),
      VpcIdRestrictionRuleMap: optionalKey(
        optionalRestJsonMember(VpcIdRestrictionRuleMap),
      ),
      VpcEndpointIdRestrictionRuleMap: optionalKey(
        optionalRestJsonMember(VpcEndpointIdRestrictionRuleMap),
      ),
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeIpRestrictionResponse =
  typeof DescribeIpRestrictionResponse.Type;

export const UpdateIpRestrictionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    IpRestrictionRuleMap: optionalKey(
      optionalRestJsonMember(IpRestrictionRuleMap),
    ),
    VpcIdRestrictionRuleMap: optionalKey(
      optionalRestJsonMember(VpcIdRestrictionRuleMap),
    ),
    VpcEndpointIdRestrictionRuleMap: optionalKey(
      optionalRestJsonMember(VpcEndpointIdRestrictionRuleMap),
    ),
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateIpRestrictionRequest = typeof UpdateIpRestrictionRequest.Type;

export const UpdateKeyRegistrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      KeyRegistration: Schema_Array(RegisteredCustomerManagedKey),
    }),
);

export type UpdateKeyRegistrationRequest =
  typeof UpdateKeyRegistrationRequest.Type;

export const DescribeQPersonalizationConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PersonalizationMode: optionalKey(
        optionalRestJsonMember(PersonalizationMode),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeQPersonalizationConfigurationResponse =
  typeof DescribeQPersonalizationConfigurationResponse.Type;

export const UpdateQPersonalizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      PersonalizationMode: PersonalizationMode,
    }),
  );

export type UpdateQPersonalizationConfigurationRequest =
  typeof UpdateQPersonalizationConfigurationRequest.Type;

export const UpdateQPersonalizationConfigurationResponse =
  DescribeQPersonalizationConfigurationResponse;

export type UpdateQPersonalizationConfigurationResponse =
  typeof UpdateQPersonalizationConfigurationResponse.Type;

export const DescribeQuickSightQSearchConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QSearchStatus: optionalKey(optionalRestJsonMember(QSearchStatus)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeQuickSightQSearchConfigurationResponse =
  typeof DescribeQuickSightQSearchConfigurationResponse.Type;

export const UpdateQuickSightQSearchConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      QSearchStatus: QSearchStatus,
    }),
  );

export type UpdateQuickSightQSearchConfigurationRequest =
  typeof UpdateQuickSightQSearchConfigurationRequest.Type;

export const UpdateQuickSightQSearchConfigurationResponse =
  DescribeQuickSightQSearchConfigurationResponse;

export type UpdateQuickSightQSearchConfigurationResponse =
  typeof UpdateQuickSightQSearchConfigurationResponse.Type;

export const DescribeResourcePermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoleType: optionalKey(optionalRestJsonMember(ServiceRoleType)),
      CustomerManagedRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeResourcePermissionsResponse =
  typeof DescribeResourcePermissionsResponse.Type;

export const UpdateResourcePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      RoleType: ServiceRoleType,
      CustomerManagedRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
      ),
    }),
  );

export type UpdateResourcePermissionsRequest =
  typeof UpdateResourcePermissionsRequest.Type;

export const UpdateResourcePermissionsResponse =
  DescribeResourcePermissionsResponse;

export type UpdateResourcePermissionsResponse =
  typeof UpdateResourcePermissionsResponse.Type;

export const GetDashboardEmbedUrlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      IdentityType: EmbeddingIdentityType,
      SessionLifetimeInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      UndoRedoDisabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ResetDisabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      StatePersistenceEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      UserArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      AdditionalDashboardIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ).check(isMinLength(1), isMaxLength(20)),
        ),
      ),
    }),
);

export type GetDashboardEmbedUrlRequest =
  typeof GetDashboardEmbedUrlRequest.Type;

export const GetIdentityContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    UserIdentifier: UserIdentifier,
    Namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
    SessionExpiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContextRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
    ),
  }),
);

export type GetIdentityContextRequest = typeof GetIdentityContextRequest.Type;

export const GetPolicyAssignmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    PolicyType: PolicyType,
    PrincipalArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
  }),
);

export type GetPolicyAssignmentRequest = typeof GetPolicyAssignmentRequest.Type;

export const ListAgentsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    AgentSummaries: Schema_Array(AgentSummary),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAgentsResponseContent = typeof ListAgentsResponseContent.Type;

export const SearchAgentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AgentSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(AgentSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SearchAgentsResponseContent =
  typeof SearchAgentsResponseContent.Type;

export const ListDashboardsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardSummaryList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DashboardSummary).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDashboardsResponse = typeof ListDashboardsResponse.Type;

export const SearchDashboardsResponse = ListDashboardsResponse;

export type SearchDashboardsResponse = typeof SearchDashboardsResponse.Type;

export const ListFolderMembersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    FolderMemberList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MemberIdArnPair).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFolderMembersResponse = typeof ListFolderMembersResponse.Type;

export const ListIAMPolicyAssignmentsForUserResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ActiveAssignments: optionalKey(
        optionalRestJsonMember(Schema_Array(ActiveIAMPolicyAssignment)),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type ListIAMPolicyAssignmentsForUserResponse =
  typeof ListIAMPolicyAssignmentsForUserResponse.Type;

export const ListInboundConnectorApplicationAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      ApplicationAssociations: Schema_Array(
        InboundConnectorApplicationAssociationSummary,
      ).check(isMinLength(0), isMaxLength(100)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInboundConnectorApplicationAssociationsResponse =
  typeof ListInboundConnectorApplicationAssociationsResponse.Type;

export const ListInboundConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
      Type: optionalKey(
        optionalRestJsonMember(
          Schema_Array(InboundConnectorType).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
    }),
);

export type ListInboundConnectorsRequest =
  typeof ListInboundConnectorsRequest.Type;

export const ListPrincipalsForPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      PolicyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      PrincipalType: optionalKey(optionalRestJsonMember(PrincipalType)),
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
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListPrincipalsForPolicyRequest =
  typeof ListPrincipalsForPolicyRequest.Type;

export const ListSpacesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    spaceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_17,
        ),
      ),
    ),
    SpaceSummaries: Schema_Array(SpaceSummary),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSpacesResponseContent = typeof ListSpacesResponseContent.Type;

export const SearchSpacesResponseContent = ListSpacesResponseContent;

export type SearchSpacesResponseContent =
  typeof SearchSpacesResponseContent.Type;

export const ListTemplatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateSummaryList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TemplateSummary).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTemplatesResponse = typeof ListTemplatesResponse.Type;

export const ListThemesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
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
    Type: optionalKey(optionalRestJsonMember(ThemeType)),
  }),
);

export type ListThemesRequest = typeof ListThemesRequest.Type;

export const ListThemesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ThemeSummaryList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThemeSummary).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListThemesResponse = typeof ListThemesResponse.Type;

export const ListTopicsV2Response = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicSummaryList: optionalKey(
      optionalRestJsonMember(Schema_Array(TopicV2Summary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListTopicsV2Response = typeof ListTopicsV2Response.Type;

export const SearchTopicsV2Response = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicSummaryList: optionalKey(
      optionalRestJsonMember(Schema_Array(TopicV2Summary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchTopicsV2Response = typeof SearchTopicsV2Response.Type;

export const ListUsersIndexCapacityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      users: optionalKey(
        optionalRestJsonMember(Schema_Array(UserIndexCapacity)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListUsersIndexCapacityResponseContent =
  typeof ListUsersIndexCapacityResponseContent.Type;

export const PredictQAResultsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    QueryText: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
    IncludeQuickSightQIndex: optionalKey(
      optionalRestJsonMember(IncludeQuickSightQIndex),
    ),
    IncludeGeneratedAnswer: optionalKey(
      optionalRestJsonMember(IncludeGeneratedAnswer),
    ),
    MaxTopicsToConsider: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
    ),
  }),
);

export type PredictQAResultsRequest = typeof PredictQAResultsRequest.Type;

export const RegisterUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityType: IdentityType,
    Email: Schema_String,
    UserRole: UserRole,
    IamArn: optionalKey(optionalRestJsonMember(Schema_String)),
    SessionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(64),
          schemaPattern_43,
        ),
      ),
    ),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    UserName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_24),
      ),
    ),
    CustomPermissionsName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_19,
        ),
      ),
    ),
    ExternalLoginFederationProviderType: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    CustomFederationProviderUrl: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ExternalLoginId: optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
  }),
);

export type RegisterUserRequest = typeof RegisterUserRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: Schema_String.check(isMinLength(1), schemaPattern_24),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    Email: Schema_String,
    Role: UserRole,
    CustomPermissionsName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_19,
        ),
      ),
    ),
    UnapplyCustomPermissions: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ExternalLoginFederationProviderType: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    CustomFederationProviderUrl: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ExternalLoginId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const UpdateAccessControlApplicationSecretRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      ClientSecretId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      UpdateRegionalSecretManagerArns: optionalKey(
        optionalRestJsonMember(RegionalSecretManagerArnMap),
      ),
      RemoveRegionalSecretManagerArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(30),
              schemaPattern_44,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }),
  );

export type UpdateAccessControlApplicationSecretRequest =
  typeof UpdateAccessControlApplicationSecretRequest.Type;

export const UpdateAccessControlApplicationSecretResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      ClientSecretId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      RegionalSecretManagerArns: RegionalSecretManagerArnMap,
    }),
  );

export type UpdateAccessControlApplicationSecretResponse =
  typeof UpdateAccessControlApplicationSecretResponse.Type;

export const UpdateAgentResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1284),
      schemaPattern_17,
    ),
    AgentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_14,
    ),
    AgentStatus: AgentStatus,
    FailedToAddSpaces: optionalKey(
      optionalRestJsonMember(Schema_Array(FailedToUpdateAssociation)),
    ),
    FailedToRemoveSpaces: optionalKey(
      optionalRestJsonMember(Schema_Array(FailedToUpdateAssociation)),
    ),
    FailedToAddActionConnectors: optionalKey(
      optionalRestJsonMember(Schema_Array(FailedToUpdateAssociation)),
    ),
    FailedToRemoveActionConnectors: optionalKey(
      optionalRestJsonMember(Schema_Array(FailedToUpdateAssociation)),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateAgentResponseContent = typeof UpdateAgentResponseContent.Type;

export const UpdateAppPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AppId: Schema_String.check(schemaPattern_36),
      GrantPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      RevokePermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      Visibility: optionalKey(optionalRestJsonMember(AppVisibility)),
    }),
);

export type UpdateAppPermissionsRequest =
  typeof UpdateAppPermissionsRequest.Type;

export const UpdateAppPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      AppId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_36)),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      Visibility: optionalKey(optionalRestJsonMember(AppVisibility)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateAppPermissionsResponseContent =
  typeof UpdateAppPermissionsResponseContent.Type;

export const UpdateKeyRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FailedKeyRegistration: optionalKey(
        optionalRestJsonMember(Schema_Array(FailedKeyRegistrationEntry)),
      ),
      SuccessfulKeyRegistration: optionalKey(
        optionalRestJsonMember(Schema_Array(SuccessfulKeyRegistrationEntry)),
      ),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
    }),
  );

export type UpdateKeyRegistrationResponseContent =
  typeof UpdateKeyRegistrationResponseContent.Type;

export const UpdateSPICECapacityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      PurchaseMode: PurchaseMode,
    }),
  );

export type UpdateSPICECapacityConfigurationRequest =
  typeof UpdateSPICECapacityConfigurationRequest.Type;

export const UpdateSelfUpgradeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    UpgradeRequestId: Schema_String,
    Action: SelfUpgradeAdminAction,
  }),
);

export type UpdateSelfUpgradeRequest = typeof UpdateSelfUpgradeRequest.Type;

export const UpdateSelfUpgradeConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
      SelfUpgradeStatus: SelfUpgradeStatus,
    }),
  );

export type UpdateSelfUpgradeConfigurationRequest =
  typeof UpdateSelfUpgradeConfigurationRequest.Type;

export const DescribeAccountSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountSettings: optionalKey(optionalRestJsonMember(AccountSettings)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeAccountSettingsResponse =
  typeof DescribeAccountSettingsResponse.Type;

export const DescribeAccountSubscriptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountInfo: optionalKey(optionalRestJsonMember(AccountInfo)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAccountSubscriptionResponse =
  typeof DescribeAccountSubscriptionResponse.Type;

export const DescribeDashboardPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DashboardId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      DashboardArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      LinkSharingConfiguration: optionalKey(
        optionalRestJsonMember(LinkSharingConfiguration),
      ),
    }),
  );

export type DescribeDashboardPermissionsResponse =
  typeof DescribeDashboardPermissionsResponse.Type;

export const UpdateDashboardPermissionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DashboardArn: optionalKey(optionalRestJsonMember(Schema_String)),
      DashboardId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      LinkSharingConfiguration: optionalKey(
        optionalRestJsonMember(LinkSharingConfiguration),
      ),
    }),
  );

export type UpdateDashboardPermissionsResponse =
  typeof UpdateDashboardPermissionsResponse.Type;

export const ListAnalysesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnalysisSummaryList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalysisSummary).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAnalysesResponse = typeof ListAnalysesResponse.Type;

export const SearchAnalysesResponse = ListAnalysesResponse;

export type SearchAnalysesResponse = typeof SearchAnalysesResponse.Type;

export const ListDashboardVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DashboardVersionSummaryList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashboardVersionSummary).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDashboardVersionsResponse =
  typeof ListDashboardVersionsResponse.Type;

export const ListTemplateVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateVersionSummaryList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateVersionSummary).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListTemplateVersionsResponse =
  typeof ListTemplateVersionsResponse.Type;

export const ListThemeVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ThemeVersionSummaryList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThemeVersionSummary).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListThemeVersionsResponse = typeof ListThemeVersionsResponse.Type;

export const SearchDataSourcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSourceSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(DataSourceSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchDataSourcesResponse = typeof SearchDataSourcesResponse.Type;

export const DescribeFolderResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Folder: optionalKey(optionalRestJsonMember(Folder)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeFolderResponse = typeof DescribeFolderResponse.Type;

export const ListFoldersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    FolderSummaryList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FolderSummary).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFoldersResponse = typeof ListFoldersResponse.Type;

export const SearchFoldersResponse = ListFoldersResponse;

export type SearchFoldersResponse = typeof SearchFoldersResponse.Type;

export const CreateFolderMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      FolderMember: optionalKey(optionalRestJsonMember(FolderMember)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateFolderMembershipResponseContent =
  typeof CreateFolderMembershipResponseContent.Type;

export const ListIAMPolicyAssignmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IAMPolicyAssignments: optionalKey(
        optionalRestJsonMember(Schema_Array(IAMPolicyAssignmentSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type ListIAMPolicyAssignmentsResponse =
  typeof ListIAMPolicyAssignmentsResponse.Type;

export const DescribeIAMPolicyAssignmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IAMPolicyAssignment: optionalKey(
        optionalRestJsonMember(IAMPolicyAssignment),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeIAMPolicyAssignmentResponse =
  typeof DescribeIAMPolicyAssignmentResponse.Type;

export const ListKnowledgeBasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KnowledgeBaseSummaries: Schema_Array(KnowledgeBaseSummary),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListKnowledgeBasesResponse = typeof ListKnowledgeBasesResponse.Type;

export const SearchKnowledgeBasesResponse = ListKnowledgeBasesResponse;

export type SearchKnowledgeBasesResponse =
  typeof SearchKnowledgeBasesResponse.Type;

export const DescribeOAuthClientApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OAuthClientApplication: optionalKey(
        optionalRestJsonMember(OAuthClientApplication),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeOAuthClientApplicationResponse =
  typeof DescribeOAuthClientApplicationResponse.Type;

export const ListOAuthClientApplicationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OAuthClientApplications: optionalKey(
        optionalRestJsonMember(Schema_Array(OAuthClientApplicationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type ListOAuthClientApplicationsResponse =
  typeof ListOAuthClientApplicationsResponse.Type;

export const ListIdentityPropagationConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Services: optionalKey(
        optionalRestJsonMember(Schema_Array(AuthorizedTargetsByService)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIdentityPropagationConfigsResponse =
  typeof ListIdentityPropagationConfigsResponse.Type;

export const ListAssetBundleExportJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssetBundleExportJobSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleExportJobSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type ListAssetBundleExportJobsResponse =
  typeof ListAssetBundleExportJobsResponse.Type;

export const ListAssetBundleImportJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssetBundleImportJobSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleImportJobSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type ListAssetBundleImportJobsResponse =
  typeof ListAssetBundleImportJobsResponse.Type;

export const ListFlowsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowSummaryList: optionalKey(
      optionalRestJsonMember(Schema_Array(FlowSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListFlowsOutput = typeof ListFlowsOutput.Type;

export const SearchFlowsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowSummaryList: Schema_Array(FlowSummary),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type SearchFlowsOutput = typeof SearchFlowsOutput.Type;

export const CreateInboundConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      InboundConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_9,
          ),
        ),
      ),
      InboundConnectorConfiguration: InboundConnectorConfig,
      Tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
    }),
);

export type CreateInboundConnectorRequest =
  typeof CreateInboundConnectorRequest.Type;

export const UpdateInboundConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      InboundConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_9,
          ),
        ),
      ),
      InboundConnectorConfiguration: optionalKey(
        optionalRestJsonMember(InboundConnectorConfig),
      ),
      InboundConnectorStatus: optionalKey(
        optionalRestJsonMember(InboundConnectorStatus),
      ),
    }),
);

export type UpdateInboundConnectorRequest =
  typeof UpdateInboundConnectorRequest.Type;

export const ListPrincipalsForPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Principals: Schema_Array(PolicyPrincipal),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPrincipalsForPolicyResponseContent =
  typeof ListPrincipalsForPolicyResponseContent.Type;

export const DescribeUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    User: optionalKey(optionalRestJsonMember(User)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DescribeUserResponse = typeof DescribeUserResponse.Type;

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserList: optionalKey(optionalRestJsonMember(Schema_Array(User))),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const RegisterUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    User: optionalKey(optionalRestJsonMember(User)),
    UserInvitationUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type RegisterUserResponse = typeof RegisterUserResponse.Type;

export const UpdateUserResponse = DescribeUserResponse;

export type UpdateUserResponse = typeof UpdateUserResponse.Type;

export const DescribeAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    App: AppSummary,
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeAppResponseContent = typeof DescribeAppResponseContent.Type;

export const ListAppsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppSummaryList: Schema_Array(AppSummary),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAppsResponseContent = typeof ListAppsResponseContent.Type;

export const SearchAppsResponseContent = ListAppsResponseContent;

export type SearchAppsResponseContent = typeof SearchAppsResponseContent.Type;

export const DescribeSelfUpgradeConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SelfUpgradeConfiguration: optionalKey(
        optionalRestJsonMember(SelfUpgradeConfiguration),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeSelfUpgradeConfigurationResponse =
  typeof DescribeSelfUpgradeConfigurationResponse.Type;

export const BatchCreateTopicReviewedAnswerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: optionalKey(optionalRestJsonMember(Schema_String)),
      SucceededAnswers: optionalKey(
        optionalRestJsonMember(Schema_Array(SucceededTopicReviewedAnswer)),
      ),
      InvalidAnswers: optionalKey(
        optionalRestJsonMember(Schema_Array(InvalidTopicReviewedAnswer)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type BatchCreateTopicReviewedAnswerResponse =
  typeof BatchCreateTopicReviewedAnswerResponse.Type;

export const BatchDeleteTopicReviewedAnswerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: optionalKey(optionalRestJsonMember(Schema_String)),
      SucceededAnswers: optionalKey(
        optionalRestJsonMember(Schema_Array(SucceededTopicReviewedAnswer)),
      ),
      InvalidAnswers: optionalKey(
        optionalRestJsonMember(Schema_Array(InvalidTopicReviewedAnswer)),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type BatchDeleteTopicReviewedAnswerResponse =
  typeof BatchDeleteTopicReviewedAnswerResponse.Type;

export const CreateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Spaces: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    ActionConnectors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    AgentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_14,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_15,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_16,
        ),
      ),
    ),
    IconId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    StarterPrompts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(100)),
        )
          .annotate({ format: "password" })
          .check(isMinLength(0), isMaxLength(3)),
      ),
    ),
    WelcomeMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(300),
        ),
      ),
    ),
    AgentLifecycle: optionalKey(optionalRestJsonMember(AgentLifecycle)),
    CustomPromptInput: optionalKey(optionalRestJsonMember(CustomPromptInput)),
  }),
);

export type CreateAgentRequest = typeof CreateAgentRequest.Type;

export const UpdateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_14,
    ),
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_15,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_16,
        ),
      ),
    ),
    IconId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    StarterPrompts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(100)),
        )
          .annotate({ format: "password" })
          .check(isMinLength(0), isMaxLength(3)),
      ),
    ),
    WelcomeMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(300),
        ),
      ),
    ),
    CustomPromptInput: optionalKey(optionalRestJsonMember(CustomPromptInput)),
    SpacesToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    SpacesToRemove: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    ActionConnectorsToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    ActionConnectorsToRemove: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }),
);

export type UpdateAgentRequest = typeof UpdateAgentRequest.Type;

export const CreateApprovalPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      Actions: Schema_Array(GovernedAction).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      AssetTypes: Schema_Array(AssetType).check(isMinLength(1)),
      ApplicableTo: ApplicableTo,
      ApprovalGroups: Schema_Array(Schema_String).check(isMinLength(1)),
    }),
);

export type CreateApprovalPolicyRequest =
  typeof CreateApprovalPolicyRequest.Type;

export const UpdateApprovalPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GovernedAction).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      AssetTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetType).check(isMinLength(1))),
      ),
      ApplicableTo: optionalKey(optionalRestJsonMember(ApplicableTo)),
      ApprovalGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1)),
        ),
      ),
    }),
);

export type UpdateApprovalPolicyRequest =
  typeof UpdateApprovalPolicyRequest.Type;

export const ListBrandsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Brands: optionalKey(optionalRestJsonMember(Schema_Array(BrandSummary))),
  }),
);

export type ListBrandsResponseContent = typeof ListBrandsResponseContent.Type;

export const ListTopicsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicsSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(TopicSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListTopicsResponse = typeof ListTopicsResponse.Type;

export const SearchTopicsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicSummaryList: optionalKey(
      optionalRestJsonMember(Schema_Array(TopicSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchTopicsResponse = typeof SearchTopicsResponse.Type;

export const CreateTopicRefreshScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      DatasetArn: Schema_String,
      DatasetName: optionalKey(optionalRestJsonMember(Schema_String)),
      RefreshSchedule: TopicRefreshSchedule,
    }),
  );

export type CreateTopicRefreshScheduleRequest =
  typeof CreateTopicRefreshScheduleRequest.Type;

export const DescribeTopicRefreshScheduleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: optionalKey(optionalRestJsonMember(Schema_String)),
      DatasetArn: optionalKey(optionalRestJsonMember(Schema_String)),
      RefreshSchedule: optionalKey(
        optionalRestJsonMember(TopicRefreshSchedule),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTopicRefreshScheduleResponse =
  typeof DescribeTopicRefreshScheduleResponse.Type;

export const UpdateTopicRefreshScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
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
    Struct({
      Agent: Agent,
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeAgentResponseContent =
  typeof DescribeAgentResponseContent.Type;

export const ListDlpSettingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DlpSettingSummaries: Schema_Array(DlpSettingSummary).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDlpSettingsResponseContent =
  typeof ListDlpSettingsResponseContent.Type;

export const DescribeFlowResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Flow: FlowDetail,
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DescribeFlowResponse = typeof DescribeFlowResponse.Type;

export const DescribeKeyRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      KeyRegistration: optionalKey(
        optionalRestJsonMember(Schema_Array(RegisteredCustomerManagedKey)),
      ),
      QDataKey: optionalKey(optionalRestJsonMember(QDataKey)),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeKeyRegistrationResponseContent =
  typeof DescribeKeyRegistrationResponseContent.Type;

export const DescribeTopicRefreshResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RefreshDetails: optionalKey(optionalRestJsonMember(TopicRefreshDetails)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeTopicRefreshResponse =
  typeof DescribeTopicRefreshResponse.Type;

export const ListSelfUpgradesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SelfUpgradeRequestDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(SelfUpgradeRequestDetail)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListSelfUpgradesResponse = typeof ListSelfUpgradesResponse.Type;

export const UpdateSelfUpgradeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SelfUpgradeRequestDetail: optionalKey(
      optionalRestJsonMember(SelfUpgradeRequestDetail),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type UpdateSelfUpgradeResponse = typeof UpdateSelfUpgradeResponse.Type;

export const ListSpaceResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      spaceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_17,
          ),
        ),
      ),
      SpaceResources: Schema_Array(SpaceResourceSummary),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSpaceResourcesResponseContent =
  typeof ListSpaceResourcesResponseContent.Type;

export const UpdateSpaceResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      SpaceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      AddResources: optionalKey(
        optionalRestJsonMember(Schema_Array(SpaceResourceOperation)),
      ),
      RemoveResources: optionalKey(
        optionalRestJsonMember(Schema_Array(SpaceResourceOperation)),
      ),
    }),
);

export type UpdateSpaceResourcesRequest =
  typeof UpdateSpaceResourcesRequest.Type;

export const UpdateSpaceResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      spaceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_17,
          ),
        ),
      ),
      FailedResourceOperations: optionalKey(
        optionalRestJsonMember(Schema_Array(FailedSpaceResourceOperation)),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateSpaceResourcesResponseContent =
  typeof UpdateSpaceResourcesResponseContent.Type;

export const ListUsersIndexCapacityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      awsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      filters: optionalKey(
        optionalRestJsonMember(Schema_Array(UserIndexCapacityFilter)),
      ),
      sortBy: optionalKey(optionalRestJsonMember(UserIndexCapacitySortBy)),
      sortOrder: optionalKey(
        optionalRestJsonMember(UserIndexCapacitySortOrder),
      ),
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListUsersIndexCapacityRequest =
  typeof ListUsersIndexCapacityRequest.Type;

export const SearchActionConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Filters: Schema_Array(ActionConnectorSearchFilter).check(
        isMinLength(0),
        isMaxLength(1),
      ),
    }),
);

export type SearchActionConnectorsRequest =
  typeof SearchActionConnectorsRequest.Type;

export const SearchAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(AgentSearchFilter).check(
      isMinLength(1),
      isMaxLength(1),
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

export type SearchAgentsRequest = typeof SearchAgentsRequest.Type;

export const SearchAnalysesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(AnalysisSearchFilter).check(
      isMinLength(1),
      isMaxLength(1),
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

export type SearchAnalysesRequest = typeof SearchAnalysesRequest.Type;

export const SearchAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(SearchAppsFilter),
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
        Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
      ),
    ),
  }),
);

export type SearchAppsRequest = typeof SearchAppsRequest.Type;

export const SearchDashboardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(DashboardSearchFilter).check(
      isMinLength(1),
      isMaxLength(1),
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

export type SearchDashboardsRequest = typeof SearchDashboardsRequest.Type;

export const SearchDataSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(DataSetSearchFilter).check(
      isMinLength(1),
      isMaxLength(1),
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

export type SearchDataSetsRequest = typeof SearchDataSetsRequest.Type;

export const SearchDataSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(DataSourceSearchFilter).check(
      isMinLength(1),
      isMaxLength(1),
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

export type SearchDataSourcesRequest = typeof SearchDataSourcesRequest.Type;

export const SearchFlowsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(SearchFlowsFilter),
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

export type SearchFlowsInput = typeof SearchFlowsInput.Type;

export const SearchFoldersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(FolderSearchFilter).check(
      isMinLength(0),
      isMaxLength(100),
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

export type SearchFoldersRequest = typeof SearchFoldersRequest.Type;

export const SearchGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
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
    Namespace: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    Filters: Schema_Array(GroupSearchFilter).check(
      isMinLength(1),
      isMaxLength(1),
    ),
  }),
);

export type SearchGroupsRequest = typeof SearchGroupsRequest.Type;

export const SearchKnowledgeBasesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_3,
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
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
      Filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(KnowledgeBaseSearchFilter).check(
            isMinLength(1),
            isMaxLength(6),
          ),
        ),
      ),
      SortBy: optionalKey(optionalRestJsonMember(KnowledgeBaseSortBy)),
    }),
);

export type SearchKnowledgeBasesRequest =
  typeof SearchKnowledgeBasesRequest.Type;

export const SearchSpacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    Filters: Schema_Array(SpaceQuicksightSearchFilter).check(
      isMinLength(1),
      isMaxLength(2),
    ),
  }),
);

export type SearchSpacesRequest = typeof SearchSpacesRequest.Type;

export const SearchTopicsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    Filters: Schema_Array(TopicSearchFilter).check(
      isMinLength(1),
      isMaxLength(1),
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

export type SearchTopicsRequest = typeof SearchTopicsRequest.Type;

export const SearchTopicsV2Request = SearchTopicsRequest;

export type SearchTopicsV2Request = typeof SearchTopicsV2Request.Type;

export const DescribeInboundConnectorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      InboundConnector: InboundConnector,
    }),
  );

export type DescribeInboundConnectorResponse =
  typeof DescribeInboundConnectorResponse.Type;

export const ListInboundConnectorsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      InboundConnectorSummaries: Schema_Array(InboundConnectorSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInboundConnectorsResponse =
  typeof ListInboundConnectorsResponse.Type;

export const CreateApprovalPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      Policies: Schema_Array(ApprovalPolicy),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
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

export const ListTopicRefreshSchedulesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: optionalKey(optionalRestJsonMember(Schema_String)),
      RefreshSchedules: optionalKey(
        optionalRestJsonMember(Schema_Array(TopicRefreshScheduleSummary)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTopicRefreshSchedulesResponse =
  typeof ListTopicRefreshSchedulesResponse.Type;

export const DescribeSpaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      spaceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_4,
      ),
      spaceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_17,
          ),
        ),
      ),
      Space: SpaceDetails,
      Contributors: optionalKey(
        optionalRestJsonMember(Schema_Array(SpaceContributor)),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeSpaceResponseContent =
  typeof DescribeSpaceResponseContent.Type;

export const CreateLimitsProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    profileName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    resourceLimits: CreateLimitsProfileRequestResourceLimitsMap,
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }),
);

export type CreateLimitsProfileRequest = typeof CreateLimitsProfileRequest.Type;

export const UpdateLimitsProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_28,
    ),
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    profileName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    resourceLimits: optionalKey(optionalRestJsonMember(ResourceLimitsMap)),
  }),
);

export type UpdateLimitsProfileRequest = typeof UpdateLimitsProfileRequest.Type;

export const BatchDescribeUserLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      userLimits: Schema_Array(UserLimits),
      errors: Schema_Array(BatchDescribeUserLimitsError),
    }),
  );

export type BatchDescribeUserLimitsResponseContent =
  typeof BatchDescribeUserLimitsResponseContent.Type;

export const CreateAccessControlApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      ApplicationId: Schema_String,
      Arn: Schema_String,
      AccessControlApplicationStatus: AccessControlApplicationStatus,
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      TenantUrl: Schema_String,
      IdcApplicationArn: optionalKey(optionalRestJsonMember(Schema_String)),
      QuickAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(QuickAuthenticationConfigCreateOutput),
      ),
    }),
  );

export type CreateAccessControlApplicationResponse =
  typeof CreateAccessControlApplicationResponse.Type;

export const CreateCustomPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      CustomPermissionsName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
      Capabilities: optionalKey(optionalRestJsonMember(Capabilities)),
      Governance: optionalKey(optionalRestJsonMember(Governance)),
      Tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
    }),
);

export type CreateCustomPermissionsRequest =
  typeof CreateCustomPermissionsRequest.Type;

export const UpdateCustomPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      CustomPermissionsName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
      Capabilities: optionalKey(optionalRestJsonMember(Capabilities)),
      Governance: optionalKey(optionalRestJsonMember(Governance)),
    }),
);

export type UpdateCustomPermissionsRequest =
  typeof UpdateCustomPermissionsRequest.Type;

export const CreateKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_3,
    ),
    KnowledgeBaseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    Name: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_26,
    ),
    DataSourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1284),
      schemaPattern_17,
    ),
    KnowledgeBaseConfiguration: KnowledgeBaseConfiguration,
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_16,
        ),
      ),
    ),
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(isMinLength(1), isMaxLength(64)),
      ),
    ),
    MediaExtractionConfiguration: optionalKey(
      optionalRestJsonMember(MediaExtractionConfiguration),
    ),
    AccessControlConfiguration: optionalKey(
      optionalRestJsonMember(AccessControlConfiguration),
    ),
    PrimaryOwnerArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateKnowledgeBaseRequest = typeof CreateKnowledgeBaseRequest.Type;

export const UpdateKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_3,
    ),
    KnowledgeBaseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_26,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_16,
        ),
      ),
    ),
    KnowledgeBaseConfiguration: optionalKey(
      optionalRestJsonMember(KnowledgeBaseConfiguration),
    ),
    MediaExtractionConfiguration: optionalKey(
      optionalRestJsonMember(MediaExtractionConfiguration),
    ),
    IsEmailNotificationOptedForIngestionFailures: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    AccessControlConfiguration: optionalKey(
      optionalRestJsonMember(AccessControlConfiguration),
    ),
  }),
);

export type UpdateKnowledgeBaseRequest = typeof UpdateKnowledgeBaseRequest.Type;

export const CreateKnowledgeBaseRefreshScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_3,
      ),
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      ScheduleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_27,
      ),
      ScheduleFrequency: KnowledgeBaseRefreshFrequency,
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(ScheduleState)),
    }),
  );

export type CreateKnowledgeBaseRefreshScheduleRequest =
  typeof CreateKnowledgeBaseRefreshScheduleRequest.Type;

export const UpdateKnowledgeBaseRefreshScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_3,
      ),
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      ScheduleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_27,
      ),
      ScheduleFrequency: optionalKey(
        optionalRestJsonMember(KnowledgeBaseRefreshFrequency),
      ),
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(ScheduleState)),
    }),
  );

export type UpdateKnowledgeBaseRefreshScheduleRequest =
  typeof UpdateKnowledgeBaseRefreshScheduleRequest.Type;

export const CreateTopicV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Topic: TopicV2Details,
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    FolderArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    CustomInstructions: optionalKey(optionalRestJsonMember(CustomInstructions)),
  }),
);

export type CreateTopicV2Request = typeof CreateTopicV2Request.Type;

export const DescribeTopicV2Response = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    TopicId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Topic: optionalKey(optionalRestJsonMember(TopicV2Details)),
    CustomInstructions: optionalKey(optionalRestJsonMember(CustomInstructions)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeTopicV2Response = typeof DescribeTopicV2Response.Type;

export const UpdateTopicV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Topic: TopicV2Details,
    CustomInstructions: optionalKey(optionalRestJsonMember(CustomInstructions)),
    PublishOption: optionalKey(optionalRestJsonMember(TopicV2PublishOption)),
  }),
);

export type UpdateTopicV2Request = typeof UpdateTopicV2Request.Type;

export const ListActionConnectorsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ActionConnectorSummaries: Schema_Array(ActionConnectorSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type ListActionConnectorsResponse =
  typeof ListActionConnectorsResponse.Type;

export const SearchActionConnectorsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      ActionConnectorSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ActionConnectorSummary)),
      ),
    }),
);

export type SearchActionConnectorsResponse =
  typeof SearchActionConnectorsResponse.Type;

export const DescribeAssetBundleExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobStatus: optionalKey(
        optionalRestJsonMember(AssetBundleExportJobStatus),
      ),
      DownloadUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_37,
          ),
        ),
      ),
      Errors: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleExportJobError)),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AssetBundleExportJobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      AwsAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      ResourceArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      IncludeAllDependencies: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ExportFormat: optionalKey(
        optionalRestJsonMember(AssetBundleExportFormat),
      ),
      CloudFormationOverridePropertyConfiguration: optionalKey(
        optionalRestJsonMember(
          AssetBundleCloudFormationOverridePropertyConfiguration,
        ),
      ),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      IncludePermissions: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeTags: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ValidationStrategy: optionalKey(
        optionalRestJsonMember(AssetBundleExportJobValidationStrategy),
      ),
      Warnings: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleExportJobWarning)),
      ),
      IncludeFolderMemberships: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeFolderMembers: optionalKey(
        optionalRestJsonMember(IncludeFolderMembers),
      ),
    }),
  );

export type DescribeAssetBundleExportJobResponse =
  typeof DescribeAssetBundleExportJobResponse.Type;

export const StartAssetBundleExportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AssetBundleExportJobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      ResourceArns: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(100),
      ),
      IncludeAllDependencies: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ExportFormat: AssetBundleExportFormat,
      CloudFormationOverridePropertyConfiguration: optionalKey(
        optionalRestJsonMember(
          AssetBundleCloudFormationOverridePropertyConfiguration,
        ),
      ),
      IncludePermissions: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeTags: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ValidationStrategy: optionalKey(
        optionalRestJsonMember(AssetBundleExportJobValidationStrategy),
      ),
      IncludeFolderMemberships: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IncludeFolderMembers: optionalKey(
        optionalRestJsonMember(IncludeFolderMembers),
      ),
    }),
  );

export type StartAssetBundleExportJobRequest =
  typeof StartAssetBundleExportJobRequest.Type;

export const DescribeIngestionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ingestion: optionalKey(optionalRestJsonMember(Ingestion)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DescribeIngestionResponse = typeof DescribeIngestionResponse.Type;

export const ListIngestionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ingestions: optionalKey(optionalRestJsonMember(Schema_Array(Ingestion))),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListIngestionsResponse = typeof ListIngestionsResponse.Type;

export const DescribeNamespaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespace: optionalKey(optionalRestJsonMember(NamespaceInfoV2)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DescribeNamespaceResponse = typeof DescribeNamespaceResponse.Type;

export const ListNamespacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespaces: optionalKey(
      optionalRestJsonMember(Schema_Array(NamespaceInfoV2)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListNamespacesResponse = typeof ListNamespacesResponse.Type;

export const DescribeVPCConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VPCConnection: optionalKey(optionalRestJsonMember(VPCConnection)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeVPCConnectionResponseContent =
  typeof DescribeVPCConnectionResponseContent.Type;

export const ListVPCConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VPCConnectionSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(VPCConnectionSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListVPCConnectionsResponse = typeof ListVPCConnectionsResponse.Type;

export const PredictQAResultsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimaryResult: optionalKey(optionalRestJsonMember(QAResult)),
    AdditionalResults: optionalKey(
      optionalRestJsonMember(Schema_Array(QAResult)),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type PredictQAResultsResponse = typeof PredictQAResultsResponse.Type;

export const UpdateAccessControlApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      IdpAuthorizingConfiguration: optionalKey(
        optionalRestJsonMember(IdpAuthorizingConfigUpdateInput),
      ),
      QuickAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(QuickAuthenticationConfigInput),
      ),
      Status: optionalKey(
        optionalRestJsonMember(AccessControlApplicationStatus),
      ),
    }),
  );

export type UpdateAccessControlApplicationRequest =
  typeof UpdateAccessControlApplicationRequest.Type;

export const CreateDlpSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DlpSettingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_18,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_21,
    ),
    ProviderType: DlpProviderType,
    ProviderConfig: ProviderConfig,
    ProviderOutageAction: DlpAction,
    Enabled: Schema_Boolean.annotate({ default: false }),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateDlpSettingRequest = typeof CreateDlpSettingRequest.Type;

export const UpdateDlpSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DlpSettingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_18,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_21,
        ),
      ),
    ),
    ProviderType: optionalKey(optionalRestJsonMember(DlpProviderType)),
    ProviderConfig: optionalKey(optionalRestJsonMember(ProviderConfig)),
    ProviderOutageAction: optionalKey(optionalRestJsonMember(DlpAction)),
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateDlpSettingRequest = typeof UpdateDlpSettingRequest.Type;

export const CreateAccessControlApplicationSecretRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      ClientSecretConfiguration: ClientSecretConfiguration,
    }),
  );

export type CreateAccessControlApplicationSecretRequest =
  typeof CreateAccessControlApplicationSecretRequest.Type;

export const ListDataSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSetSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(DataSetSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListDataSetsResponse = typeof ListDataSetsResponse.Type;

export const SearchDataSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSetSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(DataSetSummary)),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchDataSetsResponse = typeof SearchDataSetsResponse.Type;

export const DescribeLimitsProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      profile: LimitsProfile,
    }),
  );

export type DescribeLimitsProfileResponseContent =
  typeof DescribeLimitsProfileResponseContent.Type;

export const ListLimitsProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      profiles: Schema_Array(LimitsProfile),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLimitsProfilesResponseContent =
  typeof ListLimitsProfilesResponseContent.Type;

export const DescribeCustomPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      CustomPermissions: optionalKey(optionalRestJsonMember(CustomPermissions)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeCustomPermissionsResponseContent =
  typeof DescribeCustomPermissionsResponseContent.Type;

export const ListCustomPermissionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      CustomPermissionsList: optionalKey(
        optionalRestJsonMember(Schema_Array(CustomPermissions)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCustomPermissionsResponse =
  typeof ListCustomPermissionsResponse.Type;

export const DescribeKnowledgeBaseResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KnowledgeBase: KnowledgeBase,
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type DescribeKnowledgeBaseResponse =
  typeof DescribeKnowledgeBaseResponse.Type;

export const DescribeKnowledgeBaseRefreshScheduleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Schedule: KnowledgeBaseRefreshScheduleSummary,
      KnowledgeBaseArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type DescribeKnowledgeBaseRefreshScheduleResponse =
  typeof DescribeKnowledgeBaseRefreshScheduleResponse.Type;

export const ListKnowledgeBaseRefreshSchedulesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScheduleSummaries: Schema_Array(KnowledgeBaseRefreshScheduleSummary),
      KnowledgeBaseArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(800)),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListKnowledgeBaseRefreshSchedulesResponse =
  typeof ListKnowledgeBaseRefreshSchedulesResponse.Type;

export const CreateRefreshScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataSetId: Schema_String,
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      Schedule: RefreshSchedule,
    }),
);

export type CreateRefreshScheduleRequest =
  typeof CreateRefreshScheduleRequest.Type;

export const DescribeRefreshScheduleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RefreshSchedule: optionalKey(optionalRestJsonMember(RefreshSchedule)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeRefreshScheduleResponse =
  typeof DescribeRefreshScheduleResponse.Type;

export const ListRefreshSchedulesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RefreshSchedules: optionalKey(
        optionalRestJsonMember(Schema_Array(RefreshSchedule)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListRefreshSchedulesResponse =
  typeof ListRefreshSchedulesResponse.Type;

export const UpdateRefreshScheduleRequest = CreateRefreshScheduleRequest;

export type UpdateRefreshScheduleRequest =
  typeof UpdateRefreshScheduleRequest.Type;

export const GenerateEmbedUrlForAnonymousUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      SessionLifetimeInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
      SessionTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SessionTag).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      AuthorizedResourceArns: Schema_Array(Schema_String),
      ExperienceConfiguration: AnonymousUserEmbeddingExperienceConfiguration,
      AllowedDomains: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type GenerateEmbedUrlForAnonymousUserRequest =
  typeof GenerateEmbedUrlForAnonymousUserRequest.Type;

export const ListAccessControlApplicationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      AccessControlApplications: Schema_Array(AccessControlApplicationSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAccessControlApplicationsResponse =
  typeof ListAccessControlApplicationsResponse.Type;

export const DescribeDataSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSource: optionalKey(optionalRestJsonMember(DataSource)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DescribeDataSourceResponse = typeof DescribeDataSourceResponse.Type;

export const ListDataSourcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSources: optionalKey(optionalRestJsonMember(Schema_Array(DataSource))),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListDataSourcesResponse = typeof ListDataSourcesResponse.Type;

export const DescribeDlpSettingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DlpSetting: DlpSettingDetails,
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDlpSettingResponseContent =
  typeof DescribeDlpSettingResponseContent.Type;

export const CreateAccessControlApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      Namespace: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
      AuthenticationType: AccessControlApplicationAuthenticationType,
      IdpAuthorizingConfiguration: IdpAuthorizingConfigInput,
      QuickAuthenticationConfiguration: QuickAuthenticationConfigInput,
      Tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
    }),
  );

export type CreateAccessControlApplicationRequest =
  typeof CreateAccessControlApplicationRequest.Type;

export const CreateActionConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ActionConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_12,
      ),
      Type: ActionConnectorType,
      AuthenticationConfig: AuthConfig,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourcePermission).check(
            isMinLength(1),
            isMaxLength(64),
          ),
        ),
      ),
      VpcConnectionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
    }),
);

export type CreateActionConnectorRequest =
  typeof CreateActionConnectorRequest.Type;

export const UpdateActionConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ActionConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_12,
      ),
      AuthenticationConfig: AuthConfig,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      VpcConnectionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateActionConnectorRequest =
  typeof UpdateActionConnectorRequest.Type;

export const DescribeDashboardSnapshotJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      DashboardId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      SnapshotJobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      UserConfiguration: optionalKey(
        optionalRestJsonMember(SnapshotUserConfigurationRedacted),
      ),
      SnapshotConfiguration: optionalKey(
        optionalRestJsonMember(SnapshotConfiguration),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      JobStatus: optionalKey(optionalRestJsonMember(SnapshotJobStatus)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      DashboardId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      SnapshotJobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      UserConfiguration: optionalKey(
        optionalRestJsonMember(SnapshotUserConfiguration),
      ),
      SnapshotConfiguration: SnapshotConfiguration,
    }),
  );

export type StartDashboardSnapshotJobRequest =
  typeof StartDashboardSnapshotJobRequest.Type;

export const DescribeDataSetRefreshPropertiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      DataSetRefreshProperties: optionalKey(
        optionalRestJsonMember(DataSetRefreshProperties),
      ),
    }),
  );

export type DescribeDataSetRefreshPropertiesResponse =
  typeof DescribeDataSetRefreshPropertiesResponse.Type;

export const PutDataSetRefreshPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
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
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      SessionLifetimeInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      UserArn: Schema_String,
      ExperienceConfiguration: RegisteredUserEmbeddingExperienceConfiguration,
      AllowedDomains: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type GenerateEmbedUrlForRegisteredUserRequest =
  typeof GenerateEmbedUrlForRegisteredUserRequest.Type;

export const GenerateEmbedUrlForRegisteredUserWithIdentityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      SessionLifetimeInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      ExperienceConfiguration: RegisteredUserEmbeddingExperienceConfiguration,
      AllowedDomains: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type GenerateEmbedUrlForRegisteredUserWithIdentityRequest =
  typeof GenerateEmbedUrlForRegisteredUserWithIdentityRequest.Type;

export const CreateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSourceId: Schema_String,
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Type: DataSourceType,
    DataSourceParameters: optionalKey(
      optionalRestJsonMember(DataSourceParameters),
    ),
    Credentials: optionalKey(optionalRestJsonMember(DataSourceCredentials)),
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(isMinLength(1), isMaxLength(64)),
      ),
    ),
    VpcConnectionProperties: optionalKey(
      optionalRestJsonMember(VpcConnectionProperties),
    ),
    SslProperties: optionalKey(optionalRestJsonMember(SslProperties)),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    FolderArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
  }),
);

export type CreateDataSourceRequest = typeof CreateDataSourceRequest.Type;

export const UpdateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSourceId: Schema_String,
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    DataSourceParameters: optionalKey(
      optionalRestJsonMember(DataSourceParameters),
    ),
    Credentials: optionalKey(optionalRestJsonMember(DataSourceCredentials)),
    VpcConnectionProperties: optionalKey(
      optionalRestJsonMember(VpcConnectionProperties),
    ),
    SslProperties: optionalKey(optionalRestJsonMember(SslProperties)),
  }),
);

export type UpdateDataSourceRequest = typeof UpdateDataSourceRequest.Type;

export const DescribeAccessControlApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: Schema_Number.check(Schema_isFinite()),
      RequestId: Schema_String,
      AccessControlApplication: AccessControlApplication,
    }),
  );

export type DescribeAccessControlApplicationResponse =
  typeof DescribeAccessControlApplicationResponse.Type;

export const CreateThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    BaseThemeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    Configuration: ThemeConfiguration,
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(isMinLength(1), isMaxLength(64)),
      ),
    ),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateThemeRequest = typeof CreateThemeRequest.Type;

export const UpdateThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    ThemeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    BaseThemeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VersionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    Configuration: optionalKey(optionalRestJsonMember(ThemeConfiguration)),
  }),
);

export type UpdateThemeRequest = typeof UpdateThemeRequest.Type;

export const DescribeDashboardSnapshotJobResultResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      JobStatus: optionalKey(optionalRestJsonMember(SnapshotJobStatus)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Result: optionalKey(optionalRestJsonMember(SnapshotJobResult)),
      ErrorInfo: optionalKey(optionalRestJsonMember(SnapshotJobErrorInfo)),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeDashboardSnapshotJobResultResponse =
  typeof DescribeDashboardSnapshotJobResultResponse.Type;

export const CreateBrandRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    BrandId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    BrandDefinition: optionalKey(optionalRestJsonMember(BrandDefinition)),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateBrandRequest = typeof CreateBrandRequest.Type;

export const UpdateBrandRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    BrandId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    BrandDefinition: optionalKey(optionalRestJsonMember(BrandDefinition)),
  }),
);

export type UpdateBrandRequest = typeof UpdateBrandRequest.Type;

export const CreateBrandResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    BrandDetail: optionalKey(optionalRestJsonMember(BrandDetail)),
    BrandDefinition: optionalKey(optionalRestJsonMember(BrandDefinition)),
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
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Topic: TopicDetails,
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    FolderArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    CustomInstructions: optionalKey(optionalRestJsonMember(CustomInstructions)),
  }),
);

export type CreateTopicRequest = typeof CreateTopicRequest.Type;

export const DescribeTopicResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    TopicId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Topic: optionalKey(optionalRestJsonMember(TopicDetails)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    CustomInstructions: optionalKey(optionalRestJsonMember(CustomInstructions)),
  }),
);

export type DescribeTopicResponse = typeof DescribeTopicResponse.Type;

export const UpdateTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TopicId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Topic: TopicDetails,
    CustomInstructions: optionalKey(optionalRestJsonMember(CustomInstructions)),
  }),
);

export type UpdateTopicRequest = typeof UpdateTopicRequest.Type;

export const DescribeActionConnectorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ActionConnector: optionalKey(optionalRestJsonMember(ActionConnector)),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeActionConnectorResponse =
  typeof DescribeActionConnectorResponse.Type;

export const DescribeAssetBundleImportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobStatus: optionalKey(
        optionalRestJsonMember(AssetBundleImportJobStatus),
      ),
      Errors: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleImportJobError)),
      ),
      RollbackErrors: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleImportJobError)),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AssetBundleImportJobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      AwsAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      AssetBundleImportSource: optionalKey(
        optionalRestJsonMember(AssetBundleImportSourceDescription),
      ),
      OverrideParameters: optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideParameters),
      ),
      FailureAction: optionalKey(
        optionalRestJsonMember(AssetBundleImportFailureAction),
      ),
      RequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      OverridePermissions: optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverridePermissions),
      ),
      OverrideTags: optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideTags),
      ),
      OverrideValidationStrategy: optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideValidationStrategy),
      ),
      Warnings: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetBundleImportJobWarning)),
      ),
    }),
  );

export type DescribeAssetBundleImportJobResponse =
  typeof DescribeAssetBundleImportJobResponse.Type;

export const StartAssetBundleImportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      AssetBundleImportJobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      AssetBundleImportSource: AssetBundleImportSource,
      OverrideParameters: optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideParameters),
      ),
      FailureAction: optionalKey(
        optionalRestJsonMember(AssetBundleImportFailureAction),
      ),
      OverridePermissions: optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverridePermissions),
      ),
      OverrideTags: optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideTags),
      ),
      OverrideValidationStrategy: optionalKey(
        optionalRestJsonMember(AssetBundleImportJobOverrideValidationStrategy),
      ),
    }),
  );

export type StartAssetBundleImportJobRequest =
  typeof StartAssetBundleImportJobRequest.Type;

export const DescribeThemeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Theme: optionalKey(optionalRestJsonMember(Theme)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeThemeResponse = typeof DescribeThemeResponse.Type;

export const CreateDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSetId: Schema_String,
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    PhysicalTableMap: PhysicalTableMap,
    LogicalTableMap: optionalKey(optionalRestJsonMember(LogicalTableMap)),
    ImportMode: DataSetImportMode,
    ColumnGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnGroup).check(isMinLength(1), isMaxLength(8)),
      ),
    ),
    FieldFolders: optionalKey(optionalRestJsonMember(FieldFolderMap)),
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(isMinLength(1), isMaxLength(64)),
      ),
    ),
    RowLevelPermissionDataSet: optionalKey(
      optionalRestJsonMember(RowLevelPermissionDataSet),
    ),
    RowLevelPermissionTagConfiguration: optionalKey(
      optionalRestJsonMember(RowLevelPermissionTagConfiguration),
    ),
    ColumnLevelPermissionRules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnLevelPermissionRule).check(isMinLength(1)),
      ),
    ),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    DataSetUsageConfiguration: optionalKey(
      optionalRestJsonMember(DataSetUsageConfiguration),
    ),
    DatasetParameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatasetParameter).check(isMinLength(1), isMaxLength(32)),
      ),
    ),
    FolderArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    PerformanceConfiguration: optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
    UseAs: optionalKey(optionalRestJsonMember(DataSetUseAs)),
    DataPrepConfiguration: optionalKey(
      optionalRestJsonMember(DataPrepConfiguration),
    ),
    SemanticModelConfiguration: optionalKey(
      optionalRestJsonMember(SemanticModelConfiguration),
    ),
    UnmaterializedCalculatedColumns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(UnmaterializedCalculatedColumn).check(
          isMinLength(0),
          isMaxLength(512),
        ),
      ),
    ),
  }),
);

export type CreateDataSetRequest = typeof CreateDataSetRequest.Type;

export const UpdateDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DataSetId: Schema_String,
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    PhysicalTableMap: PhysicalTableMap,
    LogicalTableMap: optionalKey(optionalRestJsonMember(LogicalTableMap)),
    ImportMode: DataSetImportMode,
    ColumnGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnGroup).check(isMinLength(1), isMaxLength(8)),
      ),
    ),
    FieldFolders: optionalKey(optionalRestJsonMember(FieldFolderMap)),
    RowLevelPermissionDataSet: optionalKey(
      optionalRestJsonMember(RowLevelPermissionDataSet),
    ),
    RowLevelPermissionTagConfiguration: optionalKey(
      optionalRestJsonMember(RowLevelPermissionTagConfiguration),
    ),
    ColumnLevelPermissionRules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnLevelPermissionRule).check(isMinLength(1)),
      ),
    ),
    DataSetUsageConfiguration: optionalKey(
      optionalRestJsonMember(DataSetUsageConfiguration),
    ),
    DatasetParameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatasetParameter).check(isMinLength(1), isMaxLength(32)),
      ),
    ),
    PerformanceConfiguration: optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
    DataPrepConfiguration: optionalKey(
      optionalRestJsonMember(DataPrepConfiguration),
    ),
    SemanticModelConfiguration: optionalKey(
      optionalRestJsonMember(SemanticModelConfiguration),
    ),
    UnmaterializedCalculatedColumns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(UnmaterializedCalculatedColumn).check(
          isMinLength(0),
          isMaxLength(512),
        ),
      ),
    ),
  }),
);

export type UpdateDataSetRequest = typeof UpdateDataSetRequest.Type;

export const BatchCreateTopicReviewedAnswerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      TopicId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      Answers: Schema_Array(CreateTopicReviewedAnswer).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
  );

export type BatchCreateTopicReviewedAnswerRequest =
  typeof BatchCreateTopicReviewedAnswerRequest.Type;

export const ListTopicReviewedAnswersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      TopicArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Answers: optionalKey(
        optionalRestJsonMember(Schema_Array(TopicReviewedAnswer)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTopicReviewedAnswersResponse =
  typeof ListTopicReviewedAnswersResponse.Type;

export const DescribeDataSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSet: optionalKey(optionalRestJsonMember(DataSet)),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DescribeDataSetResponse = typeof DescribeDataSetResponse.Type;

export const DescribeAnalysisResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Analysis: optionalKey(optionalRestJsonMember(Analysis)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeAnalysisResponse = typeof DescribeAnalysisResponse.Type;

export const DescribeDashboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Dashboard: optionalKey(optionalRestJsonMember(Dashboard)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeDashboardResponse = typeof DescribeDashboardResponse.Type;

export const DescribeTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Template: optionalKey(optionalRestJsonMember(Template)),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeTemplateResponse = typeof DescribeTemplateResponse.Type;

export const CreateAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    Parameters: optionalKey(optionalRestJsonMember(Parameters)),
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(isMinLength(1), isMaxLength(64)),
      ),
    ),
    SourceEntity: optionalKey(optionalRestJsonMember(AnalysisSourceEntity)),
    ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    Definition: optionalKey(optionalRestJsonMember(AnalysisDefinition)),
    ValidationStrategy: optionalKey(optionalRestJsonMember(ValidationStrategy)),
    FolderArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
  }),
);

export type CreateAnalysisRequest = typeof CreateAnalysisRequest.Type;

export const DescribeAnalysisDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AnalysisId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      Errors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalysisError).check(isMinLength(1)),
        ),
      ),
      ResourceStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
      ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Definition: optionalKey(optionalRestJsonMember(AnalysisDefinition)),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAnalysisDefinitionResponse =
  typeof DescribeAnalysisDefinitionResponse.Type;

export const UpdateAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    AnalysisId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    Parameters: optionalKey(optionalRestJsonMember(Parameters)),
    SourceEntity: optionalKey(optionalRestJsonMember(AnalysisSourceEntity)),
    ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Definition: optionalKey(optionalRestJsonMember(AnalysisDefinition)),
    ValidationStrategy: optionalKey(optionalRestJsonMember(ValidationStrategy)),
  }),
);

export type UpdateAnalysisRequest = typeof UpdateAnalysisRequest.Type;

export const CreateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DashboardId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    Parameters: optionalKey(optionalRestJsonMember(Parameters)),
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(isMinLength(1), isMaxLength(64)),
      ),
    ),
    SourceEntity: optionalKey(optionalRestJsonMember(DashboardSourceEntity)),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    VersionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    DashboardPublishOptions: optionalKey(
      optionalRestJsonMember(DashboardPublishOptions),
    ),
    ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Definition: optionalKey(optionalRestJsonMember(DashboardVersionDefinition)),
    ValidationStrategy: optionalKey(optionalRestJsonMember(ValidationStrategy)),
    FolderArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    LinkSharingConfiguration: optionalKey(
      optionalRestJsonMember(LinkSharingConfiguration),
    ),
    LinkEntities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_20,
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
  }),
);

export type CreateDashboardRequest = typeof CreateDashboardRequest.Type;

export const DescribeDashboardDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DashboardId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Errors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashboardError).check(isMinLength(1)),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      ResourceStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
      ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Definition: optionalKey(
        optionalRestJsonMember(DashboardVersionDefinition),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      DashboardPublishOptions: optionalKey(
        optionalRestJsonMember(DashboardPublishOptions),
      ),
    }),
  );

export type DescribeDashboardDefinitionResponse =
  typeof DescribeDashboardDefinitionResponse.Type;

export const UpdateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    DashboardId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    SourceEntity: optionalKey(optionalRestJsonMember(DashboardSourceEntity)),
    Parameters: optionalKey(optionalRestJsonMember(Parameters)),
    VersionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    DashboardPublishOptions: optionalKey(
      optionalRestJsonMember(DashboardPublishOptions),
    ),
    ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Definition: optionalKey(optionalRestJsonMember(DashboardVersionDefinition)),
    ValidationStrategy: optionalKey(optionalRestJsonMember(ValidationStrategy)),
  }),
);

export type UpdateDashboardRequest = typeof UpdateDashboardRequest.Type;

export const CreateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourcePermission).check(isMinLength(1), isMaxLength(64)),
      ),
    ),
    SourceEntity: optionalKey(optionalRestJsonMember(TemplateSourceEntity)),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    VersionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    Definition: optionalKey(optionalRestJsonMember(TemplateVersionDefinition)),
    ValidationStrategy: optionalKey(optionalRestJsonMember(ValidationStrategy)),
  }),
);

export type CreateTemplateRequest = typeof CreateTemplateRequest.Type;

export const DescribeTemplateDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      TemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Errors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateError).check(isMinLength(1)),
        ),
      ),
      ResourceStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
      ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Definition: optionalKey(
        optionalRestJsonMember(TemplateVersionDefinition),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      RequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTemplateDefinitionResponse =
  typeof DescribeTemplateDefinitionResponse.Type;

export const UpdateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    TemplateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    SourceEntity: optionalKey(optionalRestJsonMember(TemplateSourceEntity)),
    VersionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    Definition: optionalKey(optionalRestJsonMember(TemplateVersionDefinition)),
    ValidationStrategy: optionalKey(optionalRestJsonMember(ValidationStrategy)),
  }),
);

export type UpdateTemplateRequest = typeof UpdateTemplateRequest.Type;
