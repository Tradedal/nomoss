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
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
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
} from "./schemaPatterns.js";
import {
  AccountDetails,
  AccountFreeTrialStatus,
  ActionTarget,
  AdminAccount,
  AggregatorV2,
  AssociationFilters,
  AssociationType,
  AutoDeploymentMode,
  AutoEnableStandards,
  AutomationRulesAction,
  AutomationRulesActionV2,
  AutomationRulesConfig,
  AutomationRulesFindingFilters,
  AutomationRulesMetadata,
  AutomationRulesMetadataV2,
  AwsSecurityFinding,
  AwsSecurityFindingFilters,
  AwsSecurityFindingIdentifier,
  BatchUpdateFindingsUnprocessedFinding,
  BatchUpdateFindingsV2ProcessedFinding,
  BatchUpdateFindingsV2UnprocessedFinding,
  ConfigurationPolicyAssociation,
  ConfigurationPolicyAssociationStatus,
  ConfigurationPolicyAssociationSummary,
  ConfigurationPolicySummary,
  ConnectorProviderName,
  ConnectorStatus,
  ConnectorSummary,
  ControlFindingGenerator,
  ControlStatus,
  Criteria,
  CspmConnectorProviderName,
  CspmConnectorStatus,
  CspmConnectorSummary,
  CspmEnablementStatus,
  CspmHealthCheck,
  CspmProviderConfiguration,
  CspmProviderDetail,
  CspmProviderUpdateConfiguration,
  DeploymentParameter,
  DeploymentStatus,
  DeploymentTargets,
  EnablementStatus,
  EncryptionKeyType,
  ExportDataType,
  ExportDestination,
  ExportFailureCode,
  ExportOutput,
  ExportScopes,
  ExportStatus,
  ExportSummary,
  ExposureFinding,
  FeatureName,
  Features,
  FieldMap,
  FindingAggregator,
  FindingHistoryRecord,
  FindingScopes,
  FindingsTrendsFilters,
  FreeTrialStatusValue,
  GranularityField,
  GroupByResult,
  GroupByRule,
  GuidanceFormat,
  HealthCheck,
  ImportFindingsError,
  Insight,
  InsightResults,
  Invitation,
  Member,
  NoteUpdate,
  OcsfFindingFilters,
  OcsfFindingIdentifier,
  OrganizationConfiguration,
  Parameters,
  Policy,
  Product,
  ProductV2,
  ProviderConfiguration,
  ProviderDeploymentSummary,
  ProviderDetail,
  ProviderParameter,
  ProviderTenantSummary,
  ProviderUpdateConfiguration,
  ProvisioningStatus,
  RecommendationError,
  RecommendationStatus,
  RecommendationStep,
  RecommendationType,
  RecordState,
  RelatedFinding,
  RemediationFilters,
  RemediationResource,
  RemediationTrait,
  RemediationV2Item,
  ResourceGroupByRule,
  ResourceResult,
  ResourceScopes,
  ResourcesFilters,
  ResourcesTrendsFilters,
  ResourcesTrendsMetricsResult,
  Result,
  RuleStatus,
  RuleStatusV2,
  SecurityControl,
  SecurityControlDefinition,
  SecurityControlsProvider,
  SecurityHubFeature,
  SecurityHubPlan,
  SeverityUpdate,
  SoftwareFilters,
  SoftwareGroupByRule,
  SoftwareResourceResult,
  SoftwareResult,
  SoftwareScopes,
  SortCriterion,
  SortOrder,
  Standard,
  StandardsControl,
  StandardsControlAssociationDetail,
  StandardsControlAssociationId,
  StandardsControlAssociationSummary,
  StandardsControlAssociationUpdate,
  StandardsProvider,
  StandardsSubscription,
  StandardsSubscriptionRequest,
  TagMap,
  Target,
  TargetType,
  TenantDataItem,
  TenantStatus,
  TicketCreationMode,
  TrendsMetricsResult,
  UnprocessedAutomationRule,
  UnprocessedConfigurationPolicyAssociation,
  UnprocessedSecurityControl,
  UnprocessedStandardsControlAssociation,
  UnprocessedStandardsControlAssociationUpdate,
  UpdateAutomationRulesRequestItem,
  VerificationState,
  WorkflowUpdate,
} from "./schemas-models.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const AcceptAdministratorInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AdministratorId: Schema_String.check(schemaPattern),
      InvitationId: Schema_String.check(schemaPattern),
    }),
  );

export type AcceptAdministratorInvitationRequest =
  typeof AcceptAdministratorInvitationRequest.Type;

export const InternalException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Code: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type InternalException = typeof InternalException.Type;

export const InvalidAccessException = InternalException;

export type InvalidAccessException = typeof InvalidAccessException.Type;

export const InvalidInputException = InternalException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const LimitExceededException = InternalException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceNotFoundException = InternalException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const AcceptInvitationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MasterId: Schema_String.check(schemaPattern),
    InvitationId: Schema_String.check(schemaPattern),
  }),
);

export type AcceptInvitationRequest = typeof AcceptInvitationRequest.Type;

export const BatchDeleteAutomationRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomationRulesArns: Schema_Array(
        Schema_String.check(schemaPattern),
      ).check(isMinLength(1), isMaxLength(100)),
    }),
  );

export type BatchDeleteAutomationRulesRequest =
  typeof BatchDeleteAutomationRulesRequest.Type;

export const BatchDisableStandardsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StandardsSubscriptionArns: Schema_Array(
        Schema_String.check(schemaPattern),
      ).check(isMinLength(1), isMaxLength(25)),
    }),
);

export type BatchDisableStandardsRequest =
  typeof BatchDisableStandardsRequest.Type;

export const AccessDeniedException = InternalException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BatchGetAutomationRulesRequest = BatchDeleteAutomationRulesRequest;

export type BatchGetAutomationRulesRequest =
  typeof BatchGetAutomationRulesRequest.Type;

export const BatchGetSecurityControlsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecurityControlIds: Schema_Array(Schema_String.check(schemaPattern)),
    }),
);

export type BatchGetSecurityControlsRequest =
  typeof BatchGetSecurityControlsRequest.Type;

export const ConflictException = InternalException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = InternalException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = InternalException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = InternalException;

export type ValidationException = typeof ValidationException.Type;

export const CancelExportJobV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportJobId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type CancelExportJobV2Request = typeof CancelExportJobV2Request.Type;

export const CreateActionTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern),
    Description: Schema_String.check(schemaPattern),
    Id: Schema_String.check(schemaPattern),
  }),
);

export type CreateActionTargetRequest = typeof CreateActionTargetRequest.Type;

export const CreateActionTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ActionTargetArn: Schema_String.check(schemaPattern),
    }),
  );

export type CreateActionTargetResponseContent =
  typeof CreateActionTargetResponseContent.Type;

export const ResourceConflictException = InternalException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const CreateAggregatorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregatorV2Arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AggregationRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegionLinkingMode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LinkedRegions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }),
  );

export type CreateAggregatorV2ResponseContent =
  typeof CreateAggregatorV2ResponseContent.Type;

export const ServiceQuotaExceededException = InternalException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateAutomationRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CreateAutomationRuleResponseContent =
  typeof CreateAutomationRuleResponseContent.Type;

export const CreateAutomationRuleV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CreateAutomationRuleV2ResponseContent =
  typeof CreateAutomationRuleV2ResponseContent.Type;

export const CreateFindingAggregatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegionLinkingMode: Schema_String.check(schemaPattern),
      Regions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }),
);

export type CreateFindingAggregatorRequest =
  typeof CreateFindingAggregatorRequest.Type;

export const CreateFindingAggregatorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FindingAggregatorArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      FindingAggregationRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegionLinkingMode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Regions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }),
  );

export type CreateFindingAggregatorResponseContent =
  typeof CreateFindingAggregatorResponseContent.Type;

export const CreateInsightResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InsightArn: Schema_String.check(schemaPattern),
    }),
);

export type CreateInsightResponseContent =
  typeof CreateInsightResponseContent.Type;

export const CreateTicketV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TicketId: Schema_String.check(schemaPattern),
      TicketSrcUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type CreateTicketV2ResponseContent =
  typeof CreateTicketV2ResponseContent.Type;

