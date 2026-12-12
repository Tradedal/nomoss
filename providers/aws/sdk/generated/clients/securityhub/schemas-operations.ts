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
  isMinLength as Schema_isMinLength,
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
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
} from "./schemaPatterns.js";
import {
  AccountDetails,
  AccountFreeTrialStatus,
  ActionTarget,
  AdminAccount,
  AggregatorV2,
  AssociationFilters,
  AssociationType,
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
  EnablementStatus,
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
  ProviderDetail,
  ProviderUpdateConfiguration,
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
  SeverityUpdate,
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
    Schema_Struct({
      AdministratorId: Schema_String.check(schemaPattern),
      InvitationId: Schema_String.check(schemaPattern),
    }),
  );

export type AcceptAdministratorInvitationRequest =
  typeof AcceptAdministratorInvitationRequest.Type;

export const InternalException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Code: Schema_optionalKey(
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
  Schema_Struct({
    MasterId: Schema_String.check(schemaPattern),
    InvitationId: Schema_String.check(schemaPattern),
  }),
);

export type AcceptInvitationRequest = typeof AcceptInvitationRequest.Type;

export const BatchDeleteAutomationRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutomationRulesArns: Schema_Array(
        Schema_String.check(schemaPattern),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    }),
  );

export type BatchDeleteAutomationRulesRequest =
  typeof BatchDeleteAutomationRulesRequest.Type;

export const BatchDisableStandardsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StandardsSubscriptionArns: Schema_Array(
        Schema_String.check(schemaPattern),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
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
    Schema_Struct({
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
  Schema_Struct({
    ExportJobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type CancelExportJobV2Request = typeof CancelExportJobV2Request.Type;

export const CreateActionTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern),
    Description: Schema_String.check(schemaPattern),
    Id: Schema_String.check(schemaPattern),
  }),
);

export type CreateActionTargetRequest = typeof CreateActionTargetRequest.Type;

export const CreateActionTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ActionTargetArn: Schema_String.check(schemaPattern),
    }),
  );

export type CreateActionTargetResponseContent =
  typeof CreateActionTargetResponseContent.Type;

export const ResourceConflictException = InternalException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const CreateAggregatorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AggregatorV2Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AggregationRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegionLinkingMode: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LinkedRegions: Schema_optionalKey(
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
    Schema_Struct({
      RuleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CreateAutomationRuleResponseContent =
  typeof CreateAutomationRuleResponseContent.Type;

export const CreateAutomationRuleV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CreateAutomationRuleV2ResponseContent =
  typeof CreateAutomationRuleV2ResponseContent.Type;

export const CreateFindingAggregatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RegionLinkingMode: Schema_String.check(schemaPattern),
      Regions: Schema_optionalKey(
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
    Schema_Struct({
      FindingAggregatorArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      FindingAggregationRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegionLinkingMode: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Regions: Schema_optionalKey(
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
    Schema_Struct({
      InsightArn: Schema_String.check(schemaPattern),
    }),
);

export type CreateInsightResponseContent =
  typeof CreateInsightResponseContent.Type;

export const CreateTicketV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TicketId: Schema_String.check(schemaPattern),
      TicketSrcUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type CreateTicketV2ResponseContent =
  typeof CreateTicketV2ResponseContent.Type;

export const DeclineInvitationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    AggregatorV2Arn: Schema_String.check(schemaPattern),
  }),
);

export type DeleteAggregatorV2Request = typeof DeleteAggregatorV2Request.Type;

export const DeleteAutomationRuleV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(schemaPattern),
    }),
);

export type DeleteAutomationRuleV2Request =
  typeof DeleteAutomationRuleV2Request.Type;

export const DeleteConfigurationPolicyRequest = DeleteAutomationRuleV2Request;

export type DeleteConfigurationPolicyRequest =
  typeof DeleteConfigurationPolicyRequest.Type;

export const DeleteConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteConnectorRequest = typeof DeleteConnectorRequest.Type;

export const DeleteConnectorV2Request = DeleteConnectorRequest;

export type DeleteConnectorV2Request = typeof DeleteConnectorV2Request.Type;

export const DeleteFindingAggregatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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

