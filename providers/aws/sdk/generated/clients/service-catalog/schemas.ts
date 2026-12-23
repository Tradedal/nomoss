// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9._-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^[0-9]{12}$)|(^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32})|(^o-[a-z0-9]{10,32}$)|(^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$)|(^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000a\\u000d\\u0020-\\uD7FF\\uE000-\\uFFFD]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z+\\/=]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}|arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:iam::[a-z0-9-\\.]{0,63}:role\\/.{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][-.a-z0-9]{0,62}:codestar-connections:([a-z0-9][-.a-z0-9]{0,62})?:([a-z0-9][-.a-z0-9]{0,62})?:[^/].{0,1023}$",
      "u",
    ),
  ),
);

export const DisableAWSOrganizationsAccessInput =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DisableAWSOrganizationsAccessInput =
  typeof DisableAWSOrganizationsAccessInput.Type;

export const EnableAWSOrganizationsAccessInput =
  DisableAWSOrganizationsAccessInput;

export type EnableAWSOrganizationsAccessInput =
  typeof EnableAWSOrganizationsAccessInput.Type;

export const GetAWSOrganizationsAccessStatusInput =
  DisableAWSOrganizationsAccessInput;

export type GetAWSOrganizationsAccessStatusInput =
  typeof GetAWSOrganizationsAccessStatusInput.Type;

export const AcceptLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "AcceptLanguage" }),
  ),
);

export type AcceptLanguage = typeof AcceptLanguage.Type;

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "Id" }),
  ),
);

export type Id = typeof Id.Type;

export const PortfolioShareType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IMPORTED"),
    Literal("AWS_SERVICECATALOG"),
    Literal("AWS_ORGANIZATIONS"),
  ]).annotate({ identifier: "PortfolioShareType" }),
);

export type PortfolioShareType = typeof PortfolioShareType.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const BudgetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "BudgetName" }),
  ),
);

export type BudgetName = typeof BudgetName.Type;

export const PrincipalARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "PrincipalARN" }),
  ),
);

export type PrincipalARN = typeof PrincipalARN.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IAM"), Literal("IAM_PATTERN")]).annotate({
    identifier: "PrincipalType",
  }),
);

export type PrincipalType = typeof PrincipalType.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const TagOptionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "TagOptionId" }),
  ),
);

export type TagOptionId = typeof TagOptionId.Type;

export const ProductArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1224),
    schemaPattern_3.annotate({ identifier: "ProductArn" }),
  ),
);

export type ProductArn = typeof ProductArn.Type;

export const ProductViewName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8191).annotate({ identifier: "ProductViewName" }),
  ),
);

export type ProductViewName = typeof ProductViewName.Type;

export const SourceProvisioningArtifactPropertiesMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Literal("Id")).annotate({
        identifier: "SourceProvisioningArtifactPropertiesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type SourceProvisioningArtifactPropertiesMap =
  typeof SourceProvisioningArtifactPropertiesMap.Type;

export const CopyOption = /* @__PURE__ */ initializeSchema(() =>
  Literal("CopyTags").annotate({ identifier: "CopyOption" }),
);

export type CopyOption = typeof CopyOption.Type;

export const ConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ConstraintType" }),
  ),
);

export type ConstraintType = typeof ConstraintType.Type;

export const ConstraintDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2000).annotate({ identifier: "ConstraintDescription" }),
  ),
);

export type ConstraintDescription = typeof ConstraintDescription.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("CREATING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const PortfolioDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "PortfolioDisplayName" }),
  ),
);

export type PortfolioDisplayName = typeof PortfolioDisplayName.Type;

export const PortfolioDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2000).annotate({ identifier: "PortfolioDescription" }),
  ),
);

export type PortfolioDescription = typeof PortfolioDescription.Type;

export const ProviderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "ProviderName" }),
  ),
);

export type ProviderName = typeof ProviderName.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const ProductViewOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8191).annotate({ identifier: "ProductViewOwner" }),
  ),
);

export type ProductViewOwner = typeof ProductViewOwner.Type;

export const ProductViewShortDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(8191).annotate({
        identifier: "ProductViewShortDescription",
      }),
    ),
);

export type ProductViewShortDescription =
  typeof ProductViewShortDescription.Type;

export const SupportDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8191).annotate({ identifier: "SupportDescription" }),
  ),
);

export type SupportDescription = typeof SupportDescription.Type;

export const SupportEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(254).annotate({ identifier: "SupportEmail" }),
  ),
);

export type SupportEmail = typeof SupportEmail.Type;

export const SupportUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2083).annotate({ identifier: "SupportUrl" }),
  ),
);

export type SupportUrl = typeof SupportUrl.Type;

export const ProductType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CLOUD_FORMATION_TEMPLATE"),
    Literal("MARKETPLACE"),
    Literal("TERRAFORM_OPEN_SOURCE"),
    Literal("TERRAFORM_CLOUD"),
    Literal("EXTERNAL"),
  ]).annotate({ identifier: "ProductType" }),
);

export type ProductType = typeof ProductType.Type;

export const ProvisionedProductPlanType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CLOUDFORMATION").annotate({
    identifier: "ProvisionedProductPlanType",
  }),
);

export type ProvisionedProductPlanType = typeof ProvisionedProductPlanType.Type;

export const NotificationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1224),
    schemaPattern_3.annotate({ identifier: "NotificationArn" }),
  ),
);

export type NotificationArn = typeof NotificationArn.Type;

export const ProvisionedProductName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "ProvisionedProductName" }),
  ),
);

export type ProvisionedProductName = typeof ProvisionedProductName.Type;

export const ProvisioningArtifactInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "ProvisioningArtifactInfo",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProvisioningArtifactInfo = typeof ProvisioningArtifactInfo.Type;

export const ServiceActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "ServiceActionName" }),
  ),
);

export type ServiceActionName = typeof ServiceActionName.Type;

export const ServiceActionDefinitionType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("SSM_AUTOMATION").annotate({
      identifier: "ServiceActionDefinitionType",
    }),
);

export type ServiceActionDefinitionType =
  typeof ServiceActionDefinitionType.Type;

export const ServiceActionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "ServiceActionDescription" }),
  ),
);

export type ServiceActionDescription = typeof ServiceActionDescription.Type;

export const TagOptionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagOptionKey" }),
  ),
);

export type TagOptionKey = typeof TagOptionKey.Type;

export const TagOptionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagOptionValue" }),
  ),
);

export type TagOptionValue = typeof TagOptionValue.Type;

export const CopyProductStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUCCEEDED"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "CopyProductStatus" }),
);

export type CopyProductStatus = typeof CopyProductStatus.Type;

export const OrganizationNodeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_8.annotate({ identifier: "OrganizationNodeValue" }),
  ),
);

export type OrganizationNodeValue = typeof OrganizationNodeValue.Type;

export const ShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NOT_STARTED"),
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("COMPLETED_WITH_ERRORS"),
    Literal("ERROR"),
  ]).annotate({ identifier: "ShareStatus" }),
);

export type ShareStatus = typeof ShareStatus.Type;

export const DescribePortfolioShareType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCOUNT"),
    Literal("ORGANIZATION"),
    Literal("ORGANIZATIONAL_UNIT"),
    Literal("ORGANIZATION_MEMBER_ACCOUNT"),
  ]).annotate({ identifier: "DescribePortfolioShareType" }),
);

export type DescribePortfolioShareType = typeof DescribePortfolioShareType.Type;

export const PageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2024),
    schemaPattern_9.annotate({ identifier: "PageToken" }),
  ),
);

export type PageToken = typeof PageToken.Type;

export const CloudWatchDashboard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
  }).annotate({ identifier: "CloudWatchDashboard" }),
);

export type CloudWatchDashboard = typeof CloudWatchDashboard.Type;

export const ProvisioningArtifactName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8192).annotate({ identifier: "ProvisioningArtifactName" }),
  ),
);

export type ProvisioningArtifactName = typeof ProvisioningArtifactName.Type;

export const UsageInstruction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "UsageInstruction" }),
);

export type UsageInstruction = typeof UsageInstruction.Type;

export const RecordOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputKey: optionalKey(Schema_String),
    OutputValue: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
  }).annotate({ identifier: "RecordOutput" }),
);

export type RecordOutput = typeof RecordOutput.Type;

export const AccessStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLED"),
    Literal("UNDER_CHANGE"),
    Literal("DISABLED"),
  ]).annotate({ identifier: "AccessStatus" }),
);

export type AccessStatus = typeof AccessStatus.Type;

export const OrganizationNodeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ORGANIZATION"),
    Literal("ORGANIZATIONAL_UNIT"),
    Literal("ACCOUNT"),
  ]).annotate({ identifier: "OrganizationNodeType" }),
);

export type OrganizationNodeType = typeof OrganizationNodeType.Type;

export const ListRecordHistorySearchFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "ListRecordHistorySearchFilter" }),
);

export type ListRecordHistorySearchFilter =
  typeof ListRecordHistorySearchFilter.Type;

export const ResourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Schema_String),
    ARN: optionalKey(Schema_String),
    Name: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ResourceDetail" }),
);

export type ResourceDetail = typeof ResourceDetail.Type;

export const EngineWorkflowToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20000),
    schemaPattern_10.annotate({ identifier: "EngineWorkflowToken" }),
  ),
);

export type EngineWorkflowToken = typeof EngineWorkflowToken.Type;

export const EngineWorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUCCEEDED"), Literal("FAILED")]).annotate({
    identifier: "EngineWorkflowStatus",
  }),
);

export type EngineWorkflowStatus = typeof EngineWorkflowStatus.Type;

export const EngineWorkflowFailureReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9.annotate({ identifier: "EngineWorkflowFailureReason" }),
    ),
);

export type EngineWorkflowFailureReason =
  typeof EngineWorkflowFailureReason.Type;

export const ProductViewFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    isPropertyNames(
      Union([
        Literal("FullTextSearch"),
        Literal("Owner"),
        Literal("ProductType"),
        Literal("SourceProductId"),
      ]),
    ).annotate({
      identifier: "ProductViewFilters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProductViewFilters = typeof ProductViewFilters.Type;

export const ProductViewSortBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Title"),
    Literal("VersionCount"),
    Literal("CreationDate"),
  ]).annotate({ identifier: "ProductViewSortBy" }),
);

export type ProductViewSortBy = typeof ProductViewSortBy.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const ProductSource = /* @__PURE__ */ initializeSchema(() =>
  Literal("ACCOUNT").annotate({ identifier: "ProductSource" }),
);

export type ProductSource = typeof ProductSource.Type;