export const DeclineInvitationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountIds: Schema_Array(Schema_String.check(schemaPattern)),
  }),
);

export type DeclineInvitationsRequest = typeof DeclineInvitationsRequest.Type;

export const DeleteActionTargetRequest = CreateActionTargetResponseContent;

export type DeleteActionTargetRequest = typeof DeleteActionTargetRequest.Type;

export const DeleteActionTargetResponseContent =
  CreateActionTargetResponseContent;

export type DeleteActionTargetResponseContent =
  typeof DeleteActionTargetResponseContent.Type;

export const DeleteAggregatorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AggregatorV2Arn: Schema_String.check(schemaPattern),
  }),
);

export type DeleteAggregatorV2Request = typeof DeleteAggregatorV2Request.Type;

export const DeleteAutomationRuleV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: Schema_String.check(schemaPattern),
    }),
);

export type DeleteAutomationRuleV2Request =
  typeof DeleteAutomationRuleV2Request.Type;

export const DeleteConfigurationPolicyRequest = DeleteAutomationRuleV2Request;

export type DeleteConfigurationPolicyRequest =
  typeof DeleteConfigurationPolicyRequest.Type;

export const DeleteConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteConnectorRequest = typeof DeleteConnectorRequest.Type;

export const DeleteConnectorV2Request = DeleteConnectorRequest;

export type DeleteConnectorV2Request = typeof DeleteConnectorV2Request.Type;

export const DeleteFindingAggregatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FindingAggregatorArn: Schema_String.check(schemaPattern),
    }),
);

export type DeleteFindingAggregatorRequest =
  typeof DeleteFindingAggregatorRequest.Type;

export const DeleteInsightRequest = CreateInsightResponseContent;

export type DeleteInsightRequest = typeof DeleteInsightRequest.Type;

export const DeleteInsightResponseContent = CreateInsightResponseContent;

export type DeleteInsightResponseContent =
  typeof DeleteInsightResponseContent.Type;

export const DeleteInvitationsRequest = DeclineInvitationsRequest;

export type DeleteInvitationsRequest = typeof DeleteInvitationsRequest.Type;

export const DeleteMembersRequest = DeclineInvitationsRequest;

export type DeleteMembersRequest = typeof DeleteMembersRequest.Type;

export const DeleteProviderDeploymentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeploymentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type DeleteProviderDeploymentRequest =
  typeof DeleteProviderDeploymentRequest.Type;

export const DeleteProviderTenantRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TenantId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type DeleteProviderTenantRequest =
  typeof DeleteProviderTenantRequest.Type;

export const DescribeActionTargetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ActionTargetArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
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
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type DescribeActionTargetsRequest =
  typeof DescribeActionTargetsRequest.Type;

export const DescribeHubRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type DescribeHubRequest = typeof DescribeHubRequest.Type;

export const DescribeOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequest.Type;

export const DescribeProductsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    ProductArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type DescribeProductsRequest = typeof DescribeProductsRequest.Type;

export const DescribeProductsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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

export type DescribeProductsV2Request = typeof DescribeProductsV2Request.Type;

export const DescribeSecurityHubV2Request =
  DescribeOrganizationConfigurationRequest;

export type DescribeSecurityHubV2Request =
  typeof DescribeSecurityHubV2Request.Type;

export const DescribeStandardsControlsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StandardsSubscriptionArn: Schema_String.check(schemaPattern),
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

export type DescribeStandardsControlsRequest =
  typeof DescribeStandardsControlsRequest.Type;

export const DisableImportFindingsForProductRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductSubscriptionArn: Schema_String.check(schemaPattern),
    }),
  );

export type DisableImportFindingsForProductRequest =
  typeof DisableImportFindingsForProductRequest.Type;

export const DisableSecurityHubRequest =
  DescribeOrganizationConfigurationRequest;

export type DisableSecurityHubRequest = typeof DisableSecurityHubRequest.Type;

export const DisableSecurityHubV2Request =
  DescribeOrganizationConfigurationRequest;

export type DisableSecurityHubV2Request =
  typeof DisableSecurityHubV2Request.Type;

export const DisassociateFromAdministratorAccountRequest =
  DescribeOrganizationConfigurationRequest;

export type DisassociateFromAdministratorAccountRequest =
  typeof DisassociateFromAdministratorAccountRequest.Type;

export const DisassociateFromMasterAccountRequest =
  DescribeOrganizationConfigurationRequest;

export type DisassociateFromMasterAccountRequest =
  typeof DisassociateFromMasterAccountRequest.Type;

export const DisassociateMembersRequest = DeclineInvitationsRequest;

export type DisassociateMembersRequest = typeof DisassociateMembersRequest.Type;

export const EnableImportFindingsForProductRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductArn: Schema_String.check(schemaPattern),
    }),
  );

export type EnableImportFindingsForProductRequest =
  typeof EnableImportFindingsForProductRequest.Type;

export const EnableImportFindingsForProductResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductSubscriptionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type EnableImportFindingsForProductResponseContent =
  typeof EnableImportFindingsForProductResponseContent.Type;

export const EnableSecurityHubV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HubV2Arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type EnableSecurityHubV2ResponseContent =
  typeof EnableSecurityHubV2ResponseContent.Type;

export const GenerateRecommendedPolicyV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetadataUid: Schema_String.check(schemaPattern),
    }),
  );

export type GenerateRecommendedPolicyV2Request =
  typeof GenerateRecommendedPolicyV2Request.Type;

export const GetAdministratorAccountRequest =
  DescribeOrganizationConfigurationRequest;

export type GetAdministratorAccountRequest =
  typeof GetAdministratorAccountRequest.Type;

export const GetAggregatorV2Request = DeleteAggregatorV2Request;

export type GetAggregatorV2Request = typeof GetAggregatorV2Request.Type;

export const GetAggregatorV2ResponseContent = CreateAggregatorV2ResponseContent;

export type GetAggregatorV2ResponseContent =
  typeof GetAggregatorV2ResponseContent.Type;

export const GetAutomationRuleV2Request = DeleteAutomationRuleV2Request;

export type GetAutomationRuleV2Request = typeof GetAutomationRuleV2Request.Type;

export const GetConfigurationPolicyRequest = DeleteAutomationRuleV2Request;

export type GetConfigurationPolicyRequest =
  typeof GetConfigurationPolicyRequest.Type;

export const GetConnectorRequest = DeleteConnectorRequest;

export type GetConnectorRequest = typeof GetConnectorRequest.Type;

export const GetConnectorV2Request = DeleteConnectorRequest;

export type GetConnectorV2Request = typeof GetConnectorV2Request.Type;

export const GetExportJobV2Request = CancelExportJobV2Request;

export type GetExportJobV2Request = typeof GetExportJobV2Request.Type;

export const GetFindingAggregatorRequest = DeleteFindingAggregatorRequest;

export type GetFindingAggregatorRequest =
  typeof GetFindingAggregatorRequest.Type;

export const GetFindingAggregatorResponseContent =
  CreateFindingAggregatorResponseContent;

export type GetFindingAggregatorResponseContent =
  typeof GetFindingAggregatorResponseContent.Type;

export const OrganizationalUnitNotFoundException = InternalException;

export type OrganizationalUnitNotFoundException =
  typeof OrganizationalUnitNotFoundException.Type;

export const OrganizationNotFoundException = InternalException;

export type OrganizationNotFoundException =
  typeof OrganizationNotFoundException.Type;

export const GetFindingsV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Findings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Json.annotate({ expected: "JSON value" })),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetFindingsV2ResponseContent =
  typeof GetFindingsV2ResponseContent.Type;

export const GetInsightResultsRequest = CreateInsightResponseContent;

export type GetInsightResultsRequest = typeof GetInsightResultsRequest.Type;

export const GetInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InsightArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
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

export type GetInsightsRequest = typeof GetInsightsRequest.Type;

export const GetInvitationsCountRequest =
  DescribeOrganizationConfigurationRequest;

export type GetInvitationsCountRequest = typeof GetInvitationsCountRequest.Type;

export const GetInvitationsCountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InvitationsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetInvitationsCountResponseContent =
  typeof GetInvitationsCountResponseContent.Type;