export const DescribeActionTargetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ActionTargetArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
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
            Schema_isLessThanOrEqualTo(100).annotate({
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
  Schema_Struct({
    HubArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type DescribeHubRequest = typeof DescribeHubRequest.Type;

export const DescribeOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequest.Type;

export const DescribeProductsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    ProductArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type DescribeProductsRequest = typeof DescribeProductsRequest.Type;

export const DescribeProductsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export type DescribeProductsV2Request = typeof DescribeProductsV2Request.Type;

export const DescribeSecurityHubV2Request =
  DescribeOrganizationConfigurationRequest;

export type DescribeSecurityHubV2Request =
  typeof DescribeSecurityHubV2Request.Type;

export const DescribeStandardsControlsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StandardsSubscriptionArn: Schema_String.check(schemaPattern),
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

export type DescribeStandardsControlsRequest =
  typeof DescribeStandardsControlsRequest.Type;

export const DisableImportFindingsForProductRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      ProductArn: Schema_String.check(schemaPattern),
    }),
  );

export type EnableImportFindingsForProductRequest =
  typeof EnableImportFindingsForProductRequest.Type;

export const EnableImportFindingsForProductResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductSubscriptionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type EnableImportFindingsForProductResponseContent =
  typeof EnableImportFindingsForProductResponseContent.Type;

export const EnableSecurityHubV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubV2Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type EnableSecurityHubV2ResponseContent =
  typeof EnableSecurityHubV2ResponseContent.Type;

export const GenerateRecommendedPolicyV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      Findings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Json.annotate({ expected: "JSON value" })),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetFindingsV2ResponseContent =
  typeof GetFindingsV2ResponseContent.Type;

export const GetInsightResultsRequest = CreateInsightResponseContent;

export type GetInsightResultsRequest = typeof GetInsightResultsRequest.Type;

export const GetInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightArns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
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

export type GetInsightsRequest = typeof GetInsightsRequest.Type;

export const GetInvitationsCountRequest =
  DescribeOrganizationConfigurationRequest;

export type GetInvitationsCountRequest = typeof GetInvitationsCountRequest.Type;

export const GetInvitationsCountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InvitationsCount: Schema_optionalKey(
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

export const GetRecommendedPolicyV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MetadataUid: Schema_String.check(schemaPattern),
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

export type GetRecommendedPolicyV2Request =
  typeof GetRecommendedPolicyV2Request.Type;

export const GetSecurityControlDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      ProductSubscriptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEnabledProductsForImportResponseContent =
  typeof ListEnabledProductsForImportResponseContent.Type;

export const ListExposuresByRemediationV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TargetUid: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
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

export type ListExposuresByRemediationV2Request =
  typeof ListExposuresByRemediationV2Request.Type;

export const ListFindingAggregatorsRequest = DescribeProductsV2Request;

export type ListFindingAggregatorsRequest =
  typeof ListFindingAggregatorsRequest.Type;

export const ListInvitationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListInvitationsRequest = typeof ListInvitationsRequest.Type;

export const ListMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OnlyAssociated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMembersRequest = typeof ListMembersRequest.Type;

export const ListStandardsControlAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityControlId: Schema_String.check(schemaPattern),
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

export type ListStandardsControlAssociationsRequest =
  typeof ListStandardsControlAssociationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_5),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterConnectorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthCode: Schema_String.check(schemaPattern),
    AuthState: Schema_String.check(schemaPattern),
  }),
);

export type RegisterConnectorV2Request = typeof RegisterConnectorV2Request.Type;

export const RegisterConnectorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorArn: Schema_optionalKey(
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

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_5),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateActionTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionTargetArn: Schema_String.check(schemaPattern),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type UpdateActionTargetRequest = typeof UpdateActionTargetRequest.Type;

export const UpdateAggregatorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AggregatorV2Arn: Schema_String.check(schemaPattern),
    RegionLinkingMode: Schema_String.check(schemaPattern),
    LinkedRegions: Schema_optionalKey(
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
    Schema_Struct({
      FindingAggregatorArn: Schema_String.check(schemaPattern),
      RegionLinkingMode: Schema_String.check(schemaPattern),
      Regions: Schema_optionalKey(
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

export const BatchDeleteAutomationRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcessedAutomationRules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      UnprocessedAutomationRules: Schema_optionalKey(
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
    Schema_Struct({
      StandardsControlAssociationIds: Schema_Array(
        StandardsControlAssociationId,
      ),
    }),
  );

export type BatchGetStandardsControlAssociationsRequest =
  typeof BatchGetStandardsControlAssociationsRequest.Type;

export const BatchImportFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FailedCount: Schema_Number.check(Schema_isFinite()),
      SuccessCount: Schema_Number.check(Schema_isFinite()),
      FailedFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImportFindingsError)),
      ),
    }),
  );

export type BatchImportFindingsResponseContent =
  typeof BatchImportFindingsResponseContent.Type;

export const GetFindingHistoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FindingIdentifier: AwsSecurityFindingIdentifier,
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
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

export type GetFindingHistoryRequest = typeof GetFindingHistoryRequest.Type;

export const BatchUpdateFindingsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MetadataUids: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      FindingIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(OcsfFindingIdentifier).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      Comment: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SeverityId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      StatusId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type BatchUpdateFindingsV2Request =
  typeof BatchUpdateFindingsV2Request.Type;

export const CancelExportJobV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExportJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Status: ExportStatus,
    }),
  );

export type CancelExportJobV2ResponseContent =
  typeof CancelExportJobV2ResponseContent.Type;