export const ProvisionedProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    isPropertyNames(Literal("SearchQuery")).annotate({
      identifier: "ProvisionedProductFilters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProvisionedProductFilters = typeof ProvisionedProductFilters.Type;

export const ProvisionedProductNameOrArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1224),
      schemaPattern_11.annotate({ identifier: "ProvisionedProductNameOrArn" }),
    ),
);

export type ProvisionedProductNameOrArn =
  typeof ProvisionedProductNameOrArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const RecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATED"),
    Literal("IN_PROGRESS"),
    Literal("IN_PROGRESS_IN_ERROR"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "RecordStatus" }),
);

export type RecordStatus = typeof RecordStatus.Type;

export const ProvisioningArtifactDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(8192).annotate({
        identifier: "ProvisioningArtifactDescription",
      }),
    ),
);

export type ProvisioningArtifactDescription =
  typeof ProvisioningArtifactDescription.Type;

export const ProvisioningArtifactGuidance = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("DEFAULT"), Literal("DEPRECATED")]).annotate({
      identifier: "ProvisioningArtifactGuidance",
    }),
);

export type ProvisioningArtifactGuidance =
  typeof ProvisioningArtifactGuidance.Type;

export const ServiceActionAssociationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("DUPLICATE_RESOURCE"),
      Literal("INTERNAL_FAILURE"),
      Literal("LIMIT_EXCEEDED"),
      Literal("RESOURCE_NOT_FOUND"),
      Literal("THROTTLING"),
      Literal("INVALID_PARAMETER"),
    ]).annotate({ identifier: "ServiceActionAssociationErrorCode" }),
  );

export type ServiceActionAssociationErrorCode =
  typeof ServiceActionAssociationErrorCode.Type;

export const ServiceActionAssociationErrorMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024).annotate({
        identifier: "ServiceActionAssociationErrorMessage",
      }),
    ),
  );

export type ServiceActionAssociationErrorMessage =
  typeof ServiceActionAssociationErrorMessage.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(150).annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const ProvisioningArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CLOUD_FORMATION_TEMPLATE"),
    Literal("MARKETPLACE_AMI"),
    Literal("MARKETPLACE_CAR"),
    Literal("TERRAFORM_OPEN_SOURCE"),
    Literal("TERRAFORM_CLOUD"),
    Literal("EXTERNAL"),
  ]).annotate({ identifier: "ProvisioningArtifactType" }),
);

export type ProvisioningArtifactType = typeof ProvisioningArtifactType.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CODESTAR").annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const SourceRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "SourceRevision" }),
  ),
);

export type SourceRevision = typeof SourceRevision.Type;

export const ParameterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "ParameterKey" }),
  ),
);

export type ParameterKey = typeof ParameterKey.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096).annotate({ identifier: "ParameterValue" }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const ServiceActionDefinitionValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024).annotate({
        identifier: "ServiceActionDefinitionValue",
      }),
    ),
);

export type ServiceActionDefinitionValue =
  typeof ServiceActionDefinitionValue.Type;

export const ProvisionedProductStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("UNDER_CHANGE"),
    Literal("TAINTED"),
    Literal("ERROR"),
    Literal("PLAN_IN_PROGRESS"),
  ]).annotate({ identifier: "ProvisionedProductStatus" }),
);

export type ProvisionedProductStatus = typeof ProvisionedProductStatus.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1224),
    schemaPattern_12.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const ProvisionedProductPlanStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CREATE_IN_PROGRESS"),
      Literal("CREATE_SUCCESS"),
      Literal("CREATE_FAILED"),
      Literal("EXECUTE_IN_PROGRESS"),
      Literal("EXECUTE_SUCCESS"),
      Literal("EXECUTE_FAILED"),
    ]).annotate({ identifier: "ProvisionedProductPlanStatus" }),
);

export type ProvisionedProductPlanStatus =
  typeof ProvisionedProductPlanStatus.Type;

export const StatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_9.annotate({ identifier: "StatusMessage" }),
  ),
);

export type StatusMessage = typeof StatusMessage.Type;

export const ChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ADD"), Literal("MODIFY"), Literal("REMOVE")]).annotate({
    identifier: "ChangeAction",
  }),
);

export type ChangeAction = typeof ChangeAction.Type;

export const PlanResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "PlanResourceType" }),
  ),
);

export type PlanResourceType = typeof PlanResourceType.Type;

export const Replacement = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TRUE"), Literal("FALSE"), Literal("CONDITIONAL")]).annotate({
    identifier: "Replacement",
  }),
);

export type Replacement = typeof Replacement.Type;

export const ResourceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROPERTIES"),
    Literal("METADATA"),
    Literal("CREATIONPOLICY"),
    Literal("UPDATEPOLICY"),
    Literal("DELETIONPOLICY"),
    Literal("TAGS"),
  ]).annotate({ identifier: "ResourceAttribute" }),
);

export type ResourceAttribute = typeof ResourceAttribute.Type;

export const ParameterConstraints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowedValues: optionalKey(Schema_Array(Schema_String)),
    AllowedPattern: optionalKey(Schema_String),
    ConstraintDescription: optionalKey(Schema_String),
    MaxLength: optionalKey(Schema_String),
    MinLength: optionalKey(Schema_String),
    MaxValue: optionalKey(Schema_String),
    MinValue: optionalKey(Schema_String),
  }).annotate({ identifier: "ParameterConstraints" }),
);

export type ParameterConstraints = typeof ParameterConstraints.Type;

export const ProvisioningArtifactOutputKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_13.annotate({
        identifier: "ProvisioningArtifactOutputKey",
      }),
    ),
);

export type ProvisioningArtifactOutputKey =
  typeof ProvisioningArtifactOutputKey.Type;

export const OutputDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "OutputDescription" }),
  ),
);

export type OutputDescription = typeof OutputDescription.Type;

export const RecordError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
  }).annotate({ identifier: "RecordError" }),
);

export type RecordError = typeof RecordError.Type;

export const ExecutionParameterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "ExecutionParameterKey" }),
  ),
);

export type ExecutionParameterKey = typeof ExecutionParameterKey.Type;

export const ExecutionParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ExecutionParameterType" }),
  ),
);

export type ExecutionParameterType = typeof ExecutionParameterType.Type;

export const ExecutionParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512).annotate({ identifier: "ExecutionParameterValue" }),
  ),
);

export type ExecutionParameterValue = typeof ExecutionParameterValue.Type;

export const AccessLevelFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Account"), Literal("Role"), Literal("User")]).annotate({
    identifier: "AccessLevelFilterKey",
  }),
);

export type AccessLevelFilterKey = typeof AccessLevelFilterKey.Type;

export const StackInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CURRENT"),
    Literal("OUTDATED"),
    Literal("INOPERABLE"),
  ]).annotate({ identifier: "StackInstanceStatus" }),
);

export type StackInstanceStatus = typeof StackInstanceStatus.Type;

export const ProductViewAggregationValue = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Value: optionalKey(Schema_String),
      ApproximateCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "ProductViewAggregationValue" }),
);

export type ProductViewAggregationValue =
  typeof ProductViewAggregationValue.Type;

export const StackSetOperationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATE"), Literal("UPDATE"), Literal("DELETE")]).annotate({
    identifier: "StackSetOperationType",
  }),
);

export type StackSetOperationType = typeof StackSetOperationType.Type;

export const PropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "PropertyValue" }),
  ),
);

export type PropertyValue = typeof PropertyValue.Type;

export const EvaluationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STATIC"), Literal("DYNAMIC")]).annotate({
    identifier: "EvaluationType",
  }),
);

export type EvaluationType = typeof EvaluationType.Type;

export const RecordTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_14.annotate({ identifier: "RecordTagKey" }),
  ),
);

export type RecordTagKey = typeof RecordTagKey.Type;

export const RecordTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_14.annotate({ identifier: "RecordTagValue" }),
  ),
);

export type RecordTagValue = typeof RecordTagValue.Type;

export const UniqueTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_15.annotate({ identifier: "UniqueTagKey" }),
  ),
);

export type UniqueTagKey = typeof UniqueTagKey.Type;

export const UniqueTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_15.annotate({ identifier: "UniqueTagValue" }),
  ),
);

export type UniqueTagValue = typeof UniqueTagValue.Type;

export const CodeStarConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1224),
    schemaPattern_16.annotate({ identifier: "CodeStarConnectionArn" }),
  ),
);

export type CodeStarConnectionArn = typeof CodeStarConnectionArn.Type;

export const Repository = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "Repository" }),
  ),
);

export type Repository = typeof Repository.Type;

export const RepositoryBranch = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(250).annotate({ identifier: "RepositoryBranch" }),
  ),
);

export type RepositoryBranch = typeof RepositoryBranch.Type;

export const RepositoryArtifactPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "RepositoryArtifactPath" }),
  ),
);

export type RepositoryArtifactPath = typeof RepositoryArtifactPath.Type;

export const LastSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUCCEEDED"), Literal("FAILED")]).annotate({
    identifier: "LastSyncStatus",
  }),
);

export type LastSyncStatus = typeof LastSyncStatus.Type;

export const RequiresRecreation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NEVER"),
    Literal("CONDITIONALLY"),
    Literal("ALWAYS"),
  ]).annotate({ identifier: "RequiresRecreation" }),
);

export type RequiresRecreation = typeof RequiresRecreation.Type;

export const AssociateProductWithPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProductId: Id,
      PortfolioId: Id,
      SourcePortfolioId: optionalKey(Id),
    }),
  );

export type AssociateProductWithPortfolioInput =
  typeof AssociateProductWithPortfolioInput.Type;

export const CopyProductOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CopyProductToken: optionalKey(Id),
  }),
);

export type CopyProductOutput = typeof CopyProductOutput.Type;

export const CreatePortfolioShareOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PortfolioShareToken: optionalKey(Id),
  }),
);

export type CreatePortfolioShareOutput = typeof CreatePortfolioShareOutput.Type;

export const DeleteConstraintInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    Id: Id,
  }),
);

export type DeleteConstraintInput = typeof DeleteConstraintInput.Type;

export const DeletePortfolioInput = DeleteConstraintInput;

export type DeletePortfolioInput = typeof DeletePortfolioInput.Type;

export const DeletePortfolioShareOutput = CreatePortfolioShareOutput;

export type DeletePortfolioShareOutput = typeof DeletePortfolioShareOutput.Type;

export const DeleteProductInput = DeleteConstraintInput;

export type DeleteProductInput = typeof DeleteProductInput.Type;

export const DeleteProvisionedProductPlanInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PlanId: Id,
      IgnoreErrors: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type DeleteProvisionedProductPlanInput =
  typeof DeleteProvisionedProductPlanInput.Type;

export const DeleteProvisioningArtifactInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProductId: Id,
      ProvisioningArtifactId: Id,
    }),
);