export const GetMasterAccountRequest = DescribeOrganizationConfigurationRequest;

export type GetMasterAccountRequest = typeof GetMasterAccountRequest.Type;

export const GetMembersRequest = DeclineInvitationsRequest;

export type GetMembersRequest = typeof GetMembersRequest.Type;

export const GetProviderDeploymentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeploymentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
    }),
);

export type GetProviderDeploymentRequest =
  typeof GetProviderDeploymentRequest.Type;

export const GetProviderTenantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
  }),
);

export type GetProviderTenantRequest = typeof GetProviderTenantRequest.Type;

export const GetRecommendedPolicyV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetadataUid: Schema_String.check(schemaPattern),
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

export type GetRecommendedPolicyV2Request =
  typeof GetRecommendedPolicyV2Request.Type;

export const GetSecurityControlDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityControlId: Schema_String.check(schemaPattern),
    }),
  );

export type GetSecurityControlDefinitionRequest =
  typeof GetSecurityControlDefinitionRequest.Type;

export const InviteMembersRequest = DeclineInvitationsRequest;

export type InviteMembersRequest = typeof InviteMembersRequest.Type;

export const ListAggregatorsV2Request = DescribeProductsV2Request;

export type ListAggregatorsV2Request = typeof ListAggregatorsV2Request.Type;

export const ListAutomationRulesRequest = DescribeProductsV2Request;

export type ListAutomationRulesRequest = typeof ListAutomationRulesRequest.Type;

export const ListAutomationRulesV2Request = DescribeProductsV2Request;

export type ListAutomationRulesV2Request =
  typeof ListAutomationRulesV2Request.Type;

export const ListConfigurationPoliciesRequest = DescribeProductsV2Request;

export type ListConfigurationPoliciesRequest =
  typeof ListConfigurationPoliciesRequest.Type;

export const ListEnabledProductsForImportRequest = DescribeProductsV2Request;

export type ListEnabledProductsForImportRequest =
  typeof ListEnabledProductsForImportRequest.Type;

export const ListEnabledProductsForImportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductSubscriptions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEnabledProductsForImportResponseContent =
  typeof ListEnabledProductsForImportResponseContent.Type;

export const ListExposuresByRemediationV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TargetUid: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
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

export type ListExposuresByRemediationV2Request =
  typeof ListExposuresByRemediationV2Request.Type;

export const ListFindingAggregatorsRequest = DescribeProductsV2Request;

export type ListFindingAggregatorsRequest =
  typeof ListFindingAggregatorsRequest.Type;

export const ListInvitationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListInvitationsRequest = typeof ListInvitationsRequest.Type;

export const ListMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OnlyAssociated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMembersRequest = typeof ListMembersRequest.Type;

export const ListProviderDeploymentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TenantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_4,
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

export type ListProviderDeploymentsRequest =
  typeof ListProviderDeploymentsRequest.Type;

export const ListProviderTenantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_6,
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

export type ListProviderTenantsRequest = typeof ListProviderTenantsRequest.Type;

export const ListStandardsControlAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityControlId: Schema_String.check(schemaPattern),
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

export type ListStandardsControlAssociationsRequest =
  typeof ListStandardsControlAssociationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern_9),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutProviderParametersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MessageId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_10,
      ),
      Error: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type PutProviderParametersResponseContent =
  typeof PutProviderParametersResponseContent.Type;

export const RegisterConnectorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AuthCode: Schema_String.check(schemaPattern),
    AuthState: Schema_String.check(schemaPattern),
  }),
);

export type RegisterConnectorV2Request = typeof RegisterConnectorV2Request.Type;

export const RegisterConnectorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectorArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConnectorId: Schema_String.check(schemaPattern),
    }),
  );

export type RegisterConnectorV2ResponseContent =
  typeof RegisterConnectorV2ResponseContent.Type;

export const StartExportJobV2ResponseContent = CancelExportJobV2Request;

export type StartExportJobV2ResponseContent =
  typeof StartExportJobV2ResponseContent.Type;

export const StartProviderDeploymentRequest = DeleteProviderDeploymentRequest;

export type StartProviderDeploymentRequest =
  typeof StartProviderDeploymentRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern_9),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateActionTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionTargetArn: Schema_String.check(schemaPattern),
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Description: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type UpdateActionTargetRequest = typeof UpdateActionTargetRequest.Type;

export const UpdateAggregatorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AggregatorV2Arn: Schema_String.check(schemaPattern),
    RegionLinkingMode: Schema_String.check(schemaPattern),
    LinkedRegions: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }),
);

export type UpdateAggregatorV2Request = typeof UpdateAggregatorV2Request.Type;

export const UpdateAggregatorV2ResponseContent =
  CreateAggregatorV2ResponseContent;

export type UpdateAggregatorV2ResponseContent =
  typeof UpdateAggregatorV2ResponseContent.Type;

export const UpdateFindingAggregatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FindingAggregatorArn: Schema_String.check(schemaPattern),
      RegionLinkingMode: Schema_String.check(schemaPattern),
      Regions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }),
);

export type UpdateFindingAggregatorRequest =
  typeof UpdateFindingAggregatorRequest.Type;

export const UpdateFindingAggregatorResponseContent =
  CreateFindingAggregatorResponseContent;

export type UpdateFindingAggregatorResponseContent =
  typeof UpdateFindingAggregatorResponseContent.Type;

export const ResourceInUseException = InternalException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const UpdateSecurityHubV2ResponseContent =
  EnableSecurityHubV2ResponseContent;

export type UpdateSecurityHubV2ResponseContent =
  typeof UpdateSecurityHubV2ResponseContent.Type;

export const BatchDeleteAutomationRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcessedAutomationRules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)).check(
            isMinLength(1),
            isMaxLength(100),
          ),
        ),
      ),
      UnprocessedAutomationRules: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAutomationRule)),
      ),
    }),
  );

export type BatchDeleteAutomationRulesResponseContent =
  typeof BatchDeleteAutomationRulesResponseContent.Type;

export const BatchUpdateAutomationRulesResponseContent =
  BatchDeleteAutomationRulesResponseContent;

export type BatchUpdateAutomationRulesResponseContent =
  typeof BatchUpdateAutomationRulesResponseContent.Type;

export const BatchGetStandardsControlAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StandardsControlAssociationIds: Schema_Array(
        StandardsControlAssociationId,
      ),
    }),
  );

export type BatchGetStandardsControlAssociationsRequest =
  typeof BatchGetStandardsControlAssociationsRequest.Type;

export const BatchImportFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FailedCount: Schema_Number.check(Schema_isFinite()),
      SuccessCount: Schema_Number.check(Schema_isFinite()),
      FailedFindings: optionalKey(
        optionalRestJsonMember(Schema_Array(ImportFindingsError)),
      ),
    }),
  );

export type BatchImportFindingsResponseContent =
  typeof BatchImportFindingsResponseContent.Type;

export const GetFindingHistoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FindingIdentifier: AwsSecurityFindingIdentifier,
    StartTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EndTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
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

export type GetFindingHistoryRequest = typeof GetFindingHistoryRequest.Type;

export const BatchUpdateFindingsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetadataUids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      FindingIdentifiers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OcsfFindingIdentifier).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      Comment: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SeverityId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      StatusId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type BatchUpdateFindingsV2Request =
  typeof BatchUpdateFindingsV2Request.Type;

export const CancelExportJobV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExportJobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Status: ExportStatus,
    }),
  );

export type CancelExportJobV2ResponseContent =
  typeof CancelExportJobV2ResponseContent.Type;

export const CreateAggregatorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionLinkingMode: Schema_String.check(schemaPattern),
    LinkedRegions: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateAggregatorV2Request = typeof CreateAggregatorV2Request.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern_9),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectorArn: Schema_String.check(schemaPattern),
      ConnectorId: Schema_String.check(schemaPattern),
      ConnectorStatus: optionalKey(optionalRestJsonMember(CspmConnectorStatus)),
      EnablementStatus: optionalKey(
        optionalRestJsonMember(CspmEnablementStatus),
      ),
    }),
);

export type CreateConnectorResponseContent =
  typeof CreateConnectorResponseContent.Type;

