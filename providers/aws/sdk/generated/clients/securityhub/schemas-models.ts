// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { Function as Fn } from "effect";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_8,
  schemaPattern_11,
  schemaPattern_12,
  schemaPattern_13,
  schemaPattern_14,
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const UnprocessedAutomationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ErrorCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ErrorMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "UnprocessedAutomationRule" }),
);

export type UnprocessedAutomationRule = typeof UnprocessedAutomationRule.Type;

export const StandardsControlAssociationId = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecurityControlId: Schema_String.check(schemaPattern),
      StandardsArn: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "StandardsControlAssociationId" }),
);

export type StandardsControlAssociationId =
  typeof StandardsControlAssociationId.Type;

export const ImportFindingsError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(schemaPattern),
    ErrorCode: Schema_String.check(schemaPattern),
    ErrorMessage: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "ImportFindingsError" }),
);

export type ImportFindingsError = typeof ImportFindingsError.Type;

export const AwsSecurityFindingIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(schemaPattern),
      ProductArn: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "AwsSecurityFindingIdentifier" }),
);

export type AwsSecurityFindingIdentifier =
  typeof AwsSecurityFindingIdentifier.Type;

export const NoteUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    isPropertyNames(Schema_String.check(schemaPattern)).annotate({
      identifier: "FieldMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FieldMap = typeof FieldMap.Type;

export const RelatedFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductArn: Schema_String.check(schemaPattern),
    Id: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "RelatedFinding" }),
);

export type RelatedFinding = typeof RelatedFinding.Type;

export const OcsfFindingIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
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
  Struct({
    AccountId: Schema_String,
    Email: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AccountDetails" }),
);

export type AccountDetails = typeof AccountDetails.Type;

export const Result = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    ProcessingResult: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Result" }),
);

export type Result = typeof Result.Type;

export const DeploymentParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Value: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "DeploymentParameter" }),
);

export type DeploymentParameter = typeof DeploymentParameter.Type;

export const AutoDeploymentMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoDeploymentMode" }),
);

export type AutoDeploymentMode = typeof AutoDeploymentMode.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const TenantDataItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Value: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "TenantDataItem" }),
);

export type TenantDataItem = typeof TenantDataItem.Type;

export const EncryptionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionKeyType" }),
);

export type EncryptionKeyType = typeof EncryptionKeyType.Type;

export const TenantStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TenantStatus" }),
);

export type TenantStatus = typeof TenantStatus.Type;

export const TicketCreationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TicketCreationMode" }),
);

export type TicketCreationMode = typeof TicketCreationMode.Type;

export const ActionTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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

export const SecurityHubPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SecurityHubPlan" }),
);

export type SecurityHubPlan = typeof SecurityHubPlan.Type;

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
  Struct({
    AccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    InvitationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    InvitedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    MemberStatus: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Invitation" }),
);

export type Invitation = typeof Invitation.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        AccountId: Schema_String.check(schemaPattern),
      }).annotate({ title: "AccountId" }),
      Struct({
        OrganizationalUnitId: Schema_String.check(schemaPattern),
      }).annotate({ title: "OrganizationalUnitId" }),
      Struct({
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
  Struct({
    AccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    Email: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MasterId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AdministratorId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MemberStatus: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    InvitedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedAt: optionalKey(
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
  Struct({
    Code: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Message: optionalKey(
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

export const SoftwareResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(schemaPattern),
    ResourceType: Schema_String.check(schemaPattern),
    Region: Schema_String.check(schemaPattern),
    ResourceId: Schema_String.check(schemaPattern),
    ResourceProvider: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceOwnerOrgId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceOwnerAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceCloudPartition: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "SoftwareResourceResult" }),
);

export type SoftwareResourceResult = typeof SoftwareResourceResult.Type;

export const SoftwareResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageName: Schema_String.check(schemaPattern),
    PackageVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PackageType: Schema_String.check(schemaPattern),
    ResourceCount: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "SoftwareResult" }),
);

export type SoftwareResult = typeof SoftwareResult.Type;

export const AggregatorV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AggregatorV2Arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AggregatorV2" }),
);

export type AggregatorV2 = typeof AggregatorV2.Type;

export const ConfigurationPolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Id: optionalKey(optionalRestJsonMember(Schema_String.check(schemaPattern))),
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Description: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ServiceEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
  Struct({
    Type: Schema_String.check(schemaPattern),
    Title: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "RemediationTrait" }),
);

export type RemediationTrait = typeof RemediationTrait.Type;

export const FindingAggregator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FindingAggregatorArn: optionalKey(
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

export const ProvisioningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProvisioningStatus" }),
);

export type ProvisioningStatus = typeof ProvisioningStatus.Type;

export const ProviderParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Value: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "ProviderParameter" }),
);

export type ProviderParameter = typeof ProviderParameter.Type;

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
    isPropertyNames(Schema_String.check(schemaPattern)).annotate({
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
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Path: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Pid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ParentPid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LaunchedAt: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    TerminatedAt: optionalKey(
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
  Struct({
    Text: Schema_String.check(schemaPattern),
    UpdatedBy: Schema_String.check(schemaPattern),
    UpdatedAt: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "Note" }),
);

export type Note = typeof Note.Type;

export const PatchSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(schemaPattern),
    InstalledCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MissingCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FailedCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InstalledOtherCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InstalledRejectedCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InstalledPendingReboot: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OperationStartTime: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    OperationEndTime: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RebootOption: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Operation: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "PatchSummary" }),
);

export type PatchSummary = typeof PatchSummary.Type;

export const GeneratorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Description: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Labels: optionalKey(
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
  Struct({
    Gte: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lte: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Eq: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Gt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lt: optionalKey(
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
    Struct({
      SeverityId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Comment: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StatusId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AutomationRulesFindingFieldsUpdateV2" }),
  );

export type AutomationRulesFindingFieldsUpdateV2 =
  typeof AutomationRulesFindingFieldsUpdateV2.Type;

export const ExternalIntegrationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectorArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "ExternalIntegrationConfiguration" }),
  );

export type ExternalIntegrationConfiguration =
  typeof ExternalIntegrationConfiguration.Type;

export const JiraCloudProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProjectKey: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "JiraCloudProviderConfiguration" }),
);

export type JiraCloudProviderConfiguration =
  typeof JiraCloudProviderConfiguration.Type;

export const ServiceNowProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceName: Schema_String.check(schemaPattern),
      SecretArn: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "ServiceNowProviderConfiguration" }),
);

export type ServiceNowProviderConfiguration =
  typeof ServiceNowProviderConfiguration.Type;

export const IpFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cidr: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "IpFilter" }),
);

export type IpFilter = typeof IpFilter.Type;

export const KeywordFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "KeywordFilter" }),
);

export type KeywordFilter = typeof KeywordFilter.Type;

export const BooleanFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "BooleanFilter" }),
);

export type BooleanFilter = typeof BooleanFilter.Type;

export const DeploymentTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentTargetType" }),
);

export type DeploymentTargetType = typeof DeploymentTargetType.Type;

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
  Struct({
    Company: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Product: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "StandardsManagedBy" }),
);

export type StandardsManagedBy = typeof StandardsManagedBy.Type;

export const AwsOrganizationScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OrganizationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    OrganizationalUnitId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsOrganizationScope" }),
);

export type AwsOrganizationScope = typeof AwsOrganizationScope.Type;

export const S3ExportDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketArn: Schema_String.check(schemaPattern),
    KmsKeyArn: Schema_String.check(schemaPattern),
    ObjectPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "S3ExportDestination" }),
);

export type S3ExportDestination = typeof S3ExportDestination.Type;

export const FindingHistoryUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpdatedField: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    OldValue: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NewValue: optionalKey(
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
  Struct({
    FieldValue: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Count: optionalKey(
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
  Struct({
    GroupByAttributeValue: Schema_String.check(schemaPattern),
    Count: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "InsightResultValue" }),
);

export type InsightResultValue = typeof InsightResultValue.Type;

export const UnusedPermissionsRecommendationStep =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommendedAction: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ExistingPolicy: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ExistingPolicyId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PolicyUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      RecommendedPolicy: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "UnusedPermissionsRecommendationStep" }),
  );

export type UnusedPermissionsRecommendationStep =
  typeof UnusedPermissionsRecommendationStep.Type;

export const RemediationOutcome = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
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

export const SoftwareGroupByField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SoftwareGroupByField" }),
);

export type SoftwareGroupByField = typeof SoftwareGroupByField.Type;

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
    Struct({
      ProjectKey: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "JiraCloudUpdateConfiguration" }),
);

export type JiraCloudUpdateConfiguration =
  typeof JiraCloudUpdateConfiguration.Type;

export const ServiceNowUpdateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecretArn: optionalKey(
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
  Struct({
    Text: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Url: optionalKey(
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
  Struct({
    Begin: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    End: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = typeof PortRange.Type;

export const FilePaths = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilePath: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    FileName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Hash: optionalKey(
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
  Struct({
    ReasonCode: Schema_String.check(schemaPattern),
    Description: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "StatusReason" }),
);

export type StatusReason = typeof StatusReason.Type;

export const AssociatedStandard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StandardsId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AssociatedStandard" }),
);

export type AssociatedStandard = typeof AssociatedStandard.Type;

export const SecurityControlParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Value: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "SecurityControlParameter" }),
);

export type SecurityControlParameter = typeof SecurityControlParameter.Type;

export const SoftwarePackage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Epoch: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Release: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Architecture: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PackageManager: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    FilePath: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    FixedInVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Remediation: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SourceLayerHash: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SourceLayerArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "SoftwarePackage" }),
);

export type SoftwarePackage = typeof SoftwarePackage.Type;

export const VulnerabilityVendor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern),
    Url: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VendorSeverity: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VendorCreatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VendorUpdatedAt: optionalKey(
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
  Struct({
    Domain: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Protocol: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Blocked: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
  Struct({
    Unknown: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Informational: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Low: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Medium: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    High: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Critical: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Fatal: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Other: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "SeverityTrendsCount" }),
);

export type SeverityTrendsCount = typeof SeverityTrendsCount.Type;

export const KbArticle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Title: Schema_String.check(schemaPattern),
    Url: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "KbArticle" }),
);

export type KbArticle = typeof KbArticle.Type;

export const RemediationGuidanceContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProblemStatement: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RiskAssessment: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AffectedScope: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Prerequisites: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "RemediationGuidanceContext" }),
);

export type RemediationGuidanceContext = typeof RemediationGuidanceContext.Type;

export const RemediationGuidanceExamples = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsCli: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Cli: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Python: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Terraform: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Cdk: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CloudFormation: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      IaC: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Template: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "RemediationGuidanceExamples" }),
);

export type RemediationGuidanceExamples =
  typeof RemediationGuidanceExamples.Type;

export const RemediationGuidanceMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceType: Schema_String.check(schemaPattern),
      ExposureType: Schema_String.check(schemaPattern),
      TraitTitles: Schema_Array(Schema_String.check(schemaPattern)).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      Reversibility: Schema_String.check(schemaPattern),
      FixEffect: Schema_String.check(schemaPattern),
      RiskLevel: Schema_String.check(schemaPattern),
      AutomationLevel: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HumanReviewRequired: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      GeneratedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      VerificationStatus: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "RemediationGuidanceMetadata" }),
);

export type RemediationGuidanceMetadata =
  typeof RemediationGuidanceMetadata.Type;

export const ResourcesCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllResources: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ResourcesCount" }),
);

export type ResourcesCount = typeof ResourcesCount.Type;

export const ResourceSeverityBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Other: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Fatal: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Critical: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    High: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Medium: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Low: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Informational: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Unknown: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ResourceSeverityBreakdown" }),
);

export type ResourceSeverityBreakdown = typeof ResourceSeverityBreakdown.Type;

export const AIDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostResourceGuid: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    HostResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CanonicalId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SelfHostedAIModelResourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIAgentResourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIModelServingResourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIExternalEndpointResourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIDevelopmentResourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIAgentFrameworkResourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedAIAgentToolsAndIdentityResourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SelfHostedTotalAIResourceCount: optionalKey(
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
  Union(
    [
      Struct({
        Integer: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "Integer" }),
      Struct({
        IntegerList: Schema_Array(Schema_Number.check(Schema_isFinite())),
      }).annotate({ title: "IntegerList" }),
      Struct({
        Double: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "Double" }),
      Struct({
        String: Schema_String.check(schemaPattern),
      }).annotate({ title: "String" }),
      Struct({
        StringList: Schema_Array(Schema_String.check(schemaPattern)),
      }).annotate({ title: "StringList" }),
      Struct({
        Boolean: Schema_Boolean,
      }).annotate({ title: "Boolean" }),
      Struct({
        Enum: Schema_String.check(schemaPattern),
      }).annotate({ title: "Enum" }),
      Struct({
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
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String.check(schemaPattern))),
  }).annotate({ identifier: "ResourceOwnerAccount" }),
);

export type ResourceOwnerAccount = typeof ResourceOwnerAccount.Type;

export const ResourceOwnerOrg = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String.check(schemaPattern))),
  }).annotate({ identifier: "ResourceOwnerOrg" }),
);

export type ResourceOwnerOrg = typeof ResourceOwnerOrg.Type;

export const AwsEc2EipDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PublicIp: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AllocationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AssociationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Domain: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PublicIpv4Pool: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NetworkBorderGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NetworkInterfaceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NetworkInterfaceOwnerId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PrivateIpAddress: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsEc2EipDetails" }),
);

export type AwsEc2EipDetails = typeof AwsEc2EipDetails.Type;

export const AwsS3AccountPublicAccessBlockDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BlockPublicAcls: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      BlockPublicPolicy: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      IgnorePublicAcls: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      RestrictPublicBuckets: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AwsS3AccountPublicAccessBlockDetails" }),
  );

export type AwsS3AccountPublicAccessBlockDetails =
  typeof AwsS3AccountPublicAccessBlockDetails.Type;

export const AwsS3ObjectDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LastModified: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ETag: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VersionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ContentType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ServerSideEncryption: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SSEKMSKeyId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsS3ObjectDetails" }),
);

export type AwsS3ObjectDetails = typeof AwsS3ObjectDetails.Type;

export const AwsCloudTrailTrailDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogsLogGroupArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CloudWatchLogsRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    HasCustomEventSelectors: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    HomeRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    IncludeGlobalServiceEvents: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IsMultiRegionTrail: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    IsOrganizationTrail: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KmsKeyId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    LogFileValidationEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    S3BucketName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    S3KeyPrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SnsTopicArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SnsTopicName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    TrailArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsCloudTrailTrailDetails" }),
);

export type AwsCloudTrailTrailDetails = typeof AwsCloudTrailTrailDetails.Type;

export const AwsKmsKeyDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AWSAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    KeyId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KeyManager: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KeyState: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Origin: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Description: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KeyRotationStatus: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AwsKmsKeyDetails" }),
);

export type AwsKmsKeyDetails = typeof AwsKmsKeyDetails.Type;

export const AwsLambdaLayerVersionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Version: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CompatibleRuntimes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      CreatedDate: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsLambdaLayerVersionDetails" }),
);

export type AwsLambdaLayerVersionDetails =
  typeof AwsLambdaLayerVersionDetails.Type;

export const AwsSqsQueueDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KmsDataKeyReusePeriodSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    KmsMasterKeyId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    QueueName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DeadLetterTargetArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsSqsQueueDetails" }),
);

export type AwsSqsQueueDetails = typeof AwsSqsQueueDetails.Type;

export const AwsRdsEventSubscriptionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustSubscriptionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CustomerAwsId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      EventCategoriesList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      EventSubscriptionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SnsTopicArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceIdsList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SubscriptionCreationTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsEventSubscriptionDetails" }),
);

export type AwsRdsEventSubscriptionDetails =
  typeof AwsRdsEventSubscriptionDetails.Type;

export const AwsEcrContainerImageDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegistryId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RepositoryName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Architecture: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ImageDigest: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ImageTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      ImagePublishedAt: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcrContainerImageDetails" }),
);

export type AwsEcrContainerImageDetails =
  typeof AwsEcrContainerImageDetails.Type;

export const AwsXrayEncryptionConfigDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsXrayEncryptionConfigDetails" }),
);

export type AwsXrayEncryptionConfigDetails =
  typeof AwsXrayEncryptionConfigDetails.Type;

export const AwsEc2TransitGatewayDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DefaultRouteTablePropagation: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AutoAcceptSharedAttachments: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DefaultRouteTableAssociation: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TransitGatewayCidrBlocks: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      AssociationDefaultRouteTableId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PropagationDefaultRouteTableId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VpnEcmpSupport: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DnsSupport: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MulticastSupport: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AmazonSideAsn: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsEc2TransitGatewayDetails" }),
);

export type AwsEc2TransitGatewayDetails =
  typeof AwsEc2TransitGatewayDetails.Type;

export const AwsEventSchemasRegistryDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegistryArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegistryName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEventSchemasRegistryDetails" }),
);

export type AwsEventSchemasRegistryDetails =
  typeof AwsEventSchemasRegistryDetails.Type;

export const AwsEventsEventbusDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Policy: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsEventsEventbusDetails" }),
);

export type AwsEventsEventbusDetails = typeof AwsEventsEventbusDetails.Type;

export const AwsDmsEndpointDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DatabaseName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EndpointArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EndpointIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EndpointType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EngineName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ExternalId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ExtraConnectionAttributes: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KmsKeyId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ServerName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SslMode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Username: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsDmsEndpointDetails" }),
);

export type AwsDmsEndpointDetails = typeof AwsDmsEndpointDetails.Type;

export const AwsDmsReplicationTaskDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CdcStartPosition: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CdcStartTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CdcStopPosition: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MigrationType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplicationInstanceArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplicationTaskIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplicationTaskSettings: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceEndpointArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TableMappings: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TargetEndpointArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TaskData: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDmsReplicationTaskDetails" }),
);

export type AwsDmsReplicationTaskDetails =
  typeof AwsDmsReplicationTaskDetails.Type;

export const CodeRepositoryDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProviderType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ProjectName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CodeSecurityIntegrationArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "CodeRepositoryDetails" }),
);

export type CodeRepositoryDetails = typeof CodeRepositoryDetails.Type;

export const Adjustment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Metric: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Reason: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Adjustment" }),
);

export type Adjustment = typeof Adjustment.Type;

export const CodeVulnerabilitiesFilePath = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EndLine: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FileName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      FilePath: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StartLine: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "CodeVulnerabilitiesFilePath" }),
);

export type CodeVulnerabilitiesFilePath =
  typeof CodeVulnerabilitiesFilePath.Type;

export const ActionRemotePortDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PortName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ActionRemotePortDetails" }),
);

export type ActionRemotePortDetails = typeof ActionRemotePortDetails.Type;

export const ActionLocalPortDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PortName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ActionLocalPortDetails" }),
);

export type ActionLocalPortDetails = typeof ActionLocalPortDetails.Type;

export const AwsApiCallActionDomainDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Domain: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsApiCallActionDomainDetails" }),
);

export type AwsApiCallActionDomainDetails =
  typeof AwsApiCallActionDomainDetails.Type;

export const Indicator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Values: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    Title: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Type: optionalKey(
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

export const GcpScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GcpScopeType" }),
);

export type GcpScopeType = typeof GcpScopeType.Type;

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
    Struct({
      Value: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "RemediationStringFilterCondition" }),
  );

export type RemediationStringFilterCondition =
  typeof RemediationStringFilterCondition.Type;

export const RemediationParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern),
    Type: Schema_String.check(schemaPattern),
    Description: Schema_String.check(schemaPattern),
    Required: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "RemediationParameter" }),
);

export type RemediationParameter = typeof RemediationParameter.Type;

export const RemediationStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Phase: Schema_String.check(schemaPattern),
    Description: Schema_String.check(schemaPattern),
    Service: Schema_String.check(schemaPattern),
    Action: Schema_String.check(schemaPattern),
    Logic: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Inverse: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VerifyAfter: optionalKey(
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

export const SoftwareStringField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SoftwareStringField" }),
);

export type SoftwareStringField = typeof SoftwareStringField.Type;

export const ClassificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Reason: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ClassificationStatus" }),
);

export type ClassificationStatus = typeof ClassificationStatus.Type;

export const AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: optionalKey(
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
    Struct({
      LaunchTemplateId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LaunchTemplateName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Version: optionalKey(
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
    Struct({
      ArtifactIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EncryptionDisabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Location: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NamespaceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OverrideArtifactName: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Packaging: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Path: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCodeBuildProjectArtifactsDetails" }),
  );

export type AwsCodeBuildProjectArtifactsDetails =
  typeof AwsCodeBuildProjectArtifactsDetails.Type;

export const AwsCodeBuildProjectSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Location: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    GitCloneDepth: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InsecureSsl: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AwsCodeBuildProjectSource" }),
);

export type AwsCodeBuildProjectSource = typeof AwsCodeBuildProjectSource.Type;

export const AwsCodeBuildProjectVpcConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Subnets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SecurityGroupIds: optionalKey(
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
    Struct({
      ViewerProtocolPolicy: optionalKey(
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
    Struct({
      Bucket: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      IncludeCookies: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Prefix: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudFrontDistributionLogging" }),
  );

export type AwsCloudFrontDistributionLogging =
  typeof AwsCloudFrontDistributionLogging.Type;

export const AwsCloudFrontDistributionViewerCertificate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcmCertificateArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Certificate: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CertificateSource: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CloudFrontDefaultCertificate: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      IamCertificateId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MinimumProtocolVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SslSupportMethod: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudFrontDistributionViewerCertificate" }),
  );

export type AwsCloudFrontDistributionViewerCertificate =
  typeof AwsCloudFrontDistributionViewerCertificate.Type;

export const AwsEc2InstanceNetworkInterfacesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInterfaceId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2InstanceNetworkInterfacesDetails" }),
  );

export type AwsEc2InstanceNetworkInterfacesDetails =
  typeof AwsEc2InstanceNetworkInterfacesDetails.Type;

export const AwsEc2InstanceMetadataOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HttpEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpProtocolIpv6: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpPutResponseHopLimit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      HttpTokens: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      InstanceMetadataTags: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2InstanceMetadataOptions" }),
);

export type AwsEc2InstanceMetadataOptions =
  typeof AwsEc2InstanceMetadataOptions.Type;

export const AwsEc2InstanceMonitoringDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      State: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2InstanceMonitoringDetails" }),
);

export type AwsEc2InstanceMonitoringDetails =
  typeof AwsEc2InstanceMonitoringDetails.Type;

export const AwsEc2NetworkInterfaceAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AttachmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeleteOnTermination: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      DeviceIndex: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      InstanceId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      InstanceOwnerId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkInterfaceAttachment" }),
  );

export type AwsEc2NetworkInterfaceAttachment =
  typeof AwsEc2NetworkInterfaceAttachment.Type;

export const AwsEc2NetworkInterfaceSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      GroupId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkInterfaceSecurityGroup" }),
  );

export type AwsEc2NetworkInterfaceSecurityGroup =
  typeof AwsEc2NetworkInterfaceSecurityGroup.Type;

export const AwsEc2NetworkInterfaceIpV6AddressDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IpV6Address: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkInterfaceIpV6AddressDetail" }),
  );

export type AwsEc2NetworkInterfaceIpV6AddressDetail =
  typeof AwsEc2NetworkInterfaceIpV6AddressDetail.Type;

export const AwsEc2NetworkInterfacePrivateIpAddressDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrivateIpAddress: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PrivateDnsName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkInterfacePrivateIpAddressDetail" }),
  );

export type AwsEc2NetworkInterfacePrivateIpAddressDetail =
  typeof AwsEc2NetworkInterfacePrivateIpAddressDetail.Type;

export const AwsEc2VolumeAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttachTime: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DeleteOnTermination: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InstanceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Status: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsEc2VolumeAttachment" }),
);

export type AwsEc2VolumeAttachment = typeof AwsEc2VolumeAttachment.Type;

export const CidrBlockAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CidrBlock: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CidrBlockState: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "CidrBlockAssociation" }),
);

export type CidrBlockAssociation = typeof CidrBlockAssociation.Type;

export const Ipv6CidrBlockAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Ipv6CidrBlock: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CidrBlockState: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Ipv6CidrBlockAssociation" }),
);

export type Ipv6CidrBlockAssociation = typeof Ipv6CidrBlockAssociation.Type;

export const AwsEc2NetworkAclAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NetworkAclAssociationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NetworkAclId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SubnetId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2NetworkAclAssociation" }),
);

export type AwsEc2NetworkAclAssociation =
  typeof AwsEc2NetworkAclAssociation.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ZoneName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SubnetId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AvailabilityZone" }),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const LoadBalancerState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Reason: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "LoadBalancerState" }),
);

export type LoadBalancerState = typeof LoadBalancerState.Type;

export const AwsElbv2LoadBalancerAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbv2LoadBalancerAttribute" }),
);

export type AwsElbv2LoadBalancerAttribute =
  typeof AwsElbv2LoadBalancerAttribute.Type;

export const AwsElasticBeanstalkEnvironmentEnvironmentLink =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnvironmentName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LinkName: optionalKey(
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
    Struct({
      Namespace: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OptionName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticBeanstalkEnvironmentOptionSetting" }),
  );

export type AwsElasticBeanstalkEnvironmentOptionSetting =
  typeof AwsElasticBeanstalkEnvironmentOptionSetting.Type;

export const AwsElasticBeanstalkEnvironmentTier =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Version: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticBeanstalkEnvironmentTier" }),
  );

export type AwsElasticBeanstalkEnvironmentTier =
  typeof AwsElasticBeanstalkEnvironmentTier.Type;

export const AwsElasticsearchDomainDomainEndpointOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnforceHTTPS: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      TLSSecurityPolicy: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticsearchDomainDomainEndpointOptions" }),
  );

export type AwsElasticsearchDomainDomainEndpointOptions =
  typeof AwsElasticsearchDomainDomainEndpointOptions.Type;

export const AwsElasticsearchDomainEncryptionAtRestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      KmsKeyId: optionalKey(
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
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsElasticsearchDomainNodeToNodeEncryptionOptions",
    }),
  );

export type AwsElasticsearchDomainNodeToNodeEncryptionOptions =
  typeof AwsElasticsearchDomainNodeToNodeEncryptionOptions.Type;

export const AwsElasticsearchDomainServiceSoftwareOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomatedUpdateDate: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Cancellable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CurrentVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NewVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UpdateAvailable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      UpdateStatus: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticsearchDomainServiceSoftwareOptions" }),
  );

export type AwsElasticsearchDomainServiceSoftwareOptions =
  typeof AwsElasticsearchDomainServiceSoftwareOptions.Type;

export const AwsElasticsearchDomainVPCOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AvailabilityZones: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SecurityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SubnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      VPCId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElasticsearchDomainVPCOptions" }),
  );

export type AwsElasticsearchDomainVPCOptions =
  typeof AwsElasticsearchDomainVPCOptions.Type;

export const AwsS3BucketLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DestinationBucketName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LogFilePrefix: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3BucketLoggingConfiguration" }),
);

export type AwsS3BucketLoggingConfiguration =
  typeof AwsS3BucketLoggingConfiguration.Type;

export const AwsS3BucketBucketVersioningConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IsMfaDeleteEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3BucketBucketVersioningConfiguration" }),
  );

export type AwsS3BucketBucketVersioningConfiguration =
  typeof AwsS3BucketBucketVersioningConfiguration.Type;

export const AwsSecretsManagerSecretRotationRules =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomaticallyAfterDays: optionalKey(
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
    Struct({
      PolicyName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PolicyArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsIamAttachedManagedPolicy" }),
);

export type AwsIamAttachedManagedPolicy =
  typeof AwsIamAttachedManagedPolicy.Type;

export const AwsIamPermissionsBoundary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PermissionsBoundaryArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PermissionsBoundaryType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamPermissionsBoundary" }),
);

export type AwsIamPermissionsBoundary = typeof AwsIamPermissionsBoundary.Type;

export const AwsIamUserPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamUserPolicy" }),
);

export type AwsIamUserPolicy = typeof AwsIamUserPolicy.Type;

export const AwsIamPolicyVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VersionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    IsDefaultVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CreateDate: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamPolicyVersion" }),
);

export type AwsIamPolicyVersion = typeof AwsIamPolicyVersion.Type;

export const AwsApiGatewayV2RouteSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetailedMetricsEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      LoggingLevel: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DataTraceEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ThrottlingBurstLimit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ThrottlingRateLimit: optionalKey(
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
    Struct({
      Format: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsApiGatewayAccessLogSettings" }),
);

export type AwsApiGatewayAccessLogSettings =
  typeof AwsApiGatewayAccessLogSettings.Type;

export const AwsCorsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowOrigins: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    AllowCredentials: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ExposeHeaders: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    MaxAge: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AllowMethods: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    AllowHeaders: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "AwsCorsConfiguration" }),
);

export type AwsCorsConfiguration = typeof AwsCorsConfiguration.Type;

export const AwsDynamoDbTableAttributeDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttributeName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AttributeType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableAttributeDefinition" }),
  );

export type AwsDynamoDbTableAttributeDefinition =
  typeof AwsDynamoDbTableAttributeDefinition.Type;

export const AwsDynamoDbTableBillingModeSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BillingMode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastUpdateToPayPerRequestDateTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableBillingModeSummary" }),
  );

export type AwsDynamoDbTableBillingModeSummary =
  typeof AwsDynamoDbTableBillingModeSummary.Type;

export const AwsDynamoDbTableKeySchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    KeyType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsDynamoDbTableKeySchema" }),
);

export type AwsDynamoDbTableKeySchema = typeof AwsDynamoDbTableKeySchema.Type;

export const AwsDynamoDbTableProvisionedThroughput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LastDecreaseDateTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastIncreaseDateTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NumberOfDecreasesToday: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ReadCapacityUnits: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      WriteCapacityUnits: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableProvisionedThroughput" }),
  );

export type AwsDynamoDbTableProvisionedThroughput =
  typeof AwsDynamoDbTableProvisionedThroughput.Type;

export const AwsDynamoDbTableRestoreSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceBackupArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceTableArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RestoreDateTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RestoreInProgress: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsDynamoDbTableRestoreSummary" }),
);

export type AwsDynamoDbTableRestoreSummary =
  typeof AwsDynamoDbTableRestoreSummary.Type;

export const AwsDynamoDbTableSseDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InaccessibleEncryptionDateTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SseType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KmsMasterKeyArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableSseDescription" }),
);

export type AwsDynamoDbTableSseDescription =
  typeof AwsDynamoDbTableSseDescription.Type;

export const AwsDynamoDbTableStreamSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StreamEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      StreamViewType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsDynamoDbTableStreamSpecification" }),
  );

export type AwsDynamoDbTableStreamSpecification =
  typeof AwsDynamoDbTableStreamSpecification.Type;

export const AwsApiGatewayMethodSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetricsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      LoggingLevel: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DataTraceEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ThrottlingBurstLimit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ThrottlingRateLimit: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CachingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CacheTtlInSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CacheDataEncrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      RequireAuthorizationForCacheControl: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      UnauthorizedCacheControlHeaderStrategy: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpMethod: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourcePath: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsApiGatewayMethodSettings" }),
);

export type AwsApiGatewayMethodSettings =
  typeof AwsApiGatewayMethodSettings.Type;

export const AwsApiGatewayEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Types: optionalKey(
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OId: optionalKey(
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCertificateManagerCertificateKeyUsage" }),
  );

export type AwsCertificateManagerCertificateKeyUsage =
  typeof AwsCertificateManagerCertificateKeyUsage.Type;

export const AwsCertificateManagerCertificateOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateTransparencyLoggingPreference: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCertificateManagerCertificateOptions" }),
  );

export type AwsCertificateManagerCertificateOptions =
  typeof AwsCertificateManagerCertificateOptions.Type;

export const AwsRedshiftClusterClusterNode = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NodeRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PrivateIpAddress: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PublicIpAddress: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterClusterNode" }),
);

export type AwsRedshiftClusterClusterNode =
  typeof AwsRedshiftClusterClusterNode.Type;

export const AwsRedshiftClusterClusterSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSecurityGroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterClusterSecurityGroup" }),
  );

export type AwsRedshiftClusterClusterSecurityGroup =
  typeof AwsRedshiftClusterClusterSecurityGroup.Type;

export const AwsRedshiftClusterClusterSnapshotCopyStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DestinationRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ManualSnapshotRetentionPeriod: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RetentionPeriod: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SnapshotCopyGrantName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterClusterSnapshotCopyStatus" }),
  );

export type AwsRedshiftClusterClusterSnapshotCopyStatus =
  typeof AwsRedshiftClusterClusterSnapshotCopyStatus.Type;

export const AwsRedshiftClusterDeferredMaintenanceWindow =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeferMaintenanceEndTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeferMaintenanceIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeferMaintenanceStartTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterDeferredMaintenanceWindow" }),
  );

export type AwsRedshiftClusterDeferredMaintenanceWindow =
  typeof AwsRedshiftClusterDeferredMaintenanceWindow.Type;

export const AwsRedshiftClusterElasticIpStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ElasticIp: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterElasticIpStatus" }),
  );

export type AwsRedshiftClusterElasticIpStatus =
  typeof AwsRedshiftClusterElasticIpStatus.Type;

export const AwsRedshiftClusterEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AwsRedshiftClusterEndpoint" }),
);

export type AwsRedshiftClusterEndpoint = typeof AwsRedshiftClusterEndpoint.Type;

export const AwsRedshiftClusterHsmStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HsmClientCertificateIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HsmConfigurationIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterHsmStatus" }),
);

export type AwsRedshiftClusterHsmStatus =
  typeof AwsRedshiftClusterHsmStatus.Type;

export const AwsRedshiftClusterIamRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplyStatus: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    IamRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRedshiftClusterIamRole" }),
);

export type AwsRedshiftClusterIamRole = typeof AwsRedshiftClusterIamRole.Type;

export const AwsRedshiftClusterPendingModifiedValues =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomatedSnapshotRetentionPeriod: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ClusterIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ClusterType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ClusterVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EncryptionType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnhancedVpcRouting: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      MaintenanceTrackName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MasterUserPassword: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NodeType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NumberOfNodes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PubliclyAccessible: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsRedshiftClusterPendingModifiedValues" }),
  );

export type AwsRedshiftClusterPendingModifiedValues =
  typeof AwsRedshiftClusterPendingModifiedValues.Type;

export const AwsRedshiftClusterResizeInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllowCancelResize: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ResizeType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterResizeInfo" }),
);

export type AwsRedshiftClusterResizeInfo =
  typeof AwsRedshiftClusterResizeInfo.Type;

export const AwsRedshiftClusterRestoreStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CurrentRestoreRateInMegaBytesPerSecond: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ElapsedTimeInSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      EstimatedTimeToCompletionInSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ProgressInMegaBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SnapshotSizeInMegaBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterRestoreStatus" }),
);

export type AwsRedshiftClusterRestoreStatus =
  typeof AwsRedshiftClusterRestoreStatus.Type;

export const AwsRedshiftClusterVpcSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VpcSecurityGroupId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterVpcSecurityGroup" }),
  );

export type AwsRedshiftClusterVpcSecurityGroup =
  typeof AwsRedshiftClusterVpcSecurityGroup.Type;

export const AwsRedshiftClusterLoggingStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BucketName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastFailureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastFailureTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastSuccessfulDeliveryTime: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LoggingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      S3KeyPrefix: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterLoggingStatus" }),
);

export type AwsRedshiftClusterLoggingStatus =
  typeof AwsRedshiftClusterLoggingStatus.Type;

export const AwsElbLoadBalancerBackendServerDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstancePort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PolicyNames: optionalKey(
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
    Struct({
      HealthyThreshold: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Interval: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Target: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Timeout: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      UnhealthyThreshold: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerHealthCheck" }),
);

export type AwsElbLoadBalancerHealthCheck =
  typeof AwsElbLoadBalancerHealthCheck.Type;

export const AwsElbLoadBalancerInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsElbLoadBalancerInstance" }),
);

export type AwsElbLoadBalancerInstance = typeof AwsElbLoadBalancerInstance.Type;

export const AwsElbLoadBalancerSourceSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OwnerAlias: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerSourceSecurityGroup" }),
  );

export type AwsElbLoadBalancerSourceSecurityGroup =
  typeof AwsElbLoadBalancerSourceSecurityGroup.Type;

export const AwsIamGroupPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamGroupPolicy" }),
);

export type AwsIamGroupPolicy = typeof AwsIamGroupPolicy.Type;

export const AwsIamRolePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamRolePolicy" }),
);

export type AwsIamRolePolicy = typeof AwsIamRolePolicy.Type;

export const AwsLambdaFunctionCode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Bucket: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    S3Key: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    S3ObjectVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ZipFile: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsLambdaFunctionCode" }),
);

export type AwsLambdaFunctionCode = typeof AwsLambdaFunctionCode.Type;

export const AwsLambdaFunctionDeadLetterConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TargetArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsLambdaFunctionDeadLetterConfig" }),
  );

export type AwsLambdaFunctionDeadLetterConfig =
  typeof AwsLambdaFunctionDeadLetterConfig.Type;