export type DeleteProvisioningArtifactInput =
  typeof DeleteProvisioningArtifactInput.Type;

export const DescribeConstraintInput = DeleteConstraintInput;

export type DescribeConstraintInput = typeof DescribeConstraintInput.Type;

export const DescribeCopyProductStatusInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      CopyProductToken: Id,
    }),
);

export type DescribeCopyProductStatusInput =
  typeof DescribeCopyProductStatusInput.Type;

export const DescribePortfolioInput = DeleteConstraintInput;

export type DescribePortfolioInput = typeof DescribePortfolioInput.Type;

export const DescribePortfolioShareStatusInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PortfolioShareToken: Id,
    }),
  );

export type DescribePortfolioShareStatusInput =
  typeof DescribePortfolioShareStatusInput.Type;

export const DescribeProductViewInput = DeleteConstraintInput;

export type DescribeProductViewInput = typeof DescribeProductViewInput.Type;

export const DescribeServiceActionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Id,
    AcceptLanguage: optionalKey(AcceptLanguage),
  }),
);

export type DescribeServiceActionInput = typeof DescribeServiceActionInput.Type;

export const DescribeServiceActionExecutionParametersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisionedProductId: Id,
      ServiceActionId: Id,
      AcceptLanguage: optionalKey(AcceptLanguage),
    }),
  );

export type DescribeServiceActionExecutionParametersInput =
  typeof DescribeServiceActionExecutionParametersInput.Type;

export const DisassociateProductFromPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProductId: Id,
      PortfolioId: Id,
    }),
  );

export type DisassociateProductFromPortfolioInput =
  typeof DisassociateProductFromPortfolioInput.Type;

export const ListProvisioningArtifactsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProductId: Id,
    }),
);

export type ListProvisioningArtifactsInput =
  typeof ListProvisioningArtifactsInput.Type;

export const ServiceActionAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServiceActionId: Id,
    ProductId: Id,
    ProvisioningArtifactId: Id,
  }).annotate({ identifier: "ServiceActionAssociation" }),
);

export type ServiceActionAssociation = typeof ServiceActionAssociation.Type;

export const LaunchPath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Id),
    Name: optionalKey(Schema_String),
  }).annotate({ identifier: "LaunchPath" }),
);

export type LaunchPath = typeof LaunchPath.Type;

export const AcceptPortfolioShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    PortfolioId: Id,
    PortfolioShareType: optionalKey(PortfolioShareType),
  }),
);

export type AcceptPortfolioShareInput = typeof AcceptPortfolioShareInput.Type;

export const RejectPortfolioShareInput = AcceptPortfolioShareInput;

export type RejectPortfolioShareInput = typeof RejectPortfolioShareInput.Type;

export const InvalidParametersException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
  }),
);

export type InvalidParametersException = typeof InvalidParametersException.Type;

export const LimitExceededException = InvalidParametersException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceNotFoundException = InvalidParametersException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DuplicateResourceException = InvalidParametersException;

export type DuplicateResourceException = typeof DuplicateResourceException.Type;

export const InvalidStateException = InvalidParametersException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const TagOptionNotMigratedException = InvalidParametersException;

export type TagOptionNotMigratedException =
  typeof TagOptionNotMigratedException.Type;

export const OperationNotSupportedException = InvalidParametersException;

export type OperationNotSupportedException =
  typeof OperationNotSupportedException.Type;

export const ResourceInUseException = InvalidParametersException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const AssociateBudgetWithResourceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BudgetName: BudgetName,
      ResourceId: Id,
    }),
  );

export type AssociateBudgetWithResourceInput =
  typeof AssociateBudgetWithResourceInput.Type;

export const DisassociateBudgetFromResourceInput =
  AssociateBudgetWithResourceInput;

export type DisassociateBudgetFromResourceInput =
  typeof DisassociateBudgetFromResourceInput.Type;

export const BudgetDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BudgetName: optionalKey(BudgetName),
  }).annotate({ identifier: "BudgetDetail" }),
);

export type BudgetDetail = typeof BudgetDetail.Type;

export const AssociatePrincipalWithPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PortfolioId: Id,
      PrincipalARN: PrincipalARN,
      PrincipalType: PrincipalType,
    }),
  );

export type AssociatePrincipalWithPortfolioInput =
  typeof AssociatePrincipalWithPortfolioInput.Type;

export const DisassociatePrincipalFromPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PortfolioId: Id,
      PrincipalARN: PrincipalARN,
      PrincipalType: optionalKey(PrincipalType),
    }),
  );

export type DisassociatePrincipalFromPortfolioInput =
  typeof DisassociatePrincipalFromPortfolioInput.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrincipalARN: optionalKey(PrincipalARN),
    PrincipalType: optionalKey(PrincipalType),
  }).annotate({ identifier: "Principal" }),
);

export type Principal = typeof Principal.Type;

export const AssociateServiceActionWithProvisioningArtifactInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductId: Id,
      ProvisioningArtifactId: Id,
      ServiceActionId: Id,
      AcceptLanguage: optionalKey(AcceptLanguage),
      IdempotencyToken: optionalKey(IdempotencyToken),
    }),
  );

export type AssociateServiceActionWithProvisioningArtifactInput =
  typeof AssociateServiceActionWithProvisioningArtifactInput.Type;

export const DeleteServiceActionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Id,
    AcceptLanguage: optionalKey(AcceptLanguage),
    IdempotencyToken: optionalKey(IdempotencyToken),
  }),
);

export type DeleteServiceActionInput = typeof DeleteServiceActionInput.Type;

export const DisassociateServiceActionFromProvisioningArtifactInput =
  AssociateServiceActionWithProvisioningArtifactInput;

export type DisassociateServiceActionFromProvisioningArtifactInput =
  typeof DisassociateServiceActionFromProvisioningArtifactInput.Type;

export const ExecuteProvisionedProductPlanInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PlanId: Id,
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type ExecuteProvisionedProductPlanInput =
  typeof ExecuteProvisionedProductPlanInput.Type;

export const AssociateTagOptionWithResourceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceId: Schema_String,
      TagOptionId: TagOptionId,
    }),
  );

export type AssociateTagOptionWithResourceInput =
  typeof AssociateTagOptionWithResourceInput.Type;

export const DeleteTagOptionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: TagOptionId,
  }),
);

export type DeleteTagOptionInput = typeof DeleteTagOptionInput.Type;

export const DescribeTagOptionInput = DeleteTagOptionInput;

export type DescribeTagOptionInput = typeof DescribeTagOptionInput.Type;

export const DisassociateTagOptionFromResourceInput =
  AssociateTagOptionWithResourceInput;

export type DisassociateTagOptionFromResourceInput =
  typeof DisassociateTagOptionFromResourceInput.Type;

export const DescribeProductInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    Id: optionalKey(Id),
    Name: optionalKey(ProductViewName),
  }),
);

export type DescribeProductInput = typeof DescribeProductInput.Type;

export const DescribeProductAsAdminInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      Id: optionalKey(Id),
      Name: optionalKey(ProductViewName),
      SourcePortfolioId: optionalKey(Id),
    }),
);

export type DescribeProductAsAdminInput =
  typeof DescribeProductAsAdminInput.Type;

export const CopyProductInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    SourceProductArn: ProductArn,
    TargetProductId: optionalKey(Id),
    TargetProductName: optionalKey(ProductViewName),
    SourceProvisioningArtifactIdentifiers: optionalKey(
      Schema_Array(SourceProvisioningArtifactPropertiesMap),
    ),
    CopyOptions: optionalKey(Schema_Array(CopyOption)),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CopyProductInput = typeof CopyProductInput.Type;

export const CreateConstraintInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    PortfolioId: Id,
    ProductId: Id,
    Parameters: Schema_String,
    Type: ConstraintType,
    Description: optionalKey(ConstraintDescription),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CreateConstraintInput = typeof CreateConstraintInput.Type;

export const UpdateConstraintInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    Id: Id,
    Description: optionalKey(ConstraintDescription),
    Parameters: optionalKey(Schema_String),
  }),
);

export type UpdateConstraintInput = typeof UpdateConstraintInput.Type;

export const ConstraintSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(ConstraintType),
    Description: optionalKey(ConstraintDescription),
  }).annotate({ identifier: "ConstraintSummary" }),
);

export type ConstraintSummary = typeof ConstraintSummary.Type;

export const ConstraintDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConstraintId: optionalKey(Id),
    Type: optionalKey(ConstraintType),
    Description: optionalKey(ConstraintDescription),
    Owner: optionalKey(AccountId),
    ProductId: optionalKey(Id),
    PortfolioId: optionalKey(Id),
  }).annotate({ identifier: "ConstraintDetail" }),
);

export type ConstraintDetail = typeof ConstraintDetail.Type;

export const ProvisioningArtifactPreferences = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackSetAccounts: optionalKey(Schema_Array(AccountId)),
      StackSetRegions: optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "ProvisioningArtifactPreferences" }),
);

export type ProvisioningArtifactPreferences =
  typeof ProvisioningArtifactPreferences.Type;

export const ProvisioningPreferences = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetAccounts: optionalKey(Schema_Array(AccountId)),
    StackSetRegions: optionalKey(Schema_Array(Schema_String)),
    StackSetFailureToleranceCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    StackSetFailureTolerancePercentage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    StackSetMaxConcurrencyCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    StackSetMaxConcurrencyPercentage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ProvisioningPreferences" }),
);

export type ProvisioningPreferences = typeof ProvisioningPreferences.Type;

export const ShareError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Accounts: optionalKey(Schema_Array(AccountId)),
    Message: optionalKey(Schema_String),
    Error: optionalKey(Schema_String),
  }).annotate({ identifier: "ShareError" }),
);

export type ShareError = typeof ShareError.Type;

export const ProductViewSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Id),
    ProductId: optionalKey(Id),
    Name: optionalKey(ProductViewName),
    Owner: optionalKey(ProductViewOwner),
    ShortDescription: optionalKey(ProductViewShortDescription),
    Type: optionalKey(ProductType),
    Distributor: optionalKey(Schema_String),
    HasDefaultPath: optionalKey(Schema_Boolean.annotate({ default: false })),
    SupportEmail: optionalKey(SupportEmail),
    SupportDescription: optionalKey(SupportDescription),
    SupportUrl: optionalKey(SupportUrl),
  }).annotate({ identifier: "ProductViewSummary" }),
);

export type ProductViewSummary = typeof ProductViewSummary.Type;

export const CreateProvisionedProductPlanOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PlanName: optionalKey(Schema_String),
      PlanId: optionalKey(Id),
      ProvisionProductId: optionalKey(Id),
      ProvisionedProductName: optionalKey(ProvisionedProductName),
      ProvisioningArtifactId: optionalKey(Id),
    }),
  );