export const CreateAggregatorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegionLinkingMode: Schema_String.check(schemaPattern),
    LinkedRegions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateAggregatorV2Request = typeof CreateAggregatorV2Request.Type;

export const EnableSecurityHubV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type EnableSecurityHubV2Request = typeof EnableSecurityHubV2Request.Type;

export const ListTagsForResourceResponseContent = EnableSecurityHubV2Request;

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_5),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectorArn: Schema_String.check(schemaPattern),
      ConnectorId: Schema_String.check(schemaPattern),
      ConnectorStatus: Schema_optionalKey(
        optionalRestJsonMember(CspmConnectorStatus),
      ),
      EnablementStatus: Schema_optionalKey(
        optionalRestJsonMember(CspmEnablementStatus),
      ),
    }),
);

export type CreateConnectorResponseContent =
  typeof CreateConnectorResponseContent.Type;

export const DeleteConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnablementStatus: Schema_optionalKey(
        optionalRestJsonMember(CspmEnablementStatus),
      ),
    }),
);

export type DeleteConnectorResponseContent =
  typeof DeleteConnectorResponseContent.Type;

export const UpdateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectorStatus: Schema_optionalKey(
        optionalRestJsonMember(CspmConnectorStatus),
      ),
      EnablementStatus: Schema_optionalKey(
        optionalRestJsonMember(CspmEnablementStatus),
      ),
    }),
);

export type UpdateConnectorResponseContent =
  typeof UpdateConnectorResponseContent.Type;

export const CreateConnectorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorArn: Schema_String.check(schemaPattern),
      ConnectorId: Schema_String.check(schemaPattern),
      AuthUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConnectorStatus: Schema_optionalKey(
        optionalRestJsonMember(ConnectorStatus),
      ),
      EnablementStatus: Schema_optionalKey(
        optionalRestJsonMember(EnablementStatus),
      ),
    }),
  );

export type CreateConnectorV2ResponseContent =
  typeof CreateConnectorV2ResponseContent.Type;

export const DeleteConnectorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnablementStatus: Schema_optionalKey(
        optionalRestJsonMember(EnablementStatus),
      ),
    }),
  );

export type DeleteConnectorV2ResponseContent =
  typeof DeleteConnectorV2ResponseContent.Type;

export const UpdateConnectorV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorStatus: Schema_optionalKey(
        optionalRestJsonMember(ConnectorStatus),
      ),
      EnablementStatus: Schema_optionalKey(
        optionalRestJsonMember(EnablementStatus),
      ),
    }),
  );

export type UpdateConnectorV2ResponseContent =
  typeof UpdateConnectorV2ResponseContent.Type;

export const CreateMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountDetails: Schema_Array(AccountDetails).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type CreateMembersRequest = typeof CreateMembersRequest.Type;

export const CreateMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UnprocessedAccounts: Schema_optionalKey(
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

export const CreateTicketV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: Schema_String.check(schemaPattern),
    FindingMetadataUid: Schema_String.check(schemaPattern),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
    Mode: Schema_optionalKey(optionalRestJsonMember(TicketCreationMode)),
  }),
);

export type CreateTicketV2Request = typeof CreateTicketV2Request.Type;

export const DescribeActionTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ActionTargets: Schema_Array(ActionTarget),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeActionTargetsResponseContent =
  typeof DescribeActionTargetsResponseContent.Type;

export const DescribeHubResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SubscribedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AutoEnableControls: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ControlFindingGenerator: Schema_optionalKey(
      optionalRestJsonMember(ControlFindingGenerator),
    ),
  }),
);

export type DescribeHubResponseContent = typeof DescribeHubResponseContent.Type;

export const EnableSecurityHubRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    EnableDefaultStandards: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ControlFindingGenerator: Schema_optionalKey(
      optionalRestJsonMember(ControlFindingGenerator),
    ),
  }),
);

export type EnableSecurityHubRequest = typeof EnableSecurityHubRequest.Type;

export const UpdateSecurityHubConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoEnableControls: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      ControlFindingGenerator: Schema_optionalKey(
        optionalRestJsonMember(ControlFindingGenerator),
      ),
    }),
  );

export type UpdateSecurityHubConfigurationRequest =
  typeof UpdateSecurityHubConfigurationRequest.Type;

export const DescribeStandardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Providers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StandardsProvider)),
    ),
  }),
);

export type DescribeStandardsRequest = typeof DescribeStandardsRequest.Type;

export const GetEnabledStandardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StandardsSubscriptionArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    Providers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StandardsProvider)),
    ),
  }),
);

export type GetEnabledStandardsRequest = typeof GetEnabledStandardsRequest.Type;

export const DisableOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AdminAccountId: Schema_String.check(schemaPattern),
      Feature: Schema_optionalKey(optionalRestJsonMember(SecurityHubFeature)),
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
    Schema_Struct({
      AdminAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Feature: Schema_optionalKey(optionalRestJsonMember(SecurityHubFeature)),
    }),
  );