export const AwsLambdaFunctionLayer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CodeSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AwsLambdaFunctionLayer" }),
);

export type AwsLambdaFunctionLayer = typeof AwsLambdaFunctionLayer.Type;

export const AwsLambdaFunctionTracingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Mode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsLambdaFunctionTracingConfig" }),
);

export type AwsLambdaFunctionTracingConfig =
  typeof AwsLambdaFunctionTracingConfig.Type;

export const AwsLambdaFunctionVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecurityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    SubnetIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    VpcId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsLambdaFunctionVpcConfig" }),
);

export type AwsLambdaFunctionVpcConfig = typeof AwsLambdaFunctionVpcConfig.Type;

export const AwsRdsDbInstanceAssociatedRole = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      FeatureName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbInstanceAssociatedRole" }),
);

export type AwsRdsDbInstanceAssociatedRole =
  typeof AwsRdsDbInstanceAssociatedRole.Type;

export const AwsRdsDbInstanceEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    HostedZoneId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbInstanceEndpoint" }),
);

export type AwsRdsDbInstanceEndpoint = typeof AwsRdsDbInstanceEndpoint.Type;

export const AwsRdsDbInstanceVpcSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcSecurityGroupId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbInstanceVpcSecurityGroup" }),
  );

export type AwsRdsDbInstanceVpcSecurityGroup =
  typeof AwsRdsDbInstanceVpcSecurityGroup.Type;

export const AwsRdsDbParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DbParameterGroupName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ParameterApplyStatus: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbParameterGroup" }),
);

export type AwsRdsDbParameterGroup = typeof AwsRdsDbParameterGroup.Type;

export const AwsRdsDbOptionGroupMembership = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OptionGroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbOptionGroupMembership" }),
);

export type AwsRdsDbOptionGroupMembership =
  typeof AwsRdsDbOptionGroupMembership.Type;

export const AwsRdsDbStatusInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Normal: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Status: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbStatusInfo" }),
);

export type AwsRdsDbStatusInfo = typeof AwsRdsDbStatusInfo.Type;

export const AwsRdsDbDomainMembership = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Domain: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Status: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Fqdn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    IamRoleName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbDomainMembership" }),
);

export type AwsRdsDbDomainMembership = typeof AwsRdsDbDomainMembership.Type;

export const AwsRdsDbProcessorFeature = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Value: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbProcessorFeature" }),
);

export type AwsRdsDbProcessorFeature = typeof AwsRdsDbProcessorFeature.Type;

export const AwsSnsTopicSubscription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Endpoint: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Protocol: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsSnsTopicSubscription" }),
);

export type AwsSnsTopicSubscription = typeof AwsSnsTopicSubscription.Type;

export const AwsRdsDbClusterSnapshotDbClusterSnapshotAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttributeName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AttributeValues: optionalKey(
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
    Struct({
      RoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbClusterAssociatedRole" }),
);

export type AwsRdsDbClusterAssociatedRole =
  typeof AwsRdsDbClusterAssociatedRole.Type;

export const AwsRdsDbClusterOptionGroupMembership =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DbClusterOptionGroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbClusterOptionGroupMembership" }),
  );

export type AwsRdsDbClusterOptionGroupMembership =
  typeof AwsRdsDbClusterOptionGroupMembership.Type;

export const AwsRdsDbClusterMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IsClusterWriter: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PromotionTier: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DbInstanceIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DbClusterParameterGroupStatus: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsRdsDbClusterMember" }),
);

export type AwsRdsDbClusterMember = typeof AwsRdsDbClusterMember.Type;

export const AwsEcsClusterClusterSettingsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsClusterClusterSettingsDetails" }),
  );

export type AwsEcsClusterClusterSettingsDetails =
  typeof AwsEcsClusterClusterSettingsDetails.Type;

export const AwsEcsClusterDefaultCapacityProviderStrategyDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Base: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CapacityProvider: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Weight: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "AwsEcsClusterDefaultCapacityProviderStrategyDetails",
    }),
  );

export type AwsEcsClusterDefaultCapacityProviderStrategyDetails =
  typeof AwsEcsClusterDefaultCapacityProviderStrategyDetails.Type;

export const AwsMountPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceVolume: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ContainerPath: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsMountPoint" }),
);

export type AwsMountPoint = typeof AwsMountPoint.Type;

export const AwsEcsTaskDefinitionInferenceAcceleratorsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeviceName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeviceType: optionalKey(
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
    Struct({
      Expression: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEcsTaskDefinitionPlacementConstraintsDetails",
    }),
  );

export type AwsEcsTaskDefinitionPlacementConstraintsDetails =
  typeof AwsEcsTaskDefinitionPlacementConstraintsDetails.Type;

export const VolumeMount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MountPath: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "VolumeMount" }),
);

export type VolumeMount = typeof VolumeMount.Type;

export const AwsEcsServiceCapacityProviderStrategyDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Base: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CapacityProvider: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Weight: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsEcsServiceCapacityProviderStrategyDetails" }),
  );

export type AwsEcsServiceCapacityProviderStrategyDetails =
  typeof AwsEcsServiceCapacityProviderStrategyDetails.Type;

export const AwsEcsServiceDeploymentControllerDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServiceDeploymentControllerDetails" }),
  );

export type AwsEcsServiceDeploymentControllerDetails =
  typeof AwsEcsServiceDeploymentControllerDetails.Type;

export const AwsEcsServiceLoadBalancersDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ContainerPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LoadBalancerName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TargetGroupArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServiceLoadBalancersDetails" }),
  );

export type AwsEcsServiceLoadBalancersDetails =
  typeof AwsEcsServiceLoadBalancersDetails.Type;

export const AwsEcsServicePlacementConstraintsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Expression: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServicePlacementConstraintsDetails" }),
  );

export type AwsEcsServicePlacementConstraintsDetails =
  typeof AwsEcsServicePlacementConstraintsDetails.Type;

export const AwsEcsServicePlacementStrategiesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Field: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServicePlacementStrategiesDetails" }),
  );

export type AwsEcsServicePlacementStrategiesDetails =
  typeof AwsEcsServicePlacementStrategiesDetails.Type;

export const AwsEcsServiceServiceRegistriesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ContainerPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Port: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RegistryArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsServiceServiceRegistriesDetails" }),
  );

export type AwsEcsServiceServiceRegistriesDetails =
  typeof AwsEcsServiceServiceRegistriesDetails.Type;

export const AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails",
    }),
  );

export type AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails =
  typeof AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails.Type;

export const AwsAutoScalingLaunchConfigurationMetadataOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HttpEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpPutResponseHopLimit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      HttpTokens: optionalKey(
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
    Struct({
      AcceptedRouteCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CertificateArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastStatusChange: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OutsideIpAddress: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StatusMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2VpnConnectionVgwTelemetryDetails" }),
  );

export type AwsEc2VpnConnectionVgwTelemetryDetails =
  typeof AwsEc2VpnConnectionVgwTelemetryDetails.Type;

export const AwsEc2VpnConnectionRoutesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DestinationCidrBlock: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      State: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2VpnConnectionRoutesDetails" }),
  );

export type AwsEc2VpnConnectionRoutesDetails =
  typeof AwsEc2VpnConnectionRoutesDetails.Type;

export const AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      KmsKeyId: optionalKey(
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
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier:
        "AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails",
    }),
  );

export type AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails =
  typeof AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails.Type;

export const AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomatedUpdateDate: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Cancellable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CurrentVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NewVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UpdateAvailable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      UpdateStatus: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OptionalDeployment: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails",
    }),
  );

export type AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails =
  typeof AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails.Type;

export const AwsOpenSearchServiceDomainDomainEndpointOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomEndpointCertificateArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CustomEndpointEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      EnforceHTTPS: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CustomEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TLSSecurityPolicy: optionalKey(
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
    Struct({
      SecurityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SubnetIds: optionalKey(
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
    Struct({
      ServiceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2VpcEndpointServiceServiceTypeDetails" }),
  );

export type AwsEc2VpcEndpointServiceServiceTypeDetails =
  typeof AwsEc2VpcEndpointServiceServiceTypeDetails.Type;

export const AwsWafRateBasedRuleMatchPredicate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Negated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRateBasedRuleMatchPredicate" }),
  );

export type AwsWafRateBasedRuleMatchPredicate =
  typeof AwsWafRateBasedRuleMatchPredicate.Type;

export const AwsWafRegionalRateBasedRuleMatchPredicate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Negated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRegionalRateBasedRuleMatchPredicate" }),
  );

export type AwsWafRegionalRateBasedRuleMatchPredicate =
  typeof AwsWafRegionalRateBasedRuleMatchPredicate.Type;

export const AwsEcrRepositoryImageScanningConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScanOnPush: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsEcrRepositoryImageScanningConfigurationDetails",
    }),
  );

export type AwsEcrRepositoryImageScanningConfigurationDetails =
  typeof AwsEcrRepositoryImageScanningConfigurationDetails.Type;

export const AwsEcrRepositoryLifecyclePolicyDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LifecyclePolicyText: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RegistryId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcrRepositoryLifecyclePolicyDetails" }),
  );

export type AwsEcrRepositoryLifecyclePolicyDetails =
  typeof AwsEcrRepositoryLifecyclePolicyDetails.Type;

export const AwsEksClusterResourcesVpcConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SubnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      EndpointPublicAccess: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsEksClusterResourcesVpcConfigDetails" }),
  );

export type AwsEksClusterResourcesVpcConfigDetails =
  typeof AwsEksClusterResourcesVpcConfigDetails.Type;

export const AwsNetworkFirewallFirewallSubnetMappingsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubnetId: optionalKey(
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
    Struct({
      Ec2SecurityGroupId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Ec2SecurityGroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Ec2SecurityGroupOwnerId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbSecurityGroupEc2SecurityGroup" }),
  );

export type AwsRdsDbSecurityGroupEc2SecurityGroup =
  typeof AwsRdsDbSecurityGroupEc2SecurityGroup.Type;

export const AwsRdsDbSecurityGroupIpRange = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CidrIp: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbSecurityGroupIpRange" }),
);

export type AwsRdsDbSecurityGroupIpRange =
  typeof AwsRdsDbSecurityGroupIpRange.Type;

export const AwsKinesisStreamStreamEncryptionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EncryptionType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KeyId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsKinesisStreamStreamEncryptionDetails" }),
  );

export type AwsKinesisStreamStreamEncryptionDetails =
  typeof AwsKinesisStreamStreamEncryptionDetails.Type;

export const AwsEfsAccessPointPosixUserDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Gid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SecondaryGids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Uid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEfsAccessPointPosixUserDetails" }),
  );

export type AwsEfsAccessPointPosixUserDetails =
  typeof AwsEfsAccessPointPosixUserDetails.Type;

export const AwsCloudFormationStackDriftInformationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackDriftStatus: optionalKey(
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
    Struct({
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OutputKey: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OutputValue: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudFormationStackOutputsDetails" }),
  );

export type AwsCloudFormationStackOutputsDetails =
  typeof AwsCloudFormationStackOutputsDetails.Type;

export const AwsCloudWatchAlarmDimensionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudWatchAlarmDimensionsDetails" }),
  );

export type AwsCloudWatchAlarmDimensionsDetails =
  typeof AwsCloudWatchAlarmDimensionsDetails.Type;

export const AwsEc2VpcPeeringConnectionStatusDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Code: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2VpcPeeringConnectionStatusDetails" }),
  );

export type AwsEc2VpcPeeringConnectionStatusDetails =
  typeof AwsEc2VpcPeeringConnectionStatusDetails.Type;

export const AwsWafRegionalRulePredicateListDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Negated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRegionalRulePredicateListDetails" }),
  );

export type AwsWafRegionalRulePredicateListDetails =
  typeof AwsWafRegionalRulePredicateListDetails.Type;

export const AwsWafRulePredicateListDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Negated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRulePredicateListDetails" }),
);

export type AwsWafRulePredicateListDetails =
  typeof AwsWafRulePredicateListDetails.Type;

export const AwsBackupBackupVaultNotificationsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultEvents: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SnsTopicArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsBackupBackupVaultNotificationsDetails" }),
  );

export type AwsBackupBackupVaultNotificationsDetails =
  typeof AwsBackupBackupVaultNotificationsDetails.Type;

export const AwsBackupRecoveryPointCalculatedLifecycleDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeleteAt: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MoveToColdStorageAt: optionalKey(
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
    Struct({
      BackupPlanArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupPlanId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupPlanVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupRuleId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsBackupRecoveryPointCreatedByDetails" }),
  );

export type AwsBackupRecoveryPointCreatedByDetails =
  typeof AwsBackupRecoveryPointCreatedByDetails.Type;

export const AwsBackupRecoveryPointLifecycleDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeleteAfterDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MoveToColdStorageAfterDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsBackupRecoveryPointLifecycleDetails" }),
  );

export type AwsBackupRecoveryPointLifecycleDetails =
  typeof AwsBackupRecoveryPointLifecycleDetails.Type;

export const AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MinimumInstanceMetadataServiceVersion: optionalKey(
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
    Struct({
      CloudWatchMetricsEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MetricName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SampledRequestsEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AwsWafv2VisibilityConfigDetails" }),
);

export type AwsWafv2VisibilityConfigDetails =
  typeof AwsWafv2VisibilityConfigDetails.Type;

export const PropagatingVgwSetDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "PropagatingVgwSetDetails" }),
);

export type PropagatingVgwSetDetails = typeof PropagatingVgwSetDetails.Type;

export const RouteSetDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CarrierGatewayId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CoreNetworkArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DestinationCidrBlock: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DestinationIpv6CidrBlock: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DestinationPrefixListId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EgressOnlyInternetGatewayId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    GatewayId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    InstanceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    InstanceOwnerId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    LocalGatewayId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NatGatewayId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NetworkInterfaceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Origin: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    State: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    TransitGatewayId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VpcPeeringConnectionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "RouteSetDetails" }),
);

export type RouteSetDetails = typeof RouteSetDetails.Type;

export const AwsAmazonMqBrokerEncryptionOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KmsKeyId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UseAwsOwnedKey: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsAmazonMqBrokerEncryptionOptionsDetails" }),
  );

export type AwsAmazonMqBrokerEncryptionOptionsDetails =
  typeof AwsAmazonMqBrokerEncryptionOptionsDetails.Type;

export const AwsAmazonMqBrokerLdapServerMetadataDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Hosts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      RoleBase: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RoleName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RoleSearchMatching: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RoleSearchSubtree: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ServiceAccountUsername: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserBase: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserRoleName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserSearchMatching: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserSearchSubtree: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsAmazonMqBrokerLdapServerMetadataDetails" }),
  );

export type AwsAmazonMqBrokerLdapServerMetadataDetails =
  typeof AwsAmazonMqBrokerLdapServerMetadataDetails.Type;

export const AwsAmazonMqBrokerMaintenanceWindowStartTimeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DayOfWeek: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TimeOfDay: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      TimeZone: optionalKey(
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
    Struct({
      PendingChange: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Username: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsAmazonMqBrokerUsersDetails" }),
);

export type AwsAmazonMqBrokerUsersDetails =
  typeof AwsAmazonMqBrokerUsersDetails.Type;

export const AwsAppSyncGraphQlApiOpenIdConnectConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthTtL: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ClientId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      IatTtL: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Issuer: optionalKey(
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
    Struct({
      AuthorizerResultTtlInSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      AuthorizerUri: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      IdentityValidationExpression: optionalKey(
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
    Struct({
      AppIdClientRegex: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AwsRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DefaultAction: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserPoolId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsAppSyncGraphQlApiUserPoolConfigDetails" }),
  );

export type AwsAppSyncGraphQlApiUserPoolConfigDetails =
  typeof AwsAppSyncGraphQlApiUserPoolConfigDetails.Type;

export const AwsAppSyncGraphQlApiLogConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CloudWatchLogsRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ExcludeVerboseContent: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      FieldLogLevel: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsAppSyncGraphQlApiLogConfigDetails" }),
  );

export type AwsAppSyncGraphQlApiLogConfigDetails =
  typeof AwsAppSyncGraphQlApiLogConfigDetails.Type;

export const AwsGuardDutyDetectorFeaturesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsGuardDutyDetectorFeaturesDetails" }),
  );

export type AwsGuardDutyDetectorFeaturesDetails =
  typeof AwsGuardDutyDetectorFeaturesDetails.Type;

export const AwsStepFunctionStateMachineTracingConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsStepFunctionStateMachineTracingConfigurationDetails",
    }),
  );

export type AwsStepFunctionStateMachineTracingConfigurationDetails =
  typeof AwsStepFunctionStateMachineTracingConfigurationDetails.Type;

export const AwsEventsEndpointEventBusesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventBusArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEventsEndpointEventBusesDetails" }),
  );

export type AwsEventsEndpointEventBusesDetails =
  typeof AwsEventsEndpointEventBusesDetails.Type;

export const AwsEventsEndpointReplicationConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      State: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEventsEndpointReplicationConfigDetails" }),
  );

export type AwsEventsEndpointReplicationConfigDetails =
  typeof AwsEventsEndpointReplicationConfigDetails.Type;

export const AwsDmsReplicationInstanceReplicationSubnetGroupDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReplicationSubnetGroupIdentifier: optionalKey(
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
    Struct({
      VpcSecurityGroupId: optionalKey(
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
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Region: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRoute53HostedZoneVpcDetails" }),
);

export type AwsRoute53HostedZoneVpcDetails =
  typeof AwsRoute53HostedZoneVpcDetails.Type;

export const AwsS3AccessPointVpcConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3AccessPointVpcConfigurationDetails" }),
  );

export type AwsS3AccessPointVpcConfigurationDetails =
  typeof AwsS3AccessPointVpcConfigurationDetails.Type;

export const AwsEc2ClientVpnEndpointConnectionLogOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CloudwatchLogGroup: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CloudwatchLogStream: optionalKey(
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
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      BannerText: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2ClientVpnEndpointClientLoginBannerOptionsDetails",
    }),
  );

export type AwsEc2ClientVpnEndpointClientLoginBannerOptionsDetails =
  typeof AwsEc2ClientVpnEndpointClientLoginBannerOptionsDetails.Type;

export const IpOrganizationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Asn: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AsnOrg: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Isp: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Org: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "IpOrganizationDetails" }),
);

export type IpOrganizationDetails = typeof IpOrganizationDetails.Type;

export const Country = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CountryCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CountryName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Country" }),
);

export type Country = typeof Country.Type;

export const City = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CityName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "City" }),
);

export type City = typeof City.Type;

export const GeoLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Lon: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lat: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "GeoLocation" }),
);

export type GeoLocation = typeof GeoLocation.Type;

export const ActionLocalIpDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddressV4: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ActionLocalIpDetails" }),
);

export type ActionLocalIpDetails = typeof ActionLocalIpDetails.Type;

export const NetworkGeoLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    City: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Country: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Lat: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lon: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "NetworkGeoLocation" }),
);

export type NetworkGeoLocation = typeof NetworkGeoLocation.Type;

export const NetworkAutonomousSystem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Number: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "NetworkAutonomousSystem" }),
);

export type NetworkAutonomousSystem = typeof NetworkAutonomousSystem.Type;

export const IntegerConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DefaultValue: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Max: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "IntegerConfigurationOptions" }),
);

export type IntegerConfigurationOptions =
  typeof IntegerConfigurationOptions.Type;

export const IntegerListConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DefaultValue: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      Min: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Max: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MaxItems: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "IntegerListConfigurationOptions" }),
);

export type IntegerListConfigurationOptions =
  typeof IntegerListConfigurationOptions.Type;

export const DoubleConfigurationOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DefaultValue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Min: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Max: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DoubleConfigurationOptions" }),
);

export type DoubleConfigurationOptions = typeof DoubleConfigurationOptions.Type;

export const StringConfigurationOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DefaultValue: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Re2Expression: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ExpressionDescription: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "StringConfigurationOptions" }),
);

export type StringConfigurationOptions = typeof StringConfigurationOptions.Type;

export const StringListConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DefaultValue: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Re2Expression: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MaxItems: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ExpressionDescription: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "StringListConfigurationOptions" }),
);

export type StringListConfigurationOptions =
  typeof StringListConfigurationOptions.Type;

export const BooleanConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DefaultValue: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "BooleanConfigurationOptions" }),
);

export type BooleanConfigurationOptions =
  typeof BooleanConfigurationOptions.Type;

export const EnumConfigurationOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DefaultValue: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AllowedValues: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "EnumConfigurationOptions" }),
);

export type EnumConfigurationOptions = typeof EnumConfigurationOptions.Type;

export const EnumListConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DefaultValue: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      MaxItems: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      AllowedValues: optionalKey(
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
    Struct({
      OnDemandAllocationStrategy: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OnDemandBaseCapacity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      OnDemandPercentageAboveBaseCapacity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SpotAllocationStrategy: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SpotInstancePools: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SpotMaxPrice: optionalKey(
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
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
    Struct({
      Credential: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CredentialProvider: optionalKey(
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
    Struct({
      GroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StreamName: optionalKey(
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
    Struct({
      EncryptionDisabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Location: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCodeBuildProjectLogsConfigS3LogsDetails" }),
  );

export type AwsCodeBuildProjectLogsConfigS3LogsDetails =
  typeof AwsCodeBuildProjectLogsConfigS3LogsDetails.Type;

export const AwsCloudFrontDistributionCacheBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ViewerProtocolPolicy: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsCloudFrontDistributionCacheBehavior" }),
  );

export type AwsCloudFrontDistributionCacheBehavior =
  typeof AwsCloudFrontDistributionCacheBehavior.Type;

export const AwsEc2SecurityGroupUserIdGroupPair =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      GroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PeeringStatus: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VpcId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VpcPeeringConnectionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2SecurityGroupUserIdGroupPair" }),
  );

export type AwsEc2SecurityGroupUserIdGroupPair =
  typeof AwsEc2SecurityGroupUserIdGroupPair.Type;

export const AwsEc2SecurityGroupIpRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CidrIp: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsEc2SecurityGroupIpRange" }),
);

export type AwsEc2SecurityGroupIpRange = typeof AwsEc2SecurityGroupIpRange.Type;

export const AwsEc2SecurityGroupIpv6Range = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CidrIpv6: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2SecurityGroupIpv6Range" }),
);

export type AwsEc2SecurityGroupIpv6Range =
  typeof AwsEc2SecurityGroupIpv6Range.Type;

export const AwsEc2SecurityGroupPrefixListId = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrefixListId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2SecurityGroupPrefixListId" }),
);

export type AwsEc2SecurityGroupPrefixListId =
  typeof AwsEc2SecurityGroupPrefixListId.Type;

export const IcmpTypeCode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IcmpTypeCode" }),
);

export type IcmpTypeCode = typeof IcmpTypeCode.Type;

export const PortRangeFromTo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    From: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    To: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PortRangeFromTo" }),
);

export type PortRangeFromTo = typeof PortRangeFromTo.Type;

export const AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AvailabilityZoneCount: optionalKey(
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
    Struct({
      CloudWatchLogsLogGroupArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsElasticsearchDomainLogPublishingOptionsLogConfig",
    }),
  );

export type AwsElasticsearchDomainLogPublishingOptionsLogConfig =
  typeof AwsElasticsearchDomainLogPublishingOptionsLogConfig.Type;

export const AwsS3BucketWebsiteConfigurationRedirectTo =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Hostname: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Protocol: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3BucketWebsiteConfigurationRedirectTo" }),
  );

export type AwsS3BucketWebsiteConfigurationRedirectTo =
  typeof AwsS3BucketWebsiteConfigurationRedirectTo.Type;

export const AwsIamAccessKeySessionContextAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MfaAuthenticated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CreationDate: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsIamAccessKeySessionContextAttributes" }),
  );

export type AwsIamAccessKeySessionContextAttributes =
  typeof AwsIamAccessKeySessionContextAttributes.Type;

export const AwsIamAccessKeySessionContextSessionIssuer =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PrincipalId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UserName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsIamAccessKeySessionContextSessionIssuer" }),
  );

export type AwsIamAccessKeySessionContextSessionIssuer =
  typeof AwsIamAccessKeySessionContextSessionIssuer.Type;

export const AwsDynamoDbTableProjection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NonKeyAttributes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    ProjectionType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsDynamoDbTableProjection" }),
);

export type AwsDynamoDbTableProjection = typeof AwsDynamoDbTableProjection.Type;

export const AwsDynamoDbTableProvisionedThroughputOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReadCapacityUnits: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "AwsDynamoDbTableProvisionedThroughputOverride",
    }),
  );

export type AwsDynamoDbTableProvisionedThroughputOverride =
  typeof AwsDynamoDbTableProvisionedThroughputOverride.Type;

export const AwsSsmComplianceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CompliantCriticalCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantHighCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantMediumCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ExecutionType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NonCompliantCriticalCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantInformationalCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NonCompliantInformationalCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantUnspecifiedCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NonCompliantLowCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NonCompliantHighCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompliantLowCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ComplianceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PatchBaselineId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    OverallSeverity: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    NonCompliantMediumCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NonCompliantUnspecifiedCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PatchGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsSsmComplianceSummary" }),
);

export type AwsSsmComplianceSummary = typeof AwsSsmComplianceSummary.Type;

export const AwsCertificateManagerCertificateResourceRecord =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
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
    Struct({
      ParameterName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ParameterApplyStatus: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ParameterApplyErrorDescription: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRedshiftClusterClusterParameterStatus" }),
  );

export type AwsRedshiftClusterClusterParameterStatus =
  typeof AwsRedshiftClusterClusterParameterStatus.Type;

export const AwsElbLoadBalancerListener = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstancePort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InstanceProtocol: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    LoadBalancerPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Protocol: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SslCertificateId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsElbLoadBalancerListener" }),
);

export type AwsElbLoadBalancerListener = typeof AwsElbLoadBalancerListener.Type;

export const AwsElbLoadBalancerAccessLog = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EmitInterval: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      S3BucketName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      S3BucketPrefix: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerAccessLog" }),
);

export type AwsElbLoadBalancerAccessLog =
  typeof AwsElbLoadBalancerAccessLog.Type;

export const AwsElbLoadBalancerConnectionDraining =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Timeout: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerConnectionDraining" }),
  );

export type AwsElbLoadBalancerConnectionDraining =
  typeof AwsElbLoadBalancerConnectionDraining.Type;

export const AwsElbLoadBalancerConnectionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IdleTimeout: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerConnectionSettings" }),
  );

export type AwsElbLoadBalancerConnectionSettings =
  typeof AwsElbLoadBalancerConnectionSettings.Type;

export const AwsElbLoadBalancerCrossZoneLoadBalancing =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsElbLoadBalancerCrossZoneLoadBalancing" }),
  );

export type AwsElbLoadBalancerCrossZoneLoadBalancing =
  typeof AwsElbLoadBalancerCrossZoneLoadBalancing.Type;

export const AwsElbLoadBalancerAdditionalAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbLoadBalancerAdditionalAttribute" }),
  );

export type AwsElbLoadBalancerAdditionalAttribute =
  typeof AwsElbLoadBalancerAdditionalAttribute.Type;

export const AwsElbAppCookieStickinessPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CookieName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PolicyName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbAppCookieStickinessPolicy" }),
);

export type AwsElbAppCookieStickinessPolicy =
  typeof AwsElbAppCookieStickinessPolicy.Type;

export const AwsElbLbCookieStickinessPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CookieExpirationPeriod: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PolicyName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsElbLbCookieStickinessPolicy" }),
);

export type AwsElbLbCookieStickinessPolicy =
  typeof AwsElbLbCookieStickinessPolicy.Type;

export const AwsIamInstanceProfileRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AssumeRolePolicyDocument: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(131072),
          schemaPattern_14,
        ),
      ),
    ),
    CreateDate: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Path: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RoleId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RoleName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsIamInstanceProfileRole" }),
);

export type AwsIamInstanceProfileRole = typeof AwsIamInstanceProfileRole.Type;

export const AwsLambdaFunctionEnvironmentError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ErrorCode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsLambdaFunctionEnvironmentError" }),
  );

export type AwsLambdaFunctionEnvironmentError =
  typeof AwsLambdaFunctionEnvironmentError.Type;

export const AwsRdsPendingCloudWatchLogsExports =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LogTypesToEnable: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      LogTypesToDisable: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "AwsRdsPendingCloudWatchLogsExports" }),
  );

export type AwsRdsPendingCloudWatchLogsExports =
  typeof AwsRdsPendingCloudWatchLogsExports.Type;

export const WafAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "WafAction" }),
);

export type WafAction = typeof WafAction.Type;

export const WafExcludedRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "WafExcludedRule" }),
);

export type WafExcludedRule = typeof WafExcludedRule.Type;

export const WafOverrideAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "WafOverrideAction" }),
);

export type WafOverrideAction = typeof WafOverrideAction.Type;