export type CreateProvisionedProductPlanOutput =
  typeof CreateProvisionedProductPlanOutput.Type;

export const DescribeProvisionedProductInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      Id: optionalKey(Id),
      Name: optionalKey(ProvisionedProductName),
    }),
);

export type DescribeProvisionedProductInput =
  typeof DescribeProvisionedProductInput.Type;

export const ImportAsProvisionedProductInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProductId: Id,
      ProvisioningArtifactId: Id,
      ProvisionedProductName: ProvisionedProductName,
      PhysicalId: Schema_String,
      IdempotencyToken: IdempotencyToken,
    }),
);

export type ImportAsProvisionedProductInput =
  typeof ImportAsProvisionedProductInput.Type;

export const ProvisionedProductPlanSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PlanName: optionalKey(Schema_String),
      PlanId: optionalKey(Id),
      ProvisionProductId: optionalKey(Id),
      ProvisionProductName: optionalKey(ProvisionedProductName),
      PlanType: optionalKey(ProvisionedProductPlanType),
      ProvisioningArtifactId: optionalKey(Id),
    }).annotate({ identifier: "ProvisionedProductPlanSummary" }),
);

export type ProvisionedProductPlanSummary =
  typeof ProvisionedProductPlanSummary.Type;

export const ServiceActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Id),
    Name: optionalKey(ServiceActionName),
    Description: optionalKey(ServiceActionDescription),
    DefinitionType: optionalKey(ServiceActionDefinitionType),
  }).annotate({ identifier: "ServiceActionSummary" }),
);

export type ServiceActionSummary = typeof ServiceActionSummary.Type;

export const CreateTagOptionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagOptionKey,
    Value: TagOptionValue,
  }),
);

export type CreateTagOptionInput = typeof CreateTagOptionInput.Type;

export const UpdateTagOptionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: TagOptionId,
    Value: optionalKey(TagOptionValue),
    Active: optionalKey(Schema_Boolean),
  }),
);

export type UpdateTagOptionInput = typeof UpdateTagOptionInput.Type;

export const TagOptionDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagOptionKey),
    Value: optionalKey(TagOptionValue),
    Active: optionalKey(Schema_Boolean),
    Id: optionalKey(TagOptionId),
    Owner: optionalKey(Schema_String),
  }).annotate({ identifier: "TagOptionDetail" }),
);

export type TagOptionDetail = typeof TagOptionDetail.Type;

export const TagOptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagOptionKey),
    Values: optionalKey(Schema_Array(TagOptionValue)),
  }).annotate({ identifier: "TagOptionSummary" }),
);

export type TagOptionSummary = typeof TagOptionSummary.Type;

export const ListTagOptionsFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagOptionKey),
    Value: optionalKey(TagOptionValue),
    Active: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ListTagOptionsFilters" }),
);

export type ListTagOptionsFilters = typeof ListTagOptionsFilters.Type;

export const DescribeCopyProductStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CopyProductStatus: optionalKey(CopyProductStatus),
      TargetProductId: optionalKey(Id),
      StatusDetail: optionalKey(Schema_String),
    }),
);

export type DescribeCopyProductStatusOutput =
  typeof DescribeCopyProductStatusOutput.Type;

export const UpdatePortfolioShareOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PortfolioShareToken: optionalKey(Id),
    Status: optionalKey(ShareStatus),
  }),
);

export type UpdatePortfolioShareOutput = typeof UpdatePortfolioShareOutput.Type;

export const PortfolioShareDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrincipalId: optionalKey(Id),
    Type: optionalKey(DescribePortfolioShareType),
    Accepted: optionalKey(Schema_Boolean.annotate({ default: false })),
    ShareTagOptions: optionalKey(Schema_Boolean.annotate({ default: false })),
    SharePrincipals: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "PortfolioShareDetail" }),
);

export type PortfolioShareDetail = typeof PortfolioShareDetail.Type;

export const DescribePortfolioSharesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PortfolioId: Id,
      Type: DescribePortfolioShareType,
      PageToken: optionalKey(PageToken),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribePortfolioSharesInput =
  typeof DescribePortfolioSharesInput.Type;

export const DescribeProvisionedProductPlanInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PlanId: Id,
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
    }),
  );

export type DescribeProvisionedProductPlanInput =
  typeof DescribeProvisionedProductPlanInput.Type;

export const DescribeRecordInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    Id: Id,
    PageToken: optionalKey(PageToken),
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type DescribeRecordInput = typeof DescribeRecordInput.Type;

export const GetProvisionedProductOutputsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProvisionedProductId: optionalKey(Id),
      ProvisionedProductName: optionalKey(ProvisionedProductName),
      OutputKeys: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(60)),
      ),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
    }),
  );

export type GetProvisionedProductOutputsInput =
  typeof GetProvisionedProductOutputsInput.Type;

export const ListAcceptedPortfolioSharesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PageToken: optionalKey(PageToken),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      PortfolioShareType: optionalKey(PortfolioShareType),
    }),
  );

export type ListAcceptedPortfolioSharesInput =
  typeof ListAcceptedPortfolioSharesInput.Type;

export const ListBudgetsForResourceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ResourceId: Id,
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
    }),
);

export type ListBudgetsForResourceInput =
  typeof ListBudgetsForResourceInput.Type;

export const ListConstraintsForPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PortfolioId: Id,
      ProductId: optionalKey(Id),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
    }),
  );

export type ListConstraintsForPortfolioInput =
  typeof ListConstraintsForPortfolioInput.Type;

export const ListLaunchPathsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    ProductId: Id,
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    PageToken: optionalKey(PageToken),
  }),
);

export type ListLaunchPathsInput = typeof ListLaunchPathsInput.Type;

export const ListPortfolioAccessInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    PortfolioId: Id,
    OrganizationParentId: optionalKey(Id),
    PageToken: optionalKey(PageToken),
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListPortfolioAccessInput = typeof ListPortfolioAccessInput.Type;

export const ListPortfolioAccessOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountIds: optionalKey(Schema_Array(AccountId)),
    NextPageToken: optionalKey(PageToken),
  }),
);

export type ListPortfolioAccessOutput = typeof ListPortfolioAccessOutput.Type;

export const ListPortfoliosInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    PageToken: optionalKey(PageToken),
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListPortfoliosInput = typeof ListPortfoliosInput.Type;

export const ListPortfoliosForProductInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProductId: Id,
      PageToken: optionalKey(PageToken),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListPortfoliosForProductInput =
  typeof ListPortfoliosForProductInput.Type;

export const ListPrincipalsForPortfolioInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PortfolioId: Id,
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
    }),
);

export type ListPrincipalsForPortfolioInput =
  typeof ListPrincipalsForPortfolioInput.Type;

export const ListProvisioningArtifactsForServiceActionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServiceActionId: Id,
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
      AcceptLanguage: optionalKey(AcceptLanguage),
    }),
  );

export type ListProvisioningArtifactsForServiceActionInput =
  typeof ListProvisioningArtifactsForServiceActionInput.Type;

export const ListResourcesForTagOptionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TagOptionId: TagOptionId,
      ResourceType: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
    }),
);

export type ListResourcesForTagOptionInput =
  typeof ListResourcesForTagOptionInput.Type;

export const ListServiceActionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    PageToken: optionalKey(PageToken),
  }),
);

export type ListServiceActionsInput = typeof ListServiceActionsInput.Type;

export const ListServiceActionsForProvisioningArtifactInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductId: Id,
      ProvisioningArtifactId: Id,
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
      AcceptLanguage: optionalKey(AcceptLanguage),
    }),
  );

export type ListServiceActionsForProvisioningArtifactInput =
  typeof ListServiceActionsForProvisioningArtifactInput.Type;

export const ListStackInstancesForProvisionedProductInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProvisionedProductId: Id,
      PageToken: optionalKey(PageToken),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListStackInstancesForProvisionedProductInput =
  typeof ListStackInstancesForProvisionedProductInput.Type;

export const DescribeProvisioningArtifactInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProvisioningArtifactId: optionalKey(Id),
      ProductId: optionalKey(Id),
      ProvisioningArtifactName: optionalKey(ProvisioningArtifactName),
      ProductName: optionalKey(ProductViewName),
      Verbose: optionalKey(Schema_Boolean.annotate({ default: false })),
      IncludeProvisioningArtifactParameters: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type DescribeProvisioningArtifactInput =
  typeof DescribeProvisioningArtifactInput.Type;

export const DescribeProvisioningParametersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProductId: optionalKey(Id),
      ProductName: optionalKey(ProductViewName),
      ProvisioningArtifactId: optionalKey(Id),
      ProvisioningArtifactName: optionalKey(ProvisioningArtifactName),
      PathId: optionalKey(Id),
      PathName: optionalKey(PortfolioDisplayName),
    }),
  );

export type DescribeProvisioningParametersInput =
  typeof DescribeProvisioningParametersInput.Type;

export const GetProvisionedProductOutputsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Outputs: optionalKey(Schema_Array(RecordOutput)),
      NextPageToken: optionalKey(PageToken),
    }),
  );

export type GetProvisionedProductOutputsOutput =
  typeof GetProvisionedProductOutputsOutput.Type;

export const GetAWSOrganizationsAccessStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessStatus: optionalKey(AccessStatus),
    }),
  );

export type GetAWSOrganizationsAccessStatusOutput =
  typeof GetAWSOrganizationsAccessStatusOutput.Type;

export const ListOrganizationPortfolioAccessInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PortfolioId: Id,
      OrganizationNodeType: OrganizationNodeType,
      PageToken: optionalKey(PageToken),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListOrganizationPortfolioAccessInput =
  typeof ListOrganizationPortfolioAccessInput.Type;

export const OrganizationNode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(OrganizationNodeType),
    Value: optionalKey(OrganizationNodeValue),
  }).annotate({ identifier: "OrganizationNode" }),
);

export type OrganizationNode = typeof OrganizationNode.Type;

export const ListResourcesForTagOptionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceDetails: optionalKey(Schema_Array(ResourceDetail)),
      PageToken: optionalKey(PageToken),
    }),
);

export type ListResourcesForTagOptionOutput =
  typeof ListResourcesForTagOptionOutput.Type;

export const NotifyTerminateProvisionedProductEngineWorkflowResultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkflowToken: EngineWorkflowToken,
      RecordId: Id,
      Status: EngineWorkflowStatus,
      FailureReason: optionalKey(EngineWorkflowFailureReason),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type NotifyTerminateProvisionedProductEngineWorkflowResultInput =
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultInput.Type;