export const DeleteConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnablementStatus: optionalKey(
        optionalRestJsonMember(CspmEnablementStatus),
      ),
    }),
);

export type DeleteConnectorResponseContent =
  typeof DeleteConnectorResponseContent.Type;

export const UpdateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectorStatus: optionalKey(optionalRestJsonMember(CspmConnectorStatus)),
      EnablementStatus: optionalKey(
        optionalRestJsonMember(CspmEnablementStatus),
      ),
    }),
);

export type UpdateConnectorResponseContent =
  typeof UpdateConnectorResponseContent.Type;

export const CreateConnectorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectorArn: Schema_String.check(schemaPattern),
      ConnectorId: Schema_String.check(schemaPattern),
      AuthUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConnectorStatus: optionalKey(optionalRestJsonMember(ConnectorStatus)),
      EnablementStatus: optionalKey(optionalRestJsonMember(EnablementStatus)),
    }),
  );

export type CreateConnectorV2ResponseContent =
  typeof CreateConnectorV2ResponseContent.Type;

export const DeleteConnectorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnablementStatus: optionalKey(optionalRestJsonMember(EnablementStatus)),
    }),
  );

export type DeleteConnectorV2ResponseContent =
  typeof DeleteConnectorV2ResponseContent.Type;

export const UpdateConnectorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectorStatus: optionalKey(optionalRestJsonMember(ConnectorStatus)),
      EnablementStatus: optionalKey(optionalRestJsonMember(EnablementStatus)),
    }),
  );

export type UpdateConnectorV2ResponseContent =
  typeof UpdateConnectorV2ResponseContent.Type;

export const CreateMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountDetails: Schema_Array(AccountDetails).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }),
);

export type CreateMembersRequest = typeof CreateMembersRequest.Type;

export const CreateMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UnprocessedAccounts: optionalKey(
        optionalRestJsonMember(Schema_Array(Result)),
      ),
    }),
);

export type CreateMembersResponseContent =
  typeof CreateMembersResponseContent.Type;

export const DeclineInvitationsResponseContent = CreateMembersResponseContent;

export type DeclineInvitationsResponseContent =
  typeof DeclineInvitationsResponseContent.Type;

export const DeleteInvitationsResponseContent = CreateMembersResponseContent;

export type DeleteInvitationsResponseContent =
  typeof DeleteInvitationsResponseContent.Type;

export const DeleteMembersResponseContent = CreateMembersResponseContent;

export type DeleteMembersResponseContent =
  typeof DeleteMembersResponseContent.Type;

export const InviteMembersResponseContent = CreateMembersResponseContent;

export type InviteMembersResponseContent =
  typeof InviteMembersResponseContent.Type;

export const DeleteProviderDeploymentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeploymentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      DeploymentArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
      ),
      DeploymentStatus: DeploymentStatus,
      DeploymentStatusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type DeleteProviderDeploymentResponseContent =
  typeof DeleteProviderDeploymentResponseContent.Type;

export const CreateProviderTenantRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProductId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_6,
      ),
      TenantData: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TenantDataItem).check(isMinLength(0), isMaxLength(20)),
        ),
      ),
      KmsEncryptionKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      EncryptionKeyType: optionalKey(optionalRestJsonMember(EncryptionKeyType)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateProviderTenantRequest =
  typeof CreateProviderTenantRequest.Type;

export const UpdateProviderTenantRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TenantId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      KmsEncryptionKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      EncryptionKeyType: optionalKey(optionalRestJsonMember(EncryptionKeyType)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type UpdateProviderTenantRequest =
  typeof UpdateProviderTenantRequest.Type;

export const CreateProviderTenantResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TenantId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      TenantArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
      ),
      ProductId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_6,
      ),
      TenantData: Schema_Array(TenantDataItem).check(
        isMinLength(0),
        isMaxLength(20),
      ),
      EncryptionKeyType: EncryptionKeyType,
      KmsEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      TenantStatus: TenantStatus,
      TenantStatusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateProviderTenantResponseContent =
  typeof CreateProviderTenantResponseContent.Type;

export const DeleteProviderTenantResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TenantId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      TenantArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
      ),
      TenantStatus: TenantStatus,
      TenantStatusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type DeleteProviderTenantResponseContent =
  typeof DeleteProviderTenantResponseContent.Type;

export const GetProviderTenantResponseContent =
  CreateProviderTenantResponseContent;

export type GetProviderTenantResponseContent =
  typeof GetProviderTenantResponseContent.Type;

export const UpdateProviderTenantResponseContent =
  CreateProviderTenantResponseContent;

export type UpdateProviderTenantResponseContent =
  typeof UpdateProviderTenantResponseContent.Type;

export const CreateTicketV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorId: Schema_String.check(schemaPattern),
    FindingMetadataUid: Schema_String.check(schemaPattern),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
    Mode: optionalKey(optionalRestJsonMember(TicketCreationMode)),
  }),
);

export type CreateTicketV2Request = typeof CreateTicketV2Request.Type;

export const DescribeActionTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ActionTargets: Schema_Array(ActionTarget),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeActionTargetsResponseContent =
  typeof DescribeActionTargetsResponseContent.Type;

export const DescribeHubResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SubscribedAt: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AutoEnableControls: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ControlFindingGenerator: optionalKey(
      optionalRestJsonMember(ControlFindingGenerator),
    ),
  }),
);

export type DescribeHubResponseContent = typeof DescribeHubResponseContent.Type;

export const EnableSecurityHubRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    EnableDefaultStandards: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ControlFindingGenerator: optionalKey(
      optionalRestJsonMember(ControlFindingGenerator),
    ),
  }),
);

export type EnableSecurityHubRequest = typeof EnableSecurityHubRequest.Type;

export const UpdateSecurityHubConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoEnableControls: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ControlFindingGenerator: optionalKey(
        optionalRestJsonMember(ControlFindingGenerator),
      ),
    }),
  );

export type UpdateSecurityHubConfigurationRequest =
  typeof UpdateSecurityHubConfigurationRequest.Type;

export const EnableSecurityHubV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    SecurityHubPlan: optionalKey(optionalRestJsonMember(SecurityHubPlan)),
  }),
);

export type EnableSecurityHubV2Request = typeof EnableSecurityHubV2Request.Type;

export const UpdateSecurityHubV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecurityHubPlan: SecurityHubPlan,
  }),
);

export type UpdateSecurityHubV2Request = typeof UpdateSecurityHubV2Request.Type;

export const DescribeStandardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Providers: optionalKey(
      optionalRestJsonMember(Schema_Array(StandardsProvider)),
    ),
  }),
);

export type DescribeStandardsRequest = typeof DescribeStandardsRequest.Type;

export const GetEnabledStandardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StandardsSubscriptionArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          isMinLength(1),
          isMaxLength(25),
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
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    Providers: optionalKey(
      optionalRestJsonMember(Schema_Array(StandardsProvider)),
    ),
  }),
);

export type GetEnabledStandardsRequest = typeof GetEnabledStandardsRequest.Type;

export const DisableOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AdminAccountId: Schema_String.check(schemaPattern),
      Feature: optionalKey(optionalRestJsonMember(SecurityHubFeature)),
    }),
  );

export type DisableOrganizationAdminAccountRequest =
  typeof DisableOrganizationAdminAccountRequest.Type;

export const EnableOrganizationAdminAccountRequest =
  DisableOrganizationAdminAccountRequest;

export type EnableOrganizationAdminAccountRequest =
  typeof EnableOrganizationAdminAccountRequest.Type;

export const EnableOrganizationAdminAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AdminAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Feature: optionalKey(optionalRestJsonMember(SecurityHubFeature)),
    }),
  );

export type EnableOrganizationAdminAccountResponseContent =
  typeof EnableOrganizationAdminAccountResponseContent.Type;

export const ListOrganizationAdminAccountsRequest =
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
      Feature: optionalKey(optionalRestJsonMember(SecurityHubFeature)),
    }),
  );

export type ListOrganizationAdminAccountsRequest =
  typeof ListOrganizationAdminAccountsRequest.Type;

export const DisableSecurityHubFeatureV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FeatureName: FeatureName,
    }),
  );