export const AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Condition: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ContainerName: optionalKey(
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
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
    Struct({
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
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
    Struct({
      Hostname: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      IpAddress: optionalKey(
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
    Struct({
      Command: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Interval: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Retries: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      StartPeriod: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Timeout: optionalKey(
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
    Struct({
      ContainerPath: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReadOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      SourceVolume: optionalKey(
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
    Struct({
      ContainerPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      HostPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Protocol: optionalKey(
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
    Struct({
      CredentialsParameter: optionalKey(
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
    Struct({
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ValueFrom: optionalKey(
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
    Struct({
      Namespace: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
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
    Struct({
      HardLimit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SoftLimit: optionalKey(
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
    Struct({
      ReadOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      SourceContainer: optionalKey(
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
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
    Struct({
      SourcePath: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsTaskDefinitionVolumesHostDetails" }),
  );

export type AwsEcsTaskDefinitionVolumesHostDetails =
  typeof AwsEcsTaskDefinitionVolumesHostDetails.Type;

export const AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Rollback: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier:
        "AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails",
    }),
  );

export type AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails =
  typeof AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails.Type;

export const AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssignPublicIp: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SecurityGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Subnets: optionalKey(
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
    Struct({
      DeleteOnTermination: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Iops: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SnapshotId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VolumeSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      VolumeType: optionalKey(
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
    Struct({
      DpdTimeoutSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      IkeVersions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      OutsideIpAddress: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Phase1DhGroupNumbers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      Phase1EncryptionAlgorithms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Phase1IntegrityAlgorithms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Phase1LifetimeSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Phase2DhGroupNumbers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      Phase2EncryptionAlgorithms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Phase2IntegrityAlgorithms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Phase2LifetimeSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PreSharedKey: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RekeyFuzzPercentage: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RekeyMarginTimeSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ReplayWindowSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      TunnelInsideCidr: optionalKey(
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
    Struct({
      AvailabilityZoneCount: optionalKey(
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
    Struct({
      CloudWatchLogsLogGroupArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsOpenSearchServiceDomainLogPublishingOption",
    }),
  );

export type AwsOpenSearchServiceDomainLogPublishingOption =
  typeof AwsOpenSearchServiceDomainLogPublishingOption.Type;

export const AwsOpenSearchServiceDomainMasterUserOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MasterUserArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MasterUserName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MasterUserPassword: optionalKey(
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
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Types: optionalKey(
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
    Struct({
      ResourceArn: optionalKey(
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
    Struct({
      Priority: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ResourceArn: optionalKey(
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
    Struct({
      OwnerGid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OwnerUid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Permissions: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEfsAccessPointRootDirectoryCreationInfoDetails",
    }),
  );

export type AwsEfsAccessPointRootDirectoryCreationInfoDetails =
  typeof AwsEfsAccessPointRootDirectoryCreationInfoDetails.Type;

export const VpcInfoCidrBlockSetDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CidrBlock: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "VpcInfoCidrBlockSetDetails" }),
);

export type VpcInfoCidrBlockSetDetails = typeof VpcInfoCidrBlockSetDetails.Type;

export const VpcInfoIpv6CidrBlockSetDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ipv6CidrBlock: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "VpcInfoIpv6CidrBlockSetDetails" }),
);

export type VpcInfoIpv6CidrBlockSetDetails =
  typeof VpcInfoIpv6CidrBlockSetDetails.Type;

export const VpcInfoPeeringOptionsDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllowDnsResolutionFromRemoteVpc: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      AllowEgressFromLocalClassicLinkToRemoteVpc: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      AllowEgressFromLocalVpcToRemoteClassicLink: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "VpcInfoPeeringOptionsDetails" }),
);

export type VpcInfoPeeringOptionsDetails =
  typeof VpcInfoPeeringOptionsDetails.Type;

export const AwsWafRegionalRuleGroupRulesActionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRegionalRuleGroupRulesActionDetails" }),
  );

export type AwsWafRegionalRuleGroupRulesActionDetails =
  typeof AwsWafRegionalRuleGroupRulesActionDetails.Type;

export const AwsWafRegionalWebAclRulesListActionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRegionalWebAclRulesListActionDetails" }),
  );

export type AwsWafRegionalWebAclRulesListActionDetails =
  typeof AwsWafRegionalWebAclRulesListActionDetails.Type;

export const AwsWafRegionalWebAclRulesListOverrideActionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: optionalKey(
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
    Struct({
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsWafRuleGroupRulesActionDetails" }),
  );

export type AwsWafRuleGroupRulesActionDetails =
  typeof AwsWafRuleGroupRulesActionDetails.Type;

export const AwsEcsTaskVolumeHostDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourcePath: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEcsTaskVolumeHostDetails" }),
);

export type AwsEcsTaskVolumeHostDetails =
  typeof AwsEcsTaskVolumeHostDetails.Type;

export const AwsEc2LaunchTemplateDataCpuOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ThreadsPerCore: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsEc2LaunchTemplateDataCpuOptionsDetails" }),
  );

export type AwsEc2LaunchTemplateDataCpuOptionsDetails =
  typeof AwsEc2LaunchTemplateDataCpuOptionsDetails.Type;

export const AwsEc2LaunchTemplateDataCreditSpecificationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CpuCredits: optionalKey(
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
    Struct({
      Type: optionalKey(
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
    Struct({
      Count: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Type: optionalKey(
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
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataEnclaveOptionsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataEnclaveOptionsDetails =
  typeof AwsEc2LaunchTemplateDataEnclaveOptionsDetails.Type;

export const AwsEc2LaunchTemplateDataHibernationOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Configured: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsEc2LaunchTemplateDataHibernationOptionsDetails",
    }),
  );

export type AwsEc2LaunchTemplateDataHibernationOptionsDetails =
  typeof AwsEc2LaunchTemplateDataHibernationOptionsDetails.Type;

export const AwsEc2LaunchTemplateDataIamInstanceProfileDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: optionalKey(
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
    Struct({
      LicenseConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2LaunchTemplateDataLicenseSetDetails" }),
  );

export type AwsEc2LaunchTemplateDataLicenseSetDetails =
  typeof AwsEc2LaunchTemplateDataLicenseSetDetails.Type;

export const AwsEc2LaunchTemplateDataMaintenanceOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoRecovery: optionalKey(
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
    Struct({
      HttpEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpProtocolIpv6: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpTokens: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpPutResponseHopLimit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      InstanceMetadataTags: optionalKey(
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
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsEc2LaunchTemplateDataMonitoringDetails" }),
  );

export type AwsEc2LaunchTemplateDataMonitoringDetails =
  typeof AwsEc2LaunchTemplateDataMonitoringDetails.Type;

export const AwsEc2LaunchTemplateDataPlacementDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Affinity: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AvailabilityZone: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      GroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HostId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HostResourceGroupArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PartitionNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SpreadDomain: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Tenancy: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsEc2LaunchTemplateDataPlacementDetails" }),
  );

export type AwsEc2LaunchTemplateDataPlacementDetails =
  typeof AwsEc2LaunchTemplateDataPlacementDetails.Type;

export const AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnableResourceNameDnsAAAARecord: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      EnableResourceNameDnsARecord: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      HostnameType: optionalKey(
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
    Struct({
      ImmunityTime: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails",
    }),
  );

export type AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails =
  typeof AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails.Type;

export const AssociationStateDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    StatusMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AssociationStateDetails" }),
);

export type AssociationStateDetails = typeof AssociationStateDetails.Type;

export const AwsAmazonMqBrokerLogsPendingDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Audit: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      General: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AwsAmazonMqBrokerLogsPendingDetails" }),
  );

export type AwsAmazonMqBrokerLogsPendingDetails =
  typeof AwsAmazonMqBrokerLogsPendingDetails.Type;

export const AwsGuardDutyDetectorDataSourcesCloudTrailDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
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
    Struct({
      Status: optionalKey(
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
    Struct({
      Status: optionalKey(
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
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsGuardDutyDetectorDataSourcesS3LogsDetails" }),
  );

export type AwsGuardDutyDetectorDataSourcesS3LogsDetails =
  typeof AwsGuardDutyDetectorDataSourcesS3LogsDetails.Type;

export const AwsRoute53HostedZoneConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Comment: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRoute53HostedZoneConfigDetails" }),
  );

export type AwsRoute53HostedZoneConfigDetails =
  typeof AwsRoute53HostedZoneConfigDetails.Type;

export const CloudWatchLogsLogGroupArnConfigDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CloudWatchLogsLogGroupArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HostedZoneId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "CloudWatchLogsLogGroupArnConfigDetails" }),
  );

export type CloudWatchLogsLogGroupArnConfigDetails =
  typeof CloudWatchLogsLogGroupArnConfigDetails.Type;

export const AwsEc2ClientVpnEndpointAuthenticationOptionsActiveDirectoryDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryId: optionalKey(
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
    Struct({
      ClientRootCertificateChain: optionalKey(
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
    Struct({
      SamlProviderArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SelfServiceSamlProviderArn: optionalKey(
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
    Struct({
      Code: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({
      identifier: "AwsEc2ClientVpnEndpointClientConnectOptionsStatusDetails",
    }),
  );

export type AwsEc2ClientVpnEndpointClientConnectOptionsStatusDetails =
  typeof AwsEc2ClientVpnEndpointClientConnectOptionsStatusDetails.Type;

export const UserAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Uid: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Name: optionalKey(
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
    Struct({
      LaunchTemplateId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LaunchTemplateName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Version: optionalKey(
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
    Struct({
      InstanceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      WeightedCapacity: optionalKey(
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
    Struct({
      OriginAccessIdentity: optionalKey(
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
    Struct({
      SSEAlgorithm: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KMSMasterKeyID: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsS3BucketServerSideEncryptionByDefault" }),
  );

export type AwsS3BucketServerSideEncryptionByDefault =
  typeof AwsS3BucketServerSideEncryptionByDefault.Type;

export const AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DaysAfterInitiation: optionalKey(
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
    Struct({
      Days: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      StorageClass: optionalKey(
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
    Struct({
      Date: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Days: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      StorageClass: optionalKey(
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
    Struct({
      HttpErrorCodeReturnedEquals: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KeyPrefixEquals: optionalKey(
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
    Struct({
      Hostname: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HttpRedirectCode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Protocol: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplaceKeyPrefixWith: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ReplaceKeyWith: optionalKey(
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
    Struct({
      Days: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Mode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Years: optionalKey(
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "AwsRdsDbSubnetGroupSubnetAvailabilityZone" }),
  );

export type AwsRdsDbSubnetGroupSubnetAvailabilityZone =
  typeof AwsRdsDbSubnetGroupSubnetAvailabilityZone.Type;

export const AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CloudWatchEncryptionEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      CloudWatchLogGroupName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      S3BucketName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      S3EncryptionEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      S3KeyPrefix: optionalKey(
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
    Struct({
      Add: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Drop: optionalKey(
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
    Struct({
      ContainerPath: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      HostPath: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Permissions: optionalKey(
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
    Struct({
      ContainerPath: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MountOptions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Size: optionalKey(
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ValueFrom: optionalKey(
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
    Struct({
      AccessPointId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Iam: optionalKey(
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
    Struct({
      Definition: optionalKey(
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
    Struct({
      Definition: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "RuleGroupVariablesPortSetsDetails" }),
  );

export type RuleGroupVariablesPortSetsDetails =
  typeof RuleGroupVariablesPortSetsDetails.Type;

export const RuleGroupSourceListDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GeneratedRulesType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    TargetTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    Targets: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "RuleGroupSourceListDetails" }),
);

export type RuleGroupSourceListDetails = typeof RuleGroupSourceListDetails.Type;

export const AwsBackupBackupPlanLifecycleDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeleteAfterDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MoveToColdStorageAfterDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsBackupBackupPlanLifecycleDetails" }),
  );

export type AwsBackupBackupPlanLifecycleDetails =
  typeof AwsBackupBackupPlanLifecycleDetails.Type;

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeleteOnTermination: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Iops: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      KmsKeyId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SnapshotId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Throughput: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      VolumeSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      VolumeType: optionalKey(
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
    Struct({
      CapacityReservationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CapacityReservationResourceGroupArn: optionalKey(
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
    Struct({
      BlockDurationMinutes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      InstanceInterruptionBehavior: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MaxPrice: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SpotInstanceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ValidUntil: optionalKey(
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
    Struct({
      Max: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: optionalKey(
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
    Struct({
      Max: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: optionalKey(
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
    Struct({
      Max: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: optionalKey(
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
    Struct({
      Max: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Min: optionalKey(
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
    Struct({
      Max: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: optionalKey(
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
    Struct({
      Max: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: optionalKey(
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
    Struct({
      Max: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Min: optionalKey(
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
    Struct({
      Max: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Min: optionalKey(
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
    Struct({
      Ipv4Prefix: optionalKey(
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
    Struct({
      Ipv6Address: optionalKey(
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
    Struct({
      Ipv6Prefix: optionalKey(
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
    Struct({
      Primary: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      PrivateIpAddress: optionalKey(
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
    Struct({
      Status: optionalKey(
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
    Struct({
      LogGroupArn: optionalKey(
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
    Struct({
      EncryptionOption: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      KmsKey: optionalKey(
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
    Struct({
      HealthCheck: optionalKey(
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
    Struct({
      Route: optionalKey(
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
    Struct({
      InCluster: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ClientBroker: optionalKey(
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
    Struct({
      DataVolumeKMSKeyId: optionalKey(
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
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier:
        "AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails",
    }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails =
  typeof AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails.Type;

export const AwsMskClusterClusterInfoClientAuthenticationTlsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArnList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsMskClusterClusterInfoClientAuthenticationTlsDetails",
    }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationTlsDetails =
  typeof AwsMskClusterClusterInfoClientAuthenticationTlsDetails.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Start: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    End: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    StartColumn: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Range" }),
);

export type Range = typeof Range.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JsonPath: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RecordIndex: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = typeof Record1.Type;

export const Cell = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Column: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Row: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ColumnName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CellReference: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Cell" }),
);

export type Cell = typeof Cell.Type;

export const AwsCloudFrontDistributionOriginSslProtocols =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Quantity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsCloudFrontDistributionOriginSslProtocols" }),
  );

export type AwsCloudFrontDistributionOriginSslProtocols =
  typeof AwsCloudFrontDistributionOriginSslProtocols.Type;

export const AwsCloudFrontDistributionOriginGroupFailoverStatusCodes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      Quantity: optionalKey(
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
    Struct({
      Destination: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationPort: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Direction: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Protocol: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Source: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourcePort: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "RuleGroupSourceStatefulRulesHeaderDetails" }),
  );

export type RuleGroupSourceStatefulRulesHeaderDetails =
  typeof RuleGroupSourceStatefulRulesHeaderDetails.Type;

export const RuleGroupSourceStatefulRulesOptionsDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Keyword: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Settings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "RuleGroupSourceStatefulRulesOptionsDetails" }),
  );

export type RuleGroupSourceStatefulRulesOptionsDetails =
  typeof RuleGroupSourceStatefulRulesOptionsDetails.Type;

export const AwsWafv2CustomHttpHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Value: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AwsWafv2CustomHttpHeader" }),
);

export type AwsWafv2CustomHttpHeader = typeof AwsWafv2CustomHttpHeader.Type;

export const AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsEbsVolumesDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Reason: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(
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
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails",
    }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails =
  typeof AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails.Type;

export const AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier:
        "AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails",
    }),
  );

export type AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails =
  typeof AwsMskClusterClusterInfoClientAuthenticationSaslScramDetails.Type;

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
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
    Struct({
      Value: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "StatelessCustomPublishMetricActionDimension" }),
  );

export type StatelessCustomPublishMetricActionDimension =
  typeof StatelessCustomPublishMetricActionDimension.Type;

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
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
    Struct({
      FromPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ToPort: optionalKey(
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
    Struct({
      AddressDefinition: optionalKey(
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
    Struct({
      FromPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ToPort: optionalKey(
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
    Struct({
      AddressDefinition: optionalKey(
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
    Struct({
      Flags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Masks: optionalKey(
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

export const BatchUpdateFindingsUnprocessedFinding: Codec<BatchUpdateFindingsUnprocessedFinding> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchUpdateFindingsUnprocessedFinding> =>
      Struct({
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

export const AwsApiGatewayCanarySettings: Codec<AwsApiGatewayCanarySettings> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsApiGatewayCanarySettings> =>
      Struct({
        PercentTraffic: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        DeploymentId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StageVariableOverrides: optionalKey(optionalRestJsonMember(FieldMap)),
        UseStageCache: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "AwsApiGatewayCanarySettings" }),
  );

export type AwsApiGatewayCanarySettings = {
  readonly PercentTraffic?: typeof Schema_Number.Type;
  readonly DeploymentId?: typeof Schema_String.Type;
  readonly StageVariableOverrides?: FieldMap;
  readonly UseStageCache?: typeof Schema_Boolean.Type;
};

export const AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails: Codec<AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails> =>
      Struct({
        Options: optionalKey(optionalRestJsonMember(FieldMap)),
        Type: optionalKey(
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

export const AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails: Codec<AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails> =>
      Struct({
        Autoprovision: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Driver: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DriverOpts: optionalKey(optionalRestJsonMember(FieldMap)),
        Labels: optionalKey(optionalRestJsonMember(FieldMap)),
        Scope: optionalKey(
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

export const AwsBackupBackupPlanAdvancedBackupSettingsDetails: Codec<AwsBackupBackupPlanAdvancedBackupSettingsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsBackupBackupPlanAdvancedBackupSettingsDetails> =>
      Struct({
        BackupOptions: optionalKey(optionalRestJsonMember(FieldMap)),
        ResourceType: optionalKey(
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

export const BatchUpdateFindingsV2ProcessedFinding: Codec<BatchUpdateFindingsV2ProcessedFinding> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchUpdateFindingsV2ProcessedFinding> =>
      Struct({
        FindingIdentifier: optionalKey(
          optionalRestJsonMember(OcsfFindingIdentifier),
        ),
        MetadataUid: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "BatchUpdateFindingsV2ProcessedFinding" }),
  );

export type BatchUpdateFindingsV2ProcessedFinding = {
  readonly FindingIdentifier?: OcsfFindingIdentifier;
  readonly MetadataUid?: typeof Schema_String.Type;
};

export const AutomationRulesMetadata: Codec<AutomationRulesMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<AutomationRulesMetadata> =>
      Struct({
        RuleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleStatus: optionalKey(optionalRestJsonMember(RuleStatus)),
        RuleOrder: optionalKey(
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
        RuleName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsTerminal: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        CreatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        CreatedBy: optionalKey(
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

export const ProviderDeploymentSummary: Codec<ProviderDeploymentSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ProviderDeploymentSummary> =>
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
        DeploymentStatus: DeploymentStatus,
        AutoDeploymentMode: AutoDeploymentMode,
        CreatedAt: Schema_String.annotate({ format: "date-time" }),
        UpdatedAt: Schema_String.annotate({ format: "date-time" }),
        StartedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
      }).annotate({ identifier: "ProviderDeploymentSummary" }),
  );

export type ProviderDeploymentSummary = {
  readonly DeploymentId: typeof Schema_String.Type;
  readonly DeploymentArn: typeof Schema_String.Type;
  readonly TenantId: typeof Schema_String.Type;
  readonly ProductId: typeof Schema_String.Type;
  readonly CapabilityId: typeof Schema_String.Type;
  readonly CapabilityVersion: typeof Schema_String.Type;
  readonly DeploymentStatus: DeploymentStatus;
  readonly AutoDeploymentMode: AutoDeploymentMode;
  readonly CreatedAt: typeof Schema_String.Type;
  readonly UpdatedAt: typeof Schema_String.Type;
  readonly StartedAt?: typeof Schema_String.Type;
};

export const ProviderTenantSummary: Codec<ProviderTenantSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ProviderTenantSummary> =>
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
        TenantStatus: TenantStatus,
        TenantStatusReason: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
        CreatedAt: Schema_String.annotate({ format: "date-time" }),
        UpdatedAt: Schema_String.annotate({ format: "date-time" }),
      }).annotate({ identifier: "ProviderTenantSummary" }),
  );

export type ProviderTenantSummary = {
  readonly TenantId: typeof Schema_String.Type;
  readonly TenantArn: typeof Schema_String.Type;
  readonly ProductId: typeof Schema_String.Type;
  readonly TenantStatus: TenantStatus;
  readonly TenantStatusReason?: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_String.Type;
  readonly UpdatedAt: typeof Schema_String.Type;
};

export const ConfigurationPolicyAssociation: Codec<ConfigurationPolicyAssociation> =
  /* @__PURE__ */ suspend(
    (): Codec<ConfigurationPolicyAssociation> =>
      Struct({
        Target: optionalKey(optionalRestJsonMember(Target)),
      }).annotate({ identifier: "ConfigurationPolicyAssociation" }),
  );

export type ConfigurationPolicyAssociation = {
  readonly Target?: Target;
};

export const ConfigurationPolicyAssociationSummary: Codec<ConfigurationPolicyAssociationSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ConfigurationPolicyAssociationSummary> =>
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
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        AssociationStatus: optionalKey(
          optionalRestJsonMember(ConfigurationPolicyAssociationStatus),
        ),
        AssociationStatusMessage: optionalKey(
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

export const AssociationFilters: Codec<AssociationFilters> =
  /* @__PURE__ */ suspend(
    (): Codec<AssociationFilters> =>
      Struct({
        ConfigurationPolicyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AssociationType: optionalKey(optionalRestJsonMember(AssociationType)),
        AssociationStatus: optionalKey(
          optionalRestJsonMember(ConfigurationPolicyAssociationStatus),
        ),
      }).annotate({ identifier: "AssociationFilters" }),
  );

export type AssociationFilters = {
  readonly ConfigurationPolicyId?: typeof Schema_String.Type;
  readonly AssociationType?: AssociationType;
  readonly AssociationStatus?: ConfigurationPolicyAssociationStatus;
};

export const SortCriterion: Codec<SortCriterion> = /* @__PURE__ */ suspend(
  (): Codec<SortCriterion> =>
    Struct({
      Field: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    }).annotate({ identifier: "SortCriterion" }),
);

export type SortCriterion = {
  readonly Field?: typeof Schema_String.Type;
  readonly SortOrder?: SortOrder;
};

export const StandardsSubscriptionRequest: Codec<StandardsSubscriptionRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<StandardsSubscriptionRequest> =>
      Struct({
        StandardsArn: Schema_String.check(schemaPattern),
        StandardsInput: optionalKey(
          optionalRestJsonMember(StandardsInputParameterMap),
        ),
      }).annotate({ identifier: "StandardsSubscriptionRequest" }),
  );

export type StandardsSubscriptionRequest = {
  readonly StandardsArn: typeof Schema_String.Type;
  readonly StandardsInput?: StandardsInputParameterMap;
};

export const StandardsControl: Codec<StandardsControl> =
  /* @__PURE__ */ suspend(
    (): Codec<StandardsControl> =>
      Struct({
        StandardsControlArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ControlStatus: optionalKey(optionalRestJsonMember(ControlStatus)),
        DisabledReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ControlStatusUpdatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        ControlId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Title: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RemediationUrl: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SeverityRating: optionalKey(optionalRestJsonMember(SeverityRating)),
        RelatedRequirements: optionalKey(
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

export const UnprocessedSecurityControl: Codec<UnprocessedSecurityControl> =
  /* @__PURE__ */ suspend(
    (): Codec<UnprocessedSecurityControl> =>
      Struct({
        SecurityControlId: Schema_String.check(schemaPattern),
        ErrorCode: UnprocessedErrorCode,
        ErrorReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "UnprocessedSecurityControl" }),
  );

export type UnprocessedSecurityControl = {
  readonly SecurityControlId: typeof Schema_String.Type;
  readonly ErrorCode: UnprocessedErrorCode;
  readonly ErrorReason?: typeof Schema_String.Type;
};

export const UnprocessedStandardsControlAssociation: Codec<UnprocessedStandardsControlAssociation> =
  /* @__PURE__ */ suspend(
    (): Codec<UnprocessedStandardsControlAssociation> =>
      Struct({
        StandardsControlAssociationId: StandardsControlAssociationId,
        ErrorCode: UnprocessedErrorCode,
        ErrorReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "UnprocessedStandardsControlAssociation" }),
  );

export type UnprocessedStandardsControlAssociation = {
  readonly StandardsControlAssociationId: StandardsControlAssociationId;
  readonly ErrorCode: UnprocessedErrorCode;
  readonly ErrorReason?: typeof Schema_String.Type;
};

export const StandardsControlAssociationDetail: Codec<StandardsControlAssociationDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<StandardsControlAssociationDetail> =>
      Struct({
        StandardsArn: Schema_String.check(schemaPattern),
        SecurityControlId: Schema_String.check(schemaPattern),
        SecurityControlArn: Schema_String.check(schemaPattern),
        AssociationStatus: AssociationStatus,
        RelatedRequirements: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        UpdatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlTitle: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlDescription: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlArns: optionalKey(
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

export const StandardsControlAssociationUpdate: Codec<StandardsControlAssociationUpdate> =
  /* @__PURE__ */ suspend(
    (): Codec<StandardsControlAssociationUpdate> =>
      Struct({
        StandardsArn: Schema_String.check(schemaPattern),
        SecurityControlId: Schema_String.check(schemaPattern),
        AssociationStatus: AssociationStatus,
        UpdatedReason: optionalKey(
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

export const StandardsControlAssociationSummary: Codec<StandardsControlAssociationSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<StandardsControlAssociationSummary> =>
      Struct({
        StandardsArn: Schema_String.check(schemaPattern),
        SecurityControlId: Schema_String.check(schemaPattern),
        SecurityControlArn: Schema_String.check(schemaPattern),
        AssociationStatus: AssociationStatus,
        RelatedRequirements: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        UpdatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlTitle: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StandardsControlDescription: optionalKey(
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

export const SeverityUpdate: Codec<SeverityUpdate> = /* @__PURE__ */ suspend(
  (): Codec<SeverityUpdate> =>
    Struct({
      Normalized: optionalKey(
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
      Product: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Label: optionalKey(optionalRestJsonMember(SeverityLabel)),
    }).annotate({ identifier: "SeverityUpdate" }),
);

export type SeverityUpdate = {
  readonly Normalized?: typeof Schema_Number.Type;
  readonly Product?: typeof Schema_Number.Type;
  readonly Label?: SeverityLabel;
};

export const Severity: Codec<Severity> = /* @__PURE__ */ suspend(
  (): Codec<Severity> =>
    Struct({
      Product: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Label: optionalKey(optionalRestJsonMember(SeverityLabel)),
      Normalized: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Original: optionalKey(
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

export const FindingProviderSeverity: Codec<FindingProviderSeverity> =
  /* @__PURE__ */ suspend(
    (): Codec<FindingProviderSeverity> =>
      Struct({
        Label: optionalKey(optionalRestJsonMember(SeverityLabel)),
        Original: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "FindingProviderSeverity" }),
  );

export type FindingProviderSeverity = {
  readonly Label?: SeverityLabel;
  readonly Original?: typeof Schema_String.Type;
};

export const WorkflowUpdate: Codec<WorkflowUpdate> = /* @__PURE__ */ suspend(
  (): Codec<WorkflowUpdate> =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(WorkflowStatus)),
    }).annotate({ identifier: "WorkflowUpdate" }),
);

export type WorkflowUpdate = {
  readonly Status?: WorkflowStatus;
};

export const Workflow: Codec<Workflow> = /* @__PURE__ */ suspend(
  (): Codec<Workflow> =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(WorkflowStatus)),
    }).annotate({ identifier: "Workflow" }),
);

export type Workflow = {
  readonly Status?: WorkflowStatus;
};

export const BatchUpdateFindingsV2UnprocessedFinding: Codec<BatchUpdateFindingsV2UnprocessedFinding> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchUpdateFindingsV2UnprocessedFinding> =>
      Struct({
        FindingIdentifier: optionalKey(
          optionalRestJsonMember(OcsfFindingIdentifier),
        ),
        MetadataUid: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ErrorCode: optionalKey(
          optionalRestJsonMember(
            BatchUpdateFindingsV2UnprocessedFindingErrorCode,
          ),
        ),
        ErrorMessage: optionalKey(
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

export const AutomationRulesActionTypeObjectV2: Codec<AutomationRulesActionTypeObjectV2> =
  /* @__PURE__ */ suspend(
    (): Codec<AutomationRulesActionTypeObjectV2> =>
      Struct({
        Type: optionalKey(optionalRestJsonMember(AutomationRulesActionTypeV2)),
      }).annotate({ identifier: "AutomationRulesActionTypeObjectV2" }),
  );

export type AutomationRulesActionTypeObjectV2 = {
  readonly Type?: AutomationRulesActionTypeV2;
};

export const DeploymentTargets: Codec<DeploymentTargets> =
  /* @__PURE__ */ suspend(
    (): Codec<DeploymentTargets> =>
      Struct({
        TargetType: DeploymentTargetType,
        OrganizationalUnitIds: Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(68),
            schemaPattern_13,
          ),
        ).check(isMinLength(1), isMaxLength(50)),
      }).annotate({ identifier: "DeploymentTargets" }),
  );

export type DeploymentTargets = {
  readonly TargetType: DeploymentTargetType;
  readonly OrganizationalUnitIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const OrganizationConfiguration: Codec<OrganizationConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<OrganizationConfiguration> =>
      Struct({
        ConfigurationType: optionalKey(
          optionalRestJsonMember(OrganizationConfigurationConfigurationType),
        ),
        Status: optionalKey(
          optionalRestJsonMember(OrganizationConfigurationStatus),
        ),
        StatusMessage: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "OrganizationConfiguration" }),
  );

export type OrganizationConfiguration = {
  readonly ConfigurationType?: OrganizationConfigurationConfigurationType;
  readonly Status?: OrganizationConfigurationStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
};

export const Product: Codec<Product> = /* @__PURE__ */ suspend(
  (): Codec<Product> =>
    Struct({
      ProductArn: Schema_String.check(schemaPattern),
      ProductName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CompanyName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Categories: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      IntegrationTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(IntegrationType)),
      ),
      MarketplaceUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ActivationUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ProductSubscriptionResourcePolicy: optionalKey(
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

export const ProductV2: Codec<ProductV2> = /* @__PURE__ */ suspend(
  (): Codec<ProductV2> =>
    Struct({
      ProductV2Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CompanyName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Categories: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      IntegrationV2Types: optionalKey(
        optionalRestJsonMember(Schema_Array(IntegrationV2Type)),
      ),
      MarketplaceUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ActivationUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MarketplaceProductId: optionalKey(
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

export const Standard: Codec<Standard> = /* @__PURE__ */ suspend(
  (): Codec<Standard> =>
    Struct({
      StandardsArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnabledByDefault: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Provider: optionalKey(optionalRestJsonMember(StandardsProvider)),
      StandardsManagedBy: optionalKey(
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

export const ExportScopes: Codec<ExportScopes> = /* @__PURE__ */ suspend(
  (): Codec<ExportScopes> =>
    Struct({
      AwsOrganizations: optionalKey(
        optionalRestJsonMember(Schema_Array(AwsOrganizationScope)),
      ),
    }).annotate({ identifier: "ExportScopes" }),
);

export type ExportScopes = {
  readonly AwsOrganizations?: ReadonlyArray<AwsOrganizationScope>;
};

export const FindingScopes: Codec<FindingScopes> = /* @__PURE__ */ suspend(
  (): Codec<FindingScopes> =>
    Struct({
      AwsOrganizations: optionalKey(
        optionalRestJsonMember(Schema_Array(AwsOrganizationScope)),
      ),
    }).annotate({ identifier: "FindingScopes" }),
);

export type FindingScopes = {
  readonly AwsOrganizations?: ReadonlyArray<AwsOrganizationScope>;
};

export const ResourceScopes: Codec<ResourceScopes> = /* @__PURE__ */ suspend(
  (): Codec<ResourceScopes> =>
    Struct({
      AwsOrganizations: optionalKey(
        optionalRestJsonMember(Schema_Array(AwsOrganizationScope)),
      ),
    }).annotate({ identifier: "ResourceScopes" }),
);

export type ResourceScopes = {
  readonly AwsOrganizations?: ReadonlyArray<AwsOrganizationScope>;
};

export const SoftwareScopes: Codec<SoftwareScopes> = /* @__PURE__ */ suspend(
  (): Codec<SoftwareScopes> =>
    Struct({
      AwsOrganizations: optionalKey(
        optionalRestJsonMember(Schema_Array(AwsOrganizationScope)),
      ),
    }).annotate({ identifier: "SoftwareScopes" }),
);

export type SoftwareScopes = {
  readonly AwsOrganizations?: ReadonlyArray<AwsOrganizationScope>;
};

export const ExportDestination: Codec<ExportDestination> =
  /* @__PURE__ */ suspend(
    (): Codec<ExportDestination> =>
      Union(
        [
          Struct({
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

export const GroupByResult: Codec<GroupByResult> = /* @__PURE__ */ suspend(
  (): Codec<GroupByResult> =>
    Struct({
      GroupByField: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      GroupByValues: optionalKey(
        optionalRestJsonMember(Schema_Array(GroupByValue)),
      ),
    }).annotate({ identifier: "GroupByResult" }),
);

export type GroupByResult = {
  readonly GroupByField?: typeof Schema_String.Type;
  readonly GroupByValues?: ReadonlyArray<GroupByValue>;
};

export const InsightResults: Codec<InsightResults> = /* @__PURE__ */ suspend(
  (): Codec<InsightResults> =>
    Struct({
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

export const RecommendationStep: Codec<RecommendationStep> =
  /* @__PURE__ */ suspend(
    (): Codec<RecommendationStep> =>
      Union(
        [
          Struct({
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

export const AutomationRulesResourceFieldsUpdateV2: Codec<AutomationRulesResourceFieldsUpdateV2> =
  /* @__PURE__ */ suspend(
    (): Codec<AutomationRulesResourceFieldsUpdateV2> =>
      Struct({
        Criticality: ResourceCriticality,
      }).annotate({ identifier: "AutomationRulesResourceFieldsUpdateV2" }),
  );

export type AutomationRulesResourceFieldsUpdateV2 = {
  readonly Criticality: ResourceCriticality;
};

export const ExposureFinding: Codec<ExposureFinding> = /* @__PURE__ */ suspend(
  (): Codec<ExposureFinding> =>
    Struct({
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

export const RemediationResource: Codec<RemediationResource> =
  /* @__PURE__ */ suspend(
    (): Codec<RemediationResource> =>
      Struct({
        AccountId: Schema_String.check(schemaPattern),
        Region: Schema_String.check(schemaPattern),
        ResourceOwnerAccountId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceOwnerOrgId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: Schema_String.check(schemaPattern),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: Schema_String.check(schemaPattern),
        ResourceGuid: optionalKey(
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

export const AdminAccount: Codec<AdminAccount> = /* @__PURE__ */ suspend(
  (): Codec<AdminAccount> =>
    Struct({
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(optionalRestJsonMember(AdminStatus)),
    }).annotate({ identifier: "AdminAccount" }),
);

export type AdminAccount = {
  readonly AccountId?: typeof Schema_String.Type;
  readonly Status?: AdminStatus;
};

export const StandardsStatusReason: Codec<StandardsStatusReason> =
  /* @__PURE__ */ suspend(
    (): Codec<StandardsStatusReason> =>
      Struct({
        StatusReasonCode: StatusReasonCode,
      }).annotate({ identifier: "StandardsStatusReason" }),
  );

export type StandardsStatusReason = {
  readonly StatusReasonCode: StatusReasonCode;
};

export const Remediation: Codec<Remediation> = /* @__PURE__ */ suspend(
  (): Codec<Remediation> =>
    Struct({
      Recommendation: optionalKey(optionalRestJsonMember(Recommendation)),
    }).annotate({ identifier: "Remediation" }),
);

export type Remediation = {
  readonly Recommendation?: Recommendation;
};

export const Malware: Codec<Malware> = /* @__PURE__ */ suspend(
  (): Codec<Malware> =>
    Struct({
      Name: Schema_String.check(schemaPattern),
      Type: optionalKey(optionalRestJsonMember(MalwareType)),
      Path: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      State: optionalKey(optionalRestJsonMember(MalwareState)),
    }).annotate({ identifier: "Malware" }),
);

export type Malware = {
  readonly Name: typeof Schema_String.Type;
  readonly Type?: MalwareType;
  readonly Path?: typeof Schema_String.Type;
  readonly State?: MalwareState;
};

export const Network: Codec<Network> = /* @__PURE__ */ suspend(
  (): Codec<Network> =>
    Struct({
      Direction: optionalKey(optionalRestJsonMember(NetworkDirection)),
      Protocol: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      OpenPortRange: optionalKey(optionalRestJsonMember(PortRange)),
      SourceIpV4: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceIpV6: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourcePort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SourceDomain: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SourceMac: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationIpV4: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationIpV6: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DestinationPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      DestinationDomain: optionalKey(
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

export const NetworkPathComponentDetails: Codec<NetworkPathComponentDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<NetworkPathComponentDetails> =>
      Struct({
        Address: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        PortRanges: optionalKey(
          optionalRestJsonMember(Schema_Array(PortRange)),
        ),
      }).annotate({ identifier: "NetworkPathComponentDetails" }),
  );

export type NetworkPathComponentDetails = {
  readonly Address?: ReadonlyArray<typeof Schema_String.Type>;
  readonly PortRanges?: ReadonlyArray<PortRange>;
};

export const Threat: Codec<Threat> = /* @__PURE__ */ suspend(
  (): Codec<Threat> =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Severity: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ItemCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FilePaths: optionalKey(optionalRestJsonMember(Schema_Array(FilePaths))),
    }).annotate({ identifier: "Threat" }),
);

export type Threat = {
  readonly Name?: typeof Schema_String.Type;
  readonly Severity?: typeof Schema_String.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly FilePaths?: ReadonlyArray<FilePaths>;
};

export const ThreatIntelIndicator: Codec<ThreatIntelIndicator> =
  /* @__PURE__ */ suspend(
    (): Codec<ThreatIntelIndicator> =>
      Struct({
        Type: optionalKey(optionalRestJsonMember(ThreatIntelIndicatorType)),
        Value: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Category: optionalKey(
          optionalRestJsonMember(ThreatIntelIndicatorCategory),
        ),
        LastObservedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Source: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SourceUrl: optionalKey(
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

export const Compliance: Codec<Compliance> = /* @__PURE__ */ suspend(
  (): Codec<Compliance> =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(ComplianceStatus)),
      RelatedRequirements: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      StatusReasons: optionalKey(
        optionalRestJsonMember(Schema_Array(StatusReason)),
      ),
      SecurityControlId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AssociatedStandards: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedStandard)),
      ),
      SecurityControlParameters: optionalKey(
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

export const StringFilter: Codec<StringFilter> = /* @__PURE__ */ suspend(
  (): Codec<StringFilter> =>
    Struct({
      Value: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Comparison: optionalKey(optionalRestJsonMember(StringFilterComparison)),
    }).annotate({ identifier: "StringFilter" }),
);

export type StringFilter = {
  readonly Value?: typeof Schema_String.Type;
  readonly Comparison?: StringFilterComparison;
};

export const MapFilter: Codec<MapFilter> = /* @__PURE__ */ suspend(
  (): Codec<MapFilter> =>
    Struct({
      Key: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Value: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Comparison: optionalKey(optionalRestJsonMember(MapFilterComparison)),
    }).annotate({ identifier: "MapFilter" }),
);

export type MapFilter = {
  readonly Key?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly Comparison?: MapFilterComparison;
};

export const FeatureDetail: Codec<FeatureDetail> = /* @__PURE__ */ suspend(
  (): Codec<FeatureDetail> =>
    Struct({
      FeatureStatus: optionalKey(optionalRestJsonMember(FeatureStatus)),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "FeatureDetail" }),
);

export type FeatureDetail = {
  readonly FeatureStatus?: FeatureStatus;
  readonly UpdatedAt?: typeof Schema_String.Type;
};

export const HealthIssue: Codec<HealthIssue> = /* @__PURE__ */ suspend(
  (): Codec<HealthIssue> =>
    Struct({
      Code: HealthIssueCode,
      Message: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "HealthIssue" }),
);

export type HealthIssue = {
  readonly Code: HealthIssueCode;
  readonly Message: typeof Schema_String.Type;
};

export const JiraCloudDetail: Codec<JiraCloudDetail> = /* @__PURE__ */ suspend(
  (): Codec<JiraCloudDetail> =>
    Struct({
      CloudId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ProjectKey: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Domain: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AuthUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AuthStatus: optionalKey(optionalRestJsonMember(ConnectorAuthStatus)),
    }).annotate({ identifier: "JiraCloudDetail" }),
);

export type JiraCloudDetail = {
  readonly CloudId?: typeof Schema_String.Type;
  readonly ProjectKey?: typeof Schema_String.Type;
  readonly Domain?: typeof Schema_String.Type;
  readonly AuthUrl?: typeof Schema_String.Type;
  readonly AuthStatus?: ConnectorAuthStatus;
};

export const ServiceNowDetail: Codec<ServiceNowDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<ServiceNowDetail> =>
      Struct({
        InstanceName: optionalKey(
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

export const FindingsOutputSummary: Codec<FindingsOutputSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<FindingsOutputSummary> =>
      Struct({
        Format: FindingsExportFormat,
      }).annotate({ identifier: "FindingsOutputSummary" }),
  );

export type FindingsOutputSummary = {
  readonly Format: FindingsExportFormat;
};

export const FindingHistoryUpdateSource: Codec<FindingHistoryUpdateSource> =
  /* @__PURE__ */ suspend(
    (): Codec<FindingHistoryUpdateSource> =>
      Struct({
        Type: optionalKey(
          optionalRestJsonMember(FindingHistoryUpdateSourceType),
        ),
        Identity: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "FindingHistoryUpdateSource" }),
  );

export type FindingHistoryUpdateSource = {
  readonly Type?: FindingHistoryUpdateSourceType;
  readonly Identity?: typeof Schema_String.Type;
};

export const TrendsValues: Codec<TrendsValues> = /* @__PURE__ */ suspend(
  (): Codec<TrendsValues> =>
    Struct({
      SeverityTrends: SeverityTrendsCount,
    }).annotate({ identifier: "TrendsValues" }),
);

export type TrendsValues = {
  readonly SeverityTrends: SeverityTrendsCount;
};

export const RemediationSummaryDetail: Codec<RemediationSummaryDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<RemediationSummaryDetail> =>
      Struct({
        Action: Schema_String.check(schemaPattern),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsImmediate: Schema_Boolean,
        PostRemediationSteps: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        KbArticles: optionalKey(
          optionalRestJsonMember(
            Schema_Array(KbArticle).check(isMinLength(0), isMaxLength(10)),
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

export const ResourcesTrendsValues: Codec<ResourcesTrendsValues> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesTrendsValues> =>
      Struct({
        ResourcesCount: ResourcesCount,
      }).annotate({ identifier: "ResourcesTrendsValues" }),
  );

export type ResourcesTrendsValues = {
  readonly ResourcesCount: ResourcesCount;
};

export const ResourceFindingsSummary: Codec<ResourceFindingsSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourceFindingsSummary> =>
      Struct({
        FindingType: Schema_String.check(schemaPattern),
        ProductName: Schema_String.check(schemaPattern),
        TotalFindings: Schema_Number.check(Schema_isFinite()),
        Severities: optionalKey(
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

export const ResourceInfo: Codec<ResourceInfo> = /* @__PURE__ */ suspend(
  (): Codec<ResourceInfo> =>
    Struct({
      AIDetails: optionalKey(optionalRestJsonMember(AIDetails)),
    }).annotate({ identifier: "ResourceInfo" }),
);

export type ResourceInfo = {
  readonly AIDetails?: AIDetails;
};

export const CriticalitySource: Codec<CriticalitySource> =
  /* @__PURE__ */ suspend(
    (): Codec<CriticalitySource> =>
      Struct({
        Source: CriticalitySourceType,
        Reason: Schema_String.check(schemaPattern),
      }).annotate({ identifier: "CriticalitySource" }),
  );

export type CriticalitySource = {
  readonly Source: CriticalitySourceType;
  readonly Reason: typeof Schema_String.Type;
};

export const FreeTrialStatus: Codec<FreeTrialStatus> = /* @__PURE__ */ suspend(
  (): Codec<FreeTrialStatus> =>
    Struct({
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

export const ParameterConfiguration: Codec<ParameterConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterConfiguration> =>
      Struct({
        ValueType: ParameterValueType,
        Value: optionalKey(optionalRestJsonMember(ParameterValue)),
      }).annotate({ identifier: "ParameterConfiguration" }),
  );

export type ParameterConfiguration = {
  readonly ValueType: ParameterValueType;
  readonly Value?: ParameterValue;
};

export const ResourceOwner: Codec<ResourceOwner> = /* @__PURE__ */ suspend(
  (): Codec<ResourceOwner> =>
    Struct({
      Account: optionalKey(optionalRestJsonMember(ResourceOwnerAccount)),
      Org: optionalKey(optionalRestJsonMember(ResourceOwnerOrg)),
    }).annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = {
  readonly Account?: ResourceOwnerAccount;
  readonly Org?: ResourceOwnerOrg;
};

export const Cvss: Codec<Cvss> = /* @__PURE__ */ suspend(
  (): Codec<Cvss> =>
    Struct({
      Version: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BaseScore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      BaseVector: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Source: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Adjustments: optionalKey(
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

export const VulnerabilityCodeVulnerabilities: Codec<VulnerabilityCodeVulnerabilities> =
  /* @__PURE__ */ suspend(
    (): Codec<VulnerabilityCodeVulnerabilities> =>
      Struct({
        Cwes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        FilePath: optionalKey(
          optionalRestJsonMember(CodeVulnerabilitiesFilePath),
        ),
        SourceArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "VulnerabilityCodeVulnerabilities" }),
  );

export type VulnerabilityCodeVulnerabilities = {
  readonly Cwes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FilePath?: CodeVulnerabilitiesFilePath;
  readonly SourceArn?: typeof Schema_String.Type;
};

export const Signal: Codec<Signal> = /* @__PURE__ */ suspend(
  (): Codec<Signal> =>
    Struct({
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Title: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ProductArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      SignalIndicators: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Indicator).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FirstSeenAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LastSeenAt: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Severity: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Count: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ActorIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      EndpointIds: optionalKey(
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

export const DateRange: Codec<DateRange> = /* @__PURE__ */ suspend(
  (): Codec<DateRange> =>
    Struct({
      Value: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Unit: optionalKey(optionalRestJsonMember(DateRangeUnit)),
      Comparison: optionalKey(optionalRestJsonMember(DateRangeComparison)),
    }).annotate({ identifier: "DateRange" }),
);

export type DateRange = {
  readonly Value?: typeof Schema_Number.Type;
  readonly Unit?: DateRangeUnit;
  readonly Comparison?: DateRangeComparison;
};

export const AzureScopeConfiguration: Codec<AzureScopeConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AzureScopeConfiguration> =>
      Struct({
        ScopeType: ScopeType,
        ScopeValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "AzureScopeConfiguration" }),
  );

export type AzureScopeConfiguration = {
  readonly ScopeType: ScopeType;
  readonly ScopeValues?: ReadonlyArray<typeof Schema_String.Type>;
};

export const GcpScopeConfiguration: Codec<GcpScopeConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<GcpScopeConfiguration> =>
      Struct({
        ScopeType: GcpScopeType,
        ScopeValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "GcpScopeConfiguration" }),
  );

export type GcpScopeConfiguration = {
  readonly ScopeType: GcpScopeType;
  readonly ScopeValues?: ReadonlyArray<typeof Schema_String.Type>;
};

export const OcsfBooleanFilter: Codec<OcsfBooleanFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<OcsfBooleanFilter> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(OcsfBooleanField)),
        Filter: optionalKey(optionalRestJsonMember(BooleanFilter)),
      }).annotate({ identifier: "OcsfBooleanFilter" }),
  );

export type OcsfBooleanFilter = {
  readonly FieldName?: OcsfBooleanField;
  readonly Filter?: BooleanFilter;
};

export const OcsfNumberFilter: Codec<OcsfNumberFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<OcsfNumberFilter> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(OcsfNumberField)),
        Filter: optionalKey(optionalRestJsonMember(NumberFilter)),
      }).annotate({ identifier: "OcsfNumberFilter" }),
  );

export type OcsfNumberFilter = {
  readonly FieldName?: OcsfNumberField;
  readonly Filter?: NumberFilter;
};

export const OcsfIpFilter: Codec<OcsfIpFilter> = /* @__PURE__ */ suspend(
  (): Codec<OcsfIpFilter> =>
    Struct({
      FieldName: optionalKey(optionalRestJsonMember(OcsfIpField)),
      Filter: optionalKey(optionalRestJsonMember(IpFilter)),
    }).annotate({ identifier: "OcsfIpFilter" }),
);

export type OcsfIpFilter = {
  readonly FieldName?: OcsfIpField;
  readonly Filter?: IpFilter;
};

export const RemediationStringFilter: Codec<RemediationStringFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<RemediationStringFilter> =>
      Struct({
        FieldName: RemediationStringField,
        Filter: RemediationStringFilterCondition,
      }).annotate({ identifier: "RemediationStringFilter" }),
  );

export type RemediationStringFilter = {
  readonly FieldName: RemediationStringField;
  readonly Filter: RemediationStringFilterCondition;
};

export const RemediationGuidanceSpecification: Codec<RemediationGuidanceSpecification> =
  /* @__PURE__ */ suspend(
    (): Codec<RemediationGuidanceSpecification> =>
      Struct({
        Parameters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(RemediationParameter).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        Steps: optionalKey(
          optionalRestJsonMember(
            Schema_Array(RemediationStep).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        ExpectedEndState: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RequiredPermissions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)).check(
              isMinLength(0),
              isMaxLength(50),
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

export const ResourcesNumberFilter: Codec<ResourcesNumberFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesNumberFilter> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(ResourcesNumberField)),
        Filter: optionalKey(optionalRestJsonMember(NumberFilter)),
      }).annotate({ identifier: "ResourcesNumberFilter" }),
  );

export type ResourcesNumberFilter = {
  readonly FieldName?: ResourcesNumberField;
  readonly Filter?: NumberFilter;
};

export const AwsEc2InstanceDetails: Codec<AwsEc2InstanceDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2InstanceDetails> =>
      Struct({
        Type: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IpV4Addresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        IpV6Addresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        KeyName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IamInstanceProfileArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LaunchedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkInterfaces: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2InstanceNetworkInterfacesDetails),
          ),
        ),
        VirtualizationType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MetadataOptions: optionalKey(
          optionalRestJsonMember(AwsEc2InstanceMetadataOptions),
        ),
        Monitoring: optionalKey(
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

export const AwsEc2NetworkInterfaceDetails: Codec<AwsEc2NetworkInterfaceDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2NetworkInterfaceDetails> =>
      Struct({
        Attachment: optionalKey(
          optionalRestJsonMember(AwsEc2NetworkInterfaceAttachment),
        ),
        NetworkInterfaceId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2NetworkInterfaceSecurityGroup),
          ),
        ),
        SourceDestCheck: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        IpV6Addresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2NetworkInterfaceIpV6AddressDetail),
          ),
        ),
        PrivateIpAddresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2NetworkInterfacePrivateIpAddressDetail),
          ),
        ),
        PublicDnsName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PublicIp: optionalKey(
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

export const AwsEc2VolumeDetails: Codec<AwsEc2VolumeDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2VolumeDetails> =>
      Struct({
        CreateTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeviceName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Size: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SnapshotId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Attachments: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2VolumeAttachment)),
        ),
        VolumeId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumeType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumeScanStatus: optionalKey(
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

export const AwsEc2VpcDetails: Codec<AwsEc2VpcDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2VpcDetails> =>
      Struct({
        CidrBlockAssociationSet: optionalKey(
          optionalRestJsonMember(Schema_Array(CidrBlockAssociation)),
        ),
        Ipv6CidrBlockAssociationSet: optionalKey(
          optionalRestJsonMember(Schema_Array(Ipv6CidrBlockAssociation)),
        ),
        DhcpOptionsId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        State: optionalKey(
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

export const AwsEc2SubnetDetails: Codec<AwsEc2SubnetDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2SubnetDetails> =>
      Struct({
        AssignIpv6AddressOnCreation: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AvailabilityZone: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AvailabilityZoneId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AvailableIpAddressCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CidrBlock: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DefaultForAz: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        MapPublicIpOnLaunch: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        OwnerId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        State: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ipv6CidrBlockAssociationSet: optionalKey(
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

export const AwsElbv2LoadBalancerDetails: Codec<AwsElbv2LoadBalancerDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsElbv2LoadBalancerDetails> =>
      Struct({
        AvailabilityZones: optionalKey(
          optionalRestJsonMember(Schema_Array(AvailabilityZone)),
        ),
        CanonicalHostedZoneId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DNSName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IpAddressType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Scheme: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        State: optionalKey(optionalRestJsonMember(LoadBalancerState)),
        Type: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LoadBalancerAttributes: optionalKey(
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

export const AwsElasticBeanstalkEnvironmentDetails: Codec<AwsElasticBeanstalkEnvironmentDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsElasticBeanstalkEnvironmentDetails> =>
      Struct({
        ApplicationName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Cname: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DateCreated: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DateUpdated: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EndpointUrl: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnvironmentArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnvironmentId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnvironmentLinks: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsElasticBeanstalkEnvironmentEnvironmentLink),
          ),
        ),
        EnvironmentName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OptionSettings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsElasticBeanstalkEnvironmentOptionSetting),
          ),
        ),
        PlatformArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SolutionStackName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Tier: optionalKey(
          optionalRestJsonMember(AwsElasticBeanstalkEnvironmentTier),
        ),
        VersionLabel: optionalKey(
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

export const AwsSecretsManagerSecretDetails: Codec<AwsSecretsManagerSecretDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsSecretsManagerSecretDetails> =>
      Struct({
        RotationRules: optionalKey(
          optionalRestJsonMember(AwsSecretsManagerSecretRotationRules),
        ),
        RotationOccurredWithinFrequency: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RotationEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        RotationLambdaArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Deleted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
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

export const AwsIamUserDetails: Codec<AwsIamUserDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsIamUserDetails> =>
      Struct({
        AttachedManagedPolicies: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamAttachedManagedPolicy)),
        ),
        CreateDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupList: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Path: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PermissionsBoundary: optionalKey(
          optionalRestJsonMember(AwsIamPermissionsBoundary),
        ),
        UserId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UserName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UserPolicyList: optionalKey(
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

export const AwsIamPolicyDetails: Codec<AwsIamPolicyDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsIamPolicyDetails> =>
      Struct({
        AttachmentCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CreateDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DefaultVersionId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsAttachable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Path: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PermissionsBoundaryUsageCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PolicyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PolicyName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PolicyVersionList: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamPolicyVersion)),
        ),
        UpdateDate: optionalKey(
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

export const AwsApiGatewayV2StageDetails: Codec<AwsApiGatewayV2StageDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsApiGatewayV2StageDetails> =>
      Struct({
        ClientCertificateId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DefaultRouteSettings: optionalKey(
          optionalRestJsonMember(AwsApiGatewayV2RouteSettings),
        ),
        DeploymentId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastUpdatedDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RouteSettings: optionalKey(
          optionalRestJsonMember(AwsApiGatewayV2RouteSettings),
        ),
        StageName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StageVariables: optionalKey(optionalRestJsonMember(FieldMap)),
        AccessLogSettings: optionalKey(
          optionalRestJsonMember(AwsApiGatewayAccessLogSettings),
        ),
        AutoDeploy: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        LastDeploymentStatusMessage: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ApiGatewayManaged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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

export const AwsApiGatewayV2ApiDetails: Codec<AwsApiGatewayV2ApiDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsApiGatewayV2ApiDetails> =>
      Struct({
        ApiEndpoint: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ApiId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ApiKeySelectionExpression: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Version: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProtocolType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RouteSelectionExpression: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CorsConfiguration: optionalKey(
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

export const AwsApiGatewayRestApiDetails: Codec<AwsApiGatewayRestApiDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsApiGatewayRestApiDetails> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Version: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BinaryMediaTypes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MinimumCompressionSize: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ApiKeySource: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EndpointConfiguration: optionalKey(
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

export const AwsIamGroupDetails: Codec<AwsIamGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsIamGroupDetails> =>
      Struct({
        AttachedManagedPolicies: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamAttachedManagedPolicy)),
        ),
        CreateDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupPolicyList: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamGroupPolicy)),
        ),
        Path: optionalKey(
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

export const AwsRdsDbSnapshotDetails: Codec<AwsRdsDbSnapshotDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRdsDbSnapshotDetails> =>
      Struct({
        DbSnapshotIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbInstanceIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SnapshotCreateTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Engine: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AllocatedStorage: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Port: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AvailabilityZone: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceCreateTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MasterUsername: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LicenseModel: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SnapshotType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Iops: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OptionGroupName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PercentProgress: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SourceRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SourceDbSnapshotIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StorageType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TdeCredentialArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Timezone: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IamDatabaseAuthenticationEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ProcessorFeatures: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbProcessorFeature)),
        ),
        DbiResourceId: optionalKey(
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

export const AwsSnsTopicDetails: Codec<AwsSnsTopicDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsSnsTopicDetails> =>
      Struct({
        KmsMasterKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Subscription: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsSnsTopicSubscription)),
        ),
        TopicName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Owner: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SqsSuccessFeedbackRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SqsFailureFeedbackRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ApplicationSuccessFeedbackRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirehoseSuccessFeedbackRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirehoseFailureFeedbackRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HttpSuccessFeedbackRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HttpFailureFeedbackRoleArn: optionalKey(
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

export const AwsRdsDbClusterSnapshotDetails: Codec<AwsRdsDbClusterSnapshotDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRdsDbClusterSnapshotDetails> =>
      Struct({
        AvailabilityZones: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SnapshotCreateTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Engine: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AllocatedStorage: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Port: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterCreateTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MasterUsername: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LicenseModel: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SnapshotType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PercentProgress: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        StorageEncrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterSnapshotIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IamDatabaseAuthenticationEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DbClusterSnapshotAttributes: optionalKey(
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

export const AwsRdsDbClusterDetails: Codec<AwsRdsDbClusterDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRdsDbClusterDetails> =>
      Struct({
        AllocatedStorage: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AvailabilityZones: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        BackupRetentionPeriod: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DatabaseName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Endpoint: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReaderEndpoint: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CustomEndpoints: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MultiAz: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Engine: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Port: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MasterUsername: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PreferredBackupWindow: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PreferredMaintenanceWindow: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReadReplicaIdentifiers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        VpcSecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRdsDbInstanceVpcSecurityGroup),
          ),
        ),
        HostedZoneId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StorageEncrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterResourceId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AssociatedRoles: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbClusterAssociatedRole)),
        ),
        ClusterCreateTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnabledCloudWatchLogsExports: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        EngineMode: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        HttpEndpointEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ActivityStreamStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CopyTagsToSnapshot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        CrossAccountClone: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        DomainMemberships: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbDomainMembership)),
        ),
        DbClusterParameterGroup: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSubnetGroup: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterOptionGroupMemberships: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRdsDbClusterOptionGroupMembership),
          ),
        ),
        DbClusterIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbClusterMembers: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbClusterMember)),
        ),
        IamDatabaseAuthenticationEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AutoMinorVersionUpgrade: optionalKey(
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

export const AwsEcsContainerDetails: Codec<AwsEcsContainerDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsContainerDetails> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Image: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MountPoints: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsMountPoint)),
        ),
        Privileged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "AwsEcsContainerDetails" }),
  );

export type AwsEcsContainerDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly Image?: typeof Schema_String.Type;
  readonly MountPoints?: ReadonlyArray<AwsMountPoint>;
  readonly Privileged?: typeof Schema_Boolean.Type;
};

export const ContainerDetails: Codec<ContainerDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<ContainerDetails> =>
      Struct({
        ContainerRuntime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LaunchedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumeMounts: optionalKey(
          optionalRestJsonMember(Schema_Array(VolumeMount)),
        ),
        Privileged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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

export const AwsEc2VpcEndpointServiceDetails: Codec<AwsEc2VpcEndpointServiceDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2VpcEndpointServiceDetails> =>
      Struct({
        AcceptanceRequired: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        AvailabilityZones: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        BaseEndpointDnsNames: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ManagesVpcEndpoints: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        GatewayLoadBalancerArns: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        NetworkLoadBalancerArns: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        PrivateDnsName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceState: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceType: optionalKey(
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

export const AwsWafRateBasedRuleDetails: Codec<AwsWafRateBasedRuleDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRateBasedRuleDetails> =>
      Struct({
        MetricName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RateKey: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RateLimit: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MatchPredicates: optionalKey(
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

export const AwsWafRegionalRateBasedRuleDetails: Codec<AwsWafRegionalRateBasedRuleDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRegionalRateBasedRuleDetails> =>
      Struct({
        MetricName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RateKey: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RateLimit: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MatchPredicates: optionalKey(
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

export const AwsEcrRepositoryDetails: Codec<AwsEcrRepositoryDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcrRepositoryDetails> =>
      Struct({
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageScanningConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsEcrRepositoryImageScanningConfigurationDetails,
          ),
        ),
        ImageTagMutability: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LifecyclePolicy: optionalKey(
          optionalRestJsonMember(AwsEcrRepositoryLifecyclePolicyDetails),
        ),
        RepositoryName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RepositoryPolicyText: optionalKey(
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

export const AwsNetworkFirewallFirewallDetails: Codec<AwsNetworkFirewallFirewallDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsNetworkFirewallFirewallDetails> =>
      Struct({
        DeleteProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallPolicyArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallPolicyChangeProtection: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        SubnetChangeProtection: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        SubnetMappings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsNetworkFirewallFirewallSubnetMappingsDetails),
          ),
        ),
        VpcId: optionalKey(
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

export const AwsRdsDbSecurityGroupDetails: Codec<AwsRdsDbSecurityGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRdsDbSecurityGroupDetails> =>
      Struct({
        DbSecurityGroupArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSecurityGroupDescription: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSecurityGroupName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ec2SecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRdsDbSecurityGroupEc2SecurityGroup),
          ),
        ),
        IpRanges: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbSecurityGroupIpRange)),
        ),
        OwnerId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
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

export const AwsKinesisStreamDetails: Codec<AwsKinesisStreamDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsKinesisStreamDetails> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StreamEncryption: optionalKey(
          optionalRestJsonMember(AwsKinesisStreamStreamEncryptionDetails),
        ),
        ShardCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RetentionPeriodHours: optionalKey(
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

export const AwsCloudFormationStackDetails: Codec<AwsCloudFormationStackDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudFormationStackDetails> =>
      Struct({
        Capabilities: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        CreationTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DisableRollback: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        DriftInformation: optionalKey(
          optionalRestJsonMember(AwsCloudFormationStackDriftInformationDetails),
        ),
        EnableTerminationProtection: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        LastUpdatedTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotificationArns: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Outputs: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudFormationStackOutputsDetails),
          ),
        ),
        RoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StackId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StackName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StackStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StackStatusReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TimeoutInMinutes: optionalKey(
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

export const AwsCloudWatchAlarmDetails: Codec<AwsCloudWatchAlarmDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudWatchAlarmDetails> =>
      Struct({
        ActionsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        AlarmActions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        AlarmArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AlarmConfigurationUpdatedTimestamp: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AlarmDescription: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AlarmName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ComparisonOperator: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DatapointsToAlarm: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Dimensions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudWatchAlarmDimensionsDetails),
          ),
        ),
        EvaluateLowSampleCountPercentile: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EvaluationPeriods: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ExtendedStatistic: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InsufficientDataActions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MetricName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Namespace: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OkActions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Period: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Statistic: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Threshold: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ThresholdMetricId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TreatMissingData: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Unit: optionalKey(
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

export const AwsWafRegionalRuleDetails: Codec<AwsWafRegionalRuleDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRegionalRuleDetails> =>
      Struct({
        MetricName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PredicateList: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsWafRegionalRulePredicateListDetails),
          ),
        ),
        RuleId: optionalKey(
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

export const AwsWafRuleDetails: Codec<AwsWafRuleDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRuleDetails> =>
      Struct({
        MetricName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PredicateList: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafRulePredicateListDetails)),
        ),
        RuleId: optionalKey(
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

export const AwsBackupBackupVaultDetails: Codec<AwsBackupBackupVaultDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsBackupBackupVaultDetails> =>
      Struct({
        BackupVaultArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BackupVaultName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EncryptionKeyArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Notifications: optionalKey(
          optionalRestJsonMember(AwsBackupBackupVaultNotificationsDetails),
        ),
        AccessPolicy: optionalKey(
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

export const AwsBackupRecoveryPointDetails: Codec<AwsBackupRecoveryPointDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsBackupRecoveryPointDetails> =>
      Struct({
        BackupSizeInBytes: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        BackupVaultArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BackupVaultName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CalculatedLifecycle: optionalKey(
          optionalRestJsonMember(
            AwsBackupRecoveryPointCalculatedLifecycleDetails,
          ),
        ),
        CompletionDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedBy: optionalKey(
          optionalRestJsonMember(AwsBackupRecoveryPointCreatedByDetails),
        ),
        CreationDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EncryptionKeyArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IamRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsEncrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        LastRestoreTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Lifecycle: optionalKey(
          optionalRestJsonMember(AwsBackupRecoveryPointLifecycleDetails),
        ),
        RecoveryPointArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SourceBackupVaultArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StatusMessage: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StorageClass: optionalKey(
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

export const AwsSageMakerNotebookInstanceDetails: Codec<AwsSageMakerNotebookInstanceDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsSageMakerNotebookInstanceDetails> =>
      Struct({
        AcceleratorTypes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        AdditionalCodeRepositories: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DefaultCodeRepository: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DirectInternetAccess: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FailureReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceMetadataServiceConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetails,
          ),
        ),
        InstanceType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkInterfaceId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotebookInstanceArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotebookInstanceLifecycleConfigName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotebookInstanceName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotebookInstanceStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PlatformIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RootAccess: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SubnetId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Url: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumeSizeInGB: optionalKey(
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

export const AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails: Codec<AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails> =>
      Struct({
        AuthenticationType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LambdaAuthorizerConfig: optionalKey(
          optionalRestJsonMember(
            AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails,
          ),
        ),
        OpenIdConnectConfig: optionalKey(
          optionalRestJsonMember(
            AwsAppSyncGraphQlApiOpenIdConnectConfigDetails,
          ),
        ),
        UserPoolConfig: optionalKey(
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

export const AwsDmsReplicationInstanceDetails: Codec<AwsDmsReplicationInstanceDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsDmsReplicationInstanceDetails> =>
      Struct({
        AllocatedStorage: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AutoMinorVersionUpgrade: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AvailabilityZone: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MultiAZ: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        PreferredMaintenanceWindow: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PubliclyAccessible: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        ReplicationInstanceClass: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicationInstanceIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicationSubnetGroup: optionalKey(
          optionalRestJsonMember(
            AwsDmsReplicationInstanceReplicationSubnetGroupDetails,
          ),
        ),
        VpcSecurityGroups: optionalKey(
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

export const AwsS3AccessPointDetails: Codec<AwsS3AccessPointDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3AccessPointDetails> =>
      Struct({
        AccessPointArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Alias: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Bucket: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BucketAccountId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkOrigin: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PublicAccessBlockConfiguration: optionalKey(
          optionalRestJsonMember(AwsS3AccountPublicAccessBlockDetails),
        ),
        VpcConfiguration: optionalKey(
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

export const ActionRemoteIpDetails: Codec<ActionRemoteIpDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<ActionRemoteIpDetails> =>
      Struct({
        IpAddressV4: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Organization: optionalKey(
          optionalRestJsonMember(IpOrganizationDetails),
        ),
        Country: optionalKey(optionalRestJsonMember(Country)),
        City: optionalKey(optionalRestJsonMember(City)),
        GeoLocation: optionalKey(optionalRestJsonMember(GeoLocation)),
      }).annotate({ identifier: "ActionRemoteIpDetails" }),
  );

export type ActionRemoteIpDetails = {
  readonly IpAddressV4?: typeof Schema_String.Type;
  readonly Organization?: IpOrganizationDetails;
  readonly Country?: Country;
  readonly City?: City;
  readonly GeoLocation?: GeoLocation;
};

export const ConfigurationOptions: Codec<ConfigurationOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ConfigurationOptions> =>
      Union(
        [
          Struct({
            Integer: IntegerConfigurationOptions,
          }).annotate({ title: "Integer" }),
          Struct({
            IntegerList: IntegerListConfigurationOptions,
          }).annotate({ title: "IntegerList" }),
          Struct({
            Double: DoubleConfigurationOptions,
          }).annotate({ title: "Double" }),
          Struct({
            String: StringConfigurationOptions,
          }).annotate({ title: "String" }),
          Struct({
            StringList: StringListConfigurationOptions,
          }).annotate({ title: "StringList" }),
          Struct({
            Boolean: BooleanConfigurationOptions,
          }).annotate({ title: "Boolean" }),
          Struct({
            Enum: EnumConfigurationOptions,
          }).annotate({ title: "Enum" }),
          Struct({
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

export const AwsCodeBuildProjectEnvironment: Codec<AwsCodeBuildProjectEnvironment> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCodeBuildProjectEnvironment> =>
      Struct({
        Certificate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnvironmentVariables: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetails,
            ),
          ),
        ),
        PrivilegedMode: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        ImagePullCredentialsType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RegistryCredential: optionalKey(
          optionalRestJsonMember(
            AwsCodeBuildProjectEnvironmentRegistryCredential,
          ),
        ),
        Type: optionalKey(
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

export const AwsCodeBuildProjectLogsConfigDetails: Codec<AwsCodeBuildProjectLogsConfigDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCodeBuildProjectLogsConfigDetails> =>
      Struct({
        CloudWatchLogs: optionalKey(
          optionalRestJsonMember(
            AwsCodeBuildProjectLogsConfigCloudWatchLogsDetails,
          ),
        ),
        S3Logs: optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectLogsConfigS3LogsDetails),
        ),
      }).annotate({ identifier: "AwsCodeBuildProjectLogsConfigDetails" }),
  );

export type AwsCodeBuildProjectLogsConfigDetails = {
  readonly CloudWatchLogs?: AwsCodeBuildProjectLogsConfigCloudWatchLogsDetails;
  readonly S3Logs?: AwsCodeBuildProjectLogsConfigS3LogsDetails;
};

export const AwsCloudFrontDistributionCacheBehaviors: Codec<AwsCloudFrontDistributionCacheBehaviors> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudFrontDistributionCacheBehaviors> =>
      Struct({
        Items: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudFrontDistributionCacheBehavior),
          ),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionCacheBehaviors" }),
  );

export type AwsCloudFrontDistributionCacheBehaviors = {
  readonly Items?: ReadonlyArray<AwsCloudFrontDistributionCacheBehavior>;
};

export const AwsEc2SecurityGroupIpPermission: Codec<AwsEc2SecurityGroupIpPermission> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2SecurityGroupIpPermission> =>
      Struct({
        IpProtocol: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FromPort: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ToPort: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        UserIdGroupPairs: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2SecurityGroupUserIdGroupPair),
          ),
        ),
        IpRanges: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2SecurityGroupIpRange)),
        ),
        Ipv6Ranges: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2SecurityGroupIpv6Range)),
        ),
        PrefixListIds: optionalKey(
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

export const AwsEc2NetworkAclEntry: Codec<AwsEc2NetworkAclEntry> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2NetworkAclEntry> =>
      Struct({
        CidrBlock: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Egress: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        IcmpTypeCode: optionalKey(optionalRestJsonMember(IcmpTypeCode)),
        Ipv6CidrBlock: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PortRange: optionalKey(optionalRestJsonMember(PortRangeFromTo)),
        Protocol: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleAction: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleNumber: optionalKey(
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

export const AwsElasticsearchDomainElasticsearchClusterConfigDetails: Codec<AwsElasticsearchDomainElasticsearchClusterConfigDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsElasticsearchDomainElasticsearchClusterConfigDetails> =>
      Struct({
        DedicatedMasterCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DedicatedMasterEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DedicatedMasterType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        InstanceType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ZoneAwarenessConfig: optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetails,
          ),
        ),
        ZoneAwarenessEnabled: optionalKey(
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

export const AwsElasticsearchDomainLogPublishingOptions: Codec<AwsElasticsearchDomainLogPublishingOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsElasticsearchDomainLogPublishingOptions> =>
      Struct({
        IndexSlowLogs: optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainLogPublishingOptionsLogConfig,
          ),
        ),
        SearchSlowLogs: optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainLogPublishingOptionsLogConfig,
          ),
        ),
        AuditLogs: optionalKey(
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

export const AwsIamAccessKeySessionContext: Codec<AwsIamAccessKeySessionContext> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsIamAccessKeySessionContext> =>
      Struct({
        Attributes: optionalKey(
          optionalRestJsonMember(AwsIamAccessKeySessionContextAttributes),
        ),
        SessionIssuer: optionalKey(
          optionalRestJsonMember(AwsIamAccessKeySessionContextSessionIssuer),
        ),
      }).annotate({ identifier: "AwsIamAccessKeySessionContext" }),
  );

export type AwsIamAccessKeySessionContext = {
  readonly Attributes?: AwsIamAccessKeySessionContextAttributes;
  readonly SessionIssuer?: AwsIamAccessKeySessionContextSessionIssuer;
};

export const AwsDynamoDbTableGlobalSecondaryIndex: Codec<AwsDynamoDbTableGlobalSecondaryIndex> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsDynamoDbTableGlobalSecondaryIndex> =>
      Struct({
        Backfilling: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        IndexArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IndexName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IndexSizeBytes: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        IndexStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ItemCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        KeySchema: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsDynamoDbTableKeySchema)),
        ),
        Projection: optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableProjection),
        ),
        ProvisionedThroughput: optionalKey(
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

export const AwsDynamoDbTableLocalSecondaryIndex: Codec<AwsDynamoDbTableLocalSecondaryIndex> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsDynamoDbTableLocalSecondaryIndex> =>
      Struct({
        IndexArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IndexName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeySchema: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsDynamoDbTableKeySchema)),
        ),
        Projection: optionalKey(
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

export const AwsDynamoDbTableReplicaGlobalSecondaryIndex: Codec<AwsDynamoDbTableReplicaGlobalSecondaryIndex> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsDynamoDbTableReplicaGlobalSecondaryIndex> =>
      Struct({
        IndexName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProvisionedThroughputOverride: optionalKey(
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

export const AwsSsmPatch: Codec<AwsSsmPatch> = /* @__PURE__ */ suspend(
  (): Codec<AwsSsmPatch> =>
    Struct({
      ComplianceSummary: optionalKey(
        optionalRestJsonMember(AwsSsmComplianceSummary),
      ),
    }).annotate({ identifier: "AwsSsmPatch" }),
);

export type AwsSsmPatch = {
  readonly ComplianceSummary?: AwsSsmComplianceSummary;
};

export const AwsCertificateManagerCertificateDomainValidationOption: Codec<AwsCertificateManagerCertificateDomainValidationOption> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCertificateManagerCertificateDomainValidationOption> =>
      Struct({
        DomainName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourceRecord: optionalKey(
          optionalRestJsonMember(
            AwsCertificateManagerCertificateResourceRecord,
          ),
        ),
        ValidationDomain: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ValidationEmails: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ValidationMethod: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ValidationStatus: optionalKey(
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

export const AwsRedshiftClusterClusterParameterGroup: Codec<AwsRedshiftClusterClusterParameterGroup> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRedshiftClusterClusterParameterGroup> =>
      Struct({
        ClusterParameterStatusList: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterClusterParameterStatus),
          ),
        ),
        ParameterApplyStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ParameterGroupName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsRedshiftClusterClusterParameterGroup" }),
  );

export type AwsRedshiftClusterClusterParameterGroup = {
  readonly ClusterParameterStatusList?: ReadonlyArray<AwsRedshiftClusterClusterParameterStatus>;
  readonly ParameterApplyStatus?: typeof Schema_String.Type;
  readonly ParameterGroupName?: typeof Schema_String.Type;
};

export const AwsElbLoadBalancerListenerDescription: Codec<AwsElbLoadBalancerListenerDescription> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsElbLoadBalancerListenerDescription> =>
      Struct({
        Listener: optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerListener),
        ),
        PolicyNames: optionalKey(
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

export const AwsElbLoadBalancerAttributes: Codec<AwsElbLoadBalancerAttributes> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsElbLoadBalancerAttributes> =>
      Struct({
        AccessLog: optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerAccessLog),
        ),
        ConnectionDraining: optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerConnectionDraining),
        ),
        ConnectionSettings: optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerConnectionSettings),
        ),
        CrossZoneLoadBalancing: optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerCrossZoneLoadBalancing),
        ),
        AdditionalAttributes: optionalKey(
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

export const AwsElbLoadBalancerPolicies: Codec<AwsElbLoadBalancerPolicies> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsElbLoadBalancerPolicies> =>
      Struct({
        AppCookieStickinessPolicies: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsElbAppCookieStickinessPolicy)),
        ),
        LbCookieStickinessPolicies: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsElbLbCookieStickinessPolicy)),
        ),
        OtherPolicies: optionalKey(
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

export const AwsIamInstanceProfile: Codec<AwsIamInstanceProfile> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsIamInstanceProfile> =>
      Struct({
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreateDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceProfileId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceProfileName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Path: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Roles: optionalKey(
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

export const AwsLambdaFunctionEnvironment: Codec<AwsLambdaFunctionEnvironment> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsLambdaFunctionEnvironment> =>
      Struct({
        Variables: optionalKey(optionalRestJsonMember(FieldMap)),
        Error: optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionEnvironmentError),
        ),
      }).annotate({ identifier: "AwsLambdaFunctionEnvironment" }),
  );

export type AwsLambdaFunctionEnvironment = {
  readonly Variables?: FieldMap;
  readonly Error?: AwsLambdaFunctionEnvironmentError;
};

export const AwsRdsDbPendingModifiedValues: Codec<AwsRdsDbPendingModifiedValues> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRdsDbPendingModifiedValues> =>
      Struct({
        DbInstanceClass: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AllocatedStorage: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MasterUserPassword: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Port: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        BackupRetentionPeriod: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MultiAZ: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        EngineVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LicenseModel: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Iops: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DbInstanceIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StorageType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CaCertificateIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSubnetGroupName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PendingCloudWatchLogsExports: optionalKey(
          optionalRestJsonMember(AwsRdsPendingCloudWatchLogsExports),
        ),
        ProcessorFeatures: optionalKey(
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

export const AwsWafWebAclRule: Codec<AwsWafWebAclRule> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafWebAclRule> =>
      Struct({
        Action: optionalKey(optionalRestJsonMember(WafAction)),
        ExcludedRules: optionalKey(
          optionalRestJsonMember(Schema_Array(WafExcludedRule)),
        ),
        OverrideAction: optionalKey(optionalRestJsonMember(WafOverrideAction)),
        Priority: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: optionalKey(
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

export const AwsEcsTaskDefinitionProxyConfigurationDetails: Codec<AwsEcsTaskDefinitionProxyConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDefinitionProxyConfigurationDetails> =>
      Struct({
        ContainerName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProxyConfigurationProperties: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetails,
            ),
          ),
        ),
        Type: optionalKey(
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

export const AwsEcsServiceDeploymentConfigurationDetails: Codec<AwsEcsServiceDeploymentConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsServiceDeploymentConfigurationDetails> =>
      Struct({
        DeploymentCircuitBreaker: optionalKey(
          optionalRestJsonMember(
            AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetails,
          ),
        ),
        MaximumPercent: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MinimumHealthyPercent: optionalKey(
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

export const AwsEcsServiceNetworkConfigurationDetails: Codec<AwsEcsServiceNetworkConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsServiceNetworkConfigurationDetails> =>
      Struct({
        AwsVpcConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails,
          ),
        ),
      }).annotate({ identifier: "AwsEcsServiceNetworkConfigurationDetails" }),
  );

export type AwsEcsServiceNetworkConfigurationDetails = {
  readonly AwsVpcConfiguration?: AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetails;
};

export const AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails: Codec<AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails> =>
      Struct({
        DeviceName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ebs: optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetails,
          ),
        ),
        NoDevice: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        VirtualName: optionalKey(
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

export const AwsEc2VpnConnectionOptionsDetails: Codec<AwsEc2VpnConnectionOptionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2VpnConnectionOptionsDetails> =>
      Struct({
        StaticRoutesOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        TunnelOptions: optionalKey(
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

export const AwsOpenSearchServiceDomainClusterConfigDetails: Codec<AwsOpenSearchServiceDomainClusterConfigDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsOpenSearchServiceDomainClusterConfigDetails> =>
      Struct({
        InstanceCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        WarmEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        WarmCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DedicatedMasterEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ZoneAwarenessConfig: optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetails,
          ),
        ),
        DedicatedMasterCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        InstanceType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        WarmType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ZoneAwarenessEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DedicatedMasterType: optionalKey(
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

export const AwsOpenSearchServiceDomainLogPublishingOptionsDetails: Codec<AwsOpenSearchServiceDomainLogPublishingOptionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsOpenSearchServiceDomainLogPublishingOptionsDetails> =>
      Struct({
        IndexSlowLogs: optionalKey(
          optionalRestJsonMember(AwsOpenSearchServiceDomainLogPublishingOption),
        ),
        SearchSlowLogs: optionalKey(
          optionalRestJsonMember(AwsOpenSearchServiceDomainLogPublishingOption),
        ),
        AuditLogs: optionalKey(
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

export const AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails: Codec<AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetails> =>
      Struct({
        Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        InternalUserDatabaseEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        MasterUserOptions: optionalKey(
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

export const AwsEksClusterLoggingDetails: Codec<AwsEksClusterLoggingDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEksClusterLoggingDetails> =>
      Struct({
        ClusterLogging: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEksClusterLoggingClusterLoggingDetails),
          ),
        ),
      }).annotate({ identifier: "AwsEksClusterLoggingDetails" }),
  );

export type AwsEksClusterLoggingDetails = {
  readonly ClusterLogging?: ReadonlyArray<AwsEksClusterLoggingClusterLoggingDetails>;
};

export const AwsEfsAccessPointRootDirectoryDetails: Codec<AwsEfsAccessPointRootDirectoryDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEfsAccessPointRootDirectoryDetails> =>
      Struct({
        CreationInfo: optionalKey(
          optionalRestJsonMember(
            AwsEfsAccessPointRootDirectoryCreationInfoDetails,
          ),
        ),
        Path: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsEfsAccessPointRootDirectoryDetails" }),
  );

export type AwsEfsAccessPointRootDirectoryDetails = {
  readonly CreationInfo?: AwsEfsAccessPointRootDirectoryCreationInfoDetails;
  readonly Path?: typeof Schema_String.Type;
};

export const AwsEc2VpcPeeringConnectionVpcInfoDetails: Codec<AwsEc2VpcPeeringConnectionVpcInfoDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2VpcPeeringConnectionVpcInfoDetails> =>
      Struct({
        CidrBlock: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CidrBlockSet: optionalKey(
          optionalRestJsonMember(Schema_Array(VpcInfoCidrBlockSetDetails)),
        ),
        Ipv6CidrBlockSet: optionalKey(
          optionalRestJsonMember(Schema_Array(VpcInfoIpv6CidrBlockSetDetails)),
        ),
        OwnerId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PeeringOptions: optionalKey(
          optionalRestJsonMember(VpcInfoPeeringOptionsDetails),
        ),
        Region: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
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

export const AwsWafRegionalRuleGroupRulesDetails: Codec<AwsWafRegionalRuleGroupRulesDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRegionalRuleGroupRulesDetails> =>
      Struct({
        Action: optionalKey(
          optionalRestJsonMember(AwsWafRegionalRuleGroupRulesActionDetails),
        ),
        Priority: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: optionalKey(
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

export const AwsWafRegionalWebAclRulesListDetails: Codec<AwsWafRegionalWebAclRulesListDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRegionalWebAclRulesListDetails> =>
      Struct({
        Action: optionalKey(
          optionalRestJsonMember(AwsWafRegionalWebAclRulesListActionDetails),
        ),
        OverrideAction: optionalKey(
          optionalRestJsonMember(
            AwsWafRegionalWebAclRulesListOverrideActionDetails,
          ),
        ),
        Priority: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: optionalKey(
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

export const AwsWafRuleGroupRulesDetails: Codec<AwsWafRuleGroupRulesDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRuleGroupRulesDetails> =>
      Struct({
        Action: optionalKey(
          optionalRestJsonMember(AwsWafRuleGroupRulesActionDetails),
        ),
        Priority: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: optionalKey(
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

export const AwsEcsTaskVolumeDetails: Codec<AwsEcsTaskVolumeDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskVolumeDetails> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Host: optionalKey(optionalRestJsonMember(AwsEcsTaskVolumeHostDetails)),
      }).annotate({ identifier: "AwsEcsTaskVolumeDetails" }),
  );

export type AwsEcsTaskVolumeDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly Host?: AwsEcsTaskVolumeHostDetails;
};

export const AwsWafv2WebAclCaptchaConfigDetails: Codec<AwsWafv2WebAclCaptchaConfigDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2WebAclCaptchaConfigDetails> =>
      Struct({
        ImmunityTimeProperty: optionalKey(
          optionalRestJsonMember(
            AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails,
          ),
        ),
      }).annotate({ identifier: "AwsWafv2WebAclCaptchaConfigDetails" }),
  );

export type AwsWafv2WebAclCaptchaConfigDetails = {
  readonly ImmunityTimeProperty?: AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetails;
};

export const AssociationSetDetails: Codec<AssociationSetDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AssociationSetDetails> =>
      Struct({
        AssociationState: optionalKey(
          optionalRestJsonMember(AssociationStateDetails),
        ),
        GatewayId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Main: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        RouteTableAssociationId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RouteTableId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetId: optionalKey(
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

export const AwsAmazonMqBrokerLogsDetails: Codec<AwsAmazonMqBrokerLogsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAmazonMqBrokerLogsDetails> =>
      Struct({
        Audit: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        General: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        AuditLogGroup: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GeneralLogGroup: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Pending: optionalKey(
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

export const AwsRoute53HostedZoneObjectDetails: Codec<AwsRoute53HostedZoneObjectDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRoute53HostedZoneObjectDetails> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Config: optionalKey(
          optionalRestJsonMember(AwsRoute53HostedZoneConfigDetails),
        ),
      }).annotate({ identifier: "AwsRoute53HostedZoneObjectDetails" }),
  );

export type AwsRoute53HostedZoneObjectDetails = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Config?: AwsRoute53HostedZoneConfigDetails;
};

export const AwsRoute53QueryLoggingConfigDetails: Codec<AwsRoute53QueryLoggingConfigDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRoute53QueryLoggingConfigDetails> =>
      Struct({
        CloudWatchLogsLogGroupArn: optionalKey(
          optionalRestJsonMember(CloudWatchLogsLogGroupArnConfigDetails),
        ),
      }).annotate({ identifier: "AwsRoute53QueryLoggingConfigDetails" }),
  );

export type AwsRoute53QueryLoggingConfigDetails = {
  readonly CloudWatchLogsLogGroupArn?: CloudWatchLogsLogGroupArnConfigDetails;
};

export const AwsEc2ClientVpnEndpointAuthenticationOptionsDetails: Codec<AwsEc2ClientVpnEndpointAuthenticationOptionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2ClientVpnEndpointAuthenticationOptionsDetails> =>
      Struct({
        Type: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ActiveDirectory: optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointAuthenticationOptionsActiveDirectoryDetails,
          ),
        ),
        MutualAuthentication: optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointAuthenticationOptionsMutualAuthenticationDetails,
          ),
        ),
        FederatedAuthentication: optionalKey(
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

export const AwsEc2ClientVpnEndpointClientConnectOptionsDetails: Codec<AwsEc2ClientVpnEndpointClientConnectOptionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2ClientVpnEndpointClientConnectOptionsDetails> =>
      Struct({
        Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        LambdaFunctionArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(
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

export const ActorUser: Codec<ActorUser> = /* @__PURE__ */ suspend(
  (): Codec<ActorUser> =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Uid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Type: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CredentialUid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Account: optionalKey(optionalRestJsonMember(UserAccount)),
    }).annotate({ identifier: "ActorUser" }),
);

export type ActorUser = {
  readonly Name?: typeof Schema_String.Type;
  readonly Uid?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly CredentialUid?: typeof Schema_String.Type;
  readonly Account?: UserAccount;
};

export const ActorSession: Codec<ActorSession> = /* @__PURE__ */ suspend(
  (): Codec<ActorSession> =>
    Struct({
      Uid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      MfaStatus: optionalKey(optionalRestJsonMember(ActorSessionMfaStatus)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Issuer: optionalKey(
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

export const NetworkConnection: Codec<NetworkConnection> =
  /* @__PURE__ */ suspend(
    (): Codec<NetworkConnection> =>
      Struct({
        Direction: optionalKey(optionalRestJsonMember(ConnectionDirection)),
      }).annotate({ identifier: "NetworkConnection" }),
  );

export type NetworkConnection = {
  readonly Direction?: ConnectionDirection;
};

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails: Codec<AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetails> =>
      Struct({
        LaunchTemplateSpecification: optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecification,
          ),
        ),
        Overrides: optionalKey(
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

export const AwsS3BucketServerSideEncryptionRule: Codec<AwsS3BucketServerSideEncryptionRule> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketServerSideEncryptionRule> =>
      Struct({
        ApplyServerSideEncryptionByDefault: optionalKey(
          optionalRestJsonMember(AwsS3BucketServerSideEncryptionByDefault),
        ),
      }).annotate({ identifier: "AwsS3BucketServerSideEncryptionRule" }),
  );

export type AwsS3BucketServerSideEncryptionRule = {
  readonly ApplyServerSideEncryptionByDefault?: AwsS3BucketServerSideEncryptionByDefault;
};

export const AwsS3BucketWebsiteConfigurationRoutingRule: Codec<AwsS3BucketWebsiteConfigurationRoutingRule> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketWebsiteConfigurationRoutingRule> =>
      Struct({
        Condition: optionalKey(
          optionalRestJsonMember(
            AwsS3BucketWebsiteConfigurationRoutingRuleCondition,
          ),
        ),
        Redirect: optionalKey(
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

export const AwsS3BucketObjectLockConfigurationRuleDetails: Codec<AwsS3BucketObjectLockConfigurationRuleDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketObjectLockConfigurationRuleDetails> =>
      Struct({
        DefaultRetention: optionalKey(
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

export const AwsRdsDbSubnetGroupSubnet: Codec<AwsRdsDbSubnetGroupSubnet> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRdsDbSubnetGroupSubnet> =>
      Struct({
        SubnetIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetAvailabilityZone: optionalKey(
          optionalRestJsonMember(AwsRdsDbSubnetGroupSubnetAvailabilityZone),
        ),
        SubnetStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "AwsRdsDbSubnetGroupSubnet" }),
  );

export type AwsRdsDbSubnetGroupSubnet = {
  readonly SubnetIdentifier?: typeof Schema_String.Type;
  readonly SubnetAvailabilityZone?: AwsRdsDbSubnetGroupSubnetAvailabilityZone;
  readonly SubnetStatus?: typeof Schema_String.Type;
};

export const AwsEcsClusterConfigurationExecuteCommandConfigurationDetails: Codec<AwsEcsClusterConfigurationExecuteCommandConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsClusterConfigurationExecuteCommandConfigurationDetails> =>
      Struct({
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LogConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetails,
          ),
        ),
        Logging: optionalKey(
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

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails: Codec<AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails> =>
      Struct({
        Capabilities: optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetails,
          ),
        ),
        Devices: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetails,
            ),
          ),
        ),
        InitProcessEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        MaxSwap: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SharedMemorySize: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Swappiness: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Tmpfs: optionalKey(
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

export const AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails: Codec<AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails> =>
      Struct({
        LogDriver: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Options: optionalKey(optionalRestJsonMember(FieldMap)),
        SecretOptions: optionalKey(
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

export const AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails: Codec<AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails> =>
      Struct({
        AuthorizationConfig: optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetails,
          ),
        ),
        FilesystemId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RootDirectory: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TransitEncryption: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TransitEncryptionPort: optionalKey(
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

export const RuleGroupVariables: Codec<RuleGroupVariables> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleGroupVariables> =>
      Struct({
        IpSets: optionalKey(
          optionalRestJsonMember(RuleGroupVariablesIpSetsDetails),
        ),
        PortSets: optionalKey(
          optionalRestJsonMember(RuleGroupVariablesPortSetsDetails),
        ),
      }).annotate({ identifier: "RuleGroupVariables" }),
  );

export type RuleGroupVariables = {
  readonly IpSets?: RuleGroupVariablesIpSetsDetails;
  readonly PortSets?: RuleGroupVariablesPortSetsDetails;
};

export const AwsBackupBackupPlanRuleCopyActionsDetails: Codec<AwsBackupBackupPlanRuleCopyActionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsBackupBackupPlanRuleCopyActionsDetails> =>
      Struct({
        DestinationBackupVaultArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Lifecycle: optionalKey(
          optionalRestJsonMember(AwsBackupBackupPlanLifecycleDetails),
        ),
      }).annotate({ identifier: "AwsBackupBackupPlanRuleCopyActionsDetails" }),
  );

export type AwsBackupBackupPlanRuleCopyActionsDetails = {
  readonly DestinationBackupVaultArn?: typeof Schema_String.Type;
  readonly Lifecycle?: AwsBackupBackupPlanLifecycleDetails;
};

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails: Codec<AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails> =>
      Struct({
        DeviceName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ebs: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetails,
          ),
        ),
        NoDevice: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VirtualName: optionalKey(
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

export const AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails: Codec<AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails> =>
      Struct({
        CapacityReservationPreference: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CapacityReservationTarget: optionalKey(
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

export const AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails: Codec<AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails> =>
      Struct({
        MarketType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SpotOptions: optionalKey(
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

export const AwsEc2LaunchTemplateDataInstanceRequirementsDetails: Codec<AwsEc2LaunchTemplateDataInstanceRequirementsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2LaunchTemplateDataInstanceRequirementsDetails> =>
      Struct({
        AcceleratorCount: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetails,
          ),
        ),
        AcceleratorManufacturers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        AcceleratorNames: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        AcceleratorTotalMemoryMiB: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetails,
          ),
        ),
        AcceleratorTypes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        BareMetal: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BaselineEbsBandwidthMbps: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetails,
          ),
        ),
        BurstablePerformance: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CpuManufacturers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ExcludedInstanceTypes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        InstanceGenerations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        LocalStorage: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LocalStorageTypes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MemoryGiBPerVCpu: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetails,
          ),
        ),
        MemoryMiB: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetails,
          ),
        ),
        NetworkInterfaceCount: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetails,
          ),
        ),
        OnDemandMaxPricePercentageOverLowestPrice: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RequireHibernateSupport: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        SpotMaxPricePercentageOverLowestPrice: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        TotalLocalStorageGB: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetails,
          ),
        ),
        VCpuCount: optionalKey(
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

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails: Codec<AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails> =>
      Struct({
        AssociateCarrierIpAddress: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AssociatePublicIpAddress: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        DeleteOnTermination: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeviceIndex: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Groups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        InterfaceType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Ipv4PrefixCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Ipv4Prefixes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetails,
            ),
          ),
        ),
        Ipv6AddressCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Ipv6Addresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetails,
            ),
          ),
        ),
        Ipv6PrefixCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Ipv6Prefixes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetails,
            ),
          ),
        ),
        NetworkCardIndex: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        NetworkInterfaceId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrivateIpAddress: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrivateIpAddresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetails,
            ),
          ),
        ),
        SecondaryPrivateIpAddressCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SubnetId: optionalKey(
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

export const AwsGuardDutyDetectorDataSourcesKubernetesDetails: Codec<AwsGuardDutyDetectorDataSourcesKubernetesDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsGuardDutyDetectorDataSourcesKubernetesDetails> =>
      Struct({
        AuditLogs: optionalKey(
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

export const AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails: Codec<AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails> =>
      Struct({
        CloudWatchLogsLogGroup: optionalKey(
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

export const AwsAthenaWorkGroupConfigurationResultConfigurationDetails: Codec<AwsAthenaWorkGroupConfigurationResultConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAthenaWorkGroupConfigurationResultConfigurationDetails> =>
      Struct({
        EncryptionConfiguration: optionalKey(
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

export const AwsEventsEndpointRoutingConfigFailoverConfigDetails: Codec<AwsEventsEndpointRoutingConfigFailoverConfigDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEventsEndpointRoutingConfigFailoverConfigDetails> =>
      Struct({
        Primary: optionalKey(
          optionalRestJsonMember(
            AwsEventsEndpointRoutingConfigFailoverConfigPrimaryDetails,
          ),
        ),
        Secondary: optionalKey(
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

export const AwsMskClusterClusterInfoEncryptionInfoDetails: Codec<AwsMskClusterClusterInfoEncryptionInfoDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsMskClusterClusterInfoEncryptionInfoDetails> =>
      Struct({
        EncryptionInTransit: optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoEncryptionInfoEncryptionInTransitDetails,
          ),
        ),
        EncryptionAtRest: optionalKey(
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

export const Page: Codec<Page> = /* @__PURE__ */ suspend(
  (): Codec<Page> =>
    Struct({
      PageNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LineRange: optionalKey(optionalRestJsonMember(Range)),
      OffsetRange: optionalKey(optionalRestJsonMember(Range)),
    }).annotate({ identifier: "Page" }),
);

export type Page = {
  readonly PageNumber?: typeof Schema_Number.Type;
  readonly LineRange?: Range;
  readonly OffsetRange?: Range;
};

export const AwsCloudFrontDistributionOriginCustomOriginConfig: Codec<AwsCloudFrontDistributionOriginCustomOriginConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudFrontDistributionOriginCustomOriginConfig> =>
      Struct({
        HttpPort: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        HttpsPort: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OriginKeepaliveTimeout: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OriginProtocolPolicy: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OriginReadTimeout: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OriginSslProtocols: optionalKey(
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

export const AwsCloudFrontDistributionOriginGroupFailover: Codec<AwsCloudFrontDistributionOriginGroupFailover> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudFrontDistributionOriginGroupFailover> =>
      Struct({
        StatusCodes: optionalKey(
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

export const RuleGroupSourceStatefulRulesDetails: Codec<RuleGroupSourceStatefulRulesDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleGroupSourceStatefulRulesDetails> =>
      Struct({
        Action: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Header: optionalKey(
          optionalRestJsonMember(RuleGroupSourceStatefulRulesHeaderDetails),
        ),
        RuleOptions: optionalKey(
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

export const AwsWafv2CustomRequestHandlingDetails: Codec<AwsWafv2CustomRequestHandlingDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2CustomRequestHandlingDetails> =>
      Struct({
        InsertHeaders: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafv2CustomHttpHeader)),
        ),
      }).annotate({ identifier: "AwsWafv2CustomRequestHandlingDetails" }),
  );

export type AwsWafv2CustomRequestHandlingDetails = {
  readonly InsertHeaders?: ReadonlyArray<AwsWafv2CustomHttpHeader>;
};

export const AwsWafv2CustomResponseDetails: Codec<AwsWafv2CustomResponseDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2CustomResponseDetails> =>
      Struct({
        CustomResponseBodyKey: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResponseCode: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ResponseHeaders: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafv2CustomHttpHeader)),
        ),
      }).annotate({ identifier: "AwsWafv2CustomResponseDetails" }),
  );

export type AwsWafv2CustomResponseDetails = {
  readonly CustomResponseBodyKey?: typeof Schema_String.Type;
  readonly ResponseCode?: typeof Schema_Number.Type;
  readonly ResponseHeaders?: ReadonlyArray<AwsWafv2CustomHttpHeader>;
};

export const AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails: Codec<AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails> =>
      Struct({
        EbsVolumes: optionalKey(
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

export const AwsMskClusterClusterInfoClientAuthenticationSaslDetails: Codec<AwsMskClusterClusterInfoClientAuthenticationSaslDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsMskClusterClusterInfoClientAuthenticationSaslDetails> =>
      Struct({
        Iam: optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationSaslIamDetails,
          ),
        ),
        Scram: optionalKey(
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

export const StatelessCustomPublishMetricAction: Codec<StatelessCustomPublishMetricAction> =
  /* @__PURE__ */ suspend(
    (): Codec<StatelessCustomPublishMetricAction> =>
      Struct({
        Dimensions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(StatelessCustomPublishMetricActionDimension),
          ),
        ),
      }).annotate({ identifier: "StatelessCustomPublishMetricAction" }),
  );

export type StatelessCustomPublishMetricAction = {
  readonly Dimensions?: ReadonlyArray<StatelessCustomPublishMetricActionDimension>;
};

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails: Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails> =>
      Struct({
        Prefix: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Tag: optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetails,
          ),
        ),
        Type: optionalKey(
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

export const AwsS3BucketNotificationConfigurationS3KeyFilterRule: Codec<AwsS3BucketNotificationConfigurationS3KeyFilterRule> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketNotificationConfigurationS3KeyFilterRule> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(
            AwsS3BucketNotificationConfigurationS3KeyFilterRuleName,
          ),
        ),
        Value: optionalKey(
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

export const RuleGroupSourceStatelessRuleMatchAttributes: Codec<RuleGroupSourceStatelessRuleMatchAttributes> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleGroupSourceStatelessRuleMatchAttributes> =>
      Struct({
        DestinationPorts: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              RuleGroupSourceStatelessRuleMatchAttributesDestinationPorts,
            ),
          ),
        ),
        Destinations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              RuleGroupSourceStatelessRuleMatchAttributesDestinations,
            ),
          ),
        ),
        Protocols: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_Number.check(Schema_isFinite())),
          ),
        ),
        SourcePorts: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              RuleGroupSourceStatelessRuleMatchAttributesSourcePorts,
            ),
          ),
        ),
        Sources: optionalKey(
          optionalRestJsonMember(
            Schema_Array(RuleGroupSourceStatelessRuleMatchAttributesSources),
          ),
        ),
        TcpFlags: optionalKey(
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

export const AwsApiGatewayStageDetails: Codec<AwsApiGatewayStageDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsApiGatewayStageDetails> =>
      Struct({
        DeploymentId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientCertificateId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StageName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CacheClusterEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        CacheClusterSize: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CacheClusterStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MethodSettings: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsApiGatewayMethodSettings)),
        ),
        Variables: optionalKey(optionalRestJsonMember(FieldMap)),
        DocumentationVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AccessLogSettings: optionalKey(
          optionalRestJsonMember(AwsApiGatewayAccessLogSettings),
        ),
        CanarySettings: optionalKey(
          optionalRestJsonMember(AwsApiGatewayCanarySettings),
        ),
        TracingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        CreatedDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastUpdatedDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        WebAclArn: optionalKey(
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

export const UnprocessedConfigurationPolicyAssociation: Codec<UnprocessedConfigurationPolicyAssociation> =
  /* @__PURE__ */ suspend(
    (): Codec<UnprocessedConfigurationPolicyAssociation> =>
      Struct({
        ConfigurationPolicyAssociationIdentifiers: optionalKey(
          optionalRestJsonMember(ConfigurationPolicyAssociation),
        ),
        ErrorCode: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ErrorReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "UnprocessedConfigurationPolicyAssociation" }),
  );

export type UnprocessedConfigurationPolicyAssociation = {
  readonly ConfigurationPolicyAssociationIdentifiers?: ConfigurationPolicyAssociation;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorReason?: typeof Schema_String.Type;
};

export const UnprocessedStandardsControlAssociationUpdate: Codec<UnprocessedStandardsControlAssociationUpdate> =
  /* @__PURE__ */ suspend(
    (): Codec<UnprocessedStandardsControlAssociationUpdate> =>
      Struct({
        StandardsControlAssociationUpdate: StandardsControlAssociationUpdate,
        ErrorCode: UnprocessedErrorCode,
        ErrorReason: optionalKey(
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

export const FindingProviderFields: Codec<FindingProviderFields> =
  /* @__PURE__ */ suspend(
    (): Codec<FindingProviderFields> =>
      Struct({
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
        RelatedFindings: optionalKey(
          optionalRestJsonMember(Schema_Array(RelatedFinding)),
        ),
        Severity: optionalKey(optionalRestJsonMember(FindingProviderSeverity)),
        Types: optionalKey(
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

export const AutomationRulesFindingFieldsUpdate: Codec<AutomationRulesFindingFieldsUpdate> =
  /* @__PURE__ */ suspend(
    (): Codec<AutomationRulesFindingFieldsUpdate> =>
      Struct({
        Note: optionalKey(optionalRestJsonMember(NoteUpdate)),
        Severity: optionalKey(optionalRestJsonMember(SeverityUpdate)),
        VerificationState: optionalKey(
          optionalRestJsonMember(VerificationState),
        ),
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
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        UserDefinedFields: optionalKey(optionalRestJsonMember(FieldMap)),
        Workflow: optionalKey(optionalRestJsonMember(WorkflowUpdate)),
        RelatedFindings: optionalKey(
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

export const AutomationRulesMetadataV2: Codec<AutomationRulesMetadataV2> =
  /* @__PURE__ */ suspend(
    (): Codec<AutomationRulesMetadataV2> =>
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
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AutomationRulesActionTypeObjectV2),
          ),
        ),
        CreatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedAt: optionalKey(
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

export const AutomationRulesActionV2: Codec<AutomationRulesActionV2> =
  /* @__PURE__ */ suspend(
    (): Codec<AutomationRulesActionV2> =>
      Struct({
        Type: AutomationRulesActionTypeV2,
        FindingFieldsUpdate: optionalKey(
          optionalRestJsonMember(AutomationRulesFindingFieldsUpdateV2),
        ),
        ExternalIntegrationConfiguration: optionalKey(
          optionalRestJsonMember(ExternalIntegrationConfiguration),
        ),
        ResourceFieldsUpdate: optionalKey(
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

export const StandardsSubscription: Codec<StandardsSubscription> =
  /* @__PURE__ */ suspend(
    (): Codec<StandardsSubscription> =>
      Struct({
        StandardsSubscriptionArn: Schema_String.check(schemaPattern),
        StandardsArn: Schema_String.check(schemaPattern),
        StandardsInput: StandardsInputParameterMap,
        StandardsStatus: StandardsStatus,
        StandardsControlsUpdatable: optionalKey(
          optionalRestJsonMember(StandardsControlsUpdatable),
        ),
        StandardsStatusReason: optionalKey(
          optionalRestJsonMember(StandardsStatusReason),
        ),
        Provider: optionalKey(optionalRestJsonMember(StandardsProvider)),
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

export const NetworkHeader: Codec<NetworkHeader> = /* @__PURE__ */ suspend(
  (): Codec<NetworkHeader> =>
    Struct({
      Protocol: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Destination: optionalKey(
        optionalRestJsonMember(NetworkPathComponentDetails),
      ),
      Source: optionalKey(optionalRestJsonMember(NetworkPathComponentDetails)),
    }).annotate({ identifier: "NetworkHeader" }),
);

export type NetworkHeader = {
  readonly Protocol?: typeof Schema_String.Type;
  readonly Destination?: NetworkPathComponentDetails;
  readonly Source?: NetworkPathComponentDetails;
};

export const FindingsTrendsStringFilter: Codec<FindingsTrendsStringFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<FindingsTrendsStringFilter> =>
      Struct({
        FieldName: optionalKey(
          optionalRestJsonMember(FindingsTrendsStringField),
        ),
        Filter: optionalKey(optionalRestJsonMember(StringFilter)),
      }).annotate({ identifier: "FindingsTrendsStringFilter" }),
  );

export type FindingsTrendsStringFilter = {
  readonly FieldName?: FindingsTrendsStringField;
  readonly Filter?: StringFilter;
};

export const OcsfStringFilter: Codec<OcsfStringFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<OcsfStringFilter> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(OcsfStringField)),
        Filter: optionalKey(optionalRestJsonMember(StringFilter)),
      }).annotate({ identifier: "OcsfStringFilter" }),
  );

export type OcsfStringFilter = {
  readonly FieldName?: OcsfStringField;
  readonly Filter?: StringFilter;
};

export const ResourcesTrendsStringFilter: Codec<ResourcesTrendsStringFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesTrendsStringFilter> =>
      Struct({
        FieldName: optionalKey(
          optionalRestJsonMember(ResourcesTrendsStringField),
        ),
        Filter: optionalKey(optionalRestJsonMember(StringFilter)),
      }).annotate({ identifier: "ResourcesTrendsStringFilter" }),
  );

export type ResourcesTrendsStringFilter = {
  readonly FieldName?: ResourcesTrendsStringField;
  readonly Filter?: StringFilter;
};

export const ResourcesStringFilter: Codec<ResourcesStringFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesStringFilter> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(ResourcesStringField)),
        Filter: optionalKey(optionalRestJsonMember(StringFilter)),
      }).annotate({ identifier: "ResourcesStringFilter" }),
  );

export type ResourcesStringFilter = {
  readonly FieldName?: ResourcesStringField;
  readonly Filter?: StringFilter;
};

export const SoftwareStringFilter: Codec<SoftwareStringFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<SoftwareStringFilter> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(SoftwareStringField)),
        Filter: optionalKey(optionalRestJsonMember(StringFilter)),
      }).annotate({ identifier: "SoftwareStringFilter" }),
  );

export type SoftwareStringFilter = {
  readonly FieldName?: SoftwareStringField;
  readonly Filter?: StringFilter;
};

export const OcsfMapFilter: Codec<OcsfMapFilter> = /* @__PURE__ */ suspend(
  (): Codec<OcsfMapFilter> =>
    Struct({
      FieldName: optionalKey(optionalRestJsonMember(OcsfMapField)),
      Filter: optionalKey(optionalRestJsonMember(MapFilter)),
    }).annotate({ identifier: "OcsfMapFilter" }),
);

export type OcsfMapFilter = {
  readonly FieldName?: OcsfMapField;
  readonly Filter?: MapFilter;
};

export const ResourcesMapFilter: Codec<ResourcesMapFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesMapFilter> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(ResourcesMapField)),
        Filter: optionalKey(optionalRestJsonMember(MapFilter)),
      }).annotate({ identifier: "ResourcesMapFilter" }),
  );

export type ResourcesMapFilter = {
  readonly FieldName?: ResourcesMapField;
  readonly Filter?: MapFilter;
};

export const Features: Codec<Features> = /* @__PURE__ */ suspend(
  (): Codec<Features> =>
    Schema_Record(Schema_String, FeatureDetail).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "Features",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Features = Readonly<
  Record<typeof Schema_String.Type, FeatureDetail>
>;

export const CspmHealthCheck: Codec<CspmHealthCheck> = /* @__PURE__ */ suspend(
  (): Codec<CspmHealthCheck> =>
    Struct({
      ConnectorStatus: CspmConnectorStatus,
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastCheckedAt: Schema_String.annotate({ format: "date-time" }),
      Issues: optionalKey(optionalRestJsonMember(Schema_Array(HealthIssue))),
    }).annotate({ identifier: "CspmHealthCheck" }),
);

export type CspmHealthCheck = {
  readonly ConnectorStatus: CspmConnectorStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly LastCheckedAt: typeof Schema_String.Type;
  readonly Issues?: ReadonlyArray<HealthIssue>;
};

export const HealthCheck: Codec<HealthCheck> = /* @__PURE__ */ suspend(
  (): Codec<HealthCheck> =>
    Struct({
      ConnectorStatus: ConnectorStatus,
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LastCheckedAt: Schema_String.annotate({ format: "date-time" }),
      Issues: optionalKey(optionalRestJsonMember(Schema_Array(HealthIssue))),
    }).annotate({ identifier: "HealthCheck" }),
);

export type HealthCheck = {
  readonly ConnectorStatus: ConnectorStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly LastCheckedAt: typeof Schema_String.Type;
  readonly Issues?: ReadonlyArray<HealthIssue>;
};

export const ExportOutputSummary: Codec<ExportOutputSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ExportOutputSummary> =>
      Union(
        [
          Struct({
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

export const FindingHistoryRecord: Codec<FindingHistoryRecord> =
  /* @__PURE__ */ suspend(
    (): Codec<FindingHistoryRecord> =>
      Struct({
        FindingIdentifier: optionalKey(
          optionalRestJsonMember(AwsSecurityFindingIdentifier),
        ),
        UpdateTime: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        FindingCreated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        UpdateSource: optionalKey(
          optionalRestJsonMember(FindingHistoryUpdateSource),
        ),
        Updates: optionalKey(
          optionalRestJsonMember(Schema_Array(FindingHistoryUpdate)),
        ),
        NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const TrendsMetricsResult: Codec<TrendsMetricsResult> =
  /* @__PURE__ */ suspend(
    (): Codec<TrendsMetricsResult> =>
      Struct({
        Timestamp: Schema_String.annotate({ format: "date-time" }),
        TrendsValues: TrendsValues,
      }).annotate({ identifier: "TrendsMetricsResult" }),
  );

export type TrendsMetricsResult = {
  readonly Timestamp: typeof Schema_String.Type;
  readonly TrendsValues: TrendsValues;
};

export const ResourcesTrendsMetricsResult: Codec<ResourcesTrendsMetricsResult> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesTrendsMetricsResult> =>
      Struct({
        Timestamp: Schema_String.annotate({ format: "date-time" }),
        TrendsValues: ResourcesTrendsValues,
      }).annotate({ identifier: "ResourcesTrendsMetricsResult" }),
  );

export type ResourcesTrendsMetricsResult = {
  readonly Timestamp: typeof Schema_String.Type;
  readonly TrendsValues: ResourcesTrendsValues;
};

export const ResourceResult: Codec<ResourceResult> = /* @__PURE__ */ suspend(
  (): Codec<ResourceResult> =>
    Struct({
      ResourceGuid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceId: Schema_String.check(schemaPattern),
      AccountId: Schema_String.check(schemaPattern),
      AccountName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Region: Schema_String.check(schemaPattern),
      ResourceProvider: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceOwnerAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceOwnerOrgId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceCloudPartition: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceCategory: optionalKey(optionalRestJsonMember(ResourceCategory)),
      ResourceType: Schema_String.check(schemaPattern),
      ResourceName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceCreationTimeDt: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceDetailCaptureTimeDt: Schema_String.check(schemaPattern),
      FindingsSummary: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceFindingsSummary)),
      ),
      ResourceTags: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceTag)),
      ),
      ResourceConfig: Json.annotate({ expected: "JSON value" }),
      ResourceSubCategory: optionalKey(
        optionalRestJsonMember(ResourceSubCategory),
      ),
      DiscoveryType: optionalKey(optionalRestJsonMember(DiscoveryType)),
      ResourceInfo: optionalKey(optionalRestJsonMember(ResourceInfo)),
      ResourceCriticality: optionalKey(
        optionalRestJsonMember(ResourceCriticality),
      ),
      CriticalitySources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CriticalitySource).check(isMinLength(0), isMaxLength(5)),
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
  readonly ResourceConfig: typeof Json.Type;
  readonly ResourceSubCategory?: ResourceSubCategory;
  readonly DiscoveryType?: DiscoveryType;
  readonly ResourceInfo?: ResourceInfo;
  readonly ResourceCriticality?: ResourceCriticality;
  readonly CriticalitySources?: ReadonlyArray<CriticalitySource>;
};

export const AccountFreeTrialStatus: Codec<AccountFreeTrialStatus> =
  /* @__PURE__ */ suspend(
    (): Codec<AccountFreeTrialStatus> =>
      Struct({
        AccountId: Schema_String.check(schemaPattern_8),
        EvaluatedAt: Schema_String.annotate({ format: "date-time" }),
        FreeTrialStatuses: Schema_Array(FreeTrialStatus).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      }).annotate({ identifier: "AccountFreeTrialStatus" }),
  );

export type AccountFreeTrialStatus = {
  readonly AccountId: typeof Schema_String.Type;
  readonly EvaluatedAt: typeof Schema_String.Type;
  readonly FreeTrialStatuses: ReadonlyArray<FreeTrialStatus>;
};

export const Parameters: Codec<Parameters> = /* @__PURE__ */ suspend(
  (): Codec<Parameters> =>
    Schema_Record(Schema_String, ParameterConfiguration).check(
      isPropertyNames(Schema_String.check(schemaPattern)).annotate({
        identifier: "Parameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Parameters = Readonly<
  Record<typeof Schema_String.Type, ParameterConfiguration>
>;

export const Vulnerability: Codec<Vulnerability> = /* @__PURE__ */ suspend(
  (): Codec<Vulnerability> =>
    Struct({
      Id: Schema_String.check(schemaPattern),
      VulnerablePackages: optionalKey(
        optionalRestJsonMember(Schema_Array(SoftwarePackage)),
      ),
      Cvss: optionalKey(optionalRestJsonMember(Schema_Array(Cvss))),
      RelatedVulnerabilities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      Vendor: optionalKey(optionalRestJsonMember(VulnerabilityVendor)),
      ReferenceUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      FixAvailable: optionalKey(
        optionalRestJsonMember(VulnerabilityFixAvailable),
      ),
      EpssScore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ExploitAvailable: optionalKey(
        optionalRestJsonMember(VulnerabilityExploitAvailable),
      ),
      LastKnownExploitAt: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CodeVulnerabilities: optionalKey(
        optionalRestJsonMember(Schema_Array(VulnerabilityCodeVulnerabilities)),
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

export const DateFilter: Codec<DateFilter> = /* @__PURE__ */ suspend(
  (): Codec<DateFilter> =>
    Struct({
      Start: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      End: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DateRange: optionalKey(optionalRestJsonMember(DateRange)),
    }).annotate({ identifier: "DateFilter" }),
);

export type DateFilter = {
  readonly Start?: typeof Schema_String.Type;
  readonly End?: typeof Schema_String.Type;
  readonly DateRange?: DateRange;
};

export const AzureProviderConfiguration: Codec<AzureProviderConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AzureProviderConfiguration> =>
      Struct({
        AWSConfigConnectorArn: Schema_String.check(schemaPattern),
        ScopeConfiguration: AzureScopeConfiguration,
        AzureRegions: Schema_Array(Schema_String.check(schemaPattern)).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      }).annotate({ identifier: "AzureProviderConfiguration" }),
  );

export type AzureProviderConfiguration = {
  readonly AWSConfigConnectorArn: typeof Schema_String.Type;
  readonly ScopeConfiguration: AzureScopeConfiguration;
  readonly AzureRegions: ReadonlyArray<typeof Schema_String.Type>;
};

export const AzureDetail: Codec<AzureDetail> = /* @__PURE__ */ suspend(
  (): Codec<AzureDetail> =>
    Struct({
      AWSConfigConnectorArn: Schema_String.check(schemaPattern),
      ScopeConfiguration: AzureScopeConfiguration,
      AzureRegions: Schema_Array(Schema_String.check(schemaPattern)).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }).annotate({ identifier: "AzureDetail" }),
);

export type AzureDetail = {
  readonly AWSConfigConnectorArn: typeof Schema_String.Type;
  readonly ScopeConfiguration: AzureScopeConfiguration;
  readonly AzureRegions: ReadonlyArray<typeof Schema_String.Type>;
};

export const AzureUpdateConfiguration: Codec<AzureUpdateConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AzureUpdateConfiguration> =>
      Struct({
        ScopeConfiguration: AzureScopeConfiguration,
        AzureRegions: Schema_Array(Schema_String.check(schemaPattern)).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      }).annotate({ identifier: "AzureUpdateConfiguration" }),
  );

export type AzureUpdateConfiguration = {
  readonly ScopeConfiguration: AzureScopeConfiguration;
  readonly AzureRegions: ReadonlyArray<typeof Schema_String.Type>;
};

export const GcpProviderConfiguration: Codec<GcpProviderConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<GcpProviderConfiguration> =>
      Struct({
        AWSConfigConnectorArn: Schema_String.check(schemaPattern),
        ScopeConfiguration: GcpScopeConfiguration,
        GCPRegions: Schema_Array(Schema_String.check(schemaPattern)).check(
          isMinLength(1),
          isMaxLength(256),
        ),
      }).annotate({ identifier: "GcpProviderConfiguration" }),
  );

export type GcpProviderConfiguration = {
  readonly AWSConfigConnectorArn: typeof Schema_String.Type;
  readonly ScopeConfiguration: GcpScopeConfiguration;
  readonly GCPRegions: ReadonlyArray<typeof Schema_String.Type>;
};

export const GcpDetail: Codec<GcpDetail> = /* @__PURE__ */ suspend(
  (): Codec<GcpDetail> =>
    Struct({
      AWSConfigConnectorArn: Schema_String.check(schemaPattern),
      ScopeConfiguration: GcpScopeConfiguration,
      GCPRegions: Schema_Array(Schema_String.check(schemaPattern)).check(
        isMinLength(1),
        isMaxLength(256),
      ),
    }).annotate({ identifier: "GcpDetail" }),
);

export type GcpDetail = {
  readonly AWSConfigConnectorArn: typeof Schema_String.Type;
  readonly ScopeConfiguration: GcpScopeConfiguration;
  readonly GCPRegions: ReadonlyArray<typeof Schema_String.Type>;
};

export const GcpUpdateConfiguration: Codec<GcpUpdateConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<GcpUpdateConfiguration> =>
      Struct({
        ScopeConfiguration: GcpScopeConfiguration,
        GCPRegions: Schema_Array(Schema_String.check(schemaPattern)).check(
          isMinLength(1),
          isMaxLength(256),
        ),
      }).annotate({ identifier: "GcpUpdateConfiguration" }),
  );

export type GcpUpdateConfiguration = {
  readonly ScopeConfiguration: GcpScopeConfiguration;
  readonly GCPRegions: ReadonlyArray<typeof Schema_String.Type>;
};

export const RemediationCompositeFilter: Codec<RemediationCompositeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<RemediationCompositeFilter> =>
      Struct({
        StringFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(RemediationStringFilter).check(
              isMinLength(0),
              isMaxLength(2),
            ),
          ),
        ),
      }).annotate({ identifier: "RemediationCompositeFilter" }),
  );

export type RemediationCompositeFilter = {
  readonly StringFilters?: ReadonlyArray<RemediationStringFilter>;
};

export const RemediationGuidance: Codec<RemediationGuidance> =
  /* @__PURE__ */ suspend(
    (): Codec<RemediationGuidance> =>
      Struct({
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

export const AwsAppSyncGraphQlApiDetails: Codec<AwsAppSyncGraphQlApiDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAppSyncGraphQlApiDetails> =>
      Struct({
        ApiId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OpenIdConnectConfig: optionalKey(
          optionalRestJsonMember(
            AwsAppSyncGraphQlApiOpenIdConnectConfigDetails,
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LambdaAuthorizerConfig: optionalKey(
          optionalRestJsonMember(
            AwsAppSyncGraphQlApiLambdaAuthorizerConfigDetails,
          ),
        ),
        XrayEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UserPoolConfig: optionalKey(
          optionalRestJsonMember(AwsAppSyncGraphQlApiUserPoolConfigDetails),
        ),
        AuthenticationType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LogConfig: optionalKey(
          optionalRestJsonMember(AwsAppSyncGraphQlApiLogConfigDetails),
        ),
        AdditionalAuthenticationProviders: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsAppSyncGraphQlApiAdditionalAuthenticationProvidersDetails,
            ),
          ),
        ),
        WafWebAclArn: optionalKey(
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

export const NetworkConnectionAction: Codec<NetworkConnectionAction> =
  /* @__PURE__ */ suspend(
    (): Codec<NetworkConnectionAction> =>
      Struct({
        ConnectionDirection: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RemoteIpDetails: optionalKey(
          optionalRestJsonMember(ActionRemoteIpDetails),
        ),
        RemotePortDetails: optionalKey(
          optionalRestJsonMember(ActionRemotePortDetails),
        ),
        LocalPortDetails: optionalKey(
          optionalRestJsonMember(ActionLocalPortDetails),
        ),
        Protocol: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Blocked: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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

export const AwsApiCallAction: Codec<AwsApiCallAction> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsApiCallAction> =>
      Struct({
        Api: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CallerType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RemoteIpDetails: optionalKey(
          optionalRestJsonMember(ActionRemoteIpDetails),
        ),
        DomainDetails: optionalKey(
          optionalRestJsonMember(AwsApiCallActionDomainDetails),
        ),
        AffectedResources: optionalKey(optionalRestJsonMember(FieldMap)),
        FirstSeen: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastSeen: optionalKey(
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

export const PortProbeDetail: Codec<PortProbeDetail> = /* @__PURE__ */ suspend(
  (): Codec<PortProbeDetail> =>
    Struct({
      LocalPortDetails: optionalKey(
        optionalRestJsonMember(ActionLocalPortDetails),
      ),
      LocalIpDetails: optionalKey(optionalRestJsonMember(ActionLocalIpDetails)),
      RemoteIpDetails: optionalKey(
        optionalRestJsonMember(ActionRemoteIpDetails),
      ),
    }).annotate({ identifier: "PortProbeDetail" }),
);

export type PortProbeDetail = {
  readonly LocalPortDetails?: ActionLocalPortDetails;
  readonly LocalIpDetails?: ActionLocalIpDetails;
  readonly RemoteIpDetails?: ActionRemoteIpDetails;
};

export const ParameterDefinition: Codec<ParameterDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterDefinition> =>
      Struct({
        Description: Schema_String.check(schemaPattern),
        ConfigurationOptions: ConfigurationOptions,
      }).annotate({ identifier: "ParameterDefinition" }),
  );

export type ParameterDefinition = {
  readonly Description: typeof Schema_String.Type;
  readonly ConfigurationOptions: ConfigurationOptions;
};

export const AwsCodeBuildProjectDetails: Codec<AwsCodeBuildProjectDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCodeBuildProjectDetails> =>
      Struct({
        EncryptionKey: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Artifacts: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCodeBuildProjectArtifactsDetails),
          ),
        ),
        Environment: optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectEnvironment),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Source: optionalKey(optionalRestJsonMember(AwsCodeBuildProjectSource)),
        ServiceRole: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LogsConfig: optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectLogsConfigDetails),
        ),
        VpcConfig: optionalKey(
          optionalRestJsonMember(AwsCodeBuildProjectVpcConfig),
        ),
        SecondaryArtifacts: optionalKey(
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

export const AwsEc2SecurityGroupDetails: Codec<AwsEc2SecurityGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2SecurityGroupDetails> =>
      Struct({
        GroupName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GroupId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OwnerId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IpPermissions: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2SecurityGroupIpPermission)),
        ),
        IpPermissionsEgress: optionalKey(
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

export const AwsEc2NetworkAclDetails: Codec<AwsEc2NetworkAclDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2NetworkAclDetails> =>
      Struct({
        IsDefault: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        NetworkAclId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OwnerId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Associations: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEc2NetworkAclAssociation)),
        ),
        Entries: optionalKey(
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

export const AwsElasticsearchDomainDetails: Codec<AwsElasticsearchDomainDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsElasticsearchDomainDetails> =>
      Struct({
        AccessPolicies: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainEndpointOptions: optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainDomainEndpointOptions),
        ),
        DomainId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Endpoint: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Endpoints: optionalKey(optionalRestJsonMember(FieldMap)),
        ElasticsearchVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ElasticsearchClusterConfig: optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainElasticsearchClusterConfigDetails,
          ),
        ),
        EncryptionAtRestOptions: optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainEncryptionAtRestOptions),
        ),
        LogPublishingOptions: optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainLogPublishingOptions),
        ),
        NodeToNodeEncryptionOptions: optionalKey(
          optionalRestJsonMember(
            AwsElasticsearchDomainNodeToNodeEncryptionOptions,
          ),
        ),
        ServiceSoftwareOptions: optionalKey(
          optionalRestJsonMember(AwsElasticsearchDomainServiceSoftwareOptions),
        ),
        VPCOptions: optionalKey(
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

export const AwsIamAccessKeyDetails: Codec<AwsIamAccessKeyDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsIamAccessKeyDetails> =>
      Struct({
        UserName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(optionalRestJsonMember(AwsIamAccessKeyStatus)),
        CreatedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrincipalId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrincipalType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PrincipalName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AccountId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AccessKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SessionContext: optionalKey(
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

export const AwsDynamoDbTableReplica: Codec<AwsDynamoDbTableReplica> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsDynamoDbTableReplica> =>
      Struct({
        GlobalSecondaryIndexes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsDynamoDbTableReplicaGlobalSecondaryIndex),
          ),
        ),
        KmsMasterKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProvisionedThroughputOverride: optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableProvisionedThroughputOverride),
        ),
        RegionName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicaStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicaStatusDescription: optionalKey(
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

export const AwsSsmPatchComplianceDetails: Codec<AwsSsmPatchComplianceDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsSsmPatchComplianceDetails> =>
      Struct({
        Patch: optionalKey(optionalRestJsonMember(AwsSsmPatch)),
      }).annotate({ identifier: "AwsSsmPatchComplianceDetails" }),
  );

export type AwsSsmPatchComplianceDetails = {
  readonly Patch?: AwsSsmPatch;
};

export const AwsCertificateManagerCertificateRenewalSummary: Codec<AwsCertificateManagerCertificateRenewalSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCertificateManagerCertificateRenewalSummary> =>
      Struct({
        DomainValidationOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsCertificateManagerCertificateDomainValidationOption,
            ),
          ),
        ),
        RenewalStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RenewalStatusReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UpdatedAt: optionalKey(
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

export const AwsRedshiftClusterDetails: Codec<AwsRedshiftClusterDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRedshiftClusterDetails> =>
      Struct({
        AllowVersionUpgrade: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AutomatedSnapshotRetentionPeriod: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AvailabilityZone: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterAvailabilityStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterCreateTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterNodes: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRedshiftClusterClusterNode)),
        ),
        ClusterParameterGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterClusterParameterGroup),
          ),
        ),
        ClusterPublicKey: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterRevisionNumber: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterSecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterClusterSecurityGroup),
          ),
        ),
        ClusterSnapshotCopyStatus: optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterClusterSnapshotCopyStatus),
        ),
        ClusterStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterSubnetGroupName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeferredMaintenanceWindows: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterDeferredMaintenanceWindow),
          ),
        ),
        ElasticIpStatus: optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterElasticIpStatus),
        ),
        ElasticResizeNumberOfNodeOptions: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Endpoint: optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterEndpoint),
        ),
        EnhancedVpcRouting: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        ExpectedNextSnapshotScheduleTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ExpectedNextSnapshotScheduleTimeStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HsmStatus: optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterHsmStatus),
        ),
        IamRoles: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRedshiftClusterIamRole)),
        ),
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MaintenanceTrackName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ManualSnapshotRetentionPeriod: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MasterUsername: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NextMaintenanceWindowStartTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NodeType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NumberOfNodes: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PendingActions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        PendingModifiedValues: optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterPendingModifiedValues),
        ),
        PreferredMaintenanceWindow: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PubliclyAccessible: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        ResizeInfo: optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterResizeInfo),
        ),
        RestoreStatus: optionalKey(
          optionalRestJsonMember(AwsRedshiftClusterRestoreStatus),
        ),
        SnapshotScheduleIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SnapshotScheduleState: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcSecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRedshiftClusterVpcSecurityGroup),
          ),
        ),
        LoggingStatus: optionalKey(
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

export const AwsElbLoadBalancerDetails: Codec<AwsElbLoadBalancerDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsElbLoadBalancerDetails> =>
      Struct({
        AvailabilityZones: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        BackendServerDescriptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsElbLoadBalancerBackendServerDescription),
          ),
        ),
        CanonicalHostedZoneName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CanonicalHostedZoneNameID: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DnsName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HealthCheck: optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerHealthCheck),
        ),
        Instances: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsElbLoadBalancerInstance)),
        ),
        ListenerDescriptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsElbLoadBalancerListenerDescription),
          ),
        ),
        LoadBalancerAttributes: optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerAttributes),
        ),
        LoadBalancerName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Policies: optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerPolicies),
        ),
        Scheme: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SourceSecurityGroup: optionalKey(
          optionalRestJsonMember(AwsElbLoadBalancerSourceSecurityGroup),
        ),
        Subnets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        VpcId: optionalKey(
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

export const AwsIamRoleDetails: Codec<AwsIamRoleDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsIamRoleDetails> =>
      Struct({
        AssumeRolePolicyDocument: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(131072),
              schemaPattern_14,
            ),
          ),
        ),
        AttachedManagedPolicies: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamAttachedManagedPolicy)),
        ),
        CreateDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceProfileList: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamInstanceProfile)),
        ),
        PermissionsBoundary: optionalKey(
          optionalRestJsonMember(AwsIamPermissionsBoundary),
        ),
        RoleId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RoleName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RolePolicyList: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsIamRolePolicy)),
        ),
        MaxSessionDuration: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Path: optionalKey(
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

export const AwsLambdaFunctionDetails: Codec<AwsLambdaFunctionDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsLambdaFunctionDetails> =>
      Struct({
        Code: optionalKey(optionalRestJsonMember(AwsLambdaFunctionCode)),
        CodeSha256: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeadLetterConfig: optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionDeadLetterConfig),
        ),
        Environment: optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionEnvironment),
        ),
        FunctionName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Handler: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastModified: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Layers: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsLambdaFunctionLayer)),
        ),
        MasterArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MemorySize: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RevisionId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Role: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Runtime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Timeout: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        TracingConfig: optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionTracingConfig),
        ),
        VpcConfig: optionalKey(
          optionalRestJsonMember(AwsLambdaFunctionVpcConfig),
        ),
        Version: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Architectures: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        PackageType: optionalKey(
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

export const AwsWafWebAclDetails: Codec<AwsWafWebAclDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafWebAclDetails> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DefaultAction: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafWebAclRule)),
        ),
        WebAclId: optionalKey(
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

export const AwsEcsServiceDetails: Codec<AwsEcsServiceDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsServiceDetails> =>
      Struct({
        CapacityProviderStrategy: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServiceCapacityProviderStrategyDetails),
          ),
        ),
        Cluster: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeploymentConfiguration: optionalKey(
          optionalRestJsonMember(AwsEcsServiceDeploymentConfigurationDetails),
        ),
        DeploymentController: optionalKey(
          optionalRestJsonMember(AwsEcsServiceDeploymentControllerDetails),
        ),
        DesiredCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        EnableEcsManagedTags: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        EnableExecuteCommand: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        HealthCheckGracePeriodSeconds: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        LaunchType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LoadBalancers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServiceLoadBalancersDetails),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkConfiguration: optionalKey(
          optionalRestJsonMember(AwsEcsServiceNetworkConfigurationDetails),
        ),
        PlacementConstraints: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServicePlacementConstraintsDetails),
          ),
        ),
        PlacementStrategies: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServicePlacementStrategiesDetails),
          ),
        ),
        PlatformVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PropagateTags: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Role: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SchedulingStrategy: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceRegistries: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsServiceServiceRegistriesDetails),
          ),
        ),
        TaskDefinition: optionalKey(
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

export const AwsAutoScalingLaunchConfigurationDetails: Codec<AwsAutoScalingLaunchConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAutoScalingLaunchConfigurationDetails> =>
      Struct({
        AssociatePublicIpAddress: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        BlockDeviceMappings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetails,
            ),
          ),
        ),
        ClassicLinkVpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClassicLinkVpcSecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        CreatedTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EbsOptimized: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        IamInstanceProfile: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImageId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceMonitoring: optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingLaunchConfigurationInstanceMonitoringDetails,
          ),
        ),
        InstanceType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KernelId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeyName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LaunchConfigurationName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PlacementTenancy: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RamdiskId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SpotPrice: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        UserData: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MetadataOptions: optionalKey(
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

export const AwsEc2VpnConnectionDetails: Codec<AwsEc2VpnConnectionDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2VpnConnectionDetails> =>
      Struct({
        VpnConnectionId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        State: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CustomerGatewayId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CustomerGatewayConfiguration: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpnGatewayId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Category: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VgwTelemetry: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2VpnConnectionVgwTelemetryDetails),
          ),
        ),
        Options: optionalKey(
          optionalRestJsonMember(AwsEc2VpnConnectionOptionsDetails),
        ),
        Routes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2VpnConnectionRoutesDetails),
          ),
        ),
        TransitGatewayId: optionalKey(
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

export const AwsOpenSearchServiceDomainDetails: Codec<AwsOpenSearchServiceDomainDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsOpenSearchServiceDomainDetails> =>
      Struct({
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AccessPolicies: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainEndpoint: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EncryptionAtRestOptions: optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetails,
          ),
        ),
        NodeToNodeEncryptionOptions: optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetails,
          ),
        ),
        ServiceSoftwareOptions: optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainServiceSoftwareOptionsDetails,
          ),
        ),
        ClusterConfig: optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainClusterConfigDetails,
          ),
        ),
        DomainEndpointOptions: optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainDomainEndpointOptionsDetails,
          ),
        ),
        VpcOptions: optionalKey(
          optionalRestJsonMember(AwsOpenSearchServiceDomainVpcOptionsDetails),
        ),
        LogPublishingOptions: optionalKey(
          optionalRestJsonMember(
            AwsOpenSearchServiceDomainLogPublishingOptionsDetails,
          ),
        ),
        DomainEndpoints: optionalKey(optionalRestJsonMember(FieldMap)),
        AdvancedSecurityOptions: optionalKey(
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

export const AwsEksClusterDetails: Codec<AwsEksClusterDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEksClusterDetails> =>
      Struct({
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CertificateAuthorityData: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClusterStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Endpoint: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ResourcesVpcConfig: optionalKey(
          optionalRestJsonMember(AwsEksClusterResourcesVpcConfigDetails),
        ),
        RoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Version: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Logging: optionalKey(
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

export const AwsEfsAccessPointDetails: Codec<AwsEfsAccessPointDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEfsAccessPointDetails> =>
      Struct({
        AccessPointId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientToken: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FileSystemId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PosixUser: optionalKey(
          optionalRestJsonMember(AwsEfsAccessPointPosixUserDetails),
        ),
        RootDirectory: optionalKey(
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

export const AwsEc2VpcPeeringConnectionDetails: Codec<AwsEc2VpcPeeringConnectionDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2VpcPeeringConnectionDetails> =>
      Struct({
        AccepterVpcInfo: optionalKey(
          optionalRestJsonMember(AwsEc2VpcPeeringConnectionVpcInfoDetails),
        ),
        ExpirationTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RequesterVpcInfo: optionalKey(
          optionalRestJsonMember(AwsEc2VpcPeeringConnectionVpcInfoDetails),
        ),
        Status: optionalKey(
          optionalRestJsonMember(AwsEc2VpcPeeringConnectionStatusDetails),
        ),
        VpcPeeringConnectionId: optionalKey(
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

export const AwsWafRegionalRuleGroupDetails: Codec<AwsWafRegionalRuleGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRegionalRuleGroupDetails> =>
      Struct({
        MetricName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroupId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: optionalKey(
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

export const AwsWafRegionalWebAclDetails: Codec<AwsWafRegionalWebAclDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRegionalWebAclDetails> =>
      Struct({
        DefaultAction: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MetricName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RulesList: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsWafRegionalWebAclRulesListDetails),
          ),
        ),
        WebAclId: optionalKey(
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

export const AwsWafRuleGroupDetails: Codec<AwsWafRuleGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafRuleGroupDetails> =>
      Struct({
        MetricName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroupId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: optionalKey(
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

export const AwsEcsTaskDetails: Codec<AwsEcsTaskDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDetails> =>
      Struct({
        ClusterArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TaskDefinitionArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Version: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StartedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StartedBy: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Group: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Volumes: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsEcsTaskVolumeDetails)),
        ),
        Containers: optionalKey(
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

export const AwsEc2RouteTableDetails: Codec<AwsEc2RouteTableDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2RouteTableDetails> =>
      Struct({
        AssociationSet: optionalKey(
          optionalRestJsonMember(Schema_Array(AssociationSetDetails)),
        ),
        OwnerId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PropagatingVgwSet: optionalKey(
          optionalRestJsonMember(Schema_Array(PropagatingVgwSetDetails)),
        ),
        RouteTableId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RouteSet: optionalKey(
          optionalRestJsonMember(Schema_Array(RouteSetDetails)),
        ),
        VpcId: optionalKey(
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

export const AwsAmazonMqBrokerDetails: Codec<AwsAmazonMqBrokerDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAmazonMqBrokerDetails> =>
      Struct({
        AuthenticationStrategy: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AutoMinorVersionUpgrade: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        BrokerArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BrokerName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeploymentMode: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EncryptionOptions: optionalKey(
          optionalRestJsonMember(AwsAmazonMqBrokerEncryptionOptionsDetails),
        ),
        EngineType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HostInstanceType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BrokerId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LdapServerMetadata: optionalKey(
          optionalRestJsonMember(AwsAmazonMqBrokerLdapServerMetadataDetails),
        ),
        Logs: optionalKey(optionalRestJsonMember(AwsAmazonMqBrokerLogsDetails)),
        MaintenanceWindowStartTime: optionalKey(
          optionalRestJsonMember(
            AwsAmazonMqBrokerMaintenanceWindowStartTimeDetails,
          ),
        ),
        PubliclyAccessible: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        SecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        StorageType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetIds: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Users: optionalKey(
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

export const AwsRoute53HostedZoneDetails: Codec<AwsRoute53HostedZoneDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRoute53HostedZoneDetails> =>
      Struct({
        HostedZone: optionalKey(
          optionalRestJsonMember(AwsRoute53HostedZoneObjectDetails),
        ),
        Vpcs: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRoute53HostedZoneVpcDetails)),
        ),
        NameServers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        QueryLoggingConfig: optionalKey(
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

export const AwsEc2ClientVpnEndpointDetails: Codec<AwsEc2ClientVpnEndpointDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2ClientVpnEndpointDetails> =>
      Struct({
        ClientVpnEndpointId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientCidrBlock: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DnsServer: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SplitTunnel: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        TransportProtocol: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpnPort: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ServerCertificateArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AuthenticationOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2ClientVpnEndpointAuthenticationOptionsDetails),
          ),
        ),
        ConnectionLogOptions: optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointConnectionLogOptionsDetails,
          ),
        ),
        SecurityGroupIdSet: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SelfServicePortalUrl: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientConnectOptions: optionalKey(
          optionalRestJsonMember(
            AwsEc2ClientVpnEndpointClientConnectOptionsDetails,
          ),
        ),
        SessionTimeoutHours: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ClientLoginBannerOptions: optionalKey(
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

export const Actor: Codec<Actor> = /* @__PURE__ */ suspend(
  (): Codec<Actor> =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      User: optionalKey(optionalRestJsonMember(ActorUser)),
      Session: optionalKey(optionalRestJsonMember(ActorSession)),
    }).annotate({ identifier: "Actor" }),
);

export type Actor = {
  readonly Id?: typeof Schema_String.Type;
  readonly User?: ActorUser;
  readonly Session?: ActorSession;
};

export const NetworkEndpoint: Codec<NetworkEndpoint> = /* @__PURE__ */ suspend(
  (): Codec<NetworkEndpoint> =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Ip: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Domain: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Port: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Location: optionalKey(optionalRestJsonMember(NetworkGeoLocation)),
      AutonomousSystem: optionalKey(
        optionalRestJsonMember(NetworkAutonomousSystem),
      ),
      Connection: optionalKey(optionalRestJsonMember(NetworkConnection)),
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

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails: Codec<AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails> =>
      Struct({
        InstancesDistribution: optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetails,
          ),
        ),
        LaunchTemplate: optionalKey(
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

export const AwsS3BucketServerSideEncryptionConfiguration: Codec<AwsS3BucketServerSideEncryptionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketServerSideEncryptionConfiguration> =>
      Struct({
        Rules: optionalKey(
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

export const AwsS3BucketWebsiteConfiguration: Codec<AwsS3BucketWebsiteConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketWebsiteConfiguration> =>
      Struct({
        ErrorDocument: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IndexDocumentSuffix: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RedirectAllRequestsTo: optionalKey(
          optionalRestJsonMember(AwsS3BucketWebsiteConfigurationRedirectTo),
        ),
        RoutingRules: optionalKey(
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

export const AwsS3BucketObjectLockConfiguration: Codec<AwsS3BucketObjectLockConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketObjectLockConfiguration> =>
      Struct({
        ObjectLockEnabled: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rule: optionalKey(
          optionalRestJsonMember(AwsS3BucketObjectLockConfigurationRuleDetails),
        ),
      }).annotate({ identifier: "AwsS3BucketObjectLockConfiguration" }),
  );

export type AwsS3BucketObjectLockConfiguration = {
  readonly ObjectLockEnabled?: typeof Schema_String.Type;
  readonly Rule?: AwsS3BucketObjectLockConfigurationRuleDetails;
};

export const AwsRdsDbSubnetGroup: Codec<AwsRdsDbSubnetGroup> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRdsDbSubnetGroup> =>
      Struct({
        DbSubnetGroupName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSubnetGroupDescription: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubnetGroupStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Subnets: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbSubnetGroupSubnet)),
        ),
        DbSubnetGroupArn: optionalKey(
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

export const AwsEcsClusterConfigurationDetails: Codec<AwsEcsClusterConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsClusterConfigurationDetails> =>
      Struct({
        ExecuteCommandConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsEcsClusterConfigurationExecuteCommandConfigurationDetails,
          ),
        ),
      }).annotate({ identifier: "AwsEcsClusterConfigurationDetails" }),
  );

export type AwsEcsClusterConfigurationDetails = {
  readonly ExecuteCommandConfiguration?: AwsEcsClusterConfigurationExecuteCommandConfigurationDetails;
};

export const AwsEcsTaskDefinitionContainerDefinitionsDetails: Codec<AwsEcsTaskDefinitionContainerDefinitionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDefinitionContainerDefinitionsDetails> =>
      Struct({
        Command: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Cpu: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DependsOn: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetails,
            ),
          ),
        ),
        DisableNetworking: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        DnsSearchDomains: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DnsServers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DockerLabels: optionalKey(optionalRestJsonMember(FieldMap)),
        DockerSecurityOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        EntryPoint: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Environment: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetails,
            ),
          ),
        ),
        EnvironmentFiles: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetails,
            ),
          ),
        ),
        Essential: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        ExtraHosts: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetails,
            ),
          ),
        ),
        FirelensConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetails,
          ),
        ),
        HealthCheck: optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetails,
          ),
        ),
        Hostname: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Image: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Interactive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Links: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        LinuxParameters: optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetails,
          ),
        ),
        LogConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetails,
          ),
        ),
        Memory: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MemoryReservation: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MountPoints: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetails,
            ),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PortMappings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetails,
            ),
          ),
        ),
        Privileged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        PseudoTerminal: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        ReadonlyRootFilesystem: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        RepositoryCredentials: optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetails,
          ),
        ),
        ResourceRequirements: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetails,
            ),
          ),
        ),
        Secrets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsSecretsDetails,
            ),
          ),
        ),
        StartTimeout: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        StopTimeout: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        SystemControls: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetails,
            ),
          ),
        ),
        Ulimits: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetails,
            ),
          ),
        ),
        User: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VolumesFrom: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetails,
            ),
          ),
        ),
        WorkingDirectory: optionalKey(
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

export const AwsEcsTaskDefinitionVolumesDetails: Codec<AwsEcsTaskDefinitionVolumesDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDefinitionVolumesDetails> =>
      Struct({
        DockerVolumeConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetails,
          ),
        ),
        EfsVolumeConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetails,
          ),
        ),
        Host: optionalKey(
          optionalRestJsonMember(AwsEcsTaskDefinitionVolumesHostDetails),
        ),
        Name: optionalKey(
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

export const AwsBackupBackupPlanRuleDetails: Codec<AwsBackupBackupPlanRuleDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsBackupBackupPlanRuleDetails> =>
      Struct({
        TargetBackupVault: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StartWindowMinutes: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ScheduleExpression: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnableContinuousBackup: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        CompletionWindowMinutes: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CopyActions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsBackupBackupPlanRuleCopyActionsDetails),
          ),
        ),
        Lifecycle: optionalKey(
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

export const AwsEc2LaunchTemplateDataDetails: Codec<AwsEc2LaunchTemplateDataDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2LaunchTemplateDataDetails> =>
      Struct({
        BlockDeviceMappingSet: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetails),
          ),
        ),
        CapacityReservationSpecification: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetails,
          ),
        ),
        CpuOptions: optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataCpuOptionsDetails),
        ),
        CreditSpecification: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataCreditSpecificationDetails,
          ),
        ),
        DisableApiStop: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        DisableApiTermination: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        EbsOptimized: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        ElasticGpuSpecificationSet: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetails,
            ),
          ),
        ),
        ElasticInferenceAcceleratorSet: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetails,
            ),
          ),
        ),
        EnclaveOptions: optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataEnclaveOptionsDetails),
        ),
        HibernationOptions: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataHibernationOptionsDetails,
          ),
        ),
        IamInstanceProfile: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataIamInstanceProfileDetails,
          ),
        ),
        ImageId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceInitiatedShutdownBehavior: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InstanceMarketOptions: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceMarketOptionsDetails,
          ),
        ),
        InstanceRequirements: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataInstanceRequirementsDetails,
          ),
        ),
        InstanceType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KernelId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeyName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LicenseSet: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2LaunchTemplateDataLicenseSetDetails),
          ),
        ),
        MaintenanceOptions: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataMaintenanceOptionsDetails,
          ),
        ),
        MetadataOptions: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataMetadataOptionsDetails,
          ),
        ),
        Monitoring: optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataMonitoringDetails),
        ),
        NetworkInterfaceSet: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEc2LaunchTemplateDataNetworkInterfaceSetDetails),
          ),
        ),
        Placement: optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataPlacementDetails),
        ),
        PrivateDnsNameOptions: optionalKey(
          optionalRestJsonMember(
            AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetails,
          ),
        ),
        RamDiskId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecurityGroupIdSet: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SecurityGroupSet: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        UserData: optionalKey(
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

export const AwsStepFunctionStateMachineLoggingConfigurationDetails: Codec<AwsStepFunctionStateMachineLoggingConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsStepFunctionStateMachineLoggingConfigurationDetails> =>
      Struct({
        Destinations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsStepFunctionStateMachineLoggingConfigurationDestinationsDetails,
            ),
          ),
        ),
        IncludeExecutionData: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Level: optionalKey(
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

export const AwsAthenaWorkGroupConfigurationDetails: Codec<AwsAthenaWorkGroupConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAthenaWorkGroupConfigurationDetails> =>
      Struct({
        ResultConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsAthenaWorkGroupConfigurationResultConfigurationDetails,
          ),
        ),
      }).annotate({ identifier: "AwsAthenaWorkGroupConfigurationDetails" }),
  );

export type AwsAthenaWorkGroupConfigurationDetails = {
  readonly ResultConfiguration?: AwsAthenaWorkGroupConfigurationResultConfigurationDetails;
};

export const AwsEventsEndpointRoutingConfigDetails: Codec<AwsEventsEndpointRoutingConfigDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEventsEndpointRoutingConfigDetails> =>
      Struct({
        FailoverConfig: optionalKey(
          optionalRestJsonMember(
            AwsEventsEndpointRoutingConfigFailoverConfigDetails,
          ),
        ),
      }).annotate({ identifier: "AwsEventsEndpointRoutingConfigDetails" }),
  );

export type AwsEventsEndpointRoutingConfigDetails = {
  readonly FailoverConfig?: AwsEventsEndpointRoutingConfigFailoverConfigDetails;
};

export const Occurrences: Codec<Occurrences> = /* @__PURE__ */ suspend(
  (): Codec<Occurrences> =>
    Struct({
      LineRanges: optionalKey(optionalRestJsonMember(Schema_Array(Range))),
      OffsetRanges: optionalKey(optionalRestJsonMember(Schema_Array(Range))),
      Pages: optionalKey(optionalRestJsonMember(Schema_Array(Page))),
      Records: optionalKey(optionalRestJsonMember(Schema_Array(Record1))),
      Cells: optionalKey(optionalRestJsonMember(Schema_Array(Cell))),
    }).annotate({ identifier: "Occurrences" }),
);

export type Occurrences = {
  readonly LineRanges?: ReadonlyArray<Range>;
  readonly OffsetRanges?: ReadonlyArray<Range>;
  readonly Pages?: ReadonlyArray<Page>;
  readonly Records?: ReadonlyArray<Record1>;
  readonly Cells?: ReadonlyArray<Cell>;
};

export const AwsCloudFrontDistributionOriginItem: Codec<AwsCloudFrontDistributionOriginItem> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudFrontDistributionOriginItem> =>
      Struct({
        DomainName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OriginPath: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        S3OriginConfig: optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionOriginS3OriginConfig),
        ),
        CustomOriginConfig: optionalKey(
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

export const AwsCloudFrontDistributionOriginGroup: Codec<AwsCloudFrontDistributionOriginGroup> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudFrontDistributionOriginGroup> =>
      Struct({
        FailoverCriteria: optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionOriginGroupFailover),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionOriginGroup" }),
  );

export type AwsCloudFrontDistributionOriginGroup = {
  readonly FailoverCriteria?: AwsCloudFrontDistributionOriginGroupFailover;
};

export const AwsWafv2ActionAllowDetails: Codec<AwsWafv2ActionAllowDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2ActionAllowDetails> =>
      Struct({
        CustomRequestHandling: optionalKey(
          optionalRestJsonMember(AwsWafv2CustomRequestHandlingDetails),
        ),
      }).annotate({ identifier: "AwsWafv2ActionAllowDetails" }),
  );

export type AwsWafv2ActionAllowDetails = {
  readonly CustomRequestHandling?: AwsWafv2CustomRequestHandlingDetails;
};

export const AwsWafv2RulesActionCaptchaDetails: Codec<AwsWafv2RulesActionCaptchaDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2RulesActionCaptchaDetails> =>
      Struct({
        CustomRequestHandling: optionalKey(
          optionalRestJsonMember(AwsWafv2CustomRequestHandlingDetails),
        ),
      }).annotate({ identifier: "AwsWafv2RulesActionCaptchaDetails" }),
  );

export type AwsWafv2RulesActionCaptchaDetails = {
  readonly CustomRequestHandling?: AwsWafv2CustomRequestHandlingDetails;
};

export const AwsWafv2RulesActionCountDetails: Codec<AwsWafv2RulesActionCountDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2RulesActionCountDetails> =>
      Struct({
        CustomRequestHandling: optionalKey(
          optionalRestJsonMember(AwsWafv2CustomRequestHandlingDetails),
        ),
      }).annotate({ identifier: "AwsWafv2RulesActionCountDetails" }),
  );

export type AwsWafv2RulesActionCountDetails = {
  readonly CustomRequestHandling?: AwsWafv2CustomRequestHandlingDetails;
};

export const AwsWafv2ActionBlockDetails: Codec<AwsWafv2ActionBlockDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2ActionBlockDetails> =>
      Struct({
        CustomResponse: optionalKey(
          optionalRestJsonMember(AwsWafv2CustomResponseDetails),
        ),
      }).annotate({ identifier: "AwsWafv2ActionBlockDetails" }),
  );

export type AwsWafv2ActionBlockDetails = {
  readonly CustomResponse?: AwsWafv2CustomResponseDetails;
};

export const AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails: Codec<AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails> =>
      Struct({
        ScanEc2InstanceWithFindings: optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesMalwareProtectionScanEc2InstanceWithFindingsDetails,
          ),
        ),
        ServiceRole: optionalKey(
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

export const AwsMskClusterClusterInfoClientAuthenticationDetails: Codec<AwsMskClusterClusterInfoClientAuthenticationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsMskClusterClusterInfoClientAuthenticationDetails> =>
      Struct({
        Sasl: optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationSaslDetails,
          ),
        ),
        Unauthenticated: optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationUnauthenticatedDetails,
          ),
        ),
        Tls: optionalKey(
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

export const StatelessCustomActionDefinition: Codec<StatelessCustomActionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<StatelessCustomActionDefinition> =>
      Struct({
        PublishMetricAction: optionalKey(
          optionalRestJsonMember(StatelessCustomPublishMetricAction),
        ),
      }).annotate({ identifier: "StatelessCustomActionDefinition" }),
  );

export type StatelessCustomActionDefinition = {
  readonly PublishMetricAction?: StatelessCustomPublishMetricAction;
};

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails: Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetails> =>
      Struct({
        Operands: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetails,
            ),
          ),
        ),
        Prefix: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Tag: optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetails,
          ),
        ),
        Type: optionalKey(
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

export const AwsS3BucketNotificationConfigurationS3KeyFilter: Codec<AwsS3BucketNotificationConfigurationS3KeyFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketNotificationConfigurationS3KeyFilter> =>
      Struct({
        FilterRules: optionalKey(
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

export const RuleGroupSourceStatelessRuleDefinition: Codec<RuleGroupSourceStatelessRuleDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleGroupSourceStatelessRuleDefinition> =>
      Struct({
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        MatchAttributes: optionalKey(
          optionalRestJsonMember(RuleGroupSourceStatelessRuleMatchAttributes),
        ),
      }).annotate({ identifier: "RuleGroupSourceStatelessRuleDefinition" }),
  );

export type RuleGroupSourceStatelessRuleDefinition = {
  readonly Actions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MatchAttributes?: RuleGroupSourceStatelessRuleMatchAttributes;
};

export const AutomationRulesAction: Codec<AutomationRulesAction> =
  /* @__PURE__ */ suspend(
    (): Codec<AutomationRulesAction> =>
      Struct({
        Type: optionalKey(optionalRestJsonMember(AutomationRulesActionType)),
        FindingFieldsUpdate: optionalKey(
          optionalRestJsonMember(AutomationRulesFindingFieldsUpdate),
        ),
      }).annotate({ identifier: "AutomationRulesAction" }),
  );

export type AutomationRulesAction = {
  readonly Type?: AutomationRulesActionType;
  readonly FindingFieldsUpdate?: AutomationRulesFindingFieldsUpdate;
};

export const NetworkPathComponent: Codec<NetworkPathComponent> =
  /* @__PURE__ */ suspend(
    (): Codec<NetworkPathComponent> =>
      Struct({
        ComponentId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ComponentType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Egress: optionalKey(optionalRestJsonMember(NetworkHeader)),
        Ingress: optionalKey(optionalRestJsonMember(NetworkHeader)),
      }).annotate({ identifier: "NetworkPathComponent" }),
  );

export type NetworkPathComponent = {
  readonly ComponentId?: typeof Schema_String.Type;
  readonly ComponentType?: typeof Schema_String.Type;
  readonly Egress?: NetworkHeader;
  readonly Ingress?: NetworkHeader;
};

export const FindingsTrendsCompositeFilter: Codec<FindingsTrendsCompositeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<FindingsTrendsCompositeFilter> =>
      Struct({
        StringFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(FindingsTrendsStringFilter)),
        ),
        NestedCompositeFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<FindingsTrendsCompositeFilter> =>
                  FindingsTrendsCompositeFilter,
              ),
            ),
          ),
        ),
        Operator: optionalKey(optionalRestJsonMember(AllowedOperators)),
      }).annotate({ identifier: "FindingsTrendsCompositeFilter" }),
  );

export type FindingsTrendsCompositeFilter = {
  readonly StringFilters?: ReadonlyArray<FindingsTrendsStringFilter>;
  readonly NestedCompositeFilters?: ReadonlyArray<FindingsTrendsCompositeFilter>;
  readonly Operator?: AllowedOperators;
};

export const ResourcesTrendsCompositeFilter: Codec<ResourcesTrendsCompositeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesTrendsCompositeFilter> =>
      Struct({
        StringFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesTrendsStringFilter)),
        ),
        NestedCompositeFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<ResourcesTrendsCompositeFilter> =>
                  ResourcesTrendsCompositeFilter,
              ),
            ),
          ),
        ),
        Operator: optionalKey(optionalRestJsonMember(AllowedOperators)),
      }).annotate({ identifier: "ResourcesTrendsCompositeFilter" }),
  );

export type ResourcesTrendsCompositeFilter = {
  readonly StringFilters?: ReadonlyArray<ResourcesTrendsStringFilter>;
  readonly NestedCompositeFilters?: ReadonlyArray<ResourcesTrendsCompositeFilter>;
  readonly Operator?: AllowedOperators;
};

export const SoftwareCompositeFilter: Codec<SoftwareCompositeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<SoftwareCompositeFilter> =>
      Struct({
        StringFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(SoftwareStringFilter)),
        ),
        NestedCompositeFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<SoftwareCompositeFilter> => SoftwareCompositeFilter,
              ),
            ),
          ),
        ),
        Operator: optionalKey(optionalRestJsonMember(AllowedOperators)),
      }).annotate({ identifier: "SoftwareCompositeFilter" }),
  );

export type SoftwareCompositeFilter = {
  readonly StringFilters?: ReadonlyArray<SoftwareStringFilter>;
  readonly NestedCompositeFilters?: ReadonlyArray<SoftwareCompositeFilter>;
  readonly Operator?: AllowedOperators;
};

export const ExportSummary: Codec<ExportSummary> = /* @__PURE__ */ suspend(
  (): Codec<ExportSummary> =>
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
      OutputConfiguration: optionalKey(
        optionalRestJsonMember(ExportOutputSummary),
      ),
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

export const SecurityControl: Codec<SecurityControl> = /* @__PURE__ */ suspend(
  (): Codec<SecurityControl> =>
    Struct({
      SecurityControlId: Schema_String.check(schemaPattern),
      SecurityControlArn: Schema_String.check(schemaPattern),
      Title: Schema_String.check(schemaPattern),
      Description: Schema_String.check(schemaPattern),
      RemediationUrl: Schema_String.check(schemaPattern),
      SeverityRating: SeverityRating,
      SecurityControlStatus: ControlStatus,
      UpdateStatus: optionalKey(optionalRestJsonMember(UpdateStatus)),
      Parameters: optionalKey(optionalRestJsonMember(Parameters)),
      LastUpdateReason: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      Provider: optionalKey(optionalRestJsonMember(SecurityControlsProvider)),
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

export const SecurityControlCustomParameter: Codec<SecurityControlCustomParameter> =
  /* @__PURE__ */ suspend(
    (): Codec<SecurityControlCustomParameter> =>
      Struct({
        SecurityControlId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Parameters: optionalKey(optionalRestJsonMember(Parameters)),
      }).annotate({ identifier: "SecurityControlCustomParameter" }),
  );

export type SecurityControlCustomParameter = {
  readonly SecurityControlId?: typeof Schema_String.Type;
  readonly Parameters?: Parameters;
};

export const AutomationRulesFindingFilters: Codec<AutomationRulesFindingFilters> =
  /* @__PURE__ */ suspend(
    (): Codec<AutomationRulesFindingFilters> =>
      Struct({
        ProductArn: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        AwsAccountId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Id: optionalKey(optionalRestJsonMember(Schema_Array(StringFilter))),
        GeneratorId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Type: optionalKey(optionalRestJsonMember(Schema_Array(StringFilter))),
        FirstObservedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        LastObservedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        CreatedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        UpdatedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        Confidence: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        Criticality: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        Title: optionalKey(optionalRestJsonMember(Schema_Array(StringFilter))),
        Description: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        SourceUrl: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProductName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        CompanyName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        SeverityLabel: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceType: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourcePartition: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceRegion: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceTags: optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ResourceDetailsOther: optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ComplianceStatus: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceSecurityControlId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceAssociatedStandardsId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        VerificationState: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        WorkflowStatus: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RecordState: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RelatedFindingsProductArn: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RelatedFindingsId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NoteText: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NoteUpdatedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        NoteUpdatedBy: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        UserDefinedFields: optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ResourceApplicationArn: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceApplicationName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        AwsAccountName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceProvider: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceOwnerAccountId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceOwnerOrgId: optionalKey(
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

export const AwsSecurityFindingFilters: Codec<AwsSecurityFindingFilters> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsSecurityFindingFilters> =>
      Struct({
        ProductArn: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        AwsAccountId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Id: optionalKey(optionalRestJsonMember(Schema_Array(StringFilter))),
        GeneratorId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Region: optionalKey(optionalRestJsonMember(Schema_Array(StringFilter))),
        Type: optionalKey(optionalRestJsonMember(Schema_Array(StringFilter))),
        FirstObservedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        LastObservedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        CreatedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        UpdatedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        SeverityProduct: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        SeverityNormalized: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        SeverityLabel: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Confidence: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        Criticality: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        Title: optionalKey(optionalRestJsonMember(Schema_Array(StringFilter))),
        Description: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RecommendationText: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        SourceUrl: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProductFields: optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ProductName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        CompanyName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        UserDefinedFields: optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        MalwareName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        MalwareType: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        MalwarePath: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        MalwareState: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkDirection: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkProtocol: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkSourceIpV4: optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        NetworkSourceIpV6: optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        NetworkSourcePort: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        NetworkSourceDomain: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkSourceMac: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NetworkDestinationIpV4: optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        NetworkDestinationIpV6: optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        NetworkDestinationPort: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        NetworkDestinationDomain: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProcessName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProcessPath: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ProcessPid: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        ProcessParentPid: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        ProcessLaunchedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ProcessTerminatedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ThreatIntelIndicatorType: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ThreatIntelIndicatorValue: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ThreatIntelIndicatorCategory: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ThreatIntelIndicatorLastObservedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ThreatIntelIndicatorSource: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ThreatIntelIndicatorSourceUrl: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceType: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourcePartition: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceRegion: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceTags: optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ResourceAwsEc2InstanceType: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceImageId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceIpV4Addresses: optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        ResourceAwsEc2InstanceIpV6Addresses: optionalKey(
          optionalRestJsonMember(Schema_Array(IpFilter)),
        ),
        ResourceAwsEc2InstanceKeyName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceIamInstanceProfileArn: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceVpcId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceSubnetId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsEc2InstanceLaunchedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ResourceAwsS3BucketOwnerId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsS3BucketOwnerName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsIamAccessKeyUserName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsIamAccessKeyPrincipalName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsIamAccessKeyStatus: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceAwsIamAccessKeyCreatedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ResourceAwsIamUserUserName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceContainerName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceContainerImageId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceContainerImageName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceContainerLaunchedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        ResourceDetailsOther: optionalKey(
          optionalRestJsonMember(Schema_Array(MapFilter)),
        ),
        ComplianceStatus: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        VerificationState: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        WorkflowState: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        WorkflowStatus: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RecordState: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RelatedFindingsProductArn: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        RelatedFindingsId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NoteText: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        NoteUpdatedAt: optionalKey(
          optionalRestJsonMember(Schema_Array(DateFilter)),
        ),
        NoteUpdatedBy: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Keyword: optionalKey(
          optionalRestJsonMember(Schema_Array(KeywordFilter)),
        ),
        FindingProviderFieldsConfidence: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        FindingProviderFieldsCriticality: optionalKey(
          optionalRestJsonMember(Schema_Array(NumberFilter)),
        ),
        FindingProviderFieldsRelatedFindingsId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FindingProviderFieldsRelatedFindingsProductArn: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FindingProviderFieldsSeverityLabel: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FindingProviderFieldsSeverityOriginal: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        FindingProviderFieldsTypes: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        Sample: optionalKey(
          optionalRestJsonMember(Schema_Array(BooleanFilter)),
        ),
        ComplianceSecurityControlId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceAssociatedStandardsId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        VulnerabilitiesExploitAvailable: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        VulnerabilitiesFixAvailable: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceSecurityControlParametersName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ComplianceSecurityControlParametersValue: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        AwsAccountName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceApplicationName: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceApplicationArn: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceOwnerAccountId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceOwnerOrgId: optionalKey(
          optionalRestJsonMember(Schema_Array(StringFilter)),
        ),
        ResourceProvider: optionalKey(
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

export const OcsfDateFilter: Codec<OcsfDateFilter> = /* @__PURE__ */ suspend(
  (): Codec<OcsfDateFilter> =>
    Struct({
      FieldName: optionalKey(optionalRestJsonMember(OcsfDateField)),
      Filter: optionalKey(optionalRestJsonMember(DateFilter)),
    }).annotate({ identifier: "OcsfDateFilter" }),
);

export type OcsfDateFilter = {
  readonly FieldName?: OcsfDateField;
  readonly Filter?: DateFilter;
};

export const ResourcesDateFilter: Codec<ResourcesDateFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesDateFilter> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(ResourcesDateField)),
        Filter: optionalKey(optionalRestJsonMember(DateFilter)),
      }).annotate({ identifier: "ResourcesDateFilter" }),
  );

export type ResourcesDateFilter = {
  readonly FieldName?: ResourcesDateField;
  readonly Filter?: DateFilter;
};

export const CspmProviderConfiguration: Codec<CspmProviderConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CspmProviderConfiguration> =>
      Union(
        [
          Struct({
            Azure: AzureProviderConfiguration,
          }).annotate({ title: "Azure" }),
          Struct({
            GCP: GcpProviderConfiguration,
          }).annotate({ title: "GCP" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "CspmProviderConfiguration" }),
  );

export type CspmProviderConfiguration =
  | {
      readonly Azure: AzureProviderConfiguration;
    }
  | {
      readonly GCP: GcpProviderConfiguration;
    };

export const ProviderConfiguration: Codec<ProviderConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ProviderConfiguration> =>
      Union(
        [
          Struct({
            JiraCloud: JiraCloudProviderConfiguration,
          }).annotate({ title: "JiraCloud" }),
          Struct({
            ServiceNow: ServiceNowProviderConfiguration,
          }).annotate({ title: "ServiceNow" }),
          Struct({
            Azure: AzureProviderConfiguration,
          }).annotate({ title: "Azure" }),
          Struct({
            GCP: GcpProviderConfiguration,
          }).annotate({ title: "GCP" }),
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
    }
  | {
      readonly GCP: GcpProviderConfiguration;
    };

export const CspmProviderDetail: Codec<CspmProviderDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<CspmProviderDetail> =>
      Union(
        [
          Struct({
            Azure: AzureDetail,
          }).annotate({ title: "Azure" }),
          Struct({
            GCP: GcpDetail,
          }).annotate({ title: "GCP" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "CspmProviderDetail" }),
  );

export type CspmProviderDetail =
  | {
      readonly Azure: AzureDetail;
    }
  | {
      readonly GCP: GcpDetail;
    };

export const ProviderDetail: Codec<ProviderDetail> = /* @__PURE__ */ suspend(
  (): Codec<ProviderDetail> =>
    Union(
      [
        Struct({
          JiraCloud: JiraCloudDetail,
        }).annotate({ title: "JiraCloud" }),
        Struct({
          ServiceNow: ServiceNowDetail,
        }).annotate({ title: "ServiceNow" }),
        Struct({
          Azure: AzureDetail,
        }).annotate({ title: "Azure" }),
        Struct({
          GCP: GcpDetail,
        }).annotate({ title: "GCP" }),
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
    }
  | {
      readonly GCP: GcpDetail;
    };

export const CspmProviderUpdateConfiguration: Codec<CspmProviderUpdateConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CspmProviderUpdateConfiguration> =>
      Union(
        [
          Struct({
            Azure: AzureUpdateConfiguration,
          }).annotate({ title: "Azure" }),
          Struct({
            GCP: GcpUpdateConfiguration,
          }).annotate({ title: "GCP" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "CspmProviderUpdateConfiguration" }),
  );

export type CspmProviderUpdateConfiguration =
  | {
      readonly Azure: AzureUpdateConfiguration;
    }
  | {
      readonly GCP: GcpUpdateConfiguration;
    };

export const ProviderUpdateConfiguration: Codec<ProviderUpdateConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ProviderUpdateConfiguration> =>
      Union(
        [
          Struct({
            JiraCloud: JiraCloudUpdateConfiguration,
          }).annotate({ title: "JiraCloud" }),
          Struct({
            ServiceNow: ServiceNowUpdateConfiguration,
          }).annotate({ title: "ServiceNow" }),
          Struct({
            Azure: AzureUpdateConfiguration,
          }).annotate({ title: "Azure" }),
          Struct({
            GCP: GcpUpdateConfiguration,
          }).annotate({ title: "GCP" }),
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
    }
  | {
      readonly GCP: GcpUpdateConfiguration;
    };

export const RemediationFilters: Codec<RemediationFilters> =
  /* @__PURE__ */ suspend(
    (): Codec<RemediationFilters> =>
      Struct({
        CompositeFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(RemediationCompositeFilter).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "RemediationFilters" }),
  );

export type RemediationFilters = {
  readonly CompositeFilters?: ReadonlyArray<RemediationCompositeFilter>;
};

export const RemediationV2Item: Codec<RemediationV2Item> =
  /* @__PURE__ */ suspend(
    (): Codec<RemediationV2Item> =>
      Struct({
        TargetUid: Schema_String.check(schemaPattern),
        Outcome: RemediationOutcome,
        Priority: RemediationPriority,
        RemediationSummary: RemediationSummaryDetail,
        Resource: RemediationResource,
        Status: RemediationStatus,
        Trait: RemediationTrait,
        Guidance: optionalKey(optionalRestJsonMember(RemediationGuidance)),
        UpdatedAt: optionalKey(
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

export const PortProbeAction: Codec<PortProbeAction> = /* @__PURE__ */ suspend(
  (): Codec<PortProbeAction> =>
    Struct({
      PortProbeDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(PortProbeDetail)),
      ),
      Blocked: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "PortProbeAction" }),
);

export type PortProbeAction = {
  readonly PortProbeDetails?: ReadonlyArray<PortProbeDetail>;
  readonly Blocked?: typeof Schema_Boolean.Type;
};

export const ParameterDefinitions: Codec<ParameterDefinitions> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterDefinitions> =>
      Schema_Record(Schema_String, ParameterDefinition).check(
        isPropertyNames(Schema_String.check(schemaPattern)).annotate({
          identifier: "ParameterDefinitions",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ParameterDefinitions = Readonly<
  Record<typeof Schema_String.Type, ParameterDefinition>
>;

export const AwsDynamoDbTableDetails: Codec<AwsDynamoDbTableDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsDynamoDbTableDetails> =>
      Struct({
        AttributeDefinitions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsDynamoDbTableAttributeDefinition),
          ),
        ),
        BillingModeSummary: optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableBillingModeSummary),
        ),
        CreationDateTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GlobalSecondaryIndexes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsDynamoDbTableGlobalSecondaryIndex),
          ),
        ),
        GlobalTableVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ItemCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        KeySchema: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsDynamoDbTableKeySchema)),
        ),
        LatestStreamArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LatestStreamLabel: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LocalSecondaryIndexes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsDynamoDbTableLocalSecondaryIndex),
          ),
        ),
        ProvisionedThroughput: optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableProvisionedThroughput),
        ),
        Replicas: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsDynamoDbTableReplica)),
        ),
        RestoreSummary: optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableRestoreSummary),
        ),
        SseDescription: optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableSseDescription),
        ),
        StreamSpecification: optionalKey(
          optionalRestJsonMember(AwsDynamoDbTableStreamSpecification),
        ),
        TableId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TableName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TableSizeBytes: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        TableStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeletionProtectionEnabled: optionalKey(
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

export const AwsCertificateManagerCertificateDetails: Codec<AwsCertificateManagerCertificateDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCertificateManagerCertificateDetails> =>
      Struct({
        CertificateAuthorityArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainValidationOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsCertificateManagerCertificateDomainValidationOption,
            ),
          ),
        ),
        ExtendedKeyUsages: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCertificateManagerCertificateExtendedKeyUsage),
          ),
        ),
        FailureReason: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ImportedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InUseBy: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        IssuedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Issuer: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeyAlgorithm: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KeyUsages: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCertificateManagerCertificateKeyUsage),
          ),
        ),
        NotAfter: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NotBefore: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Options: optionalKey(
          optionalRestJsonMember(AwsCertificateManagerCertificateOptions),
        ),
        RenewalEligibility: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RenewalSummary: optionalKey(
          optionalRestJsonMember(
            AwsCertificateManagerCertificateRenewalSummary,
          ),
        ),
        Serial: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SignatureAlgorithm: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Subject: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SubjectAlternativeNames: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Type: optionalKey(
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

export const Sequence: Codec<Sequence> = /* @__PURE__ */ suspend(
  (): Codec<Sequence> =>
    Struct({
      Uid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Actors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Actor).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      Endpoints: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkEndpoint).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      Signals: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Signal).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      SequenceIndicators: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Indicator).check(isMinLength(0), isMaxLength(100)),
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

export const AwsAutoScalingAutoScalingGroupDetails: Codec<AwsAutoScalingAutoScalingGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAutoScalingAutoScalingGroupDetails> =>
      Struct({
        LaunchConfigurationName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LoadBalancerNames: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        HealthCheckType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        HealthCheckGracePeriod: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CreatedTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MixedInstancesPolicy: optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetails,
          ),
        ),
        AvailabilityZones: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetails,
            ),
          ),
        ),
        LaunchTemplate: optionalKey(
          optionalRestJsonMember(
            AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecification,
          ),
        ),
        CapacityRebalance: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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

export const AwsRdsDbInstanceDetails: Codec<AwsRdsDbInstanceDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsRdsDbInstanceDetails> =>
      Struct({
        AssociatedRoles: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbInstanceAssociatedRole)),
        ),
        CACertificateIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBClusterIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBInstanceIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBInstanceClass: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbInstancePort: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DbiResourceId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DBName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DeletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Endpoint: optionalKey(optionalRestJsonMember(AwsRdsDbInstanceEndpoint)),
        Engine: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EngineVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IAMDatabaseAuthenticationEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        InstanceCreateTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        KmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PubliclyAccessible: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        StorageEncrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        TdeCredentialArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VpcSecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsRdsDbInstanceVpcSecurityGroup),
          ),
        ),
        MultiAz: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        EnhancedMonitoringResourceArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbInstanceStatus: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        MasterUsername: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AllocatedStorage: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PreferredBackupWindow: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BackupRetentionPeriod: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DbSecurityGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DbParameterGroups: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbParameterGroup)),
        ),
        AvailabilityZone: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DbSubnetGroup: optionalKey(optionalRestJsonMember(AwsRdsDbSubnetGroup)),
        PreferredMaintenanceWindow: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PendingModifiedValues: optionalKey(
          optionalRestJsonMember(AwsRdsDbPendingModifiedValues),
        ),
        LatestRestorableTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AutoMinorVersionUpgrade: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ReadReplicaSourceDBInstanceIdentifier: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReadReplicaDBInstanceIdentifiers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ReadReplicaDBClusterIdentifiers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        LicenseModel: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Iops: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OptionGroupMemberships: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbOptionGroupMembership)),
        ),
        CharacterSetName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SecondaryAvailabilityZone: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StatusInfos: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbStatusInfo)),
        ),
        StorageType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainMemberships: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbDomainMembership)),
        ),
        CopyTagsToSnapshot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        MonitoringInterval: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MonitoringRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PromotionTier: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Timezone: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PerformanceInsightsEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        PerformanceInsightsKmsKeyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PerformanceInsightsRetentionPeriod: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        EnabledCloudWatchLogsExports: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ProcessorFeatures: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsRdsDbProcessorFeature)),
        ),
        ListenerEndpoint: optionalKey(
          optionalRestJsonMember(AwsRdsDbInstanceEndpoint),
        ),
        MaxAllocatedStorage: optionalKey(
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

export const AwsEcsClusterDetails: Codec<AwsEcsClusterDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsClusterDetails> =>
      Struct({
        ClusterArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ActiveServicesCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CapacityProviders: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        ClusterSettings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsClusterClusterSettingsDetails),
          ),
        ),
        Configuration: optionalKey(
          optionalRestJsonMember(AwsEcsClusterConfigurationDetails),
        ),
        DefaultCapacityProviderStrategy: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsClusterDefaultCapacityProviderStrategyDetails),
          ),
        ),
        ClusterName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RegisteredContainerInstancesCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RunningTasksCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Status: optionalKey(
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

export const AwsEcsTaskDefinitionDetails: Codec<AwsEcsTaskDefinitionDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEcsTaskDefinitionDetails> =>
      Struct({
        ContainerDefinitions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsTaskDefinitionContainerDefinitionsDetails),
          ),
        ),
        Cpu: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ExecutionRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Family: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        InferenceAccelerators: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsTaskDefinitionInferenceAcceleratorsDetails),
          ),
        ),
        IpcMode: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Memory: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NetworkMode: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PidMode: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        PlacementConstraints: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsTaskDefinitionPlacementConstraintsDetails),
          ),
        ),
        ProxyConfiguration: optionalKey(
          optionalRestJsonMember(AwsEcsTaskDefinitionProxyConfigurationDetails),
        ),
        RequiresCompatibilities: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        TaskRoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Volumes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEcsTaskDefinitionVolumesDetails),
          ),
        ),
        Status: optionalKey(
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

export const AwsBackupBackupPlanBackupPlanDetails: Codec<AwsBackupBackupPlanBackupPlanDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsBackupBackupPlanBackupPlanDetails> =>
      Struct({
        BackupPlanName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AdvancedBackupSettings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsBackupBackupPlanAdvancedBackupSettingsDetails),
          ),
        ),
        BackupPlanRule: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsBackupBackupPlanRuleDetails)),
        ),
      }).annotate({ identifier: "AwsBackupBackupPlanBackupPlanDetails" }),
  );

export type AwsBackupBackupPlanBackupPlanDetails = {
  readonly BackupPlanName?: typeof Schema_String.Type;
  readonly AdvancedBackupSettings?: ReadonlyArray<AwsBackupBackupPlanAdvancedBackupSettingsDetails>;
  readonly BackupPlanRule?: ReadonlyArray<AwsBackupBackupPlanRuleDetails>;
};

export const AwsEc2LaunchTemplateDetails: Codec<AwsEc2LaunchTemplateDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEc2LaunchTemplateDetails> =>
      Struct({
        LaunchTemplateName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LaunchTemplateData: optionalKey(
          optionalRestJsonMember(AwsEc2LaunchTemplateDataDetails),
        ),
        DefaultVersionNumber: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        LatestVersionNumber: optionalKey(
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

export const AwsStepFunctionStateMachineDetails: Codec<AwsStepFunctionStateMachineDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsStepFunctionStateMachineDetails> =>
      Struct({
        Label: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LoggingConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsStepFunctionStateMachineLoggingConfigurationDetails,
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StateMachineArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        TracingConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsStepFunctionStateMachineTracingConfigurationDetails,
          ),
        ),
        Type: optionalKey(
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

export const AwsAthenaWorkGroupDetails: Codec<AwsAthenaWorkGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsAthenaWorkGroupDetails> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        State: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Configuration: optionalKey(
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

export const AwsEventsEndpointDetails: Codec<AwsEventsEndpointDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsEventsEndpointDetails> =>
      Struct({
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EndpointId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EndpointUrl: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EventBuses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsEventsEndpointEventBusesDetails),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ReplicationConfig: optionalKey(
          optionalRestJsonMember(AwsEventsEndpointReplicationConfigDetails),
        ),
        RoleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RoutingConfig: optionalKey(
          optionalRestJsonMember(AwsEventsEndpointRoutingConfigDetails),
        ),
        State: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        StateReason: optionalKey(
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

export const SensitiveDataDetections: Codec<SensitiveDataDetections> =
  /* @__PURE__ */ suspend(
    (): Codec<SensitiveDataDetections> =>
      Struct({
        Count: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Type: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Occurrences: optionalKey(optionalRestJsonMember(Occurrences)),
      }).annotate({ identifier: "SensitiveDataDetections" }),
  );

export type SensitiveDataDetections = {
  readonly Count?: typeof Schema_Number.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly Occurrences?: Occurrences;
};

export const CustomDataIdentifiersDetections: Codec<CustomDataIdentifiersDetections> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomDataIdentifiersDetections> =>
      Struct({
        Count: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Occurrences: optionalKey(optionalRestJsonMember(Occurrences)),
      }).annotate({ identifier: "CustomDataIdentifiersDetections" }),
  );

export type CustomDataIdentifiersDetections = {
  readonly Count?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Occurrences?: Occurrences;
};

export const AwsCloudFrontDistributionOrigins: Codec<AwsCloudFrontDistributionOrigins> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudFrontDistributionOrigins> =>
      Struct({
        Items: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudFrontDistributionOriginItem),
          ),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionOrigins" }),
  );

export type AwsCloudFrontDistributionOrigins = {
  readonly Items?: ReadonlyArray<AwsCloudFrontDistributionOriginItem>;
};

export const AwsCloudFrontDistributionOriginGroups: Codec<AwsCloudFrontDistributionOriginGroups> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudFrontDistributionOriginGroups> =>
      Struct({
        Items: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsCloudFrontDistributionOriginGroup),
          ),
        ),
      }).annotate({ identifier: "AwsCloudFrontDistributionOriginGroups" }),
  );

export type AwsCloudFrontDistributionOriginGroups = {
  readonly Items?: ReadonlyArray<AwsCloudFrontDistributionOriginGroup>;
};

export const AwsWafv2WebAclActionDetails: Codec<AwsWafv2WebAclActionDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2WebAclActionDetails> =>
      Struct({
        Allow: optionalKey(optionalRestJsonMember(AwsWafv2ActionAllowDetails)),
        Block: optionalKey(optionalRestJsonMember(AwsWafv2ActionBlockDetails)),
      }).annotate({ identifier: "AwsWafv2WebAclActionDetails" }),
  );

export type AwsWafv2WebAclActionDetails = {
  readonly Allow?: AwsWafv2ActionAllowDetails;
  readonly Block?: AwsWafv2ActionBlockDetails;
};

export const AwsWafv2RulesActionDetails: Codec<AwsWafv2RulesActionDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2RulesActionDetails> =>
      Struct({
        Allow: optionalKey(optionalRestJsonMember(AwsWafv2ActionAllowDetails)),
        Block: optionalKey(optionalRestJsonMember(AwsWafv2ActionBlockDetails)),
        Captcha: optionalKey(
          optionalRestJsonMember(AwsWafv2RulesActionCaptchaDetails),
        ),
        Count: optionalKey(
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

export const AwsGuardDutyDetectorDataSourcesDetails: Codec<AwsGuardDutyDetectorDataSourcesDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsGuardDutyDetectorDataSourcesDetails> =>
      Struct({
        CloudTrail: optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesCloudTrailDetails,
          ),
        ),
        DnsLogs: optionalKey(
          optionalRestJsonMember(AwsGuardDutyDetectorDataSourcesDnsLogsDetails),
        ),
        FlowLogs: optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesFlowLogsDetails,
          ),
        ),
        Kubernetes: optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesKubernetesDetails,
          ),
        ),
        MalwareProtection: optionalKey(
          optionalRestJsonMember(
            AwsGuardDutyDetectorDataSourcesMalwareProtectionDetails,
          ),
        ),
        S3Logs: optionalKey(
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

export const AwsMskClusterClusterInfoDetails: Codec<AwsMskClusterClusterInfoDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsMskClusterClusterInfoDetails> =>
      Struct({
        EncryptionInfo: optionalKey(
          optionalRestJsonMember(AwsMskClusterClusterInfoEncryptionInfoDetails),
        ),
        CurrentVersion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NumberOfBrokerNodes: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ClusterName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ClientAuthentication: optionalKey(
          optionalRestJsonMember(
            AwsMskClusterClusterInfoClientAuthenticationDetails,
          ),
        ),
        EnhancedMonitoring: optionalKey(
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

export const FirewallPolicyStatelessCustomActionsDetails: Codec<FirewallPolicyStatelessCustomActionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<FirewallPolicyStatelessCustomActionsDetails> =>
      Struct({
        ActionDefinition: optionalKey(
          optionalRestJsonMember(StatelessCustomActionDefinition),
        ),
        ActionName: optionalKey(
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

export const RuleGroupSourceCustomActionsDetails: Codec<RuleGroupSourceCustomActionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleGroupSourceCustomActionsDetails> =>
      Struct({
        ActionDefinition: optionalKey(
          optionalRestJsonMember(StatelessCustomActionDefinition),
        ),
        ActionName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
      }).annotate({ identifier: "RuleGroupSourceCustomActionsDetails" }),
  );

export type RuleGroupSourceCustomActionsDetails = {
  readonly ActionDefinition?: StatelessCustomActionDefinition;
  readonly ActionName?: typeof Schema_String.Type;
};

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails: Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails> =>
      Struct({
        Predicate: optionalKey(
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

export const AwsS3BucketNotificationConfigurationFilter: Codec<AwsS3BucketNotificationConfigurationFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketNotificationConfigurationFilter> =>
      Struct({
        S3KeyFilter: optionalKey(
          optionalRestJsonMember(
            AwsS3BucketNotificationConfigurationS3KeyFilter,
          ),
        ),
      }).annotate({ identifier: "AwsS3BucketNotificationConfigurationFilter" }),
  );

export type AwsS3BucketNotificationConfigurationFilter = {
  readonly S3KeyFilter?: AwsS3BucketNotificationConfigurationS3KeyFilter;
};

export const RuleGroupSourceStatelessRulesDetails: Codec<RuleGroupSourceStatelessRulesDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleGroupSourceStatelessRulesDetails> =>
      Struct({
        Priority: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RuleDefinition: optionalKey(
          optionalRestJsonMember(RuleGroupSourceStatelessRuleDefinition),
        ),
      }).annotate({ identifier: "RuleGroupSourceStatelessRulesDetails" }),
  );

export type RuleGroupSourceStatelessRulesDetails = {
  readonly Priority?: typeof Schema_Number.Type;
  readonly RuleDefinition?: RuleGroupSourceStatelessRuleDefinition;
};

export const FindingsTrendsFilters: Codec<FindingsTrendsFilters> =
  /* @__PURE__ */ suspend(
    (): Codec<FindingsTrendsFilters> =>
      Struct({
        CompositeFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(FindingsTrendsCompositeFilter)),
        ),
        CompositeOperator: optionalKey(
          optionalRestJsonMember(AllowedOperators),
        ),
      }).annotate({ identifier: "FindingsTrendsFilters" }),
  );

export type FindingsTrendsFilters = {
  readonly CompositeFilters?: ReadonlyArray<FindingsTrendsCompositeFilter>;
  readonly CompositeOperator?: AllowedOperators;
};

export const ResourcesTrendsFilters: Codec<ResourcesTrendsFilters> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesTrendsFilters> =>
      Struct({
        CompositeFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesTrendsCompositeFilter)),
        ),
        CompositeOperator: optionalKey(
          optionalRestJsonMember(AllowedOperators),
        ),
      }).annotate({ identifier: "ResourcesTrendsFilters" }),
  );

export type ResourcesTrendsFilters = {
  readonly CompositeFilters?: ReadonlyArray<ResourcesTrendsCompositeFilter>;
  readonly CompositeOperator?: AllowedOperators;
};

export const SoftwareFilters: Codec<SoftwareFilters> = /* @__PURE__ */ suspend(
  (): Codec<SoftwareFilters> =>
    Struct({
      CompositeFilters: optionalKey(
        optionalRestJsonMember(Schema_Array(SoftwareCompositeFilter)),
      ),
      CompositeOperator: optionalKey(optionalRestJsonMember(AllowedOperators)),
    }).annotate({ identifier: "SoftwareFilters" }),
);

export type SoftwareFilters = {
  readonly CompositeFilters?: ReadonlyArray<SoftwareCompositeFilter>;
  readonly CompositeOperator?: AllowedOperators;
};

export const SecurityControlsConfiguration: Codec<SecurityControlsConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SecurityControlsConfiguration> =>
      Struct({
        EnabledSecurityControlIdentifiers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        DisabledSecurityControlIdentifiers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SecurityControlCustomParameters: optionalKey(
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

export const AutomationRulesConfig: Codec<AutomationRulesConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<AutomationRulesConfig> =>
      Struct({
        RuleArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleStatus: optionalKey(optionalRestJsonMember(RuleStatus)),
        RuleOrder: optionalKey(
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
        RuleName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsTerminal: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Criteria: optionalKey(
          optionalRestJsonMember(AutomationRulesFindingFilters),
        ),
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AutomationRulesAction).check(
              isMinLength(1),
              isMaxLength(1),
            ),
          ),
        ),
        CreatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        UpdatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        CreatedBy: optionalKey(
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

export const UpdateAutomationRulesRequestItem: Codec<UpdateAutomationRulesRequestItem> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateAutomationRulesRequestItem> =>
      Struct({
        RuleArn: Schema_String.check(schemaPattern),
        RuleStatus: optionalKey(optionalRestJsonMember(RuleStatus)),
        RuleOrder: optionalKey(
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
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        IsTerminal: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        Criteria: optionalKey(
          optionalRestJsonMember(AutomationRulesFindingFilters),
        ),
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AutomationRulesAction).check(
              isMinLength(1),
              isMaxLength(1),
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

export const Insight: Codec<Insight> = /* @__PURE__ */ suspend(
  (): Codec<Insight> =>
    Struct({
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

export const CompositeFilter: Codec<CompositeFilter> = /* @__PURE__ */ suspend(
  (): Codec<CompositeFilter> =>
    Struct({
      StringFilters: optionalKey(
        optionalRestJsonMember(Schema_Array(OcsfStringFilter)),
      ),
      DateFilters: optionalKey(
        optionalRestJsonMember(Schema_Array(OcsfDateFilter)),
      ),
      BooleanFilters: optionalKey(
        optionalRestJsonMember(Schema_Array(OcsfBooleanFilter)),
      ),
      NumberFilters: optionalKey(
        optionalRestJsonMember(Schema_Array(OcsfNumberFilter)),
      ),
      MapFilters: optionalKey(
        optionalRestJsonMember(Schema_Array(OcsfMapFilter)),
      ),
      IpFilters: optionalKey(
        optionalRestJsonMember(Schema_Array(OcsfIpFilter)),
      ),
      NestedCompositeFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(suspend((): Codec<CompositeFilter> => CompositeFilter)),
        ),
      ),
      Operator: optionalKey(optionalRestJsonMember(AllowedOperators)),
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

export const ResourcesCompositeFilter: Codec<ResourcesCompositeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesCompositeFilter> =>
      Struct({
        StringFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesStringFilter)),
        ),
        DateFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesDateFilter)),
        ),
        NumberFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesNumberFilter)),
        ),
        MapFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesMapFilter)),
        ),
        NestedCompositeFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<ResourcesCompositeFilter> => ResourcesCompositeFilter,
              ),
            ),
          ),
        ),
        Operator: optionalKey(optionalRestJsonMember(AllowedOperators)),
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

export const CspmProviderSummary: Codec<CspmProviderSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<CspmProviderSummary> =>
      Struct({
        ProviderName: optionalKey(
          optionalRestJsonMember(CspmConnectorProviderName),
        ),
        ConnectorStatus: optionalKey(
          optionalRestJsonMember(CspmConnectorStatus),
        ),
        ProviderConfiguration: optionalKey(
          optionalRestJsonMember(CspmProviderDetail),
        ),
      }).annotate({ identifier: "CspmProviderSummary" }),
  );

export type CspmProviderSummary = {
  readonly ProviderName?: CspmConnectorProviderName;
  readonly ConnectorStatus?: CspmConnectorStatus;
  readonly ProviderConfiguration?: CspmProviderDetail;
};

export const ProviderSummary: Codec<ProviderSummary> = /* @__PURE__ */ suspend(
  (): Codec<ProviderSummary> =>
    Struct({
      ProviderName: optionalKey(optionalRestJsonMember(ConnectorProviderName)),
      ConnectorStatus: optionalKey(optionalRestJsonMember(ConnectorStatus)),
      ProviderConfiguration: optionalKey(
        optionalRestJsonMember(ProviderDetail),
      ),
    }).annotate({ identifier: "ProviderSummary" }),
);

export type ProviderSummary = {
  readonly ProviderName?: ConnectorProviderName;
  readonly ConnectorStatus?: ConnectorStatus;
  readonly ProviderConfiguration?: ProviderDetail;
};

export const Action: Codec<Action> = /* @__PURE__ */ suspend(
  (): Codec<Action> =>
    Struct({
      ActionType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NetworkConnectionAction: optionalKey(
        optionalRestJsonMember(NetworkConnectionAction),
      ),
      AwsApiCallAction: optionalKey(optionalRestJsonMember(AwsApiCallAction)),
      DnsRequestAction: optionalKey(optionalRestJsonMember(DnsRequestAction)),
      PortProbeAction: optionalKey(optionalRestJsonMember(PortProbeAction)),
    }).annotate({ identifier: "Action" }),
);

export type Action = {
  readonly ActionType?: typeof Schema_String.Type;
  readonly NetworkConnectionAction?: NetworkConnectionAction;
  readonly AwsApiCallAction?: AwsApiCallAction;
  readonly DnsRequestAction?: DnsRequestAction;
  readonly PortProbeAction?: PortProbeAction;
};

export const SecurityControlDefinition: Codec<SecurityControlDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<SecurityControlDefinition> =>
      Struct({
        SecurityControlId: Schema_String.check(schemaPattern),
        Title: Schema_String.check(schemaPattern),
        Description: Schema_String.check(schemaPattern),
        RemediationUrl: Schema_String.check(schemaPattern),
        SeverityRating: SeverityRating,
        CurrentRegionAvailability: RegionAvailabilityStatus,
        CustomizableProperties: optionalKey(
          optionalRestJsonMember(Schema_Array(SecurityControlProperty)),
        ),
        ParameterDefinitions: optionalKey(
          optionalRestJsonMember(ParameterDefinitions),
        ),
        Provider: optionalKey(optionalRestJsonMember(SecurityControlsProvider)),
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

export const Detection: Codec<Detection> = /* @__PURE__ */ suspend(
  (): Codec<Detection> =>
    Struct({
      Sequence: optionalKey(optionalRestJsonMember(Sequence)),
    }).annotate({ identifier: "Detection" }),
);

export type Detection = {
  readonly Sequence?: Sequence;
};

export const AwsBackupBackupPlanDetails: Codec<AwsBackupBackupPlanDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsBackupBackupPlanDetails> =>
      Struct({
        BackupPlan: optionalKey(
          optionalRestJsonMember(AwsBackupBackupPlanBackupPlanDetails),
        ),
        BackupPlanArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BackupPlanId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VersionId: optionalKey(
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

export const SensitiveDataResult: Codec<SensitiveDataResult> =
  /* @__PURE__ */ suspend(
    (): Codec<SensitiveDataResult> =>
      Struct({
        Category: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Detections: optionalKey(
          optionalRestJsonMember(Schema_Array(SensitiveDataDetections)),
        ),
        TotalCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "SensitiveDataResult" }),
  );

export type SensitiveDataResult = {
  readonly Category?: typeof Schema_String.Type;
  readonly Detections?: ReadonlyArray<SensitiveDataDetections>;
  readonly TotalCount?: typeof Schema_Number.Type;
};

export const CustomDataIdentifiersResult: Codec<CustomDataIdentifiersResult> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomDataIdentifiersResult> =>
      Struct({
        Detections: optionalKey(
          optionalRestJsonMember(Schema_Array(CustomDataIdentifiersDetections)),
        ),
        TotalCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "CustomDataIdentifiersResult" }),
  );

export type CustomDataIdentifiersResult = {
  readonly Detections?: ReadonlyArray<CustomDataIdentifiersDetections>;
  readonly TotalCount?: typeof Schema_Number.Type;
};

export const AwsCloudFrontDistributionDetails: Codec<AwsCloudFrontDistributionDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsCloudFrontDistributionDetails> =>
      Struct({
        CacheBehaviors: optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionCacheBehaviors),
        ),
        DefaultCacheBehavior: optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionDefaultCacheBehavior),
        ),
        DefaultRootObject: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        DomainName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ETag: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Logging: optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionLogging),
        ),
        Origins: optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionOrigins),
        ),
        OriginGroups: optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionOriginGroups),
        ),
        ViewerCertificate: optionalKey(
          optionalRestJsonMember(AwsCloudFrontDistributionViewerCertificate),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        WebAclId: optionalKey(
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

export const AwsWafv2RulesDetails: Codec<AwsWafv2RulesDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2RulesDetails> =>
      Struct({
        Action: optionalKey(optionalRestJsonMember(AwsWafv2RulesActionDetails)),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OverrideAction: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Priority: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        VisibilityConfig: optionalKey(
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

export const AwsGuardDutyDetectorDetails: Codec<AwsGuardDutyDetectorDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsGuardDutyDetectorDetails> =>
      Struct({
        DataSources: optionalKey(
          optionalRestJsonMember(AwsGuardDutyDetectorDataSourcesDetails),
        ),
        Features: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsGuardDutyDetectorFeaturesDetails),
          ),
        ),
        FindingPublishingFrequency: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServiceRole: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(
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

export const AwsMskClusterDetails: Codec<AwsMskClusterDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsMskClusterDetails> =>
      Struct({
        ClusterInfo: optionalKey(
          optionalRestJsonMember(AwsMskClusterClusterInfoDetails),
        ),
      }).annotate({ identifier: "AwsMskClusterDetails" }),
  );

export type AwsMskClusterDetails = {
  readonly ClusterInfo?: AwsMskClusterClusterInfoDetails;
};

export const FirewallPolicyDetails: Codec<FirewallPolicyDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<FirewallPolicyDetails> =>
      Struct({
        StatefulRuleGroupReferences: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FirewallPolicyStatefulRuleGroupReferencesDetails),
          ),
        ),
        StatelessCustomActions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FirewallPolicyStatelessCustomActionsDetails),
          ),
        ),
        StatelessDefaultActions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        StatelessFragmentDefaultActions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        StatelessRuleGroupReferences: optionalKey(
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

export const AwsS3BucketBucketLifecycleConfigurationRulesDetails: Codec<AwsS3BucketBucketLifecycleConfigurationRulesDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketBucketLifecycleConfigurationRulesDetails> =>
      Struct({
        AbortIncompleteMultipartUpload: optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetails,
          ),
        ),
        ExpirationDate: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ExpirationInDays: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ExpiredObjectDeleteMarker: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Filter: optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationRulesFilterDetails,
          ),
        ),
        ID: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        NoncurrentVersionExpirationInDays: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        NoncurrentVersionTransitions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetails,
            ),
          ),
        ),
        Prefix: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Transitions: optionalKey(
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

export const AwsS3BucketNotificationConfigurationDetail: Codec<AwsS3BucketNotificationConfigurationDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketNotificationConfigurationDetail> =>
      Struct({
        Events: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        Filter: optionalKey(
          optionalRestJsonMember(AwsS3BucketNotificationConfigurationFilter),
        ),
        Destination: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: optionalKey(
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

export const RuleGroupSourceStatelessRulesAndCustomActionsDetails: Codec<RuleGroupSourceStatelessRulesAndCustomActionsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleGroupSourceStatelessRulesAndCustomActionsDetails> =>
      Struct({
        CustomActions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(RuleGroupSourceCustomActionsDetails),
          ),
        ),
        StatelessRules: optionalKey(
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

export const SoftwareGroupByRule: Codec<SoftwareGroupByRule> =
  /* @__PURE__ */ suspend(
    (): Codec<SoftwareGroupByRule> =>
      Struct({
        GroupByField: SoftwareGroupByField,
        Filters: optionalKey(optionalRestJsonMember(SoftwareFilters)),
      }).annotate({ identifier: "SoftwareGroupByRule" }),
  );

export type SoftwareGroupByRule = {
  readonly GroupByField: SoftwareGroupByField;
  readonly Filters?: SoftwareFilters;
};

export const SecurityHubPolicy: Codec<SecurityHubPolicy> =
  /* @__PURE__ */ suspend(
    (): Codec<SecurityHubPolicy> =>
      Struct({
        ServiceEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        EnabledStandardIdentifiers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        SecurityControlsConfiguration: optionalKey(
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

export const OcsfFindingFilters: Codec<OcsfFindingFilters> =
  /* @__PURE__ */ suspend(
    (): Codec<OcsfFindingFilters> =>
      Struct({
        CompositeFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(CompositeFilter)),
        ),
        CompositeOperator: optionalKey(
          optionalRestJsonMember(AllowedOperators),
        ),
      }).annotate({ identifier: "OcsfFindingFilters" }),
  );

export type OcsfFindingFilters = {
  readonly CompositeFilters?: ReadonlyArray<CompositeFilter>;
  readonly CompositeOperator?: AllowedOperators;
};

export const ResourcesFilters: Codec<ResourcesFilters> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourcesFilters> =>
      Struct({
        CompositeFilters: optionalKey(
          optionalRestJsonMember(Schema_Array(ResourcesCompositeFilter)),
        ),
        CompositeOperator: optionalKey(
          optionalRestJsonMember(AllowedOperators),
        ),
      }).annotate({ identifier: "ResourcesFilters" }),
  );

export type ResourcesFilters = {
  readonly CompositeFilters?: ReadonlyArray<ResourcesCompositeFilter>;
  readonly CompositeOperator?: AllowedOperators;
};

export const CspmConnectorSummary: Codec<CspmConnectorSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<CspmConnectorSummary> =>
      Struct({
        ConnectorArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ConnectorId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProviderSummary: optionalKey(
          optionalRestJsonMember(CspmProviderSummary),
        ),
        CreatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "date-time" }),
          ),
        ),
        CreatedBy: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        EnablementStatus: optionalKey(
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

export const ConnectorSummary: Codec<ConnectorSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ConnectorSummary> =>
      Struct({
        ConnectorArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ConnectorId: Schema_String.check(schemaPattern),
        Name: Schema_String.check(schemaPattern),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProviderSummary: ProviderSummary,
        CreatedAt: Schema_String.annotate({ format: "date-time" }),
        EnablementStatus: optionalKey(optionalRestJsonMember(EnablementStatus)),
        EnablementStatusReason: optionalKey(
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

export const ClassificationResult: Codec<ClassificationResult> =
  /* @__PURE__ */ suspend(
    (): Codec<ClassificationResult> =>
      Struct({
        MimeType: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        SizeClassified: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AdditionalOccurrences: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Status: optionalKey(optionalRestJsonMember(ClassificationStatus)),
        SensitiveData: optionalKey(
          optionalRestJsonMember(Schema_Array(SensitiveDataResult)),
        ),
        CustomDataIdentifiers: optionalKey(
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

export const AwsWafv2WebAclDetails: Codec<AwsWafv2WebAclDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2WebAclDetails> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ManagedbyFirewallManager: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Capacity: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        CaptchaConfig: optionalKey(
          optionalRestJsonMember(AwsWafv2WebAclCaptchaConfigDetails),
        ),
        DefaultAction: optionalKey(
          optionalRestJsonMember(AwsWafv2WebAclActionDetails),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafv2RulesDetails)),
        ),
        VisibilityConfig: optionalKey(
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

export const AwsWafv2RuleGroupDetails: Codec<AwsWafv2RuleGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsWafv2RuleGroupDetails> =>
      Struct({
        Capacity: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Rules: optionalKey(
          optionalRestJsonMember(Schema_Array(AwsWafv2RulesDetails)),
        ),
        Scope: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        VisibilityConfig: optionalKey(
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

export const AwsNetworkFirewallFirewallPolicyDetails: Codec<AwsNetworkFirewallFirewallPolicyDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsNetworkFirewallFirewallPolicyDetails> =>
      Struct({
        FirewallPolicy: optionalKey(
          optionalRestJsonMember(FirewallPolicyDetails),
        ),
        FirewallPolicyArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallPolicyId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        FirewallPolicyName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Description: optionalKey(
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

export const AwsS3BucketBucketLifecycleConfigurationDetails: Codec<AwsS3BucketBucketLifecycleConfigurationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketBucketLifecycleConfigurationDetails> =>
      Struct({
        Rules: optionalKey(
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

export const AwsS3BucketNotificationConfiguration: Codec<AwsS3BucketNotificationConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketNotificationConfiguration> =>
      Struct({
        Configurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AwsS3BucketNotificationConfigurationDetail),
          ),
        ),
      }).annotate({ identifier: "AwsS3BucketNotificationConfiguration" }),
  );

export type AwsS3BucketNotificationConfiguration = {
  readonly Configurations?: ReadonlyArray<AwsS3BucketNotificationConfigurationDetail>;
};

export const RuleGroupSource: Codec<RuleGroupSource> = /* @__PURE__ */ suspend(
  (): Codec<RuleGroupSource> =>
    Struct({
      RulesSourceList: optionalKey(
        optionalRestJsonMember(RuleGroupSourceListDetails),
      ),
      RulesString: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      StatefulRules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RuleGroupSourceStatefulRulesDetails),
        ),
      ),
      StatelessRulesAndCustomActions: optionalKey(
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

export const Policy: Codec<Policy> = /* @__PURE__ */ suspend(
  (): Codec<Policy> =>
    Union(
      [
        Struct({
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

export const GroupByRule: Codec<GroupByRule> = /* @__PURE__ */ suspend(
  (): Codec<GroupByRule> =>
    Struct({
      Filters: optionalKey(optionalRestJsonMember(OcsfFindingFilters)),
      GroupByField: GroupByField,
    }).annotate({ identifier: "GroupByRule" }),
);

export type GroupByRule = {
  readonly Filters?: OcsfFindingFilters;
  readonly GroupByField: GroupByField;
};

export const FindingsOutput: Codec<FindingsOutput> = /* @__PURE__ */ suspend(
  (): Codec<FindingsOutput> =>
    Struct({
      Format: FindingsExportFormat,
      Filters: optionalKey(optionalRestJsonMember(OcsfFindingFilters)),
      SelectedFields: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingsSelectableField).check(
            isMinLength(1),
            isMaxLength(50),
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

export const Criteria: Codec<Criteria> = /* @__PURE__ */ suspend(
  (): Codec<Criteria> =>
    Union(
      [
        Struct({
          OcsfFindingCriteria: OcsfFindingFilters,
        }).annotate({ title: "OcsfFindingCriteria" }),
        Struct({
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

export const ResourceGroupByRule: Codec<ResourceGroupByRule> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourceGroupByRule> =>
      Struct({
        GroupByField: ResourceGroupByField,
        Filters: optionalKey(optionalRestJsonMember(ResourcesFilters)),
      }).annotate({ identifier: "ResourceGroupByRule" }),
  );

export type ResourceGroupByRule = {
  readonly GroupByField: ResourceGroupByField;
  readonly Filters?: ResourcesFilters;
};

export const DataClassificationDetails: Codec<DataClassificationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<DataClassificationDetails> =>
      Struct({
        DetailedResultsLocation: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Result: optionalKey(optionalRestJsonMember(ClassificationResult)),
      }).annotate({ identifier: "DataClassificationDetails" }),
  );

export type DataClassificationDetails = {
  readonly DetailedResultsLocation?: typeof Schema_String.Type;
  readonly Result?: ClassificationResult;
};

export const AwsS3BucketDetails: Codec<AwsS3BucketDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsS3BucketDetails> =>
      Struct({
        OwnerId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OwnerName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        OwnerAccountId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ServerSideEncryptionConfiguration: optionalKey(
          optionalRestJsonMember(AwsS3BucketServerSideEncryptionConfiguration),
        ),
        BucketLifecycleConfiguration: optionalKey(
          optionalRestJsonMember(
            AwsS3BucketBucketLifecycleConfigurationDetails,
          ),
        ),
        PublicAccessBlockConfiguration: optionalKey(
          optionalRestJsonMember(AwsS3AccountPublicAccessBlockDetails),
        ),
        AccessControlList: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        BucketLoggingConfiguration: optionalKey(
          optionalRestJsonMember(AwsS3BucketLoggingConfiguration),
        ),
        BucketWebsiteConfiguration: optionalKey(
          optionalRestJsonMember(AwsS3BucketWebsiteConfiguration),
        ),
        BucketNotificationConfiguration: optionalKey(
          optionalRestJsonMember(AwsS3BucketNotificationConfiguration),
        ),
        BucketVersioningConfiguration: optionalKey(
          optionalRestJsonMember(AwsS3BucketBucketVersioningConfiguration),
        ),
        ObjectLockConfiguration: optionalKey(
          optionalRestJsonMember(AwsS3BucketObjectLockConfiguration),
        ),
        Name: optionalKey(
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

export const RuleGroupDetails: Codec<RuleGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleGroupDetails> =>
      Struct({
        RuleVariables: optionalKey(optionalRestJsonMember(RuleGroupVariables)),
        RulesSource: optionalKey(optionalRestJsonMember(RuleGroupSource)),
      }).annotate({ identifier: "RuleGroupDetails" }),
  );

export type RuleGroupDetails = {
  readonly RuleVariables?: RuleGroupVariables;
  readonly RulesSource?: RuleGroupSource;
};

export const ExportOutput: Codec<ExportOutput> = /* @__PURE__ */ suspend(
  (): Codec<ExportOutput> =>
    Union(
      [
        Struct({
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

export const AwsNetworkFirewallRuleGroupDetails: Codec<AwsNetworkFirewallRuleGroupDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsNetworkFirewallRuleGroupDetails> =>
      Struct({
        Capacity: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroup: optionalKey(optionalRestJsonMember(RuleGroupDetails)),
        RuleGroupArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroupId: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        RuleGroupName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Type: optionalKey(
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

export const ResourceDetails: Codec<ResourceDetails> = /* @__PURE__ */ suspend(
  (): Codec<ResourceDetails> =>
    Struct({
      AwsAutoScalingAutoScalingGroup: optionalKey(
        optionalRestJsonMember(AwsAutoScalingAutoScalingGroupDetails),
      ),
      AwsCodeBuildProject: optionalKey(
        optionalRestJsonMember(AwsCodeBuildProjectDetails),
      ),
      AwsCloudFrontDistribution: optionalKey(
        optionalRestJsonMember(AwsCloudFrontDistributionDetails),
      ),
      AwsEc2Instance: optionalKey(
        optionalRestJsonMember(AwsEc2InstanceDetails),
      ),
      AwsEc2NetworkInterface: optionalKey(
        optionalRestJsonMember(AwsEc2NetworkInterfaceDetails),
      ),
      AwsEc2SecurityGroup: optionalKey(
        optionalRestJsonMember(AwsEc2SecurityGroupDetails),
      ),
      AwsEc2Volume: optionalKey(optionalRestJsonMember(AwsEc2VolumeDetails)),
      AwsEc2Vpc: optionalKey(optionalRestJsonMember(AwsEc2VpcDetails)),
      AwsEc2Eip: optionalKey(optionalRestJsonMember(AwsEc2EipDetails)),
      AwsEc2Subnet: optionalKey(optionalRestJsonMember(AwsEc2SubnetDetails)),
      AwsEc2NetworkAcl: optionalKey(
        optionalRestJsonMember(AwsEc2NetworkAclDetails),
      ),
      AwsElbv2LoadBalancer: optionalKey(
        optionalRestJsonMember(AwsElbv2LoadBalancerDetails),
      ),
      AwsElasticBeanstalkEnvironment: optionalKey(
        optionalRestJsonMember(AwsElasticBeanstalkEnvironmentDetails),
      ),
      AwsElasticsearchDomain: optionalKey(
        optionalRestJsonMember(AwsElasticsearchDomainDetails),
      ),
      AwsS3Bucket: optionalKey(optionalRestJsonMember(AwsS3BucketDetails)),
      AwsS3AccountPublicAccessBlock: optionalKey(
        optionalRestJsonMember(AwsS3AccountPublicAccessBlockDetails),
      ),
      AwsS3Object: optionalKey(optionalRestJsonMember(AwsS3ObjectDetails)),
      AwsSecretsManagerSecret: optionalKey(
        optionalRestJsonMember(AwsSecretsManagerSecretDetails),
      ),
      AwsIamAccessKey: optionalKey(
        optionalRestJsonMember(AwsIamAccessKeyDetails),
      ),
      AwsIamUser: optionalKey(optionalRestJsonMember(AwsIamUserDetails)),
      AwsIamPolicy: optionalKey(optionalRestJsonMember(AwsIamPolicyDetails)),
      AwsApiGatewayV2Stage: optionalKey(
        optionalRestJsonMember(AwsApiGatewayV2StageDetails),
      ),
      AwsApiGatewayV2Api: optionalKey(
        optionalRestJsonMember(AwsApiGatewayV2ApiDetails),
      ),
      AwsDynamoDbTable: optionalKey(
        optionalRestJsonMember(AwsDynamoDbTableDetails),
      ),
      AwsApiGatewayStage: optionalKey(
        optionalRestJsonMember(AwsApiGatewayStageDetails),
      ),
      AwsApiGatewayRestApi: optionalKey(
        optionalRestJsonMember(AwsApiGatewayRestApiDetails),
      ),
      AwsCloudTrailTrail: optionalKey(
        optionalRestJsonMember(AwsCloudTrailTrailDetails),
      ),
      AwsSsmPatchCompliance: optionalKey(
        optionalRestJsonMember(AwsSsmPatchComplianceDetails),
      ),
      AwsCertificateManagerCertificate: optionalKey(
        optionalRestJsonMember(AwsCertificateManagerCertificateDetails),
      ),
      AwsRedshiftCluster: optionalKey(
        optionalRestJsonMember(AwsRedshiftClusterDetails),
      ),
      AwsElbLoadBalancer: optionalKey(
        optionalRestJsonMember(AwsElbLoadBalancerDetails),
      ),
      AwsIamGroup: optionalKey(optionalRestJsonMember(AwsIamGroupDetails)),
      AwsIamRole: optionalKey(optionalRestJsonMember(AwsIamRoleDetails)),
      AwsKmsKey: optionalKey(optionalRestJsonMember(AwsKmsKeyDetails)),
      AwsLambdaFunction: optionalKey(
        optionalRestJsonMember(AwsLambdaFunctionDetails),
      ),
      AwsLambdaLayerVersion: optionalKey(
        optionalRestJsonMember(AwsLambdaLayerVersionDetails),
      ),
      AwsRdsDbInstance: optionalKey(
        optionalRestJsonMember(AwsRdsDbInstanceDetails),
      ),
      AwsSnsTopic: optionalKey(optionalRestJsonMember(AwsSnsTopicDetails)),
      AwsSqsQueue: optionalKey(optionalRestJsonMember(AwsSqsQueueDetails)),
      AwsWafWebAcl: optionalKey(optionalRestJsonMember(AwsWafWebAclDetails)),
      AwsRdsDbSnapshot: optionalKey(
        optionalRestJsonMember(AwsRdsDbSnapshotDetails),
      ),
      AwsRdsDbClusterSnapshot: optionalKey(
        optionalRestJsonMember(AwsRdsDbClusterSnapshotDetails),
      ),
      AwsRdsDbCluster: optionalKey(
        optionalRestJsonMember(AwsRdsDbClusterDetails),
      ),
      AwsEcsCluster: optionalKey(optionalRestJsonMember(AwsEcsClusterDetails)),
      AwsEcsContainer: optionalKey(
        optionalRestJsonMember(AwsEcsContainerDetails),
      ),
      AwsEcsTaskDefinition: optionalKey(
        optionalRestJsonMember(AwsEcsTaskDefinitionDetails),
      ),
      Container: optionalKey(optionalRestJsonMember(ContainerDetails)),
      Other: optionalKey(optionalRestJsonMember(FieldMap)),
      AwsRdsEventSubscription: optionalKey(
        optionalRestJsonMember(AwsRdsEventSubscriptionDetails),
      ),
      AwsEcsService: optionalKey(optionalRestJsonMember(AwsEcsServiceDetails)),
      AwsAutoScalingLaunchConfiguration: optionalKey(
        optionalRestJsonMember(AwsAutoScalingLaunchConfigurationDetails),
      ),
      AwsEc2VpnConnection: optionalKey(
        optionalRestJsonMember(AwsEc2VpnConnectionDetails),
      ),
      AwsEcrContainerImage: optionalKey(
        optionalRestJsonMember(AwsEcrContainerImageDetails),
      ),
      AwsOpenSearchServiceDomain: optionalKey(
        optionalRestJsonMember(AwsOpenSearchServiceDomainDetails),
      ),
      AwsEc2VpcEndpointService: optionalKey(
        optionalRestJsonMember(AwsEc2VpcEndpointServiceDetails),
      ),
      AwsXrayEncryptionConfig: optionalKey(
        optionalRestJsonMember(AwsXrayEncryptionConfigDetails),
      ),
      AwsWafRateBasedRule: optionalKey(
        optionalRestJsonMember(AwsWafRateBasedRuleDetails),
      ),
      AwsWafRegionalRateBasedRule: optionalKey(
        optionalRestJsonMember(AwsWafRegionalRateBasedRuleDetails),
      ),
      AwsEcrRepository: optionalKey(
        optionalRestJsonMember(AwsEcrRepositoryDetails),
      ),
      AwsEksCluster: optionalKey(optionalRestJsonMember(AwsEksClusterDetails)),
      AwsNetworkFirewallFirewallPolicy: optionalKey(
        optionalRestJsonMember(AwsNetworkFirewallFirewallPolicyDetails),
      ),
      AwsNetworkFirewallFirewall: optionalKey(
        optionalRestJsonMember(AwsNetworkFirewallFirewallDetails),
      ),
      AwsNetworkFirewallRuleGroup: optionalKey(
        optionalRestJsonMember(AwsNetworkFirewallRuleGroupDetails),
      ),
      AwsRdsDbSecurityGroup: optionalKey(
        optionalRestJsonMember(AwsRdsDbSecurityGroupDetails),
      ),
      AwsKinesisStream: optionalKey(
        optionalRestJsonMember(AwsKinesisStreamDetails),
      ),
      AwsEc2TransitGateway: optionalKey(
        optionalRestJsonMember(AwsEc2TransitGatewayDetails),
      ),
      AwsEfsAccessPoint: optionalKey(
        optionalRestJsonMember(AwsEfsAccessPointDetails),
      ),
      AwsCloudFormationStack: optionalKey(
        optionalRestJsonMember(AwsCloudFormationStackDetails),
      ),
      AwsCloudWatchAlarm: optionalKey(
        optionalRestJsonMember(AwsCloudWatchAlarmDetails),
      ),
      AwsEc2VpcPeeringConnection: optionalKey(
        optionalRestJsonMember(AwsEc2VpcPeeringConnectionDetails),
      ),
      AwsWafRegionalRuleGroup: optionalKey(
        optionalRestJsonMember(AwsWafRegionalRuleGroupDetails),
      ),
      AwsWafRegionalRule: optionalKey(
        optionalRestJsonMember(AwsWafRegionalRuleDetails),
      ),
      AwsWafRegionalWebAcl: optionalKey(
        optionalRestJsonMember(AwsWafRegionalWebAclDetails),
      ),
      AwsWafRule: optionalKey(optionalRestJsonMember(AwsWafRuleDetails)),
      AwsWafRuleGroup: optionalKey(
        optionalRestJsonMember(AwsWafRuleGroupDetails),
      ),
      AwsEcsTask: optionalKey(optionalRestJsonMember(AwsEcsTaskDetails)),
      AwsBackupBackupVault: optionalKey(
        optionalRestJsonMember(AwsBackupBackupVaultDetails),
      ),
      AwsBackupBackupPlan: optionalKey(
        optionalRestJsonMember(AwsBackupBackupPlanDetails),
      ),
      AwsBackupRecoveryPoint: optionalKey(
        optionalRestJsonMember(AwsBackupRecoveryPointDetails),
      ),
      AwsEc2LaunchTemplate: optionalKey(
        optionalRestJsonMember(AwsEc2LaunchTemplateDetails),
      ),
      AwsSageMakerNotebookInstance: optionalKey(
        optionalRestJsonMember(AwsSageMakerNotebookInstanceDetails),
      ),
      AwsWafv2WebAcl: optionalKey(
        optionalRestJsonMember(AwsWafv2WebAclDetails),
      ),
      AwsWafv2RuleGroup: optionalKey(
        optionalRestJsonMember(AwsWafv2RuleGroupDetails),
      ),
      AwsEc2RouteTable: optionalKey(
        optionalRestJsonMember(AwsEc2RouteTableDetails),
      ),
      AwsAmazonMqBroker: optionalKey(
        optionalRestJsonMember(AwsAmazonMqBrokerDetails),
      ),
      AwsAppSyncGraphQlApi: optionalKey(
        optionalRestJsonMember(AwsAppSyncGraphQlApiDetails),
      ),
      AwsEventSchemasRegistry: optionalKey(
        optionalRestJsonMember(AwsEventSchemasRegistryDetails),
      ),
      AwsGuardDutyDetector: optionalKey(
        optionalRestJsonMember(AwsGuardDutyDetectorDetails),
      ),
      AwsStepFunctionStateMachine: optionalKey(
        optionalRestJsonMember(AwsStepFunctionStateMachineDetails),
      ),
      AwsAthenaWorkGroup: optionalKey(
        optionalRestJsonMember(AwsAthenaWorkGroupDetails),
      ),
      AwsEventsEventbus: optionalKey(
        optionalRestJsonMember(AwsEventsEventbusDetails),
      ),
      AwsDmsEndpoint: optionalKey(
        optionalRestJsonMember(AwsDmsEndpointDetails),
      ),
      AwsEventsEndpoint: optionalKey(
        optionalRestJsonMember(AwsEventsEndpointDetails),
      ),
      AwsDmsReplicationTask: optionalKey(
        optionalRestJsonMember(AwsDmsReplicationTaskDetails),
      ),
      AwsDmsReplicationInstance: optionalKey(
        optionalRestJsonMember(AwsDmsReplicationInstanceDetails),
      ),
      AwsRoute53HostedZone: optionalKey(
        optionalRestJsonMember(AwsRoute53HostedZoneDetails),
      ),
      AwsMskCluster: optionalKey(optionalRestJsonMember(AwsMskClusterDetails)),
      AwsS3AccessPoint: optionalKey(
        optionalRestJsonMember(AwsS3AccessPointDetails),
      ),
      AwsEc2ClientVpnEndpoint: optionalKey(
        optionalRestJsonMember(AwsEc2ClientVpnEndpointDetails),
      ),
      CodeRepository: optionalKey(
        optionalRestJsonMember(CodeRepositoryDetails),
      ),
      AzureResource: optionalKey(
        optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
      ),
      GcpResource: optionalKey(
        optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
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
  readonly AzureResource?: typeof Json.Type;
  readonly GcpResource?: typeof Json.Type;
};

export const Resource: Codec<Resource> = /* @__PURE__ */ suspend(
  (): Codec<Resource> =>
    Struct({
      Type: Schema_String.check(schemaPattern),
      Id: Schema_String.check(schemaPattern),
      Partition: optionalKey(optionalRestJsonMember(Partition)),
      Region: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Provider: optionalKey(optionalRestJsonMember(CloudProviderName)),
      Owner: optionalKey(optionalRestJsonMember(ResourceOwner)),
      ResourceRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Tags: optionalKey(optionalRestJsonMember(FieldMap)),
      DataClassification: optionalKey(
        optionalRestJsonMember(DataClassificationDetails),
      ),
      Details: optionalKey(optionalRestJsonMember(ResourceDetails)),
      ApplicationName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ApplicationArn: optionalKey(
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

export const AwsSecurityFinding: Codec<AwsSecurityFinding> =
  /* @__PURE__ */ suspend(
    (): Codec<AwsSecurityFinding> =>
      Struct({
        SchemaVersion: Schema_String.check(schemaPattern),
        Id: Schema_String.check(schemaPattern),
        ProductArn: Schema_String.check(schemaPattern),
        ProductName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CompanyName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Region: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        GeneratorId: Schema_String.check(schemaPattern),
        AwsAccountId: Schema_String.check(schemaPattern),
        Types: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern)),
          ),
        ),
        FirstObservedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        LastObservedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        CreatedAt: Schema_String.check(schemaPattern),
        UpdatedAt: Schema_String.check(schemaPattern),
        Severity: optionalKey(optionalRestJsonMember(Severity)),
        Confidence: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Criticality: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        Title: Schema_String.check(schemaPattern),
        Description: Schema_String.check(schemaPattern),
        Remediation: optionalKey(optionalRestJsonMember(Remediation)),
        SourceUrl: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        ProductFields: optionalKey(optionalRestJsonMember(FieldMap)),
        UserDefinedFields: optionalKey(optionalRestJsonMember(FieldMap)),
        Malware: optionalKey(optionalRestJsonMember(Schema_Array(Malware))),
        Network: optionalKey(optionalRestJsonMember(Network)),
        NetworkPath: optionalKey(
          optionalRestJsonMember(Schema_Array(NetworkPathComponent)),
        ),
        Process: optionalKey(optionalRestJsonMember(ProcessDetails)),
        Threats: optionalKey(optionalRestJsonMember(Schema_Array(Threat))),
        ThreatIntelIndicators: optionalKey(
          optionalRestJsonMember(Schema_Array(ThreatIntelIndicator)),
        ),
        Resources: Schema_Array(Resource),
        Compliance: optionalKey(optionalRestJsonMember(Compliance)),
        VerificationState: optionalKey(
          optionalRestJsonMember(VerificationState),
        ),
        WorkflowState: optionalKey(optionalRestJsonMember(WorkflowState)),
        Workflow: optionalKey(optionalRestJsonMember(Workflow)),
        RecordState: optionalKey(optionalRestJsonMember(RecordState)),
        RelatedFindings: optionalKey(
          optionalRestJsonMember(Schema_Array(RelatedFinding)),
        ),
        Note: optionalKey(optionalRestJsonMember(Note)),
        Vulnerabilities: optionalKey(
          optionalRestJsonMember(Schema_Array(Vulnerability)),
        ),
        PatchSummary: optionalKey(optionalRestJsonMember(PatchSummary)),
        Action: optionalKey(optionalRestJsonMember(Action)),
        FindingProviderFields: optionalKey(
          optionalRestJsonMember(FindingProviderFields),
        ),
        Sample: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        GeneratorDetails: optionalKey(optionalRestJsonMember(GeneratorDetails)),
        ProcessedAt: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        AwsAccountName: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern)),
        ),
        Detection: optionalKey(optionalRestJsonMember(Detection)),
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