export const NotifyUpdateProvisionedProductEngineWorkflowResultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkflowToken: EngineWorkflowToken,
      RecordId: Id,
      Status: EngineWorkflowStatus,
      FailureReason: optionalKey(EngineWorkflowFailureReason),
      Outputs: optionalKey(Schema_Array(RecordOutput)),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type NotifyUpdateProvisionedProductEngineWorkflowResultInput =
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultInput.Type;

export const SearchProductsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    Filters: optionalKey(ProductViewFilters),
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    SortBy: optionalKey(ProductViewSortBy),
    SortOrder: optionalKey(SortOrder),
    PageToken: optionalKey(PageToken),
  }),
);

export type SearchProductsInput = typeof SearchProductsInput.Type;

export const SearchProductsAsAdminInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    PortfolioId: optionalKey(Id),
    Filters: optionalKey(ProductViewFilters),
    SortBy: optionalKey(ProductViewSortBy),
    SortOrder: optionalKey(SortOrder),
    PageToken: optionalKey(PageToken),
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    ProductSource: optionalKey(ProductSource),
  }),
);

export type SearchProductsAsAdminInput = typeof SearchProductsAsAdminInput.Type;

export const TerminateProvisionedProductInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisionedProductName: optionalKey(ProvisionedProductNameOrArn),
      ProvisionedProductId: optionalKey(Id),
      TerminateToken: IdempotencyToken,
      IgnoreErrors: optionalKey(Schema_Boolean.annotate({ default: false })),
      AcceptLanguage: optionalKey(AcceptLanguage),
      RetainPhysicalResources: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type TerminateProvisionedProductInput =
  typeof TerminateProvisionedProductInput.Type;

export const ProvisioningArtifactSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(Id),
      Name: optionalKey(ProvisioningArtifactName),
      Description: optionalKey(ProvisioningArtifactDescription),
      CreatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ProvisioningArtifactMetadata: optionalKey(ProvisioningArtifactInfo),
    }).annotate({ identifier: "ProvisioningArtifactSummary" }),
);

export type ProvisioningArtifactSummary =
  typeof ProvisioningArtifactSummary.Type;

export const UpdateProvisioningArtifactInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProductId: Id,
      ProvisioningArtifactId: Id,
      Name: optionalKey(ProvisioningArtifactName),
      Description: optionalKey(ProvisioningArtifactDescription),
      Active: optionalKey(Schema_Boolean),
      Guidance: optionalKey(ProvisioningArtifactGuidance),
    }),
);

export type UpdateProvisioningArtifactInput =
  typeof UpdateProvisioningArtifactInput.Type;

export const ProvisioningArtifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Id),
    Name: optionalKey(ProvisioningArtifactName),
    Description: optionalKey(ProvisioningArtifactDescription),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Guidance: optionalKey(ProvisioningArtifactGuidance),
  }).annotate({ identifier: "ProvisioningArtifact" }),
);

export type ProvisioningArtifact = typeof ProvisioningArtifact.Type;

export const FailedServiceActionAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServiceActionId: optionalKey(Id),
      ProductId: optionalKey(Id),
      ProvisioningArtifactId: optionalKey(Id),
      ErrorCode: optionalKey(ServiceActionAssociationErrorCode),
      ErrorMessage: optionalKey(ServiceActionAssociationErrorMessage),
    }).annotate({ identifier: "FailedServiceActionAssociation" }),
);

export type FailedServiceActionAssociation =
  typeof FailedServiceActionAssociation.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PortfolioDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Id),
    ARN: optionalKey(ResourceARN),
    DisplayName: optionalKey(PortfolioDisplayName),
    Description: optionalKey(PortfolioDescription),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ProviderName: optionalKey(ProviderName),
  }).annotate({ identifier: "PortfolioDetail" }),
);

export type PortfolioDetail = typeof PortfolioDetail.Type;

export const ProvisioningArtifactProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(ProvisioningArtifactName),
      Description: optionalKey(ProvisioningArtifactDescription),
      Info: optionalKey(ProvisioningArtifactInfo),
      Type: optionalKey(ProvisioningArtifactType),
      DisableTemplateValidation: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ProvisioningArtifactProperties" }),
);

export type ProvisioningArtifactProperties =
  typeof ProvisioningArtifactProperties.Type;

export const ProvisioningArtifactDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Id),
    Name: optionalKey(ProvisioningArtifactName),
    Description: optionalKey(ProvisioningArtifactName),
    Type: optionalKey(ProvisioningArtifactType),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Active: optionalKey(Schema_Boolean),
    Guidance: optionalKey(ProvisioningArtifactGuidance),
    SourceRevision: optionalKey(SourceRevision),
  }).annotate({ identifier: "ProvisioningArtifactDetail" }),
);

export type ProvisioningArtifactDetail = typeof ProvisioningArtifactDetail.Type;

export const UpdateProvisioningParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: optionalKey(ParameterKey),
      Value: optionalKey(ParameterValue),
      UsePreviousValue: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "UpdateProvisioningParameter" }),
);

export type UpdateProvisioningParameter =
  typeof UpdateProvisioningParameter.Type;

export const ProvisioningParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(ParameterKey),
    Value: optionalKey(ParameterValue),
  }).annotate({ identifier: "ProvisioningParameter" }),
);

export type ProvisioningParameter = typeof ProvisioningParameter.Type;

export const ServiceActionDefinitionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ServiceActionDefinitionValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Union([
        Literal("Name"),
        Literal("Version"),
        Literal("AssumeRole"),
        Literal("Parameters"),
      ]),
    ).annotate({
      identifier: "ServiceActionDefinitionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ServiceActionDefinitionMap = typeof ServiceActionDefinitionMap.Type;

export const ProvisionedProductDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(ProvisionedProductNameOrArn),
    Arn: optionalKey(ProvisionedProductNameOrArn),
    Type: optionalKey(Schema_String),
    Id: optionalKey(Schema_String),
    Status: optionalKey(ProvisionedProductStatus),
    StatusMessage: optionalKey(Schema_String),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IdempotencyToken: optionalKey(IdempotencyToken),
    LastRecordId: optionalKey(Schema_String),
    LastProvisioningRecordId: optionalKey(Id),
    LastSuccessfulProvisioningRecordId: optionalKey(Id),
    ProductId: optionalKey(Id),
    ProvisioningArtifactId: optionalKey(Id),
    LaunchRoleArn: optionalKey(RoleArn),
  }).annotate({ identifier: "ProvisionedProductDetail" }),
);

export type ProvisionedProductDetail = typeof ProvisionedProductDetail.Type;

export const ProvisioningArtifactParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParameterKey: optionalKey(ParameterKey),
      DefaultValue: optionalKey(Schema_String),
      ParameterType: optionalKey(Schema_String),
      IsNoEcho: optionalKey(Schema_Boolean.annotate({ default: false })),
      Description: optionalKey(Schema_String),
      ParameterConstraints: optionalKey(ParameterConstraints),
    }).annotate({ identifier: "ProvisioningArtifactParameter" }),
);

export type ProvisioningArtifactParameter =
  typeof ProvisioningArtifactParameter.Type;

export const ProvisioningArtifactOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(ProvisioningArtifactOutputKey),
    Description: optionalKey(OutputDescription),
  }).annotate({ identifier: "ProvisioningArtifactOutput" }),
);

export type ProvisioningArtifactOutput = typeof ProvisioningArtifactOutput.Type;

export const ExecutionParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(ExecutionParameterKey),
    Type: optionalKey(ExecutionParameterType),
    DefaultValues: optionalKey(
      Schema_Array(ExecutionParameterValue).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    ),
  }).annotate({ identifier: "ExecutionParameter" }),
);

export type ExecutionParameter = typeof ExecutionParameter.Type;

export const ExecutionParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(ExecutionParameterValue).check(
      isMinLength(0),
      isMaxLength(25),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    ).annotate({
      identifier: "ExecutionParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExecutionParameterMap = typeof ExecutionParameterMap.Type;

export const AccessLevelFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(AccessLevelFilterKey),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "AccessLevelFilter" }),
);

export type AccessLevelFilter = typeof AccessLevelFilter.Type;

export const StackInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Account: optionalKey(AccountId),
    Region: optionalKey(Schema_String),
    StackInstanceStatus: optionalKey(StackInstanceStatus),
  }).annotate({ identifier: "StackInstance" }),
);

export type StackInstance = typeof StackInstance.Type;

export const ProductViewAggregations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(ProductViewAggregationValue)).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ProductViewAggregations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProductViewAggregations = typeof ProductViewAggregations.Type;

export const UpdateProvisioningPreferences = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackSetAccounts: optionalKey(Schema_Array(AccountId)),
      StackSetRegions: optionalKey(Schema_Array(Schema_String)),
      StackSetFailureToleranceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      StackSetFailureTolerancePercentage: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      StackSetMaxConcurrencyCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      StackSetMaxConcurrencyPercentage: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      StackSetOperationType: optionalKey(StackSetOperationType),
    }).annotate({ identifier: "UpdateProvisioningPreferences" }),
);

export type UpdateProvisioningPreferences =
  typeof UpdateProvisioningPreferences.Type;

export const ProvisionedProductProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, PropertyValue).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      isPropertyNames(
        Union([Literal("OWNER"), Literal("LAUNCH_ROLE")]),
      ).annotate({
        identifier: "ProvisionedProductProperties",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ProvisionedProductProperties =
  typeof ProvisionedProductProperties.Type;

export const RecordTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(RecordTagKey),
    Value: optionalKey(RecordTagValue),
  }).annotate({ identifier: "RecordTag" }),
);

export type RecordTag = typeof RecordTag.Type;

export const UniqueTagResourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: optionalKey(UniqueTagKey),
      Value: optionalKey(UniqueTagValue),
    }).annotate({ identifier: "UniqueTagResourceIdentifier" }),
);

export type UniqueTagResourceIdentifier =
  typeof UniqueTagResourceIdentifier.Type;

export const CodeStarParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionArn: CodeStarConnectionArn,
    Repository: Repository,
    Branch: RepositoryBranch,
    ArtifactPath: RepositoryArtifactPath,
  }).annotate({ identifier: "CodeStarParameters" }),
);

export type CodeStarParameters = typeof CodeStarParameters.Type;

export const LastSync = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LastSyncTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSyncStatus: optionalKey(LastSyncStatus),
    LastSyncStatusMessage: optionalKey(Schema_String),
    LastSuccessfulSyncTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSuccessfulSyncProvisioningArtifactId: optionalKey(Id),
  }).annotate({ identifier: "LastSync" }),
);

export type LastSync = typeof LastSync.Type;

export const ResourceTargetDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attribute: optionalKey(ResourceAttribute),
    Name: optionalKey(Schema_String),
    RequiresRecreation: optionalKey(RequiresRecreation),
  }).annotate({ identifier: "ResourceTargetDefinition" }),
);