export type EnableOrganizationAdminAccountResponseContent =
  typeof EnableOrganizationAdminAccountResponseContent.Type;

export const ListOrganizationAdminAccountsRequest =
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
      Feature: Schema_optionalKey(optionalRestJsonMember(SecurityHubFeature)),
    }),
  );

export type ListOrganizationAdminAccountsRequest =
  typeof ListOrganizationAdminAccountsRequest.Type;

export const DisableSecurityHubFeatureV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      Administrator: Schema_optionalKey(optionalRestJsonMember(Invitation)),
    }),
  );

export type GetAdministratorAccountResponseContent =
  typeof GetAdministratorAccountResponseContent.Type;

export const GetMasterAccountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Master: Schema_optionalKey(optionalRestJsonMember(Invitation)),
    }),
);

export type GetMasterAccountResponseContent =
  typeof GetMasterAccountResponseContent.Type;

export const ListInvitationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Invitations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Invitation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type ListInvitationsResponseContent =
  typeof ListInvitationsResponseContent.Type;

export const GetConfigurationPolicyAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Target: Target,
    }),
  );

export type GetConfigurationPolicyAssociationRequest =
  typeof GetConfigurationPolicyAssociationRequest.Type;

export const StartConfigurationPolicyAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationPolicyIdentifier: Schema_String.check(schemaPattern),
      Target: Target,
    }),
  );

export type StartConfigurationPolicyAssociationRequest =
  typeof StartConfigurationPolicyAssociationRequest.Type;

export const StartConfigurationPolicyDisassociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Target: Schema_optionalKey(optionalRestJsonMember(Target)),
      ConfigurationPolicyIdentifier: Schema_String.check(schemaPattern),
    }),
  );

export type StartConfigurationPolicyDisassociationRequest =
  typeof StartConfigurationPolicyDisassociationRequest.Type;

export const GetConfigurationPolicyAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationPolicyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TargetId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TargetType: Schema_optionalKey(optionalRestJsonMember(TargetType)),
      AssociationType: Schema_optionalKey(
        optionalRestJsonMember(AssociationType),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      AssociationStatus: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationPolicyAssociationStatus),
      ),
      AssociationStatusMessage: Schema_optionalKey(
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
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(ExportStatus)),
    DataType: Schema_optionalKey(optionalRestJsonMember(ExportDataType)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListExportJobsV2Request = typeof ListExportJobsV2Request.Type;

export const GetMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Members: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Member))),
    UnprocessedAccounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Result)),
    ),
  }),
);

export type GetMembersResponseContent = typeof GetMembersResponseContent.Type;

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Members: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Member))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type ListMembersResponseContent = typeof ListMembersResponseContent.Type;

export const ListAggregatorsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AggregatorsV2: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AggregatorV2)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAggregatorsV2ResponseContent =
  typeof ListAggregatorsV2ResponseContent.Type;

export const ListConfigurationPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationPolicySummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationPolicySummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationPoliciesResponseContent =
  typeof ListConfigurationPoliciesResponseContent.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    ProviderName: Schema_optionalKey(
      optionalRestJsonMember(CspmConnectorProviderName),
    ),
    ConnectorStatus: Schema_optionalKey(
      optionalRestJsonMember(CspmConnectorStatus),
    ),
    EnablementStatus: Schema_optionalKey(
      optionalRestJsonMember(CspmEnablementStatus),
    ),
  }),
);

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListConnectorsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    ProviderName: Schema_optionalKey(
      optionalRestJsonMember(ConnectorProviderName),
    ),
    ConnectorStatus: Schema_optionalKey(
      optionalRestJsonMember(ConnectorStatus),
    ),
    EnablementStatus: Schema_optionalKey(
      optionalRestJsonMember(EnablementStatus),
    ),
  }),
);

export type ListConnectorsV2Request = typeof ListConnectorsV2Request.Type;

export const ListFindingAggregatorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FindingAggregators: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FindingAggregator)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFindingAggregatorsResponseContent =
  typeof ListFindingAggregatorsResponseContent.Type;

export const ListFreeTrialStatusesV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      Statuses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FreeTrialStatusValue).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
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

export type ListFreeTrialStatusesV2Request =
  typeof ListFreeTrialStatusesV2Request.Type;

export const ListSecurityControlDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StandardsArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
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
      Providers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityControlsProvider)),
      ),
    }),
  );

export type ListSecurityControlDefinitionsRequest =
  typeof ListSecurityControlDefinitionsRequest.Type;

export const UpdateStandardsControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StandardsControlArn: Schema_String.check(schemaPattern),
      ControlStatus: Schema_optionalKey(optionalRestJsonMember(ControlStatus)),
      DisabledReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type UpdateStandardsControlRequest =
  typeof UpdateStandardsControlRequest.Type;