export type DisableSecurityHubFeatureV2Request =
  typeof DisableSecurityHubFeatureV2Request.Type;

export const EnableSecurityHubFeatureV2Request =
  DisableSecurityHubFeatureV2Request;

export type EnableSecurityHubFeatureV2Request =
  typeof EnableSecurityHubFeatureV2Request.Type;

export const GetAdministratorAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Administrator: optionalKey(optionalRestJsonMember(Invitation)),
    }),
  );

export type GetAdministratorAccountResponseContent =
  typeof GetAdministratorAccountResponseContent.Type;

export const GetMasterAccountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Master: optionalKey(optionalRestJsonMember(Invitation)),
    }),
);

export type GetMasterAccountResponseContent =
  typeof GetMasterAccountResponseContent.Type;

export const ListInvitationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Invitations: optionalKey(
        optionalRestJsonMember(Schema_Array(Invitation)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type ListInvitationsResponseContent =
  typeof ListInvitationsResponseContent.Type;

export const GetConfigurationPolicyAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Target: Target,
    }),
  );

export type GetConfigurationPolicyAssociationRequest =
  typeof GetConfigurationPolicyAssociationRequest.Type;

export const StartConfigurationPolicyAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationPolicyIdentifier: Schema_String.check(schemaPattern),
      Target: Target,
    }),
  );

export type StartConfigurationPolicyAssociationRequest =
  typeof StartConfigurationPolicyAssociationRequest.Type;

export const StartConfigurationPolicyDisassociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Target: optionalKey(optionalRestJsonMember(Target)),
      ConfigurationPolicyIdentifier: Schema_String.check(schemaPattern),
    }),
  );

export type StartConfigurationPolicyDisassociationRequest =
  typeof StartConfigurationPolicyDisassociationRequest.Type;

export const GetConfigurationPolicyAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationPolicyId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TargetId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TargetType: optionalKey(optionalRestJsonMember(TargetType)),
      AssociationType: optionalKey(optionalRestJsonMember(AssociationType)),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      AssociationStatus: optionalKey(
        optionalRestJsonMember(ConfigurationPolicyAssociationStatus),
      ),
      AssociationStatusMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type GetConfigurationPolicyAssociationResponseContent =
  typeof GetConfigurationPolicyAssociationResponseContent.Type;

export const StartConfigurationPolicyAssociationResponseContent =
  GetConfigurationPolicyAssociationResponseContent;

export type StartConfigurationPolicyAssociationResponseContent =
  typeof StartConfigurationPolicyAssociationResponseContent.Type;

export const ListExportJobsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(ExportStatus)),
    DataType: optionalKey(optionalRestJsonMember(ExportDataType)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListExportJobsV2Request = typeof ListExportJobsV2Request.Type;

export const GetMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Members: optionalKey(optionalRestJsonMember(Schema_Array(Member))),
    UnprocessedAccounts: optionalKey(
      optionalRestJsonMember(Schema_Array(Result)),
    ),
  }),
);

export type GetMembersResponseContent = typeof GetMembersResponseContent.Type;

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Members: optionalKey(optionalRestJsonMember(Schema_Array(Member))),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type ListMembersResponseContent = typeof ListMembersResponseContent.Type;

export const GetSoftwareResourcesV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SoftwareResources: Schema_Array(SoftwareResourceResult),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetSoftwareResourcesV2ResponseContent =
  typeof GetSoftwareResourcesV2ResponseContent.Type;

export const GetSoftwareV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Software: Schema_Array(SoftwareResult),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetSoftwareV2ResponseContent =
  typeof GetSoftwareV2ResponseContent.Type;

export const ListAggregatorsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregatorsV2: optionalKey(
        optionalRestJsonMember(Schema_Array(AggregatorV2)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAggregatorsV2ResponseContent =
  typeof ListAggregatorsV2ResponseContent.Type;

export const ListConfigurationPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationPolicySummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationPolicySummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationPoliciesResponseContent =
  typeof ListConfigurationPoliciesResponseContent.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    ProviderName: optionalKey(
      optionalRestJsonMember(CspmConnectorProviderName),
    ),
    ConnectorStatus: optionalKey(optionalRestJsonMember(CspmConnectorStatus)),
    EnablementStatus: optionalKey(optionalRestJsonMember(CspmEnablementStatus)),
  }),
);

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListConnectorsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    ProviderName: optionalKey(optionalRestJsonMember(ConnectorProviderName)),
    ConnectorStatus: optionalKey(optionalRestJsonMember(ConnectorStatus)),
    EnablementStatus: optionalKey(optionalRestJsonMember(EnablementStatus)),
  }),
);

export type ListConnectorsV2Request = typeof ListConnectorsV2Request.Type;

export const ListFindingAggregatorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FindingAggregators: optionalKey(
        optionalRestJsonMember(Schema_Array(FindingAggregator)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFindingAggregatorsResponseContent =
  typeof ListFindingAggregatorsResponseContent.Type;

export const ListFreeTrialStatusesV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_8)).check(
            isMinLength(1),
            isMaxLength(50),
          ),
        ),
      ),
      Statuses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FreeTrialStatusValue).check(
            isMinLength(1),
            isMaxLength(10),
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

export type ListFreeTrialStatusesV2Request =
  typeof ListFreeTrialStatusesV2Request.Type;

export const ListSecurityControlDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StandardsArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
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
      Providers: optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityControlsProvider)),
      ),
    }),
  );

export type ListSecurityControlDefinitionsRequest =
  typeof ListSecurityControlDefinitionsRequest.Type;

export const PutProviderParametersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MessageId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_10,
      ),
      CustomerAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_8,
      ),
      ProvisioningStatus: ProvisioningStatus,
      FailedReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      ProviderParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProviderParameter).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type PutProviderParametersRequest =
  typeof PutProviderParametersRequest.Type;

export const UpdateStandardsControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StandardsControlArn: Schema_String.check(schemaPattern),
      ControlStatus: optionalKey(optionalRestJsonMember(ControlStatus)),
      DisabledReason: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type UpdateStandardsControlRequest =
  typeof UpdateStandardsControlRequest.Type;

export const BatchUpdateFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcessedFindings: Schema_Array(AwsSecurityFindingIdentifier),
      UnprocessedFindings: Schema_Array(BatchUpdateFindingsUnprocessedFinding),
    }),
  );

export type BatchUpdateFindingsResponseContent =
  typeof BatchUpdateFindingsResponseContent.Type;

export const ListAutomationRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomationRulesMetadata: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomationRulesMetadata)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAutomationRulesResponseContent =
  typeof ListAutomationRulesResponseContent.Type;

export const ListProviderDeploymentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProviderDeployments: Schema_Array(ProviderDeploymentSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProviderDeploymentsResponseContent =
  typeof ListProviderDeploymentsResponseContent.Type;

export const ListProviderTenantsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProviderTenants: Schema_Array(ProviderTenantSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProviderTenantsResponseContent =
  typeof ListProviderTenantsResponseContent.Type;

export const BatchGetConfigurationPolicyAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationPolicyAssociationIdentifiers: Schema_Array(
        ConfigurationPolicyAssociation,
      ),
    }),
  );

export type BatchGetConfigurationPolicyAssociationsRequest =
  typeof BatchGetConfigurationPolicyAssociationsRequest.Type;

export const ListConfigurationPolicyAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationPolicyAssociationSummaries: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ConfigurationPolicyAssociationSummary),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationPolicyAssociationsResponseContent =
  typeof ListConfigurationPolicyAssociationsResponseContent.Type;

export const ListConfigurationPolicyAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
      Filters: optionalKey(optionalRestJsonMember(AssociationFilters)),
    }),
  );

export type ListConfigurationPolicyAssociationsRequest =
  typeof ListConfigurationPolicyAssociationsRequest.Type;

export const BatchEnableStandardsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StandardsSubscriptionRequests: Schema_Array(
        StandardsSubscriptionRequest,
      ).check(isMinLength(1), isMaxLength(25)),
    }),
);

export type BatchEnableStandardsRequest =
  typeof BatchEnableStandardsRequest.Type;