export type ResourceTargetDefinition = typeof ResourceTargetDefinition.Type;

export const BatchAssociateServiceActionWithProvisioningArtifactInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServiceActionAssociations: Schema_Array(ServiceActionAssociation).check(
        isMinLength(1),
        isMaxLength(50),
      ),
      AcceptLanguage: optionalKey(AcceptLanguage),
    }),
  );

export type BatchAssociateServiceActionWithProvisioningArtifactInput =
  typeof BatchAssociateServiceActionWithProvisioningArtifactInput.Type;

export const BatchDisassociateServiceActionFromProvisioningArtifactInput =
  BatchAssociateServiceActionWithProvisioningArtifactInput;

export type BatchDisassociateServiceActionFromProvisioningArtifactInput =
  typeof BatchDisassociateServiceActionFromProvisioningArtifactInput.Type;

export const ListBudgetsForResourceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Budgets: optionalKey(Schema_Array(BudgetDetail)),
      NextPageToken: optionalKey(PageToken),
    }),
);

export type ListBudgetsForResourceOutput =
  typeof ListBudgetsForResourceOutput.Type;

export const ListPrincipalsForPortfolioOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Principals: optionalKey(Schema_Array(Principal)),
      NextPageToken: optionalKey(PageToken),
    }),
  );

export type ListPrincipalsForPortfolioOutput =
  typeof ListPrincipalsForPortfolioOutput.Type;

export const CreateConstraintOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConstraintDetail: optionalKey(ConstraintDetail),
    ConstraintParameters: optionalKey(Schema_String),
    Status: optionalKey(Status),
  }),
);

export type CreateConstraintOutput = typeof CreateConstraintOutput.Type;

export const DescribeConstraintOutput = CreateConstraintOutput;

export type DescribeConstraintOutput = typeof DescribeConstraintOutput.Type;

export const ListConstraintsForPortfolioOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConstraintDetails: optionalKey(Schema_Array(ConstraintDetail)),
      NextPageToken: optionalKey(PageToken),
    }),
  );

export type ListConstraintsForPortfolioOutput =
  typeof ListConstraintsForPortfolioOutput.Type;

export const UpdateConstraintOutput = CreateConstraintOutput;

export type UpdateConstraintOutput = typeof UpdateConstraintOutput.Type;

export const ShareDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SuccessfulShares: optionalKey(Schema_Array(AccountId)),
    ShareErrors: optionalKey(Schema_Array(ShareError)),
  }).annotate({ identifier: "ShareDetails" }),
);

export type ShareDetails = typeof ShareDetails.Type;

export const ListProvisionedProductPlansOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisionedProductPlans: optionalKey(
        Schema_Array(ProvisionedProductPlanSummary),
      ),
      NextPageToken: optionalKey(PageToken),
    }),
  );

export type ListProvisionedProductPlansOutput =
  typeof ListProvisionedProductPlansOutput.Type;

export const ListServiceActionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServiceActionSummaries: optionalKey(Schema_Array(ServiceActionSummary)),
    NextPageToken: optionalKey(PageToken),
  }),
);

export type ListServiceActionsOutput = typeof ListServiceActionsOutput.Type;

export const ListServiceActionsForProvisioningArtifactOutput =
  ListServiceActionsOutput;

export type ListServiceActionsForProvisioningArtifactOutput =
  typeof ListServiceActionsForProvisioningArtifactOutput.Type;

export const CreateTagOptionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagOptionDetail: optionalKey(TagOptionDetail),
  }),
);

export type CreateTagOptionOutput = typeof CreateTagOptionOutput.Type;

export const DescribeTagOptionOutput = CreateTagOptionOutput;

export type DescribeTagOptionOutput = typeof DescribeTagOptionOutput.Type;

export const ListTagOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagOptionDetails: optionalKey(Schema_Array(TagOptionDetail)),
    PageToken: optionalKey(PageToken),
  }),
);

export type ListTagOptionsOutput = typeof ListTagOptionsOutput.Type;

export const UpdateTagOptionOutput = CreateTagOptionOutput;

export type UpdateTagOptionOutput = typeof UpdateTagOptionOutput.Type;

export const ListTagOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(ListTagOptionsFilters),
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    PageToken: optionalKey(PageToken),
  }),
);

export type ListTagOptionsInput = typeof ListTagOptionsInput.Type;

export const DescribePortfolioSharesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextPageToken: optionalKey(PageToken),
      PortfolioShareDetails: optionalKey(Schema_Array(PortfolioShareDetail)),
    }),
);

export type DescribePortfolioSharesOutput =
  typeof DescribePortfolioSharesOutput.Type;

export const CreatePortfolioShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    PortfolioId: Id,
    AccountId: optionalKey(AccountId),
    OrganizationNode: optionalKey(OrganizationNode),
    ShareTagOptions: optionalKey(Schema_Boolean.annotate({ default: false })),
    SharePrincipals: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type CreatePortfolioShareInput = typeof CreatePortfolioShareInput.Type;

export const DeletePortfolioShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    PortfolioId: Id,
    AccountId: optionalKey(AccountId),
    OrganizationNode: optionalKey(OrganizationNode),
  }),
);

export type DeletePortfolioShareInput = typeof DeletePortfolioShareInput.Type;

export const ListOrganizationPortfolioAccessOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationNodes: optionalKey(Schema_Array(OrganizationNode)),
      NextPageToken: optionalKey(PageToken),
    }),
  );

export type ListOrganizationPortfolioAccessOutput =
  typeof ListOrganizationPortfolioAccessOutput.Type;

export const UpdatePortfolioShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    PortfolioId: Id,
    AccountId: optionalKey(AccountId),
    OrganizationNode: optionalKey(OrganizationNode),
    ShareTagOptions: optionalKey(Schema_Boolean),
    SharePrincipals: optionalKey(Schema_Boolean),
  }),
);

export type UpdatePortfolioShareInput = typeof UpdatePortfolioShareInput.Type;

export const DescribeProductOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductViewSummary: optionalKey(ProductViewSummary),
    ProvisioningArtifacts: optionalKey(Schema_Array(ProvisioningArtifact)),
    Budgets: optionalKey(Schema_Array(BudgetDetail)),
    LaunchPaths: optionalKey(Schema_Array(LaunchPath)),
  }),
);

export type DescribeProductOutput = typeof DescribeProductOutput.Type;

export const DescribeProductViewOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductViewSummary: optionalKey(ProductViewSummary),
    ProvisioningArtifacts: optionalKey(Schema_Array(ProvisioningArtifact)),
  }),
);

export type DescribeProductViewOutput = typeof DescribeProductViewOutput.Type;

export const ProvisioningArtifactView = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductViewSummary: optionalKey(ProductViewSummary),
    ProvisioningArtifact: optionalKey(ProvisioningArtifact),
  }).annotate({ identifier: "ProvisioningArtifactView" }),
);

export type ProvisioningArtifactView = typeof ProvisioningArtifactView.Type;

export const BatchAssociateServiceActionWithProvisioningArtifactOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FailedServiceActionAssociations: optionalKey(
        Schema_Array(FailedServiceActionAssociation).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    }),
  );

export type BatchAssociateServiceActionWithProvisioningArtifactOutput =
  typeof BatchAssociateServiceActionWithProvisioningArtifactOutput.Type;

export const BatchDisassociateServiceActionFromProvisioningArtifactOutput =
  BatchAssociateServiceActionWithProvisioningArtifactOutput;

export type BatchDisassociateServiceActionFromProvisioningArtifactOutput =
  typeof BatchDisassociateServiceActionFromProvisioningArtifactOutput.Type;

export const CreatePortfolioInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    DisplayName: PortfolioDisplayName,
    Description: optionalKey(PortfolioDescription),
    ProviderName: ProviderName,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(20))),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CreatePortfolioInput = typeof CreatePortfolioInput.Type;

export const UpdatePortfolioInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    Id: Id,
    DisplayName: optionalKey(PortfolioDisplayName),
    Description: optionalKey(PortfolioDescription),
    ProviderName: optionalKey(ProviderName),
    AddTags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(20)),
    ),
    RemoveTags: optionalKey(Schema_Array(TagKey)),
  }),
);

export type UpdatePortfolioInput = typeof UpdatePortfolioInput.Type;

export const LaunchPathSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Id),
    ConstraintSummaries: optionalKey(Schema_Array(ConstraintSummary)),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    Name: optionalKey(Schema_String),
  }).annotate({ identifier: "LaunchPathSummary" }),
);

export type LaunchPathSummary = typeof LaunchPathSummary.Type;

export const ProvisionedProductAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(ProvisionedProductNameOrArn),
      Arn: optionalKey(ProvisionedProductNameOrArn),
      Type: optionalKey(Schema_String),
      Id: optionalKey(Id),
      Status: optionalKey(ProvisionedProductStatus),
      StatusMessage: optionalKey(Schema_String),
      CreatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      IdempotencyToken: optionalKey(IdempotencyToken),
      LastRecordId: optionalKey(Id),
      LastProvisioningRecordId: optionalKey(Id),
      LastSuccessfulProvisioningRecordId: optionalKey(Id),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      PhysicalId: optionalKey(Schema_String),
      ProductId: optionalKey(Id),
      ProductName: optionalKey(ProductViewName),
      ProvisioningArtifactId: optionalKey(Id),
      ProvisioningArtifactName: optionalKey(ProvisioningArtifactName),
      UserArn: optionalKey(Schema_String),
      UserArnSession: optionalKey(Schema_String),
    }).annotate({ identifier: "ProvisionedProductAttribute" }),
);

export type ProvisionedProductAttribute =
  typeof ProvisionedProductAttribute.Type;

export const CreatePortfolioOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PortfolioDetail: optionalKey(PortfolioDetail),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreatePortfolioOutput = typeof CreatePortfolioOutput.Type;

export const DescribePortfolioOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PortfolioDetail: optionalKey(PortfolioDetail),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    TagOptions: optionalKey(Schema_Array(TagOptionDetail)),
    Budgets: optionalKey(Schema_Array(BudgetDetail)),
  }),
);

export type DescribePortfolioOutput = typeof DescribePortfolioOutput.Type;

export const ListAcceptedPortfolioSharesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PortfolioDetails: optionalKey(Schema_Array(PortfolioDetail)),
      NextPageToken: optionalKey(PageToken),
    }),
  );

export type ListAcceptedPortfolioSharesOutput =
  typeof ListAcceptedPortfolioSharesOutput.Type;

export const ListPortfoliosOutput = ListAcceptedPortfolioSharesOutput;

export type ListPortfoliosOutput = typeof ListPortfoliosOutput.Type;