export const BatchUpdateFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcessedFindings: Schema_Array(AwsSecurityFindingIdentifier),
      UnprocessedFindings: Schema_Array(BatchUpdateFindingsUnprocessedFinding),
    }),
  );

export type BatchUpdateFindingsResponseContent =
  typeof BatchUpdateFindingsResponseContent.Type;

export const ListAutomationRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutomationRulesMetadata: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AutomationRulesMetadata)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAutomationRulesResponseContent =
  typeof ListAutomationRulesResponseContent.Type;

export const BatchGetConfigurationPolicyAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationPolicyAssociationIdentifiers: Schema_Array(
        ConfigurationPolicyAssociation,
      ),
    }),
  );

export type BatchGetConfigurationPolicyAssociationsRequest =
  typeof BatchGetConfigurationPolicyAssociationsRequest.Type;

export const ListConfigurationPolicyAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationPolicyAssociationSummaries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ConfigurationPolicyAssociationSummary),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationPolicyAssociationsResponseContent =
  typeof ListConfigurationPolicyAssociationsResponseContent.Type;

export const ListConfigurationPolicyAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
      Filters: Schema_optionalKey(optionalRestJsonMember(AssociationFilters)),
    }),
  );

export type ListConfigurationPolicyAssociationsRequest =
  typeof ListConfigurationPolicyAssociationsRequest.Type;

export const BatchEnableStandardsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StandardsSubscriptionRequests: Schema_Array(
        StandardsSubscriptionRequest,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
    }),
);

export type BatchEnableStandardsRequest =
  typeof BatchEnableStandardsRequest.Type;

export const DescribeStandardsControlsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Controls: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StandardsControl)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeStandardsControlsResponseContent =
  typeof DescribeStandardsControlsResponseContent.Type;

export const BatchGetStandardsControlAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StandardsControlAssociationDetails: Schema_Array(
        StandardsControlAssociationDetail,
      ),
      UnprocessedAssociations: Schema_optionalKey(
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
    Schema_Struct({
      StandardsControlAssociationUpdates: Schema_Array(
        StandardsControlAssociationUpdate,
      ),
    }),
  );

export type BatchUpdateStandardsControlAssociationsRequest =
  typeof BatchUpdateStandardsControlAssociationsRequest.Type;

export const ListStandardsControlAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StandardsControlAssociationSummaries: Schema_Array(
        StandardsControlAssociationSummary,
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListStandardsControlAssociationsResponseContent =
  typeof ListStandardsControlAssociationsResponseContent.Type;

export const BatchUpdateFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FindingIdentifiers: Schema_Array(AwsSecurityFindingIdentifier),
    Note: Schema_optionalKey(optionalRestJsonMember(NoteUpdate)),
    Severity: Schema_optionalKey(optionalRestJsonMember(SeverityUpdate)),
    VerificationState: Schema_optionalKey(
      optionalRestJsonMember(VerificationState),
    ),
    Confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    Criticality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    Types: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    UserDefinedFields: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
    Workflow: Schema_optionalKey(optionalRestJsonMember(WorkflowUpdate)),
    RelatedFindings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RelatedFinding)),
    ),
  }),
);

export type BatchUpdateFindingsRequest = typeof BatchUpdateFindingsRequest.Type;

export const BatchUpdateFindingsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcessedFindings: Schema_Array(BatchUpdateFindingsV2ProcessedFinding),
      UnprocessedFindings: Schema_Array(
        BatchUpdateFindingsV2UnprocessedFinding,
      ),
    }),
  );

export type BatchUpdateFindingsV2ResponseContent =
  typeof BatchUpdateFindingsV2ResponseContent.Type;

export const DescribeOrganizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoEnable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      MemberAccountLimitReached: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      AutoEnableStandards: Schema_optionalKey(
        optionalRestJsonMember(AutoEnableStandards),
      ),
      OrganizationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(OrganizationConfiguration),
      ),
    }),
  );

export type DescribeOrganizationConfigurationResponseContent =
  typeof DescribeOrganizationConfigurationResponseContent.Type;

export const UpdateOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoEnable: Schema_Boolean,
      AutoEnableStandards: Schema_optionalKey(
        optionalRestJsonMember(AutoEnableStandards),
      ),
      OrganizationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(OrganizationConfiguration),
      ),
    }),
  );

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequest.Type;

export const DescribeProductsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Products: Schema_Array(Product),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeProductsResponseContent =
  typeof DescribeProductsResponseContent.Type;

export const DescribeProductsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductsV2: Schema_Array(ProductV2),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeProductsV2ResponseContent =
  typeof DescribeProductsV2ResponseContent.Type;

export const DescribeStandardsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Standards: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Standard)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeStandardsResponseContent =
  typeof DescribeStandardsResponseContent.Type;

export const GetFindingStatisticsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupByResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupByResult)),
      ),
    }),
  );