export const DescribeStandardsControlsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Controls: optionalKey(
        optionalRestJsonMember(Schema_Array(StandardsControl)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeStandardsControlsResponseContent =
  typeof DescribeStandardsControlsResponseContent.Type;

export const BatchGetStandardsControlAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StandardsControlAssociationDetails: Schema_Array(
        StandardsControlAssociationDetail,
      ),
      UnprocessedAssociations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(UnprocessedStandardsControlAssociation),
        ),
      ),
    }),
  );

export type BatchGetStandardsControlAssociationsResponseContent =
  typeof BatchGetStandardsControlAssociationsResponseContent.Type;

export const BatchUpdateStandardsControlAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StandardsControlAssociationUpdates: Schema_Array(
        StandardsControlAssociationUpdate,
      ),
    }),
  );

export type BatchUpdateStandardsControlAssociationsRequest =
  typeof BatchUpdateStandardsControlAssociationsRequest.Type;

export const ListStandardsControlAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StandardsControlAssociationSummaries: Schema_Array(
        StandardsControlAssociationSummary,
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListStandardsControlAssociationsResponseContent =
  typeof ListStandardsControlAssociationsResponseContent.Type;

export const BatchUpdateFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FindingIdentifiers: Schema_Array(AwsSecurityFindingIdentifier),
    Note: optionalKey(optionalRestJsonMember(NoteUpdate)),
    Severity: optionalKey(optionalRestJsonMember(SeverityUpdate)),
    VerificationState: optionalKey(optionalRestJsonMember(VerificationState)),
    Confidence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    Criticality: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    Types: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    UserDefinedFields: optionalKey(optionalRestJsonMember(FieldMap)),
    Workflow: optionalKey(optionalRestJsonMember(WorkflowUpdate)),
    RelatedFindings: optionalKey(
      optionalRestJsonMember(Schema_Array(RelatedFinding)),
    ),
  }),
);

export type BatchUpdateFindingsRequest = typeof BatchUpdateFindingsRequest.Type;

export const BatchUpdateFindingsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcessedFindings: Schema_Array(BatchUpdateFindingsV2ProcessedFinding),
      UnprocessedFindings: Schema_Array(
        BatchUpdateFindingsV2UnprocessedFinding,
      ),
    }),
  );

export type BatchUpdateFindingsV2ResponseContent =
  typeof BatchUpdateFindingsV2ResponseContent.Type;

export const CreateProviderDeploymentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TenantId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      CapabilityId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      DeploymentTargets: DeploymentTargets,
      TargetRegions: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ).check(isMinLength(1), isMaxLength(50)),
      DeploymentParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentParameter).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      AutoDeploymentMode: optionalKey(
        optionalRestJsonMember(AutoDeploymentMode),
      ),
      InvokerRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
      ),
      CrossAccountRoleArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
          ).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateProviderDeploymentRequest =
  typeof CreateProviderDeploymentRequest.Type;

export const CreateProviderDeploymentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeploymentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      DeploymentArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
      ),
      TenantId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      ProductId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_6,
      ),
      CapabilityId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      CapabilityVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      DeploymentTargets: DeploymentTargets,
      TargetRegions: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ).check(isMinLength(1), isMaxLength(50)),
      DeploymentParameters: Schema_Array(DeploymentParameter).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      AutoDeploymentMode: AutoDeploymentMode,
      InvokerRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
      ),
      CrossAccountRoleArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
          ).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      DeploymentStatus: DeploymentStatus,
      DeploymentStatusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      DeploymentResourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      DeploymentRequestToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StartedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateProviderDeploymentResponseContent =
  typeof CreateProviderDeploymentResponseContent.Type;

export const GetProviderDeploymentResponseContent =
  CreateProviderDeploymentResponseContent;

export type GetProviderDeploymentResponseContent =
  typeof GetProviderDeploymentResponseContent.Type;

export const StartProviderDeploymentResponseContent =
  CreateProviderDeploymentResponseContent;

export type StartProviderDeploymentResponseContent =
  typeof StartProviderDeploymentResponseContent.Type;

export const UpdateProviderDeploymentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeploymentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      DeploymentTargets: optionalKey(optionalRestJsonMember(DeploymentTargets)),
      TargetRegions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      DeploymentParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentParameter).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      AutoDeploymentMode: optionalKey(
        optionalRestJsonMember(AutoDeploymentMode),
      ),
      InvokerRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      CrossAccountRoleArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
          ).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type UpdateProviderDeploymentRequest =
  typeof UpdateProviderDeploymentRequest.Type;

export const UpdateProviderDeploymentResponseContent =
  CreateProviderDeploymentResponseContent;

export type UpdateProviderDeploymentResponseContent =
  typeof UpdateProviderDeploymentResponseContent.Type;

export const DescribeOrganizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoEnable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      MemberAccountLimitReached: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      AutoEnableStandards: optionalKey(
        optionalRestJsonMember(AutoEnableStandards),
      ),
      OrganizationConfiguration: optionalKey(
        optionalRestJsonMember(OrganizationConfiguration),
      ),
    }),
  );

export type DescribeOrganizationConfigurationResponseContent =
  typeof DescribeOrganizationConfigurationResponseContent.Type;

export const UpdateOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoEnable: Schema_Boolean,
      AutoEnableStandards: optionalKey(
        optionalRestJsonMember(AutoEnableStandards),
      ),
      OrganizationConfiguration: optionalKey(
        optionalRestJsonMember(OrganizationConfiguration),
      ),
    }),
  );

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequest.Type;

export const DescribeProductsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Products: Schema_Array(Product),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeProductsResponseContent =
  typeof DescribeProductsResponseContent.Type;

export const DescribeProductsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductsV2: Schema_Array(ProductV2),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeProductsV2ResponseContent =
  typeof DescribeProductsV2ResponseContent.Type;

export const DescribeStandardsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Standards: optionalKey(optionalRestJsonMember(Schema_Array(Standard))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeStandardsResponseContent =
  typeof DescribeStandardsResponseContent.Type;

export const GetFindingStatisticsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupByResults: optionalKey(
        optionalRestJsonMember(Schema_Array(GroupByResult)),
      ),
    }),
  );

export type GetFindingStatisticsV2ResponseContent =
  typeof GetFindingStatisticsV2ResponseContent.Type;

export const GetResourcesStatisticsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupByResults: Schema_Array(GroupByResult),
    }),
  );

export type GetResourcesStatisticsV2ResponseContent =
  typeof GetResourcesStatisticsV2ResponseContent.Type;

export const GetSoftwareStatisticsV2ResponseContent =
  GetResourcesStatisticsV2ResponseContent;

export type GetSoftwareStatisticsV2ResponseContent =
  typeof GetSoftwareStatisticsV2ResponseContent.Type;

export const GetInsightResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InsightResults: InsightResults,
    }),
  );

export type GetInsightResultsResponseContent =
  typeof GetInsightResultsResponseContent.Type;

export const GetRecommendedPolicyV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RecommendationType: optionalKey(
        optionalRestJsonMember(RecommendationType),
      ),
      RecommendationSteps: optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationStep)),
      ),
      Error: optionalKey(optionalRestJsonMember(RecommendationError)),
      Status: optionalKey(optionalRestJsonMember(RecommendationStatus)),
      ResourceArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type GetRecommendedPolicyV2ResponseContent =
  typeof GetRecommendedPolicyV2ResponseContent.Type;

export const ListExposuresByRemediationV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(ExposureFinding).check(
        isMinLength(0),
        isMaxLength(1000),
      ),
      TargetUid: Schema_String.check(schemaPattern),
      Resource: RemediationResource,
      TotalCount: Schema_Number.check(Schema_isFinite()),
      Trait: RemediationTrait,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListExposuresByRemediationV2ResponseContent =
  typeof ListExposuresByRemediationV2ResponseContent.Type;

export const ListOrganizationAdminAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AdminAccounts: optionalKey(
        optionalRestJsonMember(Schema_Array(AdminAccount)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Feature: optionalKey(optionalRestJsonMember(SecurityHubFeature)),
    }),
  );

export type ListOrganizationAdminAccountsResponseContent =
  typeof ListOrganizationAdminAccountsResponseContent.Type;

export const BatchGetConfigurationPolicyAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationPolicyAssociations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ConfigurationPolicyAssociationSummary),
        ),
      ),
      UnprocessedConfigurationPolicyAssociations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(UnprocessedConfigurationPolicyAssociation),
        ),
      ),
    }),
  );

export type BatchGetConfigurationPolicyAssociationsResponseContent =
  typeof BatchGetConfigurationPolicyAssociationsResponseContent.Type;

export const BatchUpdateStandardsControlAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UnprocessedAssociationUpdates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(UnprocessedStandardsControlAssociationUpdate),
        ),
      ),
    }),
  );

export type BatchUpdateStandardsControlAssociationsResponseContent =
  typeof BatchUpdateStandardsControlAssociationsResponseContent.Type;

export const ListAutomationRulesV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Rules: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomationRulesMetadataV2)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAutomationRulesV2ResponseContent =
  typeof ListAutomationRulesV2ResponseContent.Type;

export const BatchDisableStandardsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StandardsSubscriptions: optionalKey(
        optionalRestJsonMember(Schema_Array(StandardsSubscription)),
      ),
    }),
  );

export type BatchDisableStandardsResponseContent =
  typeof BatchDisableStandardsResponseContent.Type;

export const BatchEnableStandardsResponseContent =
  BatchDisableStandardsResponseContent;

export type BatchEnableStandardsResponseContent =
  typeof BatchEnableStandardsResponseContent.Type;

export const GetEnabledStandardsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StandardsSubscriptions: optionalKey(
        optionalRestJsonMember(Schema_Array(StandardsSubscription)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetEnabledStandardsResponseContent =
  typeof GetEnabledStandardsResponseContent.Type;

export const DescribeSecurityHubV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HubV2Arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SubscribedAt: optionalKey(optionalRestJsonMember(Schema_String)),
      Features: optionalKey(optionalRestJsonMember(Features)),
      SecurityHubPlan: optionalKey(optionalRestJsonMember(SecurityHubPlan)),
    }),
  );

export type DescribeSecurityHubV2ResponseContent =
  typeof DescribeSecurityHubV2ResponseContent.Type;

export const GetFindingHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Records: optionalKey(
        optionalRestJsonMember(Schema_Array(FindingHistoryRecord)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFindingHistoryResponseContent =
  typeof GetFindingHistoryResponseContent.Type;

export const GetFindingsTrendsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Granularity: GranularityField,
      TrendsMetrics: Schema_Array(TrendsMetricsResult),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFindingsTrendsV2ResponseContent =
  typeof GetFindingsTrendsV2ResponseContent.Type;

export const GetResourcesTrendsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Granularity: GranularityField,
      TrendsMetrics: Schema_Array(ResourcesTrendsMetricsResult),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetResourcesTrendsV2ResponseContent =
  typeof GetResourcesTrendsV2ResponseContent.Type;

export const GetResourcesV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Resources: Schema_Array(ResourceResult),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetResourcesV2ResponseContent =
  typeof GetResourcesV2ResponseContent.Type;

export const ListFreeTrialStatusesV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountFreeTrialStatuses: Schema_Array(AccountFreeTrialStatus).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFreeTrialStatusesV2ResponseContent =
  typeof ListFreeTrialStatusesV2ResponseContent.Type;

export const UpdateSecurityControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecurityControlId: Schema_String.check(schemaPattern),
      Parameters: Parameters,
      LastUpdateReason: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
);

export type UpdateSecurityControlRequest =
  typeof UpdateSecurityControlRequest.Type;

export const ListExportJobsV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: Schema_Array(ExportSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListExportJobsV2ResponseContent =
  typeof ListExportJobsV2ResponseContent.Type;

export const BatchGetSecurityControlsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityControls: Schema_Array(SecurityControl),
      UnprocessedIds: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedSecurityControl)),
      ),
    }),
  );

export type BatchGetSecurityControlsResponseContent =
  typeof BatchGetSecurityControlsResponseContent.Type;

export const CreateAutomationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      RuleStatus: optionalKey(optionalRestJsonMember(RuleStatus)),
      RuleOrder: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      RuleName: Schema_String.check(schemaPattern),
      Description: Schema_String.check(schemaPattern),
      IsTerminal: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Criteria: AutomationRulesFindingFilters,
      Actions: Schema_Array(AutomationRulesAction).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }),
);

export type CreateAutomationRuleRequest =
  typeof CreateAutomationRuleRequest.Type;

export const CreateInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern),
    Filters: AwsSecurityFindingFilters,
    GroupByAttribute: Schema_String.check(schemaPattern),
  }),
);

export type CreateInsightRequest = typeof CreateInsightRequest.Type;

export const GetFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(optionalRestJsonMember(AwsSecurityFindingFilters)),
    SortCriteria: optionalKey(
      optionalRestJsonMember(Schema_Array(SortCriterion)),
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

export type GetFindingsRequest = typeof GetFindingsRequest.Type;

export const UpdateFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: AwsSecurityFindingFilters,
    Note: optionalKey(optionalRestJsonMember(NoteUpdate)),
    RecordState: optionalKey(optionalRestJsonMember(RecordState)),
  }),
);

export type UpdateFindingsRequest = typeof UpdateFindingsRequest.Type;

export const UpdateInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InsightArn: Schema_String.check(schemaPattern),
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Filters: optionalKey(optionalRestJsonMember(AwsSecurityFindingFilters)),
    GroupByAttribute: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type UpdateInsightRequest = typeof UpdateInsightRequest.Type;

export const CreateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern),
    Description: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Provider: CspmProviderConfiguration,
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateConnectorRequest = typeof CreateConnectorRequest.Type;

export const CreateConnectorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern),
    Description: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Provider: ProviderConfiguration,
    KmsKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateConnectorV2Request = typeof CreateConnectorV2Request.Type;

export const GetConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectorArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConnectorId: Schema_String.check(schemaPattern),
      Name: Schema_String.check(schemaPattern),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      LastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      Health: CspmHealthCheck,
      ProviderDetail: CspmProviderDetail,
      CreatedBy: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnablementStatus: optionalKey(
        optionalRestJsonMember(CspmEnablementStatus),
      ),
    }),
);

export type GetConnectorResponseContent =
  typeof GetConnectorResponseContent.Type;

export const GetConnectorV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectorArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConnectorId: Schema_String.check(schemaPattern),
      Name: Schema_String.check(schemaPattern),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KmsKeyArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      LastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      Health: HealthCheck,
      ProviderDetail: ProviderDetail,
      EnablementStatus: optionalKey(optionalRestJsonMember(EnablementStatus)),
      EnablementStatusReason: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type GetConnectorV2ResponseContent =
  typeof GetConnectorV2ResponseContent.Type;

export const UpdateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorId: Schema_String.check(schemaPattern),
    Description: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Provider: optionalKey(
      optionalRestJsonMember(CspmProviderUpdateConfiguration),
    ),
  }),
);

export type UpdateConnectorRequest = typeof UpdateConnectorRequest.Type;

export const UpdateConnectorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorId: Schema_String.check(schemaPattern),
    Description: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Provider: optionalKey(optionalRestJsonMember(ProviderUpdateConfiguration)),
  }),
);

export type UpdateConnectorV2Request = typeof UpdateConnectorV2Request.Type;

export const GetRemediationsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetUid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    MetadataUid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    Filters: optionalKey(optionalRestJsonMember(RemediationFilters)),
    ShowGuidance: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    GuidanceFormat: optionalKey(optionalRestJsonMember(GuidanceFormat)),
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

export type GetRemediationsV2Request = typeof GetRemediationsV2Request.Type;

export const GetRemediationsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(RemediationV2Item).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetRemediationsV2ResponseContent =
  typeof GetRemediationsV2ResponseContent.Type;

export const GetFindingsTrendsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(optionalRestJsonMember(FindingsTrendsFilters)),
    StartTime: Schema_String.annotate({ format: "date-time" }),
    EndTime: Schema_String.annotate({ format: "date-time" }),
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

export type GetFindingsTrendsV2Request = typeof GetFindingsTrendsV2Request.Type;