export const ListPortfoliosForProductOutput = ListAcceptedPortfolioSharesOutput;

export type ListPortfoliosForProductOutput =
  typeof ListPortfoliosForProductOutput.Type;

export const UpdatePortfolioOutput = CreatePortfolioOutput;

export type UpdatePortfolioOutput = typeof UpdatePortfolioOutput.Type;

export const CreateProvisioningArtifactInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProductId: Id,
      Parameters: ProvisioningArtifactProperties,
      IdempotencyToken: IdempotencyToken,
    }),
);

export type CreateProvisioningArtifactInput =
  typeof CreateProvisioningArtifactInput.Type;

export const CreateProvisioningArtifactOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisioningArtifactDetail: optionalKey(ProvisioningArtifactDetail),
      Info: optionalKey(ProvisioningArtifactInfo),
      Status: optionalKey(Status),
    }),
  );

export type CreateProvisioningArtifactOutput =
  typeof CreateProvisioningArtifactOutput.Type;

export const ListProvisioningArtifactsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProvisioningArtifactDetails: optionalKey(
        Schema_Array(ProvisioningArtifactDetail),
      ),
      NextPageToken: optionalKey(PageToken),
    }),
);

export type ListProvisioningArtifactsOutput =
  typeof ListProvisioningArtifactsOutput.Type;

export const UpdateProvisioningArtifactOutput =
  CreateProvisioningArtifactOutput;

export type UpdateProvisioningArtifactOutput =
  typeof UpdateProvisioningArtifactOutput.Type;

export const CreateProvisionedProductPlanInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      PlanName: Schema_String,
      PlanType: ProvisionedProductPlanType,
      NotificationArns: optionalKey(
        Schema_Array(NotificationArn).check(isMinLength(0), isMaxLength(5)),
      ),
      PathId: optionalKey(Id),
      ProductId: Id,
      ProvisionedProductName: ProvisionedProductName,
      ProvisioningArtifactId: Id,
      ProvisioningParameters: optionalKey(
        Schema_Array(UpdateProvisioningParameter),
      ),
      IdempotencyToken: IdempotencyToken,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateProvisionedProductPlanInput =
  typeof CreateProvisionedProductPlanInput.Type;

export const ProvisionedProductPlanDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      PathId: optionalKey(Id),
      ProductId: optionalKey(Id),
      PlanName: optionalKey(Schema_String),
      PlanId: optionalKey(Id),
      ProvisionProductId: optionalKey(Id),
      ProvisionProductName: optionalKey(ProvisionedProductName),
      PlanType: optionalKey(ProvisionedProductPlanType),
      ProvisioningArtifactId: optionalKey(Id),
      Status: optionalKey(ProvisionedProductPlanStatus),
      UpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NotificationArns: optionalKey(
        Schema_Array(NotificationArn).check(isMinLength(0), isMaxLength(5)),
      ),
      ProvisioningParameters: optionalKey(
        Schema_Array(UpdateProvisioningParameter),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      StatusMessage: optionalKey(StatusMessage),
    }).annotate({ identifier: "ProvisionedProductPlanDetails" }),
);

export type ProvisionedProductPlanDetails =
  typeof ProvisionedProductPlanDetails.Type;

export const ProvisionProductInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    ProductId: optionalKey(Id),
    ProductName: optionalKey(ProductViewName),
    ProvisioningArtifactId: optionalKey(Id),
    ProvisioningArtifactName: optionalKey(ProvisioningArtifactName),
    PathId: optionalKey(Id),
    PathName: optionalKey(PortfolioDisplayName),
    ProvisionedProductName: ProvisionedProductName,
    ProvisioningParameters: optionalKey(Schema_Array(ProvisioningParameter)),
    ProvisioningPreferences: optionalKey(ProvisioningPreferences),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    NotificationArns: optionalKey(
      Schema_Array(NotificationArn).check(isMinLength(0), isMaxLength(5)),
    ),
    ProvisionToken: IdempotencyToken,
  }),
);

export type ProvisionProductInput = typeof ProvisionProductInput.Type;

export const CreateServiceActionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ServiceActionName,
    DefinitionType: ServiceActionDefinitionType,
    Definition: ServiceActionDefinitionMap,
    Description: optionalKey(ServiceActionDescription),
    AcceptLanguage: optionalKey(AcceptLanguage),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CreateServiceActionInput = typeof CreateServiceActionInput.Type;

export const UpdateServiceActionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Id,
    Name: optionalKey(ServiceActionName),
    Definition: optionalKey(ServiceActionDefinitionMap),
    Description: optionalKey(ServiceActionDescription),
    AcceptLanguage: optionalKey(AcceptLanguage),
  }),
);

export type UpdateServiceActionInput = typeof UpdateServiceActionInput.Type;

export const ServiceActionDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServiceActionSummary: optionalKey(ServiceActionSummary),
    Definition: optionalKey(ServiceActionDefinitionMap),
  }).annotate({ identifier: "ServiceActionDetail" }),
);

export type ServiceActionDetail = typeof ServiceActionDetail.Type;

export const DescribeProvisionedProductOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisionedProductDetail: optionalKey(ProvisionedProductDetail),
      CloudWatchDashboards: optionalKey(Schema_Array(CloudWatchDashboard)),
    }),
  );

export type DescribeProvisionedProductOutput =
  typeof DescribeProvisionedProductOutput.Type;

export const ScanProvisionedProductsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProvisionedProducts: optionalKey(Schema_Array(ProvisionedProductDetail)),
      NextPageToken: optionalKey(PageToken),
    }),
);

export type ScanProvisionedProductsOutput =
  typeof ScanProvisionedProductsOutput.Type;

export const DescribeProvisioningArtifactOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisioningArtifactDetail: optionalKey(ProvisioningArtifactDetail),
      Info: optionalKey(ProvisioningArtifactInfo),
      Status: optionalKey(Status),
      ProvisioningArtifactParameters: optionalKey(
        Schema_Array(ProvisioningArtifactParameter),
      ),
    }),
  );

export type DescribeProvisioningArtifactOutput =
  typeof DescribeProvisioningArtifactOutput.Type;

export const DescribeProvisioningParametersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisioningArtifactParameters: optionalKey(
        Schema_Array(ProvisioningArtifactParameter),
      ),
      ConstraintSummaries: optionalKey(Schema_Array(ConstraintSummary)),
      UsageInstructions: optionalKey(Schema_Array(UsageInstruction)),
      TagOptions: optionalKey(Schema_Array(TagOptionSummary)),
      ProvisioningArtifactPreferences: optionalKey(
        ProvisioningArtifactPreferences,
      ),
      ProvisioningArtifactOutputs: optionalKey(
        Schema_Array(ProvisioningArtifactOutput).check(
          isMinLength(0),
          isMaxLength(60),
        ),
      ),
      ProvisioningArtifactOutputKeys: optionalKey(
        Schema_Array(ProvisioningArtifactOutput).check(
          isMinLength(0),
          isMaxLength(60),
        ),
      ),
    }),
  );

export type DescribeProvisioningParametersOutput =
  typeof DescribeProvisioningParametersOutput.Type;

export const DescribeServiceActionExecutionParametersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServiceActionParameters: optionalKey(Schema_Array(ExecutionParameter)),
    }),
  );

export type DescribeServiceActionExecutionParametersOutput =
  typeof DescribeServiceActionExecutionParametersOutput.Type;

export const ExecuteProvisionedProductServiceActionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisionedProductId: Id,
      ServiceActionId: Id,
      ExecuteToken: IdempotencyToken,
      AcceptLanguage: optionalKey(AcceptLanguage),
      Parameters: optionalKey(ExecutionParameterMap),
    }),
  );

export type ExecuteProvisionedProductServiceActionInput =
  typeof ExecuteProvisionedProductServiceActionInput.Type;

export const ListProvisionedProductPlansInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProvisionProductId: optionalKey(Id),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
      AccessLevelFilter: optionalKey(AccessLevelFilter),
    }),
  );

export type ListProvisionedProductPlansInput =
  typeof ListProvisionedProductPlansInput.Type;

export const ListRecordHistoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    AccessLevelFilter: optionalKey(AccessLevelFilter),
    SearchFilter: optionalKey(ListRecordHistorySearchFilter),
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    PageToken: optionalKey(PageToken),
  }),
);

export type ListRecordHistoryInput = typeof ListRecordHistoryInput.Type;

export const ScanProvisionedProductsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      AccessLevelFilter: optionalKey(AccessLevelFilter),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
    }),
);

export type ScanProvisionedProductsInput =
  typeof ScanProvisionedProductsInput.Type;

export const SearchProvisionedProductsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      AccessLevelFilter: optionalKey(AccessLevelFilter),
      Filters: optionalKey(ProvisionedProductFilters),
      SortBy: optionalKey(Schema_String),
      SortOrder: optionalKey(SortOrder),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      PageToken: optionalKey(PageToken),
    }),
);

export type SearchProvisionedProductsInput =
  typeof SearchProvisionedProductsInput.Type;

export const ListStackInstancesForProvisionedProductOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackInstances: optionalKey(Schema_Array(StackInstance)),
      NextPageToken: optionalKey(PageToken),
    }),
  );

export type ListStackInstancesForProvisionedProductOutput =
  typeof ListStackInstancesForProvisionedProductOutput.Type;

export const SearchProductsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductViewSummaries: optionalKey(Schema_Array(ProductViewSummary)),
    ProductViewAggregations: optionalKey(ProductViewAggregations),
    NextPageToken: optionalKey(PageToken),
  }),
);

export type SearchProductsOutput = typeof SearchProductsOutput.Type;

export const UpdateProvisionedProductInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProvisionedProductName: optionalKey(ProvisionedProductNameOrArn),
      ProvisionedProductId: optionalKey(Id),
      ProductId: optionalKey(Id),
      ProductName: optionalKey(ProductViewName),
      ProvisioningArtifactId: optionalKey(Id),
      ProvisioningArtifactName: optionalKey(ProvisioningArtifactName),
      PathId: optionalKey(Id),
      PathName: optionalKey(PortfolioDisplayName),
      ProvisioningParameters: optionalKey(
        Schema_Array(UpdateProvisioningParameter),
      ),
      ProvisioningPreferences: optionalKey(UpdateProvisioningPreferences),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      UpdateToken: IdempotencyToken,
    }),
);

export type UpdateProvisionedProductInput =
  typeof UpdateProvisionedProductInput.Type;

export const UpdateProvisionedProductPropertiesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceptLanguage: optionalKey(AcceptLanguage),
      ProvisionedProductId: Id,
      ProvisionedProductProperties: ProvisionedProductProperties,
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type UpdateProvisionedProductPropertiesInput =
  typeof UpdateProvisionedProductPropertiesInput.Type;

export const UpdateProvisionedProductPropertiesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisionedProductId: optionalKey(Id),
      ProvisionedProductProperties: optionalKey(ProvisionedProductProperties),
      RecordId: optionalKey(Id),
      Status: optionalKey(RecordStatus),
    }),
  );

export type UpdateProvisionedProductPropertiesOutput =
  typeof UpdateProvisionedProductPropertiesOutput.Type;

export const RecordDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordId: optionalKey(Id),
    ProvisionedProductName: optionalKey(ProvisionedProductName),
    Status: optionalKey(RecordStatus),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ProvisionedProductType: optionalKey(Schema_String),
    RecordType: optionalKey(Schema_String),
    ProvisionedProductId: optionalKey(Id),
    ProductId: optionalKey(Id),
    ProvisioningArtifactId: optionalKey(Id),
    PathId: optionalKey(Id),
    RecordErrors: optionalKey(Schema_Array(RecordError)),
    RecordTags: optionalKey(
      Schema_Array(RecordTag).check(isMinLength(0), isMaxLength(50)),
    ),
    LaunchRoleArn: optionalKey(RoleArn),
  }).annotate({ identifier: "RecordDetail" }),
);

export type RecordDetail = typeof RecordDetail.Type;

export const EngineWorkflowResourceIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UniqueTag: optionalKey(UniqueTagResourceIdentifier),
    }).annotate({ identifier: "EngineWorkflowResourceIdentifier" }),
  );

export type EngineWorkflowResourceIdentifier =
  typeof EngineWorkflowResourceIdentifier.Type;

export const SourceConnectionParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CodeStar: optionalKey(CodeStarParameters),
  }).annotate({ identifier: "SourceConnectionParameters" }),
);

export type SourceConnectionParameters = typeof SourceConnectionParameters.Type;

export const ResourceChangeDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Target: optionalKey(ResourceTargetDefinition),
    Evaluation: optionalKey(EvaluationType),
    CausingEntity: optionalKey(Schema_String),
  }).annotate({ identifier: "ResourceChangeDetail" }),
);

export type ResourceChangeDetail = typeof ResourceChangeDetail.Type;

export const DescribePortfolioShareStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PortfolioShareToken: optionalKey(Id),
      PortfolioId: optionalKey(Id),
      OrganizationNodeValue: optionalKey(OrganizationNodeValue),
      Status: optionalKey(ShareStatus),
      ShareDetails: optionalKey(ShareDetails),
    }),
  );

export type DescribePortfolioShareStatusOutput =
  typeof DescribePortfolioShareStatusOutput.Type;

export const ListProvisioningArtifactsForServiceActionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisioningArtifactViews: optionalKey(
        Schema_Array(ProvisioningArtifactView),
      ),
      NextPageToken: optionalKey(PageToken),
    }),
  );

export type ListProvisioningArtifactsForServiceActionOutput =
  typeof ListProvisioningArtifactsForServiceActionOutput.Type;

export const ListLaunchPathsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LaunchPathSummaries: optionalKey(Schema_Array(LaunchPathSummary)),
    NextPageToken: optionalKey(PageToken),
  }),
);

export type ListLaunchPathsOutput = typeof ListLaunchPathsOutput.Type;

export const SearchProvisionedProductsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProvisionedProducts: optionalKey(
        Schema_Array(ProvisionedProductAttribute),
      ),
      TotalResultsCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      NextPageToken: optionalKey(PageToken),
    }),
);

export type SearchProvisionedProductsOutput =
  typeof SearchProvisionedProductsOutput.Type;

export const CreateServiceActionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServiceActionDetail: optionalKey(ServiceActionDetail),
  }),
);

export type CreateServiceActionOutput = typeof CreateServiceActionOutput.Type;

export const DescribeServiceActionOutput = CreateServiceActionOutput;

export type DescribeServiceActionOutput =
  typeof DescribeServiceActionOutput.Type;

export const UpdateServiceActionOutput = CreateServiceActionOutput;

export type UpdateServiceActionOutput = typeof UpdateServiceActionOutput.Type;

export const DescribeRecordOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordDetail: optionalKey(RecordDetail),
    RecordOutputs: optionalKey(Schema_Array(RecordOutput)),
    NextPageToken: optionalKey(PageToken),
  }),
);

export type DescribeRecordOutput = typeof DescribeRecordOutput.Type;

export const ExecuteProvisionedProductPlanOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecordDetail: optionalKey(RecordDetail),
    }),
  );

export type ExecuteProvisionedProductPlanOutput =
  typeof ExecuteProvisionedProductPlanOutput.Type;

export const ExecuteProvisionedProductServiceActionOutput =
  ExecuteProvisionedProductPlanOutput;

export type ExecuteProvisionedProductServiceActionOutput =
  typeof ExecuteProvisionedProductServiceActionOutput.Type;

export const ImportAsProvisionedProductOutput =
  ExecuteProvisionedProductPlanOutput;

export type ImportAsProvisionedProductOutput =
  typeof ImportAsProvisionedProductOutput.Type;

export const ListRecordHistoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordDetails: optionalKey(Schema_Array(RecordDetail)),
    NextPageToken: optionalKey(PageToken),
  }),
);

export type ListRecordHistoryOutput = typeof ListRecordHistoryOutput.Type;

export const ProvisionProductOutput = ExecuteProvisionedProductPlanOutput;

export type ProvisionProductOutput = typeof ProvisionProductOutput.Type;

export const TerminateProvisionedProductOutput =
  ExecuteProvisionedProductPlanOutput;

export type TerminateProvisionedProductOutput =
  typeof TerminateProvisionedProductOutput.Type;

export const UpdateProvisionedProductOutput =
  ExecuteProvisionedProductPlanOutput;

export type UpdateProvisionedProductOutput =
  typeof UpdateProvisionedProductOutput.Type;

export const NotifyProvisionProductEngineWorkflowResultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkflowToken: EngineWorkflowToken,
      RecordId: Id,
      Status: EngineWorkflowStatus,
      FailureReason: optionalKey(EngineWorkflowFailureReason),
      ResourceIdentifier: optionalKey(EngineWorkflowResourceIdentifier),
      Outputs: optionalKey(Schema_Array(RecordOutput)),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type NotifyProvisionProductEngineWorkflowResultInput =
  typeof NotifyProvisionProductEngineWorkflowResultInput.Type;

export const SourceConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(SourceType),
    ConnectionParameters: SourceConnectionParameters,
  }).annotate({ identifier: "SourceConnection" }),
);

export type SourceConnection = typeof SourceConnection.Type;

export const SourceConnectionDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(SourceType),
    ConnectionParameters: optionalKey(SourceConnectionParameters),
    LastSync: optionalKey(LastSync),
  }).annotate({ identifier: "SourceConnectionDetail" }),
);

export type SourceConnectionDetail = typeof SourceConnectionDetail.Type;

export const ResourceChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: optionalKey(ChangeAction),
    LogicalResourceId: optionalKey(Schema_String),
    PhysicalResourceId: optionalKey(Schema_String),
    ResourceType: optionalKey(PlanResourceType),
    Replacement: optionalKey(Replacement),
    Scope: optionalKey(Schema_Array(ResourceAttribute)),
    Details: optionalKey(Schema_Array(ResourceChangeDetail)),
  }).annotate({ identifier: "ResourceChange" }),
);

export type ResourceChange = typeof ResourceChange.Type;

export const CreateProductInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    Name: ProductViewName,
    Owner: ProductViewOwner,
    Description: optionalKey(ProductViewShortDescription),
    Distributor: optionalKey(ProductViewOwner),
    SupportDescription: optionalKey(SupportDescription),
    SupportEmail: optionalKey(SupportEmail),
    SupportUrl: optionalKey(SupportUrl),
    ProductType: ProductType,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(20))),
    ProvisioningArtifactParameters: optionalKey(ProvisioningArtifactProperties),
    IdempotencyToken: IdempotencyToken,
    SourceConnection: optionalKey(SourceConnection),
  }),
);

export type CreateProductInput = typeof CreateProductInput.Type;

export const UpdateProductInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceptLanguage: optionalKey(AcceptLanguage),
    Id: Id,
    Name: optionalKey(ProductViewName),
    Owner: optionalKey(ProductViewOwner),
    Description: optionalKey(ProductViewShortDescription),
    Distributor: optionalKey(ProductViewOwner),
    SupportDescription: optionalKey(SupportDescription),
    SupportEmail: optionalKey(SupportEmail),
    SupportUrl: optionalKey(SupportUrl),
    AddTags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(20)),
    ),
    RemoveTags: optionalKey(Schema_Array(TagKey)),
    SourceConnection: optionalKey(SourceConnection),
  }),
);

export type UpdateProductInput = typeof UpdateProductInput.Type;

export const ProductViewDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductViewSummary: optionalKey(ProductViewSummary),
    Status: optionalKey(Status),
    ProductARN: optionalKey(ResourceARN),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SourceConnection: optionalKey(SourceConnectionDetail),
  }).annotate({ identifier: "ProductViewDetail" }),
);

export type ProductViewDetail = typeof ProductViewDetail.Type;

export const DescribeProvisionedProductPlanOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisionedProductPlanDetails: optionalKey(ProvisionedProductPlanDetails),
      ResourceChanges: optionalKey(Schema_Array(ResourceChange)),
      NextPageToken: optionalKey(PageToken),
    }),
  );

export type DescribeProvisionedProductPlanOutput =
  typeof DescribeProvisionedProductPlanOutput.Type;

export const CreateProductOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductViewDetail: optionalKey(ProductViewDetail),
    ProvisioningArtifactDetail: optionalKey(ProvisioningArtifactDetail),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateProductOutput = typeof CreateProductOutput.Type;

export const DescribeProductAsAdminOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProductViewDetail: optionalKey(ProductViewDetail),
      ProvisioningArtifactSummaries: optionalKey(
        Schema_Array(ProvisioningArtifactSummary),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      TagOptions: optionalKey(Schema_Array(TagOptionDetail)),
      Budgets: optionalKey(Schema_Array(BudgetDetail)),
    }),
);

export type DescribeProductAsAdminOutput =
  typeof DescribeProductAsAdminOutput.Type;

export const SearchProductsAsAdminOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProductViewDetails: optionalKey(Schema_Array(ProductViewDetail)),
      NextPageToken: optionalKey(PageToken),
    }),
);

export type SearchProductsAsAdminOutput =
  typeof SearchProductsAsAdminOutput.Type;

export const UpdateProductOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductViewDetail: optionalKey(ProductViewDetail),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type UpdateProductOutput = typeof UpdateProductOutput.Type;