export type GetFindingStatisticsV2ResponseContent =
  typeof GetFindingStatisticsV2ResponseContent.Type;

export const GetResourcesStatisticsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupByResults: Schema_Array(GroupByResult),
    }),
  );

export type GetResourcesStatisticsV2ResponseContent =
  typeof GetResourcesStatisticsV2ResponseContent.Type;

export const GetInsightResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InsightResults: InsightResults,
    }),
  );

export type GetInsightResultsResponseContent =
  typeof GetInsightResultsResponseContent.Type;

export const GetRecommendedPolicyV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RecommendationType: Schema_optionalKey(
        optionalRestJsonMember(RecommendationType),
      ),
      RecommendationSteps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationStep)),
      ),
      Error: Schema_optionalKey(optionalRestJsonMember(RecommendationError)),
      Status: Schema_optionalKey(optionalRestJsonMember(RecommendationStatus)),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type GetRecommendedPolicyV2ResponseContent =
  typeof GetRecommendedPolicyV2ResponseContent.Type;

export const ListExposuresByRemediationV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_Array(ExposureFinding).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
      TargetUid: Schema_String.check(schemaPattern),
      Resource: RemediationResource,
      TotalCount: Schema_Number.check(Schema_isFinite()),
      Trait: RemediationTrait,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListExposuresByRemediationV2ResponseContent =
  typeof ListExposuresByRemediationV2ResponseContent.Type;

export const ListOrganizationAdminAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AdminAccounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AdminAccount)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Feature: Schema_optionalKey(optionalRestJsonMember(SecurityHubFeature)),
    }),
  );

export type ListOrganizationAdminAccountsResponseContent =
  typeof ListOrganizationAdminAccountsResponseContent.Type;

export const BatchGetConfigurationPolicyAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationPolicyAssociations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ConfigurationPolicyAssociationSummary),
        ),
      ),
      UnprocessedConfigurationPolicyAssociations: Schema_optionalKey(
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
    Schema_Struct({
      UnprocessedAssociationUpdates: Schema_optionalKey(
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
    Schema_Struct({
      Rules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AutomationRulesMetadataV2)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAutomationRulesV2ResponseContent =
  typeof ListAutomationRulesV2ResponseContent.Type;

export const BatchDisableStandardsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StandardsSubscriptions: Schema_optionalKey(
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
    Schema_Struct({
      StandardsSubscriptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StandardsSubscription)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetEnabledStandardsResponseContent =
  typeof GetEnabledStandardsResponseContent.Type;

export const DescribeSecurityHubV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubV2Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SubscribedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Features: Schema_optionalKey(optionalRestJsonMember(Features)),
    }),
  );

export type DescribeSecurityHubV2ResponseContent =
  typeof DescribeSecurityHubV2ResponseContent.Type;

export const GetFindingHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Records: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FindingHistoryRecord)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFindingHistoryResponseContent =
  typeof GetFindingHistoryResponseContent.Type;

export const GetFindingsTrendsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Granularity: GranularityField,
      TrendsMetrics: Schema_Array(TrendsMetricsResult),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFindingsTrendsV2ResponseContent =
  typeof GetFindingsTrendsV2ResponseContent.Type;

export const GetResourcesTrendsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Granularity: GranularityField,
      TrendsMetrics: Schema_Array(ResourcesTrendsMetricsResult),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetResourcesTrendsV2ResponseContent =
  typeof GetResourcesTrendsV2ResponseContent.Type;

export const GetResourcesV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Resources: Schema_Array(ResourceResult),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetResourcesV2ResponseContent =
  typeof GetResourcesV2ResponseContent.Type;

export const ListFreeTrialStatusesV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountFreeTrialStatuses: Schema_Array(AccountFreeTrialStatus).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFreeTrialStatusesV2ResponseContent =
  typeof ListFreeTrialStatusesV2ResponseContent.Type;

export const UpdateSecurityControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecurityControlId: Schema_String.check(schemaPattern),
      Parameters: Parameters,
      LastUpdateReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
);

export type UpdateSecurityControlRequest =
  typeof UpdateSecurityControlRequest.Type;

export const ListExportJobsV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_Array(ExportSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListExportJobsV2ResponseContent =
  typeof ListExportJobsV2ResponseContent.Type;

export const BatchGetSecurityControlsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityControls: Schema_Array(SecurityControl),
      UnprocessedIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedSecurityControl)),
      ),
    }),
  );

export type BatchGetSecurityControlsResponseContent =
  typeof BatchGetSecurityControlsResponseContent.Type;

export const CreateAutomationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      RuleStatus: Schema_optionalKey(optionalRestJsonMember(RuleStatus)),
      RuleOrder: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      RuleName: Schema_String.check(schemaPattern),
      Description: Schema_String.check(schemaPattern),
      IsTerminal: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Criteria: AutomationRulesFindingFilters,
      Actions: Schema_Array(AutomationRulesAction).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }),
);