export const GetResourcesTrendsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filters: optionalKey(optionalRestJsonMember(ResourcesTrendsFilters)),
      StartTime: Schema_String.annotate({ format: "date-time" }),
      EndTime: Schema_String.annotate({ format: "date-time" }),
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

export type GetResourcesTrendsV2Request =
  typeof GetResourcesTrendsV2Request.Type;

export const GetSoftwareResourcesV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PackageName: Schema_String.check(schemaPattern),
      PackageType: Schema_String.check(schemaPattern),
      PackageVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Filters: optionalKey(optionalRestJsonMember(SoftwareFilters)),
      Scopes: optionalKey(optionalRestJsonMember(SoftwareScopes)),
      SortCriteria: optionalKey(
        optionalRestJsonMember(Schema_Array(SortCriterion)),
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

export type GetSoftwareResourcesV2Request =
  typeof GetSoftwareResourcesV2Request.Type;

export const GetSoftwareV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(optionalRestJsonMember(SoftwareFilters)),
    Scopes: optionalKey(optionalRestJsonMember(SoftwareScopes)),
    SortCriteria: optionalKey(
      optionalRestJsonMember(Schema_Array(SortCriterion)),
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

export type GetSoftwareV2Request = typeof GetSoftwareV2Request.Type;

export const BatchGetAutomationRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Rules: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomationRulesConfig)),
      ),
      UnprocessedAutomationRules: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAutomationRule)),
      ),
    }),
  );

export type BatchGetAutomationRulesResponseContent =
  typeof BatchGetAutomationRulesResponseContent.Type;

export const BatchUpdateAutomationRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateAutomationRulesRequestItems: Schema_Array(
        UpdateAutomationRulesRequestItem,
      ).check(isMinLength(1), isMaxLength(100)),
    }),
  );

export type BatchUpdateAutomationRulesRequest =
  typeof BatchUpdateAutomationRulesRequest.Type;

export const GetInsightsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Insights: Schema_Array(Insight),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetInsightsResponseContent = typeof GetInsightsResponseContent.Type;

export const GetSecurityControlDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityControlDefinition: SecurityControlDefinition,
    }),
  );

export type GetSecurityControlDefinitionResponseContent =
  typeof GetSecurityControlDefinitionResponseContent.Type;

export const ListSecurityControlDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityControlDefinitions: Schema_Array(SecurityControlDefinition),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSecurityControlDefinitionsResponseContent =
  typeof ListSecurityControlDefinitionsResponseContent.Type;

export const GetSoftwareStatisticsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupByRules: Schema_Array(SoftwareGroupByRule),
      Scopes: optionalKey(optionalRestJsonMember(SoftwareScopes)),
      SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      MaxStatisticResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(400).annotate({
              expected: "a value less than or equal to 400",
            }),
          ),
        ),
      ),
    }),
);

export type GetSoftwareStatisticsV2Request =
  typeof GetSoftwareStatisticsV2Request.Type;

export const GetFindingsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(optionalRestJsonMember(OcsfFindingFilters)),
    Scopes: optionalKey(optionalRestJsonMember(FindingScopes)),
    SortCriteria: optionalKey(
      optionalRestJsonMember(Schema_Array(SortCriterion)),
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

export type GetFindingsV2Request = typeof GetFindingsV2Request.Type;

export const GetResourcesV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(optionalRestJsonMember(ResourcesFilters)),
    Scopes: optionalKey(optionalRestJsonMember(ResourceScopes)),
    SortCriteria: optionalKey(
      optionalRestJsonMember(Schema_Array(SortCriterion)),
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

export type GetResourcesV2Request = typeof GetResourcesV2Request.Type;

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Connectors: Schema_Array(CspmConnectorSummary),
    }),
);

export type ListConnectorsResponseContent =
  typeof ListConnectorsResponseContent.Type;

export const ListConnectorsV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Connectors: Schema_Array(ConnectorSummary),
    }),
);

export type ListConnectorsV2ResponseContent =
  typeof ListConnectorsV2ResponseContent.Type;

export const CreateConfigurationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(schemaPattern),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConfigurationPolicy: Policy,
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateConfigurationPolicyRequest =
  typeof CreateConfigurationPolicyRequest.Type;

export const CreateConfigurationPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ConfigurationPolicy: optionalKey(optionalRestJsonMember(Policy)),
    }),
  );

export type CreateConfigurationPolicyResponseContent =
  typeof CreateConfigurationPolicyResponseContent.Type;

export const GetConfigurationPolicyResponseContent =
  CreateConfigurationPolicyResponseContent;

export type GetConfigurationPolicyResponseContent =
  typeof GetConfigurationPolicyResponseContent.Type;

export const UpdateConfigurationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identifier: Schema_String.check(schemaPattern),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UpdatedReason: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConfigurationPolicy: optionalKey(optionalRestJsonMember(Policy)),
    }),
  );

export type UpdateConfigurationPolicyRequest =
  typeof UpdateConfigurationPolicyRequest.Type;

export const UpdateConfigurationPolicyResponseContent =
  CreateConfigurationPolicyResponseContent;

export type UpdateConfigurationPolicyResponseContent =
  typeof UpdateConfigurationPolicyResponseContent.Type;

export const GetFindingStatisticsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupByRules: Schema_Array(GroupByRule),
      Scopes: optionalKey(optionalRestJsonMember(FindingScopes)),
      SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      MaxStatisticResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(400).annotate({
              expected: "a value less than or equal to 400",
            }),
          ),
        ),
      ),
    }),
);

export type GetFindingStatisticsV2Request =
  typeof GetFindingStatisticsV2Request.Type;

export const CreateAutomationRuleV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RuleName: Schema_String.check(schemaPattern),
      RuleStatus: optionalKey(optionalRestJsonMember(RuleStatusV2)),
      Description: Schema_String.check(schemaPattern),
      RuleOrder: Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      Criteria: Criteria,
      Actions: Schema_Array(AutomationRulesActionV2).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type CreateAutomationRuleV2Request =
  typeof CreateAutomationRuleV2Request.Type;

export const GetAutomationRuleV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleOrder: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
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
      RuleName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleStatus: optionalKey(optionalRestJsonMember(RuleStatusV2)),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Criteria: optionalKey(optionalRestJsonMember(Criteria)),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomationRulesActionV2).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetAutomationRuleV2ResponseContent =
  typeof GetAutomationRuleV2ResponseContent.Type;

export const UpdateAutomationRuleV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: Schema_String.check(schemaPattern),
      RuleStatus: optionalKey(optionalRestJsonMember(RuleStatusV2)),
      RuleOrder: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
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
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Criteria: optionalKey(optionalRestJsonMember(Criteria)),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomationRulesActionV2).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
    }),
);

export type UpdateAutomationRuleV2Request =
  typeof UpdateAutomationRuleV2Request.Type;

export const GetResourcesStatisticsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupByRules: Schema_Array(ResourceGroupByRule),
      Scopes: optionalKey(optionalRestJsonMember(ResourceScopes)),
      SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      MaxStatisticResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(400).annotate({
              expected: "a value less than or equal to 400",
            }),
          ),
        ),
      ),
    }),
);

export type GetResourcesStatisticsV2Request =
  typeof GetResourcesStatisticsV2Request.Type;

export const GetExportJobV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExportJobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Status: ExportStatus,
      DataType: ExportDataType,
      OutputConfiguration: optionalKey(optionalRestJsonMember(ExportOutput)),
      Scopes: optionalKey(optionalRestJsonMember(ExportScopes)),
      Destination: ExportDestination,
      FailureCode: optionalKey(optionalRestJsonMember(ExportFailureCode)),
      FailureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetExportJobV2ResponseContent =
  typeof GetExportJobV2ResponseContent.Type;

export const StartExportJobV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Destination: ExportDestination,
    OutputConfiguration: ExportOutput,
    Scopes: optionalKey(optionalRestJsonMember(ExportScopes)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StartExportJobV2Request = typeof StartExportJobV2Request.Type;

export const BatchImportFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Findings: Schema_Array(AwsSecurityFinding).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }),
);

export type BatchImportFindingsRequest = typeof BatchImportFindingsRequest.Type;

export const GetFindingsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Findings: Schema_Array(AwsSecurityFinding),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetFindingsResponseContent = typeof GetFindingsResponseContent.Type;
