// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { Function as Fn } from "effect";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_4,
  schemaPattern_6,
  schemaPattern_7,
  schemaPattern_8,
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const UnprocessedAutomationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ErrorCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "UnprocessedAutomationRule" }),
);

export type UnprocessedAutomationRule = typeof UnprocessedAutomationRule.Type;

export const StandardsControlAssociationId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecurityControlId: Schema_String.check(schemaPattern),
      StandardsArn: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "StandardsControlAssociationId" }),
);

export type StandardsControlAssociationId =
  typeof StandardsControlAssociationId.Type;

export const ImportFindingsError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(schemaPattern),
    ErrorCode: Schema_String.check(schemaPattern),
    ErrorMessage: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "ImportFindingsError" }),
);

export type ImportFindingsError = typeof ImportFindingsError.Type;

export const AwsSecurityFindingIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(schemaPattern),
      ProductArn: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "AwsSecurityFindingIdentifier" }),
);

export type AwsSecurityFindingIdentifier =
  typeof AwsSecurityFindingIdentifier.Type;

export const NoteUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_String.check(schemaPattern),
    UpdatedBy: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "NoteUpdate" }),
);

export type NoteUpdate = typeof NoteUpdate.Type;

export const VerificationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationState" }),
);

export type VerificationState = typeof VerificationState.Type;

export const FieldMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(schemaPattern)).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern)).annotate({
      identifier: "FieldMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FieldMap = typeof FieldMap.Type;

export const RelatedFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductArn: Schema_String.check(schemaPattern),
    Id: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "RelatedFinding" }),
);

export type RelatedFinding = typeof RelatedFinding.Type;

export const OcsfFindingIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudAccountUid: Schema_String.check(schemaPattern),
    FindingInfoUid: Schema_String.check(schemaPattern),
    MetadataProductUid: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "OcsfFindingIdentifier" }),
);

export type OcsfFindingIdentifier = typeof OcsfFindingIdentifier.Type;

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = typeof ExportStatus.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const RuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleStatus" }),
);

export type RuleStatus = typeof RuleStatus.Type;

export const RuleStatusV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleStatusV2" }),
);

export type RuleStatusV2 = typeof RuleStatusV2.Type;

export const CspmConnectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CspmConnectorStatus" }),
);

export type CspmConnectorStatus = typeof CspmConnectorStatus.Type;

export const CspmEnablementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CspmEnablementStatus" }),
);

export type CspmEnablementStatus = typeof CspmEnablementStatus.Type;

export const ConnectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorStatus" }),
);

export type ConnectorStatus = typeof ConnectorStatus.Type;

export const EnablementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnablementStatus" }),
);

export type EnablementStatus = typeof EnablementStatus.Type;

export const AccountDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String,
    Email: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AccountDetails" }),
);

export type AccountDetails = typeof AccountDetails.Type;

export const Result = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ProcessingResult: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Result" }),
);

export type Result = typeof Result.Type;

export const TicketCreationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TicketCreationMode" }),
);

export type TicketCreationMode = typeof TicketCreationMode.Type;

export const ActionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionTargetArn: Schema_String.check(schemaPattern),
    Name: Schema_String.check(schemaPattern),
    Description: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "ActionTarget" }),
);

export type ActionTarget = typeof ActionTarget.Type;

export const ControlFindingGenerator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlFindingGenerator" }),
);

export type ControlFindingGenerator = typeof ControlFindingGenerator.Type;

export const AutoEnableStandards = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoEnableStandards" }),
);

export type AutoEnableStandards = typeof AutoEnableStandards.Type;

export const StandardsProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StandardsProvider" }),
);

export type StandardsProvider = typeof StandardsProvider.Type;

export const SecurityHubFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SecurityHubFeature" }),
);

export type SecurityHubFeature = typeof SecurityHubFeature.Type;

export const FeatureName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeatureName" }),
);

export type FeatureName = typeof FeatureName.Type;

export const Invitation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InvitationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    InvitedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    MemberStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Invitation" }),
);

export type Invitation = typeof Invitation.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        AccountId: Schema_String.check(schemaPattern),
      }).annotate({ title: "AccountId" }),
      Schema_Struct({
        OrganizationalUnitId: Schema_String.check(schemaPattern),
      }).annotate({ title: "OrganizationalUnitId" }),
      Schema_Struct({
        RootId: Schema_String.check(schemaPattern),
      }).annotate({ title: "RootId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const AssociationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationType" }),
);

export type AssociationType = typeof AssociationType.Type;

export const ConfigurationPolicyAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ConfigurationPolicyAssociationStatus",
    }),
  );

export type ConfigurationPolicyAssociationStatus =
  typeof ConfigurationPolicyAssociationStatus.Type;

export const ExportDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportDataType" }),
);

export type ExportDataType = typeof ExportDataType.Type;

export const ExportFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportFailureCode" }),
);

export type ExportFailureCode = typeof ExportFailureCode.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const GranularityField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GranularityField" }),
);

export type GranularityField = typeof GranularityField.Type;

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Email: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MasterId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AdministratorId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MemberStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    InvitedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Member" }),
);

export type Member = typeof Member.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof RecommendationType.Type;

export const RecommendationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "RecommendationError" }),
);

export type RecommendationError = typeof RecommendationError.Type;

export const RecommendationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationStatus" }),
);

export type RecommendationStatus = typeof RecommendationStatus.Type;

export const GuidanceFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuidanceFormat" }),
);

export type GuidanceFormat = typeof GuidanceFormat.Type;

export const AggregatorV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AggregatorV2Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AggregatorV2" }),
);

export type AggregatorV2 = typeof AggregatorV2.Type;

export const ConfigurationPolicySummary = /* @__PURE__ */ initializeSchema(() =>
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
    ServiceEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ConfigurationPolicySummary" }),
);

export type ConfigurationPolicySummary = typeof ConfigurationPolicySummary.Type;

export const CspmConnectorProviderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CspmConnectorProviderName" }),
);

export type CspmConnectorProviderName = typeof CspmConnectorProviderName.Type;

export const ConnectorProviderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorProviderName" }),
);

export type ConnectorProviderName = typeof ConnectorProviderName.Type;

export const RemediationTrait = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String.check(schemaPattern),
    Title: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "RemediationTrait" }),
);

export type RemediationTrait = typeof RemediationTrait.Type;

export const FindingAggregator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FindingAggregatorArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "FindingAggregator" }),
);

export type FindingAggregator = typeof FindingAggregator.Type;

export const FreeTrialStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FreeTrialStatusValue" }),
);

export type FreeTrialStatusValue = typeof FreeTrialStatusValue.Type;

export const SecurityControlsProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SecurityControlsProvider" }),
);

export type SecurityControlsProvider = typeof SecurityControlsProvider.Type;

export const RecordState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordState" }),
);

export type RecordState = typeof RecordState.Type;

export const ControlStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlStatus" }),
);

export type ControlStatus = typeof ControlStatus.Type;

export const StandardsInputParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(schemaPattern)).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern)).annotate({
      identifier: "StandardsInputParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StandardsInputParameterMap = typeof StandardsInputParameterMap.Type;

export const StandardsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StandardsStatus" }),
);

export type StandardsStatus = typeof StandardsStatus.Type;

export const StandardsControlsUpdatable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StandardsControlsUpdatable" }),
);

export type StandardsControlsUpdatable = typeof StandardsControlsUpdatable.Type;

export const SeverityRating = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SeverityRating" }),
);

export type SeverityRating = typeof SeverityRating.Type;

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = typeof UpdateStatus.Type;

export const UnprocessedErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UnprocessedErrorCode" }),
);

export type UnprocessedErrorCode = typeof UnprocessedErrorCode.Type;

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationStatus" }),
);

export type AssociationStatus = typeof AssociationStatus.Type;

export const ProcessDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Path: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Pid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ParentPid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LaunchedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    TerminatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ProcessDetails" }),
);

export type ProcessDetails = typeof ProcessDetails.Type;

export const WorkflowState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowState" }),
);

export type WorkflowState = typeof WorkflowState.Type;

export const Note = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_String.check(schemaPattern),
    UpdatedBy: Schema_String.check(schemaPattern),
    UpdatedAt: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "Note" }),
);

export type Note = typeof Note.Type;

export const PatchSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(schemaPattern),
    InstalledCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MissingCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FailedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InstalledOtherCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InstalledRejectedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InstalledPendingReboot: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OperationStartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    OperationEndTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RebootOption: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Operation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "PatchSummary" }),
);

export type PatchSummary = typeof PatchSummary.Type;

export const GeneratorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Labels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "GeneratorDetails" }),
);

export type GeneratorDetails = typeof GeneratorDetails.Type;

export const SeverityLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SeverityLabel" }),
);

export type SeverityLabel = typeof SeverityLabel.Type;

export const WorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowStatus" }),
);

export type WorkflowStatus = typeof WorkflowStatus.Type;

export const BatchUpdateFindingsV2UnprocessedFindingErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "BatchUpdateFindingsV2UnprocessedFindingErrorCode",
    }),
  );

export type BatchUpdateFindingsV2UnprocessedFindingErrorCode =
  typeof BatchUpdateFindingsV2UnprocessedFindingErrorCode.Type;

export const NumberFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Gte: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lte: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Eq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Gt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "NumberFilter" }),
);

export type NumberFilter = typeof NumberFilter.Type;

export const AutomationRulesActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutomationRulesActionType" }),
);

export type AutomationRulesActionType = typeof AutomationRulesActionType.Type;

export const AutomationRulesActionTypeV2 = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AutomationRulesActionTypeV2" }),
);

export type AutomationRulesActionTypeV2 =
  typeof AutomationRulesActionTypeV2.Type;

export const AutomationRulesFindingFieldsUpdateV2 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SeverityId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Comment: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StatusId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AutomationRulesFindingFieldsUpdateV2" }),
  );

export type AutomationRulesFindingFieldsUpdateV2 =
  typeof AutomationRulesFindingFieldsUpdateV2.Type;

export const ExternalIntegrationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "ExternalIntegrationConfiguration" }),
  );

export type ExternalIntegrationConfiguration =
  typeof ExternalIntegrationConfiguration.Type;

export const JiraCloudProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProjectKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "JiraCloudProviderConfiguration" }),
);

export type JiraCloudProviderConfiguration =
  typeof JiraCloudProviderConfiguration.Type;

export const ServiceNowProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceName: Schema_String.check(schemaPattern),
      SecretArn: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "ServiceNowProviderConfiguration" }),
);

export type ServiceNowProviderConfiguration =
  typeof ServiceNowProviderConfiguration.Type;

export const IpFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cidr: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "IpFilter" }),
);

export type IpFilter = typeof IpFilter.Type;

export const KeywordFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "KeywordFilter" }),
);

export type KeywordFilter = typeof KeywordFilter.Type;

export const BooleanFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "BooleanFilter" }),
);

export type BooleanFilter = typeof BooleanFilter.Type;

export const OrganizationConfigurationConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "OrganizationConfigurationConfigurationType",
    }),
  );

export type OrganizationConfigurationConfigurationType =
  typeof OrganizationConfigurationConfigurationType.Type;

export const OrganizationConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "OrganizationConfigurationStatus" }),
);

export type OrganizationConfigurationStatus =
  typeof OrganizationConfigurationStatus.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const IntegrationV2Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationV2Type" }),
);

export type IntegrationV2Type = typeof IntegrationV2Type.Type;

export const StandardsManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Company: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Product: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "StandardsManagedBy" }),
);

export type StandardsManagedBy = typeof StandardsManagedBy.Type;

export const AwsOrganizationScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    OrganizationalUnitId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsOrganizationScope" }),
);

export type AwsOrganizationScope = typeof AwsOrganizationScope.Type;

export const S3ExportDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketArn: Schema_String.check(schemaPattern),
    KmsKeyArn: Schema_String.check(schemaPattern),
    ObjectPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
  }).annotate({ identifier: "S3ExportDestination" }),
);

export type S3ExportDestination = typeof S3ExportDestination.Type;

export const FindingHistoryUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdatedField: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    OldValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NewValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "FindingHistoryUpdate" }),
);

export type FindingHistoryUpdate = typeof FindingHistoryUpdate.Type;

export const GroupByField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupByField" }),
);

export type GroupByField = typeof GroupByField.Type;

export const GroupByValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "GroupByValue" }),
);

export type GroupByValue = typeof GroupByValue.Type;

export const AllowedOperators = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AllowedOperators" }),
);

export type AllowedOperators = typeof AllowedOperators.Type;

export const InsightResultValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupByAttributeValue: Schema_String.check(schemaPattern),
    Count: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "InsightResultValue" }),
);

export type InsightResultValue = typeof InsightResultValue.Type;

export const UnusedPermissionsRecommendationStep =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RecommendedAction: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ExistingPolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ExistingPolicyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PolicyUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      RecommendedPolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "UnusedPermissionsRecommendationStep" }),
  );

export type UnusedPermissionsRecommendationStep =
  typeof UnusedPermissionsRecommendationStep.Type;

export const RemediationOutcome = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResolvedFindingsCount: Schema_Number.check(Schema_isFinite()),
    SeverityReductionFindingsCount: Schema_Number.check(Schema_isFinite()),
    SeverityUnchangedCount: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "RemediationOutcome" }),
);

export type RemediationOutcome = typeof RemediationOutcome.Type;

export const RemediationPriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RemediationPriority" }),
);

export type RemediationPriority = typeof RemediationPriority.Type;

export const RemediationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RemediationStatus" }),
);

export type RemediationStatus = typeof RemediationStatus.Type;

export const ResourceGroupByField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceGroupByField" }),
);

export type ResourceGroupByField = typeof ResourceGroupByField.Type;

export const ResourceCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceCategory" }),
);

export type ResourceCategory = typeof ResourceCategory.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(schemaPattern),
    Value: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const ResourceSubCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceSubCategory" }),
);

export type ResourceSubCategory = typeof ResourceSubCategory.Type;

export const DiscoveryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiscoveryType" }),
);

export type DiscoveryType = typeof DiscoveryType.Type;

export const ResourceCriticality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceCriticality" }),
);

export type ResourceCriticality = typeof ResourceCriticality.Type;

export const RegionAvailabilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegionAvailabilityStatus" }),
);

export type RegionAvailabilityStatus = typeof RegionAvailabilityStatus.Type;

export const SecurityControlProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SecurityControlProperty" }),
);

export type SecurityControlProperty = typeof SecurityControlProperty.Type;

export const ExposureSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExposureSeverity" }),
);

export type ExposureSeverity = typeof ExposureSeverity.Type;

export const ExposureImpact = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExposureImpact" }),
);

export type ExposureImpact = typeof ExposureImpact.Type;

export const CloudProviderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CloudProviderName" }),
);

export type CloudProviderName = typeof CloudProviderName.Type;

export const AdminStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdminStatus" }),
);

export type AdminStatus = typeof AdminStatus.Type;

export const JiraCloudUpdateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProjectKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "JiraCloudUpdateConfiguration" }),
);

export type JiraCloudUpdateConfiguration =
  typeof JiraCloudUpdateConfiguration.Type;

export const ServiceNowUpdateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecretArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "ServiceNowUpdateConfiguration" }),
);

export type ServiceNowUpdateConfiguration =
  typeof ServiceNowUpdateConfiguration.Type;

export const StatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatusReasonCode" }),
);

export type StatusReasonCode = typeof StatusReasonCode.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const MalwareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MalwareType" }),
);

export type MalwareType = typeof MalwareType.Type;

export const MalwareState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MalwareState" }),
);

export type MalwareState = typeof MalwareState.Type;

export const NetworkDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkDirection" }),
);

export type NetworkDirection = typeof NetworkDirection.Type;

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Begin: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    End: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = typeof PortRange.Type;

export const FilePaths = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilePath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    FileName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Hash: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "FilePaths" }),
);

export type FilePaths = typeof FilePaths.Type;

export const ThreatIntelIndicatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThreatIntelIndicatorType" }),
);

export type ThreatIntelIndicatorType = typeof ThreatIntelIndicatorType.Type;

export const ThreatIntelIndicatorCategory = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ThreatIntelIndicatorCategory" }),
);

export type ThreatIntelIndicatorCategory =
  typeof ThreatIntelIndicatorCategory.Type;

export const Partition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Partition" }),
);

export type Partition = typeof Partition.Type;

export const ComplianceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComplianceStatus" }),
);

export type ComplianceStatus = typeof ComplianceStatus.Type;

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReasonCode: Schema_String.check(schemaPattern),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "StatusReason" }),
);

export type StatusReason = typeof StatusReason.Type;

export const AssociatedStandard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StandardsId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AssociatedStandard" }),
);

export type AssociatedStandard = typeof AssociatedStandard.Type;

export const SecurityControlParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "SecurityControlParameter" }),
);

export type SecurityControlParameter = typeof SecurityControlParameter.Type;

export const SoftwarePackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Epoch: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Release: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Architecture: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PackageManager: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    FilePath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    FixedInVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Remediation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SourceLayerHash: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SourceLayerArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "SoftwarePackage" }),
);

export type SoftwarePackage = typeof SoftwarePackage.Type;

export const VulnerabilityVendor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern),
    Url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VendorSeverity: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VendorCreatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VendorUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "VulnerabilityVendor" }),
);

export type VulnerabilityVendor = typeof VulnerabilityVendor.Type;

export const VulnerabilityFixAvailable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VulnerabilityFixAvailable" }),
);

export type VulnerabilityFixAvailable = typeof VulnerabilityFixAvailable.Type;

export const VulnerabilityExploitAvailable = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "VulnerabilityExploitAvailable" }),
);

export type VulnerabilityExploitAvailable =
  typeof VulnerabilityExploitAvailable.Type;

export const DnsRequestAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domain: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Protocol: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Blocked: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "DnsRequestAction" }),
);

export type DnsRequestAction = typeof DnsRequestAction.Type;

export const StringFilterComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StringFilterComparison" }),
);

export type StringFilterComparison = typeof StringFilterComparison.Type;

export const MapFilterComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MapFilterComparison" }),
);

export type MapFilterComparison = typeof MapFilterComparison.Type;

export const FeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeatureStatus" }),
);

export type FeatureStatus = typeof FeatureStatus.Type;

export const HealthIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HealthIssueCode" }),
);

export type HealthIssueCode = typeof HealthIssueCode.Type;

export const ConnectorAuthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorAuthStatus" }),
);

export type ConnectorAuthStatus = typeof ConnectorAuthStatus.Type;

export const FindingsExportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingsExportFormat" }),
);

export type FindingsExportFormat = typeof FindingsExportFormat.Type;

export const FindingsSelectableField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingsSelectableField" }),
);

export type FindingsSelectableField = typeof FindingsSelectableField.Type;

export const FindingHistoryUpdateSourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "FindingHistoryUpdateSourceType" }),
);

export type FindingHistoryUpdateSourceType =
  typeof FindingHistoryUpdateSourceType.Type;

export const SeverityTrendsCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Unknown: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Informational: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Low: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Medium: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    High: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Critical: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Fatal: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Other: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "SeverityTrendsCount" }),
);

export type SeverityTrendsCount = typeof SeverityTrendsCount.Type;

export const KbArticle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_String.check(schemaPattern),
    Url: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "KbArticle" }),
);

export type KbArticle = typeof KbArticle.Type;

export const RemediationGuidanceContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProblemStatement: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RiskAssessment: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AffectedScope: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Prerequisites: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "RemediationGuidanceContext" }),
);

export type RemediationGuidanceContext = typeof RemediationGuidanceContext.Type;

export const RemediationGuidanceExamples = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsCli: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Cli: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Python: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Terraform: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Cdk: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CloudFormation: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      IaC: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Template: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "RemediationGuidanceExamples" }),
);

export type RemediationGuidanceExamples =
  typeof RemediationGuidanceExamples.Type;

export const RemediationGuidanceMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceType: Schema_String.check(schemaPattern),
      ExposureType: Schema_String.check(schemaPattern),
      TraitTitles: Schema_Array(Schema_String.check(schemaPattern)).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      Reversibility: Schema_String.check(schemaPattern),
      FixEffect: Schema_String.check(schemaPattern),
      RiskLevel: Schema_String.check(schemaPattern),
      AutomationLevel: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HumanReviewRequired: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      GeneratedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      VerificationStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "RemediationGuidanceMetadata" }),
);

export type RemediationGuidanceMetadata =
  typeof RemediationGuidanceMetadata.Type;

export const ResourcesCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllResources: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ResourcesCount" }),
);

export type ResourcesCount = typeof ResourcesCount.Type;

export const ResourceSeverityBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Other: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Fatal: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Critical: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    High: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Medium: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Low: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Informational: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Unknown: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ResourceSeverityBreakdown" }),
);

export type ResourceSeverityBreakdown = typeof ResourceSeverityBreakdown.Type;

export const AIDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostResourceGuid: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    HostResourceType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CanonicalId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SelfHostedAIModelResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIAgentResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIModelServingResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIExternalEndpointResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIDevelopmentResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIAgentFrameworkResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIAgentToolsAndIdentityResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedTotalAIResourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AIDetails" }),
);

export type AIDetails = typeof AIDetails.Type;

export const CriticalitySourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CriticalitySourceType" }),
);

export type CriticalitySourceType = typeof CriticalitySourceType.Type;

export const FreeTrialType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FreeTrialType" }),
);

export type FreeTrialType = typeof FreeTrialType.Type;

export const ParameterValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParameterValueType" }),
);

export type ParameterValueType = typeof ParameterValueType.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Integer: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "Integer" }),
      Schema_Struct({
        IntegerList: Schema_Array(Schema_Number.check(Schema_isFinite())),
      }).annotate({ title: "IntegerList" }),
      Schema_Struct({
        Double: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "Double" }),
      Schema_Struct({
        String: Schema_String.check(schemaPattern),
      }).annotate({ title: "String" }),
      Schema_Struct({
        StringList: Schema_Array(Schema_String.check(schemaPattern)),
      }).annotate({ title: "StringList" }),
      Schema_Struct({
        Boolean: Schema_Boolean,
      }).annotate({ title: "Boolean" }),
      Schema_Struct({
        Enum: Schema_String.check(schemaPattern),
      }).annotate({ title: "Enum" }),
      Schema_Struct({
        EnumList: Schema_Array(Schema_String.check(schemaPattern)),
      }).annotate({ title: "EnumList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ParameterValue" }),
);

export type ParameterValue = typeof ParameterValue.Type;

export const ResourceOwnerAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ResourceOwnerAccount" }),
);

export type ResourceOwnerAccount = typeof ResourceOwnerAccount.Type;

export const ResourceOwnerOrg = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ResourceOwnerOrg" }),
);

export type ResourceOwnerOrg = typeof ResourceOwnerOrg.Type;

export const AwsEc2EipDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PublicIp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AllocationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AssociationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Domain: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PublicIpv4Pool: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NetworkBorderGroup: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NetworkInterfaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NetworkInterfaceOwnerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PrivateIpAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsEc2EipDetails" }),
);

export type AwsEc2EipDetails = typeof AwsEc2EipDetails.Type;

export const AwsS3AccountPublicAccessBlockDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BlockPublicAcls: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      BlockPublicPolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      IgnorePublicAcls: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      RestrictPublicBuckets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AwsS3AccountPublicAccessBlockDetails" }),
  );

export type AwsS3AccountPublicAccessBlockDetails =
  typeof AwsS3AccountPublicAccessBlockDetails.Type;

export const AwsS3ObjectDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LastModified: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ETag: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VersionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ServerSideEncryption: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SSEKMSKeyId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsS3ObjectDetails" }),
);

export type AwsS3ObjectDetails = typeof AwsS3ObjectDetails.Type;

export const AwsCloudTrailTrailDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudWatchLogsLogGroupArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CloudWatchLogsRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    HasCustomEventSelectors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    HomeRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    IncludeGlobalServiceEvents: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IsMultiRegionTrail: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IsOrganizationTrail: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    KmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    LogFileValidationEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    S3BucketName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    S3KeyPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SnsTopicArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SnsTopicName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    TrailArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsCloudTrailTrailDetails" }),
);

export type AwsCloudTrailTrailDetails = typeof AwsCloudTrailTrailDetails.Type;

export const AwsKmsKeyDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AWSAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    KeyId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KeyManager: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KeyState: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Origin: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KeyRotationStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AwsKmsKeyDetails" }),
);

export type AwsKmsKeyDetails = typeof AwsKmsKeyDetails.Type;

export const AwsLambdaLayerVersionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Version: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CompatibleRuntimes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      CreatedDate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsLambdaLayerVersionDetails" }),
);

export type AwsLambdaLayerVersionDetails =
  typeof AwsLambdaLayerVersionDetails.Type;

export const AwsSqsQueueDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KmsDataKeyReusePeriodSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    KmsMasterKeyId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    QueueName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DeadLetterTargetArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsSqsQueueDetails" }),
);

export type AwsSqsQueueDetails = typeof AwsSqsQueueDetails.Type;

export const AwsRdsEventSubscriptionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CustSubscriptionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CustomerAwsId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      EventCategoriesList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      EventSubscriptionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SnsTopicArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceIdsList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SourceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SubscriptionCreationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsEventSubscriptionDetails" }),
);

export type AwsRdsEventSubscriptionDetails =
  typeof AwsRdsEventSubscriptionDetails.Type;

export const AwsEcrContainerImageDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RegistryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RepositoryName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Architecture: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ImageDigest: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ImageTags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      ImagePublishedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcrContainerImageDetails" }),
);

export type AwsEcrContainerImageDetails =
  typeof AwsEcrContainerImageDetails.Type;

export const AwsXrayEncryptionConfigDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KeyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsXrayEncryptionConfigDetails" }),
);

export type AwsXrayEncryptionConfigDetails =
  typeof AwsXrayEncryptionConfigDetails.Type;

export const AwsEc2TransitGatewayDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DefaultRouteTablePropagation: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AutoAcceptSharedAttachments: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DefaultRouteTableAssociation: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TransitGatewayCidrBlocks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      AssociationDefaultRouteTableId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PropagationDefaultRouteTableId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VpnEcmpSupport: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DnsSupport: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MulticastSupport: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AmazonSideAsn: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsEc2TransitGatewayDetails" }),
);

export type AwsEc2TransitGatewayDetails =
  typeof AwsEc2TransitGatewayDetails.Type;

export const AwsEventSchemasRegistryDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegistryArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegistryName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEventSchemasRegistryDetails" }),
);

export type AwsEventSchemasRegistryDetails =
  typeof AwsEventSchemasRegistryDetails.Type;

export const AwsEventsEventbusDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Policy: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsEventsEventbusDetails" }),
);

export type AwsEventsEventbusDetails = typeof AwsEventsEventbusDetails.Type;

export const AwsDmsEndpointDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DatabaseName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EndpointArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EndpointIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EndpointType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EngineName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ExternalId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ExtraConnectionAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Port: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ServerName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SslMode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsDmsEndpointDetails" }),
);

export type AwsDmsEndpointDetails = typeof AwsDmsEndpointDetails.Type;

export const AwsDmsReplicationTaskDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CdcStartPosition: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CdcStartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CdcStopPosition: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MigrationType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplicationInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplicationTaskIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplicationTaskSettings: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceEndpointArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TableMappings: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TargetEndpointArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TaskData: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDmsReplicationTaskDetails" }),
);

export type AwsDmsReplicationTaskDetails =
  typeof AwsDmsReplicationTaskDetails.Type;

export const CodeRepositoryDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProviderType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ProjectName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CodeSecurityIntegrationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "CodeRepositoryDetails" }),
);

export type CodeRepositoryDetails = typeof CodeRepositoryDetails.Type;

export const Adjustment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metric: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Adjustment" }),
);

export type Adjustment = typeof Adjustment.Type;

export const CodeVulnerabilitiesFilePath = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndLine: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FileName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      FilePath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StartLine: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "CodeVulnerabilitiesFilePath" }),
);

export type CodeVulnerabilitiesFilePath =
  typeof CodeVulnerabilitiesFilePath.Type;

export const ActionRemotePortDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Port: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PortName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ActionRemotePortDetails" }),
);

export type ActionRemotePortDetails = typeof ActionRemotePortDetails.Type;

export const ActionLocalPortDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Port: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PortName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ActionLocalPortDetails" }),
);

export type ActionLocalPortDetails = typeof ActionLocalPortDetails.Type;

export const AwsApiCallActionDomainDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Domain: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsApiCallActionDomainDetails" }),
);

export type AwsApiCallActionDomainDetails =
  typeof AwsApiCallActionDomainDetails.Type;

export const Indicator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    Title: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Indicator" }),
);

export type Indicator = typeof Indicator.Type;

export const DateRangeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DateRangeUnit" }),
);

export type DateRangeUnit = typeof DateRangeUnit.Type;

export const DateRangeComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DateRangeComparison" }),
);

export type DateRangeComparison = typeof DateRangeComparison.Type;

export const ScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScopeType" }),
);

export type ScopeType = typeof ScopeType.Type;

export const FindingsTrendsStringField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingsTrendsStringField" }),
);

export type FindingsTrendsStringField = typeof FindingsTrendsStringField.Type;

export const OcsfStringField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OcsfStringField" }),
);

export type OcsfStringField = typeof OcsfStringField.Type;

export const OcsfDateField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OcsfDateField" }),
);

export type OcsfDateField = typeof OcsfDateField.Type;

export const OcsfBooleanField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OcsfBooleanField" }),
);

export type OcsfBooleanField = typeof OcsfBooleanField.Type;

export const OcsfNumberField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OcsfNumberField" }),
);

export type OcsfNumberField = typeof OcsfNumberField.Type;

export const OcsfMapField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OcsfMapField" }),
);

export type OcsfMapField = typeof OcsfMapField.Type;

export const OcsfIpField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OcsfIpField" }),
);

export type OcsfIpField = typeof OcsfIpField.Type;

export const RemediationStringField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RemediationStringField" }),
);

export type RemediationStringField = typeof RemediationStringField.Type;

export const RemediationStringFilterCondition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Value: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "RemediationStringFilterCondition" }),
  );

export type RemediationStringFilterCondition =
  typeof RemediationStringFilterCondition.Type;

export const RemediationParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern),
    Type: Schema_String.check(schemaPattern),
    Description: Schema_String.check(schemaPattern),
    Required: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "RemediationParameter" }),
);

export type RemediationParameter = typeof RemediationParameter.Type;

export const RemediationStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Phase: Schema_String.check(schemaPattern),
    Description: Schema_String.check(schemaPattern),
    Service: Schema_String.check(schemaPattern),
    Action: Schema_String.check(schemaPattern),
    Logic: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Inverse: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VerifyAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "RemediationStep" }),
);

export type RemediationStep = typeof RemediationStep.Type;

export const ResourcesTrendsStringField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourcesTrendsStringField" }),
);

export type ResourcesTrendsStringField = typeof ResourcesTrendsStringField.Type;

export const ResourcesStringField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourcesStringField" }),
);

export type ResourcesStringField = typeof ResourcesStringField.Type;

export const ResourcesDateField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourcesDateField" }),
);

export type ResourcesDateField = typeof ResourcesDateField.Type;

export const ResourcesNumberField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourcesNumberField" }),
);

export type ResourcesNumberField = typeof ResourcesNumberField.Type;

export const ResourcesMapField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourcesMapField" }),
);

export type ResourcesMapField = typeof ResourcesMapField.Type;

export const ClassificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ClassificationStatus" }),
);

export type ClassificationStatus = typeof ClassificationStatus.Type;

export const AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetails",
    }),
  );

export type AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetails =
  typeof AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetails.Type;

export const AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LaunchTemplateId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LaunchTemplateName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecification",
    }),
  );

export type AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecification =
  typeof AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecification.Type;

export const AwsCodeBuildProjectArtifactsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ArtifactIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EncryptionDisabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Location: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NamespaceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OverrideArtifactName: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Packaging: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Path: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCodeBuildProjectArtifactsDetails" }),
  );

export type AwsCodeBuildProjectArtifactsDetails =
  typeof AwsCodeBuildProjectArtifactsDetails.Type;

export const AwsCodeBuildProjectSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Location: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    GitCloneDepth: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InsecureSsl: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AwsCodeBuildProjectSource" }),
);

export type AwsCodeBuildProjectSource = typeof AwsCodeBuildProjectSource.Type;

export const AwsCodeBuildProjectVpcConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VpcId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Subnets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SecurityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "AwsCodeBuildProjectVpcConfig" }),
);

export type AwsCodeBuildProjectVpcConfig =
  typeof AwsCodeBuildProjectVpcConfig.Type;

export const AwsCloudFrontDistributionDefaultCacheBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViewerProtocolPolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsCloudFrontDistributionDefaultCacheBehavior",
    }),
  );

export type AwsCloudFrontDistributionDefaultCacheBehavior =
  typeof AwsCloudFrontDistributionDefaultCacheBehavior.Type;

export const AwsCloudFrontDistributionLogging =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Bucket: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      IncludeCookies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Prefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudFrontDistributionLogging" }),
  );

export type AwsCloudFrontDistributionLogging =
  typeof AwsCloudFrontDistributionLogging.Type;

export const AwsCloudFrontDistributionViewerCertificate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcmCertificateArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Certificate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CertificateSource: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CloudFrontDefaultCertificate: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      IamCertificateId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MinimumProtocolVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SslSupportMethod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudFrontDistributionViewerCertificate" }),
  );

export type AwsCloudFrontDistributionViewerCertificate =
  typeof AwsCloudFrontDistributionViewerCertificate.Type;

export const AwsEc2InstanceNetworkInterfacesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NetworkInterfaceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2InstanceNetworkInterfacesDetails" }),
  );

export type AwsEc2InstanceNetworkInterfacesDetails =
  typeof AwsEc2InstanceNetworkInterfacesDetails.Type;

export const AwsEc2InstanceMetadataOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HttpEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpProtocolIpv6: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpPutResponseHopLimit: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      HttpTokens: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      InstanceMetadataTags: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2InstanceMetadataOptions" }),
);

export type AwsEc2InstanceMetadataOptions =
  typeof AwsEc2InstanceMetadataOptions.Type;

export const AwsEc2InstanceMonitoringDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      State: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2InstanceMonitoringDetails" }),
);

export type AwsEc2InstanceMonitoringDetails =
  typeof AwsEc2InstanceMonitoringDetails.Type;

export const AwsEc2NetworkInterfaceAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AttachmentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeleteOnTermination: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      DeviceIndex: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      InstanceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      InstanceOwnerId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkInterfaceAttachment" }),
  );

export type AwsEc2NetworkInterfaceAttachment =
  typeof AwsEc2NetworkInterfaceAttachment.Type;

export const AwsEc2NetworkInterfaceSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      GroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkInterfaceSecurityGroup" }),
  );

export type AwsEc2NetworkInterfaceSecurityGroup =
  typeof AwsEc2NetworkInterfaceSecurityGroup.Type;

export const AwsEc2NetworkInterfaceIpV6AddressDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IpV6Address: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkInterfaceIpV6AddressDetail" }),
  );

export type AwsEc2NetworkInterfaceIpV6AddressDetail =
  typeof AwsEc2NetworkInterfaceIpV6AddressDetail.Type;

export const AwsEc2NetworkInterfacePrivateIpAddressDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PrivateIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PrivateDnsName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkInterfacePrivateIpAddressDetail" }),
  );

export type AwsEc2NetworkInterfacePrivateIpAddressDetail =
  typeof AwsEc2NetworkInterfacePrivateIpAddressDetail.Type;

export const AwsEc2VolumeAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttachTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DeleteOnTermination: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    InstanceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsEc2VolumeAttachment" }),
);

export type AwsEc2VolumeAttachment = typeof AwsEc2VolumeAttachment.Type;

export const CidrBlockAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssociationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CidrBlock: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CidrBlockState: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "CidrBlockAssociation" }),
);

export type CidrBlockAssociation = typeof CidrBlockAssociation.Type;

export const Ipv6CidrBlockAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssociationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Ipv6CidrBlock: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CidrBlockState: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Ipv6CidrBlockAssociation" }),
);

export type Ipv6CidrBlockAssociation = typeof Ipv6CidrBlockAssociation.Type;

export const AwsEc2NetworkAclAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NetworkAclAssociationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NetworkAclId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SubnetId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkAclAssociation" }),
);

export type AwsEc2NetworkAclAssociation =
  typeof AwsEc2NetworkAclAssociation.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ZoneName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SubnetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AvailabilityZone" }),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const LoadBalancerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "LoadBalancerState" }),
);

export type LoadBalancerState = typeof LoadBalancerState.Type;

export const AwsElbv2LoadBalancerAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Key: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbv2LoadBalancerAttribute" }),
);

export type AwsElbv2LoadBalancerAttribute =
  typeof AwsElbv2LoadBalancerAttribute.Type;

export const AwsElasticBeanstalkEnvironmentEnvironmentLink =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnvironmentName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LinkName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsElasticBeanstalkEnvironmentEnvironmentLink",
    }),
  );

export type AwsElasticBeanstalkEnvironmentEnvironmentLink =
  typeof AwsElasticBeanstalkEnvironmentEnvironmentLink.Type;

export const AwsElasticBeanstalkEnvironmentOptionSetting =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OptionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticBeanstalkEnvironmentOptionSetting" }),
  );

export type AwsElasticBeanstalkEnvironmentOptionSetting =
  typeof AwsElasticBeanstalkEnvironmentOptionSetting.Type;

export const AwsElasticBeanstalkEnvironmentTier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticBeanstalkEnvironmentTier" }),
  );

export type AwsElasticBeanstalkEnvironmentTier =
  typeof AwsElasticBeanstalkEnvironmentTier.Type;

export const AwsElasticsearchDomainDomainEndpointOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnforceHTTPS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      TLSSecurityPolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticsearchDomainDomainEndpointOptions" }),
  );

export type AwsElasticsearchDomainDomainEndpointOptions =
  typeof AwsElasticsearchDomainDomainEndpointOptions.Type;

export const AwsElasticsearchDomainEncryptionAtRestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsElasticsearchDomainEncryptionAtRestOptions",
    }),
  );

export type AwsElasticsearchDomainEncryptionAtRestOptions =
  typeof AwsElasticsearchDomainEncryptionAtRestOptions.Type;

export const AwsElasticsearchDomainNodeToNodeEncryptionOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsElasticsearchDomainNodeToNodeEncryptionOptions",
    }),
  );

export type AwsElasticsearchDomainNodeToNodeEncryptionOptions =
  typeof AwsElasticsearchDomainNodeToNodeEncryptionOptions.Type;

export const AwsElasticsearchDomainServiceSoftwareOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutomatedUpdateDate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Cancellable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CurrentVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NewVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UpdateAvailable: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      UpdateStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticsearchDomainServiceSoftwareOptions" }),
  );

export type AwsElasticsearchDomainServiceSoftwareOptions =
  typeof AwsElasticsearchDomainServiceSoftwareOptions.Type;

export const AwsElasticsearchDomainVPCOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AvailabilityZones: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SecurityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SubnetIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      VPCId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticsearchDomainVPCOptions" }),
  );

export type AwsElasticsearchDomainVPCOptions =
  typeof AwsElasticsearchDomainVPCOptions.Type;

export const AwsS3BucketLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DestinationBucketName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LogFilePrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3BucketLoggingConfiguration" }),
);

export type AwsS3BucketLoggingConfiguration =
  typeof AwsS3BucketLoggingConfiguration.Type;

export const AwsS3BucketBucketVersioningConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IsMfaDeleteEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3BucketBucketVersioningConfiguration" }),
  );

export type AwsS3BucketBucketVersioningConfiguration =
  typeof AwsS3BucketBucketVersioningConfiguration.Type;

export const AwsSecretsManagerSecretRotationRules =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutomaticallyAfterDays: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsSecretsManagerSecretRotationRules" }),
  );

export type AwsSecretsManagerSecretRotationRules =
  typeof AwsSecretsManagerSecretRotationRules.Type;

export const AwsIamAccessKeyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AwsIamAccessKeyStatus" }),
);

export type AwsIamAccessKeyStatus = typeof AwsIamAccessKeyStatus.Type;

export const AwsIamAttachedManagedPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PolicyArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsIamAttachedManagedPolicy" }),
);

export type AwsIamAttachedManagedPolicy =
  typeof AwsIamAttachedManagedPolicy.Type;

export const AwsIamPermissionsBoundary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PermissionsBoundaryArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PermissionsBoundaryType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamPermissionsBoundary" }),
);

export type AwsIamPermissionsBoundary = typeof AwsIamPermissionsBoundary.Type;

export const AwsIamUserPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamUserPolicy" }),
);

export type AwsIamUserPolicy = typeof AwsIamUserPolicy.Type;

export const AwsIamPolicyVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VersionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    IsDefaultVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamPolicyVersion" }),
);

export type AwsIamPolicyVersion = typeof AwsIamPolicyVersion.Type;

export const AwsApiGatewayV2RouteSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetailedMetricsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      LoggingLevel: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DataTraceEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      ThrottlingBurstLimit: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ThrottlingRateLimit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "AwsApiGatewayV2RouteSettings" }),
);

export type AwsApiGatewayV2RouteSettings =
  typeof AwsApiGatewayV2RouteSettings.Type;

export const AwsApiGatewayAccessLogSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Format: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsApiGatewayAccessLogSettings" }),
);

export type AwsApiGatewayAccessLogSettings =
  typeof AwsApiGatewayAccessLogSettings.Type;

export const AwsCorsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowOrigins: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    AllowCredentials: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ExposeHeaders: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    MaxAge: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AllowMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    AllowHeaders: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "AwsCorsConfiguration" }),
);

export type AwsCorsConfiguration = typeof AwsCorsConfiguration.Type;

export const AwsDynamoDbTableAttributeDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttributeName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AttributeType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableAttributeDefinition" }),
  );

export type AwsDynamoDbTableAttributeDefinition =
  typeof AwsDynamoDbTableAttributeDefinition.Type;

export const AwsDynamoDbTableBillingModeSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingMode: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastUpdateToPayPerRequestDateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableBillingModeSummary" }),
  );

export type AwsDynamoDbTableBillingModeSummary =
  typeof AwsDynamoDbTableBillingModeSummary.Type;

export const AwsDynamoDbTableKeySchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KeyType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsDynamoDbTableKeySchema" }),
);

export type AwsDynamoDbTableKeySchema = typeof AwsDynamoDbTableKeySchema.Type;

export const AwsDynamoDbTableProvisionedThroughput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LastDecreaseDateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastIncreaseDateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NumberOfDecreasesToday: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ReadCapacityUnits: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      WriteCapacityUnits: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableProvisionedThroughput" }),
  );

export type AwsDynamoDbTableProvisionedThroughput =
  typeof AwsDynamoDbTableProvisionedThroughput.Type;

export const AwsDynamoDbTableRestoreSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourceBackupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceTableArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RestoreDateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RestoreInProgress: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableRestoreSummary" }),
);

export type AwsDynamoDbTableRestoreSummary =
  typeof AwsDynamoDbTableRestoreSummary.Type;

export const AwsDynamoDbTableSseDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InaccessibleEncryptionDateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SseType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KmsMasterKeyArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableSseDescription" }),
);

export type AwsDynamoDbTableSseDescription =
  typeof AwsDynamoDbTableSseDescription.Type;

export const AwsDynamoDbTableStreamSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      StreamViewType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableStreamSpecification" }),
  );

export type AwsDynamoDbTableStreamSpecification =
  typeof AwsDynamoDbTableStreamSpecification.Type;

export const AwsApiGatewayMethodSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MetricsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      LoggingLevel: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DataTraceEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      ThrottlingBurstLimit: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ThrottlingRateLimit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CachingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      CacheTtlInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CacheDataEncrypted: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      RequireAuthorizationForCacheControl: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      UnauthorizedCacheControlHeaderStrategy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpMethod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourcePath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsApiGatewayMethodSettings" }),
);

export type AwsApiGatewayMethodSettings =
  typeof AwsApiGatewayMethodSettings.Type;

export const AwsApiGatewayEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Types: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "AwsApiGatewayEndpointConfiguration" }),
  );

export type AwsApiGatewayEndpointConfiguration =
  typeof AwsApiGatewayEndpointConfiguration.Type;

export const AwsCertificateManagerCertificateExtendedKeyUsage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsCertificateManagerCertificateExtendedKeyUsage",
    }),
  );

export type AwsCertificateManagerCertificateExtendedKeyUsage =
  typeof AwsCertificateManagerCertificateExtendedKeyUsage.Type;

export const AwsCertificateManagerCertificateKeyUsage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCertificateManagerCertificateKeyUsage" }),
  );

export type AwsCertificateManagerCertificateKeyUsage =
  typeof AwsCertificateManagerCertificateKeyUsage.Type;

export const AwsCertificateManagerCertificateOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateTransparencyLoggingPreference: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCertificateManagerCertificateOptions" }),
  );

export type AwsCertificateManagerCertificateOptions =
  typeof AwsCertificateManagerCertificateOptions.Type;

export const AwsRedshiftClusterClusterNode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NodeRole: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PrivateIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PublicIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterClusterNode" }),
);

export type AwsRedshiftClusterClusterNode =
  typeof AwsRedshiftClusterClusterNode.Type;

export const AwsRedshiftClusterClusterSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSecurityGroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterClusterSecurityGroup" }),
  );

export type AwsRedshiftClusterClusterSecurityGroup =
  typeof AwsRedshiftClusterClusterSecurityGroup.Type;

export const AwsRedshiftClusterClusterSnapshotCopyStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ManualSnapshotRetentionPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RetentionPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SnapshotCopyGrantName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterClusterSnapshotCopyStatus" }),
  );

export type AwsRedshiftClusterClusterSnapshotCopyStatus =
  typeof AwsRedshiftClusterClusterSnapshotCopyStatus.Type;

export const AwsRedshiftClusterDeferredMaintenanceWindow =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeferMaintenanceEndTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeferMaintenanceIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeferMaintenanceStartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterDeferredMaintenanceWindow" }),
  );

export type AwsRedshiftClusterDeferredMaintenanceWindow =
  typeof AwsRedshiftClusterDeferredMaintenanceWindow.Type;

export const AwsRedshiftClusterElasticIpStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ElasticIp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterElasticIpStatus" }),
  );

export type AwsRedshiftClusterElasticIpStatus =
  typeof AwsRedshiftClusterElasticIpStatus.Type;

export const AwsRedshiftClusterEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Port: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AwsRedshiftClusterEndpoint" }),
);

export type AwsRedshiftClusterEndpoint = typeof AwsRedshiftClusterEndpoint.Type;

export const AwsRedshiftClusterHsmStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HsmClientCertificateIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HsmConfigurationIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterHsmStatus" }),
);

export type AwsRedshiftClusterHsmStatus =
  typeof AwsRedshiftClusterHsmStatus.Type;

export const AwsRedshiftClusterIamRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplyStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    IamRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRedshiftClusterIamRole" }),
);

export type AwsRedshiftClusterIamRole = typeof AwsRedshiftClusterIamRole.Type;

export const AwsRedshiftClusterPendingModifiedValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutomatedSnapshotRetentionPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ClusterIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ClusterType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ClusterVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EncryptionType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnhancedVpcRouting: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MaintenanceTrackName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MasterUserPassword: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NodeType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NumberOfNodes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PubliclyAccessible: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterPendingModifiedValues" }),
  );

export type AwsRedshiftClusterPendingModifiedValues =
  typeof AwsRedshiftClusterPendingModifiedValues.Type;

export const AwsRedshiftClusterResizeInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AllowCancelResize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      ResizeType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterResizeInfo" }),
);

export type AwsRedshiftClusterResizeInfo =
  typeof AwsRedshiftClusterResizeInfo.Type;

export const AwsRedshiftClusterRestoreStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CurrentRestoreRateInMegaBytesPerSecond: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ElapsedTimeInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      EstimatedTimeToCompletionInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ProgressInMegaBytes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SnapshotSizeInMegaBytes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterRestoreStatus" }),
);

export type AwsRedshiftClusterRestoreStatus =
  typeof AwsRedshiftClusterRestoreStatus.Type;

export const AwsRedshiftClusterVpcSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VpcSecurityGroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterVpcSecurityGroup" }),
  );

export type AwsRedshiftClusterVpcSecurityGroup =
  typeof AwsRedshiftClusterVpcSecurityGroup.Type;

export const AwsRedshiftClusterLoggingStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BucketName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastFailureMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastFailureTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastSuccessfulDeliveryTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LoggingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      S3KeyPrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterLoggingStatus" }),
);

export type AwsRedshiftClusterLoggingStatus =
  typeof AwsRedshiftClusterLoggingStatus.Type;

export const AwsElbLoadBalancerBackendServerDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstancePort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PolicyNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerBackendServerDescription" }),
  );

export type AwsElbLoadBalancerBackendServerDescription =
  typeof AwsElbLoadBalancerBackendServerDescription.Type;

export const AwsElbLoadBalancerHealthCheck = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HealthyThreshold: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Interval: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Target: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Timeout: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      UnhealthyThreshold: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerHealthCheck" }),
);

export type AwsElbLoadBalancerHealthCheck =
  typeof AwsElbLoadBalancerHealthCheck.Type;

export const AwsElbLoadBalancerInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsElbLoadBalancerInstance" }),
);

export type AwsElbLoadBalancerInstance = typeof AwsElbLoadBalancerInstance.Type;

export const AwsElbLoadBalancerSourceSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OwnerAlias: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerSourceSecurityGroup" }),
  );

export type AwsElbLoadBalancerSourceSecurityGroup =
  typeof AwsElbLoadBalancerSourceSecurityGroup.Type;

export const AwsIamGroupPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamGroupPolicy" }),
);

export type AwsIamGroupPolicy = typeof AwsIamGroupPolicy.Type;

export const AwsIamRolePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamRolePolicy" }),
);

export type AwsIamRolePolicy = typeof AwsIamRolePolicy.Type;

export const AwsLambdaFunctionCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    S3Key: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    S3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ZipFile: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsLambdaFunctionCode" }),
);

export type AwsLambdaFunctionCode = typeof AwsLambdaFunctionCode.Type;

export const AwsLambdaFunctionDeadLetterConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TargetArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsLambdaFunctionDeadLetterConfig" }),
  );

export type AwsLambdaFunctionDeadLetterConfig =
  typeof AwsLambdaFunctionDeadLetterConfig.Type;

export const AwsLambdaFunctionLayer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CodeSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AwsLambdaFunctionLayer" }),
);

export type AwsLambdaFunctionLayer = typeof AwsLambdaFunctionLayer.Type;

export const AwsLambdaFunctionTracingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Mode: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsLambdaFunctionTracingConfig" }),
);

export type AwsLambdaFunctionTracingConfig =
  typeof AwsLambdaFunctionTracingConfig.Type;

export const AwsLambdaFunctionVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    SubnetIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    VpcId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsLambdaFunctionVpcConfig" }),
);

export type AwsLambdaFunctionVpcConfig = typeof AwsLambdaFunctionVpcConfig.Type;

export const AwsRdsDbInstanceAssociatedRole = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      FeatureName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbInstanceAssociatedRole" }),
);

export type AwsRdsDbInstanceAssociatedRole =
  typeof AwsRdsDbInstanceAssociatedRole.Type;

export const AwsRdsDbInstanceEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Port: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    HostedZoneId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbInstanceEndpoint" }),
);

export type AwsRdsDbInstanceEndpoint = typeof AwsRdsDbInstanceEndpoint.Type;

export const AwsRdsDbInstanceVpcSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcSecurityGroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbInstanceVpcSecurityGroup" }),
  );

export type AwsRdsDbInstanceVpcSecurityGroup =
  typeof AwsRdsDbInstanceVpcSecurityGroup.Type;

export const AwsRdsDbParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DbParameterGroupName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ParameterApplyStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbParameterGroup" }),
);

export type AwsRdsDbParameterGroup = typeof AwsRdsDbParameterGroup.Type;

export const AwsRdsDbOptionGroupMembership = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptionGroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbOptionGroupMembership" }),
);

export type AwsRdsDbOptionGroupMembership =
  typeof AwsRdsDbOptionGroupMembership.Type;

export const AwsRdsDbStatusInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Normal: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Status: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbStatusInfo" }),
);

export type AwsRdsDbStatusInfo = typeof AwsRdsDbStatusInfo.Type;

export const AwsRdsDbDomainMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domain: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Fqdn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    IamRoleName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbDomainMembership" }),
);

export type AwsRdsDbDomainMembership = typeof AwsRdsDbDomainMembership.Type;

export const AwsRdsDbProcessorFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbProcessorFeature" }),
);

export type AwsRdsDbProcessorFeature = typeof AwsRdsDbProcessorFeature.Type;

export const AwsSnsTopicSubscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Protocol: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsSnsTopicSubscription" }),
);

export type AwsSnsTopicSubscription = typeof AwsSnsTopicSubscription.Type;

export const AwsRdsDbClusterSnapshotDbClusterSnapshotAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttributeName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AttributeValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({
      identifier: "AwsRdsDbClusterSnapshotDbClusterSnapshotAttribute",
    }),
  );

export type AwsRdsDbClusterSnapshotDbClusterSnapshotAttribute =
  typeof AwsRdsDbClusterSnapshotDbClusterSnapshotAttribute.Type;

export const AwsRdsDbClusterAssociatedRole = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbClusterAssociatedRole" }),
);

export type AwsRdsDbClusterAssociatedRole =
  typeof AwsRdsDbClusterAssociatedRole.Type;

export const AwsRdsDbClusterOptionGroupMembership =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DbClusterOptionGroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbClusterOptionGroupMembership" }),
  );

export type AwsRdsDbClusterOptionGroupMembership =
  typeof AwsRdsDbClusterOptionGroupMembership.Type;

export const AwsRdsDbClusterMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsClusterWriter: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PromotionTier: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DbInstanceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DbClusterParameterGroupStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbClusterMember" }),
);

export type AwsRdsDbClusterMember = typeof AwsRdsDbClusterMember.Type;

export const AwsEcsClusterClusterSettingsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsClusterClusterSettingsDetails" }),
  );

export type AwsEcsClusterClusterSettingsDetails =
  typeof AwsEcsClusterClusterSettingsDetails.Type;

export const AwsEcsClusterDefaultCapacityProviderStrategyDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Base: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CapacityProvider: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Weight: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "AwsEcsClusterDefaultCapacityProviderStrategyDetails",
    }),
  );

export type AwsEcsClusterDefaultCapacityProviderStrategyDetails =
  typeof AwsEcsClusterDefaultCapacityProviderStrategyDetails.Type;

export const AwsMountPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceVolume: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ContainerPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsMountPoint" }),
);

export type AwsMountPoint = typeof AwsMountPoint.Type;

export const AwsEcsTaskDefinitionInferenceAcceleratorsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeviceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionInferenceAcceleratorsDetails",
    }),
  );

export type AwsEcsTaskDefinitionInferenceAcceleratorsDetails =
  typeof AwsEcsTaskDefinitionInferenceAcceleratorsDetails.Type;

export const AwsEcsTaskDefinitionPlacementConstraintsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Expression: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionPlacementConstraintsDetails",
    }),
  );

export type AwsEcsTaskDefinitionPlacementConstraintsDetails =
  typeof AwsEcsTaskDefinitionPlacementConstraintsDetails.Type;

export const VolumeMount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MountPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "VolumeMount" }),
);

export type VolumeMount = typeof VolumeMount.Type;

export const AwsEcsServiceCapacityProviderStrategyDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Base: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CapacityProvider: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Weight: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsEcsServiceCapacityProviderStrategyDetails" }),
  );

export type AwsEcsServiceCapacityProviderStrategyDetails =
  typeof AwsEcsServiceCapacityProviderStrategyDetails.Type;

export const AwsEcsServiceDeploymentControllerDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServiceDeploymentControllerDetails" }),
  );

export type AwsEcsServiceDeploymentControllerDetails =
  typeof AwsEcsServiceDeploymentControllerDetails.Type;

export const AwsEcsServiceLoadBalancersDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ContainerPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LoadBalancerName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TargetGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServiceLoadBalancersDetails" }),
  );

export type AwsEcsServiceLoadBalancersDetails =
  typeof AwsEcsServiceLoadBalancersDetails.Type;

export const AwsEcsServicePlacementConstraintsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Expression: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServicePlacementConstraintsDetails" }),
  );

export type AwsEcsServicePlacementConstraintsDetails =
  typeof AwsEcsServicePlacementConstraintsDetails.Type;

export const AwsEcsServicePlacementStrategiesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Field: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServicePlacementStrategiesDetails" }),
  );

export type AwsEcsServicePlacementStrategiesDetails =
  typeof AwsEcsServicePlacementStrategiesDetails.Type;

export const AwsEcsServiceServiceRegistriesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ContainerPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Port: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RegistryArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServiceServiceRegistriesDetails" }),
  );

export type AwsEcsServiceServiceRegistriesDetails =
  typeof AwsEcsServiceServiceRegistriesDetails.Type;

export const AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails",
    }),
  );

export type AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails =
  typeof AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails.Type;

export const AwsAutoScalingLaunchConfigurationMetadataOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HttpEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpPutResponseHopLimit: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      HttpTokens: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsAutoScalingLaunchConfigurationMetadataOptions",
    }),
  );

export type AwsAutoScalingLaunchConfigurationMetadataOptions =
  typeof AwsAutoScalingLaunchConfigurationMetadataOptions.Type;

export const AwsEc2VpnConnectionVgwTelemetryDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptedRouteCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CertificateArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastStatusChange: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OutsideIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StatusMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2VpnConnectionVgwTelemetryDetails" }),
  );

export type AwsEc2VpnConnectionVgwTelemetryDetails =
  typeof AwsEc2VpnConnectionVgwTelemetryDetails.Type;

export const AwsEc2VpnConnectionRoutesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationCidrBlock: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      State: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2VpnConnectionRoutesDetails" }),
  );

export type AwsEc2VpnConnectionRoutesDetails =
  typeof AwsEc2VpnConnectionRoutesDetails.Type;

export const AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetails",
    }),
  );

export type AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetails =
  typeof AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetails.Type;

export const AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier:
        "AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails",
    }),
  );

export type AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails =
  typeof AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails.Type;

export const AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutomatedUpdateDate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Cancellable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CurrentVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NewVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UpdateAvailable: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      UpdateStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OptionalDeployment: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({
      identifier: "AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails",
    }),
  );

export type AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails =
  typeof AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails.Type;

export const AwsOpenSearchServiceDomainDomainEndpointOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomEndpointCertificateArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CustomEndpointEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      EnforceHTTPS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CustomEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TLSSecurityPolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsOpenSearchServiceDomainDomainEndpointOptionsDetails",
    }),
  );

export type AwsOpenSearchServiceDomainDomainEndpointOptionsDetails =
  typeof AwsOpenSearchServiceDomainDomainEndpointOptionsDetails.Type;

export const AwsOpenSearchServiceDomainVpcOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SubnetIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "AwsOpenSearchServiceDomainVpcOptionsDetails" }),
  );

export type AwsOpenSearchServiceDomainVpcOptionsDetails =
  typeof AwsOpenSearchServiceDomainVpcOptionsDetails.Type;

export const AwsEc2VpcEndpointServiceServiceTypeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2VpcEndpointServiceServiceTypeDetails" }),
  );

export type AwsEc2VpcEndpointServiceServiceTypeDetails =
  typeof AwsEc2VpcEndpointServiceServiceTypeDetails.Type;

export const AwsWafRateBasedRuleMatchPredicate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Negated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRateBasedRuleMatchPredicate" }),
  );

export type AwsWafRateBasedRuleMatchPredicate =
  typeof AwsWafRateBasedRuleMatchPredicate.Type;

export const AwsWafRegionalRateBasedRuleMatchPredicate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Negated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRegionalRateBasedRuleMatchPredicate" }),
  );

export type AwsWafRegionalRateBasedRuleMatchPredicate =
  typeof AwsWafRegionalRateBasedRuleMatchPredicate.Type;

export const AwsEcrRepositoryImageScanningConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ScanOnPush: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsEcrRepositoryImageScanningConfigurationDetails",
    }),
  );

export type AwsEcrRepositoryImageScanningConfigurationDetails =
  typeof AwsEcrRepositoryImageScanningConfigurationDetails.Type;

export const AwsEcrRepositoryLifecyclePolicyDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LifecyclePolicyText: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegistryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcrRepositoryLifecyclePolicyDetails" }),
  );

export type AwsEcrRepositoryLifecyclePolicyDetails =
  typeof AwsEcrRepositoryLifecyclePolicyDetails.Type;

export const AwsEksClusterResourcesVpcConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecurityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SubnetIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      EndpointPublicAccess: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AwsEksClusterResourcesVpcConfigDetails" }),
  );

export type AwsEksClusterResourcesVpcConfigDetails =
  typeof AwsEksClusterResourcesVpcConfigDetails.Type;

export const AwsNetworkFirewallFirewallSubnetMappingsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubnetId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsNetworkFirewallFirewallSubnetMappingsDetails",
    }),
  );

export type AwsNetworkFirewallFirewallSubnetMappingsDetails =
  typeof AwsNetworkFirewallFirewallSubnetMappingsDetails.Type;

export const AwsRdsDbSecurityGroupEc2SecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Ec2SecurityGroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Ec2SecurityGroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Ec2SecurityGroupOwnerId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbSecurityGroupEc2SecurityGroup" }),
  );

export type AwsRdsDbSecurityGroupEc2SecurityGroup =
  typeof AwsRdsDbSecurityGroupEc2SecurityGroup.Type;

export const AwsRdsDbSecurityGroupIpRange = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CidrIp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbSecurityGroupIpRange" }),
);

export type AwsRdsDbSecurityGroupIpRange =
  typeof AwsRdsDbSecurityGroupIpRange.Type;

export const AwsKinesisStreamStreamEncryptionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EncryptionType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KeyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsKinesisStreamStreamEncryptionDetails" }),
  );

export type AwsKinesisStreamStreamEncryptionDetails =
  typeof AwsKinesisStreamStreamEncryptionDetails.Type;

export const AwsEfsAccessPointPosixUserDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Gid: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SecondaryGids: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Uid: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEfsAccessPointPosixUserDetails" }),
  );

export type AwsEfsAccessPointPosixUserDetails =
  typeof AwsEfsAccessPointPosixUserDetails.Type;

export const AwsCloudFormationStackDriftInformationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StackDriftStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsCloudFormationStackDriftInformationDetails",
    }),
  );

export type AwsCloudFormationStackDriftInformationDetails =
  typeof AwsCloudFormationStackDriftInformationDetails.Type;

export const AwsCloudFormationStackOutputsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OutputKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OutputValue: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudFormationStackOutputsDetails" }),
  );

export type AwsCloudFormationStackOutputsDetails =
  typeof AwsCloudFormationStackOutputsDetails.Type;

export const AwsCloudWatchAlarmDimensionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudWatchAlarmDimensionsDetails" }),
  );

export type AwsCloudWatchAlarmDimensionsDetails =
  typeof AwsCloudWatchAlarmDimensionsDetails.Type;

export const AwsEc2VpcPeeringConnectionStatusDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Code: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2VpcPeeringConnectionStatusDetails" }),
  );

export type AwsEc2VpcPeeringConnectionStatusDetails =
  typeof AwsEc2VpcPeeringConnectionStatusDetails.Type;

export const AwsWafRegionalRulePredicateListDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Negated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRegionalRulePredicateListDetails" }),
  );

export type AwsWafRegionalRulePredicateListDetails =
  typeof AwsWafRegionalRulePredicateListDetails.Type;

export const AwsWafRulePredicateListDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Negated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRulePredicateListDetails" }),
);

export type AwsWafRulePredicateListDetails =
  typeof AwsWafRulePredicateListDetails.Type;

export const AwsBackupBackupVaultNotificationsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BackupVaultEvents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SnsTopicArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsBackupBackupVaultNotificationsDetails" }),
  );

export type AwsBackupBackupVaultNotificationsDetails =
  typeof AwsBackupBackupVaultNotificationsDetails.Type;

export const AwsBackupRecoveryPointCalculatedLifecycleDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeleteAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MoveToColdStorageAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsBackupRecoveryPointCalculatedLifecycleDetails",
    }),
  );

export type AwsBackupRecoveryPointCalculatedLifecycleDetails =
  typeof AwsBackupRecoveryPointCalculatedLifecycleDetails.Type;

export const AwsBackupRecoveryPointCreatedByDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BackupPlanArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupPlanId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupPlanVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupRuleId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsBackupRecoveryPointCreatedByDetails" }),
  );

export type AwsBackupRecoveryPointCreatedByDetails =
  typeof AwsBackupRecoveryPointCreatedByDetails.Type;

export const AwsBackupRecoveryPointLifecycleDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeleteAfterDays: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MoveToColdStorageAfterDays: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsBackupRecoveryPointLifecycleDetails" }),
  );

export type AwsBackupRecoveryPointLifecycleDetails =
  typeof AwsBackupRecoveryPointLifecycleDetails.Type;

export const AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MinimumInstanceMetadataServiceVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetails",
    }),
  );

export type AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetails =
  typeof AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetails.Type;

export const AwsWafv2VisibilityConfigDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CloudWatchMetricsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MetricName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SampledRequestsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AwsWafv2VisibilityConfigDetails" }),
);

export type AwsWafv2VisibilityConfigDetails =
  typeof AwsWafv2VisibilityConfigDetails.Type;

export const PropagatingVgwSetDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GatewayId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "PropagatingVgwSetDetails" }),
);

export type PropagatingVgwSetDetails = typeof PropagatingVgwSetDetails.Type;

export const RouteSetDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CarrierGatewayId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CoreNetworkArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DestinationCidrBlock: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DestinationIpv6CidrBlock: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DestinationPrefixListId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EgressOnlyInternetGatewayId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    GatewayId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    InstanceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    InstanceOwnerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    LocalGatewayId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NatGatewayId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NetworkInterfaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Origin: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    TransitGatewayId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VpcPeeringConnectionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "RouteSetDetails" }),
);

export type RouteSetDetails = typeof RouteSetDetails.Type;

export const AwsAmazonMqBrokerEncryptionOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UseAwsOwnedKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AwsAmazonMqBrokerEncryptionOptionsDetails" }),
  );

export type AwsAmazonMqBrokerEncryptionOptionsDetails =
  typeof AwsAmazonMqBrokerEncryptionOptionsDetails.Type;

export const AwsAmazonMqBrokerLdapServerMetadataDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Hosts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      RoleBase: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RoleName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RoleSearchMatching: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RoleSearchSubtree: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      ServiceAccountUsername: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserBase: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserRoleName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserSearchMatching: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserSearchSubtree: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AwsAmazonMqBrokerLdapServerMetadataDetails" }),
  );

export type AwsAmazonMqBrokerLdapServerMetadataDetails =
  typeof AwsAmazonMqBrokerLdapServerMetadataDetails.Type;

export const AwsAmazonMqBrokerMaintenanceWindowStartTimeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DayOfWeek: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TimeOfDay: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TimeZone: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsAmazonMqBrokerMaintenanceWindowStartTimeDetails",
    }),
  );

export type AwsAmazonMqBrokerMaintenanceWindowStartTimeDetails =
  typeof AwsAmazonMqBrokerMaintenanceWindowStartTimeDetails.Type;

export const AwsAmazonMqBrokerUsersDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PendingChange: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Username: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsAmazonMqBrokerUsersDetails" }),
);

export type AwsAmazonMqBrokerUsersDetails =
  typeof AwsAmazonMqBrokerUsersDetails.Type;

export const AwsAppSyncGraphQlApiOpenIdConnectConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthTtL: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ClientId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      IatTtL: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Issuer: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsAppSyncGraphQlApiOpenIdConnectConfigDetails",
    }),
  );

export type AwsAppSyncGraphQlApiOpenIdConnectConfigDetails =
  typeof AwsAppSyncGraphQlApiOpenIdConnectConfigDetails.Type;

export const AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthorizerResultTtlInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      AuthorizerUri: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      IdentityValidationExpression: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails",
    }),
  );

export type AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails =
  typeof AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails.Type;

export const AwsAppSyncGraphQlApiUserPoolConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppIdClientRegex: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AwsRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DefaultAction: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserPoolId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsAppSyncGraphQlApiUserPoolConfigDetails" }),
  );

export type AwsAppSyncGraphQlApiUserPoolConfigDetails =
  typeof AwsAppSyncGraphQlApiUserPoolConfigDetails.Type;

export const AwsAppSyncGraphQlApiLogConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudWatchLogsRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ExcludeVerboseContent: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      FieldLogLevel: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsAppSyncGraphQlApiLogConfigDetails" }),
  );

export type AwsAppSyncGraphQlApiLogConfigDetails =
  typeof AwsAppSyncGraphQlApiLogConfigDetails.Type;

export const AwsGuardDutyDetectorFeaturesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsGuardDutyDetectorFeaturesDetails" }),
  );

export type AwsGuardDutyDetectorFeaturesDetails =
  typeof AwsGuardDutyDetectorFeaturesDetails.Type;

export const AwsStepFunctionStateMachineTracingConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsStepFunctionStateMachineTracingConfigurationDetails",
    }),
  );

export type AwsStepFunctionStateMachineTracingConfigurationDetails =
  typeof AwsStepFunctionStateMachineTracingConfigurationDetails.Type;

export const AwsEventsEndpointEventBusesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventBusArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEventsEndpointEventBusesDetails" }),
  );

export type AwsEventsEndpointEventBusesDetails =
  typeof AwsEventsEndpointEventBusesDetails.Type;

export const AwsEventsEndpointReplicationConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      State: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEventsEndpointReplicationConfigDetails" }),
  );

export type AwsEventsEndpointReplicationConfigDetails =
  typeof AwsEventsEndpointReplicationConfigDetails.Type;

export const AwsDmsReplicationInstanceReplicationSubnetGroupDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationSubnetGroupIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsDmsReplicationInstanceReplicationSubnetGroupDetails",
    }),
  );

export type AwsDmsReplicationInstanceReplicationSubnetGroupDetails =
  typeof AwsDmsReplicationInstanceReplicationSubnetGroupDetails.Type;

export const AwsDmsReplicationInstanceVpcSecurityGroupsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcSecurityGroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsDmsReplicationInstanceVpcSecurityGroupsDetails",
    }),
  );

export type AwsDmsReplicationInstanceVpcSecurityGroupsDetails =
  typeof AwsDmsReplicationInstanceVpcSecurityGroupsDetails.Type;

export const AwsRoute53HostedZoneVpcDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Region: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRoute53HostedZoneVpcDetails" }),
);

export type AwsRoute53HostedZoneVpcDetails =
  typeof AwsRoute53HostedZoneVpcDetails.Type;

export const AwsS3AccessPointVpcConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3AccessPointVpcConfigurationDetails" }),
  );

export type AwsS3AccessPointVpcConfigurationDetails =
  typeof AwsS3AccessPointVpcConfigurationDetails.Type;

export const AwsEc2ClientVpnEndpointConnectionLogOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CloudwatchLogGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CloudwatchLogStream: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2ClientVpnEndpointConnectionLogOptionsDetails",
    }),
  );

export type AwsEc2ClientVpnEndpointConnectionLogOptionsDetails =
  typeof AwsEc2ClientVpnEndpointConnectionLogOptionsDetails.Type;

export const AwsEc2ClientVpnEndpointClientLoginBannerOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      BannerText: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2ClientVpnEndpointClientLoginBannerOptionsDetails",
    }),
  );

export type AwsEc2ClientVpnEndpointClientLoginBannerOptionsDetails =
  typeof AwsEc2ClientVpnEndpointClientLoginBannerOptionsDetails.Type;

export const IpOrganizationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Asn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AsnOrg: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Isp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Org: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "IpOrganizationDetails" }),
);

export type IpOrganizationDetails = typeof IpOrganizationDetails.Type;

export const Country = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CountryCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CountryName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Country" }),
);

export type Country = typeof Country.Type;

export const City = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CityName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "City" }),
);

export type City = typeof City.Type;

export const GeoLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Lon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lat: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "GeoLocation" }),
);

export type GeoLocation = typeof GeoLocation.Type;

export const ActionLocalIpDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpAddressV4: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ActionLocalIpDetails" }),
);

export type ActionLocalIpDetails = typeof ActionLocalIpDetails.Type;

export const NetworkGeoLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    City: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Country: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Lat: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "NetworkGeoLocation" }),
);

export type NetworkGeoLocation = typeof NetworkGeoLocation.Type;

export const NetworkAutonomousSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Number: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "NetworkAutonomousSystem" }),
);

export type NetworkAutonomousSystem = typeof NetworkAutonomousSystem.Type;

export const IntegerConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DefaultValue: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Max: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "IntegerConfigurationOptions" }),
);

export type IntegerConfigurationOptions =
  typeof IntegerConfigurationOptions.Type;

export const IntegerListConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DefaultValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Max: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MaxItems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "IntegerListConfigurationOptions" }),
);

export type IntegerListConfigurationOptions =
  typeof IntegerListConfigurationOptions.Type;

export const DoubleConfigurationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Min: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DoubleConfigurationOptions" }),
);

export type DoubleConfigurationOptions = typeof DoubleConfigurationOptions.Type;

export const StringConfigurationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Re2Expression: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ExpressionDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "StringConfigurationOptions" }),
);

export type StringConfigurationOptions = typeof StringConfigurationOptions.Type;

export const StringListConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DefaultValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Re2Expression: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MaxItems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ExpressionDescription: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "StringListConfigurationOptions" }),
);

export type StringListConfigurationOptions =
  typeof StringListConfigurationOptions.Type;

export const BooleanConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DefaultValue: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "BooleanConfigurationOptions" }),
);

export type BooleanConfigurationOptions =
  typeof BooleanConfigurationOptions.Type;

export const EnumConfigurationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AllowedValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "EnumConfigurationOptions" }),
);

export type EnumConfigurationOptions = typeof EnumConfigurationOptions.Type;

export const EnumListConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DefaultValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      MaxItems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      AllowedValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "EnumListConfigurationOptions" }),
);

export type EnumListConfigurationOptions =
  typeof EnumListConfigurationOptions.Type;

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OnDemandAllocationStrategy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OnDemandBaseCapacity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      OnDemandPercentageAboveBaseCapacity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SpotAllocationStrategy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SpotInstancePools: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SpotMaxPrice: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetails",
    }),
  );

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetails =
  typeof AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetails.Type;

export const AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetails",
    }),
  );

export type AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetails =
  typeof AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetails.Type;

export const AwsCodeBuildProjectEnvironmentRegistryCredential =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Credential: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CredentialProvider: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsCodeBuildProjectEnvironmentRegistryCredential",
    }),
  );

export type AwsCodeBuildProjectEnvironmentRegistryCredential =
  typeof AwsCodeBuildProjectEnvironmentRegistryCredential.Type;

export const AwsCodeBuildProjectLogsConfigCloudWatchLogsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsCodeBuildProjectLogsConfigCloudWatchLogsDetails",
    }),
  );

export type AwsCodeBuildProjectLogsConfigCloudWatchLogsDetails =
  typeof AwsCodeBuildProjectLogsConfigCloudWatchLogsDetails.Type;

export const AwsCodeBuildProjectLogsConfigS3LogsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EncryptionDisabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Location: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCodeBuildProjectLogsConfigS3LogsDetails" }),
  );

export type AwsCodeBuildProjectLogsConfigS3LogsDetails =
  typeof AwsCodeBuildProjectLogsConfigS3LogsDetails.Type;

export const AwsCloudFrontDistributionCacheBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViewerProtocolPolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudFrontDistributionCacheBehavior" }),
  );

export type AwsCloudFrontDistributionCacheBehavior =
  typeof AwsCloudFrontDistributionCacheBehavior.Type;

export const AwsEc2SecurityGroupUserIdGroupPair =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      GroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PeeringStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VpcId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VpcPeeringConnectionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2SecurityGroupUserIdGroupPair" }),
  );

export type AwsEc2SecurityGroupUserIdGroupPair =
  typeof AwsEc2SecurityGroupUserIdGroupPair.Type;

export const AwsEc2SecurityGroupIpRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CidrIp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsEc2SecurityGroupIpRange" }),
);

export type AwsEc2SecurityGroupIpRange = typeof AwsEc2SecurityGroupIpRange.Type;

export const AwsEc2SecurityGroupIpv6Range = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CidrIpv6: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2SecurityGroupIpv6Range" }),
);

export type AwsEc2SecurityGroupIpv6Range =
  typeof AwsEc2SecurityGroupIpv6Range.Type;

export const AwsEc2SecurityGroupPrefixListId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PrefixListId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2SecurityGroupPrefixListId" }),
);

export type AwsEc2SecurityGroupPrefixListId =
  typeof AwsEc2SecurityGroupPrefixListId.Type;

export const IcmpTypeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IcmpTypeCode" }),
);

export type IcmpTypeCode = typeof IcmpTypeCode.Type;

export const PortRangeFromTo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    From: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    To: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PortRangeFromTo" }),
);

export type PortRangeFromTo = typeof PortRangeFromTo.Type;

export const AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AvailabilityZoneCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetails",
    }),
  );

export type AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetails =
  typeof AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetails.Type;

export const AwsElasticsearchDomainLogPublishingOptionsLogConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudWatchLogsLogGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsElasticsearchDomainLogPublishingOptionsLogConfig",
    }),
  );

export type AwsElasticsearchDomainLogPublishingOptionsLogConfig =
  typeof AwsElasticsearchDomainLogPublishingOptionsLogConfig.Type;

export const AwsS3BucketWebsiteConfigurationRedirectTo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Hostname: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Protocol: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3BucketWebsiteConfigurationRedirectTo" }),
  );

export type AwsS3BucketWebsiteConfigurationRedirectTo =
  typeof AwsS3BucketWebsiteConfigurationRedirectTo.Type;

export const AwsIamAccessKeySessionContextAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MfaAuthenticated: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      CreationDate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsIamAccessKeySessionContextAttributes" }),
  );

export type AwsIamAccessKeySessionContextAttributes =
  typeof AwsIamAccessKeySessionContextAttributes.Type;

export const AwsIamAccessKeySessionContextSessionIssuer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PrincipalId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsIamAccessKeySessionContextSessionIssuer" }),
  );

export type AwsIamAccessKeySessionContextSessionIssuer =
  typeof AwsIamAccessKeySessionContextSessionIssuer.Type;

export const AwsDynamoDbTableProjection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NonKeyAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    ProjectionType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsDynamoDbTableProjection" }),
);

export type AwsDynamoDbTableProjection = typeof AwsDynamoDbTableProjection.Type;

export const AwsDynamoDbTableProvisionedThroughputOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReadCapacityUnits: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "AwsDynamoDbTableProvisionedThroughputOverride",
    }),
  );

export type AwsDynamoDbTableProvisionedThroughputOverride =
  typeof AwsDynamoDbTableProvisionedThroughputOverride.Type;

export const AwsSsmComplianceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CompliantCriticalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantHighCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantMediumCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ExecutionType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NonCompliantCriticalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantInformationalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NonCompliantInformationalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantUnspecifiedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NonCompliantLowCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NonCompliantHighCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantLowCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ComplianceType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PatchBaselineId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    OverallSeverity: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NonCompliantMediumCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NonCompliantUnspecifiedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PatchGroup: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsSsmComplianceSummary" }),
);

export type AwsSsmComplianceSummary = typeof AwsSsmComplianceSummary.Type;

export const AwsCertificateManagerCertificateResourceRecord =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsCertificateManagerCertificateResourceRecord",
    }),
  );

export type AwsCertificateManagerCertificateResourceRecord =
  typeof AwsCertificateManagerCertificateResourceRecord.Type;

export const AwsRedshiftClusterClusterParameterStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ParameterName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ParameterApplyStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ParameterApplyErrorDescription: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterClusterParameterStatus" }),
  );

export type AwsRedshiftClusterClusterParameterStatus =
  typeof AwsRedshiftClusterClusterParameterStatus.Type;

export const AwsElbLoadBalancerListener = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstancePort: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InstanceProtocol: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    LoadBalancerPort: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Protocol: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SslCertificateId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsElbLoadBalancerListener" }),
);

export type AwsElbLoadBalancerListener = typeof AwsElbLoadBalancerListener.Type;

export const AwsElbLoadBalancerAccessLog = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EmitInterval: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      S3BucketName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      S3BucketPrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerAccessLog" }),
);

export type AwsElbLoadBalancerAccessLog =
  typeof AwsElbLoadBalancerAccessLog.Type;

export const AwsElbLoadBalancerConnectionDraining =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Timeout: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerConnectionDraining" }),
  );

export type AwsElbLoadBalancerConnectionDraining =
  typeof AwsElbLoadBalancerConnectionDraining.Type;

export const AwsElbLoadBalancerConnectionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdleTimeout: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerConnectionSettings" }),
  );

export type AwsElbLoadBalancerConnectionSettings =
  typeof AwsElbLoadBalancerConnectionSettings.Type;

export const AwsElbLoadBalancerCrossZoneLoadBalancing =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsElbLoadBalancerCrossZoneLoadBalancing" }),
  );

export type AwsElbLoadBalancerCrossZoneLoadBalancing =
  typeof AwsElbLoadBalancerCrossZoneLoadBalancing.Type;

export const AwsElbLoadBalancerAdditionalAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Key: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerAdditionalAttribute" }),
  );

export type AwsElbLoadBalancerAdditionalAttribute =
  typeof AwsElbLoadBalancerAdditionalAttribute.Type;

export const AwsElbAppCookieStickinessPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CookieName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PolicyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbAppCookieStickinessPolicy" }),
);

export type AwsElbAppCookieStickinessPolicy =
  typeof AwsElbAppCookieStickinessPolicy.Type;

export const AwsElbLbCookieStickinessPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CookieExpirationPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PolicyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbLbCookieStickinessPolicy" }),
);

export type AwsElbLbCookieStickinessPolicy =
  typeof AwsElbLbCookieStickinessPolicy.Type;

export const AwsIamInstanceProfileRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AssumeRolePolicyDocument: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(131072),
          schemaPattern_8,
        ),
      ),
    ),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Path: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RoleId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RoleName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamInstanceProfileRole" }),
);

export type AwsIamInstanceProfileRole = typeof AwsIamInstanceProfileRole.Type;

export const AwsLambdaFunctionEnvironmentError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ErrorCode: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsLambdaFunctionEnvironmentError" }),
  );

export type AwsLambdaFunctionEnvironmentError =
  typeof AwsLambdaFunctionEnvironmentError.Type;

export const AwsRdsPendingCloudWatchLogsExports =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LogTypesToEnable: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      LogTypesToDisable: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "AwsRdsPendingCloudWatchLogsExports" }),
  );

export type AwsRdsPendingCloudWatchLogsExports =
  typeof AwsRdsPendingCloudWatchLogsExports.Type;

export const WafAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "WafAction" }),
);

export type WafAction = typeof WafAction.Type;

export const WafExcludedRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "WafExcludedRule" }),
);

export type WafExcludedRule = typeof WafExcludedRule.Type;

export const WafOverrideAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "WafOverrideAction" }),
);

export type WafOverrideAction = typeof WafOverrideAction.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Condition: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ContainerName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Hostname: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      IpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Command: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Interval: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Retries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      StartPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Timeout: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerPath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReadOnly: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      SourceVolume: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      HostPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Protocol: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CredentialsParameter: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsSecretsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ValueFrom: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionContainerDefinitionsSecretsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsSecretsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsSecretsDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HardLimit: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SoftLimit: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReadOnly: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      SourceContainer: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetails.Type;

export const AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetails",
    }),
  );

export type AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetails =
  typeof AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetails.Type;

export const AwsEcsTaskDefinitionVolumesHostDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourcePath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsTaskDefinitionVolumesHostDetails" }),
  );

export type AwsEcsTaskDefinitionVolumesHostDetails =
  typeof AwsEcsTaskDefinitionVolumesHostDetails.Type;

export const AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Rollback: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier:
        "AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails",
    }),
  );

export type AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails =
  typeof AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails.Type;

export const AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssignPublicIp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SecurityGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Subnets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({
      identifier: "AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails",
    }),
  );

export type AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails =
  typeof AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails.Type;

export const AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeleteOnTermination: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Iops: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SnapshotId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VolumeSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      VolumeType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetails",
    }),
  );

export type AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetails =
  typeof AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetails.Type;

export const AwsEc2VpnConnectionOptionsTunnelOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DpdTimeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      IkeVersions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      OutsideIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Phase1DhGroupNumbers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      Phase1EncryptionAlgorithms: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Phase1IntegrityAlgorithms: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Phase1LifetimeSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Phase2DhGroupNumbers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      Phase2EncryptionAlgorithms: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Phase2IntegrityAlgorithms: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Phase2LifetimeSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PreSharedKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RekeyFuzzPercentage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RekeyMarginTimeSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ReplayWindowSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      TunnelInsideCidr: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2VpnConnectionOptionsTunnelOptionsDetails",
    }),
  );

export type AwsEc2VpnConnectionOptionsTunnelOptionsDetails =
  typeof AwsEc2VpnConnectionOptionsTunnelOptionsDetails.Type;

export const AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AvailabilityZoneCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetails",
    }),
  );

export type AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetails =
  typeof AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetails.Type;

export const AwsOpenSearchServiceDomainLogPublishingOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudWatchLogsLogGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsOpenSearchServiceDomainLogPublishingOption",
    }),
  );

export type AwsOpenSearchServiceDomainLogPublishingOption =
  typeof AwsOpenSearchServiceDomainLogPublishingOption.Type;

export const AwsOpenSearchServiceDomainMasterUserOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MasterUserArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MasterUserName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MasterUserPassword: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsOpenSearchServiceDomainMasterUserOptionsDetails",
    }),
  );

export type AwsOpenSearchServiceDomainMasterUserOptionsDetails =
  typeof AwsOpenSearchServiceDomainMasterUserOptionsDetails.Type;

export const AwsEksClusterLoggingClusterLoggingDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Types: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "AwsEksClusterLoggingClusterLoggingDetails" }),
  );

export type AwsEksClusterLoggingClusterLoggingDetails =
  typeof AwsEksClusterLoggingClusterLoggingDetails.Type;

export const FirewallPolicyStatefulRuleGroupReferencesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "FirewallPolicyStatefulRuleGroupReferencesDetails",
    }),
  );

export type FirewallPolicyStatefulRuleGroupReferencesDetails =
  typeof FirewallPolicyStatefulRuleGroupReferencesDetails.Type;

export const FirewallPolicyStatelessRuleGroupReferencesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Priority: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "FirewallPolicyStatelessRuleGroupReferencesDetails",
    }),
  );

export type FirewallPolicyStatelessRuleGroupReferencesDetails =
  typeof FirewallPolicyStatelessRuleGroupReferencesDetails.Type;

export const AwsEfsAccessPointRootDirectoryCreationInfoDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OwnerGid: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OwnerUid: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEfsAccessPointRootDirectoryCreationInfoDetails",
    }),
  );

export type AwsEfsAccessPointRootDirectoryCreationInfoDetails =
  typeof AwsEfsAccessPointRootDirectoryCreationInfoDetails.Type;

export const VpcInfoCidrBlockSetDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CidrBlock: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "VpcInfoCidrBlockSetDetails" }),
);

export type VpcInfoCidrBlockSetDetails = typeof VpcInfoCidrBlockSetDetails.Type;

export const VpcInfoIpv6CidrBlockSetDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Ipv6CidrBlock: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "VpcInfoIpv6CidrBlockSetDetails" }),
);

export type VpcInfoIpv6CidrBlockSetDetails =
  typeof VpcInfoIpv6CidrBlockSetDetails.Type;

export const VpcInfoPeeringOptionsDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AllowDnsResolutionFromRemoteVpc: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      AllowEgressFromLocalClassicLinkToRemoteVpc: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      AllowEgressFromLocalVpcToRemoteClassicLink: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "VpcInfoPeeringOptionsDetails" }),
);

export type VpcInfoPeeringOptionsDetails =
  typeof VpcInfoPeeringOptionsDetails.Type;

export const AwsWafRegionalRuleGroupRulesActionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRegionalRuleGroupRulesActionDetails" }),
  );

export type AwsWafRegionalRuleGroupRulesActionDetails =
  typeof AwsWafRegionalRuleGroupRulesActionDetails.Type;

export const AwsWafRegionalWebAclRulesListActionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRegionalWebAclRulesListActionDetails" }),
  );

export type AwsWafRegionalWebAclRulesListActionDetails =
  typeof AwsWafRegionalWebAclRulesListActionDetails.Type;

export const AwsWafRegionalWebAclRulesListOverrideActionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsWafRegionalWebAclRulesListOverrideActionDetails",
    }),
  );

export type AwsWafRegionalWebAclRulesListOverrideActionDetails =
  typeof AwsWafRegionalWebAclRulesListOverrideActionDetails.Type;

export const AwsWafRuleGroupRulesActionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRuleGroupRulesActionDetails" }),
  );

export type AwsWafRuleGroupRulesActionDetails =
  typeof AwsWafRuleGroupRulesActionDetails.Type;

export const AwsEcsTaskVolumeHostDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourcePath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsTaskVolumeHostDetails" }),
);

export type AwsEcsTaskVolumeHostDetails =
  typeof AwsEcsTaskVolumeHostDetails.Type;

export const AwsEc2LaunchTemplateDataCpuOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ThreadsPerCore: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsEc2LaunchTemplateDataCpuOptionsDetails" }),
  );

export type AwsEc2LaunchTemplateDataCpuOptionsDetails =
  typeof AwsEc2LaunchTemplateDataCpuOptionsDetails.Type;

export const AwsEc2LaunchTemplateDataCreditSpecificationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CpuCredits: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataCreditSpecificationDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataCreditSpecificationDetails =
  typeof AwsEc2LaunchTemplateDataCreditSpecificationDetails.Type;

export const AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetails =
  typeof AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetails.Type;

export const AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Count: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetails =
  typeof AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetails.Type;

export const AwsEc2LaunchTemplateDataEnclaveOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataEnclaveOptionsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataEnclaveOptionsDetails =
  typeof AwsEc2LaunchTemplateDataEnclaveOptionsDetails.Type;

export const AwsEc2LaunchTemplateDataHibernationOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Configured: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataHibernationOptionsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataHibernationOptionsDetails =
  typeof AwsEc2LaunchTemplateDataHibernationOptionsDetails.Type;

export const AwsEc2LaunchTemplateDataIamInstanceProfileDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataIamInstanceProfileDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataIamInstanceProfileDetails =
  typeof AwsEc2LaunchTemplateDataIamInstanceProfileDetails.Type;

export const AwsEc2LaunchTemplateDataLicenseSetDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2LaunchTemplateDataLicenseSetDetails" }),
  );

export type AwsEc2LaunchTemplateDataLicenseSetDetails =
  typeof AwsEc2LaunchTemplateDataLicenseSetDetails.Type;

export const AwsEc2LaunchTemplateDataMaintenanceOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoRecovery: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataMaintenanceOptionsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataMaintenanceOptionsDetails =
  typeof AwsEc2LaunchTemplateDataMaintenanceOptionsDetails.Type;

export const AwsEc2LaunchTemplateDataMetadataOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HttpEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpProtocolIpv6: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpTokens: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpPutResponseHopLimit: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      InstanceMetadataTags: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataMetadataOptionsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataMetadataOptionsDetails =
  typeof AwsEc2LaunchTemplateDataMetadataOptionsDetails.Type;

export const AwsEc2LaunchTemplateDataMonitoringDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsEc2LaunchTemplateDataMonitoringDetails" }),
  );

export type AwsEc2LaunchTemplateDataMonitoringDetails =
  typeof AwsEc2LaunchTemplateDataMonitoringDetails.Type;

export const AwsEc2LaunchTemplateDataPlacementDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Affinity: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AvailabilityZone: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      GroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HostId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HostResourceGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PartitionNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SpreadDomain: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Tenancy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2LaunchTemplateDataPlacementDetails" }),
  );

export type AwsEc2LaunchTemplateDataPlacementDetails =
  typeof AwsEc2LaunchTemplateDataPlacementDetails.Type;

export const AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnableResourceNameDnsAAAARecord: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      EnableResourceNameDnsARecord: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      HostnameType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetails =
  typeof AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetails.Type;

export const AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImmunityTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails",
    }),
  );

export type AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails =
  typeof AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails.Type;

export const AssociationStateDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AssociationStateDetails" }),
);

export type AssociationStateDetails = typeof AssociationStateDetails.Type;

export const AwsAmazonMqBrokerLogsPendingDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Audit: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      General: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsAmazonMqBrokerLogsPendingDetails" }),
  );

export type AwsAmazonMqBrokerLogsPendingDetails =
  typeof AwsAmazonMqBrokerLogsPendingDetails.Type;

export const AwsGuardDutyDetectorDataSourcesCloudTrailDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsGuardDutyDetectorDataSourcesCloudTrailDetails",
    }),
  );

export type AwsGuardDutyDetectorDataSourcesCloudTrailDetails =
  typeof AwsGuardDutyDetectorDataSourcesCloudTrailDetails.Type;

export const AwsGuardDutyDetectorDataSourcesDnsLogsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsGuardDutyDetectorDataSourcesDnsLogsDetails",
    }),
  );

export type AwsGuardDutyDetectorDataSourcesDnsLogsDetails =
  typeof AwsGuardDutyDetectorDataSourcesDnsLogsDetails.Type;

export const AwsGuardDutyDetectorDataSourcesFlowLogsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsGuardDutyDetectorDataSourcesFlowLogsDetails",
    }),
  );

export type AwsGuardDutyDetectorDataSourcesFlowLogsDetails =
  typeof AwsGuardDutyDetectorDataSourcesFlowLogsDetails.Type;

export const AwsGuardDutyDetectorDataSourcesS3LogsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsGuardDutyDetectorDataSourcesS3LogsDetails" }),
  );

export type AwsGuardDutyDetectorDataSourcesS3LogsDetails =
  typeof AwsGuardDutyDetectorDataSourcesS3LogsDetails.Type;

export const AwsRoute53HostedZoneConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Comment: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRoute53HostedZoneConfigDetails" }),
  );

export type AwsRoute53HostedZoneConfigDetails =
  typeof AwsRoute53HostedZoneConfigDetails.Type;

export const CloudWatchLogsLogGroupArnConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudWatchLogsLogGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HostedZoneId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "CloudWatchLogsLogGroupArnConfigDetails" }),
  );

export type CloudWatchLogsLogGroupArnConfigDetails =
  typeof CloudWatchLogsLogGroupArnConfigDetails.Type;

export const AwsEc2ClientVpnEndpointAuthenticationOptionsActiveDirectoryDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2ClientVpnEndpointAuthenticationOptionsActiveDirectoryDetails",
    }),
  );

export type AwsEc2ClientVpnEndpointAuthenticationOptionsActiveDirectoryDetails =
  typeof AwsEc2ClientVpnEndpointAuthenticationOptionsActiveDirectoryDetails.Type;

export const AwsEc2ClientVpnEndpointAuthenticationOptionsMutualAuthenticationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientRootCertificateChain: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2ClientVpnEndpointAuthenticationOptionsMutualAuthenticationDetails",
    }),
  );

export type AwsEc2ClientVpnEndpointAuthenticationOptionsMutualAuthenticationDetails =
  typeof AwsEc2ClientVpnEndpointAuthenticationOptionsMutualAuthenticationDetails.Type;

export const AwsEc2ClientVpnEndpointAuthenticationOptionsFederatedAuthenticationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SamlProviderArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SelfServiceSamlProviderArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2ClientVpnEndpointAuthenticationOptionsFederatedAuthenticationDetails",
    }),
  );

export type AwsEc2ClientVpnEndpointAuthenticationOptionsFederatedAuthenticationDetails =
  typeof AwsEc2ClientVpnEndpointAuthenticationOptionsFederatedAuthenticationDetails.Type;

export const AwsEc2ClientVpnEndpointClientConnectOptionsStatusDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Code: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2ClientVpnEndpointClientConnectOptionsStatusDetails",
    }),
  );

export type AwsEc2ClientVpnEndpointClientConnectOptionsStatusDetails =
  typeof AwsEc2ClientVpnEndpointClientConnectOptionsStatusDetails.Type;

export const UserAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uid: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "UserAccount" }),
);

export type UserAccount = typeof UserAccount.Type;

export const ActorSessionMfaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActorSessionMfaStatus" }),
);

export type ActorSessionMfaStatus = typeof ActorSessionMfaStatus.Type;

export const ConnectionDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionDirection" }),
);

export type ConnectionDirection = typeof ConnectionDirection.Type;

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LaunchTemplateId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LaunchTemplateName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecification",
    }),
  );

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecification =
  typeof AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecification.Type;

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      WeightedCapacity: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetails",
    }),
  );

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetails =
  typeof AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetails.Type;

export const AwsCloudFrontDistributionOriginS3OriginConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OriginAccessIdentity: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsCloudFrontDistributionOriginS3OriginConfig",
    }),
  );

export type AwsCloudFrontDistributionOriginS3OriginConfig =
  typeof AwsCloudFrontDistributionOriginS3OriginConfig.Type;

export const AwsS3BucketServerSideEncryptionByDefault =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SSEAlgorithm: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KMSMasterKeyID: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3BucketServerSideEncryptionByDefault" }),
  );

export type AwsS3BucketServerSideEncryptionByDefault =
  typeof AwsS3BucketServerSideEncryptionByDefault.Type;

export const AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DaysAfterInitiation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetails",
    }),
  );

export type AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetails.Type;

export const AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Days: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      StorageClass: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetails",
    }),
  );

export type AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetails.Type;

export const AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Date: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Days: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      StorageClass: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetails",
    }),
  );

export type AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetails.Type;

export const AwsS3BucketWebsiteConfigurationRoutingRuleCondition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HttpErrorCodeReturnedEquals: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KeyPrefixEquals: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsS3BucketWebsiteConfigurationRoutingRuleCondition",
    }),
  );

export type AwsS3BucketWebsiteConfigurationRoutingRuleCondition =
  typeof AwsS3BucketWebsiteConfigurationRoutingRuleCondition.Type;

export const AwsS3BucketWebsiteConfigurationRoutingRuleRedirect =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Hostname: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpRedirectCode: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Protocol: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplaceKeyPrefixWith: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplaceKeyWith: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsS3BucketWebsiteConfigurationRoutingRuleRedirect",
    }),
  );

export type AwsS3BucketWebsiteConfigurationRoutingRuleRedirect =
  typeof AwsS3BucketWebsiteConfigurationRoutingRuleRedirect.Type;

export const AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Days: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Mode: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Years: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetails",
    }),
  );

export type AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetails =
  typeof AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetails.Type;

export const AwsRdsDbSubnetGroupSubnetAvailabilityZone =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbSubnetGroupSubnetAvailabilityZone" }),
  );

export type AwsRdsDbSubnetGroupSubnetAvailabilityZone =
  typeof AwsRdsDbSubnetGroupSubnetAvailabilityZone.Type;

export const AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudWatchEncryptionEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      CloudWatchLogGroupName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      S3BucketName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      S3EncryptionEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      S3KeyPrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetails",
    }),
  );

export type AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetails =
  typeof AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Add: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Drop: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerPath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HostPath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerPath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MountOptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Size: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetails.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ValueFrom: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetails",
    }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetails =
  typeof AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetails.Type;

export const AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccessPointId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Iam: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetails",
    }),
  );

export type AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetails =
  typeof AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetails.Type;

export const RuleGroupVariablesIpSetsDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Definition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "RuleGroupVariablesIpSetsDetails" }),
);

export type RuleGroupVariablesIpSetsDetails =
  typeof RuleGroupVariablesIpSetsDetails.Type;

export const RuleGroupVariablesPortSetsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Definition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "RuleGroupVariablesPortSetsDetails" }),
  );

export type RuleGroupVariablesPortSetsDetails =
  typeof RuleGroupVariablesPortSetsDetails.Type;

export const RuleGroupSourceListDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeneratedRulesType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    TargetTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    Targets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "RuleGroupSourceListDetails" }),
);

export type RuleGroupSourceListDetails = typeof RuleGroupSourceListDetails.Type;

export const AwsBackupBackupPlanLifecycleDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeleteAfterDays: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MoveToColdStorageAfterDays: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsBackupBackupPlanLifecycleDetails" }),
  );

export type AwsBackupBackupPlanLifecycleDetails =
  typeof AwsBackupBackupPlanLifecycleDetails.Type;

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeleteOnTermination: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Iops: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SnapshotId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Throughput: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      VolumeSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      VolumeType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetails =
  typeof AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetails.Type;

export const AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CapacityReservationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CapacityReservationResourceGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetails =
  typeof AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetails.Type;

export const AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BlockDurationMinutes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      InstanceInterruptionBehavior: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MaxPrice: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SpotInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ValidUntil: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetails =
  typeof AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetails.Type;

export const AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Max: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetails.Type;

export const AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Max: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetails.Type;

export const AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Max: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetails.Type;

export const AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Max: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetails.Type;

export const AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Max: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetails.Type;

export const AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Max: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetails.Type;

export const AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Max: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetails.Type;

export const AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Max: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetails =
  typeof AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetails.Type;

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Ipv4Prefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetails =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetails.Type;

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Ipv6Address: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetails =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetails.Type;

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Ipv6Prefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetails =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetails.Type;

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Primary: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      PrivateIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetails =
  typeof AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetails.Type;

export const AwsGuardDutyDetectorDataSourcesKubernetesAuditLogsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsGuardDutyDetectorDataSourcesKubernetesAuditLogsDetails",
    }),
  );

export type AwsGuardDutyDetectorDataSourcesKubernetesAuditLogsDetails =
  typeof AwsGuardDutyDetectorDataSourcesKubernetesAuditLogsDetails.Type;

export const AwsStepFunctionStateMachineLoggingConfigurationDestinationsCloudWatchLogsLogGroupDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LogGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsStepFunctionStateMachineLoggingConfigurationDestinationsCloudWatchLogsLogGroupDetails",
    }),
  );

export type AwsStepFunctionStateMachineLoggingConfigurationDestinationsCloudWatchLogsLogGroupDetails =
  typeof AwsStepFunctionStateMachineLoggingConfigurationDestinationsCloudWatchLogsLogGroupDetails.Type;

export const AwsAthenaWorkGroupConfigurationResultConfigurationEncryptionConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EncryptionOption: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KmsKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsAthenaWorkGroupConfigurationResultConfigurationEncryptionConfigurationDetails",
    }),
  );

export type AwsAthenaWorkGroupConfigurationResultConfigurationEncryptionConfigurationDetails =
  typeof AwsAthenaWorkGroupConfigurationResultConfigurationEncryptionConfigurationDetails.Type;

export const AwsEventsEndpointRoutingConfigFailoverConfigPrimaryDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HealthCheck: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEventsEndpointRoutingConfigFailoverConfigPrimaryDetails",
    }),
  );

export type AwsEventsEndpointRoutingConfigFailoverConfigPrimaryDetails =
  typeof AwsEventsEndpointRoutingConfigFailoverConfigPrimaryDetails.Type;

export const AwsEventsEndpointRoutingConfigFailoverConfigSecondaryDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Route: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsEventsEndpointRoutingConfigFailoverConfigSecondaryDetails",
    }),
  );

export type AwsEventsEndpointRoutingConfigFailoverConfigSecondaryDetails =
  typeof AwsEventsEndpointRoutingConfigFailoverConfigSecondaryDetails.Type;

export const AwsMskClusterClusterInfoEncryptionInfoEncryptionInTransitDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InCluster: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ClientBroker: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsMskClusterClusterInfoEncryptionInfoEncryptionInTransitDetails",
    }),
  );

export type AwsMskClusterClusterInfoEncryptionInfoEncryptionInTransitDetails =
  typeof AwsMskClusterClusterInfoEncryptionInfoEncryptionInTransitDetails.Type;

export const AwsMskClusterClusterInfoEncryptionInfoEncryptionAtRestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataVolumeKMSKeyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsMskClusterClusterInfoEncryptionInfoEncryptionAtRestDetails",
    }),
  );

export type AwsMskClusterClusterInfoEncryptionInfoEncryptionAtRestDetails =
  typeof AwsMskClusterClusterInfoEncryptionInfoEncryptionAtRestDetails.Type;

export const AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier:
        "AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails",
    }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails =
  typeof AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails.Type;

export const AwsMskClusterClusterInfoClientAuthenticationTlsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityArnList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsMskClusterClusterInfoClientAuthenticationTlsDetails",
    }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationTlsDetails =
  typeof AwsMskClusterClusterInfoClientAuthenticationTlsDetails.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Start: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    End: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    StartColumn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Range" }),
);

export type Range = typeof Range.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JsonPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RecordIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = typeof Record1.Type;

export const Cell = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Column: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Row: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ColumnName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CellReference: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Cell" }),
);

export type Cell = typeof Cell.Type;

export const AwsCloudFrontDistributionOriginSslProtocols =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Quantity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsCloudFrontDistributionOriginSslProtocols" }),
  );

export type AwsCloudFrontDistributionOriginSslProtocols =
  typeof AwsCloudFrontDistributionOriginSslProtocols.Type;

export const AwsCloudFrontDistributionOriginGroupFailoverStatusCodes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      Quantity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "AwsCloudFrontDistributionOriginGroupFailoverStatusCodes",
    }),
  );

export type AwsCloudFrontDistributionOriginGroupFailoverStatusCodes =
  typeof AwsCloudFrontDistributionOriginGroupFailoverStatusCodes.Type;

export const RuleGroupSourceStatefulRulesHeaderDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Destination: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Direction: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Protocol: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Source: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourcePort: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "RuleGroupSourceStatefulRulesHeaderDetails" }),
  );

export type RuleGroupSourceStatefulRulesHeaderDetails =
  typeof RuleGroupSourceStatefulRulesHeaderDetails.Type;

export const RuleGroupSourceStatefulRulesOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Keyword: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Settings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "RuleGroupSourceStatefulRulesOptionsDetails" }),
  );

export type RuleGroupSourceStatefulRulesOptionsDetails =
  typeof RuleGroupSourceStatefulRulesOptionsDetails.Type;

export const AwsWafv2CustomHttpHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsWafv2CustomHttpHeader" }),
);

export type AwsWafv2CustomHttpHeader = typeof AwsWafv2CustomHttpHeader.Type;

export const AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsEbsVolumesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Reason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsEbsVolumesDetails",
    }),
  );

export type AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsEbsVolumesDetails =
  typeof AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsEbsVolumesDetails.Type;

export const AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails",
    }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails =
  typeof AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails.Type;

export const AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier:
        "AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails",
    }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails =
  typeof AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails.Type;

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Key: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetails",
    }),
  );

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetails.Type;

export const StatelessCustomPublishMetricActionDimension =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "StatelessCustomPublishMetricActionDimension" }),
  );

export type StatelessCustomPublishMetricActionDimension =
  typeof StatelessCustomPublishMetricActionDimension.Type;

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Key: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier:
        "AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetails",
    }),
  );

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetails =
  typeof AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetails.Type;

export const AwsS3BucketNotificationConfigurationS3KeyFilterRuleName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AwsS3BucketNotificationConfigurationS3KeyFilterRuleName",
    }),
  );

export type AwsS3BucketNotificationConfigurationS3KeyFilterRuleName =
  typeof AwsS3BucketNotificationConfigurationS3KeyFilterRuleName.Type;

export const RuleGroupSourceStatelessRuleMatchAttributesDestinationPorts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FromPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ToPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "RuleGroupSourceStatelessRuleMatchAttributesDestinationPorts",
    }),
  );

export type RuleGroupSourceStatelessRuleMatchAttributesDestinationPorts =
  typeof RuleGroupSourceStatelessRuleMatchAttributesDestinationPorts.Type;

export const RuleGroupSourceStatelessRuleMatchAttributesDestinations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AddressDefinition: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "RuleGroupSourceStatelessRuleMatchAttributesDestinations",
    }),
  );

export type RuleGroupSourceStatelessRuleMatchAttributesDestinations =
  typeof RuleGroupSourceStatelessRuleMatchAttributesDestinations.Type;

export const RuleGroupSourceStatelessRuleMatchAttributesSourcePorts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FromPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ToPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "RuleGroupSourceStatelessRuleMatchAttributesSourcePorts",
    }),
  );

export type RuleGroupSourceStatelessRuleMatchAttributesSourcePorts =
  typeof RuleGroupSourceStatelessRuleMatchAttributesSourcePorts.Type;

export const RuleGroupSourceStatelessRuleMatchAttributesSources =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AddressDefinition: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "RuleGroupSourceStatelessRuleMatchAttributesSources",
    }),
  );

export type RuleGroupSourceStatelessRuleMatchAttributesSources =
  typeof RuleGroupSourceStatelessRuleMatchAttributesSources.Type;

export const RuleGroupSourceStatelessRuleMatchAttributesTcpFlags =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Flags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Masks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({
      identifier: "RuleGroupSourceStatelessRuleMatchAttributesTcpFlags",
    }),
  );

export type RuleGroupSourceStatelessRuleMatchAttributesTcpFlags =
  typeof RuleGroupSourceStatelessRuleMatchAttributesTcpFlags.Type;

export const BatchUpdateFindingsUnprocessedFinding: Schema_Codec<BatchUpdateFindingsUnprocessedFinding> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchUpdateFindingsUnprocessedFinding> =>
      Schema_Struct({
        FindingIdentifier: AwsSecurityFindingIdentifier,
        ErrorCode: Schema_String.check(schemaPattern),
        ErrorMessage: Schema_String.check(schemaPattern),
      }).annotate({ identifier: "BatchUpdateFindingsUnprocessedFinding" }),
  );

export type BatchUpdateFindingsUnprocessedFinding = {
  readonly FindingIdentifier: AwsSecurityFindingIdentifier;
  readonly ErrorCode: typeof Schema_String.Type;
  readonly ErrorMessage: typeof Schema_String.Type;
};

export const AwsApiGatewayCanarySettings: Schema_Codec<AwsApiGatewayCanarySettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsApiGatewayCanarySettings> =>
      Schema_Struct({
        PercentTraffic: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        DeploymentId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StageVariableOverrides: Schema_optionalKey(
          optionalRestJsonMember(FieldMap),
        ),
        UseStageCache: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({ identifier: "AwsApiGatewayCanarySettings" }),
  );

export type AwsApiGatewayCanarySettings = {
  readonly PercentTraffic?: typeof Schema_Number.Type;
  readonly DeploymentId?: typeof Schema_String.Type;
  readonly StageVariableOverrides?: FieldMap;
  readonly UseStageCache?: typeof Schema_Boolean.Type;
};

export const AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails: Schema_Codec<AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails> =>
      Schema_Struct({
        Options: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier:
          "AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails",
      }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails =
  {
    readonly Options?: FieldMap;
    readonly Type?: typeof Schema_String.Type;
  };

export const AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails: Schema_Codec<AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails> =>
      Schema_Struct({
        Autoprovision: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Driver: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DriverOpts: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        Labels: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        Scope: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier:
          "AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails",
      }),
  );

export type AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails = {
  readonly Autoprovision?: typeof Schema_Boolean.Type;
  readonly Driver?: typeof Schema_String.Type;
  readonly DriverOpts?: FieldMap;
  readonly Labels?: FieldMap;
  readonly Scope?: typeof Schema_String.Type;
};

export const AwsBackupBackupPlanAdvancedBackupSettingsDetails: Schema_Codec<AwsBackupBackupPlanAdvancedBackupSettingsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsBackupBackupPlanAdvancedBackupSettingsDetails> =>
      Schema_Struct({
        BackupOptions: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        ResourceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsBackupBackupPlanAdvancedBackupSettingsDetails",
      }),
  );

export type AwsBackupBackupPlanAdvancedBackupSettingsDetails = {
  readonly BackupOptions?: FieldMap;
  readonly ResourceType?: typeof Schema_String.Type;
};

export const BatchUpdateFindingsV2ProcessedFinding: Schema_Codec<BatchUpdateFindingsV2ProcessedFinding> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchUpdateFindingsV2ProcessedFinding> =>
      Schema_Struct({
        FindingIdentifier: Schema_optionalKey(
          optionalRestJsonMember(OcsfFindingIdentifier),
        ),
        MetadataUid: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "BatchUpdateFindingsV2ProcessedFinding" }),
  );

export type BatchUpdateFindingsV2ProcessedFinding = {
  readonly FindingIdentifier?: OcsfFindingIdentifier;
  readonly MetadataUid?: typeof Schema_String.Type;
};

export const AutomationRulesMetadata: Schema_Codec<AutomationRulesMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutomationRulesMetadata> =>
      Schema_Struct({
        RuleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleStatus: Schema_optionalKey(optionalRestJsonMember(RuleStatus)),
        RuleOrder: Schema_optionalKey(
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
        RuleName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsTerminal: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        CreatedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AutomationRulesMetadata" }),
  );

export type AutomationRulesMetadata = {
  readonly RuleArn?: typeof Schema_String.Type;
  readonly RuleStatus?: RuleStatus;
  readonly RuleOrder?: typeof Schema_Number.Type;
  readonly RuleName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly IsTerminal?: typeof Schema_Boolean.Type;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly UpdatedAt?: typeof Schema_String.Type;
  readonly CreatedBy?: typeof Schema_String.Type;
};

export const ConfigurationPolicyAssociation: Schema_Codec<ConfigurationPolicyAssociation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConfigurationPolicyAssociation> =>
      Schema_Struct({
        Target: Schema_optionalKey(optionalRestJsonMember(Target)),
      }).annotate({ identifier: "ConfigurationPolicyAssociation" }),
  );

export type ConfigurationPolicyAssociation = {
  readonly Target?: Target;
};

export const ConfigurationPolicyAssociationSummary: Schema_Codec<ConfigurationPolicyAssociationSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConfigurationPolicyAssociationSummary> =>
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
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        AssociationStatus: Schema_optionalKey(
          optionalRestJsonMember(ConfigurationPolicyAssociationStatus),
        ),
        AssociationStatusMessage: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "ConfigurationPolicyAssociationSummary" }),
  );

export type ConfigurationPolicyAssociationSummary = {
  readonly ConfigurationPolicyId?: typeof Schema_String.Type;
  readonly TargetId?: typeof Schema_String.Type;
  readonly TargetType?: TargetType;
  readonly AssociationType?: AssociationType;
  readonly UpdatedAt?: typeof Schema_String.Type;
  readonly AssociationStatus?: ConfigurationPolicyAssociationStatus;
  readonly AssociationStatusMessage?: typeof Schema_String.Type;
};

export const AssociationFilters: Schema_Codec<AssociationFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssociationFilters> =>
      Schema_Struct({
        ConfigurationPolicyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AssociationType: Schema_optionalKey(
          optionalRestJsonMember(AssociationType),
        ),
        AssociationStatus: Schema_optionalKey(
          optionalRestJsonMember(ConfigurationPolicyAssociationStatus),
        ),
      }).annotate({ identifier: "AssociationFilters" }),
  );

export type AssociationFilters = {
  readonly ConfigurationPolicyId?: typeof Schema_String.Type;
  readonly AssociationType?: AssociationType;
  readonly AssociationStatus?: ConfigurationPolicyAssociationStatus;
};

export const SortCriterion: Schema_Codec<SortCriterion> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SortCriterion> =>
      Schema_Struct({
        Field: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      }).annotate({ identifier: "SortCriterion" }),
  );

export type SortCriterion = {
  readonly Field?: typeof Schema_String.Type;
  readonly SortOrder?: SortOrder;
};

export const StandardsSubscriptionRequest: Schema_Codec<StandardsSubscriptionRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StandardsSubscriptionRequest> =>
      Schema_Struct({
        StandardsArn: Schema_String.check(schemaPattern),
        StandardsInput: Schema_optionalKey(
          optionalRestJsonMember(StandardsInputParameterMap),
        ),
      }).annotate({ identifier: "StandardsSubscriptionRequest" }),
  );

export type StandardsSubscriptionRequest = {
  readonly StandardsArn: typeof Schema_String.Type;
  readonly StandardsInput?: StandardsInputParameterMap;
};

export const StandardsControl: Schema_Codec<StandardsControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StandardsControl> =>
      Schema_Struct({
        StandardsControlArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ControlStatus: Schema_optionalKey(
          optionalRestJsonMember(ControlStatus),
        ),
        DisabledReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ControlStatusUpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        ControlId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RemediationUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SeverityRating: Schema_optionalKey(
          optionalRestJsonMember(SeverityRating),
        ),
        RelatedRequirements: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
      }).annotate({ identifier: "StandardsControl" }),
  );

export type StandardsControl = {
  readonly StandardsControlArn?: typeof Schema_String.Type;
  readonly ControlStatus?: ControlStatus;
  readonly DisabledReason?: typeof Schema_String.Type;
  readonly ControlStatusUpdatedAt?: typeof Schema_String.Type;
  readonly ControlId?: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly RemediationUrl?: typeof Schema_String.Type;
  readonly SeverityRating?: SeverityRating;
  readonly RelatedRequirements?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UnprocessedSecurityControl: Schema_Codec<UnprocessedSecurityControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UnprocessedSecurityControl> =>
      Schema_Struct({
        SecurityControlId: Schema_String.check(schemaPattern),
        ErrorCode: UnprocessedErrorCode,
        ErrorReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "UnprocessedSecurityControl" }),
  );

export type UnprocessedSecurityControl = {
  readonly SecurityControlId: typeof Schema_String.Type;
  readonly ErrorCode: UnprocessedErrorCode;
  readonly ErrorReason?: typeof Schema_String.Type;
};

export const UnprocessedStandardsControlAssociation: Schema_Codec<UnprocessedStandardsControlAssociation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UnprocessedStandardsControlAssociation> =>
      Schema_Struct({
        StandardsControlAssociationId: StandardsControlAssociationId,
        ErrorCode: UnprocessedErrorCode,
        ErrorReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "UnprocessedStandardsControlAssociation" }),
  );

export type UnprocessedStandardsControlAssociation = {
  readonly StandardsControlAssociationId: StandardsControlAssociationId;
  readonly ErrorCode: UnprocessedErrorCode;
  readonly ErrorReason?: typeof Schema_String.Type;
};

export const StandardsControlAssociationDetail: Schema_Codec<StandardsControlAssociationDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StandardsControlAssociationDetail> =>
      Schema_Struct({
        StandardsArn: Schema_String.check(schemaPattern),
        SecurityControlId: Schema_String.check(schemaPattern),
        SecurityControlArn: Schema_String.check(schemaPattern),
        AssociationStatus: AssociationStatus,
        RelatedRequirements: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlTitle: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlDescription: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlArns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
      }).annotate({ identifier: "StandardsControlAssociationDetail" }),
  );

export type StandardsControlAssociationDetail = {
  readonly StandardsArn: typeof Schema_String.Type;
  readonly SecurityControlId: typeof Schema_String.Type;
  readonly SecurityControlArn: typeof Schema_String.Type;
  readonly AssociationStatus: AssociationStatus;
  readonly RelatedRequirements?: ReadonlyArray<typeof Schema_String.Type>;
  readonly UpdatedAt?: typeof Schema_String.Type;
  readonly UpdatedReason?: typeof Schema_String.Type;
  readonly StandardsControlTitle?: typeof Schema_String.Type;
  readonly StandardsControlDescription?: typeof Schema_String.Type;
  readonly StandardsControlArns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const StandardsControlAssociationUpdate: Schema_Codec<StandardsControlAssociationUpdate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StandardsControlAssociationUpdate> =>
      Schema_Struct({
        StandardsArn: Schema_String.check(schemaPattern),
        SecurityControlId: Schema_String.check(schemaPattern),
        AssociationStatus: AssociationStatus,
        UpdatedReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "StandardsControlAssociationUpdate" }),
  );

export type StandardsControlAssociationUpdate = {
  readonly StandardsArn: typeof Schema_String.Type;
  readonly SecurityControlId: typeof Schema_String.Type;
  readonly AssociationStatus: AssociationStatus;
  readonly UpdatedReason?: typeof Schema_String.Type;
};

export const StandardsControlAssociationSummary: Schema_Codec<StandardsControlAssociationSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StandardsControlAssociationSummary> =>
      Schema_Struct({
        StandardsArn: Schema_String.check(schemaPattern),
        SecurityControlId: Schema_String.check(schemaPattern),
        SecurityControlArn: Schema_String.check(schemaPattern),
        AssociationStatus: AssociationStatus,
        RelatedRequirements: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlTitle: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlDescription: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "StandardsControlAssociationSummary" }),
  );

export type StandardsControlAssociationSummary = {
  readonly StandardsArn: typeof Schema_String.Type;
  readonly SecurityControlId: typeof Schema_String.Type;
  readonly SecurityControlArn: typeof Schema_String.Type;
  readonly AssociationStatus: AssociationStatus;
  readonly RelatedRequirements?: ReadonlyArray<typeof Schema_String.Type>;
  readonly UpdatedAt?: typeof Schema_String.Type;
  readonly UpdatedReason?: typeof Schema_String.Type;
  readonly StandardsControlTitle?: typeof Schema_String.Type;
  readonly StandardsControlDescription?: typeof Schema_String.Type;
};

export const SeverityUpdate: Schema_Codec<SeverityUpdate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SeverityUpdate> =>
      Schema_Struct({
        Normalized: Schema_optionalKey(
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
        Product: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Label: Schema_optionalKey(optionalRestJsonMember(SeverityLabel)),
      }).annotate({ identifier: "SeverityUpdate" }),
  );

export type SeverityUpdate = {
  readonly Normalized?: typeof Schema_Number.Type;
  readonly Product?: typeof Schema_Number.Type;
  readonly Label?: SeverityLabel;
};

export const Severity: Schema_Codec<Severity> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Severity> =>
    Schema_Struct({
      Product: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Label: Schema_optionalKey(optionalRestJsonMember(SeverityLabel)),
      Normalized: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Original: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "Severity" }),
);

export type Severity = {
  readonly Product?: typeof Schema_Number.Type;
  readonly Label?: SeverityLabel;
  readonly Normalized?: typeof Schema_Number.Type;
  readonly Original?: typeof Schema_String.Type;
};

export const FindingProviderSeverity: Schema_Codec<FindingProviderSeverity> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingProviderSeverity> =>
      Schema_Struct({
        Label: Schema_optionalKey(optionalRestJsonMember(SeverityLabel)),
        Original: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "FindingProviderSeverity" }),
  );

export type FindingProviderSeverity = {
  readonly Label?: SeverityLabel;
  readonly Original?: typeof Schema_String.Type;
};

export const WorkflowUpdate: Schema_Codec<WorkflowUpdate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkflowUpdate> =>
      Schema_Struct({
        Status: Schema_optionalKey(optionalRestJsonMember(WorkflowStatus)),
      }).annotate({ identifier: "WorkflowUpdate" }),
  );

export type WorkflowUpdate = {
  readonly Status?: WorkflowStatus;
};

export const Workflow: Schema_Codec<Workflow> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Workflow> =>
    Schema_Struct({
      Status: Schema_optionalKey(optionalRestJsonMember(WorkflowStatus)),
    }).annotate({ identifier: "Workflow" }),
);

export type Workflow = {
  readonly Status?: WorkflowStatus;
};

export const BatchUpdateFindingsV2UnprocessedFinding: Schema_Codec<BatchUpdateFindingsV2UnprocessedFinding> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchUpdateFindingsV2UnprocessedFinding> =>
      Schema_Struct({
        FindingIdentifier: Schema_optionalKey(
          optionalRestJsonMember(OcsfFindingIdentifier),
        ),
        MetadataUid: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ErrorCode: Schema_optionalKey(
          optionalRestJsonMember(
            BatchUpdateFindingsV2UnprocessedFindingErrorCode,
          ),
        ),
        ErrorMessage: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "BatchUpdateFindingsV2UnprocessedFinding" }),
  );

export type BatchUpdateFindingsV2UnprocessedFinding = {
  readonly FindingIdentifier?: OcsfFindingIdentifier;
  readonly MetadataUid?: typeof Schema_String.Type;
  readonly ErrorCode?: BatchUpdateFindingsV2UnprocessedFindingErrorCode;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const AutomationRulesActionTypeObjectV2: Schema_Codec<AutomationRulesActionTypeObjectV2> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutomationRulesActionTypeObjectV2> =>
      Schema_Struct({
        Type: Schema_optionalKey(
          optionalRestJsonMember(AutomationRulesActionTypeV2),
        ),
      }).annotate({ identifier: "AutomationRulesActionTypeObjectV2" }),
  );

export type AutomationRulesActionTypeObjectV2 = {
  readonly Type?: AutomationRulesActionTypeV2;
};

export const OrganizationConfiguration: Schema_Codec<OrganizationConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OrganizationConfiguration> =>
      Schema_Struct({
        ConfigurationType: Schema_optionalKey(
          optionalRestJsonMember(OrganizationConfigurationConfigurationType),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(OrganizationConfigurationStatus),
        ),
        StatusMessage: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "OrganizationConfiguration" }),
  );

export type OrganizationConfiguration = {
  readonly ConfigurationType?: OrganizationConfigurationConfigurationType;
  readonly Status?: OrganizationConfigurationStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
};

export const Product: Schema_Codec<Product> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Product> =>
    Schema_Struct({
      ProductArn: Schema_String.check(schemaPattern),
      ProductName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CompanyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Categories: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      IntegrationTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IntegrationType)),
      ),
      MarketplaceUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ActivationUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ProductSubscriptionResourcePolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "Product" }),
);

export type Product = {
  readonly ProductArn: typeof Schema_String.Type;
  readonly ProductName?: typeof Schema_String.Type;
  readonly CompanyName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Categories?: ReadonlyArray<typeof Schema_String.Type>;
  readonly IntegrationTypes?: ReadonlyArray<IntegrationType>;
  readonly MarketplaceUrl?: typeof Schema_String.Type;
  readonly ActivationUrl?: typeof Schema_String.Type;
  readonly ProductSubscriptionResourcePolicy?: typeof Schema_String.Type;
};

export const ProductV2: Schema_Codec<ProductV2> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProductV2> =>
      Schema_Struct({
        ProductV2Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CompanyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Categories: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        IntegrationV2Types: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(IntegrationV2Type)),
        ),
        MarketplaceUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ActivationUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MarketplaceProductId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "ProductV2" }),
  );

export type ProductV2 = {
  readonly ProductV2Name?: typeof Schema_String.Type;
  readonly CompanyName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Categories?: ReadonlyArray<typeof Schema_String.Type>;
  readonly IntegrationV2Types?: ReadonlyArray<IntegrationV2Type>;
  readonly MarketplaceUrl?: typeof Schema_String.Type;
  readonly ActivationUrl?: typeof Schema_String.Type;
  readonly MarketplaceProductId?: typeof Schema_String.Type;
};

export const Standard: Schema_Codec<Standard> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Standard> =>
    Schema_Struct({
      StandardsArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnabledByDefault: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Provider: Schema_optionalKey(optionalRestJsonMember(StandardsProvider)),
      StandardsManagedBy: Schema_optionalKey(
        optionalRestJsonMember(StandardsManagedBy),
      ),
    }).annotate({ identifier: "Standard" }),
);

export type Standard = {
  readonly StandardsArn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EnabledByDefault?: typeof Schema_Boolean.Type;
  readonly Provider?: StandardsProvider;
  readonly StandardsManagedBy?: StandardsManagedBy;
};

export const ExportScopes: Schema_Codec<ExportScopes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExportScopes> =>
      Schema_Struct({
        AwsOrganizations: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsOrganizationScope)),
        ),
      }).annotate({ identifier: "ExportScopes" }),
  );

export type ExportScopes = {
  readonly AwsOrganizations?: ReadonlyArray<AwsOrganizationScope>;
};

export const FindingScopes: Schema_Codec<FindingScopes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingScopes> =>
      Schema_Struct({
        AwsOrganizations: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsOrganizationScope)),
        ),
      }).annotate({ identifier: "FindingScopes" }),
  );

export type FindingScopes = {
  readonly AwsOrganizations?: ReadonlyArray<AwsOrganizationScope>;
};

export const ResourceScopes: Schema_Codec<ResourceScopes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceScopes> =>
      Schema_Struct({
        AwsOrganizations: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsOrganizationScope)),
        ),
      }).annotate({ identifier: "ResourceScopes" }),
  );

export type ResourceScopes = {
  readonly AwsOrganizations?: ReadonlyArray<AwsOrganizationScope>;
};

export const ExportDestination: Schema_Codec<ExportDestination> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExportDestination> =>
      Schema_Union(
        [
          Schema_Struct({
            S3: S3ExportDestination,
          }).annotate({ title: "S3" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ExportDestination" }),
  );

export type ExportDestination = {
  readonly S3: S3ExportDestination;
};

export const GroupByResult: Schema_Codec<GroupByResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GroupByResult> =>
      Schema_Struct({
        GroupByField: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupByValues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(GroupByValue)),
        ),
      }).annotate({ identifier: "GroupByResult" }),
  );

export type GroupByResult = {
  readonly GroupByField?: typeof Schema_String.Type;
  readonly GroupByValues?: ReadonlyArray<GroupByValue>;
};

export const InsightResults: Schema_Codec<InsightResults> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InsightResults> =>
      Schema_Struct({
        InsightArn: Schema_String.check(schemaPattern),
        GroupByAttribute: Schema_String.check(schemaPattern),
        ResultValues: Schema_Array(InsightResultValue),
      }).annotate({ identifier: "InsightResults" }),
  );

export type InsightResults = {
  readonly InsightArn: typeof Schema_String.Type;
  readonly GroupByAttribute: typeof Schema_String.Type;
  readonly ResultValues: ReadonlyArray<InsightResultValue>;
};

export const RecommendationStep: Schema_Codec<RecommendationStep> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecommendationStep> =>
      Schema_Union(
        [
          Schema_Struct({
            UnusedPermissions: UnusedPermissionsRecommendationStep,
          }).annotate({ title: "UnusedPermissions" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "RecommendationStep" }),
  );

export type RecommendationStep = {
  readonly UnusedPermissions: UnusedPermissionsRecommendationStep;
};

export const AutomationRulesResourceFieldsUpdateV2: Schema_Codec<AutomationRulesResourceFieldsUpdateV2> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutomationRulesResourceFieldsUpdateV2> =>
      Schema_Struct({
        Criticality: ResourceCriticality,
      }).annotate({ identifier: "AutomationRulesResourceFieldsUpdateV2" }),
  );

export type AutomationRulesResourceFieldsUpdateV2 = {
  readonly Criticality: ResourceCriticality;
};

export const ExposureFinding: Schema_Codec<ExposureFinding> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExposureFinding> =>
      Schema_Struct({
        MetadataUid: Schema_String.check(schemaPattern),
        Title: Schema_String.check(schemaPattern),
        PreviousSeverity: ExposureSeverity,
        ProjectedSeverity: ExposureSeverity,
        Impact: ExposureImpact,
      }).annotate({ identifier: "ExposureFinding" }),
  );

export type ExposureFinding = {
  readonly MetadataUid: typeof Schema_String.Type;
  readonly Title: typeof Schema_String.Type;
  readonly PreviousSeverity: ExposureSeverity;
  readonly ProjectedSeverity: ExposureSeverity;
  readonly Impact: ExposureImpact;
};

export const RemediationResource: Schema_Codec<RemediationResource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RemediationResource> =>
      Schema_Struct({
        AccountId: Schema_String.check(schemaPattern),
        Region: Schema_String.check(schemaPattern),
        ResourceOwnerAccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceOwnerOrgId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_String.check(schemaPattern),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: Schema_String.check(schemaPattern),
        ResourceGuid: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceRegion: Schema_String.check(schemaPattern),
        CloudProvider: CloudProviderName,
      }).annotate({ identifier: "RemediationResource" }),
  );

export type RemediationResource = {
  readonly AccountId: typeof Schema_String.Type;
  readonly Region: typeof Schema_String.Type;
  readonly ResourceOwnerAccountId?: typeof Schema_String.Type;
  readonly ResourceOwnerOrgId?: typeof Schema_String.Type;
  readonly Type: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly ResourceGuid?: typeof Schema_String.Type;
  readonly ResourceRegion: typeof Schema_String.Type;
  readonly CloudProvider: CloudProviderName;
};

export const AdminAccount: Schema_Codec<AdminAccount> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AdminAccount> =>
      Schema_Struct({
        AccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(AdminStatus)),
      }).annotate({ identifier: "AdminAccount" }),
  );

export type AdminAccount = {
  readonly AccountId?: typeof Schema_String.Type;
  readonly Status?: AdminStatus;
};

export const StandardsStatusReason: Schema_Codec<StandardsStatusReason> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StandardsStatusReason> =>
      Schema_Struct({
        StatusReasonCode: StatusReasonCode,
      }).annotate({ identifier: "StandardsStatusReason" }),
  );

export type StandardsStatusReason = {
  readonly StatusReasonCode: StatusReasonCode;
};

export const Remediation: Schema_Codec<Remediation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Remediation> =>
      Schema_Struct({
        Recommendation: Schema_optionalKey(
          optionalRestJsonMember(Recommendation),
        ),
      }).annotate({ identifier: "Remediation" }),
  );

export type Remediation = {
  readonly Recommendation?: Recommendation;
};

export const Malware: Schema_Codec<Malware> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Malware> =>
    Schema_Struct({
      Name: Schema_String.check(schemaPattern),
      Type: Schema_optionalKey(optionalRestJsonMember(MalwareType)),
      Path: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(MalwareState)),
    }).annotate({ identifier: "Malware" }),
);

export type Malware = {
  readonly Name: typeof Schema_String.Type;
  readonly Type?: MalwareType;
  readonly Path?: typeof Schema_String.Type;
  readonly State?: MalwareState;
};

export const Network: Schema_Codec<Network> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Network> =>
    Schema_Struct({
      Direction: Schema_optionalKey(optionalRestJsonMember(NetworkDirection)),
      Protocol: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OpenPortRange: Schema_optionalKey(optionalRestJsonMember(PortRange)),
      SourceIpV4: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceIpV6: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourcePort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SourceDomain: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceMac: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationIpV4: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationIpV6: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationPort: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      DestinationDomain: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "Network" }),
);

export type Network = {
  readonly Direction?: NetworkDirection;
  readonly Protocol?: typeof Schema_String.Type;
  readonly OpenPortRange?: PortRange;
  readonly SourceIpV4?: typeof Schema_String.Type;
  readonly SourceIpV6?: typeof Schema_String.Type;
  readonly SourcePort?: typeof Schema_Number.Type;
  readonly SourceDomain?: typeof Schema_String.Type;
  readonly SourceMac?: typeof Schema_String.Type;
  readonly DestinationIpV4?: typeof Schema_String.Type;
  readonly DestinationIpV6?: typeof Schema_String.Type;
  readonly DestinationPort?: typeof Schema_Number.Type;
  readonly DestinationDomain?: typeof Schema_String.Type;
};

export const NetworkPathComponentDetails: Schema_Codec<NetworkPathComponentDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NetworkPathComponentDetails> =>
      Schema_Struct({
        Address: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        PortRanges: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PortRange)),
        ),
      }).annotate({ identifier: "NetworkPathComponentDetails" }),
  );

export type NetworkPathComponentDetails = {
  readonly Address?: ReadonlyArray<typeof Schema_String.Type>;
  readonly PortRanges?: ReadonlyArray<PortRange>;
};

export const Threat: Schema_Codec<Threat> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Threat> =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Severity: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ItemCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FilePaths: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FilePaths)),
      ),
    }).annotate({ identifier: "Threat" }),
);

export type Threat = {
  readonly Name?: typeof Schema_String.Type;
  readonly Severity?: typeof Schema_String.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly FilePaths?: ReadonlyArray<FilePaths>;
};

export const ThreatIntelIndicator: Schema_Codec<ThreatIntelIndicator> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ThreatIntelIndicator> =>
      Schema_Struct({
        Type: Schema_optionalKey(
          optionalRestJsonMember(ThreatIntelIndicatorType),
        ),
        Value: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Category: Schema_optionalKey(
          optionalRestJsonMember(ThreatIntelIndicatorCategory),
        ),
        LastObservedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Source: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SourceUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "ThreatIntelIndicator" }),
  );

export type ThreatIntelIndicator = {
  readonly Type?: ThreatIntelIndicatorType;
  readonly Value?: typeof Schema_String.Type;
  readonly Category?: ThreatIntelIndicatorCategory;
  readonly LastObservedAt?: typeof Schema_String.Type;
  readonly Source?: typeof Schema_String.Type;
  readonly SourceUrl?: typeof Schema_String.Type;
};

export const Compliance: Schema_Codec<Compliance> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Compliance> =>
      Schema_Struct({
        Status: Schema_optionalKey(optionalRestJsonMember(ComplianceStatus)),
        RelatedRequirements: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        StatusReasons: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StatusReason)),
        ),
        SecurityControlId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AssociatedStandards: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AssociatedStandard)),
        ),
        SecurityControlParameters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SecurityControlParameter)),
        ),
      }).annotate({ identifier: "Compliance" }),
  );

export type Compliance = {
  readonly Status?: ComplianceStatus;
  readonly RelatedRequirements?: ReadonlyArray<typeof Schema_String.Type>;
  readonly StatusReasons?: ReadonlyArray<StatusReason>;
  readonly SecurityControlId?: typeof Schema_String.Type;
  readonly AssociatedStandards?: ReadonlyArray<AssociatedStandard>;
  readonly SecurityControlParameters?: ReadonlyArray<SecurityControlParameter>;
};

export const StringFilter: Schema_Codec<StringFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StringFilter> =>
      Schema_Struct({
        Value: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Comparison: Schema_optionalKey(
          optionalRestJsonMember(StringFilterComparison),
        ),
      }).annotate({ identifier: "StringFilter" }),
  );

export type StringFilter = {
  readonly Value?: typeof Schema_String.Type;
  readonly Comparison?: StringFilterComparison;
};

export const MapFilter: Schema_Codec<MapFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MapFilter> =>
      Schema_Struct({
        Key: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Value: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Comparison: Schema_optionalKey(
          optionalRestJsonMember(MapFilterComparison),
        ),
      }).annotate({ identifier: "MapFilter" }),
  );

export type MapFilter = {
  readonly Key?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly Comparison?: MapFilterComparison;
};

export const FeatureDetail: Schema_Codec<FeatureDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FeatureDetail> =>
      Schema_Struct({
        FeatureStatus: Schema_optionalKey(
          optionalRestJsonMember(FeatureStatus),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
      }).annotate({ identifier: "FeatureDetail" }),
  );

export type FeatureDetail = {
  readonly FeatureStatus?: FeatureStatus;
  readonly UpdatedAt?: typeof Schema_String.Type;
};

export const HealthIssue: Schema_Codec<HealthIssue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HealthIssue> =>
      Schema_Struct({
        Code: HealthIssueCode,
        Message: Schema_String.check(schemaPattern),
      }).annotate({ identifier: "HealthIssue" }),
  );

export type HealthIssue = {
  readonly Code: HealthIssueCode;
  readonly Message: typeof Schema_String.Type;
};

export const JiraCloudDetail: Schema_Codec<JiraCloudDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JiraCloudDetail> =>
      Schema_Struct({
        CloudId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProjectKey: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Domain: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AuthUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AuthStatus: Schema_optionalKey(
          optionalRestJsonMember(ConnectorAuthStatus),
        ),
      }).annotate({ identifier: "JiraCloudDetail" }),
  );

export type JiraCloudDetail = {
  readonly CloudId?: typeof Schema_String.Type;
  readonly ProjectKey?: typeof Schema_String.Type;
  readonly Domain?: typeof Schema_String.Type;
  readonly AuthUrl?: typeof Schema_String.Type;
  readonly AuthStatus?: ConnectorAuthStatus;
};

export const ServiceNowDetail: Schema_Codec<ServiceNowDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ServiceNowDetail> =>
      Schema_Struct({
        InstanceName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecretArn: Schema_String.check(schemaPattern),
        AuthStatus: ConnectorAuthStatus,
      }).annotate({ identifier: "ServiceNowDetail" }),
  );

export type ServiceNowDetail = {
  readonly InstanceName?: typeof Schema_String.Type;
  readonly SecretArn: typeof Schema_String.Type;
  readonly AuthStatus: ConnectorAuthStatus;
};

export const FindingsOutputSummary: Schema_Codec<FindingsOutputSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingsOutputSummary> =>
      Schema_Struct({
        Format: FindingsExportFormat,
      }).annotate({ identifier: "FindingsOutputSummary" }),
  );

export type FindingsOutputSummary = {
  readonly Format: FindingsExportFormat;
};

export const FindingHistoryUpdateSource: Schema_Codec<FindingHistoryUpdateSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingHistoryUpdateSource> =>
      Schema_Struct({
        Type: Schema_optionalKey(
          optionalRestJsonMember(FindingHistoryUpdateSourceType),
        ),
        Identity: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "FindingHistoryUpdateSource" }),
  );

export type FindingHistoryUpdateSource = {
  readonly Type?: FindingHistoryUpdateSourceType;
  readonly Identity?: typeof Schema_String.Type;
};

export const TrendsValues: Schema_Codec<TrendsValues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TrendsValues> =>
      Schema_Struct({
        SeverityTrends: SeverityTrendsCount,
      }).annotate({ identifier: "TrendsValues" }),
  );

export type TrendsValues = {
  readonly SeverityTrends: SeverityTrendsCount;
};

export const RemediationSummaryDetail: Schema_Codec<RemediationSummaryDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RemediationSummaryDetail> =>
      Schema_Struct({
        Action: Schema_String.check(schemaPattern),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsImmediate: Schema_Boolean,
        PostRemediationSteps: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        KbArticles: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(KbArticle).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
      }).annotate({ identifier: "RemediationSummaryDetail" }),
  );

export type RemediationSummaryDetail = {
  readonly Action: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly IsImmediate: typeof Schema_Boolean.Type;
  readonly PostRemediationSteps?: ReadonlyArray<typeof Schema_String.Type>;
  readonly KbArticles?: ReadonlyArray<KbArticle>;
};

export const ResourcesTrendsValues: Schema_Codec<ResourcesTrendsValues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesTrendsValues> =>
      Schema_Struct({
        ResourcesCount: ResourcesCount,
      }).annotate({ identifier: "ResourcesTrendsValues" }),
  );

export type ResourcesTrendsValues = {
  readonly ResourcesCount: ResourcesCount;
};

export const ResourceFindingsSummary: Schema_Codec<ResourceFindingsSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceFindingsSummary> =>
      Schema_Struct({
        FindingType: Schema_String.check(schemaPattern),
        ProductName: Schema_String.check(schemaPattern),
        TotalFindings: Schema_Number.check(Schema_isFinite()),
        Severities: Schema_optionalKey(
          optionalRestJsonMember(ResourceSeverityBreakdown),
        ),
      }).annotate({ identifier: "ResourceFindingsSummary" }),
  );

export type ResourceFindingsSummary = {
  readonly FindingType: typeof Schema_String.Type;
  readonly ProductName: typeof Schema_String.Type;
  readonly TotalFindings: typeof Schema_Number.Type;
  readonly Severities?: ResourceSeverityBreakdown;
};

export const ResourceInfo: Schema_Codec<ResourceInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceInfo> =>
      Schema_Struct({
        AIDetails: Schema_optionalKey(optionalRestJsonMember(AIDetails)),
      }).annotate({ identifier: "ResourceInfo" }),
  );

export type ResourceInfo = {
  readonly AIDetails?: AIDetails;
};

export const CriticalitySource: Schema_Codec<CriticalitySource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CriticalitySource> =>
      Schema_Struct({
        Source: CriticalitySourceType,
        Reason: Schema_String.check(schemaPattern),
      }).annotate({ identifier: "CriticalitySource" }),
  );

export type CriticalitySource = {
  readonly Source: CriticalitySourceType;
  readonly Reason: typeof Schema_String.Type;
};

export const FreeTrialStatus: Schema_Codec<FreeTrialStatus> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FreeTrialStatus> =>
      Schema_Struct({
        FeatureType: FreeTrialType,
        Status: FreeTrialStatusValue,
        StartedAt: Schema_String.annotate({ format: "date-time" }),
        ExpiresAt: Schema_String.annotate({ format: "date-time" }),
      }).annotate({ identifier: "FreeTrialStatus" }),
  );

export type FreeTrialStatus = {
  readonly FeatureType: FreeTrialType;
  readonly Status: FreeTrialStatusValue;
  readonly StartedAt: typeof Schema_String.Type;
  readonly ExpiresAt: typeof Schema_String.Type;
};

export const ParameterConfiguration: Schema_Codec<ParameterConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterConfiguration> =>
      Schema_Struct({
        ValueType: ParameterValueType,
        Value: Schema_optionalKey(optionalRestJsonMember(ParameterValue)),
      }).annotate({ identifier: "ParameterConfiguration" }),
  );

export type ParameterConfiguration = {
  readonly ValueType: ParameterValueType;
  readonly Value?: ParameterValue;
};

export const ResourceOwner: Schema_Codec<ResourceOwner> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceOwner> =>
      Schema_Struct({
        Account: Schema_optionalKey(
          optionalRestJsonMember(ResourceOwnerAccount),
        ),
        Org: Schema_optionalKey(optionalRestJsonMember(ResourceOwnerOrg)),
      }).annotate({ identifier: "ResourceOwner" }),
  );

export type ResourceOwner = {
  readonly Account?: ResourceOwnerAccount;
  readonly Org?: ResourceOwnerOrg;
};

export const Cvss: Schema_Codec<Cvss> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Cvss> =>
    Schema_Struct({
      Version: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BaseScore: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      BaseVector: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Source: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Adjustments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Adjustment)),
      ),
    }).annotate({ identifier: "Cvss" }),
);

export type Cvss = {
  readonly Version?: typeof Schema_String.Type;
  readonly BaseScore?: typeof Schema_Number.Type;
  readonly BaseVector?: typeof Schema_String.Type;
  readonly Source?: typeof Schema_String.Type;
  readonly Adjustments?: ReadonlyArray<Adjustment>;
};

export const VulnerabilityCodeVulnerabilities: Schema_Codec<VulnerabilityCodeVulnerabilities> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VulnerabilityCodeVulnerabilities> =>
      Schema_Struct({
        Cwes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        FilePath: Schema_optionalKey(
          optionalRestJsonMember(CodeVulnerabilitiesFilePath),
        ),
        SourceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "VulnerabilityCodeVulnerabilities" }),
  );

export type VulnerabilityCodeVulnerabilities = {
  readonly Cwes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FilePath?: CodeVulnerabilitiesFilePath;
  readonly SourceArn?: typeof Schema_String.Type;
};

export const Signal: Schema_Codec<Signal> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Signal> =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Title: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ProductArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SignalIndicators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Indicator).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FirstSeenAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LastSeenAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Severity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Count: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ActorIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      EndpointIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "Signal" }),
);

export type Signal = {
  readonly Type?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly ProductArn?: typeof Schema_String.Type;
  readonly ResourceIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SignalIndicators?: ReadonlyArray<Indicator>;
  readonly Name?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly FirstSeenAt?: typeof Schema_Number.Type;
  readonly LastSeenAt?: typeof Schema_Number.Type;
  readonly Severity?: typeof Schema_Number.Type;
  readonly Count?: typeof Schema_Number.Type;
  readonly ActorIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly EndpointIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DateRange: Schema_Codec<DateRange> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateRange> =>
      Schema_Struct({
        Value: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Unit: Schema_optionalKey(optionalRestJsonMember(DateRangeUnit)),
        Comparison: Schema_optionalKey(
          optionalRestJsonMember(DateRangeComparison),
        ),
      }).annotate({ identifier: "DateRange" }),
  );

export type DateRange = {
  readonly Value?: typeof Schema_Number.Type;
  readonly Unit?: DateRangeUnit;
  readonly Comparison?: DateRangeComparison;
};

export const AzureScopeConfiguration: Schema_Codec<AzureScopeConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AzureScopeConfiguration> =>
      Schema_Struct({
        ScopeType: ScopeType,
        ScopeValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "AzureScopeConfiguration" }),
  );

export type AzureScopeConfiguration = {
  readonly ScopeType: ScopeType;
  readonly ScopeValues?: ReadonlyArray<typeof Schema_String.Type>;
};

export const OcsfBooleanFilter: Schema_Codec<OcsfBooleanFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OcsfBooleanFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(OcsfBooleanField)),
        Filter: Schema_optionalKey(optionalRestJsonMember(BooleanFilter)),
      }).annotate({ identifier: "OcsfBooleanFilter" }),
  );

export type OcsfBooleanFilter = {
  readonly FieldName?: OcsfBooleanField;
  readonly Filter?: BooleanFilter;
};

export const OcsfNumberFilter: Schema_Codec<OcsfNumberFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OcsfNumberFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(OcsfNumberField)),
        Filter: Schema_optionalKey(optionalRestJsonMember(NumberFilter)),
      }).annotate({ identifier: "OcsfNumberFilter" }),
  );

export type OcsfNumberFilter = {
  readonly FieldName?: OcsfNumberField;
  readonly Filter?: NumberFilter;
};

export const OcsfIpFilter: Schema_Codec<OcsfIpFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OcsfIpFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(OcsfIpField)),
        Filter: Schema_optionalKey(optionalRestJsonMember(IpFilter)),
      }).annotate({ identifier: "OcsfIpFilter" }),
  );

export type OcsfIpFilter = {
  readonly FieldName?: OcsfIpField;
  readonly Filter?: IpFilter;
};

export const RemediationStringFilter: Schema_Codec<RemediationStringFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RemediationStringFilter> =>
      Schema_Struct({
        FieldName: RemediationStringField,
        Filter: RemediationStringFilterCondition,
      }).annotate({ identifier: "RemediationStringFilter" }),
  );

export type RemediationStringFilter = {
  readonly FieldName: RemediationStringField;
  readonly Filter: RemediationStringFilterCondition;
};

export const RemediationGuidanceSpecification: Schema_Codec<RemediationGuidanceSpecification> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RemediationGuidanceSpecification> =>
      Schema_Struct({
        Parameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RemediationParameter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Steps: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RemediationStep).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        ExpectedEndState: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RequiredPermissions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "RemediationGuidanceSpecification" }),
  );

export type RemediationGuidanceSpecification = {
  readonly Parameters?: ReadonlyArray<RemediationParameter>;
  readonly Steps?: ReadonlyArray<RemediationStep>;
  readonly ExpectedEndState?: typeof Schema_String.Type;
  readonly RequiredPermissions?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ResourcesNumberFilter: Schema_Codec<ResourcesNumberFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesNumberFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(
          optionalRestJsonMember(ResourcesNumberField),
        ),
        Filter: Schema_optionalKey(optionalRestJsonMember(NumberFilter)),
      }).annotate({ identifier: "ResourcesNumberFilter" }),
  );

export type ResourcesNumberFilter = {
  readonly FieldName?: ResourcesNumberField;
  readonly Filter?: NumberFilter;
};

export const AwsEc2InstanceDetails: Schema_Codec<AwsEc2InstanceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2InstanceDetails> =>
      Schema_Struct({
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IpV4Addresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        IpV6Addresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        KeyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IamInstanceProfileArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LaunchedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkInterfaces: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2InstanceNetworkInterfacesDetails),
          ),
        ),
        VirtualizationType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MetadataOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2InstanceMetadataOptions),
        ),
        Monitoring: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2InstanceMonitoringDetails),
        ),
      }).annotate({ identifier: "AwsEc2InstanceDetails" }),
  );

export type AwsEc2InstanceDetails = {
  readonly Type?: typeof Schema_String.Type;
  readonly ImageId?: typeof Schema_String.Type;
  readonly IpV4Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly IpV6Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly KeyName?: typeof Schema_String.Type;
  readonly IamInstanceProfileArn?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly SubnetId?: typeof Schema_String.Type;
  readonly LaunchedAt?: typeof Schema_String.Type;
  readonly NetworkInterfaces?: ReadonlyArray<AwsEc2InstanceNetworkInterfacesDetails>;
  readonly VirtualizationType?: typeof Schema_String.Type;
  readonly MetadataOptions?: AwsEc2InstanceMetadataOptions;
  readonly Monitoring?: AwsEc2InstanceMonitoringDetails;
};

export const AwsEc2NetworkInterfaceDetails: Schema_Codec<AwsEc2NetworkInterfaceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2NetworkInterfaceDetails> =>
      Schema_Struct({
        Attachment: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2NetworkInterfaceAttachment),
        ),
        NetworkInterfaceId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2NetworkInterfaceSecurityGroup),
          ),
        ),
        SourceDestCheck: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        IpV6Addresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2NetworkInterfaceIpV6AddressDetail),
          ),
        ),
        PrivateIpAddresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2NetworkInterfacePrivateIpAddressDetail),
          ),
        ),
        PublicDnsName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PublicIp: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEc2NetworkInterfaceDetails" }),
  );

export type AwsEc2NetworkInterfaceDetails = {
  readonly Attachment?: AwsEc2NetworkInterfaceAttachment;
  readonly NetworkInterfaceId?: typeof Schema_String.Type;
  readonly SecurityGroups?: ReadonlyArray<AwsEc2NetworkInterfaceSecurityGroup>;
  readonly SourceDestCheck?: typeof Schema_Boolean.Type;
  readonly IpV6Addresses?: ReadonlyArray<AwsEc2NetworkInterfaceIpV6AddressDetail>;
  readonly PrivateIpAddresses?: ReadonlyArray<AwsEc2NetworkInterfacePrivateIpAddressDetail>;
  readonly PublicDnsName?: typeof Schema_String.Type;
  readonly PublicIp?: typeof Schema_String.Type;
};

export const AwsEc2VolumeDetails: Schema_Codec<AwsEc2VolumeDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2VolumeDetails> =>
      Schema_Struct({
        CreateTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeviceName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Size: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SnapshotId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Attachments: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2VolumeAttachment)),
        ),
        VolumeId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumeType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumeScanStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEc2VolumeDetails" }),
  );

export type AwsEc2VolumeDetails = {
  readonly CreateTime?: typeof Schema_String.Type;
  readonly DeviceName?: typeof Schema_String.Type;
  readonly Encrypted?: typeof Schema_Boolean.Type;
  readonly Size?: typeof Schema_Number.Type;
  readonly SnapshotId?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly Attachments?: ReadonlyArray<AwsEc2VolumeAttachment>;
  readonly VolumeId?: typeof Schema_String.Type;
  readonly VolumeType?: typeof Schema_String.Type;
  readonly VolumeScanStatus?: typeof Schema_String.Type;
};

export const AwsEc2VpcDetails: Schema_Codec<AwsEc2VpcDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2VpcDetails> =>
      Schema_Struct({
        CidrBlockAssociationSet: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(CidrBlockAssociation)),
        ),
        Ipv6CidrBlockAssociationSet: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Ipv6CidrBlockAssociation)),
        ),
        DhcpOptionsId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        State: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEc2VpcDetails" }),
  );

export type AwsEc2VpcDetails = {
  readonly CidrBlockAssociationSet?: ReadonlyArray<CidrBlockAssociation>;
  readonly Ipv6CidrBlockAssociationSet?: ReadonlyArray<Ipv6CidrBlockAssociation>;
  readonly DhcpOptionsId?: typeof Schema_String.Type;
  readonly State?: typeof Schema_String.Type;
};

export const AwsEc2SubnetDetails: Schema_Codec<AwsEc2SubnetDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2SubnetDetails> =>
      Schema_Struct({
        AssignIpv6AddressOnCreation: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AvailabilityZone: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AvailabilityZoneId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AvailableIpAddressCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CidrBlock: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DefaultForAz: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        MapPublicIpOnLaunch: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        OwnerId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        State: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ipv6CidrBlockAssociationSet: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Ipv6CidrBlockAssociation)),
        ),
      }).annotate({ identifier: "AwsEc2SubnetDetails" }),
  );

export type AwsEc2SubnetDetails = {
  readonly AssignIpv6AddressOnCreation?: typeof Schema_Boolean.Type;
  readonly AvailabilityZone?: typeof Schema_String.Type;
  readonly AvailabilityZoneId?: typeof Schema_String.Type;
  readonly AvailableIpAddressCount?: typeof Schema_Number.Type;
  readonly CidrBlock?: typeof Schema_String.Type;
  readonly DefaultForAz?: typeof Schema_Boolean.Type;
  readonly MapPublicIpOnLaunch?: typeof Schema_Boolean.Type;
  readonly OwnerId?: typeof Schema_String.Type;
  readonly State?: typeof Schema_String.Type;
  readonly SubnetArn?: typeof Schema_String.Type;
  readonly SubnetId?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly Ipv6CidrBlockAssociationSet?: ReadonlyArray<Ipv6CidrBlockAssociation>;
};

export const AwsElbv2LoadBalancerDetails: Schema_Codec<AwsElbv2LoadBalancerDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsElbv2LoadBalancerDetails> =>
      Schema_Struct({
        AvailabilityZones: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AvailabilityZone)),
        ),
        CanonicalHostedZoneId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DNSName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IpAddressType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Scheme: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        State: Schema_optionalKey(optionalRestJsonMember(LoadBalancerState)),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LoadBalancerAttributes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsElbv2LoadBalancerAttribute)),
        ),
      }).annotate({ identifier: "AwsElbv2LoadBalancerDetails" }),
  );

export type AwsElbv2LoadBalancerDetails = {
  readonly AvailabilityZones?: ReadonlyArray<AvailabilityZone>;
  readonly CanonicalHostedZoneId?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_String.Type;
  readonly DNSName?: typeof Schema_String.Type;
  readonly IpAddressType?: typeof Schema_String.Type;
  readonly Scheme?: typeof Schema_String.Type;
  readonly SecurityGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly State?: LoadBalancerState;
  readonly Type?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly LoadBalancerAttributes?: ReadonlyArray<AwsElbv2LoadBalancerAttribute>;
};

export const AwsElasticBeanstalkEnvironmentDetails: Schema_Codec<AwsElasticBeanstalkEnvironmentDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsElasticBeanstalkEnvironmentDetails> =>
      Schema_Struct({
        ApplicationName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Cname: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DateCreated: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DateUpdated: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EndpointUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnvironmentArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnvironmentId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnvironmentLinks: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsElasticBeanstalkEnvironmentEnvironmentLink),
          ),
        ),
        EnvironmentName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OptionSettings: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsElasticBeanstalkEnvironmentOptionSetting),
          ),
        ),
        PlatformArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SolutionStackName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Tier: Schema_optionalKey(
          optionalRestJsonMember(AwsElasticBeanstalkEnvironmentTier),
        ),
        VersionLabel: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsElasticBeanstalkEnvironmentDetails" }),
  );

export type AwsElasticBeanstalkEnvironmentDetails = {
  readonly ApplicationName?: typeof Schema_String.Type;
  readonly Cname?: typeof Schema_String.Type;
  readonly DateCreated?: typeof Schema_String.Type;
  readonly DateUpdated?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EndpointUrl?: typeof Schema_String.Type;
  readonly EnvironmentArn?: typeof Schema_String.Type;
  readonly EnvironmentId?: typeof Schema_String.Type;
  readonly EnvironmentLinks?: ReadonlyArray<AwsElasticBeanstalkEnvironmentEnvironmentLink>;
  readonly EnvironmentName?: typeof Schema_String.Type;
  readonly OptionSettings?: ReadonlyArray<AwsElasticBeanstalkEnvironmentOptionSetting>;
  readonly PlatformArn?: typeof Schema_String.Type;
  readonly SolutionStackName?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly Tier?: AwsElasticBeanstalkEnvironmentTier;
  readonly VersionLabel?: typeof Schema_String.Type;
};

export const AwsSecretsManagerSecretDetails: Schema_Codec<AwsSecretsManagerSecretDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsSecretsManagerSecretDetails> =>
      Schema_Struct({
        RotationRules: Schema_optionalKey(
          optionalRestJsonMember(AwsSecretsManagerSecretRotationRules),
        ),
        RotationOccurredWithinFrequency: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RotationEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        RotationLambdaArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Deleted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsSecretsManagerSecretDetails" }),
  );

export type AwsSecretsManagerSecretDetails = {
  readonly RotationRules?: AwsSecretsManagerSecretRotationRules;
  readonly RotationOccurredWithinFrequency?: typeof Schema_Boolean.Type;
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly RotationEnabled?: typeof Schema_Boolean.Type;
  readonly RotationLambdaArn?: typeof Schema_String.Type;
  readonly Deleted?: typeof Schema_Boolean.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
};

export const AwsIamUserDetails: Schema_Codec<AwsIamUserDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsIamUserDetails> =>
      Schema_Struct({
        AttachedManagedPolicies: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamAttachedManagedPolicy)),
        ),
        CreateDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Path: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PermissionsBoundary: Schema_optionalKey(
          optionalRestJsonMember(AwsIamPermissionsBoundary),
        ),
        UserId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UserName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UserPolicyList: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamUserPolicy)),
        ),
      }).annotate({ identifier: "AwsIamUserDetails" }),
  );

export type AwsIamUserDetails = {
  readonly AttachedManagedPolicies?: ReadonlyArray<AwsIamAttachedManagedPolicy>;
  readonly CreateDate?: typeof Schema_String.Type;
  readonly GroupList?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Path?: typeof Schema_String.Type;
  readonly PermissionsBoundary?: AwsIamPermissionsBoundary;
  readonly UserId?: typeof Schema_String.Type;
  readonly UserName?: typeof Schema_String.Type;
  readonly UserPolicyList?: ReadonlyArray<AwsIamUserPolicy>;
};

export const AwsIamPolicyDetails: Schema_Codec<AwsIamPolicyDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsIamPolicyDetails> =>
      Schema_Struct({
        AttachmentCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CreateDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DefaultVersionId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsAttachable: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Path: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PermissionsBoundaryUsageCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PolicyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PolicyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PolicyVersionList: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamPolicyVersion)),
        ),
        UpdateDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsIamPolicyDetails" }),
  );

export type AwsIamPolicyDetails = {
  readonly AttachmentCount?: typeof Schema_Number.Type;
  readonly CreateDate?: typeof Schema_String.Type;
  readonly DefaultVersionId?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly IsAttachable?: typeof Schema_Boolean.Type;
  readonly Path?: typeof Schema_String.Type;
  readonly PermissionsBoundaryUsageCount?: typeof Schema_Number.Type;
  readonly PolicyId?: typeof Schema_String.Type;
  readonly PolicyName?: typeof Schema_String.Type;
  readonly PolicyVersionList?: ReadonlyArray<AwsIamPolicyVersion>;
  readonly UpdateDate?: typeof Schema_String.Type;
};

export const AwsApiGatewayV2StageDetails: Schema_Codec<AwsApiGatewayV2StageDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsApiGatewayV2StageDetails> =>
      Schema_Struct({
        ClientCertificateId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DefaultRouteSettings: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayV2RouteSettings),
        ),
        DeploymentId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastUpdatedDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RouteSettings: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayV2RouteSettings),
        ),
        StageName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StageVariables: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        AccessLogSettings: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayAccessLogSettings),
        ),
        AutoDeploy: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        LastDeploymentStatusMessage: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ApiGatewayManaged: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({ identifier: "AwsApiGatewayV2StageDetails" }),
  );

export type AwsApiGatewayV2StageDetails = {
  readonly ClientCertificateId?: typeof Schema_String.Type;
  readonly CreatedDate?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly DefaultRouteSettings?: AwsApiGatewayV2RouteSettings;
  readonly DeploymentId?: typeof Schema_String.Type;
  readonly LastUpdatedDate?: typeof Schema_String.Type;
  readonly RouteSettings?: AwsApiGatewayV2RouteSettings;
  readonly StageName?: typeof Schema_String.Type;
  readonly StageVariables?: FieldMap;
  readonly AccessLogSettings?: AwsApiGatewayAccessLogSettings;
  readonly AutoDeploy?: typeof Schema_Boolean.Type;
  readonly LastDeploymentStatusMessage?: typeof Schema_String.Type;
  readonly ApiGatewayManaged?: typeof Schema_Boolean.Type;
};

export const AwsApiGatewayV2ApiDetails: Schema_Codec<AwsApiGatewayV2ApiDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsApiGatewayV2ApiDetails> =>
      Schema_Struct({
        ApiEndpoint: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ApiId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ApiKeySelectionExpression: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Version: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProtocolType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RouteSelectionExpression: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CorsConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsCorsConfiguration),
        ),
      }).annotate({ identifier: "AwsApiGatewayV2ApiDetails" }),
  );

export type AwsApiGatewayV2ApiDetails = {
  readonly ApiEndpoint?: typeof Schema_String.Type;
  readonly ApiId?: typeof Schema_String.Type;
  readonly ApiKeySelectionExpression?: typeof Schema_String.Type;
  readonly CreatedDate?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly ProtocolType?: typeof Schema_String.Type;
  readonly RouteSelectionExpression?: typeof Schema_String.Type;
  readonly CorsConfiguration?: AwsCorsConfiguration;
};

export const AwsApiGatewayRestApiDetails: Schema_Codec<AwsApiGatewayRestApiDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsApiGatewayRestApiDetails> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Version: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BinaryMediaTypes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MinimumCompressionSize: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ApiKeySource: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EndpointConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayEndpointConfiguration),
        ),
      }).annotate({ identifier: "AwsApiGatewayRestApiDetails" }),
  );

export type AwsApiGatewayRestApiDetails = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedDate?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_String.Type;
  readonly BinaryMediaTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MinimumCompressionSize?: typeof Schema_Number.Type;
  readonly ApiKeySource?: typeof Schema_String.Type;
  readonly EndpointConfiguration?: AwsApiGatewayEndpointConfiguration;
};

export const AwsIamGroupDetails: Schema_Codec<AwsIamGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsIamGroupDetails> =>
      Schema_Struct({
        AttachedManagedPolicies: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamAttachedManagedPolicy)),
        ),
        CreateDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupPolicyList: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamGroupPolicy)),
        ),
        Path: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsIamGroupDetails" }),
  );

export type AwsIamGroupDetails = {
  readonly AttachedManagedPolicies?: ReadonlyArray<AwsIamAttachedManagedPolicy>;
  readonly CreateDate?: typeof Schema_String.Type;
  readonly GroupId?: typeof Schema_String.Type;
  readonly GroupName?: typeof Schema_String.Type;
  readonly GroupPolicyList?: ReadonlyArray<AwsIamGroupPolicy>;
  readonly Path?: typeof Schema_String.Type;
};

export const AwsRdsDbSnapshotDetails: Schema_Codec<AwsRdsDbSnapshotDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRdsDbSnapshotDetails> =>
      Schema_Struct({
        DbSnapshotIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbInstanceIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SnapshotCreateTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Engine: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AllocatedStorage: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Port: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AvailabilityZone: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceCreateTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MasterUsername: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LicenseModel: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SnapshotType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Iops: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OptionGroupName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PercentProgress: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SourceRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SourceDbSnapshotIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StorageType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TdeCredentialArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Timezone: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IamDatabaseAuthenticationEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ProcessorFeatures: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbProcessorFeature)),
        ),
        DbiResourceId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsRdsDbSnapshotDetails" }),
  );

export type AwsRdsDbSnapshotDetails = {
  readonly DbSnapshotIdentifier?: typeof Schema_String.Type;
  readonly DbInstanceIdentifier?: typeof Schema_String.Type;
  readonly SnapshotCreateTime?: typeof Schema_String.Type;
  readonly Engine?: typeof Schema_String.Type;
  readonly AllocatedStorage?: typeof Schema_Number.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly Port?: typeof Schema_Number.Type;
  readonly AvailabilityZone?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly InstanceCreateTime?: typeof Schema_String.Type;
  readonly MasterUsername?: typeof Schema_String.Type;
  readonly EngineVersion?: typeof Schema_String.Type;
  readonly LicenseModel?: typeof Schema_String.Type;
  readonly SnapshotType?: typeof Schema_String.Type;
  readonly Iops?: typeof Schema_Number.Type;
  readonly OptionGroupName?: typeof Schema_String.Type;
  readonly PercentProgress?: typeof Schema_Number.Type;
  readonly SourceRegion?: typeof Schema_String.Type;
  readonly SourceDbSnapshotIdentifier?: typeof Schema_String.Type;
  readonly StorageType?: typeof Schema_String.Type;
  readonly TdeCredentialArn?: typeof Schema_String.Type;
  readonly Encrypted?: typeof Schema_Boolean.Type;
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly Timezone?: typeof Schema_String.Type;
  readonly IamDatabaseAuthenticationEnabled?: typeof Schema_Boolean.Type;
  readonly ProcessorFeatures?: ReadonlyArray<AwsRdsDbProcessorFeature>;
  readonly DbiResourceId?: typeof Schema_String.Type;
};

export const AwsSnsTopicDetails: Schema_Codec<AwsSnsTopicDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsSnsTopicDetails> =>
      Schema_Struct({
        KmsMasterKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Subscription: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsSnsTopicSubscription)),
        ),
        TopicName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Owner: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SqsSuccessFeedbackRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SqsFailureFeedbackRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ApplicationSuccessFeedbackRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirehoseSuccessFeedbackRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirehoseFailureFeedbackRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HttpSuccessFeedbackRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HttpFailureFeedbackRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsSnsTopicDetails" }),
  );

export type AwsSnsTopicDetails = {
  readonly KmsMasterKeyId?: typeof Schema_String.Type;
  readonly Subscription?: ReadonlyArray<AwsSnsTopicSubscription>;
  readonly TopicName?: typeof Schema_String.Type;
  readonly Owner?: typeof Schema_String.Type;
  readonly SqsSuccessFeedbackRoleArn?: typeof Schema_String.Type;
  readonly SqsFailureFeedbackRoleArn?: typeof Schema_String.Type;
  readonly ApplicationSuccessFeedbackRoleArn?: typeof Schema_String.Type;
  readonly FirehoseSuccessFeedbackRoleArn?: typeof Schema_String.Type;
  readonly FirehoseFailureFeedbackRoleArn?: typeof Schema_String.Type;
  readonly HttpSuccessFeedbackRoleArn?: typeof Schema_String.Type;
  readonly HttpFailureFeedbackRoleArn?: typeof Schema_String.Type;
};

export const AwsRdsDbClusterSnapshotDetails: Schema_Codec<AwsRdsDbClusterSnapshotDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRdsDbClusterSnapshotDetails> =>
      Schema_Struct({
        AvailabilityZones: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SnapshotCreateTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Engine: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AllocatedStorage: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Port: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterCreateTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MasterUsername: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LicenseModel: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SnapshotType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PercentProgress: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        StorageEncrypted: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterSnapshotIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IamDatabaseAuthenticationEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DbClusterSnapshotAttributes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRdsDbClusterSnapshotDbClusterSnapshotAttribute),
          ),
        ),
      }).annotate({ identifier: "AwsRdsDbClusterSnapshotDetails" }),
  );

export type AwsRdsDbClusterSnapshotDetails = {
  readonly AvailabilityZones?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SnapshotCreateTime?: typeof Schema_String.Type;
  readonly Engine?: typeof Schema_String.Type;
  readonly AllocatedStorage?: typeof Schema_Number.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly Port?: typeof Schema_Number.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly ClusterCreateTime?: typeof Schema_String.Type;
  readonly MasterUsername?: typeof Schema_String.Type;
  readonly EngineVersion?: typeof Schema_String.Type;
  readonly LicenseModel?: typeof Schema_String.Type;
  readonly SnapshotType?: typeof Schema_String.Type;
  readonly PercentProgress?: typeof Schema_Number.Type;
  readonly StorageEncrypted?: typeof Schema_Boolean.Type;
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly DbClusterIdentifier?: typeof Schema_String.Type;
  readonly DbClusterSnapshotIdentifier?: typeof Schema_String.Type;
  readonly IamDatabaseAuthenticationEnabled?: typeof Schema_Boolean.Type;
  readonly DbClusterSnapshotAttributes?: ReadonlyArray<AwsRdsDbClusterSnapshotDbClusterSnapshotAttribute>;
};

export const AwsRdsDbClusterDetails: Schema_Codec<AwsRdsDbClusterDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRdsDbClusterDetails> =>
      Schema_Struct({
        AllocatedStorage: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AvailabilityZones: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        BackupRetentionPeriod: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DatabaseName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Endpoint: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReaderEndpoint: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CustomEndpoints: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MultiAz: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Engine: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Port: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MasterUsername: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PreferredBackupWindow: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PreferredMaintenanceWindow: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReadReplicaIdentifiers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        VpcSecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRdsDbInstanceVpcSecurityGroup),
          ),
        ),
        HostedZoneId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StorageEncrypted: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterResourceId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AssociatedRoles: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbClusterAssociatedRole)),
        ),
        ClusterCreateTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnabledCloudWatchLogsExports: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        EngineMode: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeletionProtection: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        HttpEndpointEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ActivityStreamStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CopyTagsToSnapshot: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        CrossAccountClone: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DomainMemberships: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbDomainMembership)),
        ),
        DbClusterParameterGroup: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSubnetGroup: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterOptionGroupMemberships: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRdsDbClusterOptionGroupMembership),
          ),
        ),
        DbClusterIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterMembers: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbClusterMember)),
        ),
        IamDatabaseAuthenticationEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AutoMinorVersionUpgrade: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({ identifier: "AwsRdsDbClusterDetails" }),
  );

export type AwsRdsDbClusterDetails = {
  readonly AllocatedStorage?: typeof Schema_Number.Type;
  readonly AvailabilityZones?: ReadonlyArray<typeof Schema_String.Type>;
  readonly BackupRetentionPeriod?: typeof Schema_Number.Type;
  readonly DatabaseName?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly Endpoint?: typeof Schema_String.Type;
  readonly ReaderEndpoint?: typeof Schema_String.Type;
  readonly CustomEndpoints?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MultiAz?: typeof Schema_Boolean.Type;
  readonly Engine?: typeof Schema_String.Type;
  readonly EngineVersion?: typeof Schema_String.Type;
  readonly Port?: typeof Schema_Number.Type;
  readonly MasterUsername?: typeof Schema_String.Type;
  readonly PreferredBackupWindow?: typeof Schema_String.Type;
  readonly PreferredMaintenanceWindow?: typeof Schema_String.Type;
  readonly ReadReplicaIdentifiers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly VpcSecurityGroups?: ReadonlyArray<AwsRdsDbInstanceVpcSecurityGroup>;
  readonly HostedZoneId?: typeof Schema_String.Type;
  readonly StorageEncrypted?: typeof Schema_Boolean.Type;
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly DbClusterResourceId?: typeof Schema_String.Type;
  readonly AssociatedRoles?: ReadonlyArray<AwsRdsDbClusterAssociatedRole>;
  readonly ClusterCreateTime?: typeof Schema_String.Type;
  readonly EnabledCloudWatchLogsExports?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly EngineMode?: typeof Schema_String.Type;
  readonly DeletionProtection?: typeof Schema_Boolean.Type;
  readonly HttpEndpointEnabled?: typeof Schema_Boolean.Type;
  readonly ActivityStreamStatus?: typeof Schema_String.Type;
  readonly CopyTagsToSnapshot?: typeof Schema_Boolean.Type;
  readonly CrossAccountClone?: typeof Schema_Boolean.Type;
  readonly DomainMemberships?: ReadonlyArray<AwsRdsDbDomainMembership>;
  readonly DbClusterParameterGroup?: typeof Schema_String.Type;
  readonly DbSubnetGroup?: typeof Schema_String.Type;
  readonly DbClusterOptionGroupMemberships?: ReadonlyArray<AwsRdsDbClusterOptionGroupMembership>;
  readonly DbClusterIdentifier?: typeof Schema_String.Type;
  readonly DbClusterMembers?: ReadonlyArray<AwsRdsDbClusterMember>;
  readonly IamDatabaseAuthenticationEnabled?: typeof Schema_Boolean.Type;
  readonly AutoMinorVersionUpgrade?: typeof Schema_Boolean.Type;
};

export const AwsEcsContainerDetails: Schema_Codec<AwsEcsContainerDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsContainerDetails> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Image: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MountPoints: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsMountPoint)),
        ),
        Privileged: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "AwsEcsContainerDetails" }),
  );

export type AwsEcsContainerDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly Image?: typeof Schema_String.Type;
  readonly MountPoints?: ReadonlyArray<AwsMountPoint>;
  readonly Privileged?: typeof Schema_Boolean.Type;
};

export const ContainerDetails: Schema_Codec<ContainerDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContainerDetails> =>
      Schema_Struct({
        ContainerRuntime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LaunchedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumeMounts: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(VolumeMount)),
        ),
        Privileged: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "ContainerDetails" }),
  );

export type ContainerDetails = {
  readonly ContainerRuntime?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly ImageId?: typeof Schema_String.Type;
  readonly ImageName?: typeof Schema_String.Type;
  readonly LaunchedAt?: typeof Schema_String.Type;
  readonly VolumeMounts?: ReadonlyArray<VolumeMount>;
  readonly Privileged?: typeof Schema_Boolean.Type;
};

export const AwsEc2VpcEndpointServiceDetails: Schema_Codec<AwsEc2VpcEndpointServiceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2VpcEndpointServiceDetails> =>
      Schema_Struct({
        AcceptanceRequired: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AvailabilityZones: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        BaseEndpointDnsNames: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ManagesVpcEndpoints: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        GatewayLoadBalancerArns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        NetworkLoadBalancerArns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        PrivateDnsName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceState: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceType: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2VpcEndpointServiceServiceTypeDetails),
          ),
        ),
      }).annotate({ identifier: "AwsEc2VpcEndpointServiceDetails" }),
  );

export type AwsEc2VpcEndpointServiceDetails = {
  readonly AcceptanceRequired?: typeof Schema_Boolean.Type;
  readonly AvailabilityZones?: ReadonlyArray<typeof Schema_String.Type>;
  readonly BaseEndpointDnsNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ManagesVpcEndpoints?: typeof Schema_Boolean.Type;
  readonly GatewayLoadBalancerArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly NetworkLoadBalancerArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly PrivateDnsName?: typeof Schema_String.Type;
  readonly ServiceId?: typeof Schema_String.Type;
  readonly ServiceName?: typeof Schema_String.Type;
  readonly ServiceState?: typeof Schema_String.Type;
  readonly ServiceType?: ReadonlyArray<AwsEc2VpcEndpointServiceServiceTypeDetails>;
};

export const AwsWafRateBasedRuleDetails: Schema_Codec<AwsWafRateBasedRuleDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRateBasedRuleDetails> =>
      Schema_Struct({
        MetricName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RateKey: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RateLimit: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MatchPredicates: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsWafRateBasedRuleMatchPredicate),
          ),
        ),
      }).annotate({ identifier: "AwsWafRateBasedRuleDetails" }),
  );

export type AwsWafRateBasedRuleDetails = {
  readonly MetricName?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly RateKey?: typeof Schema_String.Type;
  readonly RateLimit?: typeof Schema_Number.Type;
  readonly RuleId?: typeof Schema_String.Type;
  readonly MatchPredicates?: ReadonlyArray<AwsWafRateBasedRuleMatchPredicate>;
};

export const AwsWafRegionalRateBasedRuleDetails: Schema_Codec<AwsWafRegionalRateBasedRuleDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRegionalRateBasedRuleDetails> =>
      Schema_Struct({
        MetricName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RateKey: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RateLimit: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MatchPredicates: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsWafRegionalRateBasedRuleMatchPredicate),
          ),
        ),
      }).annotate({ identifier: "AwsWafRegionalRateBasedRuleDetails" }),
  );

export type AwsWafRegionalRateBasedRuleDetails = {
  readonly MetricName?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly RateKey?: typeof Schema_String.Type;
  readonly RateLimit?: typeof Schema_Number.Type;
  readonly RuleId?: typeof Schema_String.Type;
  readonly MatchPredicates?: ReadonlyArray<AwsWafRegionalRateBasedRuleMatchPredicate>;
};

export const AwsEcrRepositoryDetails: Schema_Codec<AwsEcrRepositoryDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcrRepositoryDetails> =>
      Schema_Struct({
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageScanningConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcrRepositoryImageScanningConfigurationDetails,
          ),
        ),
        ImageTagMutability: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LifecyclePolicy: Schema_optionalKey(
          optionalRestJsonMember(AwsEcrRepositoryLifecyclePolicyDetails),
        ),
        RepositoryName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RepositoryPolicyText: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEcrRepositoryDetails" }),
  );

export type AwsEcrRepositoryDetails = {
  readonly Arn?: typeof Schema_String.Type;
  readonly ImageScanningConfiguration?: AwsEcrRepositoryImageScanningConfigurationDetails;
  readonly ImageTagMutability?: typeof Schema_String.Type;
  readonly LifecyclePolicy?: AwsEcrRepositoryLifecyclePolicyDetails;
  readonly RepositoryName?: typeof Schema_String.Type;
  readonly RepositoryPolicyText?: typeof Schema_String.Type;
};

export const AwsNetworkFirewallFirewallDetails: Schema_Codec<AwsNetworkFirewallFirewallDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsNetworkFirewallFirewallDetails> =>
      Schema_Struct({
        DeleteProtection: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallPolicyArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallPolicyChangeProtection: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        SubnetChangeProtection: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        SubnetMappings: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsNetworkFirewallFirewallSubnetMappingsDetails),
          ),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsNetworkFirewallFirewallDetails" }),
  );

export type AwsNetworkFirewallFirewallDetails = {
  readonly DeleteProtection?: typeof Schema_Boolean.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly FirewallArn?: typeof Schema_String.Type;
  readonly FirewallId?: typeof Schema_String.Type;
  readonly FirewallName?: typeof Schema_String.Type;
  readonly FirewallPolicyArn?: typeof Schema_String.Type;
  readonly FirewallPolicyChangeProtection?: typeof Schema_Boolean.Type;
  readonly SubnetChangeProtection?: typeof Schema_Boolean.Type;
  readonly SubnetMappings?: ReadonlyArray<AwsNetworkFirewallFirewallSubnetMappingsDetails>;
  readonly VpcId?: typeof Schema_String.Type;
};

export const AwsRdsDbSecurityGroupDetails: Schema_Codec<AwsRdsDbSecurityGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRdsDbSecurityGroupDetails> =>
      Schema_Struct({
        DbSecurityGroupArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSecurityGroupDescription: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSecurityGroupName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ec2SecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRdsDbSecurityGroupEc2SecurityGroup),
          ),
        ),
        IpRanges: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbSecurityGroupIpRange)),
        ),
        OwnerId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsRdsDbSecurityGroupDetails" }),
  );

export type AwsRdsDbSecurityGroupDetails = {
  readonly DbSecurityGroupArn?: typeof Schema_String.Type;
  readonly DbSecurityGroupDescription?: typeof Schema_String.Type;
  readonly DbSecurityGroupName?: typeof Schema_String.Type;
  readonly Ec2SecurityGroups?: ReadonlyArray<AwsRdsDbSecurityGroupEc2SecurityGroup>;
  readonly IpRanges?: ReadonlyArray<AwsRdsDbSecurityGroupIpRange>;
  readonly OwnerId?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
};

export const AwsKinesisStreamDetails: Schema_Codec<AwsKinesisStreamDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsKinesisStreamDetails> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StreamEncryption: Schema_optionalKey(
          optionalRestJsonMember(AwsKinesisStreamStreamEncryptionDetails),
        ),
        ShardCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RetentionPeriodHours: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "AwsKinesisStreamDetails" }),
  );

export type AwsKinesisStreamDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly StreamEncryption?: AwsKinesisStreamStreamEncryptionDetails;
  readonly ShardCount?: typeof Schema_Number.Type;
  readonly RetentionPeriodHours?: typeof Schema_Number.Type;
};

export const AwsCloudFormationStackDetails: Schema_Codec<AwsCloudFormationStackDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudFormationStackDetails> =>
      Schema_Struct({
        Capabilities: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        CreationTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DisableRollback: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DriftInformation: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFormationStackDriftInformationDetails),
        ),
        EnableTerminationProtection: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotificationArns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Outputs: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudFormationStackOutputsDetails),
          ),
        ),
        RoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StackId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StackName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StackStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StackStatusReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TimeoutInMinutes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "AwsCloudFormationStackDetails" }),
  );

export type AwsCloudFormationStackDetails = {
  readonly Capabilities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly CreationTime?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly DisableRollback?: typeof Schema_Boolean.Type;
  readonly DriftInformation?: AwsCloudFormationStackDriftInformationDetails;
  readonly EnableTerminationProtection?: typeof Schema_Boolean.Type;
  readonly LastUpdatedTime?: typeof Schema_String.Type;
  readonly NotificationArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Outputs?: ReadonlyArray<AwsCloudFormationStackOutputsDetails>;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly StackId?: typeof Schema_String.Type;
  readonly StackName?: typeof Schema_String.Type;
  readonly StackStatus?: typeof Schema_String.Type;
  readonly StackStatusReason?: typeof Schema_String.Type;
  readonly TimeoutInMinutes?: typeof Schema_Number.Type;
};

export const AwsCloudWatchAlarmDetails: Schema_Codec<AwsCloudWatchAlarmDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudWatchAlarmDetails> =>
      Schema_Struct({
        ActionsEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AlarmActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        AlarmArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AlarmConfigurationUpdatedTimestamp: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AlarmDescription: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AlarmName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ComparisonOperator: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DatapointsToAlarm: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Dimensions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudWatchAlarmDimensionsDetails),
          ),
        ),
        EvaluateLowSampleCountPercentile: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EvaluationPeriods: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ExtendedStatistic: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InsufficientDataActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MetricName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Namespace: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OkActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Period: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Statistic: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Threshold: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ThresholdMetricId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TreatMissingData: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Unit: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsCloudWatchAlarmDetails" }),
  );

export type AwsCloudWatchAlarmDetails = {
  readonly ActionsEnabled?: typeof Schema_Boolean.Type;
  readonly AlarmActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AlarmArn?: typeof Schema_String.Type;
  readonly AlarmConfigurationUpdatedTimestamp?: typeof Schema_String.Type;
  readonly AlarmDescription?: typeof Schema_String.Type;
  readonly AlarmName?: typeof Schema_String.Type;
  readonly ComparisonOperator?: typeof Schema_String.Type;
  readonly DatapointsToAlarm?: typeof Schema_Number.Type;
  readonly Dimensions?: ReadonlyArray<AwsCloudWatchAlarmDimensionsDetails>;
  readonly EvaluateLowSampleCountPercentile?: typeof Schema_String.Type;
  readonly EvaluationPeriods?: typeof Schema_Number.Type;
  readonly ExtendedStatistic?: typeof Schema_String.Type;
  readonly InsufficientDataActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MetricName?: typeof Schema_String.Type;
  readonly Namespace?: typeof Schema_String.Type;
  readonly OkActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Period?: typeof Schema_Number.Type;
  readonly Statistic?: typeof Schema_String.Type;
  readonly Threshold?: typeof Schema_Number.Type;
  readonly ThresholdMetricId?: typeof Schema_String.Type;
  readonly TreatMissingData?: typeof Schema_String.Type;
  readonly Unit?: typeof Schema_String.Type;
};

export const AwsWafRegionalRuleDetails: Schema_Codec<AwsWafRegionalRuleDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRegionalRuleDetails> =>
      Schema_Struct({
        MetricName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PredicateList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsWafRegionalRulePredicateListDetails),
          ),
        ),
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsWafRegionalRuleDetails" }),
  );

export type AwsWafRegionalRuleDetails = {
  readonly MetricName?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly PredicateList?: ReadonlyArray<AwsWafRegionalRulePredicateListDetails>;
  readonly RuleId?: typeof Schema_String.Type;
};

export const AwsWafRuleDetails: Schema_Codec<AwsWafRuleDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRuleDetails> =>
      Schema_Struct({
        MetricName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PredicateList: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafRulePredicateListDetails)),
        ),
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsWafRuleDetails" }),
  );

export type AwsWafRuleDetails = {
  readonly MetricName?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly PredicateList?: ReadonlyArray<AwsWafRulePredicateListDetails>;
  readonly RuleId?: typeof Schema_String.Type;
};

export const AwsBackupBackupVaultDetails: Schema_Codec<AwsBackupBackupVaultDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsBackupBackupVaultDetails> =>
      Schema_Struct({
        BackupVaultArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BackupVaultName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EncryptionKeyArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Notifications: Schema_optionalKey(
          optionalRestJsonMember(AwsBackupBackupVaultNotificationsDetails),
        ),
        AccessPolicy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsBackupBackupVaultDetails" }),
  );

export type AwsBackupBackupVaultDetails = {
  readonly BackupVaultArn?: typeof Schema_String.Type;
  readonly BackupVaultName?: typeof Schema_String.Type;
  readonly EncryptionKeyArn?: typeof Schema_String.Type;
  readonly Notifications?: AwsBackupBackupVaultNotificationsDetails;
  readonly AccessPolicy?: typeof Schema_String.Type;
};

export const AwsBackupRecoveryPointDetails: Schema_Codec<AwsBackupRecoveryPointDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsBackupRecoveryPointDetails> =>
      Schema_Struct({
        BackupSizeInBytes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        BackupVaultArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BackupVaultName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CalculatedLifecycle: Schema_optionalKey(
          optionalRestJsonMember(
            AwsBackupRecoveryPointCalculatedLifecycleDetails,
          ),
        ),
        CompletionDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedBy: Schema_optionalKey(
          optionalRestJsonMember(AwsBackupRecoveryPointCreatedByDetails),
        ),
        CreationDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EncryptionKeyArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IamRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsEncrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        LastRestoreTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Lifecycle: Schema_optionalKey(
          optionalRestJsonMember(AwsBackupRecoveryPointLifecycleDetails),
        ),
        RecoveryPointArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SourceBackupVaultArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StatusMessage: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StorageClass: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsBackupRecoveryPointDetails" }),
  );

export type AwsBackupRecoveryPointDetails = {
  readonly BackupSizeInBytes?: typeof Schema_Number.Type;
  readonly BackupVaultArn?: typeof Schema_String.Type;
  readonly BackupVaultName?: typeof Schema_String.Type;
  readonly CalculatedLifecycle?: AwsBackupRecoveryPointCalculatedLifecycleDetails;
  readonly CompletionDate?: typeof Schema_String.Type;
  readonly CreatedBy?: AwsBackupRecoveryPointCreatedByDetails;
  readonly CreationDate?: typeof Schema_String.Type;
  readonly EncryptionKeyArn?: typeof Schema_String.Type;
  readonly IamRoleArn?: typeof Schema_String.Type;
  readonly IsEncrypted?: typeof Schema_Boolean.Type;
  readonly LastRestoreTime?: typeof Schema_String.Type;
  readonly Lifecycle?: AwsBackupRecoveryPointLifecycleDetails;
  readonly RecoveryPointArn?: typeof Schema_String.Type;
  readonly ResourceArn?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
  readonly SourceBackupVaultArn?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly StorageClass?: typeof Schema_String.Type;
};

export const AwsSageMakerNotebookInstanceDetails: Schema_Codec<AwsSageMakerNotebookInstanceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsSageMakerNotebookInstanceDetails> =>
      Schema_Struct({
        AcceleratorTypes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        AdditionalCodeRepositories: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DefaultCodeRepository: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DirectInternetAccess: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FailureReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceMetadataServiceConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetails,
          ),
        ),
        InstanceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkInterfaceId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotebookInstanceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotebookInstanceLifecycleConfigName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotebookInstanceName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotebookInstanceStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PlatformIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RootAccess: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SubnetId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Url: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumeSizeInGB: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "AwsSageMakerNotebookInstanceDetails" }),
  );

export type AwsSageMakerNotebookInstanceDetails = {
  readonly AcceleratorTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AdditionalCodeRepositories?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly DefaultCodeRepository?: typeof Schema_String.Type;
  readonly DirectInternetAccess?: typeof Schema_String.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly InstanceMetadataServiceConfiguration?: AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetails;
  readonly InstanceType?: typeof Schema_String.Type;
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly NetworkInterfaceId?: typeof Schema_String.Type;
  readonly NotebookInstanceArn?: typeof Schema_String.Type;
  readonly NotebookInstanceLifecycleConfigName?: typeof Schema_String.Type;
  readonly NotebookInstanceName?: typeof Schema_String.Type;
  readonly NotebookInstanceStatus?: typeof Schema_String.Type;
  readonly PlatformIdentifier?: typeof Schema_String.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly RootAccess?: typeof Schema_String.Type;
  readonly SecurityGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SubnetId?: typeof Schema_String.Type;
  readonly Url?: typeof Schema_String.Type;
  readonly VolumeSizeInGB?: typeof Schema_Number.Type;
};

export const AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails: Schema_Codec<AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails> =>
      Schema_Struct({
        AuthenticationType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LambdaAuthorizerConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails,
          ),
        ),
        OpenIdConnectConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAppSyncGraphQlApiOpenIdConnectConfigDetails,
          ),
        ),
        UserPoolConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsAppSyncGraphQlApiUserPoolConfigDetails),
        ),
      }).annotate({
        identifier:
          "AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails",
      }),
  );

export type AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails = {
  readonly AuthenticationType?: typeof Schema_String.Type;
  readonly LambdaAuthorizerConfig?: AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails;
  readonly OpenIdConnectConfig?: AwsAppSyncGraphQlApiOpenIdConnectConfigDetails;
  readonly UserPoolConfig?: AwsAppSyncGraphQlApiUserPoolConfigDetails;
};

export const AwsDmsReplicationInstanceDetails: Schema_Codec<AwsDmsReplicationInstanceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsDmsReplicationInstanceDetails> =>
      Schema_Struct({
        AllocatedStorage: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AutoMinorVersionUpgrade: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AvailabilityZone: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MultiAZ: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        PreferredMaintenanceWindow: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PubliclyAccessible: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ReplicationInstanceClass: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicationInstanceIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicationSubnetGroup: Schema_optionalKey(
          optionalRestJsonMember(
            AwsDmsReplicationInstanceReplicationSubnetGroupDetails,
          ),
        ),
        VpcSecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsDmsReplicationInstanceVpcSecurityGroupsDetails),
          ),
        ),
      }).annotate({ identifier: "AwsDmsReplicationInstanceDetails" }),
  );

export type AwsDmsReplicationInstanceDetails = {
  readonly AllocatedStorage?: typeof Schema_Number.Type;
  readonly AutoMinorVersionUpgrade?: typeof Schema_Boolean.Type;
  readonly AvailabilityZone?: typeof Schema_String.Type;
  readonly EngineVersion?: typeof Schema_String.Type;
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly MultiAZ?: typeof Schema_Boolean.Type;
  readonly PreferredMaintenanceWindow?: typeof Schema_String.Type;
  readonly PubliclyAccessible?: typeof Schema_Boolean.Type;
  readonly ReplicationInstanceClass?: typeof Schema_String.Type;
  readonly ReplicationInstanceIdentifier?: typeof Schema_String.Type;
  readonly ReplicationSubnetGroup?: AwsDmsReplicationInstanceReplicationSubnetGroupDetails;
  readonly VpcSecurityGroups?: ReadonlyArray<AwsDmsReplicationInstanceVpcSecurityGroupsDetails>;
};

export const AwsS3AccessPointDetails: Schema_Codec<AwsS3AccessPointDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3AccessPointDetails> =>
      Schema_Struct({
        AccessPointArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Alias: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Bucket: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BucketAccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkOrigin: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PublicAccessBlockConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsS3AccountPublicAccessBlockDetails),
        ),
        VpcConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsS3AccessPointVpcConfigurationDetails),
        ),
      }).annotate({ identifier: "AwsS3AccessPointDetails" }),
  );

export type AwsS3AccessPointDetails = {
  readonly AccessPointArn?: typeof Schema_String.Type;
  readonly Alias?: typeof Schema_String.Type;
  readonly Bucket?: typeof Schema_String.Type;
  readonly BucketAccountId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly NetworkOrigin?: typeof Schema_String.Type;
  readonly PublicAccessBlockConfiguration?: AwsS3AccountPublicAccessBlockDetails;
  readonly VpcConfiguration?: AwsS3AccessPointVpcConfigurationDetails;
};

export const ActionRemoteIpDetails: Schema_Codec<ActionRemoteIpDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ActionRemoteIpDetails> =>
      Schema_Struct({
        IpAddressV4: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Organization: Schema_optionalKey(
          optionalRestJsonMember(IpOrganizationDetails),
        ),
        Country: Schema_optionalKey(optionalRestJsonMember(Country)),
        City: Schema_optionalKey(optionalRestJsonMember(City)),
        GeoLocation: Schema_optionalKey(optionalRestJsonMember(GeoLocation)),
      }).annotate({ identifier: "ActionRemoteIpDetails" }),
  );

export type ActionRemoteIpDetails = {
  readonly IpAddressV4?: typeof Schema_String.Type;
  readonly Organization?: IpOrganizationDetails;
  readonly Country?: Country;
  readonly City?: City;
  readonly GeoLocation?: GeoLocation;
};

export const ConfigurationOptions: Schema_Codec<ConfigurationOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConfigurationOptions> =>
      Schema_Union(
        [
          Schema_Struct({
            Integer: IntegerConfigurationOptions,
          }).annotate({ title: "Integer" }),
          Schema_Struct({
            IntegerList: IntegerListConfigurationOptions,
          }).annotate({ title: "IntegerList" }),
          Schema_Struct({
            Double: DoubleConfigurationOptions,
          }).annotate({ title: "Double" }),
          Schema_Struct({
            String: StringConfigurationOptions,
          }).annotate({ title: "String" }),
          Schema_Struct({
            StringList: StringListConfigurationOptions,
          }).annotate({ title: "StringList" }),
          Schema_Struct({
            Boolean: BooleanConfigurationOptions,
          }).annotate({ title: "Boolean" }),
          Schema_Struct({
            Enum: EnumConfigurationOptions,
          }).annotate({ title: "Enum" }),
          Schema_Struct({
            EnumList: EnumListConfigurationOptions,
          }).annotate({ title: "EnumList" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ConfigurationOptions" }),
  );

export type ConfigurationOptions =
  | {
      readonly Integer: IntegerConfigurationOptions;
    }
  | {
      readonly IntegerList: IntegerListConfigurationOptions;
    }
  | {
      readonly Double: DoubleConfigurationOptions;
    }
  | {
      readonly String: StringConfigurationOptions;
    }
  | {
      readonly StringList: StringListConfigurationOptions;
    }
  | {
      readonly Boolean: BooleanConfigurationOptions;
    }
  | {
      readonly Enum: EnumConfigurationOptions;
    }
  | {
      readonly EnumList: EnumListConfigurationOptions;
    };

export const AwsCodeBuildProjectEnvironment: Schema_Codec<AwsCodeBuildProjectEnvironment> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCodeBuildProjectEnvironment> =>
      Schema_Struct({
        Certificate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnvironmentVariables: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetails,
            ),
          ),
        ),
        PrivilegedMode: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ImagePullCredentialsType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RegistryCredential: Schema_optionalKey(
          optionalRestJsonMember(
            AwsCodeBuildProjectEnvironmentRegistryCredential,
          ),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsCodeBuildProjectEnvironment" }),
  );

export type AwsCodeBuildProjectEnvironment = {
  readonly Certificate?: typeof Schema_String.Type;
  readonly EnvironmentVariables?: ReadonlyArray<AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetails>;
  readonly PrivilegedMode?: typeof Schema_Boolean.Type;
  readonly ImagePullCredentialsType?: typeof Schema_String.Type;
  readonly RegistryCredential?: AwsCodeBuildProjectEnvironmentRegistryCredential;
  readonly Type?: typeof Schema_String.Type;
};

export const AwsCodeBuildProjectLogsConfigDetails: Schema_Codec<AwsCodeBuildProjectLogsConfigDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCodeBuildProjectLogsConfigDetails> =>
      Schema_Struct({
        CloudWatchLogs: Schema_optionalKey(
          optionalRestJsonMember(
            AwsCodeBuildProjectLogsConfigCloudWatchLogsDetails,
          ),
        ),
        S3Logs: Schema_optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectLogsConfigS3LogsDetails),
        ),
      }).annotate({ identifier: "AwsCodeBuildProjectLogsConfigDetails" }),
  );

export type AwsCodeBuildProjectLogsConfigDetails = {
  readonly CloudWatchLogs?: AwsCodeBuildProjectLogsConfigCloudWatchLogsDetails;
  readonly S3Logs?: AwsCodeBuildProjectLogsConfigS3LogsDetails;
};

export const AwsCloudFrontDistributionCacheBehaviors: Schema_Codec<AwsCloudFrontDistributionCacheBehaviors> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudFrontDistributionCacheBehaviors> =>
      Schema_Struct({
        Items: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudFrontDistributionCacheBehavior),
          ),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionCacheBehaviors" }),
  );

export type AwsCloudFrontDistributionCacheBehaviors = {
  readonly Items?: ReadonlyArray<AwsCloudFrontDistributionCacheBehavior>;
};

export const AwsEc2SecurityGroupIpPermission: Schema_Codec<AwsEc2SecurityGroupIpPermission> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2SecurityGroupIpPermission> =>
      Schema_Struct({
        IpProtocol: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FromPort: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ToPort: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        UserIdGroupPairs: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2SecurityGroupUserIdGroupPair),
          ),
        ),
        IpRanges: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2SecurityGroupIpRange)),
        ),
        Ipv6Ranges: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2SecurityGroupIpv6Range)),
        ),
        PrefixListIds: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2SecurityGroupPrefixListId)),
        ),
      }).annotate({ identifier: "AwsEc2SecurityGroupIpPermission" }),
  );

export type AwsEc2SecurityGroupIpPermission = {
  readonly IpProtocol?: typeof Schema_String.Type;
  readonly FromPort?: typeof Schema_Number.Type;
  readonly ToPort?: typeof Schema_Number.Type;
  readonly UserIdGroupPairs?: ReadonlyArray<AwsEc2SecurityGroupUserIdGroupPair>;
  readonly IpRanges?: ReadonlyArray<AwsEc2SecurityGroupIpRange>;
  readonly Ipv6Ranges?: ReadonlyArray<AwsEc2SecurityGroupIpv6Range>;
  readonly PrefixListIds?: ReadonlyArray<AwsEc2SecurityGroupPrefixListId>;
};

export const AwsEc2NetworkAclEntry: Schema_Codec<AwsEc2NetworkAclEntry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2NetworkAclEntry> =>
      Schema_Struct({
        CidrBlock: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Egress: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        IcmpTypeCode: Schema_optionalKey(optionalRestJsonMember(IcmpTypeCode)),
        Ipv6CidrBlock: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PortRange: Schema_optionalKey(optionalRestJsonMember(PortRangeFromTo)),
        Protocol: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleAction: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleNumber: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "AwsEc2NetworkAclEntry" }),
  );

export type AwsEc2NetworkAclEntry = {
  readonly CidrBlock?: typeof Schema_String.Type;
  readonly Egress?: typeof Schema_Boolean.Type;
  readonly IcmpTypeCode?: IcmpTypeCode;
  readonly Ipv6CidrBlock?: typeof Schema_String.Type;
  readonly PortRange?: PortRangeFromTo;
  readonly Protocol?: typeof Schema_String.Type;
  readonly RuleAction?: typeof Schema_String.Type;
  readonly RuleNumber?: typeof Schema_Number.Type;
};

export const AwsElasticsearchDomainElasticsearchClusterConfigDetails: Schema_Codec<AwsElasticsearchDomainElasticsearchClusterConfigDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsElasticsearchDomainElasticsearchClusterConfigDetails> =>
      Schema_Struct({
        DedicatedMasterCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DedicatedMasterEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DedicatedMasterType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        InstanceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ZoneAwarenessConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetails,
          ),
        ),
        ZoneAwarenessEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({
        identifier: "AwsElasticsearchDomainElasticsearchClusterConfigDetails",
      }),
  );

export type AwsElasticsearchDomainElasticsearchClusterConfigDetails = {
  readonly DedicatedMasterCount?: typeof Schema_Number.Type;
  readonly DedicatedMasterEnabled?: typeof Schema_Boolean.Type;
  readonly DedicatedMasterType?: typeof Schema_String.Type;
  readonly InstanceCount?: typeof Schema_Number.Type;
  readonly InstanceType?: typeof Schema_String.Type;
  readonly ZoneAwarenessConfig?: AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetails;
  readonly ZoneAwarenessEnabled?: typeof Schema_Boolean.Type;
};

export const AwsElasticsearchDomainLogPublishingOptions: Schema_Codec<AwsElasticsearchDomainLogPublishingOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsElasticsearchDomainLogPublishingOptions> =>
      Schema_Struct({
        IndexSlowLogs: Schema_optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainLogPublishingOptionsLogConfig,
          ),
        ),
        SearchSlowLogs: Schema_optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainLogPublishingOptionsLogConfig,
          ),
        ),
        AuditLogs: Schema_optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainLogPublishingOptionsLogConfig,
          ),
        ),
      }).annotate({ identifier: "AwsElasticsearchDomainLogPublishingOptions" }),
  );

export type AwsElasticsearchDomainLogPublishingOptions = {
  readonly IndexSlowLogs?: AwsElasticsearchDomainLogPublishingOptionsLogConfig;
  readonly SearchSlowLogs?: AwsElasticsearchDomainLogPublishingOptionsLogConfig;
  readonly AuditLogs?: AwsElasticsearchDomainLogPublishingOptionsLogConfig;
};

export const AwsIamAccessKeySessionContext: Schema_Codec<AwsIamAccessKeySessionContext> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsIamAccessKeySessionContext> =>
      Schema_Struct({
        Attributes: Schema_optionalKey(
          optionalRestJsonMember(AwsIamAccessKeySessionContextAttributes),
        ),
        SessionIssuer: Schema_optionalKey(
          optionalRestJsonMember(AwsIamAccessKeySessionContextSessionIssuer),
        ),
      }).annotate({ identifier: "AwsIamAccessKeySessionContext" }),
  );

export type AwsIamAccessKeySessionContext = {
  readonly Attributes?: AwsIamAccessKeySessionContextAttributes;
  readonly SessionIssuer?: AwsIamAccessKeySessionContextSessionIssuer;
};

export const AwsDynamoDbTableGlobalSecondaryIndex: Schema_Codec<AwsDynamoDbTableGlobalSecondaryIndex> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsDynamoDbTableGlobalSecondaryIndex> =>
      Schema_Struct({
        Backfilling: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        IndexArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IndexName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IndexSizeBytes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        IndexStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ItemCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        KeySchema: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsDynamoDbTableKeySchema)),
        ),
        Projection: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableProjection),
        ),
        ProvisionedThroughput: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableProvisionedThroughput),
        ),
      }).annotate({ identifier: "AwsDynamoDbTableGlobalSecondaryIndex" }),
  );

export type AwsDynamoDbTableGlobalSecondaryIndex = {
  readonly Backfilling?: typeof Schema_Boolean.Type;
  readonly IndexArn?: typeof Schema_String.Type;
  readonly IndexName?: typeof Schema_String.Type;
  readonly IndexSizeBytes?: typeof Schema_Number.Type;
  readonly IndexStatus?: typeof Schema_String.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly KeySchema?: ReadonlyArray<AwsDynamoDbTableKeySchema>;
  readonly Projection?: AwsDynamoDbTableProjection;
  readonly ProvisionedThroughput?: AwsDynamoDbTableProvisionedThroughput;
};

export const AwsDynamoDbTableLocalSecondaryIndex: Schema_Codec<AwsDynamoDbTableLocalSecondaryIndex> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsDynamoDbTableLocalSecondaryIndex> =>
      Schema_Struct({
        IndexArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IndexName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeySchema: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsDynamoDbTableKeySchema)),
        ),
        Projection: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableProjection),
        ),
      }).annotate({ identifier: "AwsDynamoDbTableLocalSecondaryIndex" }),
  );

export type AwsDynamoDbTableLocalSecondaryIndex = {
  readonly IndexArn?: typeof Schema_String.Type;
  readonly IndexName?: typeof Schema_String.Type;
  readonly KeySchema?: ReadonlyArray<AwsDynamoDbTableKeySchema>;
  readonly Projection?: AwsDynamoDbTableProjection;
};

export const AwsDynamoDbTableReplicaGlobalSecondaryIndex: Schema_Codec<AwsDynamoDbTableReplicaGlobalSecondaryIndex> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsDynamoDbTableReplicaGlobalSecondaryIndex> =>
      Schema_Struct({
        IndexName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProvisionedThroughputOverride: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableProvisionedThroughputOverride),
        ),
      }).annotate({
        identifier: "AwsDynamoDbTableReplicaGlobalSecondaryIndex",
      }),
  );

export type AwsDynamoDbTableReplicaGlobalSecondaryIndex = {
  readonly IndexName?: typeof Schema_String.Type;
  readonly ProvisionedThroughputOverride?: AwsDynamoDbTableProvisionedThroughputOverride;
};

export const AwsSsmPatch: Schema_Codec<AwsSsmPatch> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsSsmPatch> =>
      Schema_Struct({
        ComplianceSummary: Schema_optionalKey(
          optionalRestJsonMember(AwsSsmComplianceSummary),
        ),
      }).annotate({ identifier: "AwsSsmPatch" }),
  );

export type AwsSsmPatch = {
  readonly ComplianceSummary?: AwsSsmComplianceSummary;
};

export const AwsCertificateManagerCertificateDomainValidationOption: Schema_Codec<AwsCertificateManagerCertificateDomainValidationOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCertificateManagerCertificateDomainValidationOption> =>
      Schema_Struct({
        DomainName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceRecord: Schema_optionalKey(
          optionalRestJsonMember(
            AwsCertificateManagerCertificateResourceRecord,
          ),
        ),
        ValidationDomain: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ValidationEmails: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ValidationMethod: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ValidationStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsCertificateManagerCertificateDomainValidationOption",
      }),
  );

export type AwsCertificateManagerCertificateDomainValidationOption = {
  readonly DomainName?: typeof Schema_String.Type;
  readonly ResourceRecord?: AwsCertificateManagerCertificateResourceRecord;
  readonly ValidationDomain?: typeof Schema_String.Type;
  readonly ValidationEmails?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ValidationMethod?: typeof Schema_String.Type;
  readonly ValidationStatus?: typeof Schema_String.Type;
};

export const AwsRedshiftClusterClusterParameterGroup: Schema_Codec<AwsRedshiftClusterClusterParameterGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRedshiftClusterClusterParameterGroup> =>
      Schema_Struct({
        ClusterParameterStatusList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterClusterParameterStatus),
          ),
        ),
        ParameterApplyStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ParameterGroupName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsRedshiftClusterClusterParameterGroup" }),
  );

export type AwsRedshiftClusterClusterParameterGroup = {
  readonly ClusterParameterStatusList?: ReadonlyArray<AwsRedshiftClusterClusterParameterStatus>;
  readonly ParameterApplyStatus?: typeof Schema_String.Type;
  readonly ParameterGroupName?: typeof Schema_String.Type;
};

export const AwsElbLoadBalancerListenerDescription: Schema_Codec<AwsElbLoadBalancerListenerDescription> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsElbLoadBalancerListenerDescription> =>
      Schema_Struct({
        Listener: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerListener),
        ),
        PolicyNames: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
      }).annotate({ identifier: "AwsElbLoadBalancerListenerDescription" }),
  );

export type AwsElbLoadBalancerListenerDescription = {
  readonly Listener?: AwsElbLoadBalancerListener;
  readonly PolicyNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AwsElbLoadBalancerAttributes: Schema_Codec<AwsElbLoadBalancerAttributes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsElbLoadBalancerAttributes> =>
      Schema_Struct({
        AccessLog: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerAccessLog),
        ),
        ConnectionDraining: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerConnectionDraining),
        ),
        ConnectionSettings: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerConnectionSettings),
        ),
        CrossZoneLoadBalancing: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerCrossZoneLoadBalancing),
        ),
        AdditionalAttributes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsElbLoadBalancerAdditionalAttribute),
          ),
        ),
      }).annotate({ identifier: "AwsElbLoadBalancerAttributes" }),
  );

export type AwsElbLoadBalancerAttributes = {
  readonly AccessLog?: AwsElbLoadBalancerAccessLog;
  readonly ConnectionDraining?: AwsElbLoadBalancerConnectionDraining;
  readonly ConnectionSettings?: AwsElbLoadBalancerConnectionSettings;
  readonly CrossZoneLoadBalancing?: AwsElbLoadBalancerCrossZoneLoadBalancing;
  readonly AdditionalAttributes?: ReadonlyArray<AwsElbLoadBalancerAdditionalAttribute>;
};

export const AwsElbLoadBalancerPolicies: Schema_Codec<AwsElbLoadBalancerPolicies> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsElbLoadBalancerPolicies> =>
      Schema_Struct({
        AppCookieStickinessPolicies: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsElbAppCookieStickinessPolicy)),
        ),
        LbCookieStickinessPolicies: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsElbLbCookieStickinessPolicy)),
        ),
        OtherPolicies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
      }).annotate({ identifier: "AwsElbLoadBalancerPolicies" }),
  );

export type AwsElbLoadBalancerPolicies = {
  readonly AppCookieStickinessPolicies?: ReadonlyArray<AwsElbAppCookieStickinessPolicy>;
  readonly LbCookieStickinessPolicies?: ReadonlyArray<AwsElbLbCookieStickinessPolicy>;
  readonly OtherPolicies?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AwsIamInstanceProfile: Schema_Codec<AwsIamInstanceProfile> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsIamInstanceProfile> =>
      Schema_Struct({
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreateDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceProfileId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceProfileName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Path: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Roles: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamInstanceProfileRole)),
        ),
      }).annotate({ identifier: "AwsIamInstanceProfile" }),
  );

export type AwsIamInstanceProfile = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CreateDate?: typeof Schema_String.Type;
  readonly InstanceProfileId?: typeof Schema_String.Type;
  readonly InstanceProfileName?: typeof Schema_String.Type;
  readonly Path?: typeof Schema_String.Type;
  readonly Roles?: ReadonlyArray<AwsIamInstanceProfileRole>;
};

export const AwsLambdaFunctionEnvironment: Schema_Codec<AwsLambdaFunctionEnvironment> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsLambdaFunctionEnvironment> =>
      Schema_Struct({
        Variables: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        Error: Schema_optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionEnvironmentError),
        ),
      }).annotate({ identifier: "AwsLambdaFunctionEnvironment" }),
  );

export type AwsLambdaFunctionEnvironment = {
  readonly Variables?: FieldMap;
  readonly Error?: AwsLambdaFunctionEnvironmentError;
};

export const AwsRdsDbPendingModifiedValues: Schema_Codec<AwsRdsDbPendingModifiedValues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRdsDbPendingModifiedValues> =>
      Schema_Struct({
        DbInstanceClass: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AllocatedStorage: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MasterUserPassword: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Port: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        BackupRetentionPeriod: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MultiAZ: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        EngineVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LicenseModel: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Iops: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DbInstanceIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StorageType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CaCertificateIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSubnetGroupName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PendingCloudWatchLogsExports: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsPendingCloudWatchLogsExports),
        ),
        ProcessorFeatures: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbProcessorFeature)),
        ),
      }).annotate({ identifier: "AwsRdsDbPendingModifiedValues" }),
  );

export type AwsRdsDbPendingModifiedValues = {
  readonly DbInstanceClass?: typeof Schema_String.Type;
  readonly AllocatedStorage?: typeof Schema_Number.Type;
  readonly MasterUserPassword?: typeof Schema_String.Type;
  readonly Port?: typeof Schema_Number.Type;
  readonly BackupRetentionPeriod?: typeof Schema_Number.Type;
  readonly MultiAZ?: typeof Schema_Boolean.Type;
  readonly EngineVersion?: typeof Schema_String.Type;
  readonly LicenseModel?: typeof Schema_String.Type;
  readonly Iops?: typeof Schema_Number.Type;
  readonly DbInstanceIdentifier?: typeof Schema_String.Type;
  readonly StorageType?: typeof Schema_String.Type;
  readonly CaCertificateIdentifier?: typeof Schema_String.Type;
  readonly DbSubnetGroupName?: typeof Schema_String.Type;
  readonly PendingCloudWatchLogsExports?: AwsRdsPendingCloudWatchLogsExports;
  readonly ProcessorFeatures?: ReadonlyArray<AwsRdsDbProcessorFeature>;
};

export const AwsWafWebAclRule: Schema_Codec<AwsWafWebAclRule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafWebAclRule> =>
      Schema_Struct({
        Action: Schema_optionalKey(optionalRestJsonMember(WafAction)),
        ExcludedRules: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(WafExcludedRule)),
        ),
        OverrideAction: Schema_optionalKey(
          optionalRestJsonMember(WafOverrideAction),
        ),
        Priority: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsWafWebAclRule" }),
  );

export type AwsWafWebAclRule = {
  readonly Action?: WafAction;
  readonly ExcludedRules?: ReadonlyArray<WafExcludedRule>;
  readonly OverrideAction?: WafOverrideAction;
  readonly Priority?: typeof Schema_Number.Type;
  readonly RuleId?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const AwsEcsTaskDefinitionProxyConfigurationDetails: Schema_Codec<AwsEcsTaskDefinitionProxyConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDefinitionProxyConfigurationDetails> =>
      Schema_Struct({
        ContainerName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProxyConfigurationProperties: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetails,
            ),
          ),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsEcsTaskDefinitionProxyConfigurationDetails",
      }),
  );

export type AwsEcsTaskDefinitionProxyConfigurationDetails = {
  readonly ContainerName?: typeof Schema_String.Type;
  readonly ProxyConfigurationProperties?: ReadonlyArray<AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetails>;
  readonly Type?: typeof Schema_String.Type;
};

export const AwsEcsServiceDeploymentConfigurationDetails: Schema_Codec<AwsEcsServiceDeploymentConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsServiceDeploymentConfigurationDetails> =>
      Schema_Struct({
        DeploymentCircuitBreaker: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails,
          ),
        ),
        MaximumPercent: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MinimumHealthyPercent: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({
        identifier: "AwsEcsServiceDeploymentConfigurationDetails",
      }),
  );

export type AwsEcsServiceDeploymentConfigurationDetails = {
  readonly DeploymentCircuitBreaker?: AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails;
  readonly MaximumPercent?: typeof Schema_Number.Type;
  readonly MinimumHealthyPercent?: typeof Schema_Number.Type;
};

export const AwsEcsServiceNetworkConfigurationDetails: Schema_Codec<AwsEcsServiceNetworkConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsServiceNetworkConfigurationDetails> =>
      Schema_Struct({
        AwsVpcConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails,
          ),
        ),
      }).annotate({ identifier: "AwsEcsServiceNetworkConfigurationDetails" }),
  );

export type AwsEcsServiceNetworkConfigurationDetails = {
  readonly AwsVpcConfiguration?: AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails;
};

export const AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails: Schema_Codec<AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails> =>
      Schema_Struct({
        DeviceName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ebs: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetails,
          ),
        ),
        NoDevice: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        VirtualName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier:
          "AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails",
      }),
  );

export type AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails = {
  readonly DeviceName?: typeof Schema_String.Type;
  readonly Ebs?: AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetails;
  readonly NoDevice?: typeof Schema_Boolean.Type;
  readonly VirtualName?: typeof Schema_String.Type;
};

export const AwsEc2VpnConnectionOptionsDetails: Schema_Codec<AwsEc2VpnConnectionOptionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2VpnConnectionOptionsDetails> =>
      Schema_Struct({
        StaticRoutesOnly: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        TunnelOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2VpnConnectionOptionsTunnelOptionsDetails),
          ),
        ),
      }).annotate({ identifier: "AwsEc2VpnConnectionOptionsDetails" }),
  );

export type AwsEc2VpnConnectionOptionsDetails = {
  readonly StaticRoutesOnly?: typeof Schema_Boolean.Type;
  readonly TunnelOptions?: ReadonlyArray<AwsEc2VpnConnectionOptionsTunnelOptionsDetails>;
};

export const AwsOpenSearchServiceDomainClusterConfigDetails: Schema_Codec<AwsOpenSearchServiceDomainClusterConfigDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsOpenSearchServiceDomainClusterConfigDetails> =>
      Schema_Struct({
        InstanceCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        WarmEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        WarmCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DedicatedMasterEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ZoneAwarenessConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetails,
          ),
        ),
        DedicatedMasterCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        InstanceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        WarmType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ZoneAwarenessEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DedicatedMasterType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsOpenSearchServiceDomainClusterConfigDetails",
      }),
  );

export type AwsOpenSearchServiceDomainClusterConfigDetails = {
  readonly InstanceCount?: typeof Schema_Number.Type;
  readonly WarmEnabled?: typeof Schema_Boolean.Type;
  readonly WarmCount?: typeof Schema_Number.Type;
  readonly DedicatedMasterEnabled?: typeof Schema_Boolean.Type;
  readonly ZoneAwarenessConfig?: AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetails;
  readonly DedicatedMasterCount?: typeof Schema_Number.Type;
  readonly InstanceType?: typeof Schema_String.Type;
  readonly WarmType?: typeof Schema_String.Type;
  readonly ZoneAwarenessEnabled?: typeof Schema_Boolean.Type;
  readonly DedicatedMasterType?: typeof Schema_String.Type;
};

export const AwsOpenSearchServiceDomainLogPublishingOptionsDetails: Schema_Codec<AwsOpenSearchServiceDomainLogPublishingOptionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsOpenSearchServiceDomainLogPublishingOptionsDetails> =>
      Schema_Struct({
        IndexSlowLogs: Schema_optionalKey(
          optionalRestJsonMember(AwsOpenSearchServiceDomainLogPublishingOption),
        ),
        SearchSlowLogs: Schema_optionalKey(
          optionalRestJsonMember(AwsOpenSearchServiceDomainLogPublishingOption),
        ),
        AuditLogs: Schema_optionalKey(
          optionalRestJsonMember(AwsOpenSearchServiceDomainLogPublishingOption),
        ),
      }).annotate({
        identifier: "AwsOpenSearchServiceDomainLogPublishingOptionsDetails",
      }),
  );

export type AwsOpenSearchServiceDomainLogPublishingOptionsDetails = {
  readonly IndexSlowLogs?: AwsOpenSearchServiceDomainLogPublishingOption;
  readonly SearchSlowLogs?: AwsOpenSearchServiceDomainLogPublishingOption;
  readonly AuditLogs?: AwsOpenSearchServiceDomainLogPublishingOption;
};

export const AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails: Schema_Codec<AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails> =>
      Schema_Struct({
        Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        InternalUserDatabaseEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        MasterUserOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainMasterUserOptionsDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails",
      }),
  );

export type AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly InternalUserDatabaseEnabled?: typeof Schema_Boolean.Type;
  readonly MasterUserOptions?: AwsOpenSearchServiceDomainMasterUserOptionsDetails;
};

export const AwsEksClusterLoggingDetails: Schema_Codec<AwsEksClusterLoggingDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEksClusterLoggingDetails> =>
      Schema_Struct({
        ClusterLogging: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEksClusterLoggingClusterLoggingDetails),
          ),
        ),
      }).annotate({ identifier: "AwsEksClusterLoggingDetails" }),
  );

export type AwsEksClusterLoggingDetails = {
  readonly ClusterLogging?: ReadonlyArray<AwsEksClusterLoggingClusterLoggingDetails>;
};

export const AwsEfsAccessPointRootDirectoryDetails: Schema_Codec<AwsEfsAccessPointRootDirectoryDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEfsAccessPointRootDirectoryDetails> =>
      Schema_Struct({
        CreationInfo: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEfsAccessPointRootDirectoryCreationInfoDetails,
          ),
        ),
        Path: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEfsAccessPointRootDirectoryDetails" }),
  );

export type AwsEfsAccessPointRootDirectoryDetails = {
  readonly CreationInfo?: AwsEfsAccessPointRootDirectoryCreationInfoDetails;
  readonly Path?: typeof Schema_String.Type;
};

export const AwsEc2VpcPeeringConnectionVpcInfoDetails: Schema_Codec<AwsEc2VpcPeeringConnectionVpcInfoDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2VpcPeeringConnectionVpcInfoDetails> =>
      Schema_Struct({
        CidrBlock: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CidrBlockSet: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(VpcInfoCidrBlockSetDetails)),
        ),
        Ipv6CidrBlockSet: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(VpcInfoIpv6CidrBlockSetDetails)),
        ),
        OwnerId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PeeringOptions: Schema_optionalKey(
          optionalRestJsonMember(VpcInfoPeeringOptionsDetails),
        ),
        Region: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEc2VpcPeeringConnectionVpcInfoDetails" }),
  );

export type AwsEc2VpcPeeringConnectionVpcInfoDetails = {
  readonly CidrBlock?: typeof Schema_String.Type;
  readonly CidrBlockSet?: ReadonlyArray<VpcInfoCidrBlockSetDetails>;
  readonly Ipv6CidrBlockSet?: ReadonlyArray<VpcInfoIpv6CidrBlockSetDetails>;
  readonly OwnerId?: typeof Schema_String.Type;
  readonly PeeringOptions?: VpcInfoPeeringOptionsDetails;
  readonly Region?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
};

export const AwsWafRegionalRuleGroupRulesDetails: Schema_Codec<AwsWafRegionalRuleGroupRulesDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRegionalRuleGroupRulesDetails> =>
      Schema_Struct({
        Action: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRegionalRuleGroupRulesActionDetails),
        ),
        Priority: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsWafRegionalRuleGroupRulesDetails" }),
  );

export type AwsWafRegionalRuleGroupRulesDetails = {
  readonly Action?: AwsWafRegionalRuleGroupRulesActionDetails;
  readonly Priority?: typeof Schema_Number.Type;
  readonly RuleId?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const AwsWafRegionalWebAclRulesListDetails: Schema_Codec<AwsWafRegionalWebAclRulesListDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRegionalWebAclRulesListDetails> =>
      Schema_Struct({
        Action: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRegionalWebAclRulesListActionDetails),
        ),
        OverrideAction: Schema_optionalKey(
          optionalRestJsonMember(
            AwsWafRegionalWebAclRulesListOverrideActionDetails,
          ),
        ),
        Priority: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsWafRegionalWebAclRulesListDetails" }),
  );

export type AwsWafRegionalWebAclRulesListDetails = {
  readonly Action?: AwsWafRegionalWebAclRulesListActionDetails;
  readonly OverrideAction?: AwsWafRegionalWebAclRulesListOverrideActionDetails;
  readonly Priority?: typeof Schema_Number.Type;
  readonly RuleId?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const AwsWafRuleGroupRulesDetails: Schema_Codec<AwsWafRuleGroupRulesDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRuleGroupRulesDetails> =>
      Schema_Struct({
        Action: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRuleGroupRulesActionDetails),
        ),
        Priority: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsWafRuleGroupRulesDetails" }),
  );

export type AwsWafRuleGroupRulesDetails = {
  readonly Action?: AwsWafRuleGroupRulesActionDetails;
  readonly Priority?: typeof Schema_Number.Type;
  readonly RuleId?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const AwsEcsTaskVolumeDetails: Schema_Codec<AwsEcsTaskVolumeDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskVolumeDetails> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Host: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsTaskVolumeHostDetails),
        ),
      }).annotate({ identifier: "AwsEcsTaskVolumeDetails" }),
  );

export type AwsEcsTaskVolumeDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly Host?: AwsEcsTaskVolumeHostDetails;
};

export const AwsWafv2WebAclCaptchaConfigDetails: Schema_Codec<AwsWafv2WebAclCaptchaConfigDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2WebAclCaptchaConfigDetails> =>
      Schema_Struct({
        ImmunityTimeProperty: Schema_optionalKey(
          optionalRestJsonMember(
            AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails,
          ),
        ),
      }).annotate({ identifier: "AwsWafv2WebAclCaptchaConfigDetails" }),
  );

export type AwsWafv2WebAclCaptchaConfigDetails = {
  readonly ImmunityTimeProperty?: AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails;
};

export const AssociationSetDetails: Schema_Codec<AssociationSetDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssociationSetDetails> =>
      Schema_Struct({
        AssociationState: Schema_optionalKey(
          optionalRestJsonMember(AssociationStateDetails),
        ),
        GatewayId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Main: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        RouteTableAssociationId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RouteTableId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AssociationSetDetails" }),
  );

export type AssociationSetDetails = {
  readonly AssociationState?: AssociationStateDetails;
  readonly GatewayId?: typeof Schema_String.Type;
  readonly Main?: typeof Schema_Boolean.Type;
  readonly RouteTableAssociationId?: typeof Schema_String.Type;
  readonly RouteTableId?: typeof Schema_String.Type;
  readonly SubnetId?: typeof Schema_String.Type;
};

export const AwsAmazonMqBrokerLogsDetails: Schema_Codec<AwsAmazonMqBrokerLogsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAmazonMqBrokerLogsDetails> =>
      Schema_Struct({
        Audit: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        General: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        AuditLogGroup: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GeneralLogGroup: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Pending: Schema_optionalKey(
          optionalRestJsonMember(AwsAmazonMqBrokerLogsPendingDetails),
        ),
      }).annotate({ identifier: "AwsAmazonMqBrokerLogsDetails" }),
  );

export type AwsAmazonMqBrokerLogsDetails = {
  readonly Audit?: typeof Schema_Boolean.Type;
  readonly General?: typeof Schema_Boolean.Type;
  readonly AuditLogGroup?: typeof Schema_String.Type;
  readonly GeneralLogGroup?: typeof Schema_String.Type;
  readonly Pending?: AwsAmazonMqBrokerLogsPendingDetails;
};

export const AwsRoute53HostedZoneObjectDetails: Schema_Codec<AwsRoute53HostedZoneObjectDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRoute53HostedZoneObjectDetails> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Config: Schema_optionalKey(
          optionalRestJsonMember(AwsRoute53HostedZoneConfigDetails),
        ),
      }).annotate({ identifier: "AwsRoute53HostedZoneObjectDetails" }),
  );

export type AwsRoute53HostedZoneObjectDetails = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Config?: AwsRoute53HostedZoneConfigDetails;
};

export const AwsRoute53QueryLoggingConfigDetails: Schema_Codec<AwsRoute53QueryLoggingConfigDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRoute53QueryLoggingConfigDetails> =>
      Schema_Struct({
        CloudWatchLogsLogGroupArn: Schema_optionalKey(
          optionalRestJsonMember(CloudWatchLogsLogGroupArnConfigDetails),
        ),
      }).annotate({ identifier: "AwsRoute53QueryLoggingConfigDetails" }),
  );

export type AwsRoute53QueryLoggingConfigDetails = {
  readonly CloudWatchLogsLogGroupArn?: CloudWatchLogsLogGroupArnConfigDetails;
};

export const AwsEc2ClientVpnEndpointAuthenticationOptionsDetails: Schema_Codec<AwsEc2ClientVpnEndpointAuthenticationOptionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2ClientVpnEndpointAuthenticationOptionsDetails> =>
      Schema_Struct({
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ActiveDirectory: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointAuthenticationOptionsActiveDirectoryDetails,
          ),
        ),
        MutualAuthentication: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointAuthenticationOptionsMutualAuthenticationDetails,
          ),
        ),
        FederatedAuthentication: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointAuthenticationOptionsFederatedAuthenticationDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsEc2ClientVpnEndpointAuthenticationOptionsDetails",
      }),
  );

export type AwsEc2ClientVpnEndpointAuthenticationOptionsDetails = {
  readonly Type?: typeof Schema_String.Type;
  readonly ActiveDirectory?: AwsEc2ClientVpnEndpointAuthenticationOptionsActiveDirectoryDetails;
  readonly MutualAuthentication?: AwsEc2ClientVpnEndpointAuthenticationOptionsMutualAuthenticationDetails;
  readonly FederatedAuthentication?: AwsEc2ClientVpnEndpointAuthenticationOptionsFederatedAuthenticationDetails;
};

export const AwsEc2ClientVpnEndpointClientConnectOptionsDetails: Schema_Codec<AwsEc2ClientVpnEndpointClientConnectOptionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2ClientVpnEndpointClientConnectOptionsDetails> =>
      Schema_Struct({
        Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        LambdaFunctionArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointClientConnectOptionsStatusDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsEc2ClientVpnEndpointClientConnectOptionsDetails",
      }),
  );

export type AwsEc2ClientVpnEndpointClientConnectOptionsDetails = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly LambdaFunctionArn?: typeof Schema_String.Type;
  readonly Status?: AwsEc2ClientVpnEndpointClientConnectOptionsStatusDetails;
};

export const ActorUser: Schema_Codec<ActorUser> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ActorUser> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Uid: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CredentialUid: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Account: Schema_optionalKey(optionalRestJsonMember(UserAccount)),
      }).annotate({ identifier: "ActorUser" }),
  );

export type ActorUser = {
  readonly Name?: typeof Schema_String.Type;
  readonly Uid?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly CredentialUid?: typeof Schema_String.Type;
  readonly Account?: UserAccount;
};

export const ActorSession: Schema_Codec<ActorSession> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ActorSession> =>
      Schema_Struct({
        Uid: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MfaStatus: Schema_optionalKey(
          optionalRestJsonMember(ActorSessionMfaStatus),
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Issuer: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "ActorSession" }),
  );

export type ActorSession = {
  readonly Uid?: typeof Schema_String.Type;
  readonly MfaStatus?: ActorSessionMfaStatus;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly Issuer?: typeof Schema_String.Type;
};

export const NetworkConnection: Schema_Codec<NetworkConnection> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NetworkConnection> =>
      Schema_Struct({
        Direction: Schema_optionalKey(
          optionalRestJsonMember(ConnectionDirection),
        ),
      }).annotate({ identifier: "NetworkConnection" }),
  );

export type NetworkConnection = {
  readonly Direction?: ConnectionDirection;
};

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails: Schema_Codec<AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails> =>
      Schema_Struct({
        LaunchTemplateSpecification: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecification,
          ),
        ),
        Overrides: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetails,
            ),
          ),
        ),
      }).annotate({
        identifier:
          "AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails",
      }),
  );

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails =
  {
    readonly LaunchTemplateSpecification?: AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecification;
    readonly Overrides?: ReadonlyArray<AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetails>;
  };

export const AwsS3BucketServerSideEncryptionRule: Schema_Codec<AwsS3BucketServerSideEncryptionRule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketServerSideEncryptionRule> =>
      Schema_Struct({
        ApplyServerSideEncryptionByDefault: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketServerSideEncryptionByDefault),
        ),
      }).annotate({ identifier: "AwsS3BucketServerSideEncryptionRule" }),
  );

export type AwsS3BucketServerSideEncryptionRule = {
  readonly ApplyServerSideEncryptionByDefault?: AwsS3BucketServerSideEncryptionByDefault;
};

export const AwsS3BucketWebsiteConfigurationRoutingRule: Schema_Codec<AwsS3BucketWebsiteConfigurationRoutingRule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketWebsiteConfigurationRoutingRule> =>
      Schema_Struct({
        Condition: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketWebsiteConfigurationRoutingRuleCondition,
          ),
        ),
        Redirect: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketWebsiteConfigurationRoutingRuleRedirect,
          ),
        ),
      }).annotate({ identifier: "AwsS3BucketWebsiteConfigurationRoutingRule" }),
  );

export type AwsS3BucketWebsiteConfigurationRoutingRule = {
  readonly Condition?: AwsS3BucketWebsiteConfigurationRoutingRuleCondition;
  readonly Redirect?: AwsS3BucketWebsiteConfigurationRoutingRuleRedirect;
};

export const AwsS3BucketObjectLockConfigurationRuleDetails: Schema_Codec<AwsS3BucketObjectLockConfigurationRuleDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketObjectLockConfigurationRuleDetails> =>
      Schema_Struct({
        DefaultRetention: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsS3BucketObjectLockConfigurationRuleDetails",
      }),
  );

export type AwsS3BucketObjectLockConfigurationRuleDetails = {
  readonly DefaultRetention?: AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetails;
};

export const AwsRdsDbSubnetGroupSubnet: Schema_Codec<AwsRdsDbSubnetGroupSubnet> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRdsDbSubnetGroupSubnet> =>
      Schema_Struct({
        SubnetIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetAvailabilityZone: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbSubnetGroupSubnetAvailabilityZone),
        ),
        SubnetStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsRdsDbSubnetGroupSubnet" }),
  );

export type AwsRdsDbSubnetGroupSubnet = {
  readonly SubnetIdentifier?: typeof Schema_String.Type;
  readonly SubnetAvailabilityZone?: AwsRdsDbSubnetGroupSubnetAvailabilityZone;
  readonly SubnetStatus?: typeof Schema_String.Type;
};

export const AwsEcsClusterConfigurationExecuteCommandConfigurationDetails: Schema_Codec<AwsEcsClusterConfigurationExecuteCommandConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsClusterConfigurationExecuteCommandConfigurationDetails> =>
      Schema_Struct({
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LogConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetails,
          ),
        ),
        Logging: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier:
          "AwsEcsClusterConfigurationExecuteCommandConfigurationDetails",
      }),
  );

export type AwsEcsClusterConfigurationExecuteCommandConfigurationDetails = {
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly LogConfiguration?: AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetails;
  readonly Logging?: typeof Schema_String.Type;
};

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails: Schema_Codec<AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails> =>
      Schema_Struct({
        Capabilities: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetails,
          ),
        ),
        Devices: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetails,
            ),
          ),
        ),
        InitProcessEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        MaxSwap: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SharedMemorySize: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Swappiness: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Tmpfs: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetails,
            ),
          ),
        ),
      }).annotate({
        identifier:
          "AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails",
      }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails = {
  readonly Capabilities?: AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetails;
  readonly Devices?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetails>;
  readonly InitProcessEnabled?: typeof Schema_Boolean.Type;
  readonly MaxSwap?: typeof Schema_Number.Type;
  readonly SharedMemorySize?: typeof Schema_Number.Type;
  readonly Swappiness?: typeof Schema_Number.Type;
  readonly Tmpfs?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetails>;
};

export const AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails: Schema_Codec<AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails> =>
      Schema_Struct({
        LogDriver: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Options: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        SecretOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetails,
            ),
          ),
        ),
      }).annotate({
        identifier:
          "AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails",
      }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails = {
  readonly LogDriver?: typeof Schema_String.Type;
  readonly Options?: FieldMap;
  readonly SecretOptions?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetails>;
};

export const AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails: Schema_Codec<AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails> =>
      Schema_Struct({
        AuthorizationConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetails,
          ),
        ),
        FilesystemId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RootDirectory: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TransitEncryption: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TransitEncryptionPort: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({
        identifier: "AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails",
      }),
  );

export type AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails = {
  readonly AuthorizationConfig?: AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetails;
  readonly FilesystemId?: typeof Schema_String.Type;
  readonly RootDirectory?: typeof Schema_String.Type;
  readonly TransitEncryption?: typeof Schema_String.Type;
  readonly TransitEncryptionPort?: typeof Schema_Number.Type;
};

export const RuleGroupVariables: Schema_Codec<RuleGroupVariables> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleGroupVariables> =>
      Schema_Struct({
        IpSets: Schema_optionalKey(
          optionalRestJsonMember(RuleGroupVariablesIpSetsDetails),
        ),
        PortSets: Schema_optionalKey(
          optionalRestJsonMember(RuleGroupVariablesPortSetsDetails),
        ),
      }).annotate({ identifier: "RuleGroupVariables" }),
  );

export type RuleGroupVariables = {
  readonly IpSets?: RuleGroupVariablesIpSetsDetails;
  readonly PortSets?: RuleGroupVariablesPortSetsDetails;
};

export const AwsBackupBackupPlanRuleCopyActionsDetails: Schema_Codec<AwsBackupBackupPlanRuleCopyActionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsBackupBackupPlanRuleCopyActionsDetails> =>
      Schema_Struct({
        DestinationBackupVaultArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Lifecycle: Schema_optionalKey(
          optionalRestJsonMember(AwsBackupBackupPlanLifecycleDetails),
        ),
      }).annotate({ identifier: "AwsBackupBackupPlanRuleCopyActionsDetails" }),
  );

export type AwsBackupBackupPlanRuleCopyActionsDetails = {
  readonly DestinationBackupVaultArn?: typeof Schema_String.Type;
  readonly Lifecycle?: AwsBackupBackupPlanLifecycleDetails;
};

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails: Schema_Codec<AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails> =>
      Schema_Struct({
        DeviceName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ebs: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetails,
          ),
        ),
        NoDevice: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VirtualName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails",
      }),
  );

export type AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails = {
  readonly DeviceName?: typeof Schema_String.Type;
  readonly Ebs?: AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetails;
  readonly NoDevice?: typeof Schema_String.Type;
  readonly VirtualName?: typeof Schema_String.Type;
};

export const AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails: Schema_Codec<AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails> =>
      Schema_Struct({
        CapacityReservationPreference: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CapacityReservationTarget: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetails,
          ),
        ),
      }).annotate({
        identifier:
          "AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails",
      }),
  );

export type AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails = {
  readonly CapacityReservationPreference?: typeof Schema_String.Type;
  readonly CapacityReservationTarget?: AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetails;
};

export const AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails: Schema_Codec<AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails> =>
      Schema_Struct({
        MarketType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SpotOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails",
      }),
  );

export type AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails = {
  readonly MarketType?: typeof Schema_String.Type;
  readonly SpotOptions?: AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetails;
};

export const AwsEc2LaunchTemplateDataInstanceRequirementsDetails: Schema_Codec<AwsEc2LaunchTemplateDataInstanceRequirementsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2LaunchTemplateDataInstanceRequirementsDetails> =>
      Schema_Struct({
        AcceleratorCount: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetails,
          ),
        ),
        AcceleratorManufacturers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        AcceleratorNames: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        AcceleratorTotalMemoryMiB: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetails,
          ),
        ),
        AcceleratorTypes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        BareMetal: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BaselineEbsBandwidthMbps: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetails,
          ),
        ),
        BurstablePerformance: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CpuManufacturers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ExcludedInstanceTypes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        InstanceGenerations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        LocalStorage: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LocalStorageTypes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MemoryGiBPerVCpu: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetails,
          ),
        ),
        MemoryMiB: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetails,
          ),
        ),
        NetworkInterfaceCount: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetails,
          ),
        ),
        OnDemandMaxPricePercentageOverLowestPrice: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RequireHibernateSupport: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        SpotMaxPricePercentageOverLowestPrice: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        TotalLocalStorageGB: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetails,
          ),
        ),
        VCpuCount: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsEc2LaunchTemplateDataInstanceRequirementsDetails",
      }),
  );

export type AwsEc2LaunchTemplateDataInstanceRequirementsDetails = {
  readonly AcceleratorCount?: AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetails;
  readonly AcceleratorManufacturers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AcceleratorNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AcceleratorTotalMemoryMiB?: AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetails;
  readonly AcceleratorTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly BareMetal?: typeof Schema_String.Type;
  readonly BaselineEbsBandwidthMbps?: AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetails;
  readonly BurstablePerformance?: typeof Schema_String.Type;
  readonly CpuManufacturers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ExcludedInstanceTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly InstanceGenerations?: ReadonlyArray<typeof Schema_String.Type>;
  readonly LocalStorage?: typeof Schema_String.Type;
  readonly LocalStorageTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MemoryGiBPerVCpu?: AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetails;
  readonly MemoryMiB?: AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetails;
  readonly NetworkInterfaceCount?: AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetails;
  readonly OnDemandMaxPricePercentageOverLowestPrice?: typeof Schema_Number.Type;
  readonly RequireHibernateSupport?: typeof Schema_Boolean.Type;
  readonly SpotMaxPricePercentageOverLowestPrice?: typeof Schema_Number.Type;
  readonly TotalLocalStorageGB?: AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetails;
  readonly VCpuCount?: AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetails;
};

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails: Schema_Codec<AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails> =>
      Schema_Struct({
        AssociateCarrierIpAddress: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AssociatePublicIpAddress: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DeleteOnTermination: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeviceIndex: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Groups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        InterfaceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ipv4PrefixCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Ipv4Prefixes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetails,
            ),
          ),
        ),
        Ipv6AddressCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Ipv6Addresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetails,
            ),
          ),
        ),
        Ipv6PrefixCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Ipv6Prefixes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetails,
            ),
          ),
        ),
        NetworkCardIndex: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        NetworkInterfaceId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrivateIpAddress: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrivateIpAddresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetails,
            ),
          ),
        ),
        SecondaryPrivateIpAddressCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SubnetId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails",
      }),
  );

export type AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails = {
  readonly AssociateCarrierIpAddress?: typeof Schema_Boolean.Type;
  readonly AssociatePublicIpAddress?: typeof Schema_Boolean.Type;
  readonly DeleteOnTermination?: typeof Schema_Boolean.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly DeviceIndex?: typeof Schema_Number.Type;
  readonly Groups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly InterfaceType?: typeof Schema_String.Type;
  readonly Ipv4PrefixCount?: typeof Schema_Number.Type;
  readonly Ipv4Prefixes?: ReadonlyArray<AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetails>;
  readonly Ipv6AddressCount?: typeof Schema_Number.Type;
  readonly Ipv6Addresses?: ReadonlyArray<AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetails>;
  readonly Ipv6PrefixCount?: typeof Schema_Number.Type;
  readonly Ipv6Prefixes?: ReadonlyArray<AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetails>;
  readonly NetworkCardIndex?: typeof Schema_Number.Type;
  readonly NetworkInterfaceId?: typeof Schema_String.Type;
  readonly PrivateIpAddress?: typeof Schema_String.Type;
  readonly PrivateIpAddresses?: ReadonlyArray<AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetails>;
  readonly SecondaryPrivateIpAddressCount?: typeof Schema_Number.Type;
  readonly SubnetId?: typeof Schema_String.Type;
};

export const AwsGuardDutyDetectorDataSourcesKubernetesDetails: Schema_Codec<AwsGuardDutyDetectorDataSourcesKubernetesDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsGuardDutyDetectorDataSourcesKubernetesDetails> =>
      Schema_Struct({
        AuditLogs: Schema_optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesKubernetesAuditLogsDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsGuardDutyDetectorDataSourcesKubernetesDetails",
      }),
  );

export type AwsGuardDutyDetectorDataSourcesKubernetesDetails = {
  readonly AuditLogs?: AwsGuardDutyDetectorDataSourcesKubernetesAuditLogsDetails;
};

export const AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails: Schema_Codec<AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails> =>
      Schema_Struct({
        CloudWatchLogsLogGroup: Schema_optionalKey(
          optionalRestJsonMember(
            AwsStepFunctionStateMachineLoggingConfigurationDestinationsCloudWatchLogsLogGroupDetails,
          ),
        ),
      }).annotate({
        identifier:
          "AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails",
      }),
  );

export type AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails =
  {
    readonly CloudWatchLogsLogGroup?: AwsStepFunctionStateMachineLoggingConfigurationDestinationsCloudWatchLogsLogGroupDetails;
  };

export const AwsAthenaWorkGroupConfigurationResultConfigurationDetails: Schema_Codec<AwsAthenaWorkGroupConfigurationResultConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAthenaWorkGroupConfigurationResultConfigurationDetails> =>
      Schema_Struct({
        EncryptionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAthenaWorkGroupConfigurationResultConfigurationEncryptionConfigurationDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsAthenaWorkGroupConfigurationResultConfigurationDetails",
      }),
  );

export type AwsAthenaWorkGroupConfigurationResultConfigurationDetails = {
  readonly EncryptionConfiguration?: AwsAthenaWorkGroupConfigurationResultConfigurationEncryptionConfigurationDetails;
};

export const AwsEventsEndpointRoutingConfigFailoverConfigDetails: Schema_Codec<AwsEventsEndpointRoutingConfigFailoverConfigDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEventsEndpointRoutingConfigFailoverConfigDetails> =>
      Schema_Struct({
        Primary: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEventsEndpointRoutingConfigFailoverConfigPrimaryDetails,
          ),
        ),
        Secondary: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEventsEndpointRoutingConfigFailoverConfigSecondaryDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsEventsEndpointRoutingConfigFailoverConfigDetails",
      }),
  );

export type AwsEventsEndpointRoutingConfigFailoverConfigDetails = {
  readonly Primary?: AwsEventsEndpointRoutingConfigFailoverConfigPrimaryDetails;
  readonly Secondary?: AwsEventsEndpointRoutingConfigFailoverConfigSecondaryDetails;
};

export const AwsMskClusterClusterInfoEncryptionInfoDetails: Schema_Codec<AwsMskClusterClusterInfoEncryptionInfoDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsMskClusterClusterInfoEncryptionInfoDetails> =>
      Schema_Struct({
        EncryptionInTransit: Schema_optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoEncryptionInfoEncryptionInTransitDetails,
          ),
        ),
        EncryptionAtRest: Schema_optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoEncryptionInfoEncryptionAtRestDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsMskClusterClusterInfoEncryptionInfoDetails",
      }),
  );

export type AwsMskClusterClusterInfoEncryptionInfoDetails = {
  readonly EncryptionInTransit?: AwsMskClusterClusterInfoEncryptionInfoEncryptionInTransitDetails;
  readonly EncryptionAtRest?: AwsMskClusterClusterInfoEncryptionInfoEncryptionAtRestDetails;
};

export const Page: Schema_Codec<Page> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Page> =>
    Schema_Struct({
      PageNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LineRange: Schema_optionalKey(optionalRestJsonMember(Range)),
      OffsetRange: Schema_optionalKey(optionalRestJsonMember(Range)),
    }).annotate({ identifier: "Page" }),
);

export type Page = {
  readonly PageNumber?: typeof Schema_Number.Type;
  readonly LineRange?: Range;
  readonly OffsetRange?: Range;
};

export const AwsCloudFrontDistributionOriginCustomOriginConfig: Schema_Codec<AwsCloudFrontDistributionOriginCustomOriginConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudFrontDistributionOriginCustomOriginConfig> =>
      Schema_Struct({
        HttpPort: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        HttpsPort: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OriginKeepaliveTimeout: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OriginProtocolPolicy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OriginReadTimeout: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OriginSslProtocols: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionOriginSslProtocols),
        ),
      }).annotate({
        identifier: "AwsCloudFrontDistributionOriginCustomOriginConfig",
      }),
  );

export type AwsCloudFrontDistributionOriginCustomOriginConfig = {
  readonly HttpPort?: typeof Schema_Number.Type;
  readonly HttpsPort?: typeof Schema_Number.Type;
  readonly OriginKeepaliveTimeout?: typeof Schema_Number.Type;
  readonly OriginProtocolPolicy?: typeof Schema_String.Type;
  readonly OriginReadTimeout?: typeof Schema_Number.Type;
  readonly OriginSslProtocols?: AwsCloudFrontDistributionOriginSslProtocols;
};

export const AwsCloudFrontDistributionOriginGroupFailover: Schema_Codec<AwsCloudFrontDistributionOriginGroupFailover> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudFrontDistributionOriginGroupFailover> =>
      Schema_Struct({
        StatusCodes: Schema_optionalKey(
          optionalRestJsonMember(
            AwsCloudFrontDistributionOriginGroupFailoverStatusCodes,
          ),
        ),
      }).annotate({
        identifier: "AwsCloudFrontDistributionOriginGroupFailover",
      }),
  );

export type AwsCloudFrontDistributionOriginGroupFailover = {
  readonly StatusCodes?: AwsCloudFrontDistributionOriginGroupFailoverStatusCodes;
};

export const RuleGroupSourceStatefulRulesDetails: Schema_Codec<RuleGroupSourceStatefulRulesDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleGroupSourceStatefulRulesDetails> =>
      Schema_Struct({
        Action: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Header: Schema_optionalKey(
          optionalRestJsonMember(RuleGroupSourceStatefulRulesHeaderDetails),
        ),
        RuleOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RuleGroupSourceStatefulRulesOptionsDetails),
          ),
        ),
      }).annotate({ identifier: "RuleGroupSourceStatefulRulesDetails" }),
  );

export type RuleGroupSourceStatefulRulesDetails = {
  readonly Action?: typeof Schema_String.Type;
  readonly Header?: RuleGroupSourceStatefulRulesHeaderDetails;
  readonly RuleOptions?: ReadonlyArray<RuleGroupSourceStatefulRulesOptionsDetails>;
};

export const AwsWafv2CustomRequestHandlingDetails: Schema_Codec<AwsWafv2CustomRequestHandlingDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2CustomRequestHandlingDetails> =>
      Schema_Struct({
        InsertHeaders: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafv2CustomHttpHeader)),
        ),
      }).annotate({ identifier: "AwsWafv2CustomRequestHandlingDetails" }),
  );

export type AwsWafv2CustomRequestHandlingDetails = {
  readonly InsertHeaders?: ReadonlyArray<AwsWafv2CustomHttpHeader>;
};

export const AwsWafv2CustomResponseDetails: Schema_Codec<AwsWafv2CustomResponseDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2CustomResponseDetails> =>
      Schema_Struct({
        CustomResponseBodyKey: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResponseCode: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ResponseHeaders: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafv2CustomHttpHeader)),
        ),
      }).annotate({ identifier: "AwsWafv2CustomResponseDetails" }),
  );

export type AwsWafv2CustomResponseDetails = {
  readonly CustomResponseBodyKey?: typeof Schema_String.Type;
  readonly ResponseCode?: typeof Schema_Number.Type;
  readonly ResponseHeaders?: ReadonlyArray<AwsWafv2CustomHttpHeader>;
};

export const AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails: Schema_Codec<AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails> =>
      Schema_Struct({
        EbsVolumes: Schema_optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsEbsVolumesDetails,
          ),
        ),
      }).annotate({
        identifier:
          "AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails",
      }),
  );

export type AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails =
  {
    readonly EbsVolumes?: AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsEbsVolumesDetails;
  };

export const AwsMskClusterClusterInfoClientAuthenticationSaslDetails: Schema_Codec<AwsMskClusterClusterInfoClientAuthenticationSaslDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsMskClusterClusterInfoClientAuthenticationSaslDetails> =>
      Schema_Struct({
        Iam: Schema_optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails,
          ),
        ),
        Scram: Schema_optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsMskClusterClusterInfoClientAuthenticationSaslDetails",
      }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationSaslDetails = {
  readonly Iam?: AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails;
  readonly Scram?: AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails;
};

export const StatelessCustomPublishMetricAction: Schema_Codec<StatelessCustomPublishMetricAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StatelessCustomPublishMetricAction> =>
      Schema_Struct({
        Dimensions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(StatelessCustomPublishMetricActionDimension),
          ),
        ),
      }).annotate({ identifier: "StatelessCustomPublishMetricAction" }),
  );

export type StatelessCustomPublishMetricAction = {
  readonly Dimensions?: ReadonlyArray<StatelessCustomPublishMetricActionDimension>;
};

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails: Schema_Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails> =>
      Schema_Struct({
        Prefix: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Tag: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetails,
          ),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier:
          "AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails",
      }),
  );

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails =
  {
    readonly Prefix?: typeof Schema_String.Type;
    readonly Tag?: AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetails;
    readonly Type?: typeof Schema_String.Type;
  };

export const AwsS3BucketNotificationConfigurationS3KeyFilterRule: Schema_Codec<AwsS3BucketNotificationConfigurationS3KeyFilterRule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketNotificationConfigurationS3KeyFilterRule> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketNotificationConfigurationS3KeyFilterRuleName,
          ),
        ),
        Value: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsS3BucketNotificationConfigurationS3KeyFilterRule",
      }),
  );

export type AwsS3BucketNotificationConfigurationS3KeyFilterRule = {
  readonly Name?: AwsS3BucketNotificationConfigurationS3KeyFilterRuleName;
  readonly Value?: typeof Schema_String.Type;
};

export const RuleGroupSourceStatelessRuleMatchAttributes: Schema_Codec<RuleGroupSourceStatelessRuleMatchAttributes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleGroupSourceStatelessRuleMatchAttributes> =>
      Schema_Struct({
        DestinationPorts: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              RuleGroupSourceStatelessRuleMatchAttributesDestinationPorts,
            ),
          ),
        ),
        Destinations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              RuleGroupSourceStatelessRuleMatchAttributesDestinations,
            ),
          ),
        ),
        Protocols: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_Number.check(Schema_isFinite())),
          ),
        ),
        SourcePorts: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              RuleGroupSourceStatelessRuleMatchAttributesSourcePorts,
            ),
          ),
        ),
        Sources: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RuleGroupSourceStatelessRuleMatchAttributesSources),
          ),
        ),
        TcpFlags: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RuleGroupSourceStatelessRuleMatchAttributesTcpFlags),
          ),
        ),
      }).annotate({
        identifier: "RuleGroupSourceStatelessRuleMatchAttributes",
      }),
  );

export type RuleGroupSourceStatelessRuleMatchAttributes = {
  readonly DestinationPorts?: ReadonlyArray<RuleGroupSourceStatelessRuleMatchAttributesDestinationPorts>;
  readonly Destinations?: ReadonlyArray<RuleGroupSourceStatelessRuleMatchAttributesDestinations>;
  readonly Protocols?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly SourcePorts?: ReadonlyArray<RuleGroupSourceStatelessRuleMatchAttributesSourcePorts>;
  readonly Sources?: ReadonlyArray<RuleGroupSourceStatelessRuleMatchAttributesSources>;
  readonly TcpFlags?: ReadonlyArray<RuleGroupSourceStatelessRuleMatchAttributesTcpFlags>;
};

export const AwsApiGatewayStageDetails: Schema_Codec<AwsApiGatewayStageDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsApiGatewayStageDetails> =>
      Schema_Struct({
        DeploymentId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientCertificateId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StageName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CacheClusterEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        CacheClusterSize: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CacheClusterStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MethodSettings: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsApiGatewayMethodSettings)),
        ),
        Variables: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        DocumentationVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AccessLogSettings: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayAccessLogSettings),
        ),
        CanarySettings: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayCanarySettings),
        ),
        TracingEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        CreatedDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastUpdatedDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        WebAclArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsApiGatewayStageDetails" }),
  );

export type AwsApiGatewayStageDetails = {
  readonly DeploymentId?: typeof Schema_String.Type;
  readonly ClientCertificateId?: typeof Schema_String.Type;
  readonly StageName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CacheClusterEnabled?: typeof Schema_Boolean.Type;
  readonly CacheClusterSize?: typeof Schema_String.Type;
  readonly CacheClusterStatus?: typeof Schema_String.Type;
  readonly MethodSettings?: ReadonlyArray<AwsApiGatewayMethodSettings>;
  readonly Variables?: FieldMap;
  readonly DocumentationVersion?: typeof Schema_String.Type;
  readonly AccessLogSettings?: AwsApiGatewayAccessLogSettings;
  readonly CanarySettings?: AwsApiGatewayCanarySettings;
  readonly TracingEnabled?: typeof Schema_Boolean.Type;
  readonly CreatedDate?: typeof Schema_String.Type;
  readonly LastUpdatedDate?: typeof Schema_String.Type;
  readonly WebAclArn?: typeof Schema_String.Type;
};

export const UnprocessedConfigurationPolicyAssociation: Schema_Codec<UnprocessedConfigurationPolicyAssociation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UnprocessedConfigurationPolicyAssociation> =>
      Schema_Struct({
        ConfigurationPolicyAssociationIdentifiers: Schema_optionalKey(
          optionalRestJsonMember(ConfigurationPolicyAssociation),
        ),
        ErrorCode: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ErrorReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "UnprocessedConfigurationPolicyAssociation" }),
  );

export type UnprocessedConfigurationPolicyAssociation = {
  readonly ConfigurationPolicyAssociationIdentifiers?: ConfigurationPolicyAssociation;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorReason?: typeof Schema_String.Type;
};

export const UnprocessedStandardsControlAssociationUpdate: Schema_Codec<UnprocessedStandardsControlAssociationUpdate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UnprocessedStandardsControlAssociationUpdate> =>
      Schema_Struct({
        StandardsControlAssociationUpdate: StandardsControlAssociationUpdate,
        ErrorCode: UnprocessedErrorCode,
        ErrorReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "UnprocessedStandardsControlAssociationUpdate",
      }),
  );

export type UnprocessedStandardsControlAssociationUpdate = {
  readonly StandardsControlAssociationUpdate: StandardsControlAssociationUpdate;
  readonly ErrorCode: UnprocessedErrorCode;
  readonly ErrorReason?: typeof Schema_String.Type;
};

export const FindingProviderFields: Schema_Codec<FindingProviderFields> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingProviderFields> =>
      Schema_Struct({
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
        RelatedFindings: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(RelatedFinding)),
        ),
        Severity: Schema_optionalKey(
          optionalRestJsonMember(FindingProviderSeverity),
        ),
        Types: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
      }).annotate({ identifier: "FindingProviderFields" }),
  );

export type FindingProviderFields = {
  readonly Confidence?: typeof Schema_Number.Type;
  readonly Criticality?: typeof Schema_Number.Type;
  readonly RelatedFindings?: ReadonlyArray<RelatedFinding>;
  readonly Severity?: FindingProviderSeverity;
  readonly Types?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AutomationRulesFindingFieldsUpdate: Schema_Codec<AutomationRulesFindingFieldsUpdate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutomationRulesFindingFieldsUpdate> =>
      Schema_Struct({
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
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        UserDefinedFields: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        Workflow: Schema_optionalKey(optionalRestJsonMember(WorkflowUpdate)),
        RelatedFindings: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(RelatedFinding)),
        ),
      }).annotate({ identifier: "AutomationRulesFindingFieldsUpdate" }),
  );

export type AutomationRulesFindingFieldsUpdate = {
  readonly Note?: NoteUpdate;
  readonly Severity?: SeverityUpdate;
  readonly VerificationState?: VerificationState;
  readonly Confidence?: typeof Schema_Number.Type;
  readonly Criticality?: typeof Schema_Number.Type;
  readonly Types?: ReadonlyArray<typeof Schema_String.Type>;
  readonly UserDefinedFields?: FieldMap;
  readonly Workflow?: WorkflowUpdate;
  readonly RelatedFindings?: ReadonlyArray<RelatedFinding>;
};

export const AutomationRulesMetadataV2: Schema_Codec<AutomationRulesMetadataV2> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutomationRulesMetadataV2> =>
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
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AutomationRulesActionTypeObjectV2),
          ),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
      }).annotate({ identifier: "AutomationRulesMetadataV2" }),
  );

export type AutomationRulesMetadataV2 = {
  readonly RuleArn?: typeof Schema_String.Type;
  readonly RuleId?: typeof Schema_String.Type;
  readonly RuleOrder?: typeof Schema_Number.Type;
  readonly RuleName?: typeof Schema_String.Type;
  readonly RuleStatus?: RuleStatusV2;
  readonly Description?: typeof Schema_String.Type;
  readonly Actions?: ReadonlyArray<AutomationRulesActionTypeObjectV2>;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly UpdatedAt?: typeof Schema_String.Type;
};

export const AutomationRulesActionV2: Schema_Codec<AutomationRulesActionV2> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutomationRulesActionV2> =>
      Schema_Struct({
        Type: AutomationRulesActionTypeV2,
        FindingFieldsUpdate: Schema_optionalKey(
          optionalRestJsonMember(AutomationRulesFindingFieldsUpdateV2),
        ),
        ExternalIntegrationConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ExternalIntegrationConfiguration),
        ),
        ResourceFieldsUpdate: Schema_optionalKey(
          optionalRestJsonMember(AutomationRulesResourceFieldsUpdateV2),
        ),
      }).annotate({ identifier: "AutomationRulesActionV2" }),
  );

export type AutomationRulesActionV2 = {
  readonly Type: AutomationRulesActionTypeV2;
  readonly FindingFieldsUpdate?: AutomationRulesFindingFieldsUpdateV2;
  readonly ExternalIntegrationConfiguration?: ExternalIntegrationConfiguration;
  readonly ResourceFieldsUpdate?: AutomationRulesResourceFieldsUpdateV2;
};

export const StandardsSubscription: Schema_Codec<StandardsSubscription> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StandardsSubscription> =>
      Schema_Struct({
        StandardsSubscriptionArn: Schema_String.check(schemaPattern),
        StandardsArn: Schema_String.check(schemaPattern),
        StandardsInput: StandardsInputParameterMap,
        StandardsStatus: StandardsStatus,
        StandardsControlsUpdatable: Schema_optionalKey(
          optionalRestJsonMember(StandardsControlsUpdatable),
        ),
        StandardsStatusReason: Schema_optionalKey(
          optionalRestJsonMember(StandardsStatusReason),
        ),
        Provider: Schema_optionalKey(optionalRestJsonMember(StandardsProvider)),
      }).annotate({ identifier: "StandardsSubscription" }),
  );

export type StandardsSubscription = {
  readonly StandardsSubscriptionArn: typeof Schema_String.Type;
  readonly StandardsArn: typeof Schema_String.Type;
  readonly StandardsInput: StandardsInputParameterMap;
  readonly StandardsStatus: StandardsStatus;
  readonly StandardsControlsUpdatable?: StandardsControlsUpdatable;
  readonly StandardsStatusReason?: StandardsStatusReason;
  readonly Provider?: StandardsProvider;
};

export const NetworkHeader: Schema_Codec<NetworkHeader> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NetworkHeader> =>
      Schema_Struct({
        Protocol: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Destination: Schema_optionalKey(
          optionalRestJsonMember(NetworkPathComponentDetails),
        ),
        Source: Schema_optionalKey(
          optionalRestJsonMember(NetworkPathComponentDetails),
        ),
      }).annotate({ identifier: "NetworkHeader" }),
  );

export type NetworkHeader = {
  readonly Protocol?: typeof Schema_String.Type;
  readonly Destination?: NetworkPathComponentDetails;
  readonly Source?: NetworkPathComponentDetails;
};

export const FindingsTrendsStringFilter: Schema_Codec<FindingsTrendsStringFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingsTrendsStringFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(
          optionalRestJsonMember(FindingsTrendsStringField),
        ),
        Filter: Schema_optionalKey(optionalRestJsonMember(StringFilter)),
      }).annotate({ identifier: "FindingsTrendsStringFilter" }),
  );

export type FindingsTrendsStringFilter = {
  readonly FieldName?: FindingsTrendsStringField;
  readonly Filter?: StringFilter;
};

export const OcsfStringFilter: Schema_Codec<OcsfStringFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OcsfStringFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(OcsfStringField)),
        Filter: Schema_optionalKey(optionalRestJsonMember(StringFilter)),
      }).annotate({ identifier: "OcsfStringFilter" }),
  );

export type OcsfStringFilter = {
  readonly FieldName?: OcsfStringField;
  readonly Filter?: StringFilter;
};

export const ResourcesTrendsStringFilter: Schema_Codec<ResourcesTrendsStringFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesTrendsStringFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(
          optionalRestJsonMember(ResourcesTrendsStringField),
        ),
        Filter: Schema_optionalKey(optionalRestJsonMember(StringFilter)),
      }).annotate({ identifier: "ResourcesTrendsStringFilter" }),
  );

export type ResourcesTrendsStringFilter = {
  readonly FieldName?: ResourcesTrendsStringField;
  readonly Filter?: StringFilter;
};

export const ResourcesStringFilter: Schema_Codec<ResourcesStringFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesStringFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(
          optionalRestJsonMember(ResourcesStringField),
        ),
        Filter: Schema_optionalKey(optionalRestJsonMember(StringFilter)),
      }).annotate({ identifier: "ResourcesStringFilter" }),
  );

export type ResourcesStringFilter = {
  readonly FieldName?: ResourcesStringField;
  readonly Filter?: StringFilter;
};

export const OcsfMapFilter: Schema_Codec<OcsfMapFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OcsfMapFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(OcsfMapField)),
        Filter: Schema_optionalKey(optionalRestJsonMember(MapFilter)),
      }).annotate({ identifier: "OcsfMapFilter" }),
  );

export type OcsfMapFilter = {
  readonly FieldName?: OcsfMapField;
  readonly Filter?: MapFilter;
};

export const ResourcesMapFilter: Schema_Codec<ResourcesMapFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesMapFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(
          optionalRestJsonMember(ResourcesMapField),
        ),
        Filter: Schema_optionalKey(optionalRestJsonMember(MapFilter)),
      }).annotate({ identifier: "ResourcesMapFilter" }),
  );

export type ResourcesMapFilter = {
  readonly FieldName?: ResourcesMapField;
  readonly Filter?: MapFilter;
};

export const Features: Schema_Codec<Features> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Features> =>
    Schema_Record(Schema_String, FeatureDetail).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "Features",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Features = Readonly<
  Record<typeof Schema_String.Type, FeatureDetail>
>;

export const CspmHealthCheck: Schema_Codec<CspmHealthCheck> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CspmHealthCheck> =>
      Schema_Struct({
        ConnectorStatus: CspmConnectorStatus,
        Message: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastCheckedAt: Schema_String.annotate({ format: "date-time" }),
        Issues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(HealthIssue)),
        ),
      }).annotate({ identifier: "CspmHealthCheck" }),
  );

export type CspmHealthCheck = {
  readonly ConnectorStatus: CspmConnectorStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly LastCheckedAt: typeof Schema_String.Type;
  readonly Issues?: ReadonlyArray<HealthIssue>;
};

export const HealthCheck: Schema_Codec<HealthCheck> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HealthCheck> =>
      Schema_Struct({
        ConnectorStatus: ConnectorStatus,
        Message: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastCheckedAt: Schema_String.annotate({ format: "date-time" }),
        Issues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(HealthIssue)),
        ),
      }).annotate({ identifier: "HealthCheck" }),
  );

export type HealthCheck = {
  readonly ConnectorStatus: ConnectorStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly LastCheckedAt: typeof Schema_String.Type;
  readonly Issues?: ReadonlyArray<HealthIssue>;
};

export const ExportOutputSummary: Schema_Codec<ExportOutputSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExportOutputSummary> =>
      Schema_Union(
        [
          Schema_Struct({
            Findings: FindingsOutputSummary,
          }).annotate({ title: "Findings" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ExportOutputSummary" }),
  );

export type ExportOutputSummary = {
  readonly Findings: FindingsOutputSummary;
};

export const FindingHistoryRecord: Schema_Codec<FindingHistoryRecord> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingHistoryRecord> =>
      Schema_Struct({
        FindingIdentifier: Schema_optionalKey(
          optionalRestJsonMember(AwsSecurityFindingIdentifier),
        ),
        UpdateTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        FindingCreated: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        UpdateSource: Schema_optionalKey(
          optionalRestJsonMember(FindingHistoryUpdateSource),
        ),
        Updates: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(FindingHistoryUpdate)),
        ),
        NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "FindingHistoryRecord" }),
  );

export type FindingHistoryRecord = {
  readonly FindingIdentifier?: AwsSecurityFindingIdentifier;
  readonly UpdateTime?: typeof Schema_String.Type;
  readonly FindingCreated?: typeof Schema_Boolean.Type;
  readonly UpdateSource?: FindingHistoryUpdateSource;
  readonly Updates?: ReadonlyArray<FindingHistoryUpdate>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const TrendsMetricsResult: Schema_Codec<TrendsMetricsResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TrendsMetricsResult> =>
      Schema_Struct({
        Timestamp: Schema_String.annotate({ format: "date-time" }),
        TrendsValues: TrendsValues,
      }).annotate({ identifier: "TrendsMetricsResult" }),
  );

export type TrendsMetricsResult = {
  readonly Timestamp: typeof Schema_String.Type;
  readonly TrendsValues: TrendsValues;
};

export const ResourcesTrendsMetricsResult: Schema_Codec<ResourcesTrendsMetricsResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesTrendsMetricsResult> =>
      Schema_Struct({
        Timestamp: Schema_String.annotate({ format: "date-time" }),
        TrendsValues: ResourcesTrendsValues,
      }).annotate({ identifier: "ResourcesTrendsMetricsResult" }),
  );

export type ResourcesTrendsMetricsResult = {
  readonly Timestamp: typeof Schema_String.Type;
  readonly TrendsValues: ResourcesTrendsValues;
};

export const ResourceResult: Schema_Codec<ResourceResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceResult> =>
      Schema_Struct({
        ResourceGuid: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceId: Schema_String.check(schemaPattern),
        AccountId: Schema_String.check(schemaPattern),
        AccountName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Region: Schema_String.check(schemaPattern),
        ResourceProvider: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceOwnerAccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceOwnerOrgId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceCloudPartition: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceCategory: Schema_optionalKey(
          optionalRestJsonMember(ResourceCategory),
        ),
        ResourceType: Schema_String.check(schemaPattern),
        ResourceName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceCreationTimeDt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceDetailCaptureTimeDt: Schema_String.check(schemaPattern),
        FindingsSummary: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ResourceFindingsSummary)),
        ),
        ResourceTags: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ResourceTag)),
        ),
        ResourceConfig: Schema_Json.annotate({ expected: "JSON value" }),
        ResourceSubCategory: Schema_optionalKey(
          optionalRestJsonMember(ResourceSubCategory),
        ),
        DiscoveryType: Schema_optionalKey(
          optionalRestJsonMember(DiscoveryType),
        ),
        ResourceInfo: Schema_optionalKey(optionalRestJsonMember(ResourceInfo)),
        ResourceCriticality: Schema_optionalKey(
          optionalRestJsonMember(ResourceCriticality),
        ),
        CriticalitySources: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(CriticalitySource).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(3),
            ),
          ),
        ),
      }).annotate({ identifier: "ResourceResult" }),
  );

export type ResourceResult = {
  readonly ResourceGuid?: typeof Schema_String.Type;
  readonly ResourceId: typeof Schema_String.Type;
  readonly AccountId: typeof Schema_String.Type;
  readonly AccountName?: typeof Schema_String.Type;
  readonly Region: typeof Schema_String.Type;
  readonly ResourceProvider?: typeof Schema_String.Type;
  readonly ResourceOwnerAccountId?: typeof Schema_String.Type;
  readonly ResourceOwnerOrgId?: typeof Schema_String.Type;
  readonly ResourceCloudPartition?: typeof Schema_String.Type;
  readonly ResourceRegion?: typeof Schema_String.Type;
  readonly ResourceCategory?: ResourceCategory;
  readonly ResourceType: typeof Schema_String.Type;
  readonly ResourceName?: typeof Schema_String.Type;
  readonly ResourceCreationTimeDt?: typeof Schema_String.Type;
  readonly ResourceDetailCaptureTimeDt: typeof Schema_String.Type;
  readonly FindingsSummary?: ReadonlyArray<ResourceFindingsSummary>;
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
  readonly ResourceConfig: typeof Schema_Json.Type;
  readonly ResourceSubCategory?: ResourceSubCategory;
  readonly DiscoveryType?: DiscoveryType;
  readonly ResourceInfo?: ResourceInfo;
  readonly ResourceCriticality?: ResourceCriticality;
  readonly CriticalitySources?: ReadonlyArray<CriticalitySource>;
};

export const AccountFreeTrialStatus: Schema_Codec<AccountFreeTrialStatus> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AccountFreeTrialStatus> =>
      Schema_Struct({
        AccountId: Schema_String.check(schemaPattern_4),
        EvaluatedAt: Schema_String.annotate({ format: "date-time" }),
        FreeTrialStatuses: Schema_Array(FreeTrialStatus).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      }).annotate({ identifier: "AccountFreeTrialStatus" }),
  );

export type AccountFreeTrialStatus = {
  readonly AccountId: typeof Schema_String.Type;
  readonly EvaluatedAt: typeof Schema_String.Type;
  readonly FreeTrialStatuses: ReadonlyArray<FreeTrialStatus>;
};

export const Parameters: Schema_Codec<Parameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Parameters> =>
      Schema_Record(Schema_String, ParameterConfiguration).check(
        Schema_isPropertyNames(Schema_String.check(schemaPattern)).annotate({
          identifier: "Parameters",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type Parameters = Readonly<
  Record<typeof Schema_String.Type, ParameterConfiguration>
>;

export const Vulnerability: Schema_Codec<Vulnerability> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Vulnerability> =>
      Schema_Struct({
        Id: Schema_String.check(schemaPattern),
        VulnerablePackages: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SoftwarePackage)),
        ),
        Cvss: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Cvss))),
        RelatedVulnerabilities: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Vendor: Schema_optionalKey(optionalRestJsonMember(VulnerabilityVendor)),
        ReferenceUrls: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        FixAvailable: Schema_optionalKey(
          optionalRestJsonMember(VulnerabilityFixAvailable),
        ),
        EpssScore: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExploitAvailable: Schema_optionalKey(
          optionalRestJsonMember(VulnerabilityExploitAvailable),
        ),
        LastKnownExploitAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CodeVulnerabilities: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VulnerabilityCodeVulnerabilities),
          ),
        ),
      }).annotate({ identifier: "Vulnerability" }),
  );

export type Vulnerability = {
  readonly Id: typeof Schema_String.Type;
  readonly VulnerablePackages?: ReadonlyArray<SoftwarePackage>;
  readonly Cvss?: ReadonlyArray<Cvss>;
  readonly RelatedVulnerabilities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Vendor?: VulnerabilityVendor;
  readonly ReferenceUrls?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FixAvailable?: VulnerabilityFixAvailable;
  readonly EpssScore?: typeof Schema_Number.Type;
  readonly ExploitAvailable?: VulnerabilityExploitAvailable;
  readonly LastKnownExploitAt?: typeof Schema_String.Type;
  readonly CodeVulnerabilities?: ReadonlyArray<VulnerabilityCodeVulnerabilities>;
};

export const DateFilter: Schema_Codec<DateFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateFilter> =>
      Schema_Struct({
        Start: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        End: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DateRange: Schema_optionalKey(optionalRestJsonMember(DateRange)),
      }).annotate({ identifier: "DateFilter" }),
  );

export type DateFilter = {
  readonly Start?: typeof Schema_String.Type;
  readonly End?: typeof Schema_String.Type;
  readonly DateRange?: DateRange;
};

export const AzureProviderConfiguration: Schema_Codec<AzureProviderConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AzureProviderConfiguration> =>
      Schema_Struct({
        AWSConfigConnectorArn: Schema_String.check(schemaPattern),
        ScopeConfiguration: AzureScopeConfiguration,
        AzureRegions: Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      }).annotate({ identifier: "AzureProviderConfiguration" }),
  );

export type AzureProviderConfiguration = {
  readonly AWSConfigConnectorArn: typeof Schema_String.Type;
  readonly ScopeConfiguration: AzureScopeConfiguration;
  readonly AzureRegions: ReadonlyArray<typeof Schema_String.Type>;
};

export const AzureDetail: Schema_Codec<AzureDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AzureDetail> =>
      Schema_Struct({
        AWSConfigConnectorArn: Schema_String.check(schemaPattern),
        ScopeConfiguration: AzureScopeConfiguration,
        AzureRegions: Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      }).annotate({ identifier: "AzureDetail" }),
  );

export type AzureDetail = {
  readonly AWSConfigConnectorArn: typeof Schema_String.Type;
  readonly ScopeConfiguration: AzureScopeConfiguration;
  readonly AzureRegions: ReadonlyArray<typeof Schema_String.Type>;
};

export const AzureUpdateConfiguration: Schema_Codec<AzureUpdateConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AzureUpdateConfiguration> =>
      Schema_Struct({
        ScopeConfiguration: AzureScopeConfiguration,
        AzureRegions: Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      }).annotate({ identifier: "AzureUpdateConfiguration" }),
  );

export type AzureUpdateConfiguration = {
  readonly ScopeConfiguration: AzureScopeConfiguration;
  readonly AzureRegions: ReadonlyArray<typeof Schema_String.Type>;
};

export const RemediationCompositeFilter: Schema_Codec<RemediationCompositeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RemediationCompositeFilter> =>
      Schema_Struct({
        StringFilters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RemediationStringFilter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
      }).annotate({ identifier: "RemediationCompositeFilter" }),
  );

export type RemediationCompositeFilter = {
  readonly StringFilters?: ReadonlyArray<RemediationStringFilter>;
};

export const RemediationGuidance: Schema_Codec<RemediationGuidance> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RemediationGuidance> =>
      Schema_Struct({
        TargetTypeName: Schema_String.check(schemaPattern),
        Pattern: Schema_String.check(schemaPattern),
        Version: Schema_String.check(schemaPattern),
        Context: RemediationGuidanceContext,
        Specification: RemediationGuidanceSpecification,
        Examples: RemediationGuidanceExamples,
        Metadata: RemediationGuidanceMetadata,
      }).annotate({ identifier: "RemediationGuidance" }),
  );

export type RemediationGuidance = {
  readonly TargetTypeName: typeof Schema_String.Type;
  readonly Pattern: typeof Schema_String.Type;
  readonly Version: typeof Schema_String.Type;
  readonly Context: RemediationGuidanceContext;
  readonly Specification: RemediationGuidanceSpecification;
  readonly Examples: RemediationGuidanceExamples;
  readonly Metadata: RemediationGuidanceMetadata;
};

export const AwsAppSyncGraphQlApiDetails: Schema_Codec<AwsAppSyncGraphQlApiDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAppSyncGraphQlApiDetails> =>
      Schema_Struct({
        ApiId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OpenIdConnectConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAppSyncGraphQlApiOpenIdConnectConfigDetails,
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LambdaAuthorizerConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails,
          ),
        ),
        XrayEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UserPoolConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsAppSyncGraphQlApiUserPoolConfigDetails),
        ),
        AuthenticationType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LogConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsAppSyncGraphQlApiLogConfigDetails),
        ),
        AdditionalAuthenticationProviders: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails,
            ),
          ),
        ),
        WafWebAclArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsAppSyncGraphQlApiDetails" }),
  );

export type AwsAppSyncGraphQlApiDetails = {
  readonly ApiId?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly OpenIdConnectConfig?: AwsAppSyncGraphQlApiOpenIdConnectConfigDetails;
  readonly Name?: typeof Schema_String.Type;
  readonly LambdaAuthorizerConfig?: AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails;
  readonly XrayEnabled?: typeof Schema_Boolean.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly UserPoolConfig?: AwsAppSyncGraphQlApiUserPoolConfigDetails;
  readonly AuthenticationType?: typeof Schema_String.Type;
  readonly LogConfig?: AwsAppSyncGraphQlApiLogConfigDetails;
  readonly AdditionalAuthenticationProviders?: ReadonlyArray<AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails>;
  readonly WafWebAclArn?: typeof Schema_String.Type;
};

export const NetworkConnectionAction: Schema_Codec<NetworkConnectionAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NetworkConnectionAction> =>
      Schema_Struct({
        ConnectionDirection: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RemoteIpDetails: Schema_optionalKey(
          optionalRestJsonMember(ActionRemoteIpDetails),
        ),
        RemotePortDetails: Schema_optionalKey(
          optionalRestJsonMember(ActionRemotePortDetails),
        ),
        LocalPortDetails: Schema_optionalKey(
          optionalRestJsonMember(ActionLocalPortDetails),
        ),
        Protocol: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Blocked: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "NetworkConnectionAction" }),
  );

export type NetworkConnectionAction = {
  readonly ConnectionDirection?: typeof Schema_String.Type;
  readonly RemoteIpDetails?: ActionRemoteIpDetails;
  readonly RemotePortDetails?: ActionRemotePortDetails;
  readonly LocalPortDetails?: ActionLocalPortDetails;
  readonly Protocol?: typeof Schema_String.Type;
  readonly Blocked?: typeof Schema_Boolean.Type;
};

export const AwsApiCallAction: Schema_Codec<AwsApiCallAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsApiCallAction> =>
      Schema_Struct({
        Api: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CallerType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RemoteIpDetails: Schema_optionalKey(
          optionalRestJsonMember(ActionRemoteIpDetails),
        ),
        DomainDetails: Schema_optionalKey(
          optionalRestJsonMember(AwsApiCallActionDomainDetails),
        ),
        AffectedResources: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        FirstSeen: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastSeen: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsApiCallAction" }),
  );

export type AwsApiCallAction = {
  readonly Api?: typeof Schema_String.Type;
  readonly ServiceName?: typeof Schema_String.Type;
  readonly CallerType?: typeof Schema_String.Type;
  readonly RemoteIpDetails?: ActionRemoteIpDetails;
  readonly DomainDetails?: AwsApiCallActionDomainDetails;
  readonly AffectedResources?: FieldMap;
  readonly FirstSeen?: typeof Schema_String.Type;
  readonly LastSeen?: typeof Schema_String.Type;
};

export const PortProbeDetail: Schema_Codec<PortProbeDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PortProbeDetail> =>
      Schema_Struct({
        LocalPortDetails: Schema_optionalKey(
          optionalRestJsonMember(ActionLocalPortDetails),
        ),
        LocalIpDetails: Schema_optionalKey(
          optionalRestJsonMember(ActionLocalIpDetails),
        ),
        RemoteIpDetails: Schema_optionalKey(
          optionalRestJsonMember(ActionRemoteIpDetails),
        ),
      }).annotate({ identifier: "PortProbeDetail" }),
  );

export type PortProbeDetail = {
  readonly LocalPortDetails?: ActionLocalPortDetails;
  readonly LocalIpDetails?: ActionLocalIpDetails;
  readonly RemoteIpDetails?: ActionRemoteIpDetails;
};

export const ParameterDefinition: Schema_Codec<ParameterDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterDefinition> =>
      Schema_Struct({
        Description: Schema_String.check(schemaPattern),
        ConfigurationOptions: ConfigurationOptions,
      }).annotate({ identifier: "ParameterDefinition" }),
  );

export type ParameterDefinition = {
  readonly Description: typeof Schema_String.Type;
  readonly ConfigurationOptions: ConfigurationOptions;
};

export const AwsCodeBuildProjectDetails: Schema_Codec<AwsCodeBuildProjectDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCodeBuildProjectDetails> =>
      Schema_Struct({
        EncryptionKey: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Artifacts: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCodeBuildProjectArtifactsDetails),
          ),
        ),
        Environment: Schema_optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectEnvironment),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Source: Schema_optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectSource),
        ),
        ServiceRole: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LogsConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectLogsConfigDetails),
        ),
        VpcConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectVpcConfig),
        ),
        SecondaryArtifacts: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCodeBuildProjectArtifactsDetails),
          ),
        ),
      }).annotate({ identifier: "AwsCodeBuildProjectDetails" }),
  );

export type AwsCodeBuildProjectDetails = {
  readonly EncryptionKey?: typeof Schema_String.Type;
  readonly Artifacts?: ReadonlyArray<AwsCodeBuildProjectArtifactsDetails>;
  readonly Environment?: AwsCodeBuildProjectEnvironment;
  readonly Name?: typeof Schema_String.Type;
  readonly Source?: AwsCodeBuildProjectSource;
  readonly ServiceRole?: typeof Schema_String.Type;
  readonly LogsConfig?: AwsCodeBuildProjectLogsConfigDetails;
  readonly VpcConfig?: AwsCodeBuildProjectVpcConfig;
  readonly SecondaryArtifacts?: ReadonlyArray<AwsCodeBuildProjectArtifactsDetails>;
};

export const AwsEc2SecurityGroupDetails: Schema_Codec<AwsEc2SecurityGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2SecurityGroupDetails> =>
      Schema_Struct({
        GroupName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OwnerId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IpPermissions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2SecurityGroupIpPermission)),
        ),
        IpPermissionsEgress: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2SecurityGroupIpPermission)),
        ),
      }).annotate({ identifier: "AwsEc2SecurityGroupDetails" }),
  );

export type AwsEc2SecurityGroupDetails = {
  readonly GroupName?: typeof Schema_String.Type;
  readonly GroupId?: typeof Schema_String.Type;
  readonly OwnerId?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly IpPermissions?: ReadonlyArray<AwsEc2SecurityGroupIpPermission>;
  readonly IpPermissionsEgress?: ReadonlyArray<AwsEc2SecurityGroupIpPermission>;
};

export const AwsEc2NetworkAclDetails: Schema_Codec<AwsEc2NetworkAclDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2NetworkAclDetails> =>
      Schema_Struct({
        IsDefault: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        NetworkAclId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OwnerId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Associations: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2NetworkAclAssociation)),
        ),
        Entries: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2NetworkAclEntry)),
        ),
      }).annotate({ identifier: "AwsEc2NetworkAclDetails" }),
  );

export type AwsEc2NetworkAclDetails = {
  readonly IsDefault?: typeof Schema_Boolean.Type;
  readonly NetworkAclId?: typeof Schema_String.Type;
  readonly OwnerId?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly Associations?: ReadonlyArray<AwsEc2NetworkAclAssociation>;
  readonly Entries?: ReadonlyArray<AwsEc2NetworkAclEntry>;
};

export const AwsElasticsearchDomainDetails: Schema_Codec<AwsElasticsearchDomainDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsElasticsearchDomainDetails> =>
      Schema_Struct({
        AccessPolicies: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainEndpointOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainDomainEndpointOptions),
        ),
        DomainId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Endpoint: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Endpoints: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        ElasticsearchVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ElasticsearchClusterConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainElasticsearchClusterConfigDetails,
          ),
        ),
        EncryptionAtRestOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainEncryptionAtRestOptions),
        ),
        LogPublishingOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainLogPublishingOptions),
        ),
        NodeToNodeEncryptionOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainNodeToNodeEncryptionOptions,
          ),
        ),
        ServiceSoftwareOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainServiceSoftwareOptions),
        ),
        VPCOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainVPCOptions),
        ),
      }).annotate({ identifier: "AwsElasticsearchDomainDetails" }),
  );

export type AwsElasticsearchDomainDetails = {
  readonly AccessPolicies?: typeof Schema_String.Type;
  readonly DomainEndpointOptions?: AwsElasticsearchDomainDomainEndpointOptions;
  readonly DomainId?: typeof Schema_String.Type;
  readonly DomainName?: typeof Schema_String.Type;
  readonly Endpoint?: typeof Schema_String.Type;
  readonly Endpoints?: FieldMap;
  readonly ElasticsearchVersion?: typeof Schema_String.Type;
  readonly ElasticsearchClusterConfig?: AwsElasticsearchDomainElasticsearchClusterConfigDetails;
  readonly EncryptionAtRestOptions?: AwsElasticsearchDomainEncryptionAtRestOptions;
  readonly LogPublishingOptions?: AwsElasticsearchDomainLogPublishingOptions;
  readonly NodeToNodeEncryptionOptions?: AwsElasticsearchDomainNodeToNodeEncryptionOptions;
  readonly ServiceSoftwareOptions?: AwsElasticsearchDomainServiceSoftwareOptions;
  readonly VPCOptions?: AwsElasticsearchDomainVPCOptions;
};

export const AwsIamAccessKeyDetails: Schema_Codec<AwsIamAccessKeyDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsIamAccessKeyDetails> =>
      Schema_Struct({
        UserName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(AwsIamAccessKeyStatus),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrincipalId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrincipalType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrincipalName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AccessKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SessionContext: Schema_optionalKey(
          optionalRestJsonMember(AwsIamAccessKeySessionContext),
        ),
      }).annotate({ identifier: "AwsIamAccessKeyDetails" }),
  );

export type AwsIamAccessKeyDetails = {
  readonly UserName?: typeof Schema_String.Type;
  readonly Status?: AwsIamAccessKeyStatus;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly PrincipalId?: typeof Schema_String.Type;
  readonly PrincipalType?: typeof Schema_String.Type;
  readonly PrincipalName?: typeof Schema_String.Type;
  readonly AccountId?: typeof Schema_String.Type;
  readonly AccessKeyId?: typeof Schema_String.Type;
  readonly SessionContext?: AwsIamAccessKeySessionContext;
};

export const AwsDynamoDbTableReplica: Schema_Codec<AwsDynamoDbTableReplica> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsDynamoDbTableReplica> =>
      Schema_Struct({
        GlobalSecondaryIndexes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsDynamoDbTableReplicaGlobalSecondaryIndex),
          ),
        ),
        KmsMasterKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProvisionedThroughputOverride: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableProvisionedThroughputOverride),
        ),
        RegionName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicaStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicaStatusDescription: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsDynamoDbTableReplica" }),
  );

export type AwsDynamoDbTableReplica = {
  readonly GlobalSecondaryIndexes?: ReadonlyArray<AwsDynamoDbTableReplicaGlobalSecondaryIndex>;
  readonly KmsMasterKeyId?: typeof Schema_String.Type;
  readonly ProvisionedThroughputOverride?: AwsDynamoDbTableProvisionedThroughputOverride;
  readonly RegionName?: typeof Schema_String.Type;
  readonly ReplicaStatus?: typeof Schema_String.Type;
  readonly ReplicaStatusDescription?: typeof Schema_String.Type;
};

export const AwsSsmPatchComplianceDetails: Schema_Codec<AwsSsmPatchComplianceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsSsmPatchComplianceDetails> =>
      Schema_Struct({
        Patch: Schema_optionalKey(optionalRestJsonMember(AwsSsmPatch)),
      }).annotate({ identifier: "AwsSsmPatchComplianceDetails" }),
  );

export type AwsSsmPatchComplianceDetails = {
  readonly Patch?: AwsSsmPatch;
};

export const AwsCertificateManagerCertificateRenewalSummary: Schema_Codec<AwsCertificateManagerCertificateRenewalSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCertificateManagerCertificateRenewalSummary> =>
      Schema_Struct({
        DomainValidationOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsCertificateManagerCertificateDomainValidationOption,
            ),
          ),
        ),
        RenewalStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RenewalStatusReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsCertificateManagerCertificateRenewalSummary",
      }),
  );

export type AwsCertificateManagerCertificateRenewalSummary = {
  readonly DomainValidationOptions?: ReadonlyArray<AwsCertificateManagerCertificateDomainValidationOption>;
  readonly RenewalStatus?: typeof Schema_String.Type;
  readonly RenewalStatusReason?: typeof Schema_String.Type;
  readonly UpdatedAt?: typeof Schema_String.Type;
};

export const AwsRedshiftClusterDetails: Schema_Codec<AwsRedshiftClusterDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRedshiftClusterDetails> =>
      Schema_Struct({
        AllowVersionUpgrade: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AutomatedSnapshotRetentionPeriod: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AvailabilityZone: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterAvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterCreateTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterNodes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRedshiftClusterClusterNode)),
        ),
        ClusterParameterGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterClusterParameterGroup),
          ),
        ),
        ClusterPublicKey: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterRevisionNumber: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterSecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterClusterSecurityGroup),
          ),
        ),
        ClusterSnapshotCopyStatus: Schema_optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterClusterSnapshotCopyStatus),
        ),
        ClusterStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterSubnetGroupName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeferredMaintenanceWindows: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterDeferredMaintenanceWindow),
          ),
        ),
        ElasticIpStatus: Schema_optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterElasticIpStatus),
        ),
        ElasticResizeNumberOfNodeOptions: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Endpoint: Schema_optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterEndpoint),
        ),
        EnhancedVpcRouting: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ExpectedNextSnapshotScheduleTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ExpectedNextSnapshotScheduleTimeStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HsmStatus: Schema_optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterHsmStatus),
        ),
        IamRoles: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRedshiftClusterIamRole)),
        ),
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MaintenanceTrackName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ManualSnapshotRetentionPeriod: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MasterUsername: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NextMaintenanceWindowStartTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NodeType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NumberOfNodes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PendingActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        PendingModifiedValues: Schema_optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterPendingModifiedValues),
        ),
        PreferredMaintenanceWindow: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PubliclyAccessible: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ResizeInfo: Schema_optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterResizeInfo),
        ),
        RestoreStatus: Schema_optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterRestoreStatus),
        ),
        SnapshotScheduleIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SnapshotScheduleState: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcSecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterVpcSecurityGroup),
          ),
        ),
        LoggingStatus: Schema_optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterLoggingStatus),
        ),
      }).annotate({ identifier: "AwsRedshiftClusterDetails" }),
  );

export type AwsRedshiftClusterDetails = {
  readonly AllowVersionUpgrade?: typeof Schema_Boolean.Type;
  readonly AutomatedSnapshotRetentionPeriod?: typeof Schema_Number.Type;
  readonly AvailabilityZone?: typeof Schema_String.Type;
  readonly ClusterAvailabilityStatus?: typeof Schema_String.Type;
  readonly ClusterCreateTime?: typeof Schema_String.Type;
  readonly ClusterIdentifier?: typeof Schema_String.Type;
  readonly ClusterNodes?: ReadonlyArray<AwsRedshiftClusterClusterNode>;
  readonly ClusterParameterGroups?: ReadonlyArray<AwsRedshiftClusterClusterParameterGroup>;
  readonly ClusterPublicKey?: typeof Schema_String.Type;
  readonly ClusterRevisionNumber?: typeof Schema_String.Type;
  readonly ClusterSecurityGroups?: ReadonlyArray<AwsRedshiftClusterClusterSecurityGroup>;
  readonly ClusterSnapshotCopyStatus?: AwsRedshiftClusterClusterSnapshotCopyStatus;
  readonly ClusterStatus?: typeof Schema_String.Type;
  readonly ClusterSubnetGroupName?: typeof Schema_String.Type;
  readonly ClusterVersion?: typeof Schema_String.Type;
  readonly DBName?: typeof Schema_String.Type;
  readonly DeferredMaintenanceWindows?: ReadonlyArray<AwsRedshiftClusterDeferredMaintenanceWindow>;
  readonly ElasticIpStatus?: AwsRedshiftClusterElasticIpStatus;
  readonly ElasticResizeNumberOfNodeOptions?: typeof Schema_String.Type;
  readonly Encrypted?: typeof Schema_Boolean.Type;
  readonly Endpoint?: AwsRedshiftClusterEndpoint;
  readonly EnhancedVpcRouting?: typeof Schema_Boolean.Type;
  readonly ExpectedNextSnapshotScheduleTime?: typeof Schema_String.Type;
  readonly ExpectedNextSnapshotScheduleTimeStatus?: typeof Schema_String.Type;
  readonly HsmStatus?: AwsRedshiftClusterHsmStatus;
  readonly IamRoles?: ReadonlyArray<AwsRedshiftClusterIamRole>;
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly MaintenanceTrackName?: typeof Schema_String.Type;
  readonly ManualSnapshotRetentionPeriod?: typeof Schema_Number.Type;
  readonly MasterUsername?: typeof Schema_String.Type;
  readonly NextMaintenanceWindowStartTime?: typeof Schema_String.Type;
  readonly NodeType?: typeof Schema_String.Type;
  readonly NumberOfNodes?: typeof Schema_Number.Type;
  readonly PendingActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly PendingModifiedValues?: AwsRedshiftClusterPendingModifiedValues;
  readonly PreferredMaintenanceWindow?: typeof Schema_String.Type;
  readonly PubliclyAccessible?: typeof Schema_Boolean.Type;
  readonly ResizeInfo?: AwsRedshiftClusterResizeInfo;
  readonly RestoreStatus?: AwsRedshiftClusterRestoreStatus;
  readonly SnapshotScheduleIdentifier?: typeof Schema_String.Type;
  readonly SnapshotScheduleState?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly VpcSecurityGroups?: ReadonlyArray<AwsRedshiftClusterVpcSecurityGroup>;
  readonly LoggingStatus?: AwsRedshiftClusterLoggingStatus;
};

export const AwsElbLoadBalancerDetails: Schema_Codec<AwsElbLoadBalancerDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsElbLoadBalancerDetails> =>
      Schema_Struct({
        AvailabilityZones: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        BackendServerDescriptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsElbLoadBalancerBackendServerDescription),
          ),
        ),
        CanonicalHostedZoneName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CanonicalHostedZoneNameID: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DnsName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HealthCheck: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerHealthCheck),
        ),
        Instances: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsElbLoadBalancerInstance)),
        ),
        ListenerDescriptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsElbLoadBalancerListenerDescription),
          ),
        ),
        LoadBalancerAttributes: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerAttributes),
        ),
        LoadBalancerName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Policies: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerPolicies),
        ),
        Scheme: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SourceSecurityGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerSourceSecurityGroup),
        ),
        Subnets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsElbLoadBalancerDetails" }),
  );

export type AwsElbLoadBalancerDetails = {
  readonly AvailabilityZones?: ReadonlyArray<typeof Schema_String.Type>;
  readonly BackendServerDescriptions?: ReadonlyArray<AwsElbLoadBalancerBackendServerDescription>;
  readonly CanonicalHostedZoneName?: typeof Schema_String.Type;
  readonly CanonicalHostedZoneNameID?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_String.Type;
  readonly DnsName?: typeof Schema_String.Type;
  readonly HealthCheck?: AwsElbLoadBalancerHealthCheck;
  readonly Instances?: ReadonlyArray<AwsElbLoadBalancerInstance>;
  readonly ListenerDescriptions?: ReadonlyArray<AwsElbLoadBalancerListenerDescription>;
  readonly LoadBalancerAttributes?: AwsElbLoadBalancerAttributes;
  readonly LoadBalancerName?: typeof Schema_String.Type;
  readonly Policies?: AwsElbLoadBalancerPolicies;
  readonly Scheme?: typeof Schema_String.Type;
  readonly SecurityGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SourceSecurityGroup?: AwsElbLoadBalancerSourceSecurityGroup;
  readonly Subnets?: ReadonlyArray<typeof Schema_String.Type>;
  readonly VpcId?: typeof Schema_String.Type;
};

export const AwsIamRoleDetails: Schema_Codec<AwsIamRoleDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsIamRoleDetails> =>
      Schema_Struct({
        AssumeRolePolicyDocument: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(131072),
              schemaPattern_8,
            ),
          ),
        ),
        AttachedManagedPolicies: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamAttachedManagedPolicy)),
        ),
        CreateDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceProfileList: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamInstanceProfile)),
        ),
        PermissionsBoundary: Schema_optionalKey(
          optionalRestJsonMember(AwsIamPermissionsBoundary),
        ),
        RoleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RoleName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RolePolicyList: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamRolePolicy)),
        ),
        MaxSessionDuration: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Path: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsIamRoleDetails" }),
  );

export type AwsIamRoleDetails = {
  readonly AssumeRolePolicyDocument?: typeof Schema_String.Type;
  readonly AttachedManagedPolicies?: ReadonlyArray<AwsIamAttachedManagedPolicy>;
  readonly CreateDate?: typeof Schema_String.Type;
  readonly InstanceProfileList?: ReadonlyArray<AwsIamInstanceProfile>;
  readonly PermissionsBoundary?: AwsIamPermissionsBoundary;
  readonly RoleId?: typeof Schema_String.Type;
  readonly RoleName?: typeof Schema_String.Type;
  readonly RolePolicyList?: ReadonlyArray<AwsIamRolePolicy>;
  readonly MaxSessionDuration?: typeof Schema_Number.Type;
  readonly Path?: typeof Schema_String.Type;
};

export const AwsLambdaFunctionDetails: Schema_Codec<AwsLambdaFunctionDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsLambdaFunctionDetails> =>
      Schema_Struct({
        Code: Schema_optionalKey(optionalRestJsonMember(AwsLambdaFunctionCode)),
        CodeSha256: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeadLetterConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionDeadLetterConfig),
        ),
        Environment: Schema_optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionEnvironment),
        ),
        FunctionName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Handler: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastModified: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Layers: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsLambdaFunctionLayer)),
        ),
        MasterArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MemorySize: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RevisionId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Role: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Runtime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Timeout: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        TracingConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionTracingConfig),
        ),
        VpcConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionVpcConfig),
        ),
        Version: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Architectures: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        PackageType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsLambdaFunctionDetails" }),
  );

export type AwsLambdaFunctionDetails = {
  readonly Code?: AwsLambdaFunctionCode;
  readonly CodeSha256?: typeof Schema_String.Type;
  readonly DeadLetterConfig?: AwsLambdaFunctionDeadLetterConfig;
  readonly Environment?: AwsLambdaFunctionEnvironment;
  readonly FunctionName?: typeof Schema_String.Type;
  readonly Handler?: typeof Schema_String.Type;
  readonly KmsKeyArn?: typeof Schema_String.Type;
  readonly LastModified?: typeof Schema_String.Type;
  readonly Layers?: ReadonlyArray<AwsLambdaFunctionLayer>;
  readonly MasterArn?: typeof Schema_String.Type;
  readonly MemorySize?: typeof Schema_Number.Type;
  readonly RevisionId?: typeof Schema_String.Type;
  readonly Role?: typeof Schema_String.Type;
  readonly Runtime?: typeof Schema_String.Type;
  readonly Timeout?: typeof Schema_Number.Type;
  readonly TracingConfig?: AwsLambdaFunctionTracingConfig;
  readonly VpcConfig?: AwsLambdaFunctionVpcConfig;
  readonly Version?: typeof Schema_String.Type;
  readonly Architectures?: ReadonlyArray<typeof Schema_String.Type>;
  readonly PackageType?: typeof Schema_String.Type;
};

export const AwsWafWebAclDetails: Schema_Codec<AwsWafWebAclDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafWebAclDetails> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DefaultAction: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafWebAclRule)),
        ),
        WebAclId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsWafWebAclDetails" }),
  );

export type AwsWafWebAclDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly DefaultAction?: typeof Schema_String.Type;
  readonly Rules?: ReadonlyArray<AwsWafWebAclRule>;
  readonly WebAclId?: typeof Schema_String.Type;
};

export const AwsEcsServiceDetails: Schema_Codec<AwsEcsServiceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsServiceDetails> =>
      Schema_Struct({
        CapacityProviderStrategy: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServiceCapacityProviderStrategyDetails),
          ),
        ),
        Cluster: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeploymentConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsServiceDeploymentConfigurationDetails),
        ),
        DeploymentController: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsServiceDeploymentControllerDetails),
        ),
        DesiredCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        EnableEcsManagedTags: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        EnableExecuteCommand: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        HealthCheckGracePeriodSeconds: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        LaunchType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LoadBalancers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServiceLoadBalancersDetails),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsServiceNetworkConfigurationDetails),
        ),
        PlacementConstraints: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServicePlacementConstraintsDetails),
          ),
        ),
        PlacementStrategies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServicePlacementStrategiesDetails),
          ),
        ),
        PlatformVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PropagateTags: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Role: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SchedulingStrategy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceRegistries: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServiceServiceRegistriesDetails),
          ),
        ),
        TaskDefinition: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEcsServiceDetails" }),
  );

export type AwsEcsServiceDetails = {
  readonly CapacityProviderStrategy?: ReadonlyArray<AwsEcsServiceCapacityProviderStrategyDetails>;
  readonly Cluster?: typeof Schema_String.Type;
  readonly DeploymentConfiguration?: AwsEcsServiceDeploymentConfigurationDetails;
  readonly DeploymentController?: AwsEcsServiceDeploymentControllerDetails;
  readonly DesiredCount?: typeof Schema_Number.Type;
  readonly EnableEcsManagedTags?: typeof Schema_Boolean.Type;
  readonly EnableExecuteCommand?: typeof Schema_Boolean.Type;
  readonly HealthCheckGracePeriodSeconds?: typeof Schema_Number.Type;
  readonly LaunchType?: typeof Schema_String.Type;
  readonly LoadBalancers?: ReadonlyArray<AwsEcsServiceLoadBalancersDetails>;
  readonly Name?: typeof Schema_String.Type;
  readonly NetworkConfiguration?: AwsEcsServiceNetworkConfigurationDetails;
  readonly PlacementConstraints?: ReadonlyArray<AwsEcsServicePlacementConstraintsDetails>;
  readonly PlacementStrategies?: ReadonlyArray<AwsEcsServicePlacementStrategiesDetails>;
  readonly PlatformVersion?: typeof Schema_String.Type;
  readonly PropagateTags?: typeof Schema_String.Type;
  readonly Role?: typeof Schema_String.Type;
  readonly SchedulingStrategy?: typeof Schema_String.Type;
  readonly ServiceArn?: typeof Schema_String.Type;
  readonly ServiceName?: typeof Schema_String.Type;
  readonly ServiceRegistries?: ReadonlyArray<AwsEcsServiceServiceRegistriesDetails>;
  readonly TaskDefinition?: typeof Schema_String.Type;
};

export const AwsAutoScalingLaunchConfigurationDetails: Schema_Codec<AwsAutoScalingLaunchConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAutoScalingLaunchConfigurationDetails> =>
      Schema_Struct({
        AssociatePublicIpAddress: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        BlockDeviceMappings: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails,
            ),
          ),
        ),
        ClassicLinkVpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClassicLinkVpcSecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EbsOptimized: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        IamInstanceProfile: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceMonitoring: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails,
          ),
        ),
        InstanceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KernelId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LaunchConfigurationName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PlacementTenancy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RamdiskId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SpotPrice: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UserData: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MetadataOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingLaunchConfigurationMetadataOptions,
          ),
        ),
      }).annotate({ identifier: "AwsAutoScalingLaunchConfigurationDetails" }),
  );

export type AwsAutoScalingLaunchConfigurationDetails = {
  readonly AssociatePublicIpAddress?: typeof Schema_Boolean.Type;
  readonly BlockDeviceMappings?: ReadonlyArray<AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails>;
  readonly ClassicLinkVpcId?: typeof Schema_String.Type;
  readonly ClassicLinkVpcSecurityGroups?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly CreatedTime?: typeof Schema_String.Type;
  readonly EbsOptimized?: typeof Schema_Boolean.Type;
  readonly IamInstanceProfile?: typeof Schema_String.Type;
  readonly ImageId?: typeof Schema_String.Type;
  readonly InstanceMonitoring?: AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails;
  readonly InstanceType?: typeof Schema_String.Type;
  readonly KernelId?: typeof Schema_String.Type;
  readonly KeyName?: typeof Schema_String.Type;
  readonly LaunchConfigurationName?: typeof Schema_String.Type;
  readonly PlacementTenancy?: typeof Schema_String.Type;
  readonly RamdiskId?: typeof Schema_String.Type;
  readonly SecurityGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SpotPrice?: typeof Schema_String.Type;
  readonly UserData?: typeof Schema_String.Type;
  readonly MetadataOptions?: AwsAutoScalingLaunchConfigurationMetadataOptions;
};

export const AwsEc2VpnConnectionDetails: Schema_Codec<AwsEc2VpnConnectionDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2VpnConnectionDetails> =>
      Schema_Struct({
        VpnConnectionId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        State: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CustomerGatewayId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CustomerGatewayConfiguration: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpnGatewayId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Category: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VgwTelemetry: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2VpnConnectionVgwTelemetryDetails),
          ),
        ),
        Options: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2VpnConnectionOptionsDetails),
        ),
        Routes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2VpnConnectionRoutesDetails),
          ),
        ),
        TransitGatewayId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEc2VpnConnectionDetails" }),
  );

export type AwsEc2VpnConnectionDetails = {
  readonly VpnConnectionId?: typeof Schema_String.Type;
  readonly State?: typeof Schema_String.Type;
  readonly CustomerGatewayId?: typeof Schema_String.Type;
  readonly CustomerGatewayConfiguration?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly VpnGatewayId?: typeof Schema_String.Type;
  readonly Category?: typeof Schema_String.Type;
  readonly VgwTelemetry?: ReadonlyArray<AwsEc2VpnConnectionVgwTelemetryDetails>;
  readonly Options?: AwsEc2VpnConnectionOptionsDetails;
  readonly Routes?: ReadonlyArray<AwsEc2VpnConnectionRoutesDetails>;
  readonly TransitGatewayId?: typeof Schema_String.Type;
};

export const AwsOpenSearchServiceDomainDetails: Schema_Codec<AwsOpenSearchServiceDomainDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsOpenSearchServiceDomainDetails> =>
      Schema_Struct({
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AccessPolicies: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainEndpoint: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EncryptionAtRestOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetails,
          ),
        ),
        NodeToNodeEncryptionOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails,
          ),
        ),
        ServiceSoftwareOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails,
          ),
        ),
        ClusterConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainClusterConfigDetails,
          ),
        ),
        DomainEndpointOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainDomainEndpointOptionsDetails,
          ),
        ),
        VpcOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsOpenSearchServiceDomainVpcOptionsDetails),
        ),
        LogPublishingOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainLogPublishingOptionsDetails,
          ),
        ),
        DomainEndpoints: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        AdvancedSecurityOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails,
          ),
        ),
      }).annotate({ identifier: "AwsOpenSearchServiceDomainDetails" }),
  );

export type AwsOpenSearchServiceDomainDetails = {
  readonly Arn?: typeof Schema_String.Type;
  readonly AccessPolicies?: typeof Schema_String.Type;
  readonly DomainName?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly DomainEndpoint?: typeof Schema_String.Type;
  readonly EngineVersion?: typeof Schema_String.Type;
  readonly EncryptionAtRestOptions?: AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetails;
  readonly NodeToNodeEncryptionOptions?: AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails;
  readonly ServiceSoftwareOptions?: AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails;
  readonly ClusterConfig?: AwsOpenSearchServiceDomainClusterConfigDetails;
  readonly DomainEndpointOptions?: AwsOpenSearchServiceDomainDomainEndpointOptionsDetails;
  readonly VpcOptions?: AwsOpenSearchServiceDomainVpcOptionsDetails;
  readonly LogPublishingOptions?: AwsOpenSearchServiceDomainLogPublishingOptionsDetails;
  readonly DomainEndpoints?: FieldMap;
  readonly AdvancedSecurityOptions?: AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails;
};

export const AwsEksClusterDetails: Schema_Codec<AwsEksClusterDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEksClusterDetails> =>
      Schema_Struct({
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CertificateAuthorityData: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Endpoint: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourcesVpcConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsEksClusterResourcesVpcConfigDetails),
        ),
        RoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Version: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Logging: Schema_optionalKey(
          optionalRestJsonMember(AwsEksClusterLoggingDetails),
        ),
      }).annotate({ identifier: "AwsEksClusterDetails" }),
  );

export type AwsEksClusterDetails = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CertificateAuthorityData?: typeof Schema_String.Type;
  readonly ClusterStatus?: typeof Schema_String.Type;
  readonly Endpoint?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly ResourcesVpcConfig?: AwsEksClusterResourcesVpcConfigDetails;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_String.Type;
  readonly Logging?: AwsEksClusterLoggingDetails;
};

export const AwsEfsAccessPointDetails: Schema_Codec<AwsEfsAccessPointDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEfsAccessPointDetails> =>
      Schema_Struct({
        AccessPointId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientToken: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FileSystemId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PosixUser: Schema_optionalKey(
          optionalRestJsonMember(AwsEfsAccessPointPosixUserDetails),
        ),
        RootDirectory: Schema_optionalKey(
          optionalRestJsonMember(AwsEfsAccessPointRootDirectoryDetails),
        ),
      }).annotate({ identifier: "AwsEfsAccessPointDetails" }),
  );

export type AwsEfsAccessPointDetails = {
  readonly AccessPointId?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly ClientToken?: typeof Schema_String.Type;
  readonly FileSystemId?: typeof Schema_String.Type;
  readonly PosixUser?: AwsEfsAccessPointPosixUserDetails;
  readonly RootDirectory?: AwsEfsAccessPointRootDirectoryDetails;
};

export const AwsEc2VpcPeeringConnectionDetails: Schema_Codec<AwsEc2VpcPeeringConnectionDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2VpcPeeringConnectionDetails> =>
      Schema_Struct({
        AccepterVpcInfo: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2VpcPeeringConnectionVpcInfoDetails),
        ),
        ExpirationTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RequesterVpcInfo: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2VpcPeeringConnectionVpcInfoDetails),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2VpcPeeringConnectionStatusDetails),
        ),
        VpcPeeringConnectionId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEc2VpcPeeringConnectionDetails" }),
  );

export type AwsEc2VpcPeeringConnectionDetails = {
  readonly AccepterVpcInfo?: AwsEc2VpcPeeringConnectionVpcInfoDetails;
  readonly ExpirationTime?: typeof Schema_String.Type;
  readonly RequesterVpcInfo?: AwsEc2VpcPeeringConnectionVpcInfoDetails;
  readonly Status?: AwsEc2VpcPeeringConnectionStatusDetails;
  readonly VpcPeeringConnectionId?: typeof Schema_String.Type;
};

export const AwsWafRegionalRuleGroupDetails: Schema_Codec<AwsWafRegionalRuleGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRegionalRuleGroupDetails> =>
      Schema_Struct({
        MetricName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroupId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsWafRegionalRuleGroupRulesDetails),
          ),
        ),
      }).annotate({ identifier: "AwsWafRegionalRuleGroupDetails" }),
  );

export type AwsWafRegionalRuleGroupDetails = {
  readonly MetricName?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly RuleGroupId?: typeof Schema_String.Type;
  readonly Rules?: ReadonlyArray<AwsWafRegionalRuleGroupRulesDetails>;
};

export const AwsWafRegionalWebAclDetails: Schema_Codec<AwsWafRegionalWebAclDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRegionalWebAclDetails> =>
      Schema_Struct({
        DefaultAction: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MetricName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RulesList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsWafRegionalWebAclRulesListDetails),
          ),
        ),
        WebAclId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsWafRegionalWebAclDetails" }),
  );

export type AwsWafRegionalWebAclDetails = {
  readonly DefaultAction?: typeof Schema_String.Type;
  readonly MetricName?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly RulesList?: ReadonlyArray<AwsWafRegionalWebAclRulesListDetails>;
  readonly WebAclId?: typeof Schema_String.Type;
};

export const AwsWafRuleGroupDetails: Schema_Codec<AwsWafRuleGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafRuleGroupDetails> =>
      Schema_Struct({
        MetricName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroupId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafRuleGroupRulesDetails)),
        ),
      }).annotate({ identifier: "AwsWafRuleGroupDetails" }),
  );

export type AwsWafRuleGroupDetails = {
  readonly MetricName?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly RuleGroupId?: typeof Schema_String.Type;
  readonly Rules?: ReadonlyArray<AwsWafRuleGroupRulesDetails>;
};

export const AwsEcsTaskDetails: Schema_Codec<AwsEcsTaskDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDetails> =>
      Schema_Struct({
        ClusterArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TaskDefinitionArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Version: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StartedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StartedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Group: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Volumes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEcsTaskVolumeDetails)),
        ),
        Containers: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEcsContainerDetails)),
        ),
      }).annotate({ identifier: "AwsEcsTaskDetails" }),
  );

export type AwsEcsTaskDetails = {
  readonly ClusterArn?: typeof Schema_String.Type;
  readonly TaskDefinitionArn?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly StartedAt?: typeof Schema_String.Type;
  readonly StartedBy?: typeof Schema_String.Type;
  readonly Group?: typeof Schema_String.Type;
  readonly Volumes?: ReadonlyArray<AwsEcsTaskVolumeDetails>;
  readonly Containers?: ReadonlyArray<AwsEcsContainerDetails>;
};

export const AwsEc2RouteTableDetails: Schema_Codec<AwsEc2RouteTableDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2RouteTableDetails> =>
      Schema_Struct({
        AssociationSet: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AssociationSetDetails)),
        ),
        OwnerId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PropagatingVgwSet: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PropagatingVgwSetDetails)),
        ),
        RouteTableId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RouteSet: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(RouteSetDetails)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEc2RouteTableDetails" }),
  );

export type AwsEc2RouteTableDetails = {
  readonly AssociationSet?: ReadonlyArray<AssociationSetDetails>;
  readonly OwnerId?: typeof Schema_String.Type;
  readonly PropagatingVgwSet?: ReadonlyArray<PropagatingVgwSetDetails>;
  readonly RouteTableId?: typeof Schema_String.Type;
  readonly RouteSet?: ReadonlyArray<RouteSetDetails>;
  readonly VpcId?: typeof Schema_String.Type;
};

export const AwsAmazonMqBrokerDetails: Schema_Codec<AwsAmazonMqBrokerDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAmazonMqBrokerDetails> =>
      Schema_Struct({
        AuthenticationStrategy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AutoMinorVersionUpgrade: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        BrokerArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BrokerName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeploymentMode: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EncryptionOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsAmazonMqBrokerEncryptionOptionsDetails),
        ),
        EngineType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HostInstanceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BrokerId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LdapServerMetadata: Schema_optionalKey(
          optionalRestJsonMember(AwsAmazonMqBrokerLdapServerMetadataDetails),
        ),
        Logs: Schema_optionalKey(
          optionalRestJsonMember(AwsAmazonMqBrokerLogsDetails),
        ),
        MaintenanceWindowStartTime: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAmazonMqBrokerMaintenanceWindowStartTimeDetails,
          ),
        ),
        PubliclyAccessible: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        SecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        StorageType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetIds: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Users: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsAmazonMqBrokerUsersDetails)),
        ),
      }).annotate({ identifier: "AwsAmazonMqBrokerDetails" }),
  );

export type AwsAmazonMqBrokerDetails = {
  readonly AuthenticationStrategy?: typeof Schema_String.Type;
  readonly AutoMinorVersionUpgrade?: typeof Schema_Boolean.Type;
  readonly BrokerArn?: typeof Schema_String.Type;
  readonly BrokerName?: typeof Schema_String.Type;
  readonly DeploymentMode?: typeof Schema_String.Type;
  readonly EncryptionOptions?: AwsAmazonMqBrokerEncryptionOptionsDetails;
  readonly EngineType?: typeof Schema_String.Type;
  readonly EngineVersion?: typeof Schema_String.Type;
  readonly HostInstanceType?: typeof Schema_String.Type;
  readonly BrokerId?: typeof Schema_String.Type;
  readonly LdapServerMetadata?: AwsAmazonMqBrokerLdapServerMetadataDetails;
  readonly Logs?: AwsAmazonMqBrokerLogsDetails;
  readonly MaintenanceWindowStartTime?: AwsAmazonMqBrokerMaintenanceWindowStartTimeDetails;
  readonly PubliclyAccessible?: typeof Schema_Boolean.Type;
  readonly SecurityGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly StorageType?: typeof Schema_String.Type;
  readonly SubnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Users?: ReadonlyArray<AwsAmazonMqBrokerUsersDetails>;
};

export const AwsRoute53HostedZoneDetails: Schema_Codec<AwsRoute53HostedZoneDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRoute53HostedZoneDetails> =>
      Schema_Struct({
        HostedZone: Schema_optionalKey(
          optionalRestJsonMember(AwsRoute53HostedZoneObjectDetails),
        ),
        Vpcs: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRoute53HostedZoneVpcDetails)),
        ),
        NameServers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        QueryLoggingConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsRoute53QueryLoggingConfigDetails),
        ),
      }).annotate({ identifier: "AwsRoute53HostedZoneDetails" }),
  );

export type AwsRoute53HostedZoneDetails = {
  readonly HostedZone?: AwsRoute53HostedZoneObjectDetails;
  readonly Vpcs?: ReadonlyArray<AwsRoute53HostedZoneVpcDetails>;
  readonly NameServers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly QueryLoggingConfig?: AwsRoute53QueryLoggingConfigDetails;
};

export const AwsEc2ClientVpnEndpointDetails: Schema_Codec<AwsEc2ClientVpnEndpointDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2ClientVpnEndpointDetails> =>
      Schema_Struct({
        ClientVpnEndpointId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientCidrBlock: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DnsServer: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SplitTunnel: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        TransportProtocol: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpnPort: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ServerCertificateArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AuthenticationOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2ClientVpnEndpointAuthenticationOptionsDetails),
          ),
        ),
        ConnectionLogOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointConnectionLogOptionsDetails,
          ),
        ),
        SecurityGroupIdSet: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SelfServicePortalUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientConnectOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointClientConnectOptionsDetails,
          ),
        ),
        SessionTimeoutHours: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ClientLoginBannerOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointClientLoginBannerOptionsDetails,
          ),
        ),
      }).annotate({ identifier: "AwsEc2ClientVpnEndpointDetails" }),
  );

export type AwsEc2ClientVpnEndpointDetails = {
  readonly ClientVpnEndpointId?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ClientCidrBlock?: typeof Schema_String.Type;
  readonly DnsServer?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SplitTunnel?: typeof Schema_Boolean.Type;
  readonly TransportProtocol?: typeof Schema_String.Type;
  readonly VpnPort?: typeof Schema_Number.Type;
  readonly ServerCertificateArn?: typeof Schema_String.Type;
  readonly AuthenticationOptions?: ReadonlyArray<AwsEc2ClientVpnEndpointAuthenticationOptionsDetails>;
  readonly ConnectionLogOptions?: AwsEc2ClientVpnEndpointConnectionLogOptionsDetails;
  readonly SecurityGroupIdSet?: ReadonlyArray<typeof Schema_String.Type>;
  readonly VpcId?: typeof Schema_String.Type;
  readonly SelfServicePortalUrl?: typeof Schema_String.Type;
  readonly ClientConnectOptions?: AwsEc2ClientVpnEndpointClientConnectOptionsDetails;
  readonly SessionTimeoutHours?: typeof Schema_Number.Type;
  readonly ClientLoginBannerOptions?: AwsEc2ClientVpnEndpointClientLoginBannerOptionsDetails;
};

export const Actor: Schema_Codec<Actor> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Actor> =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      User: Schema_optionalKey(optionalRestJsonMember(ActorUser)),
      Session: Schema_optionalKey(optionalRestJsonMember(ActorSession)),
    }).annotate({ identifier: "Actor" }),
);

export type Actor = {
  readonly Id?: typeof Schema_String.Type;
  readonly User?: ActorUser;
  readonly Session?: ActorSession;
};

export const NetworkEndpoint: Schema_Codec<NetworkEndpoint> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NetworkEndpoint> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ip: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Domain: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Port: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Location: Schema_optionalKey(
          optionalRestJsonMember(NetworkGeoLocation),
        ),
        AutonomousSystem: Schema_optionalKey(
          optionalRestJsonMember(NetworkAutonomousSystem),
        ),
        Connection: Schema_optionalKey(
          optionalRestJsonMember(NetworkConnection),
        ),
      }).annotate({ identifier: "NetworkEndpoint" }),
  );

export type NetworkEndpoint = {
  readonly Id?: typeof Schema_String.Type;
  readonly Ip?: typeof Schema_String.Type;
  readonly Domain?: typeof Schema_String.Type;
  readonly Port?: typeof Schema_Number.Type;
  readonly Location?: NetworkGeoLocation;
  readonly AutonomousSystem?: NetworkAutonomousSystem;
  readonly Connection?: NetworkConnection;
};

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails: Schema_Codec<AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails> =>
      Schema_Struct({
        InstancesDistribution: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetails,
          ),
        ),
        LaunchTemplate: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails",
      }),
  );

export type AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails = {
  readonly InstancesDistribution?: AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetails;
  readonly LaunchTemplate?: AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails;
};

export const AwsS3BucketServerSideEncryptionConfiguration: Schema_Codec<AwsS3BucketServerSideEncryptionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketServerSideEncryptionConfiguration> =>
      Schema_Struct({
        Rules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsS3BucketServerSideEncryptionRule),
          ),
        ),
      }).annotate({
        identifier: "AwsS3BucketServerSideEncryptionConfiguration",
      }),
  );

export type AwsS3BucketServerSideEncryptionConfiguration = {
  readonly Rules?: ReadonlyArray<AwsS3BucketServerSideEncryptionRule>;
};

export const AwsS3BucketWebsiteConfiguration: Schema_Codec<AwsS3BucketWebsiteConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketWebsiteConfiguration> =>
      Schema_Struct({
        ErrorDocument: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IndexDocumentSuffix: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RedirectAllRequestsTo: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketWebsiteConfigurationRedirectTo),
        ),
        RoutingRules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsS3BucketWebsiteConfigurationRoutingRule),
          ),
        ),
      }).annotate({ identifier: "AwsS3BucketWebsiteConfiguration" }),
  );

export type AwsS3BucketWebsiteConfiguration = {
  readonly ErrorDocument?: typeof Schema_String.Type;
  readonly IndexDocumentSuffix?: typeof Schema_String.Type;
  readonly RedirectAllRequestsTo?: AwsS3BucketWebsiteConfigurationRedirectTo;
  readonly RoutingRules?: ReadonlyArray<AwsS3BucketWebsiteConfigurationRoutingRule>;
};

export const AwsS3BucketObjectLockConfiguration: Schema_Codec<AwsS3BucketObjectLockConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketObjectLockConfiguration> =>
      Schema_Struct({
        ObjectLockEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rule: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketObjectLockConfigurationRuleDetails),
        ),
      }).annotate({ identifier: "AwsS3BucketObjectLockConfiguration" }),
  );

export type AwsS3BucketObjectLockConfiguration = {
  readonly ObjectLockEnabled?: typeof Schema_String.Type;
  readonly Rule?: AwsS3BucketObjectLockConfigurationRuleDetails;
};

export const AwsRdsDbSubnetGroup: Schema_Codec<AwsRdsDbSubnetGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRdsDbSubnetGroup> =>
      Schema_Struct({
        DbSubnetGroupName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSubnetGroupDescription: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetGroupStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Subnets: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbSubnetGroupSubnet)),
        ),
        DbSubnetGroupArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsRdsDbSubnetGroup" }),
  );

export type AwsRdsDbSubnetGroup = {
  readonly DbSubnetGroupName?: typeof Schema_String.Type;
  readonly DbSubnetGroupDescription?: typeof Schema_String.Type;
  readonly VpcId?: typeof Schema_String.Type;
  readonly SubnetGroupStatus?: typeof Schema_String.Type;
  readonly Subnets?: ReadonlyArray<AwsRdsDbSubnetGroupSubnet>;
  readonly DbSubnetGroupArn?: typeof Schema_String.Type;
};

export const AwsEcsClusterConfigurationDetails: Schema_Codec<AwsEcsClusterConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsClusterConfigurationDetails> =>
      Schema_Struct({
        ExecuteCommandConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsClusterConfigurationExecuteCommandConfigurationDetails,
          ),
        ),
      }).annotate({ identifier: "AwsEcsClusterConfigurationDetails" }),
  );

export type AwsEcsClusterConfigurationDetails = {
  readonly ExecuteCommandConfiguration?: AwsEcsClusterConfigurationExecuteCommandConfigurationDetails;
};

export const AwsEcsTaskDefinitionContainerDefinitionsDetails: Schema_Codec<AwsEcsTaskDefinitionContainerDefinitionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDefinitionContainerDefinitionsDetails> =>
      Schema_Struct({
        Command: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Cpu: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DependsOn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetails,
            ),
          ),
        ),
        DisableNetworking: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DnsSearchDomains: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DnsServers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DockerLabels: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        DockerSecurityOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        EntryPoint: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Environment: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetails,
            ),
          ),
        ),
        EnvironmentFiles: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetails,
            ),
          ),
        ),
        Essential: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        ExtraHosts: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetails,
            ),
          ),
        ),
        FirelensConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails,
          ),
        ),
        HealthCheck: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetails,
          ),
        ),
        Hostname: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Image: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Interactive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Links: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        LinuxParameters: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails,
          ),
        ),
        LogConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails,
          ),
        ),
        Memory: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MemoryReservation: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MountPoints: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetails,
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PortMappings: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetails,
            ),
          ),
        ),
        Privileged: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        PseudoTerminal: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ReadonlyRootFilesystem: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        RepositoryCredentials: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetails,
          ),
        ),
        ResourceRequirements: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetails,
            ),
          ),
        ),
        Secrets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsSecretsDetails,
            ),
          ),
        ),
        StartTimeout: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        StopTimeout: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SystemControls: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetails,
            ),
          ),
        ),
        Ulimits: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetails,
            ),
          ),
        ),
        User: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumesFrom: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetails,
            ),
          ),
        ),
        WorkingDirectory: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsEcsTaskDefinitionContainerDefinitionsDetails",
      }),
  );

export type AwsEcsTaskDefinitionContainerDefinitionsDetails = {
  readonly Command?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Cpu?: typeof Schema_Number.Type;
  readonly DependsOn?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetails>;
  readonly DisableNetworking?: typeof Schema_Boolean.Type;
  readonly DnsSearchDomains?: ReadonlyArray<typeof Schema_String.Type>;
  readonly DnsServers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly DockerLabels?: FieldMap;
  readonly DockerSecurityOptions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly EntryPoint?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Environment?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetails>;
  readonly EnvironmentFiles?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetails>;
  readonly Essential?: typeof Schema_Boolean.Type;
  readonly ExtraHosts?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetails>;
  readonly FirelensConfiguration?: AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails;
  readonly HealthCheck?: AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetails;
  readonly Hostname?: typeof Schema_String.Type;
  readonly Image?: typeof Schema_String.Type;
  readonly Interactive?: typeof Schema_Boolean.Type;
  readonly Links?: ReadonlyArray<typeof Schema_String.Type>;
  readonly LinuxParameters?: AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails;
  readonly LogConfiguration?: AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails;
  readonly Memory?: typeof Schema_Number.Type;
  readonly MemoryReservation?: typeof Schema_Number.Type;
  readonly MountPoints?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetails>;
  readonly Name?: typeof Schema_String.Type;
  readonly PortMappings?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetails>;
  readonly Privileged?: typeof Schema_Boolean.Type;
  readonly PseudoTerminal?: typeof Schema_Boolean.Type;
  readonly ReadonlyRootFilesystem?: typeof Schema_Boolean.Type;
  readonly RepositoryCredentials?: AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetails;
  readonly ResourceRequirements?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetails>;
  readonly Secrets?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsSecretsDetails>;
  readonly StartTimeout?: typeof Schema_Number.Type;
  readonly StopTimeout?: typeof Schema_Number.Type;
  readonly SystemControls?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetails>;
  readonly Ulimits?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetails>;
  readonly User?: typeof Schema_String.Type;
  readonly VolumesFrom?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetails>;
  readonly WorkingDirectory?: typeof Schema_String.Type;
};

export const AwsEcsTaskDefinitionVolumesDetails: Schema_Codec<AwsEcsTaskDefinitionVolumesDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDefinitionVolumesDetails> =>
      Schema_Struct({
        DockerVolumeConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails,
          ),
        ),
        EfsVolumeConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails,
          ),
        ),
        Host: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsTaskDefinitionVolumesHostDetails),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEcsTaskDefinitionVolumesDetails" }),
  );

export type AwsEcsTaskDefinitionVolumesDetails = {
  readonly DockerVolumeConfiguration?: AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails;
  readonly EfsVolumeConfiguration?: AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails;
  readonly Host?: AwsEcsTaskDefinitionVolumesHostDetails;
  readonly Name?: typeof Schema_String.Type;
};

export const AwsBackupBackupPlanRuleDetails: Schema_Codec<AwsBackupBackupPlanRuleDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsBackupBackupPlanRuleDetails> =>
      Schema_Struct({
        TargetBackupVault: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StartWindowMinutes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ScheduleExpression: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnableContinuousBackup: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        CompletionWindowMinutes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CopyActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsBackupBackupPlanRuleCopyActionsDetails),
          ),
        ),
        Lifecycle: Schema_optionalKey(
          optionalRestJsonMember(AwsBackupBackupPlanLifecycleDetails),
        ),
      }).annotate({ identifier: "AwsBackupBackupPlanRuleDetails" }),
  );

export type AwsBackupBackupPlanRuleDetails = {
  readonly TargetBackupVault?: typeof Schema_String.Type;
  readonly StartWindowMinutes?: typeof Schema_Number.Type;
  readonly ScheduleExpression?: typeof Schema_String.Type;
  readonly RuleName?: typeof Schema_String.Type;
  readonly RuleId?: typeof Schema_String.Type;
  readonly EnableContinuousBackup?: typeof Schema_Boolean.Type;
  readonly CompletionWindowMinutes?: typeof Schema_Number.Type;
  readonly CopyActions?: ReadonlyArray<AwsBackupBackupPlanRuleCopyActionsDetails>;
  readonly Lifecycle?: AwsBackupBackupPlanLifecycleDetails;
};

export const AwsEc2LaunchTemplateDataDetails: Schema_Codec<AwsEc2LaunchTemplateDataDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2LaunchTemplateDataDetails> =>
      Schema_Struct({
        BlockDeviceMappingSet: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails),
          ),
        ),
        CapacityReservationSpecification: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails,
          ),
        ),
        CpuOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataCpuOptionsDetails),
        ),
        CreditSpecification: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataCreditSpecificationDetails,
          ),
        ),
        DisableApiStop: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DisableApiTermination: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        EbsOptimized: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ElasticGpuSpecificationSet: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetails,
            ),
          ),
        ),
        ElasticInferenceAcceleratorSet: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetails,
            ),
          ),
        ),
        EnclaveOptions: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataEnclaveOptionsDetails),
        ),
        HibernationOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataHibernationOptionsDetails,
          ),
        ),
        IamInstanceProfile: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataIamInstanceProfileDetails,
          ),
        ),
        ImageId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceInitiatedShutdownBehavior: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceMarketOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails,
          ),
        ),
        InstanceRequirements: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsDetails,
          ),
        ),
        InstanceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KernelId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LicenseSet: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2LaunchTemplateDataLicenseSetDetails),
          ),
        ),
        MaintenanceOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataMaintenanceOptionsDetails,
          ),
        ),
        MetadataOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataMetadataOptionsDetails,
          ),
        ),
        Monitoring: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataMonitoringDetails),
        ),
        NetworkInterfaceSet: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails),
          ),
        ),
        Placement: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataPlacementDetails),
        ),
        PrivateDnsNameOptions: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetails,
          ),
        ),
        RamDiskId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroupIdSet: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SecurityGroupSet: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        UserData: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEc2LaunchTemplateDataDetails" }),
  );

export type AwsEc2LaunchTemplateDataDetails = {
  readonly BlockDeviceMappingSet?: ReadonlyArray<AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails>;
  readonly CapacityReservationSpecification?: AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails;
  readonly CpuOptions?: AwsEc2LaunchTemplateDataCpuOptionsDetails;
  readonly CreditSpecification?: AwsEc2LaunchTemplateDataCreditSpecificationDetails;
  readonly DisableApiStop?: typeof Schema_Boolean.Type;
  readonly DisableApiTermination?: typeof Schema_Boolean.Type;
  readonly EbsOptimized?: typeof Schema_Boolean.Type;
  readonly ElasticGpuSpecificationSet?: ReadonlyArray<AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetails>;
  readonly ElasticInferenceAcceleratorSet?: ReadonlyArray<AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetails>;
  readonly EnclaveOptions?: AwsEc2LaunchTemplateDataEnclaveOptionsDetails;
  readonly HibernationOptions?: AwsEc2LaunchTemplateDataHibernationOptionsDetails;
  readonly IamInstanceProfile?: AwsEc2LaunchTemplateDataIamInstanceProfileDetails;
  readonly ImageId?: typeof Schema_String.Type;
  readonly InstanceInitiatedShutdownBehavior?: typeof Schema_String.Type;
  readonly InstanceMarketOptions?: AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails;
  readonly InstanceRequirements?: AwsEc2LaunchTemplateDataInstanceRequirementsDetails;
  readonly InstanceType?: typeof Schema_String.Type;
  readonly KernelId?: typeof Schema_String.Type;
  readonly KeyName?: typeof Schema_String.Type;
  readonly LicenseSet?: ReadonlyArray<AwsEc2LaunchTemplateDataLicenseSetDetails>;
  readonly MaintenanceOptions?: AwsEc2LaunchTemplateDataMaintenanceOptionsDetails;
  readonly MetadataOptions?: AwsEc2LaunchTemplateDataMetadataOptionsDetails;
  readonly Monitoring?: AwsEc2LaunchTemplateDataMonitoringDetails;
  readonly NetworkInterfaceSet?: ReadonlyArray<AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails>;
  readonly Placement?: AwsEc2LaunchTemplateDataPlacementDetails;
  readonly PrivateDnsNameOptions?: AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetails;
  readonly RamDiskId?: typeof Schema_String.Type;
  readonly SecurityGroupIdSet?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SecurityGroupSet?: ReadonlyArray<typeof Schema_String.Type>;
  readonly UserData?: typeof Schema_String.Type;
};

export const AwsStepFunctionStateMachineLoggingConfigurationDetails: Schema_Codec<AwsStepFunctionStateMachineLoggingConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsStepFunctionStateMachineLoggingConfigurationDetails> =>
      Schema_Struct({
        Destinations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails,
            ),
          ),
        ),
        IncludeExecutionData: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Level: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsStepFunctionStateMachineLoggingConfigurationDetails",
      }),
  );

export type AwsStepFunctionStateMachineLoggingConfigurationDetails = {
  readonly Destinations?: ReadonlyArray<AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails>;
  readonly IncludeExecutionData?: typeof Schema_Boolean.Type;
  readonly Level?: typeof Schema_String.Type;
};

export const AwsAthenaWorkGroupConfigurationDetails: Schema_Codec<AwsAthenaWorkGroupConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAthenaWorkGroupConfigurationDetails> =>
      Schema_Struct({
        ResultConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAthenaWorkGroupConfigurationResultConfigurationDetails,
          ),
        ),
      }).annotate({ identifier: "AwsAthenaWorkGroupConfigurationDetails" }),
  );

export type AwsAthenaWorkGroupConfigurationDetails = {
  readonly ResultConfiguration?: AwsAthenaWorkGroupConfigurationResultConfigurationDetails;
};

export const AwsEventsEndpointRoutingConfigDetails: Schema_Codec<AwsEventsEndpointRoutingConfigDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEventsEndpointRoutingConfigDetails> =>
      Schema_Struct({
        FailoverConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsEventsEndpointRoutingConfigFailoverConfigDetails,
          ),
        ),
      }).annotate({ identifier: "AwsEventsEndpointRoutingConfigDetails" }),
  );

export type AwsEventsEndpointRoutingConfigDetails = {
  readonly FailoverConfig?: AwsEventsEndpointRoutingConfigFailoverConfigDetails;
};

export const Occurrences: Schema_Codec<Occurrences> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Occurrences> =>
      Schema_Struct({
        LineRanges: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Range)),
        ),
        OffsetRanges: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Range)),
        ),
        Pages: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Page))),
        Records: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Record1)),
        ),
        Cells: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Cell))),
      }).annotate({ identifier: "Occurrences" }),
  );

export type Occurrences = {
  readonly LineRanges?: ReadonlyArray<Range>;
  readonly OffsetRanges?: ReadonlyArray<Range>;
  readonly Pages?: ReadonlyArray<Page>;
  readonly Records?: ReadonlyArray<Record1>;
  readonly Cells?: ReadonlyArray<Cell>;
};

export const AwsCloudFrontDistributionOriginItem: Schema_Codec<AwsCloudFrontDistributionOriginItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudFrontDistributionOriginItem> =>
      Schema_Struct({
        DomainName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OriginPath: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        S3OriginConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionOriginS3OriginConfig),
        ),
        CustomOriginConfig: Schema_optionalKey(
          optionalRestJsonMember(
            AwsCloudFrontDistributionOriginCustomOriginConfig,
          ),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionOriginItem" }),
  );

export type AwsCloudFrontDistributionOriginItem = {
  readonly DomainName?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly OriginPath?: typeof Schema_String.Type;
  readonly S3OriginConfig?: AwsCloudFrontDistributionOriginS3OriginConfig;
  readonly CustomOriginConfig?: AwsCloudFrontDistributionOriginCustomOriginConfig;
};

export const AwsCloudFrontDistributionOriginGroup: Schema_Codec<AwsCloudFrontDistributionOriginGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudFrontDistributionOriginGroup> =>
      Schema_Struct({
        FailoverCriteria: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionOriginGroupFailover),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionOriginGroup" }),
  );

export type AwsCloudFrontDistributionOriginGroup = {
  readonly FailoverCriteria?: AwsCloudFrontDistributionOriginGroupFailover;
};

export const AwsWafv2ActionAllowDetails: Schema_Codec<AwsWafv2ActionAllowDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2ActionAllowDetails> =>
      Schema_Struct({
        CustomRequestHandling: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2CustomRequestHandlingDetails),
        ),
      }).annotate({ identifier: "AwsWafv2ActionAllowDetails" }),
  );

export type AwsWafv2ActionAllowDetails = {
  readonly CustomRequestHandling?: AwsWafv2CustomRequestHandlingDetails;
};

export const AwsWafv2RulesActionCaptchaDetails: Schema_Codec<AwsWafv2RulesActionCaptchaDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2RulesActionCaptchaDetails> =>
      Schema_Struct({
        CustomRequestHandling: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2CustomRequestHandlingDetails),
        ),
      }).annotate({ identifier: "AwsWafv2RulesActionCaptchaDetails" }),
  );

export type AwsWafv2RulesActionCaptchaDetails = {
  readonly CustomRequestHandling?: AwsWafv2CustomRequestHandlingDetails;
};

export const AwsWafv2RulesActionCountDetails: Schema_Codec<AwsWafv2RulesActionCountDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2RulesActionCountDetails> =>
      Schema_Struct({
        CustomRequestHandling: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2CustomRequestHandlingDetails),
        ),
      }).annotate({ identifier: "AwsWafv2RulesActionCountDetails" }),
  );

export type AwsWafv2RulesActionCountDetails = {
  readonly CustomRequestHandling?: AwsWafv2CustomRequestHandlingDetails;
};

export const AwsWafv2ActionBlockDetails: Schema_Codec<AwsWafv2ActionBlockDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2ActionBlockDetails> =>
      Schema_Struct({
        CustomResponse: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2CustomResponseDetails),
        ),
      }).annotate({ identifier: "AwsWafv2ActionBlockDetails" }),
  );

export type AwsWafv2ActionBlockDetails = {
  readonly CustomResponse?: AwsWafv2CustomResponseDetails;
};

export const AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails: Schema_Codec<AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails> =>
      Schema_Struct({
        ScanEc2InstanceWithFindings: Schema_optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails,
          ),
        ),
        ServiceRole: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails",
      }),
  );

export type AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails = {
  readonly ScanEc2InstanceWithFindings?: AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails;
  readonly ServiceRole?: typeof Schema_String.Type;
};

export const AwsMskClusterClusterInfoClientAuthenticationDetails: Schema_Codec<AwsMskClusterClusterInfoClientAuthenticationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsMskClusterClusterInfoClientAuthenticationDetails> =>
      Schema_Struct({
        Sasl: Schema_optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationSaslDetails,
          ),
        ),
        Unauthenticated: Schema_optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails,
          ),
        ),
        Tls: Schema_optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationTlsDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsMskClusterClusterInfoClientAuthenticationDetails",
      }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationDetails = {
  readonly Sasl?: AwsMskClusterClusterInfoClientAuthenticationSaslDetails;
  readonly Unauthenticated?: AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails;
  readonly Tls?: AwsMskClusterClusterInfoClientAuthenticationTlsDetails;
};

export const StatelessCustomActionDefinition: Schema_Codec<StatelessCustomActionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StatelessCustomActionDefinition> =>
      Schema_Struct({
        PublishMetricAction: Schema_optionalKey(
          optionalRestJsonMember(StatelessCustomPublishMetricAction),
        ),
      }).annotate({ identifier: "StatelessCustomActionDefinition" }),
  );

export type StatelessCustomActionDefinition = {
  readonly PublishMetricAction?: StatelessCustomPublishMetricAction;
};

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails: Schema_Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails> =>
      Schema_Struct({
        Operands: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails,
            ),
          ),
        ),
        Prefix: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Tag: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetails,
          ),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier:
          "AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails",
      }),
  );

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails =
  {
    readonly Operands?: ReadonlyArray<AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails>;
    readonly Prefix?: typeof Schema_String.Type;
    readonly Tag?: AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetails;
    readonly Type?: typeof Schema_String.Type;
  };

export const AwsS3BucketNotificationConfigurationS3KeyFilter: Schema_Codec<AwsS3BucketNotificationConfigurationS3KeyFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketNotificationConfigurationS3KeyFilter> =>
      Schema_Struct({
        FilterRules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsS3BucketNotificationConfigurationS3KeyFilterRule),
          ),
        ),
      }).annotate({
        identifier: "AwsS3BucketNotificationConfigurationS3KeyFilter",
      }),
  );

export type AwsS3BucketNotificationConfigurationS3KeyFilter = {
  readonly FilterRules?: ReadonlyArray<AwsS3BucketNotificationConfigurationS3KeyFilterRule>;
};

export const RuleGroupSourceStatelessRuleDefinition: Schema_Codec<RuleGroupSourceStatelessRuleDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleGroupSourceStatelessRuleDefinition> =>
      Schema_Struct({
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MatchAttributes: Schema_optionalKey(
          optionalRestJsonMember(RuleGroupSourceStatelessRuleMatchAttributes),
        ),
      }).annotate({ identifier: "RuleGroupSourceStatelessRuleDefinition" }),
  );

export type RuleGroupSourceStatelessRuleDefinition = {
  readonly Actions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MatchAttributes?: RuleGroupSourceStatelessRuleMatchAttributes;
};

export const AutomationRulesAction: Schema_Codec<AutomationRulesAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutomationRulesAction> =>
      Schema_Struct({
        Type: Schema_optionalKey(
          optionalRestJsonMember(AutomationRulesActionType),
        ),
        FindingFieldsUpdate: Schema_optionalKey(
          optionalRestJsonMember(AutomationRulesFindingFieldsUpdate),
        ),
      }).annotate({ identifier: "AutomationRulesAction" }),
  );

export type AutomationRulesAction = {
  readonly Type?: AutomationRulesActionType;
  readonly FindingFieldsUpdate?: AutomationRulesFindingFieldsUpdate;
};

export const NetworkPathComponent: Schema_Codec<NetworkPathComponent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NetworkPathComponent> =>
      Schema_Struct({
        ComponentId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ComponentType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Egress: Schema_optionalKey(optionalRestJsonMember(NetworkHeader)),
        Ingress: Schema_optionalKey(optionalRestJsonMember(NetworkHeader)),
      }).annotate({ identifier: "NetworkPathComponent" }),
  );

export type NetworkPathComponent = {
  readonly ComponentId?: typeof Schema_String.Type;
  readonly ComponentType?: typeof Schema_String.Type;
  readonly Egress?: NetworkHeader;
  readonly Ingress?: NetworkHeader;
};

export const FindingsTrendsCompositeFilter: Schema_Codec<FindingsTrendsCompositeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingsTrendsCompositeFilter> =>
      Schema_Struct({
        StringFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(FindingsTrendsStringFilter)),
        ),
        NestedCompositeFilters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<FindingsTrendsCompositeFilter> =>
                  FindingsTrendsCompositeFilter,
              ),
            ),
          ),
        ),
        Operator: Schema_optionalKey(optionalRestJsonMember(AllowedOperators)),
      }).annotate({ identifier: "FindingsTrendsCompositeFilter" }),
  );

export type FindingsTrendsCompositeFilter = {
  readonly StringFilters?: ReadonlyArray<FindingsTrendsStringFilter>;
  readonly NestedCompositeFilters?: ReadonlyArray<FindingsTrendsCompositeFilter>;
  readonly Operator?: AllowedOperators;
};

export const ResourcesTrendsCompositeFilter: Schema_Codec<ResourcesTrendsCompositeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesTrendsCompositeFilter> =>
      Schema_Struct({
        StringFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesTrendsStringFilter)),
        ),
        NestedCompositeFilters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<ResourcesTrendsCompositeFilter> =>
                  ResourcesTrendsCompositeFilter,
              ),
            ),
          ),
        ),
        Operator: Schema_optionalKey(optionalRestJsonMember(AllowedOperators)),
      }).annotate({ identifier: "ResourcesTrendsCompositeFilter" }),
  );

export type ResourcesTrendsCompositeFilter = {
  readonly StringFilters?: ReadonlyArray<ResourcesTrendsStringFilter>;
  readonly NestedCompositeFilters?: ReadonlyArray<ResourcesTrendsCompositeFilter>;
  readonly Operator?: AllowedOperators;
};

export const ExportSummary: Schema_Codec<ExportSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExportSummary> =>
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
          optionalRestJsonMember(ExportOutputSummary),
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
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
      }).annotate({ identifier: "ExportSummary" }),
  );

export type ExportSummary = {
  readonly ExportJobId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Status: ExportStatus;
  readonly DataType: ExportDataType;
  readonly OutputConfiguration?: ExportOutputSummary;
  readonly Scopes?: ExportScopes;
  readonly Destination: ExportDestination;
  readonly FailureCode?: ExportFailureCode;
  readonly FailureMessage?: typeof Schema_String.Type;
  readonly StartedAt: typeof Schema_String.Type;
  readonly EndedAt?: typeof Schema_String.Type;
};

export const SecurityControl: Schema_Codec<SecurityControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityControl> =>
      Schema_Struct({
        SecurityControlId: Schema_String.check(schemaPattern),
        SecurityControlArn: Schema_String.check(schemaPattern),
        Title: Schema_String.check(schemaPattern),
        Description: Schema_String.check(schemaPattern),
        RemediationUrl: Schema_String.check(schemaPattern),
        SeverityRating: SeverityRating,
        SecurityControlStatus: ControlStatus,
        UpdateStatus: Schema_optionalKey(optionalRestJsonMember(UpdateStatus)),
        Parameters: Schema_optionalKey(optionalRestJsonMember(Parameters)),
        LastUpdateReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
        ),
        Provider: Schema_optionalKey(
          optionalRestJsonMember(SecurityControlsProvider),
        ),
      }).annotate({ identifier: "SecurityControl" }),
  );

export type SecurityControl = {
  readonly SecurityControlId: typeof Schema_String.Type;
  readonly SecurityControlArn: typeof Schema_String.Type;
  readonly Title: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly RemediationUrl: typeof Schema_String.Type;
  readonly SeverityRating: SeverityRating;
  readonly SecurityControlStatus: ControlStatus;
  readonly UpdateStatus?: UpdateStatus;
  readonly Parameters?: Parameters;
  readonly LastUpdateReason?: typeof Schema_String.Type;
  readonly Provider?: SecurityControlsProvider;
};

export const SecurityControlCustomParameter: Schema_Codec<SecurityControlCustomParameter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityControlCustomParameter> =>
      Schema_Struct({
        SecurityControlId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Parameters: Schema_optionalKey(optionalRestJsonMember(Parameters)),
      }).annotate({ identifier: "SecurityControlCustomParameter" }),
  );

export type SecurityControlCustomParameter = {
  readonly SecurityControlId?: typeof Schema_String.Type;
  readonly Parameters?: Parameters;
};

export const AutomationRulesFindingFilters: Schema_Codec<AutomationRulesFindingFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutomationRulesFindingFilters> =>
      Schema_Struct({
        ProductArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        AwsAccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        GeneratorId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FirstObservedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        LastObservedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        Confidence: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        Criticality: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        SourceUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProductName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        CompanyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        SeverityLabel: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourcePartition: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceTags: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ResourceDetailsOther: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ComplianceStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceSecurityControlId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceAssociatedStandardsId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        VerificationState: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        WorkflowStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RecordState: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RelatedFindingsProductArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RelatedFindingsId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NoteText: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NoteUpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        NoteUpdatedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        UserDefinedFields: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ResourceApplicationArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceApplicationName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        AwsAccountName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceProvider: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceOwnerAccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceOwnerOrgId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
      }).annotate({ identifier: "AutomationRulesFindingFilters" }),
  );

export type AutomationRulesFindingFilters = {
  readonly ProductArn?: ReadonlyArray<StringFilter>;
  readonly AwsAccountId?: ReadonlyArray<StringFilter>;
  readonly Id?: ReadonlyArray<StringFilter>;
  readonly GeneratorId?: ReadonlyArray<StringFilter>;
  readonly Type?: ReadonlyArray<StringFilter>;
  readonly FirstObservedAt?: ReadonlyArray<DateFilter>;
  readonly LastObservedAt?: ReadonlyArray<DateFilter>;
  readonly CreatedAt?: ReadonlyArray<DateFilter>;
  readonly UpdatedAt?: ReadonlyArray<DateFilter>;
  readonly Confidence?: ReadonlyArray<NumberFilter>;
  readonly Criticality?: ReadonlyArray<NumberFilter>;
  readonly Title?: ReadonlyArray<StringFilter>;
  readonly Description?: ReadonlyArray<StringFilter>;
  readonly SourceUrl?: ReadonlyArray<StringFilter>;
  readonly ProductName?: ReadonlyArray<StringFilter>;
  readonly CompanyName?: ReadonlyArray<StringFilter>;
  readonly SeverityLabel?: ReadonlyArray<StringFilter>;
  readonly ResourceType?: ReadonlyArray<StringFilter>;
  readonly ResourceId?: ReadonlyArray<StringFilter>;
  readonly ResourcePartition?: ReadonlyArray<StringFilter>;
  readonly ResourceRegion?: ReadonlyArray<StringFilter>;
  readonly ResourceTags?: ReadonlyArray<MapFilter>;
  readonly ResourceDetailsOther?: ReadonlyArray<MapFilter>;
  readonly ComplianceStatus?: ReadonlyArray<StringFilter>;
  readonly ComplianceSecurityControlId?: ReadonlyArray<StringFilter>;
  readonly ComplianceAssociatedStandardsId?: ReadonlyArray<StringFilter>;
  readonly VerificationState?: ReadonlyArray<StringFilter>;
  readonly WorkflowStatus?: ReadonlyArray<StringFilter>;
  readonly RecordState?: ReadonlyArray<StringFilter>;
  readonly RelatedFindingsProductArn?: ReadonlyArray<StringFilter>;
  readonly RelatedFindingsId?: ReadonlyArray<StringFilter>;
  readonly NoteText?: ReadonlyArray<StringFilter>;
  readonly NoteUpdatedAt?: ReadonlyArray<DateFilter>;
  readonly NoteUpdatedBy?: ReadonlyArray<StringFilter>;
  readonly UserDefinedFields?: ReadonlyArray<MapFilter>;
  readonly ResourceApplicationArn?: ReadonlyArray<StringFilter>;
  readonly ResourceApplicationName?: ReadonlyArray<StringFilter>;
  readonly AwsAccountName?: ReadonlyArray<StringFilter>;
  readonly ResourceProvider?: ReadonlyArray<StringFilter>;
  readonly ResourceOwnerAccountId?: ReadonlyArray<StringFilter>;
  readonly ResourceOwnerOrgId?: ReadonlyArray<StringFilter>;
};

export const AwsSecurityFindingFilters: Schema_Codec<AwsSecurityFindingFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsSecurityFindingFilters> =>
      Schema_Struct({
        ProductArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        AwsAccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        GeneratorId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Region: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FirstObservedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        LastObservedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        SeverityProduct: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        SeverityNormalized: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        SeverityLabel: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Confidence: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        Criticality: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RecommendationText: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        SourceUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProductFields: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ProductName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        CompanyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        UserDefinedFields: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        MalwareName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        MalwareType: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        MalwarePath: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        MalwareState: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkDirection: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkProtocol: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkSourceIpV4: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        NetworkSourceIpV6: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        NetworkSourcePort: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        NetworkSourceDomain: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkSourceMac: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkDestinationIpV4: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        NetworkDestinationIpV6: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        NetworkDestinationPort: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        NetworkDestinationDomain: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProcessName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProcessPath: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProcessPid: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        ProcessParentPid: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        ProcessLaunchedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ProcessTerminatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ThreatIntelIndicatorType: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ThreatIntelIndicatorValue: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ThreatIntelIndicatorCategory: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ThreatIntelIndicatorLastObservedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ThreatIntelIndicatorSource: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ThreatIntelIndicatorSourceUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourcePartition: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceTags: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ResourceAwsEc2InstanceType: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceImageId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceIpV4Addresses: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        ResourceAwsEc2InstanceIpV6Addresses: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        ResourceAwsEc2InstanceKeyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceIamInstanceProfileArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceVpcId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceSubnetId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceLaunchedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ResourceAwsS3BucketOwnerId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsS3BucketOwnerName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsIamAccessKeyUserName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsIamAccessKeyPrincipalName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsIamAccessKeyStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsIamAccessKeyCreatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ResourceAwsIamUserUserName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceContainerName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceContainerImageId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceContainerImageName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceContainerLaunchedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ResourceDetailsOther: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ComplianceStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        VerificationState: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        WorkflowState: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        WorkflowStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RecordState: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RelatedFindingsProductArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RelatedFindingsId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NoteText: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NoteUpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        NoteUpdatedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Keyword: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(KeywordFilter)),
        ),
        FindingProviderFieldsConfidence: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        FindingProviderFieldsCriticality: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        FindingProviderFieldsRelatedFindingsId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FindingProviderFieldsRelatedFindingsProductArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FindingProviderFieldsSeverityLabel: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FindingProviderFieldsSeverityOriginal: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FindingProviderFieldsTypes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Sample: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(BooleanFilter)),
        ),
        ComplianceSecurityControlId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceAssociatedStandardsId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        VulnerabilitiesExploitAvailable: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        VulnerabilitiesFixAvailable: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceSecurityControlParametersName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceSecurityControlParametersValue: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        AwsAccountName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceApplicationName: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceApplicationArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceOwnerAccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceOwnerOrgId: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceProvider: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
      }).annotate({ identifier: "AwsSecurityFindingFilters" }),
  );

export type AwsSecurityFindingFilters = {
  readonly ProductArn?: ReadonlyArray<StringFilter>;
  readonly AwsAccountId?: ReadonlyArray<StringFilter>;
  readonly Id?: ReadonlyArray<StringFilter>;
  readonly GeneratorId?: ReadonlyArray<StringFilter>;
  readonly Region?: ReadonlyArray<StringFilter>;
  readonly Type?: ReadonlyArray<StringFilter>;
  readonly FirstObservedAt?: ReadonlyArray<DateFilter>;
  readonly LastObservedAt?: ReadonlyArray<DateFilter>;
  readonly CreatedAt?: ReadonlyArray<DateFilter>;
  readonly UpdatedAt?: ReadonlyArray<DateFilter>;
  readonly SeverityProduct?: ReadonlyArray<NumberFilter>;
  readonly SeverityNormalized?: ReadonlyArray<NumberFilter>;
  readonly SeverityLabel?: ReadonlyArray<StringFilter>;
  readonly Confidence?: ReadonlyArray<NumberFilter>;
  readonly Criticality?: ReadonlyArray<NumberFilter>;
  readonly Title?: ReadonlyArray<StringFilter>;
  readonly Description?: ReadonlyArray<StringFilter>;
  readonly RecommendationText?: ReadonlyArray<StringFilter>;
  readonly SourceUrl?: ReadonlyArray<StringFilter>;
  readonly ProductFields?: ReadonlyArray<MapFilter>;
  readonly ProductName?: ReadonlyArray<StringFilter>;
  readonly CompanyName?: ReadonlyArray<StringFilter>;
  readonly UserDefinedFields?: ReadonlyArray<MapFilter>;
  readonly MalwareName?: ReadonlyArray<StringFilter>;
  readonly MalwareType?: ReadonlyArray<StringFilter>;
  readonly MalwarePath?: ReadonlyArray<StringFilter>;
  readonly MalwareState?: ReadonlyArray<StringFilter>;
  readonly NetworkDirection?: ReadonlyArray<StringFilter>;
  readonly NetworkProtocol?: ReadonlyArray<StringFilter>;
  readonly NetworkSourceIpV4?: ReadonlyArray<IpFilter>;
  readonly NetworkSourceIpV6?: ReadonlyArray<IpFilter>;
  readonly NetworkSourcePort?: ReadonlyArray<NumberFilter>;
  readonly NetworkSourceDomain?: ReadonlyArray<StringFilter>;
  readonly NetworkSourceMac?: ReadonlyArray<StringFilter>;
  readonly NetworkDestinationIpV4?: ReadonlyArray<IpFilter>;
  readonly NetworkDestinationIpV6?: ReadonlyArray<IpFilter>;
  readonly NetworkDestinationPort?: ReadonlyArray<NumberFilter>;
  readonly NetworkDestinationDomain?: ReadonlyArray<StringFilter>;
  readonly ProcessName?: ReadonlyArray<StringFilter>;
  readonly ProcessPath?: ReadonlyArray<StringFilter>;
  readonly ProcessPid?: ReadonlyArray<NumberFilter>;
  readonly ProcessParentPid?: ReadonlyArray<NumberFilter>;
  readonly ProcessLaunchedAt?: ReadonlyArray<DateFilter>;
  readonly ProcessTerminatedAt?: ReadonlyArray<DateFilter>;
  readonly ThreatIntelIndicatorType?: ReadonlyArray<StringFilter>;
  readonly ThreatIntelIndicatorValue?: ReadonlyArray<StringFilter>;
  readonly ThreatIntelIndicatorCategory?: ReadonlyArray<StringFilter>;
  readonly ThreatIntelIndicatorLastObservedAt?: ReadonlyArray<DateFilter>;
  readonly ThreatIntelIndicatorSource?: ReadonlyArray<StringFilter>;
  readonly ThreatIntelIndicatorSourceUrl?: ReadonlyArray<StringFilter>;
  readonly ResourceType?: ReadonlyArray<StringFilter>;
  readonly ResourceId?: ReadonlyArray<StringFilter>;
  readonly ResourcePartition?: ReadonlyArray<StringFilter>;
  readonly ResourceRegion?: ReadonlyArray<StringFilter>;
  readonly ResourceTags?: ReadonlyArray<MapFilter>;
  readonly ResourceAwsEc2InstanceType?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsEc2InstanceImageId?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsEc2InstanceIpV4Addresses?: ReadonlyArray<IpFilter>;
  readonly ResourceAwsEc2InstanceIpV6Addresses?: ReadonlyArray<IpFilter>;
  readonly ResourceAwsEc2InstanceKeyName?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsEc2InstanceIamInstanceProfileArn?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsEc2InstanceVpcId?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsEc2InstanceSubnetId?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsEc2InstanceLaunchedAt?: ReadonlyArray<DateFilter>;
  readonly ResourceAwsS3BucketOwnerId?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsS3BucketOwnerName?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsIamAccessKeyUserName?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsIamAccessKeyPrincipalName?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsIamAccessKeyStatus?: ReadonlyArray<StringFilter>;
  readonly ResourceAwsIamAccessKeyCreatedAt?: ReadonlyArray<DateFilter>;
  readonly ResourceAwsIamUserUserName?: ReadonlyArray<StringFilter>;
  readonly ResourceContainerName?: ReadonlyArray<StringFilter>;
  readonly ResourceContainerImageId?: ReadonlyArray<StringFilter>;
  readonly ResourceContainerImageName?: ReadonlyArray<StringFilter>;
  readonly ResourceContainerLaunchedAt?: ReadonlyArray<DateFilter>;
  readonly ResourceDetailsOther?: ReadonlyArray<MapFilter>;
  readonly ComplianceStatus?: ReadonlyArray<StringFilter>;
  readonly VerificationState?: ReadonlyArray<StringFilter>;
  readonly WorkflowState?: ReadonlyArray<StringFilter>;
  readonly WorkflowStatus?: ReadonlyArray<StringFilter>;
  readonly RecordState?: ReadonlyArray<StringFilter>;
  readonly RelatedFindingsProductArn?: ReadonlyArray<StringFilter>;
  readonly RelatedFindingsId?: ReadonlyArray<StringFilter>;
  readonly NoteText?: ReadonlyArray<StringFilter>;
  readonly NoteUpdatedAt?: ReadonlyArray<DateFilter>;
  readonly NoteUpdatedBy?: ReadonlyArray<StringFilter>;
  readonly Keyword?: ReadonlyArray<KeywordFilter>;
  readonly FindingProviderFieldsConfidence?: ReadonlyArray<NumberFilter>;
  readonly FindingProviderFieldsCriticality?: ReadonlyArray<NumberFilter>;
  readonly FindingProviderFieldsRelatedFindingsId?: ReadonlyArray<StringFilter>;
  readonly FindingProviderFieldsRelatedFindingsProductArn?: ReadonlyArray<StringFilter>;
  readonly FindingProviderFieldsSeverityLabel?: ReadonlyArray<StringFilter>;
  readonly FindingProviderFieldsSeverityOriginal?: ReadonlyArray<StringFilter>;
  readonly FindingProviderFieldsTypes?: ReadonlyArray<StringFilter>;
  readonly Sample?: ReadonlyArray<BooleanFilter>;
  readonly ComplianceSecurityControlId?: ReadonlyArray<StringFilter>;
  readonly ComplianceAssociatedStandardsId?: ReadonlyArray<StringFilter>;
  readonly VulnerabilitiesExploitAvailable?: ReadonlyArray<StringFilter>;
  readonly VulnerabilitiesFixAvailable?: ReadonlyArray<StringFilter>;
  readonly ComplianceSecurityControlParametersName?: ReadonlyArray<StringFilter>;
  readonly ComplianceSecurityControlParametersValue?: ReadonlyArray<StringFilter>;
  readonly AwsAccountName?: ReadonlyArray<StringFilter>;
  readonly ResourceApplicationName?: ReadonlyArray<StringFilter>;
  readonly ResourceApplicationArn?: ReadonlyArray<StringFilter>;
  readonly ResourceOwnerAccountId?: ReadonlyArray<StringFilter>;
  readonly ResourceOwnerOrgId?: ReadonlyArray<StringFilter>;
  readonly ResourceProvider?: ReadonlyArray<StringFilter>;
};

export const OcsfDateFilter: Schema_Codec<OcsfDateFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OcsfDateFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(OcsfDateField)),
        Filter: Schema_optionalKey(optionalRestJsonMember(DateFilter)),
      }).annotate({ identifier: "OcsfDateFilter" }),
  );

export type OcsfDateFilter = {
  readonly FieldName?: OcsfDateField;
  readonly Filter?: DateFilter;
};

export const ResourcesDateFilter: Schema_Codec<ResourcesDateFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesDateFilter> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(
          optionalRestJsonMember(ResourcesDateField),
        ),
        Filter: Schema_optionalKey(optionalRestJsonMember(DateFilter)),
      }).annotate({ identifier: "ResourcesDateFilter" }),
  );

export type ResourcesDateFilter = {
  readonly FieldName?: ResourcesDateField;
  readonly Filter?: DateFilter;
};

export const CspmProviderConfiguration: Schema_Codec<CspmProviderConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CspmProviderConfiguration> =>
      Schema_Union(
        [
          Schema_Struct({
            Azure: AzureProviderConfiguration,
          }).annotate({ title: "Azure" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "CspmProviderConfiguration" }),
  );

export type CspmProviderConfiguration = {
  readonly Azure: AzureProviderConfiguration;
};

export const ProviderConfiguration: Schema_Codec<ProviderConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProviderConfiguration> =>
      Schema_Union(
        [
          Schema_Struct({
            JiraCloud: JiraCloudProviderConfiguration,
          }).annotate({ title: "JiraCloud" }),
          Schema_Struct({
            ServiceNow: ServiceNowProviderConfiguration,
          }).annotate({ title: "ServiceNow" }),
          Schema_Struct({
            Azure: AzureProviderConfiguration,
          }).annotate({ title: "Azure" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ProviderConfiguration" }),
  );

export type ProviderConfiguration =
  | {
      readonly JiraCloud: JiraCloudProviderConfiguration;
    }
  | {
      readonly ServiceNow: ServiceNowProviderConfiguration;
    }
  | {
      readonly Azure: AzureProviderConfiguration;
    };

export const CspmProviderDetail: Schema_Codec<CspmProviderDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CspmProviderDetail> =>
      Schema_Union(
        [
          Schema_Struct({
            Azure: AzureDetail,
          }).annotate({ title: "Azure" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "CspmProviderDetail" }),
  );

export type CspmProviderDetail = {
  readonly Azure: AzureDetail;
};

export const ProviderDetail: Schema_Codec<ProviderDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProviderDetail> =>
      Schema_Union(
        [
          Schema_Struct({
            JiraCloud: JiraCloudDetail,
          }).annotate({ title: "JiraCloud" }),
          Schema_Struct({
            ServiceNow: ServiceNowDetail,
          }).annotate({ title: "ServiceNow" }),
          Schema_Struct({
            Azure: AzureDetail,
          }).annotate({ title: "Azure" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ProviderDetail" }),
  );

export type ProviderDetail =
  | {
      readonly JiraCloud: JiraCloudDetail;
    }
  | {
      readonly ServiceNow: ServiceNowDetail;
    }
  | {
      readonly Azure: AzureDetail;
    };

export const CspmProviderUpdateConfiguration: Schema_Codec<CspmProviderUpdateConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CspmProviderUpdateConfiguration> =>
      Schema_Union(
        [
          Schema_Struct({
            Azure: AzureUpdateConfiguration,
          }).annotate({ title: "Azure" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "CspmProviderUpdateConfiguration" }),
  );

export type CspmProviderUpdateConfiguration = {
  readonly Azure: AzureUpdateConfiguration;
};

export const ProviderUpdateConfiguration: Schema_Codec<ProviderUpdateConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProviderUpdateConfiguration> =>
      Schema_Union(
        [
          Schema_Struct({
            JiraCloud: JiraCloudUpdateConfiguration,
          }).annotate({ title: "JiraCloud" }),
          Schema_Struct({
            ServiceNow: ServiceNowUpdateConfiguration,
          }).annotate({ title: "ServiceNow" }),
          Schema_Struct({
            Azure: AzureUpdateConfiguration,
          }).annotate({ title: "Azure" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ProviderUpdateConfiguration" }),
  );

export type ProviderUpdateConfiguration =
  | {
      readonly JiraCloud: JiraCloudUpdateConfiguration;
    }
  | {
      readonly ServiceNow: ServiceNowUpdateConfiguration;
    }
  | {
      readonly Azure: AzureUpdateConfiguration;
    };

export const RemediationFilters: Schema_Codec<RemediationFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RemediationFilters> =>
      Schema_Struct({
        CompositeFilters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RemediationCompositeFilter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "RemediationFilters" }),
  );

export type RemediationFilters = {
  readonly CompositeFilters?: ReadonlyArray<RemediationCompositeFilter>;
};

export const RemediationV2Item: Schema_Codec<RemediationV2Item> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RemediationV2Item> =>
      Schema_Struct({
        TargetUid: Schema_String.check(schemaPattern),
        Outcome: RemediationOutcome,
        Priority: RemediationPriority,
        RemediationSummary: RemediationSummaryDetail,
        Resource: RemediationResource,
        Status: RemediationStatus,
        Trait: RemediationTrait,
        Guidance: Schema_optionalKey(
          optionalRestJsonMember(RemediationGuidance),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
      }).annotate({ identifier: "RemediationV2Item" }),
  );

export type RemediationV2Item = {
  readonly TargetUid: typeof Schema_String.Type;
  readonly Outcome: RemediationOutcome;
  readonly Priority: RemediationPriority;
  readonly RemediationSummary: RemediationSummaryDetail;
  readonly Resource: RemediationResource;
  readonly Status: RemediationStatus;
  readonly Trait: RemediationTrait;
  readonly Guidance?: RemediationGuidance;
  readonly UpdatedAt?: typeof Schema_String.Type;
};

export const PortProbeAction: Schema_Codec<PortProbeAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PortProbeAction> =>
      Schema_Struct({
        PortProbeDetails: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PortProbeDetail)),
        ),
        Blocked: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "PortProbeAction" }),
  );

export type PortProbeAction = {
  readonly PortProbeDetails?: ReadonlyArray<PortProbeDetail>;
  readonly Blocked?: typeof Schema_Boolean.Type;
};

export const ParameterDefinitions: Schema_Codec<ParameterDefinitions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterDefinitions> =>
      Schema_Record(Schema_String, ParameterDefinition).check(
        Schema_isPropertyNames(Schema_String.check(schemaPattern)).annotate({
          identifier: "ParameterDefinitions",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ParameterDefinitions = Readonly<
  Record<typeof Schema_String.Type, ParameterDefinition>
>;

export const AwsDynamoDbTableDetails: Schema_Codec<AwsDynamoDbTableDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsDynamoDbTableDetails> =>
      Schema_Struct({
        AttributeDefinitions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsDynamoDbTableAttributeDefinition),
          ),
        ),
        BillingModeSummary: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableBillingModeSummary),
        ),
        CreationDateTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GlobalSecondaryIndexes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsDynamoDbTableGlobalSecondaryIndex),
          ),
        ),
        GlobalTableVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ItemCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        KeySchema: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsDynamoDbTableKeySchema)),
        ),
        LatestStreamArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LatestStreamLabel: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LocalSecondaryIndexes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsDynamoDbTableLocalSecondaryIndex),
          ),
        ),
        ProvisionedThroughput: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableProvisionedThroughput),
        ),
        Replicas: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsDynamoDbTableReplica)),
        ),
        RestoreSummary: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableRestoreSummary),
        ),
        SseDescription: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableSseDescription),
        ),
        StreamSpecification: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableStreamSpecification),
        ),
        TableId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TableName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TableSizeBytes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        TableStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeletionProtectionEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({ identifier: "AwsDynamoDbTableDetails" }),
  );

export type AwsDynamoDbTableDetails = {
  readonly AttributeDefinitions?: ReadonlyArray<AwsDynamoDbTableAttributeDefinition>;
  readonly BillingModeSummary?: AwsDynamoDbTableBillingModeSummary;
  readonly CreationDateTime?: typeof Schema_String.Type;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<AwsDynamoDbTableGlobalSecondaryIndex>;
  readonly GlobalTableVersion?: typeof Schema_String.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly KeySchema?: ReadonlyArray<AwsDynamoDbTableKeySchema>;
  readonly LatestStreamArn?: typeof Schema_String.Type;
  readonly LatestStreamLabel?: typeof Schema_String.Type;
  readonly LocalSecondaryIndexes?: ReadonlyArray<AwsDynamoDbTableLocalSecondaryIndex>;
  readonly ProvisionedThroughput?: AwsDynamoDbTableProvisionedThroughput;
  readonly Replicas?: ReadonlyArray<AwsDynamoDbTableReplica>;
  readonly RestoreSummary?: AwsDynamoDbTableRestoreSummary;
  readonly SseDescription?: AwsDynamoDbTableSseDescription;
  readonly StreamSpecification?: AwsDynamoDbTableStreamSpecification;
  readonly TableId?: typeof Schema_String.Type;
  readonly TableName?: typeof Schema_String.Type;
  readonly TableSizeBytes?: typeof Schema_Number.Type;
  readonly TableStatus?: typeof Schema_String.Type;
  readonly DeletionProtectionEnabled?: typeof Schema_Boolean.Type;
};

export const AwsCertificateManagerCertificateDetails: Schema_Codec<AwsCertificateManagerCertificateDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCertificateManagerCertificateDetails> =>
      Schema_Struct({
        CertificateAuthorityArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainValidationOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsCertificateManagerCertificateDomainValidationOption,
            ),
          ),
        ),
        ExtendedKeyUsages: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCertificateManagerCertificateExtendedKeyUsage),
          ),
        ),
        FailureReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImportedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InUseBy: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        IssuedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Issuer: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeyAlgorithm: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeyUsages: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCertificateManagerCertificateKeyUsage),
          ),
        ),
        NotAfter: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotBefore: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Options: Schema_optionalKey(
          optionalRestJsonMember(AwsCertificateManagerCertificateOptions),
        ),
        RenewalEligibility: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RenewalSummary: Schema_optionalKey(
          optionalRestJsonMember(
            AwsCertificateManagerCertificateRenewalSummary,
          ),
        ),
        Serial: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SignatureAlgorithm: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Subject: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubjectAlternativeNames: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsCertificateManagerCertificateDetails" }),
  );

export type AwsCertificateManagerCertificateDetails = {
  readonly CertificateAuthorityArn?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly DomainName?: typeof Schema_String.Type;
  readonly DomainValidationOptions?: ReadonlyArray<AwsCertificateManagerCertificateDomainValidationOption>;
  readonly ExtendedKeyUsages?: ReadonlyArray<AwsCertificateManagerCertificateExtendedKeyUsage>;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly ImportedAt?: typeof Schema_String.Type;
  readonly InUseBy?: ReadonlyArray<typeof Schema_String.Type>;
  readonly IssuedAt?: typeof Schema_String.Type;
  readonly Issuer?: typeof Schema_String.Type;
  readonly KeyAlgorithm?: typeof Schema_String.Type;
  readonly KeyUsages?: ReadonlyArray<AwsCertificateManagerCertificateKeyUsage>;
  readonly NotAfter?: typeof Schema_String.Type;
  readonly NotBefore?: typeof Schema_String.Type;
  readonly Options?: AwsCertificateManagerCertificateOptions;
  readonly RenewalEligibility?: typeof Schema_String.Type;
  readonly RenewalSummary?: AwsCertificateManagerCertificateRenewalSummary;
  readonly Serial?: typeof Schema_String.Type;
  readonly SignatureAlgorithm?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly Subject?: typeof Schema_String.Type;
  readonly SubjectAlternativeNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Type?: typeof Schema_String.Type;
};

export const Sequence: Schema_Codec<Sequence> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Sequence> =>
    Schema_Struct({
      Uid: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Actors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Actor).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      Endpoints: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkEndpoint).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      Signals: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Signal).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      SequenceIndicators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Indicator).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }).annotate({ identifier: "Sequence" }),
);

export type Sequence = {
  readonly Uid?: typeof Schema_String.Type;
  readonly Actors?: ReadonlyArray<Actor>;
  readonly Endpoints?: ReadonlyArray<NetworkEndpoint>;
  readonly Signals?: ReadonlyArray<Signal>;
  readonly SequenceIndicators?: ReadonlyArray<Indicator>;
};

export const AwsAutoScalingAutoScalingGroupDetails: Schema_Codec<AwsAutoScalingAutoScalingGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAutoScalingAutoScalingGroupDetails> =>
      Schema_Struct({
        LaunchConfigurationName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LoadBalancerNames: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        HealthCheckType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HealthCheckGracePeriod: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MixedInstancesPolicy: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails,
          ),
        ),
        AvailabilityZones: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetails,
            ),
          ),
        ),
        LaunchTemplate: Schema_optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecification,
          ),
        ),
        CapacityRebalance: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({ identifier: "AwsAutoScalingAutoScalingGroupDetails" }),
  );

export type AwsAutoScalingAutoScalingGroupDetails = {
  readonly LaunchConfigurationName?: typeof Schema_String.Type;
  readonly LoadBalancerNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly HealthCheckType?: typeof Schema_String.Type;
  readonly HealthCheckGracePeriod?: typeof Schema_Number.Type;
  readonly CreatedTime?: typeof Schema_String.Type;
  readonly MixedInstancesPolicy?: AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails;
  readonly AvailabilityZones?: ReadonlyArray<AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetails>;
  readonly LaunchTemplate?: AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecification;
  readonly CapacityRebalance?: typeof Schema_Boolean.Type;
};

export const AwsRdsDbInstanceDetails: Schema_Codec<AwsRdsDbInstanceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsRdsDbInstanceDetails> =>
      Schema_Struct({
        AssociatedRoles: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbInstanceAssociatedRole)),
        ),
        CACertificateIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBClusterIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBInstanceIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBInstanceClass: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbInstancePort: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DbiResourceId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeletionProtection: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Endpoint: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbInstanceEndpoint),
        ),
        Engine: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IAMDatabaseAuthenticationEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        InstanceCreateTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PubliclyAccessible: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        StorageEncrypted: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        TdeCredentialArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcSecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRdsDbInstanceVpcSecurityGroup),
          ),
        ),
        MultiAz: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        EnhancedMonitoringResourceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbInstanceStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MasterUsername: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AllocatedStorage: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PreferredBackupWindow: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BackupRetentionPeriod: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DbSecurityGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DbParameterGroups: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbParameterGroup)),
        ),
        AvailabilityZone: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSubnetGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbSubnetGroup),
        ),
        PreferredMaintenanceWindow: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PendingModifiedValues: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbPendingModifiedValues),
        ),
        LatestRestorableTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AutoMinorVersionUpgrade: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ReadReplicaSourceDBInstanceIdentifier: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReadReplicaDBInstanceIdentifiers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ReadReplicaDBClusterIdentifiers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        LicenseModel: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Iops: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OptionGroupMemberships: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbOptionGroupMembership)),
        ),
        CharacterSetName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecondaryAvailabilityZone: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StatusInfos: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbStatusInfo)),
        ),
        StorageType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainMemberships: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbDomainMembership)),
        ),
        CopyTagsToSnapshot: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        MonitoringInterval: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MonitoringRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PromotionTier: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Timezone: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PerformanceInsightsEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        PerformanceInsightsKmsKeyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PerformanceInsightsRetentionPeriod: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        EnabledCloudWatchLogsExports: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ProcessorFeatures: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbProcessorFeature)),
        ),
        ListenerEndpoint: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbInstanceEndpoint),
        ),
        MaxAllocatedStorage: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "AwsRdsDbInstanceDetails" }),
  );

export type AwsRdsDbInstanceDetails = {
  readonly AssociatedRoles?: ReadonlyArray<AwsRdsDbInstanceAssociatedRole>;
  readonly CACertificateIdentifier?: typeof Schema_String.Type;
  readonly DBClusterIdentifier?: typeof Schema_String.Type;
  readonly DBInstanceIdentifier?: typeof Schema_String.Type;
  readonly DBInstanceClass?: typeof Schema_String.Type;
  readonly DbInstancePort?: typeof Schema_Number.Type;
  readonly DbiResourceId?: typeof Schema_String.Type;
  readonly DBName?: typeof Schema_String.Type;
  readonly DeletionProtection?: typeof Schema_Boolean.Type;
  readonly Endpoint?: AwsRdsDbInstanceEndpoint;
  readonly Engine?: typeof Schema_String.Type;
  readonly EngineVersion?: typeof Schema_String.Type;
  readonly IAMDatabaseAuthenticationEnabled?: typeof Schema_Boolean.Type;
  readonly InstanceCreateTime?: typeof Schema_String.Type;
  readonly KmsKeyId?: typeof Schema_String.Type;
  readonly PubliclyAccessible?: typeof Schema_Boolean.Type;
  readonly StorageEncrypted?: typeof Schema_Boolean.Type;
  readonly TdeCredentialArn?: typeof Schema_String.Type;
  readonly VpcSecurityGroups?: ReadonlyArray<AwsRdsDbInstanceVpcSecurityGroup>;
  readonly MultiAz?: typeof Schema_Boolean.Type;
  readonly EnhancedMonitoringResourceArn?: typeof Schema_String.Type;
  readonly DbInstanceStatus?: typeof Schema_String.Type;
  readonly MasterUsername?: typeof Schema_String.Type;
  readonly AllocatedStorage?: typeof Schema_Number.Type;
  readonly PreferredBackupWindow?: typeof Schema_String.Type;
  readonly BackupRetentionPeriod?: typeof Schema_Number.Type;
  readonly DbSecurityGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly DbParameterGroups?: ReadonlyArray<AwsRdsDbParameterGroup>;
  readonly AvailabilityZone?: typeof Schema_String.Type;
  readonly DbSubnetGroup?: AwsRdsDbSubnetGroup;
  readonly PreferredMaintenanceWindow?: typeof Schema_String.Type;
  readonly PendingModifiedValues?: AwsRdsDbPendingModifiedValues;
  readonly LatestRestorableTime?: typeof Schema_String.Type;
  readonly AutoMinorVersionUpgrade?: typeof Schema_Boolean.Type;
  readonly ReadReplicaSourceDBInstanceIdentifier?: typeof Schema_String.Type;
  readonly ReadReplicaDBInstanceIdentifiers?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly ReadReplicaDBClusterIdentifiers?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly LicenseModel?: typeof Schema_String.Type;
  readonly Iops?: typeof Schema_Number.Type;
  readonly OptionGroupMemberships?: ReadonlyArray<AwsRdsDbOptionGroupMembership>;
  readonly CharacterSetName?: typeof Schema_String.Type;
  readonly SecondaryAvailabilityZone?: typeof Schema_String.Type;
  readonly StatusInfos?: ReadonlyArray<AwsRdsDbStatusInfo>;
  readonly StorageType?: typeof Schema_String.Type;
  readonly DomainMemberships?: ReadonlyArray<AwsRdsDbDomainMembership>;
  readonly CopyTagsToSnapshot?: typeof Schema_Boolean.Type;
  readonly MonitoringInterval?: typeof Schema_Number.Type;
  readonly MonitoringRoleArn?: typeof Schema_String.Type;
  readonly PromotionTier?: typeof Schema_Number.Type;
  readonly Timezone?: typeof Schema_String.Type;
  readonly PerformanceInsightsEnabled?: typeof Schema_Boolean.Type;
  readonly PerformanceInsightsKmsKeyId?: typeof Schema_String.Type;
  readonly PerformanceInsightsRetentionPeriod?: typeof Schema_Number.Type;
  readonly EnabledCloudWatchLogsExports?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly ProcessorFeatures?: ReadonlyArray<AwsRdsDbProcessorFeature>;
  readonly ListenerEndpoint?: AwsRdsDbInstanceEndpoint;
  readonly MaxAllocatedStorage?: typeof Schema_Number.Type;
};

export const AwsEcsClusterDetails: Schema_Codec<AwsEcsClusterDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsClusterDetails> =>
      Schema_Struct({
        ClusterArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ActiveServicesCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CapacityProviders: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ClusterSettings: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsClusterClusterSettingsDetails),
          ),
        ),
        Configuration: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsClusterConfigurationDetails),
        ),
        DefaultCapacityProviderStrategy: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsClusterDefaultCapacityProviderStrategyDetails),
          ),
        ),
        ClusterName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RegisteredContainerInstancesCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RunningTasksCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEcsClusterDetails" }),
  );

export type AwsEcsClusterDetails = {
  readonly ClusterArn?: typeof Schema_String.Type;
  readonly ActiveServicesCount?: typeof Schema_Number.Type;
  readonly CapacityProviders?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ClusterSettings?: ReadonlyArray<AwsEcsClusterClusterSettingsDetails>;
  readonly Configuration?: AwsEcsClusterConfigurationDetails;
  readonly DefaultCapacityProviderStrategy?: ReadonlyArray<AwsEcsClusterDefaultCapacityProviderStrategyDetails>;
  readonly ClusterName?: typeof Schema_String.Type;
  readonly RegisteredContainerInstancesCount?: typeof Schema_Number.Type;
  readonly RunningTasksCount?: typeof Schema_Number.Type;
  readonly Status?: typeof Schema_String.Type;
};

export const AwsEcsTaskDefinitionDetails: Schema_Codec<AwsEcsTaskDefinitionDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEcsTaskDefinitionDetails> =>
      Schema_Struct({
        ContainerDefinitions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsTaskDefinitionContainerDefinitionsDetails),
          ),
        ),
        Cpu: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ExecutionRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Family: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InferenceAccelerators: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsTaskDefinitionInferenceAcceleratorsDetails),
          ),
        ),
        IpcMode: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Memory: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkMode: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PidMode: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PlacementConstraints: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsTaskDefinitionPlacementConstraintsDetails),
          ),
        ),
        ProxyConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsTaskDefinitionProxyConfigurationDetails),
        ),
        RequiresCompatibilities: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        TaskRoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Volumes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsTaskDefinitionVolumesDetails),
          ),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEcsTaskDefinitionDetails" }),
  );

export type AwsEcsTaskDefinitionDetails = {
  readonly ContainerDefinitions?: ReadonlyArray<AwsEcsTaskDefinitionContainerDefinitionsDetails>;
  readonly Cpu?: typeof Schema_String.Type;
  readonly ExecutionRoleArn?: typeof Schema_String.Type;
  readonly Family?: typeof Schema_String.Type;
  readonly InferenceAccelerators?: ReadonlyArray<AwsEcsTaskDefinitionInferenceAcceleratorsDetails>;
  readonly IpcMode?: typeof Schema_String.Type;
  readonly Memory?: typeof Schema_String.Type;
  readonly NetworkMode?: typeof Schema_String.Type;
  readonly PidMode?: typeof Schema_String.Type;
  readonly PlacementConstraints?: ReadonlyArray<AwsEcsTaskDefinitionPlacementConstraintsDetails>;
  readonly ProxyConfiguration?: AwsEcsTaskDefinitionProxyConfigurationDetails;
  readonly RequiresCompatibilities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TaskRoleArn?: typeof Schema_String.Type;
  readonly Volumes?: ReadonlyArray<AwsEcsTaskDefinitionVolumesDetails>;
  readonly Status?: typeof Schema_String.Type;
};

export const AwsBackupBackupPlanBackupPlanDetails: Schema_Codec<AwsBackupBackupPlanBackupPlanDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsBackupBackupPlanBackupPlanDetails> =>
      Schema_Struct({
        BackupPlanName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AdvancedBackupSettings: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsBackupBackupPlanAdvancedBackupSettingsDetails),
          ),
        ),
        BackupPlanRule: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsBackupBackupPlanRuleDetails)),
        ),
      }).annotate({ identifier: "AwsBackupBackupPlanBackupPlanDetails" }),
  );

export type AwsBackupBackupPlanBackupPlanDetails = {
  readonly BackupPlanName?: typeof Schema_String.Type;
  readonly AdvancedBackupSettings?: ReadonlyArray<AwsBackupBackupPlanAdvancedBackupSettingsDetails>;
  readonly BackupPlanRule?: ReadonlyArray<AwsBackupBackupPlanRuleDetails>;
};

export const AwsEc2LaunchTemplateDetails: Schema_Codec<AwsEc2LaunchTemplateDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEc2LaunchTemplateDetails> =>
      Schema_Struct({
        LaunchTemplateName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LaunchTemplateData: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataDetails),
        ),
        DefaultVersionNumber: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        LatestVersionNumber: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "AwsEc2LaunchTemplateDetails" }),
  );

export type AwsEc2LaunchTemplateDetails = {
  readonly LaunchTemplateName?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly LaunchTemplateData?: AwsEc2LaunchTemplateDataDetails;
  readonly DefaultVersionNumber?: typeof Schema_Number.Type;
  readonly LatestVersionNumber?: typeof Schema_Number.Type;
};

export const AwsStepFunctionStateMachineDetails: Schema_Codec<AwsStepFunctionStateMachineDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsStepFunctionStateMachineDetails> =>
      Schema_Struct({
        Label: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LoggingConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsStepFunctionStateMachineLoggingConfigurationDetails,
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StateMachineArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TracingConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsStepFunctionStateMachineTracingConfigurationDetails,
          ),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsStepFunctionStateMachineDetails" }),
  );

export type AwsStepFunctionStateMachineDetails = {
  readonly Label?: typeof Schema_String.Type;
  readonly LoggingConfiguration?: AwsStepFunctionStateMachineLoggingConfigurationDetails;
  readonly Name?: typeof Schema_String.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly StateMachineArn?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly TracingConfiguration?: AwsStepFunctionStateMachineTracingConfigurationDetails;
  readonly Type?: typeof Schema_String.Type;
};

export const AwsAthenaWorkGroupDetails: Schema_Codec<AwsAthenaWorkGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsAthenaWorkGroupDetails> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        State: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Configuration: Schema_optionalKey(
          optionalRestJsonMember(AwsAthenaWorkGroupConfigurationDetails),
        ),
      }).annotate({ identifier: "AwsAthenaWorkGroupDetails" }),
  );

export type AwsAthenaWorkGroupDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly State?: typeof Schema_String.Type;
  readonly Configuration?: AwsAthenaWorkGroupConfigurationDetails;
};

export const AwsEventsEndpointDetails: Schema_Codec<AwsEventsEndpointDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsEventsEndpointDetails> =>
      Schema_Struct({
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EndpointId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EndpointUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EventBuses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEventsEndpointEventBusesDetails),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicationConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsEventsEndpointReplicationConfigDetails),
        ),
        RoleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RoutingConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsEventsEndpointRoutingConfigDetails),
        ),
        State: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StateReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEventsEndpointDetails" }),
  );

export type AwsEventsEndpointDetails = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EndpointId?: typeof Schema_String.Type;
  readonly EndpointUrl?: typeof Schema_String.Type;
  readonly EventBuses?: ReadonlyArray<AwsEventsEndpointEventBusesDetails>;
  readonly Name?: typeof Schema_String.Type;
  readonly ReplicationConfig?: AwsEventsEndpointReplicationConfigDetails;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly RoutingConfig?: AwsEventsEndpointRoutingConfigDetails;
  readonly State?: typeof Schema_String.Type;
  readonly StateReason?: typeof Schema_String.Type;
};

export const SensitiveDataDetections: Schema_Codec<SensitiveDataDetections> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SensitiveDataDetections> =>
      Schema_Struct({
        Count: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Occurrences: Schema_optionalKey(optionalRestJsonMember(Occurrences)),
      }).annotate({ identifier: "SensitiveDataDetections" }),
  );

export type SensitiveDataDetections = {
  readonly Count?: typeof Schema_Number.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly Occurrences?: Occurrences;
};

export const CustomDataIdentifiersDetections: Schema_Codec<CustomDataIdentifiersDetections> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomDataIdentifiersDetections> =>
      Schema_Struct({
        Count: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Occurrences: Schema_optionalKey(optionalRestJsonMember(Occurrences)),
      }).annotate({ identifier: "CustomDataIdentifiersDetections" }),
  );

export type CustomDataIdentifiersDetections = {
  readonly Count?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Occurrences?: Occurrences;
};

export const AwsCloudFrontDistributionOrigins: Schema_Codec<AwsCloudFrontDistributionOrigins> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudFrontDistributionOrigins> =>
      Schema_Struct({
        Items: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudFrontDistributionOriginItem),
          ),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionOrigins" }),
  );

export type AwsCloudFrontDistributionOrigins = {
  readonly Items?: ReadonlyArray<AwsCloudFrontDistributionOriginItem>;
};

export const AwsCloudFrontDistributionOriginGroups: Schema_Codec<AwsCloudFrontDistributionOriginGroups> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudFrontDistributionOriginGroups> =>
      Schema_Struct({
        Items: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudFrontDistributionOriginGroup),
          ),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionOriginGroups" }),
  );

export type AwsCloudFrontDistributionOriginGroups = {
  readonly Items?: ReadonlyArray<AwsCloudFrontDistributionOriginGroup>;
};

export const AwsWafv2WebAclActionDetails: Schema_Codec<AwsWafv2WebAclActionDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2WebAclActionDetails> =>
      Schema_Struct({
        Allow: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2ActionAllowDetails),
        ),
        Block: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2ActionBlockDetails),
        ),
      }).annotate({ identifier: "AwsWafv2WebAclActionDetails" }),
  );

export type AwsWafv2WebAclActionDetails = {
  readonly Allow?: AwsWafv2ActionAllowDetails;
  readonly Block?: AwsWafv2ActionBlockDetails;
};

export const AwsWafv2RulesActionDetails: Schema_Codec<AwsWafv2RulesActionDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2RulesActionDetails> =>
      Schema_Struct({
        Allow: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2ActionAllowDetails),
        ),
        Block: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2ActionBlockDetails),
        ),
        Captcha: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2RulesActionCaptchaDetails),
        ),
        Count: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2RulesActionCountDetails),
        ),
      }).annotate({ identifier: "AwsWafv2RulesActionDetails" }),
  );

export type AwsWafv2RulesActionDetails = {
  readonly Allow?: AwsWafv2ActionAllowDetails;
  readonly Block?: AwsWafv2ActionBlockDetails;
  readonly Captcha?: AwsWafv2RulesActionCaptchaDetails;
  readonly Count?: AwsWafv2RulesActionCountDetails;
};

export const AwsGuardDutyDetectorDataSourcesDetails: Schema_Codec<AwsGuardDutyDetectorDataSourcesDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsGuardDutyDetectorDataSourcesDetails> =>
      Schema_Struct({
        CloudTrail: Schema_optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesCloudTrailDetails,
          ),
        ),
        DnsLogs: Schema_optionalKey(
          optionalRestJsonMember(AwsGuardDutyDetectorDataSourcesDnsLogsDetails),
        ),
        FlowLogs: Schema_optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesFlowLogsDetails,
          ),
        ),
        Kubernetes: Schema_optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesKubernetesDetails,
          ),
        ),
        MalwareProtection: Schema_optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails,
          ),
        ),
        S3Logs: Schema_optionalKey(
          optionalRestJsonMember(AwsGuardDutyDetectorDataSourcesS3LogsDetails),
        ),
      }).annotate({ identifier: "AwsGuardDutyDetectorDataSourcesDetails" }),
  );

export type AwsGuardDutyDetectorDataSourcesDetails = {
  readonly CloudTrail?: AwsGuardDutyDetectorDataSourcesCloudTrailDetails;
  readonly DnsLogs?: AwsGuardDutyDetectorDataSourcesDnsLogsDetails;
  readonly FlowLogs?: AwsGuardDutyDetectorDataSourcesFlowLogsDetails;
  readonly Kubernetes?: AwsGuardDutyDetectorDataSourcesKubernetesDetails;
  readonly MalwareProtection?: AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails;
  readonly S3Logs?: AwsGuardDutyDetectorDataSourcesS3LogsDetails;
};

export const AwsMskClusterClusterInfoDetails: Schema_Codec<AwsMskClusterClusterInfoDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsMskClusterClusterInfoDetails> =>
      Schema_Struct({
        EncryptionInfo: Schema_optionalKey(
          optionalRestJsonMember(AwsMskClusterClusterInfoEncryptionInfoDetails),
        ),
        CurrentVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NumberOfBrokerNodes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ClusterName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientAuthentication: Schema_optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationDetails,
          ),
        ),
        EnhancedMonitoring: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsMskClusterClusterInfoDetails" }),
  );

export type AwsMskClusterClusterInfoDetails = {
  readonly EncryptionInfo?: AwsMskClusterClusterInfoEncryptionInfoDetails;
  readonly CurrentVersion?: typeof Schema_String.Type;
  readonly NumberOfBrokerNodes?: typeof Schema_Number.Type;
  readonly ClusterName?: typeof Schema_String.Type;
  readonly ClientAuthentication?: AwsMskClusterClusterInfoClientAuthenticationDetails;
  readonly EnhancedMonitoring?: typeof Schema_String.Type;
};

export const FirewallPolicyStatelessCustomActionsDetails: Schema_Codec<FirewallPolicyStatelessCustomActionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FirewallPolicyStatelessCustomActionsDetails> =>
      Schema_Struct({
        ActionDefinition: Schema_optionalKey(
          optionalRestJsonMember(StatelessCustomActionDefinition),
        ),
        ActionName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({
        identifier: "FirewallPolicyStatelessCustomActionsDetails",
      }),
  );

export type FirewallPolicyStatelessCustomActionsDetails = {
  readonly ActionDefinition?: StatelessCustomActionDefinition;
  readonly ActionName?: typeof Schema_String.Type;
};

export const RuleGroupSourceCustomActionsDetails: Schema_Codec<RuleGroupSourceCustomActionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleGroupSourceCustomActionsDetails> =>
      Schema_Struct({
        ActionDefinition: Schema_optionalKey(
          optionalRestJsonMember(StatelessCustomActionDefinition),
        ),
        ActionName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "RuleGroupSourceCustomActionsDetails" }),
  );

export type RuleGroupSourceCustomActionsDetails = {
  readonly ActionDefinition?: StatelessCustomActionDefinition;
  readonly ActionName?: typeof Schema_String.Type;
};

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails: Schema_Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails> =>
      Schema_Struct({
        Predicate: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails,
          ),
        ),
      }).annotate({
        identifier: "AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails",
      }),
  );

export type AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails = {
  readonly Predicate?: AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails;
};

export const AwsS3BucketNotificationConfigurationFilter: Schema_Codec<AwsS3BucketNotificationConfigurationFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketNotificationConfigurationFilter> =>
      Schema_Struct({
        S3KeyFilter: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketNotificationConfigurationS3KeyFilter,
          ),
        ),
      }).annotate({ identifier: "AwsS3BucketNotificationConfigurationFilter" }),
  );

export type AwsS3BucketNotificationConfigurationFilter = {
  readonly S3KeyFilter?: AwsS3BucketNotificationConfigurationS3KeyFilter;
};

export const RuleGroupSourceStatelessRulesDetails: Schema_Codec<RuleGroupSourceStatelessRulesDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleGroupSourceStatelessRulesDetails> =>
      Schema_Struct({
        Priority: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleDefinition: Schema_optionalKey(
          optionalRestJsonMember(RuleGroupSourceStatelessRuleDefinition),
        ),
      }).annotate({ identifier: "RuleGroupSourceStatelessRulesDetails" }),
  );

export type RuleGroupSourceStatelessRulesDetails = {
  readonly Priority?: typeof Schema_Number.Type;
  readonly RuleDefinition?: RuleGroupSourceStatelessRuleDefinition;
};

export const FindingsTrendsFilters: Schema_Codec<FindingsTrendsFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingsTrendsFilters> =>
      Schema_Struct({
        CompositeFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(FindingsTrendsCompositeFilter)),
        ),
        CompositeOperator: Schema_optionalKey(
          optionalRestJsonMember(AllowedOperators),
        ),
      }).annotate({ identifier: "FindingsTrendsFilters" }),
  );

export type FindingsTrendsFilters = {
  readonly CompositeFilters?: ReadonlyArray<FindingsTrendsCompositeFilter>;
  readonly CompositeOperator?: AllowedOperators;
};

export const ResourcesTrendsFilters: Schema_Codec<ResourcesTrendsFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesTrendsFilters> =>
      Schema_Struct({
        CompositeFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesTrendsCompositeFilter)),
        ),
        CompositeOperator: Schema_optionalKey(
          optionalRestJsonMember(AllowedOperators),
        ),
      }).annotate({ identifier: "ResourcesTrendsFilters" }),
  );

export type ResourcesTrendsFilters = {
  readonly CompositeFilters?: ReadonlyArray<ResourcesTrendsCompositeFilter>;
  readonly CompositeOperator?: AllowedOperators;
};

export const SecurityControlsConfiguration: Schema_Codec<SecurityControlsConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityControlsConfiguration> =>
      Schema_Struct({
        EnabledSecurityControlIdentifiers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DisabledSecurityControlIdentifiers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SecurityControlCustomParameters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SecurityControlCustomParameter)),
        ),
      }).annotate({ identifier: "SecurityControlsConfiguration" }),
  );

export type SecurityControlsConfiguration = {
  readonly EnabledSecurityControlIdentifiers?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly DisabledSecurityControlIdentifiers?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly SecurityControlCustomParameters?: ReadonlyArray<SecurityControlCustomParameter>;
};

export const AutomationRulesConfig: Schema_Codec<AutomationRulesConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutomationRulesConfig> =>
      Schema_Struct({
        RuleArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleStatus: Schema_optionalKey(optionalRestJsonMember(RuleStatus)),
        RuleOrder: Schema_optionalKey(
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
        RuleName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsTerminal: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Criteria: Schema_optionalKey(
          optionalRestJsonMember(AutomationRulesFindingFilters),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AutomationRulesAction).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        CreatedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AutomationRulesConfig" }),
  );

export type AutomationRulesConfig = {
  readonly RuleArn?: typeof Schema_String.Type;
  readonly RuleStatus?: RuleStatus;
  readonly RuleOrder?: typeof Schema_Number.Type;
  readonly RuleName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly IsTerminal?: typeof Schema_Boolean.Type;
  readonly Criteria?: AutomationRulesFindingFilters;
  readonly Actions?: ReadonlyArray<AutomationRulesAction>;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly UpdatedAt?: typeof Schema_String.Type;
  readonly CreatedBy?: typeof Schema_String.Type;
};

export const UpdateAutomationRulesRequestItem: Schema_Codec<UpdateAutomationRulesRequestItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateAutomationRulesRequestItem> =>
      Schema_Struct({
        RuleArn: Schema_String.check(schemaPattern),
        RuleStatus: Schema_optionalKey(optionalRestJsonMember(RuleStatus)),
        RuleOrder: Schema_optionalKey(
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
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsTerminal: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Criteria: Schema_optionalKey(
          optionalRestJsonMember(AutomationRulesFindingFilters),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AutomationRulesAction).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "UpdateAutomationRulesRequestItem" }),
  );

export type UpdateAutomationRulesRequestItem = {
  readonly RuleArn: typeof Schema_String.Type;
  readonly RuleStatus?: RuleStatus;
  readonly RuleOrder?: typeof Schema_Number.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly RuleName?: typeof Schema_String.Type;
  readonly IsTerminal?: typeof Schema_Boolean.Type;
  readonly Criteria?: AutomationRulesFindingFilters;
  readonly Actions?: ReadonlyArray<AutomationRulesAction>;
};

export const Insight: Schema_Codec<Insight> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Insight> =>
    Schema_Struct({
      InsightArn: Schema_String.check(schemaPattern),
      Name: Schema_String.check(schemaPattern),
      Filters: AwsSecurityFindingFilters,
      GroupByAttribute: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "Insight" }),
);

export type Insight = {
  readonly InsightArn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Filters: AwsSecurityFindingFilters;
  readonly GroupByAttribute: typeof Schema_String.Type;
};

export const CompositeFilter: Schema_Codec<CompositeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CompositeFilter> =>
      Schema_Struct({
        StringFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(OcsfStringFilter)),
        ),
        DateFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(OcsfDateFilter)),
        ),
        BooleanFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(OcsfBooleanFilter)),
        ),
        NumberFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(OcsfNumberFilter)),
        ),
        MapFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(OcsfMapFilter)),
        ),
        IpFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(OcsfIpFilter)),
        ),
        NestedCompositeFilters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<CompositeFilter> => CompositeFilter,
              ),
            ),
          ),
        ),
        Operator: Schema_optionalKey(optionalRestJsonMember(AllowedOperators)),
      }).annotate({ identifier: "CompositeFilter" }),
  );

export type CompositeFilter = {
  readonly StringFilters?: ReadonlyArray<OcsfStringFilter>;
  readonly DateFilters?: ReadonlyArray<OcsfDateFilter>;
  readonly BooleanFilters?: ReadonlyArray<OcsfBooleanFilter>;
  readonly NumberFilters?: ReadonlyArray<OcsfNumberFilter>;
  readonly MapFilters?: ReadonlyArray<OcsfMapFilter>;
  readonly IpFilters?: ReadonlyArray<OcsfIpFilter>;
  readonly NestedCompositeFilters?: ReadonlyArray<CompositeFilter>;
  readonly Operator?: AllowedOperators;
};

export const ResourcesCompositeFilter: Schema_Codec<ResourcesCompositeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesCompositeFilter> =>
      Schema_Struct({
        StringFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesStringFilter)),
        ),
        DateFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesDateFilter)),
        ),
        NumberFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesNumberFilter)),
        ),
        MapFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesMapFilter)),
        ),
        NestedCompositeFilters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<ResourcesCompositeFilter> =>
                  ResourcesCompositeFilter,
              ),
            ),
          ),
        ),
        Operator: Schema_optionalKey(optionalRestJsonMember(AllowedOperators)),
      }).annotate({ identifier: "ResourcesCompositeFilter" }),
  );

export type ResourcesCompositeFilter = {
  readonly StringFilters?: ReadonlyArray<ResourcesStringFilter>;
  readonly DateFilters?: ReadonlyArray<ResourcesDateFilter>;
  readonly NumberFilters?: ReadonlyArray<ResourcesNumberFilter>;
  readonly MapFilters?: ReadonlyArray<ResourcesMapFilter>;
  readonly NestedCompositeFilters?: ReadonlyArray<ResourcesCompositeFilter>;
  readonly Operator?: AllowedOperators;
};

export const CspmProviderSummary: Schema_Codec<CspmProviderSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CspmProviderSummary> =>
      Schema_Struct({
        ProviderName: Schema_optionalKey(
          optionalRestJsonMember(CspmConnectorProviderName),
        ),
        ConnectorStatus: Schema_optionalKey(
          optionalRestJsonMember(CspmConnectorStatus),
        ),
        ProviderConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CspmProviderDetail),
        ),
      }).annotate({ identifier: "CspmProviderSummary" }),
  );

export type CspmProviderSummary = {
  readonly ProviderName?: CspmConnectorProviderName;
  readonly ConnectorStatus?: CspmConnectorStatus;
  readonly ProviderConfiguration?: CspmProviderDetail;
};

export const ProviderSummary: Schema_Codec<ProviderSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProviderSummary> =>
      Schema_Struct({
        ProviderName: Schema_optionalKey(
          optionalRestJsonMember(ConnectorProviderName),
        ),
        ConnectorStatus: Schema_optionalKey(
          optionalRestJsonMember(ConnectorStatus),
        ),
        ProviderConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ProviderDetail),
        ),
      }).annotate({ identifier: "ProviderSummary" }),
  );

export type ProviderSummary = {
  readonly ProviderName?: ConnectorProviderName;
  readonly ConnectorStatus?: ConnectorStatus;
  readonly ProviderConfiguration?: ProviderDetail;
};

export const Action: Schema_Codec<Action> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Action> =>
    Schema_Struct({
      ActionType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NetworkConnectionAction: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectionAction),
      ),
      AwsApiCallAction: Schema_optionalKey(
        optionalRestJsonMember(AwsApiCallAction),
      ),
      DnsRequestAction: Schema_optionalKey(
        optionalRestJsonMember(DnsRequestAction),
      ),
      PortProbeAction: Schema_optionalKey(
        optionalRestJsonMember(PortProbeAction),
      ),
    }).annotate({ identifier: "Action" }),
);

export type Action = {
  readonly ActionType?: typeof Schema_String.Type;
  readonly NetworkConnectionAction?: NetworkConnectionAction;
  readonly AwsApiCallAction?: AwsApiCallAction;
  readonly DnsRequestAction?: DnsRequestAction;
  readonly PortProbeAction?: PortProbeAction;
};

export const SecurityControlDefinition: Schema_Codec<SecurityControlDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityControlDefinition> =>
      Schema_Struct({
        SecurityControlId: Schema_String.check(schemaPattern),
        Title: Schema_String.check(schemaPattern),
        Description: Schema_String.check(schemaPattern),
        RemediationUrl: Schema_String.check(schemaPattern),
        SeverityRating: SeverityRating,
        CurrentRegionAvailability: RegionAvailabilityStatus,
        CustomizableProperties: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SecurityControlProperty)),
        ),
        ParameterDefinitions: Schema_optionalKey(
          optionalRestJsonMember(ParameterDefinitions),
        ),
        Provider: Schema_optionalKey(
          optionalRestJsonMember(SecurityControlsProvider),
        ),
      }).annotate({ identifier: "SecurityControlDefinition" }),
  );

export type SecurityControlDefinition = {
  readonly SecurityControlId: typeof Schema_String.Type;
  readonly Title: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly RemediationUrl: typeof Schema_String.Type;
  readonly SeverityRating: SeverityRating;
  readonly CurrentRegionAvailability: RegionAvailabilityStatus;
  readonly CustomizableProperties?: ReadonlyArray<SecurityControlProperty>;
  readonly ParameterDefinitions?: ParameterDefinitions;
  readonly Provider?: SecurityControlsProvider;
};

export const Detection: Schema_Codec<Detection> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Detection> =>
      Schema_Struct({
        Sequence: Schema_optionalKey(optionalRestJsonMember(Sequence)),
      }).annotate({ identifier: "Detection" }),
  );

export type Detection = {
  readonly Sequence?: Sequence;
};

export const AwsBackupBackupPlanDetails: Schema_Codec<AwsBackupBackupPlanDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsBackupBackupPlanDetails> =>
      Schema_Struct({
        BackupPlan: Schema_optionalKey(
          optionalRestJsonMember(AwsBackupBackupPlanBackupPlanDetails),
        ),
        BackupPlanArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BackupPlanId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VersionId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsBackupBackupPlanDetails" }),
  );

export type AwsBackupBackupPlanDetails = {
  readonly BackupPlan?: AwsBackupBackupPlanBackupPlanDetails;
  readonly BackupPlanArn?: typeof Schema_String.Type;
  readonly BackupPlanId?: typeof Schema_String.Type;
  readonly VersionId?: typeof Schema_String.Type;
};

export const SensitiveDataResult: Schema_Codec<SensitiveDataResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SensitiveDataResult> =>
      Schema_Struct({
        Category: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Detections: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SensitiveDataDetections)),
        ),
        TotalCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "SensitiveDataResult" }),
  );

export type SensitiveDataResult = {
  readonly Category?: typeof Schema_String.Type;
  readonly Detections?: ReadonlyArray<SensitiveDataDetections>;
  readonly TotalCount?: typeof Schema_Number.Type;
};

export const CustomDataIdentifiersResult: Schema_Codec<CustomDataIdentifiersResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomDataIdentifiersResult> =>
      Schema_Struct({
        Detections: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(CustomDataIdentifiersDetections)),
        ),
        TotalCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "CustomDataIdentifiersResult" }),
  );

export type CustomDataIdentifiersResult = {
  readonly Detections?: ReadonlyArray<CustomDataIdentifiersDetections>;
  readonly TotalCount?: typeof Schema_Number.Type;
};

export const AwsCloudFrontDistributionDetails: Schema_Codec<AwsCloudFrontDistributionDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsCloudFrontDistributionDetails> =>
      Schema_Struct({
        CacheBehaviors: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionCacheBehaviors),
        ),
        DefaultCacheBehavior: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionDefaultCacheBehavior),
        ),
        DefaultRootObject: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ETag: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Logging: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionLogging),
        ),
        Origins: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionOrigins),
        ),
        OriginGroups: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionOriginGroups),
        ),
        ViewerCertificate: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionViewerCertificate),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        WebAclId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionDetails" }),
  );

export type AwsCloudFrontDistributionDetails = {
  readonly CacheBehaviors?: AwsCloudFrontDistributionCacheBehaviors;
  readonly DefaultCacheBehavior?: AwsCloudFrontDistributionDefaultCacheBehavior;
  readonly DefaultRootObject?: typeof Schema_String.Type;
  readonly DomainName?: typeof Schema_String.Type;
  readonly ETag?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_String.Type;
  readonly Logging?: AwsCloudFrontDistributionLogging;
  readonly Origins?: AwsCloudFrontDistributionOrigins;
  readonly OriginGroups?: AwsCloudFrontDistributionOriginGroups;
  readonly ViewerCertificate?: AwsCloudFrontDistributionViewerCertificate;
  readonly Status?: typeof Schema_String.Type;
  readonly WebAclId?: typeof Schema_String.Type;
};

export const AwsWafv2RulesDetails: Schema_Codec<AwsWafv2RulesDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2RulesDetails> =>
      Schema_Struct({
        Action: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2RulesActionDetails),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OverrideAction: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Priority: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        VisibilityConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2VisibilityConfigDetails),
        ),
      }).annotate({ identifier: "AwsWafv2RulesDetails" }),
  );

export type AwsWafv2RulesDetails = {
  readonly Action?: AwsWafv2RulesActionDetails;
  readonly Name?: typeof Schema_String.Type;
  readonly OverrideAction?: typeof Schema_String.Type;
  readonly Priority?: typeof Schema_Number.Type;
  readonly VisibilityConfig?: AwsWafv2VisibilityConfigDetails;
};

export const AwsGuardDutyDetectorDetails: Schema_Codec<AwsGuardDutyDetectorDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsGuardDutyDetectorDetails> =>
      Schema_Struct({
        DataSources: Schema_optionalKey(
          optionalRestJsonMember(AwsGuardDutyDetectorDataSourcesDetails),
        ),
        Features: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsGuardDutyDetectorFeaturesDetails),
          ),
        ),
        FindingPublishingFrequency: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceRole: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsGuardDutyDetectorDetails" }),
  );

export type AwsGuardDutyDetectorDetails = {
  readonly DataSources?: AwsGuardDutyDetectorDataSourcesDetails;
  readonly Features?: ReadonlyArray<AwsGuardDutyDetectorFeaturesDetails>;
  readonly FindingPublishingFrequency?: typeof Schema_String.Type;
  readonly ServiceRole?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
};

export const AwsMskClusterDetails: Schema_Codec<AwsMskClusterDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsMskClusterDetails> =>
      Schema_Struct({
        ClusterInfo: Schema_optionalKey(
          optionalRestJsonMember(AwsMskClusterClusterInfoDetails),
        ),
      }).annotate({ identifier: "AwsMskClusterDetails" }),
  );

export type AwsMskClusterDetails = {
  readonly ClusterInfo?: AwsMskClusterClusterInfoDetails;
};

export const FirewallPolicyDetails: Schema_Codec<FirewallPolicyDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FirewallPolicyDetails> =>
      Schema_Struct({
        StatefulRuleGroupReferences: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FirewallPolicyStatefulRuleGroupReferencesDetails),
          ),
        ),
        StatelessCustomActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FirewallPolicyStatelessCustomActionsDetails),
          ),
        ),
        StatelessDefaultActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        StatelessFragmentDefaultActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        StatelessRuleGroupReferences: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FirewallPolicyStatelessRuleGroupReferencesDetails),
          ),
        ),
      }).annotate({ identifier: "FirewallPolicyDetails" }),
  );

export type FirewallPolicyDetails = {
  readonly StatefulRuleGroupReferences?: ReadonlyArray<FirewallPolicyStatefulRuleGroupReferencesDetails>;
  readonly StatelessCustomActions?: ReadonlyArray<FirewallPolicyStatelessCustomActionsDetails>;
  readonly StatelessDefaultActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly StatelessFragmentDefaultActions?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly StatelessRuleGroupReferences?: ReadonlyArray<FirewallPolicyStatelessRuleGroupReferencesDetails>;
};

export const AwsS3BucketBucketLifecycleConfigurationRulesDetails: Schema_Codec<AwsS3BucketBucketLifecycleConfigurationRulesDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketBucketLifecycleConfigurationRulesDetails> =>
      Schema_Struct({
        AbortIncompleteMultipartUpload: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetails,
          ),
        ),
        ExpirationDate: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ExpirationInDays: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ExpiredObjectDeleteMarker: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Filter: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails,
          ),
        ),
        ID: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NoncurrentVersionExpirationInDays: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        NoncurrentVersionTransitions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetails,
            ),
          ),
        ),
        Prefix: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Transitions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetails,
            ),
          ),
        ),
      }).annotate({
        identifier: "AwsS3BucketBucketLifecycleConfigurationRulesDetails",
      }),
  );

export type AwsS3BucketBucketLifecycleConfigurationRulesDetails = {
  readonly AbortIncompleteMultipartUpload?: AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetails;
  readonly ExpirationDate?: typeof Schema_String.Type;
  readonly ExpirationInDays?: typeof Schema_Number.Type;
  readonly ExpiredObjectDeleteMarker?: typeof Schema_Boolean.Type;
  readonly Filter?: AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails;
  readonly ID?: typeof Schema_String.Type;
  readonly NoncurrentVersionExpirationInDays?: typeof Schema_Number.Type;
  readonly NoncurrentVersionTransitions?: ReadonlyArray<AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetails>;
  readonly Prefix?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly Transitions?: ReadonlyArray<AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetails>;
};

export const AwsS3BucketNotificationConfigurationDetail: Schema_Codec<AwsS3BucketNotificationConfigurationDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketNotificationConfigurationDetail> =>
      Schema_Struct({
        Events: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Filter: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketNotificationConfigurationFilter),
        ),
        Destination: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsS3BucketNotificationConfigurationDetail" }),
  );

export type AwsS3BucketNotificationConfigurationDetail = {
  readonly Events?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Filter?: AwsS3BucketNotificationConfigurationFilter;
  readonly Destination?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const RuleGroupSourceStatelessRulesAndCustomActionsDetails: Schema_Codec<RuleGroupSourceStatelessRulesAndCustomActionsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleGroupSourceStatelessRulesAndCustomActionsDetails> =>
      Schema_Struct({
        CustomActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RuleGroupSourceCustomActionsDetails),
          ),
        ),
        StatelessRules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RuleGroupSourceStatelessRulesDetails),
          ),
        ),
      }).annotate({
        identifier: "RuleGroupSourceStatelessRulesAndCustomActionsDetails",
      }),
  );

export type RuleGroupSourceStatelessRulesAndCustomActionsDetails = {
  readonly CustomActions?: ReadonlyArray<RuleGroupSourceCustomActionsDetails>;
  readonly StatelessRules?: ReadonlyArray<RuleGroupSourceStatelessRulesDetails>;
};

export const SecurityHubPolicy: Schema_Codec<SecurityHubPolicy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityHubPolicy> =>
      Schema_Struct({
        ServiceEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        EnabledStandardIdentifiers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SecurityControlsConfiguration: Schema_optionalKey(
          optionalRestJsonMember(SecurityControlsConfiguration),
        ),
      }).annotate({ identifier: "SecurityHubPolicy" }),
  );

export type SecurityHubPolicy = {
  readonly ServiceEnabled?: typeof Schema_Boolean.Type;
  readonly EnabledStandardIdentifiers?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly SecurityControlsConfiguration?: SecurityControlsConfiguration;
};

export const OcsfFindingFilters: Schema_Codec<OcsfFindingFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OcsfFindingFilters> =>
      Schema_Struct({
        CompositeFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(CompositeFilter)),
        ),
        CompositeOperator: Schema_optionalKey(
          optionalRestJsonMember(AllowedOperators),
        ),
      }).annotate({ identifier: "OcsfFindingFilters" }),
  );

export type OcsfFindingFilters = {
  readonly CompositeFilters?: ReadonlyArray<CompositeFilter>;
  readonly CompositeOperator?: AllowedOperators;
};

export const ResourcesFilters: Schema_Codec<ResourcesFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourcesFilters> =>
      Schema_Struct({
        CompositeFilters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesCompositeFilter)),
        ),
        CompositeOperator: Schema_optionalKey(
          optionalRestJsonMember(AllowedOperators),
        ),
      }).annotate({ identifier: "ResourcesFilters" }),
  );

export type ResourcesFilters = {
  readonly CompositeFilters?: ReadonlyArray<ResourcesCompositeFilter>;
  readonly CompositeOperator?: AllowedOperators;
};

export const CspmConnectorSummary: Schema_Codec<CspmConnectorSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CspmConnectorSummary> =>
      Schema_Struct({
        ConnectorArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ConnectorId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProviderSummary: Schema_optionalKey(
          optionalRestJsonMember(CspmProviderSummary),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        CreatedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnablementStatus: Schema_optionalKey(
          optionalRestJsonMember(CspmEnablementStatus),
        ),
      }).annotate({ identifier: "CspmConnectorSummary" }),
  );

export type CspmConnectorSummary = {
  readonly ConnectorArn?: typeof Schema_String.Type;
  readonly ConnectorId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ProviderSummary?: CspmProviderSummary;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly CreatedBy?: typeof Schema_String.Type;
  readonly EnablementStatus?: CspmEnablementStatus;
};

export const ConnectorSummary: Schema_Codec<ConnectorSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectorSummary> =>
      Schema_Struct({
        ConnectorArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ConnectorId: Schema_String.check(schemaPattern),
        Name: Schema_String.check(schemaPattern),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProviderSummary: ProviderSummary,
        CreatedAt: Schema_String.annotate({ format: "date-time" }),
        EnablementStatus: Schema_optionalKey(
          optionalRestJsonMember(EnablementStatus),
        ),
        EnablementStatusReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "ConnectorSummary" }),
  );

export type ConnectorSummary = {
  readonly ConnectorArn?: typeof Schema_String.Type;
  readonly ConnectorId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ProviderSummary: ProviderSummary;
  readonly CreatedAt: typeof Schema_String.Type;
  readonly EnablementStatus?: EnablementStatus;
  readonly EnablementStatusReason?: typeof Schema_String.Type;
};

export const ClassificationResult: Schema_Codec<ClassificationResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ClassificationResult> =>
      Schema_Struct({
        MimeType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SizeClassified: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AdditionalOccurrences: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(ClassificationStatus),
        ),
        SensitiveData: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SensitiveDataResult)),
        ),
        CustomDataIdentifiers: Schema_optionalKey(
          optionalRestJsonMember(CustomDataIdentifiersResult),
        ),
      }).annotate({ identifier: "ClassificationResult" }),
  );

export type ClassificationResult = {
  readonly MimeType?: typeof Schema_String.Type;
  readonly SizeClassified?: typeof Schema_Number.Type;
  readonly AdditionalOccurrences?: typeof Schema_Boolean.Type;
  readonly Status?: ClassificationStatus;
  readonly SensitiveData?: ReadonlyArray<SensitiveDataResult>;
  readonly CustomDataIdentifiers?: CustomDataIdentifiersResult;
};

export const AwsWafv2WebAclDetails: Schema_Codec<AwsWafv2WebAclDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2WebAclDetails> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ManagedbyFirewallManager: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Capacity: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CaptchaConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2WebAclCaptchaConfigDetails),
        ),
        DefaultAction: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2WebAclActionDetails),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafv2RulesDetails)),
        ),
        VisibilityConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2VisibilityConfigDetails),
        ),
      }).annotate({ identifier: "AwsWafv2WebAclDetails" }),
  );

export type AwsWafv2WebAclDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly ManagedbyFirewallManager?: typeof Schema_Boolean.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Capacity?: typeof Schema_Number.Type;
  readonly CaptchaConfig?: AwsWafv2WebAclCaptchaConfigDetails;
  readonly DefaultAction?: AwsWafv2WebAclActionDetails;
  readonly Description?: typeof Schema_String.Type;
  readonly Rules?: ReadonlyArray<AwsWafv2RulesDetails>;
  readonly VisibilityConfig?: AwsWafv2VisibilityConfigDetails;
};

export const AwsWafv2RuleGroupDetails: Schema_Codec<AwsWafv2RuleGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsWafv2RuleGroupDetails> =>
      Schema_Struct({
        Capacity: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafv2RulesDetails)),
        ),
        Scope: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VisibilityConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2VisibilityConfigDetails),
        ),
      }).annotate({ identifier: "AwsWafv2RuleGroupDetails" }),
  );

export type AwsWafv2RuleGroupDetails = {
  readonly Capacity?: typeof Schema_Number.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Rules?: ReadonlyArray<AwsWafv2RulesDetails>;
  readonly Scope?: typeof Schema_String.Type;
  readonly VisibilityConfig?: AwsWafv2VisibilityConfigDetails;
};

export const AwsNetworkFirewallFirewallPolicyDetails: Schema_Codec<AwsNetworkFirewallFirewallPolicyDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsNetworkFirewallFirewallPolicyDetails> =>
      Schema_Struct({
        FirewallPolicy: Schema_optionalKey(
          optionalRestJsonMember(FirewallPolicyDetails),
        ),
        FirewallPolicyArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallPolicyId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallPolicyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsNetworkFirewallFirewallPolicyDetails" }),
  );

export type AwsNetworkFirewallFirewallPolicyDetails = {
  readonly FirewallPolicy?: FirewallPolicyDetails;
  readonly FirewallPolicyArn?: typeof Schema_String.Type;
  readonly FirewallPolicyId?: typeof Schema_String.Type;
  readonly FirewallPolicyName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
};

export const AwsS3BucketBucketLifecycleConfigurationDetails: Schema_Codec<AwsS3BucketBucketLifecycleConfigurationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketBucketLifecycleConfigurationDetails> =>
      Schema_Struct({
        Rules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsS3BucketBucketLifecycleConfigurationRulesDetails),
          ),
        ),
      }).annotate({
        identifier: "AwsS3BucketBucketLifecycleConfigurationDetails",
      }),
  );

export type AwsS3BucketBucketLifecycleConfigurationDetails = {
  readonly Rules?: ReadonlyArray<AwsS3BucketBucketLifecycleConfigurationRulesDetails>;
};

export const AwsS3BucketNotificationConfiguration: Schema_Codec<AwsS3BucketNotificationConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketNotificationConfiguration> =>
      Schema_Struct({
        Configurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsS3BucketNotificationConfigurationDetail),
          ),
        ),
      }).annotate({ identifier: "AwsS3BucketNotificationConfiguration" }),
  );

export type AwsS3BucketNotificationConfiguration = {
  readonly Configurations?: ReadonlyArray<AwsS3BucketNotificationConfigurationDetail>;
};

export const RuleGroupSource: Schema_Codec<RuleGroupSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleGroupSource> =>
      Schema_Struct({
        RulesSourceList: Schema_optionalKey(
          optionalRestJsonMember(RuleGroupSourceListDetails),
        ),
        RulesString: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StatefulRules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RuleGroupSourceStatefulRulesDetails),
          ),
        ),
        StatelessRulesAndCustomActions: Schema_optionalKey(
          optionalRestJsonMember(
            RuleGroupSourceStatelessRulesAndCustomActionsDetails,
          ),
        ),
      }).annotate({ identifier: "RuleGroupSource" }),
  );

export type RuleGroupSource = {
  readonly RulesSourceList?: RuleGroupSourceListDetails;
  readonly RulesString?: typeof Schema_String.Type;
  readonly StatefulRules?: ReadonlyArray<RuleGroupSourceStatefulRulesDetails>;
  readonly StatelessRulesAndCustomActions?: RuleGroupSourceStatelessRulesAndCustomActionsDetails;
};

export const Policy: Schema_Codec<Policy> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Policy> =>
    Schema_Union(
      [
        Schema_Struct({
          SecurityHub: SecurityHubPolicy,
        }).annotate({ title: "SecurityHub" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "Policy" }),
);

export type Policy = {
  readonly SecurityHub: SecurityHubPolicy;
};

export const GroupByRule: Schema_Codec<GroupByRule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GroupByRule> =>
      Schema_Struct({
        Filters: Schema_optionalKey(optionalRestJsonMember(OcsfFindingFilters)),
        GroupByField: GroupByField,
      }).annotate({ identifier: "GroupByRule" }),
  );

export type GroupByRule = {
  readonly Filters?: OcsfFindingFilters;
  readonly GroupByField: GroupByField;
};

export const FindingsOutput: Schema_Codec<FindingsOutput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FindingsOutput> =>
      Schema_Struct({
        Format: FindingsExportFormat,
        Filters: Schema_optionalKey(optionalRestJsonMember(OcsfFindingFilters)),
        SelectedFields: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FindingsSelectableField).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "FindingsOutput" }),
  );

export type FindingsOutput = {
  readonly Format: FindingsExportFormat;
  readonly Filters?: OcsfFindingFilters;
  readonly SelectedFields?: ReadonlyArray<FindingsSelectableField>;
};

export const Criteria: Schema_Codec<Criteria> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Criteria> =>
    Schema_Union(
      [
        Schema_Struct({
          OcsfFindingCriteria: OcsfFindingFilters,
        }).annotate({ title: "OcsfFindingCriteria" }),
        Schema_Struct({
          ResourceCriteria: ResourcesFilters,
        }).annotate({ title: "ResourceCriteria" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "Criteria" }),
);

export type Criteria =
  | {
      readonly OcsfFindingCriteria: OcsfFindingFilters;
    }
  | {
      readonly ResourceCriteria: ResourcesFilters;
    };

export const ResourceGroupByRule: Schema_Codec<ResourceGroupByRule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceGroupByRule> =>
      Schema_Struct({
        GroupByField: ResourceGroupByField,
        Filters: Schema_optionalKey(optionalRestJsonMember(ResourcesFilters)),
      }).annotate({ identifier: "ResourceGroupByRule" }),
  );

export type ResourceGroupByRule = {
  readonly GroupByField: ResourceGroupByField;
  readonly Filters?: ResourcesFilters;
};

export const DataClassificationDetails: Schema_Codec<DataClassificationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataClassificationDetails> =>
      Schema_Struct({
        DetailedResultsLocation: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Result: Schema_optionalKey(
          optionalRestJsonMember(ClassificationResult),
        ),
      }).annotate({ identifier: "DataClassificationDetails" }),
  );

export type DataClassificationDetails = {
  readonly DetailedResultsLocation?: typeof Schema_String.Type;
  readonly Result?: ClassificationResult;
};

export const AwsS3BucketDetails: Schema_Codec<AwsS3BucketDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsS3BucketDetails> =>
      Schema_Struct({
        OwnerId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OwnerName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OwnerAccountId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServerSideEncryptionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketServerSideEncryptionConfiguration),
        ),
        BucketLifecycleConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationDetails,
          ),
        ),
        PublicAccessBlockConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsS3AccountPublicAccessBlockDetails),
        ),
        AccessControlList: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BucketLoggingConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketLoggingConfiguration),
        ),
        BucketWebsiteConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketWebsiteConfiguration),
        ),
        BucketNotificationConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketNotificationConfiguration),
        ),
        BucketVersioningConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketBucketVersioningConfiguration),
        ),
        ObjectLockConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketObjectLockConfiguration),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsS3BucketDetails" }),
  );

export type AwsS3BucketDetails = {
  readonly OwnerId?: typeof Schema_String.Type;
  readonly OwnerName?: typeof Schema_String.Type;
  readonly OwnerAccountId?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly ServerSideEncryptionConfiguration?: AwsS3BucketServerSideEncryptionConfiguration;
  readonly BucketLifecycleConfiguration?: AwsS3BucketBucketLifecycleConfigurationDetails;
  readonly PublicAccessBlockConfiguration?: AwsS3AccountPublicAccessBlockDetails;
  readonly AccessControlList?: typeof Schema_String.Type;
  readonly BucketLoggingConfiguration?: AwsS3BucketLoggingConfiguration;
  readonly BucketWebsiteConfiguration?: AwsS3BucketWebsiteConfiguration;
  readonly BucketNotificationConfiguration?: AwsS3BucketNotificationConfiguration;
  readonly BucketVersioningConfiguration?: AwsS3BucketBucketVersioningConfiguration;
  readonly ObjectLockConfiguration?: AwsS3BucketObjectLockConfiguration;
  readonly Name?: typeof Schema_String.Type;
};

export const RuleGroupDetails: Schema_Codec<RuleGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleGroupDetails> =>
      Schema_Struct({
        RuleVariables: Schema_optionalKey(
          optionalRestJsonMember(RuleGroupVariables),
        ),
        RulesSource: Schema_optionalKey(
          optionalRestJsonMember(RuleGroupSource),
        ),
      }).annotate({ identifier: "RuleGroupDetails" }),
  );

export type RuleGroupDetails = {
  readonly RuleVariables?: RuleGroupVariables;
  readonly RulesSource?: RuleGroupSource;
};

export const ExportOutput: Schema_Codec<ExportOutput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExportOutput> =>
      Schema_Union(
        [
          Schema_Struct({
            Findings: FindingsOutput,
          }).annotate({ title: "Findings" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ExportOutput" }),
  );

export type ExportOutput = {
  readonly Findings: FindingsOutput;
};

export const AwsNetworkFirewallRuleGroupDetails: Schema_Codec<AwsNetworkFirewallRuleGroupDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsNetworkFirewallRuleGroupDetails> =>
      Schema_Struct({
        Capacity: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroup: Schema_optionalKey(optionalRestJsonMember(RuleGroupDetails)),
        RuleGroupArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroupId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroupName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsNetworkFirewallRuleGroupDetails" }),
  );

export type AwsNetworkFirewallRuleGroupDetails = {
  readonly Capacity?: typeof Schema_Number.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly RuleGroup?: RuleGroupDetails;
  readonly RuleGroupArn?: typeof Schema_String.Type;
  readonly RuleGroupId?: typeof Schema_String.Type;
  readonly RuleGroupName?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const ResourceDetails: Schema_Codec<ResourceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceDetails> =>
      Schema_Struct({
        AwsAutoScalingAutoScalingGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsAutoScalingAutoScalingGroupDetails),
        ),
        AwsCodeBuildProject: Schema_optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectDetails),
        ),
        AwsCloudFrontDistribution: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionDetails),
        ),
        AwsEc2Instance: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2InstanceDetails),
        ),
        AwsEc2NetworkInterface: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2NetworkInterfaceDetails),
        ),
        AwsEc2SecurityGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2SecurityGroupDetails),
        ),
        AwsEc2Volume: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2VolumeDetails),
        ),
        AwsEc2Vpc: Schema_optionalKey(optionalRestJsonMember(AwsEc2VpcDetails)),
        AwsEc2Eip: Schema_optionalKey(optionalRestJsonMember(AwsEc2EipDetails)),
        AwsEc2Subnet: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2SubnetDetails),
        ),
        AwsEc2NetworkAcl: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2NetworkAclDetails),
        ),
        AwsElbv2LoadBalancer: Schema_optionalKey(
          optionalRestJsonMember(AwsElbv2LoadBalancerDetails),
        ),
        AwsElasticBeanstalkEnvironment: Schema_optionalKey(
          optionalRestJsonMember(AwsElasticBeanstalkEnvironmentDetails),
        ),
        AwsElasticsearchDomain: Schema_optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainDetails),
        ),
        AwsS3Bucket: Schema_optionalKey(
          optionalRestJsonMember(AwsS3BucketDetails),
        ),
        AwsS3AccountPublicAccessBlock: Schema_optionalKey(
          optionalRestJsonMember(AwsS3AccountPublicAccessBlockDetails),
        ),
        AwsS3Object: Schema_optionalKey(
          optionalRestJsonMember(AwsS3ObjectDetails),
        ),
        AwsSecretsManagerSecret: Schema_optionalKey(
          optionalRestJsonMember(AwsSecretsManagerSecretDetails),
        ),
        AwsIamAccessKey: Schema_optionalKey(
          optionalRestJsonMember(AwsIamAccessKeyDetails),
        ),
        AwsIamUser: Schema_optionalKey(
          optionalRestJsonMember(AwsIamUserDetails),
        ),
        AwsIamPolicy: Schema_optionalKey(
          optionalRestJsonMember(AwsIamPolicyDetails),
        ),
        AwsApiGatewayV2Stage: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayV2StageDetails),
        ),
        AwsApiGatewayV2Api: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayV2ApiDetails),
        ),
        AwsDynamoDbTable: Schema_optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableDetails),
        ),
        AwsApiGatewayStage: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayStageDetails),
        ),
        AwsApiGatewayRestApi: Schema_optionalKey(
          optionalRestJsonMember(AwsApiGatewayRestApiDetails),
        ),
        AwsCloudTrailTrail: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudTrailTrailDetails),
        ),
        AwsSsmPatchCompliance: Schema_optionalKey(
          optionalRestJsonMember(AwsSsmPatchComplianceDetails),
        ),
        AwsCertificateManagerCertificate: Schema_optionalKey(
          optionalRestJsonMember(AwsCertificateManagerCertificateDetails),
        ),
        AwsRedshiftCluster: Schema_optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterDetails),
        ),
        AwsElbLoadBalancer: Schema_optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerDetails),
        ),
        AwsIamGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsIamGroupDetails),
        ),
        AwsIamRole: Schema_optionalKey(
          optionalRestJsonMember(AwsIamRoleDetails),
        ),
        AwsKmsKey: Schema_optionalKey(optionalRestJsonMember(AwsKmsKeyDetails)),
        AwsLambdaFunction: Schema_optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionDetails),
        ),
        AwsLambdaLayerVersion: Schema_optionalKey(
          optionalRestJsonMember(AwsLambdaLayerVersionDetails),
        ),
        AwsRdsDbInstance: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbInstanceDetails),
        ),
        AwsSnsTopic: Schema_optionalKey(
          optionalRestJsonMember(AwsSnsTopicDetails),
        ),
        AwsSqsQueue: Schema_optionalKey(
          optionalRestJsonMember(AwsSqsQueueDetails),
        ),
        AwsWafWebAcl: Schema_optionalKey(
          optionalRestJsonMember(AwsWafWebAclDetails),
        ),
        AwsRdsDbSnapshot: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbSnapshotDetails),
        ),
        AwsRdsDbClusterSnapshot: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbClusterSnapshotDetails),
        ),
        AwsRdsDbCluster: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbClusterDetails),
        ),
        AwsEcsCluster: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsClusterDetails),
        ),
        AwsEcsContainer: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsContainerDetails),
        ),
        AwsEcsTaskDefinition: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsTaskDefinitionDetails),
        ),
        Container: Schema_optionalKey(optionalRestJsonMember(ContainerDetails)),
        Other: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        AwsRdsEventSubscription: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsEventSubscriptionDetails),
        ),
        AwsEcsService: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsServiceDetails),
        ),
        AwsAutoScalingLaunchConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AwsAutoScalingLaunchConfigurationDetails),
        ),
        AwsEc2VpnConnection: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2VpnConnectionDetails),
        ),
        AwsEcrContainerImage: Schema_optionalKey(
          optionalRestJsonMember(AwsEcrContainerImageDetails),
        ),
        AwsOpenSearchServiceDomain: Schema_optionalKey(
          optionalRestJsonMember(AwsOpenSearchServiceDomainDetails),
        ),
        AwsEc2VpcEndpointService: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2VpcEndpointServiceDetails),
        ),
        AwsXrayEncryptionConfig: Schema_optionalKey(
          optionalRestJsonMember(AwsXrayEncryptionConfigDetails),
        ),
        AwsWafRateBasedRule: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRateBasedRuleDetails),
        ),
        AwsWafRegionalRateBasedRule: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRegionalRateBasedRuleDetails),
        ),
        AwsEcrRepository: Schema_optionalKey(
          optionalRestJsonMember(AwsEcrRepositoryDetails),
        ),
        AwsEksCluster: Schema_optionalKey(
          optionalRestJsonMember(AwsEksClusterDetails),
        ),
        AwsNetworkFirewallFirewallPolicy: Schema_optionalKey(
          optionalRestJsonMember(AwsNetworkFirewallFirewallPolicyDetails),
        ),
        AwsNetworkFirewallFirewall: Schema_optionalKey(
          optionalRestJsonMember(AwsNetworkFirewallFirewallDetails),
        ),
        AwsNetworkFirewallRuleGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsNetworkFirewallRuleGroupDetails),
        ),
        AwsRdsDbSecurityGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsRdsDbSecurityGroupDetails),
        ),
        AwsKinesisStream: Schema_optionalKey(
          optionalRestJsonMember(AwsKinesisStreamDetails),
        ),
        AwsEc2TransitGateway: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2TransitGatewayDetails),
        ),
        AwsEfsAccessPoint: Schema_optionalKey(
          optionalRestJsonMember(AwsEfsAccessPointDetails),
        ),
        AwsCloudFormationStack: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudFormationStackDetails),
        ),
        AwsCloudWatchAlarm: Schema_optionalKey(
          optionalRestJsonMember(AwsCloudWatchAlarmDetails),
        ),
        AwsEc2VpcPeeringConnection: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2VpcPeeringConnectionDetails),
        ),
        AwsWafRegionalRuleGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRegionalRuleGroupDetails),
        ),
        AwsWafRegionalRule: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRegionalRuleDetails),
        ),
        AwsWafRegionalWebAcl: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRegionalWebAclDetails),
        ),
        AwsWafRule: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRuleDetails),
        ),
        AwsWafRuleGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsWafRuleGroupDetails),
        ),
        AwsEcsTask: Schema_optionalKey(
          optionalRestJsonMember(AwsEcsTaskDetails),
        ),
        AwsBackupBackupVault: Schema_optionalKey(
          optionalRestJsonMember(AwsBackupBackupVaultDetails),
        ),
        AwsBackupBackupPlan: Schema_optionalKey(
          optionalRestJsonMember(AwsBackupBackupPlanDetails),
        ),
        AwsBackupRecoveryPoint: Schema_optionalKey(
          optionalRestJsonMember(AwsBackupRecoveryPointDetails),
        ),
        AwsEc2LaunchTemplate: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDetails),
        ),
        AwsSageMakerNotebookInstance: Schema_optionalKey(
          optionalRestJsonMember(AwsSageMakerNotebookInstanceDetails),
        ),
        AwsWafv2WebAcl: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2WebAclDetails),
        ),
        AwsWafv2RuleGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsWafv2RuleGroupDetails),
        ),
        AwsEc2RouteTable: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2RouteTableDetails),
        ),
        AwsAmazonMqBroker: Schema_optionalKey(
          optionalRestJsonMember(AwsAmazonMqBrokerDetails),
        ),
        AwsAppSyncGraphQlApi: Schema_optionalKey(
          optionalRestJsonMember(AwsAppSyncGraphQlApiDetails),
        ),
        AwsEventSchemasRegistry: Schema_optionalKey(
          optionalRestJsonMember(AwsEventSchemasRegistryDetails),
        ),
        AwsGuardDutyDetector: Schema_optionalKey(
          optionalRestJsonMember(AwsGuardDutyDetectorDetails),
        ),
        AwsStepFunctionStateMachine: Schema_optionalKey(
          optionalRestJsonMember(AwsStepFunctionStateMachineDetails),
        ),
        AwsAthenaWorkGroup: Schema_optionalKey(
          optionalRestJsonMember(AwsAthenaWorkGroupDetails),
        ),
        AwsEventsEventbus: Schema_optionalKey(
          optionalRestJsonMember(AwsEventsEventbusDetails),
        ),
        AwsDmsEndpoint: Schema_optionalKey(
          optionalRestJsonMember(AwsDmsEndpointDetails),
        ),
        AwsEventsEndpoint: Schema_optionalKey(
          optionalRestJsonMember(AwsEventsEndpointDetails),
        ),
        AwsDmsReplicationTask: Schema_optionalKey(
          optionalRestJsonMember(AwsDmsReplicationTaskDetails),
        ),
        AwsDmsReplicationInstance: Schema_optionalKey(
          optionalRestJsonMember(AwsDmsReplicationInstanceDetails),
        ),
        AwsRoute53HostedZone: Schema_optionalKey(
          optionalRestJsonMember(AwsRoute53HostedZoneDetails),
        ),
        AwsMskCluster: Schema_optionalKey(
          optionalRestJsonMember(AwsMskClusterDetails),
        ),
        AwsS3AccessPoint: Schema_optionalKey(
          optionalRestJsonMember(AwsS3AccessPointDetails),
        ),
        AwsEc2ClientVpnEndpoint: Schema_optionalKey(
          optionalRestJsonMember(AwsEc2ClientVpnEndpointDetails),
        ),
        CodeRepository: Schema_optionalKey(
          optionalRestJsonMember(CodeRepositoryDetails),
        ),
        AzureResource: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Json.annotate({ expected: "JSON value" }),
          ),
        ),
      }).annotate({ identifier: "ResourceDetails" }),
  );

export type ResourceDetails = {
  readonly AwsAutoScalingAutoScalingGroup?: AwsAutoScalingAutoScalingGroupDetails;
  readonly AwsCodeBuildProject?: AwsCodeBuildProjectDetails;
  readonly AwsCloudFrontDistribution?: AwsCloudFrontDistributionDetails;
  readonly AwsEc2Instance?: AwsEc2InstanceDetails;
  readonly AwsEc2NetworkInterface?: AwsEc2NetworkInterfaceDetails;
  readonly AwsEc2SecurityGroup?: AwsEc2SecurityGroupDetails;
  readonly AwsEc2Volume?: AwsEc2VolumeDetails;
  readonly AwsEc2Vpc?: AwsEc2VpcDetails;
  readonly AwsEc2Eip?: AwsEc2EipDetails;
  readonly AwsEc2Subnet?: AwsEc2SubnetDetails;
  readonly AwsEc2NetworkAcl?: AwsEc2NetworkAclDetails;
  readonly AwsElbv2LoadBalancer?: AwsElbv2LoadBalancerDetails;
  readonly AwsElasticBeanstalkEnvironment?: AwsElasticBeanstalkEnvironmentDetails;
  readonly AwsElasticsearchDomain?: AwsElasticsearchDomainDetails;
  readonly AwsS3Bucket?: AwsS3BucketDetails;
  readonly AwsS3AccountPublicAccessBlock?: AwsS3AccountPublicAccessBlockDetails;
  readonly AwsS3Object?: AwsS3ObjectDetails;
  readonly AwsSecretsManagerSecret?: AwsSecretsManagerSecretDetails;
  readonly AwsIamAccessKey?: AwsIamAccessKeyDetails;
  readonly AwsIamUser?: AwsIamUserDetails;
  readonly AwsIamPolicy?: AwsIamPolicyDetails;
  readonly AwsApiGatewayV2Stage?: AwsApiGatewayV2StageDetails;
  readonly AwsApiGatewayV2Api?: AwsApiGatewayV2ApiDetails;
  readonly AwsDynamoDbTable?: AwsDynamoDbTableDetails;
  readonly AwsApiGatewayStage?: AwsApiGatewayStageDetails;
  readonly AwsApiGatewayRestApi?: AwsApiGatewayRestApiDetails;
  readonly AwsCloudTrailTrail?: AwsCloudTrailTrailDetails;
  readonly AwsSsmPatchCompliance?: AwsSsmPatchComplianceDetails;
  readonly AwsCertificateManagerCertificate?: AwsCertificateManagerCertificateDetails;
  readonly AwsRedshiftCluster?: AwsRedshiftClusterDetails;
  readonly AwsElbLoadBalancer?: AwsElbLoadBalancerDetails;
  readonly AwsIamGroup?: AwsIamGroupDetails;
  readonly AwsIamRole?: AwsIamRoleDetails;
  readonly AwsKmsKey?: AwsKmsKeyDetails;
  readonly AwsLambdaFunction?: AwsLambdaFunctionDetails;
  readonly AwsLambdaLayerVersion?: AwsLambdaLayerVersionDetails;
  readonly AwsRdsDbInstance?: AwsRdsDbInstanceDetails;
  readonly AwsSnsTopic?: AwsSnsTopicDetails;
  readonly AwsSqsQueue?: AwsSqsQueueDetails;
  readonly AwsWafWebAcl?: AwsWafWebAclDetails;
  readonly AwsRdsDbSnapshot?: AwsRdsDbSnapshotDetails;
  readonly AwsRdsDbClusterSnapshot?: AwsRdsDbClusterSnapshotDetails;
  readonly AwsRdsDbCluster?: AwsRdsDbClusterDetails;
  readonly AwsEcsCluster?: AwsEcsClusterDetails;
  readonly AwsEcsContainer?: AwsEcsContainerDetails;
  readonly AwsEcsTaskDefinition?: AwsEcsTaskDefinitionDetails;
  readonly Container?: ContainerDetails;
  readonly Other?: FieldMap;
  readonly AwsRdsEventSubscription?: AwsRdsEventSubscriptionDetails;
  readonly AwsEcsService?: AwsEcsServiceDetails;
  readonly AwsAutoScalingLaunchConfiguration?: AwsAutoScalingLaunchConfigurationDetails;
  readonly AwsEc2VpnConnection?: AwsEc2VpnConnectionDetails;
  readonly AwsEcrContainerImage?: AwsEcrContainerImageDetails;
  readonly AwsOpenSearchServiceDomain?: AwsOpenSearchServiceDomainDetails;
  readonly AwsEc2VpcEndpointService?: AwsEc2VpcEndpointServiceDetails;
  readonly AwsXrayEncryptionConfig?: AwsXrayEncryptionConfigDetails;
  readonly AwsWafRateBasedRule?: AwsWafRateBasedRuleDetails;
  readonly AwsWafRegionalRateBasedRule?: AwsWafRegionalRateBasedRuleDetails;
  readonly AwsEcrRepository?: AwsEcrRepositoryDetails;
  readonly AwsEksCluster?: AwsEksClusterDetails;
  readonly AwsNetworkFirewallFirewallPolicy?: AwsNetworkFirewallFirewallPolicyDetails;
  readonly AwsNetworkFirewallFirewall?: AwsNetworkFirewallFirewallDetails;
  readonly AwsNetworkFirewallRuleGroup?: AwsNetworkFirewallRuleGroupDetails;
  readonly AwsRdsDbSecurityGroup?: AwsRdsDbSecurityGroupDetails;
  readonly AwsKinesisStream?: AwsKinesisStreamDetails;
  readonly AwsEc2TransitGateway?: AwsEc2TransitGatewayDetails;
  readonly AwsEfsAccessPoint?: AwsEfsAccessPointDetails;
  readonly AwsCloudFormationStack?: AwsCloudFormationStackDetails;
  readonly AwsCloudWatchAlarm?: AwsCloudWatchAlarmDetails;
  readonly AwsEc2VpcPeeringConnection?: AwsEc2VpcPeeringConnectionDetails;
  readonly AwsWafRegionalRuleGroup?: AwsWafRegionalRuleGroupDetails;
  readonly AwsWafRegionalRule?: AwsWafRegionalRuleDetails;
  readonly AwsWafRegionalWebAcl?: AwsWafRegionalWebAclDetails;
  readonly AwsWafRule?: AwsWafRuleDetails;
  readonly AwsWafRuleGroup?: AwsWafRuleGroupDetails;
  readonly AwsEcsTask?: AwsEcsTaskDetails;
  readonly AwsBackupBackupVault?: AwsBackupBackupVaultDetails;
  readonly AwsBackupBackupPlan?: AwsBackupBackupPlanDetails;
  readonly AwsBackupRecoveryPoint?: AwsBackupRecoveryPointDetails;
  readonly AwsEc2LaunchTemplate?: AwsEc2LaunchTemplateDetails;
  readonly AwsSageMakerNotebookInstance?: AwsSageMakerNotebookInstanceDetails;
  readonly AwsWafv2WebAcl?: AwsWafv2WebAclDetails;
  readonly AwsWafv2RuleGroup?: AwsWafv2RuleGroupDetails;
  readonly AwsEc2RouteTable?: AwsEc2RouteTableDetails;
  readonly AwsAmazonMqBroker?: AwsAmazonMqBrokerDetails;
  readonly AwsAppSyncGraphQlApi?: AwsAppSyncGraphQlApiDetails;
  readonly AwsEventSchemasRegistry?: AwsEventSchemasRegistryDetails;
  readonly AwsGuardDutyDetector?: AwsGuardDutyDetectorDetails;
  readonly AwsStepFunctionStateMachine?: AwsStepFunctionStateMachineDetails;
  readonly AwsAthenaWorkGroup?: AwsAthenaWorkGroupDetails;
  readonly AwsEventsEventbus?: AwsEventsEventbusDetails;
  readonly AwsDmsEndpoint?: AwsDmsEndpointDetails;
  readonly AwsEventsEndpoint?: AwsEventsEndpointDetails;
  readonly AwsDmsReplicationTask?: AwsDmsReplicationTaskDetails;
  readonly AwsDmsReplicationInstance?: AwsDmsReplicationInstanceDetails;
  readonly AwsRoute53HostedZone?: AwsRoute53HostedZoneDetails;
  readonly AwsMskCluster?: AwsMskClusterDetails;
  readonly AwsS3AccessPoint?: AwsS3AccessPointDetails;
  readonly AwsEc2ClientVpnEndpoint?: AwsEc2ClientVpnEndpointDetails;
  readonly CodeRepository?: CodeRepositoryDetails;
  readonly AzureResource?: typeof Schema_Json.Type;
};

export const Resource: Schema_Codec<Resource> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Resource> =>
    Schema_Struct({
      Type: Schema_String.check(schemaPattern),
      Id: Schema_String.check(schemaPattern),
      Partition: Schema_optionalKey(optionalRestJsonMember(Partition)),
      Region: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Provider: Schema_optionalKey(optionalRestJsonMember(CloudProviderName)),
      Owner: Schema_optionalKey(optionalRestJsonMember(ResourceOwner)),
      ResourceRole: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
      DataClassification: Schema_optionalKey(
        optionalRestJsonMember(DataClassificationDetails),
      ),
      Details: Schema_optionalKey(optionalRestJsonMember(ResourceDetails)),
      ApplicationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ApplicationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "Resource" }),
);

export type Resource = {
  readonly Type: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Partition?: Partition;
  readonly Region?: typeof Schema_String.Type;
  readonly Provider?: CloudProviderName;
  readonly Owner?: ResourceOwner;
  readonly ResourceRole?: typeof Schema_String.Type;
  readonly Tags?: FieldMap;
  readonly DataClassification?: DataClassificationDetails;
  readonly Details?: ResourceDetails;
  readonly ApplicationName?: typeof Schema_String.Type;
  readonly ApplicationArn?: typeof Schema_String.Type;
};

export const AwsSecurityFinding: Schema_Codec<AwsSecurityFinding> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AwsSecurityFinding> =>
      Schema_Struct({
        SchemaVersion: Schema_String.check(schemaPattern),
        Id: Schema_String.check(schemaPattern),
        ProductArn: Schema_String.check(schemaPattern),
        ProductName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CompanyName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Region: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GeneratorId: Schema_String.check(schemaPattern),
        AwsAccountId: Schema_String.check(schemaPattern),
        Types: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        FirstObservedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastObservedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedAt: Schema_String.check(schemaPattern),
        UpdatedAt: Schema_String.check(schemaPattern),
        Severity: Schema_optionalKey(optionalRestJsonMember(Severity)),
        Confidence: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Criticality: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Title: Schema_String.check(schemaPattern),
        Description: Schema_String.check(schemaPattern),
        Remediation: Schema_optionalKey(optionalRestJsonMember(Remediation)),
        SourceUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProductFields: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        UserDefinedFields: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
        Malware: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Malware)),
        ),
        Network: Schema_optionalKey(optionalRestJsonMember(Network)),
        NetworkPath: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NetworkPathComponent)),
        ),
        Process: Schema_optionalKey(optionalRestJsonMember(ProcessDetails)),
        Threats: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Threat)),
        ),
        ThreatIntelIndicators: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ThreatIntelIndicator)),
        ),
        Resources: Schema_Array(Resource),
        Compliance: Schema_optionalKey(optionalRestJsonMember(Compliance)),
        VerificationState: Schema_optionalKey(
          optionalRestJsonMember(VerificationState),
        ),
        WorkflowState: Schema_optionalKey(
          optionalRestJsonMember(WorkflowState),
        ),
        Workflow: Schema_optionalKey(optionalRestJsonMember(Workflow)),
        RecordState: Schema_optionalKey(optionalRestJsonMember(RecordState)),
        RelatedFindings: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(RelatedFinding)),
        ),
        Note: Schema_optionalKey(optionalRestJsonMember(Note)),
        Vulnerabilities: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Vulnerability)),
        ),
        PatchSummary: Schema_optionalKey(optionalRestJsonMember(PatchSummary)),
        Action: Schema_optionalKey(optionalRestJsonMember(Action)),
        FindingProviderFields: Schema_optionalKey(
          optionalRestJsonMember(FindingProviderFields),
        ),
        Sample: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
        GeneratorDetails: Schema_optionalKey(
          optionalRestJsonMember(GeneratorDetails),
        ),
        ProcessedAt: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AwsAccountName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Detection: Schema_optionalKey(optionalRestJsonMember(Detection)),
      }).annotate({ identifier: "AwsSecurityFinding" }),
  );

export type AwsSecurityFinding = {
  readonly SchemaVersion: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly ProductArn: typeof Schema_String.Type;
  readonly ProductName?: typeof Schema_String.Type;
  readonly CompanyName?: typeof Schema_String.Type;
  readonly Region?: typeof Schema_String.Type;
  readonly GeneratorId: typeof Schema_String.Type;
  readonly AwsAccountId: typeof Schema_String.Type;
  readonly Types?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FirstObservedAt?: typeof Schema_String.Type;
  readonly LastObservedAt?: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_String.Type;
  readonly UpdatedAt: typeof Schema_String.Type;
  readonly Severity?: Severity;
  readonly Confidence?: typeof Schema_Number.Type;
  readonly Criticality?: typeof Schema_Number.Type;
  readonly Title: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly Remediation?: Remediation;
  readonly SourceUrl?: typeof Schema_String.Type;
  readonly ProductFields?: FieldMap;
  readonly UserDefinedFields?: FieldMap;
  readonly Malware?: ReadonlyArray<Malware>;
  readonly Network?: Network;
  readonly NetworkPath?: ReadonlyArray<NetworkPathComponent>;
  readonly Process?: ProcessDetails;
  readonly Threats?: ReadonlyArray<Threat>;
  readonly ThreatIntelIndicators?: ReadonlyArray<ThreatIntelIndicator>;
  readonly Resources: ReadonlyArray<Resource>;
  readonly Compliance?: Compliance;
  readonly VerificationState?: VerificationState;
  readonly WorkflowState?: WorkflowState;
  readonly Workflow?: Workflow;
  readonly RecordState?: RecordState;
  readonly RelatedFindings?: ReadonlyArray<RelatedFinding>;
  readonly Note?: Note;
  readonly Vulnerabilities?: ReadonlyArray<Vulnerability>;
  readonly PatchSummary?: PatchSummary;
  readonly Action?: Action;
  readonly FindingProviderFields?: FindingProviderFields;
  readonly Sample?: typeof Schema_Boolean.Type;
  readonly GeneratorDetails?: GeneratorDetails;
  readonly ProcessedAt?: typeof Schema_String.Type;
  readonly AwsAccountName?: typeof Schema_String.Type;
  readonly Detection?: Detection;
};