export type CreateAutomationRuleRequest =
  typeof CreateAutomationRuleRequest.Type;

export const CreateInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern),
    Filters: AwsSecurityFindingFilters,
    GroupByAttribute: Schema_String.check(schemaPattern),
  }),
);

export type CreateInsightRequest = typeof CreateInsightRequest.Type;

export const GetFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(
      optionalRestJsonMember(AwsSecurityFindingFilters),
    ),
    SortCriteria: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SortCriterion)),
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

export type GetFindingsRequest = typeof GetFindingsRequest.Type;

export const UpdateFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: AwsSecurityFindingFilters,
    Note: Schema_optionalKey(optionalRestJsonMember(NoteUpdate)),
    RecordState: Schema_optionalKey(optionalRestJsonMember(RecordState)),
  }),
);

export type UpdateFindingsRequest = typeof UpdateFindingsRequest.Type;

export const UpdateInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightArn: Schema_String.check(schemaPattern),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Filters: Schema_optionalKey(
      optionalRestJsonMember(AwsSecurityFindingFilters),
    ),
    GroupByAttribute: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type UpdateInsightRequest = typeof UpdateInsightRequest.Type;

export const CreateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Provider: CspmProviderConfiguration,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateConnectorRequest = typeof CreateConnectorRequest.Type;

export const CreateConnectorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Provider: ProviderConfiguration,
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateConnectorV2Request = typeof CreateConnectorV2Request.Type;

export const GetConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectorArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConnectorId: Schema_String.check(schemaPattern),
      Name: Schema_String.check(schemaPattern),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      LastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      Health: CspmHealthCheck,
      ProviderDetail: CspmProviderDetail,
      CreatedBy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnablementStatus: Schema_optionalKey(
        optionalRestJsonMember(CspmEnablementStatus),
      ),
    }),
);

export type GetConnectorResponseContent =
  typeof GetConnectorResponseContent.Type;

export const GetConnectorV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectorArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConnectorId: Schema_String.check(schemaPattern),
      Name: Schema_String.check(schemaPattern),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      LastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      Health: HealthCheck,
      ProviderDetail: ProviderDetail,
      EnablementStatus: Schema_optionalKey(
        optionalRestJsonMember(EnablementStatus),
      ),
      EnablementStatusReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type GetConnectorV2ResponseContent =
  typeof GetConnectorV2ResponseContent.Type;

export const UpdateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: Schema_String.check(schemaPattern),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Provider: Schema_optionalKey(
      optionalRestJsonMember(CspmProviderUpdateConfiguration),
    ),
  }),
);

export type UpdateConnectorRequest = typeof UpdateConnectorRequest.Type;

export const UpdateConnectorV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: Schema_String.check(schemaPattern),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Provider: Schema_optionalKey(
      optionalRestJsonMember(ProviderUpdateConfiguration),
    ),
  }),
);

export type UpdateConnectorV2Request = typeof UpdateConnectorV2Request.Type;

export const GetRemediationsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetUid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    MetadataUid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Filters: Schema_optionalKey(optionalRestJsonMember(RemediationFilters)),
    ShowGuidance: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    GuidanceFormat: Schema_optionalKey(optionalRestJsonMember(GuidanceFormat)),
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

export type GetRemediationsV2Request = typeof GetRemediationsV2Request.Type;

export const GetRemediationsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_Array(RemediationV2Item).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetRemediationsV2ResponseContent =
  typeof GetRemediationsV2ResponseContent.Type;

export const GetFindingsTrendsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(optionalRestJsonMember(FindingsTrendsFilters)),
    StartTime: Schema_String.annotate({ format: "date-time" }),
    EndTime: Schema_String.annotate({ format: "date-time" }),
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

export type GetFindingsTrendsV2Request = typeof GetFindingsTrendsV2Request.Type;

export const GetResourcesTrendsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filters: Schema_optionalKey(
        optionalRestJsonMember(ResourcesTrendsFilters),
      ),
      StartTime: Schema_String.annotate({ format: "date-time" }),
      EndTime: Schema_String.annotate({ format: "date-time" }),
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

export type GetResourcesTrendsV2Request =
  typeof GetResourcesTrendsV2Request.Type;

export const BatchGetAutomationRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Rules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AutomationRulesConfig)),
      ),
      UnprocessedAutomationRules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAutomationRule)),
      ),
    }),
  );

export type BatchGetAutomationRulesResponseContent =
  typeof BatchGetAutomationRulesResponseContent.Type;

export const BatchUpdateAutomationRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateAutomationRulesRequestItems: Schema_Array(
        UpdateAutomationRulesRequestItem,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    }),
  );

export type BatchUpdateAutomationRulesRequest =
  typeof BatchUpdateAutomationRulesRequest.Type;

export const GetInsightsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Insights: Schema_Array(Insight),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetInsightsResponseContent = typeof GetInsightsResponseContent.Type;

export const GetSecurityControlDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityControlDefinition: SecurityControlDefinition,
    }),
  );

export type GetSecurityControlDefinitionResponseContent =
  typeof GetSecurityControlDefinitionResponseContent.Type;

export const ListSecurityControlDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityControlDefinitions: Schema_Array(SecurityControlDefinition),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSecurityControlDefinitionsResponseContent =
  typeof ListSecurityControlDefinitionsResponseContent.Type;

export const GetFindingsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(optionalRestJsonMember(OcsfFindingFilters)),
    Scopes: Schema_optionalKey(optionalRestJsonMember(FindingScopes)),
    SortCriteria: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SortCriterion)),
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

export type GetFindingsV2Request = typeof GetFindingsV2Request.Type;

export const GetResourcesV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(optionalRestJsonMember(ResourcesFilters)),
    Scopes: Schema_optionalKey(optionalRestJsonMember(ResourceScopes)),
    SortCriteria: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SortCriterion)),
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

export type GetResourcesV2Request = typeof GetResourcesV2Request.Type;

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Connectors: Schema_Array(CspmConnectorSummary),
    }),
);

export type ListConnectorsResponseContent =
  typeof ListConnectorsResponseContent.Type;

export const ListConnectorsV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Connectors: Schema_Array(ConnectorSummary),
    }),
);

export type ListConnectorsV2ResponseContent =
  typeof ListConnectorsV2ResponseContent.Type;

export const CreateConfigurationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(schemaPattern),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConfigurationPolicy: Policy,
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateConfigurationPolicyRequest =
  typeof CreateConfigurationPolicyRequest.Type;

export const CreateConfigurationPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ConfigurationPolicy: Schema_optionalKey(optionalRestJsonMember(Policy)),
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
    Schema_Struct({
      Identifier: Schema_String.check(schemaPattern),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UpdatedReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConfigurationPolicy: Schema_optionalKey(optionalRestJsonMember(Policy)),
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
    Schema_Struct({
      GroupByRules: Schema_Array(GroupByRule),
      Scopes: Schema_optionalKey(optionalRestJsonMember(FindingScopes)),
      SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      MaxStatisticResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(400).annotate({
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
    Schema_Struct({
      RuleName: Schema_String.check(schemaPattern),
      RuleStatus: Schema_optionalKey(optionalRestJsonMember(RuleStatusV2)),
      Description: Schema_String.check(schemaPattern),
      RuleOrder: Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      Criteria: Criteria,
      Actions: Schema_Array(AutomationRulesActionV2).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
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
    Schema_Struct({
      RuleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleOrder: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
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
      RuleName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleStatus: Schema_optionalKey(optionalRestJsonMember(RuleStatusV2)),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Criteria: Schema_optionalKey(optionalRestJsonMember(Criteria)),
      Actions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomationRulesActionV2).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetAutomationRuleV2ResponseContent =
  typeof GetAutomationRuleV2ResponseContent.Type;

export const UpdateAutomationRuleV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(schemaPattern),
      RuleStatus: Schema_optionalKey(optionalRestJsonMember(RuleStatusV2)),
      RuleOrder: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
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
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RuleName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Criteria: Schema_optionalKey(optionalRestJsonMember(Criteria)),
      Actions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomationRulesActionV2).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }),
);

export type UpdateAutomationRuleV2Request =
  typeof UpdateAutomationRuleV2Request.Type;

export const GetResourcesStatisticsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupByRules: Schema_Array(ResourceGroupByRule),
      Scopes: Schema_optionalKey(optionalRestJsonMember(ResourceScopes)),
      SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      MaxStatisticResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(400).annotate({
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
    Schema_Struct({
      ExportJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Status: ExportStatus,
      DataType: ExportDataType,
      OutputConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExportOutput),
      ),
      Scopes: Schema_optionalKey(optionalRestJsonMember(ExportScopes)),
      Destination: ExportDestination,
      FailureCode: Schema_optionalKey(
        optionalRestJsonMember(ExportFailureCode),
      ),
      FailureMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetExportJobV2ResponseContent =
  typeof GetExportJobV2ResponseContent.Type;

export const StartExportJobV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Destination: ExportDestination,
    OutputConfiguration: ExportOutput,
    Scopes: Schema_optionalKey(optionalRestJsonMember(ExportScopes)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StartExportJobV2Request = typeof StartExportJobV2Request.Type;

export const BatchImportFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Findings: Schema_Array(AwsSecurityFinding).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchImportFindingsRequest = typeof BatchImportFindingsRequest.Type;

export const GetFindingsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Findings: Schema_Array(AwsSecurityFinding),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetFindingsResponseContent = typeof GetFindingsResponseContent.Type;
