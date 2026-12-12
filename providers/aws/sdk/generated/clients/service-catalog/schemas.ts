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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9._-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^[0-9]{12}$)|(^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32})|(^o-[a-z0-9]{10,32}$)|(^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$)|(^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000a\\u000d\\u0020-\\uD7FF\\uE000-\\uFFFD]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z+\\/=]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}|arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:iam::[a-z0-9-\\.]{0,63}:role\\/.{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][-.a-z0-9]{0,62}:codestar-connections:([a-z0-9][-.a-z0-9]{0,62})?:([a-z0-9][-.a-z0-9]{0,62})?:[^/].{0,1023}$",
      "u",
    ),
  ),
);

export const DisableAWSOrganizationsAccessInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100).annotate({ identifier: "AcceptLanguage" }),
  ),
);

export type AcceptLanguage = typeof AcceptLanguage.Type;

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "Id" }),
  ),
);

export type Id = typeof Id.Type;

export const PortfolioShareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IMPORTED"),
    Schema_Literal("AWS_SERVICECATALOG"),
    Schema_Literal("AWS_ORGANIZATIONS"),
  ]).annotate({ identifier: "PortfolioShareType" }),
);

export type PortfolioShareType = typeof PortfolioShareType.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const BudgetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "BudgetName" }),
  ),
);

export type BudgetName = typeof BudgetName.Type;

export const PrincipalARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "PrincipalARN" }),
  ),
);

export type PrincipalARN = typeof PrincipalARN.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IAM"), Schema_Literal("IAM_PATTERN")]).annotate(
    { identifier: "PrincipalType" },
  ),
);

export type PrincipalType = typeof PrincipalType.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const TagOptionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "TagOptionId" }),
  ),
);

export type TagOptionId = typeof TagOptionId.Type;

export const ProductArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1224),
    schemaPattern_3.annotate({ identifier: "ProductArn" }),
  ),
);

export type ProductArn = typeof ProductArn.Type;

export const ProductViewName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8191).annotate({ identifier: "ProductViewName" }),
  ),
);

export type ProductViewName = typeof ProductViewName.Type;

export const SourceProvisioningArtifactPropertiesMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_Literal("Id")).annotate({
        identifier: "SourceProvisioningArtifactPropertiesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type SourceProvisioningArtifactPropertiesMap =
  typeof SourceProvisioningArtifactPropertiesMap.Type;

export const CopyOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CopyTags").annotate({ identifier: "CopyOption" }),
);

export type CopyOption = typeof CopyOption.Type;

export const ConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ConstraintType" }),
  ),
);

export type ConstraintType = typeof ConstraintType.Type;

export const ConstraintDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2000).annotate({
      identifier: "ConstraintDescription",
    }),
  ),
);

export type ConstraintDescription = typeof ConstraintDescription.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("CREATING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const PortfolioDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({
      identifier: "PortfolioDisplayName",
    }),
  ),
);

export type PortfolioDisplayName = typeof PortfolioDisplayName.Type;

export const PortfolioDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2000).annotate({
      identifier: "PortfolioDescription",
    }),
  ),
);

export type PortfolioDescription = typeof PortfolioDescription.Type;

export const ProviderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({ identifier: "ProviderName" }),
  ),
);

export type ProviderName = typeof ProviderName.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const ProductViewOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8191).annotate({ identifier: "ProductViewOwner" }),
  ),
);

export type ProductViewOwner = typeof ProductViewOwner.Type;

export const ProductViewShortDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(8191).annotate({
        identifier: "ProductViewShortDescription",
      }),
    ),
);

export type ProductViewShortDescription =
  typeof ProductViewShortDescription.Type;

export const SupportDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8191).annotate({ identifier: "SupportDescription" }),
  ),
);

export type SupportDescription = typeof SupportDescription.Type;

export const SupportEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(254).annotate({ identifier: "SupportEmail" }),
  ),
);

export type SupportEmail = typeof SupportEmail.Type;

export const SupportUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2083).annotate({ identifier: "SupportUrl" }),
  ),
);

export type SupportUrl = typeof SupportUrl.Type;

export const ProductType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CLOUD_FORMATION_TEMPLATE"),
    Schema_Literal("MARKETPLACE"),
    Schema_Literal("TERRAFORM_OPEN_SOURCE"),
    Schema_Literal("TERRAFORM_CLOUD"),
    Schema_Literal("EXTERNAL"),
  ]).annotate({ identifier: "ProductType" }),
);

export type ProductType = typeof ProductType.Type;

export const ProvisionedProductPlanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CLOUDFORMATION").annotate({
    identifier: "ProvisionedProductPlanType",
  }),
);

export type ProvisionedProductPlanType = typeof ProvisionedProductPlanType.Type;

export const NotificationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1224),
    schemaPattern_3.annotate({ identifier: "NotificationArn" }),
  ),
);

export type NotificationArn = typeof NotificationArn.Type;

export const ProvisionedProductName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "ProvisionedProductName" }),
  ),
);

export type ProvisionedProductName = typeof ProvisionedProductName.Type;

export const ProvisioningArtifactInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ProvisioningArtifactInfo",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProvisioningArtifactInfo = typeof ProvisioningArtifactInfo.Type;

export const ServiceActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "ServiceActionName" }),
  ),
);

export type ServiceActionName = typeof ServiceActionName.Type;

export const ServiceActionDefinitionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("SSM_AUTOMATION").annotate({
      identifier: "ServiceActionDefinitionType",
    }),
);

export type ServiceActionDefinitionType =
  typeof ServiceActionDefinitionType.Type;

export const ServiceActionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "ServiceActionDescription",
    }),
  ),
);

export type ServiceActionDescription = typeof ServiceActionDescription.Type;

export const TagOptionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagOptionKey" }),
  ),
);

export type TagOptionKey = typeof TagOptionKey.Type;

export const TagOptionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagOptionValue" }),
  ),
);

export type TagOptionValue = typeof TagOptionValue.Type;

export const CopyProductStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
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
  Schema_Union([
    Schema_Literal("NOT_STARTED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("COMPLETED_WITH_ERRORS"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "ShareStatus" }),
);

export type ShareStatus = typeof ShareStatus.Type;

export const DescribePortfolioShareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCOUNT"),
    Schema_Literal("ORGANIZATION"),
    Schema_Literal("ORGANIZATIONAL_UNIT"),
    Schema_Literal("ORGANIZATION_MEMBER_ACCOUNT"),
  ]).annotate({ identifier: "DescribePortfolioShareType" }),
);

export type DescribePortfolioShareType = typeof DescribePortfolioShareType.Type;

export const PageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2024),
    schemaPattern_9.annotate({ identifier: "PageToken" }),
  ),
);

export type PageToken = typeof PageToken.Type;

export const CloudWatchDashboard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CloudWatchDashboard" }),
);

export type CloudWatchDashboard = typeof CloudWatchDashboard.Type;

export const ProvisioningArtifactName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192).annotate({
      identifier: "ProvisioningArtifactName",
    }),
  ),
);

export type ProvisioningArtifactName = typeof ProvisioningArtifactName.Type;

export const UsageInstruction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "UsageInstruction" }),
);

export type UsageInstruction = typeof UsageInstruction.Type;

export const RecordOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputKey: Schema_optionalKey(Schema_String),
    OutputValue: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RecordOutput" }),
);

export type RecordOutput = typeof RecordOutput.Type;

export const AccessStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("UNDER_CHANGE"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "AccessStatus" }),
);

export type AccessStatus = typeof AccessStatus.Type;

export const OrganizationNodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ORGANIZATION"),
    Schema_Literal("ORGANIZATIONAL_UNIT"),
    Schema_Literal("ACCOUNT"),
  ]).annotate({ identifier: "OrganizationNodeType" }),
);

export type OrganizationNodeType = typeof OrganizationNodeType.Type;

export const ListRecordHistorySearchFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Key: Schema_optionalKey(Schema_String),
      Value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ListRecordHistorySearchFilter" }),
);

export type ListRecordHistorySearchFilter =
  typeof ListRecordHistorySearchFilter.Type;

export const ResourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Schema_String),
    ARN: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ResourceDetail" }),
);

export type ResourceDetail = typeof ResourceDetail.Type;

export const EngineWorkflowToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20000),
    schemaPattern_10.annotate({ identifier: "EngineWorkflowToken" }),
  ),
);

export type EngineWorkflowToken = typeof EngineWorkflowToken.Type;

export const EngineWorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "EngineWorkflowStatus" }),
);

export type EngineWorkflowStatus = typeof EngineWorkflowStatus.Type;

export const EngineWorkflowFailureReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9.annotate({ identifier: "EngineWorkflowFailureReason" }),
    ),
);

export type EngineWorkflowFailureReason =
  typeof EngineWorkflowFailureReason.Type;

export const ProductViewFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("FullTextSearch"),
        Schema_Literal("Owner"),
        Schema_Literal("ProductType"),
        Schema_Literal("SourceProductId"),
      ]),
    ).annotate({
      identifier: "ProductViewFilters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProductViewFilters = typeof ProductViewFilters.Type;

export const ProductViewSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Title"),
    Schema_Literal("VersionCount"),
    Schema_Literal("CreationDate"),
  ]).annotate({ identifier: "ProductViewSortBy" }),
);

export type ProductViewSortBy = typeof ProductViewSortBy.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASCENDING"),
    Schema_Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const ProductSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ACCOUNT").annotate({ identifier: "ProductSource" }),
);

export type ProductSource = typeof ProductSource.Type;

export const ProvisionedProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    Schema_isPropertyNames(Schema_Literal("SearchQuery")).annotate({
      identifier: "ProvisionedProductFilters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProvisionedProductFilters = typeof ProvisionedProductFilters.Type;

export const ProvisionedProductNameOrArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1224),
      schemaPattern_11.annotate({ identifier: "ProvisionedProductNameOrArn" }),
    ),
);

export type ProvisionedProductNameOrArn =
  typeof ProvisionedProductNameOrArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const RecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("IN_PROGRESS_IN_ERROR"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "RecordStatus" }),
);

export type RecordStatus = typeof RecordStatus.Type;

export const ProvisioningArtifactDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(8192).annotate({
        identifier: "ProvisioningArtifactDescription",
      }),
    ),
);

export type ProvisioningArtifactDescription =
  typeof ProvisioningArtifactDescription.Type;

export const ProvisioningArtifactGuidance = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DEFAULT"),
      Schema_Literal("DEPRECATED"),
    ]).annotate({ identifier: "ProvisioningArtifactGuidance" }),
);

export type ProvisioningArtifactGuidance =
  typeof ProvisioningArtifactGuidance.Type;

export const ServiceActionAssociationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("DUPLICATE_RESOURCE"),
      Schema_Literal("INTERNAL_FAILURE"),
      Schema_Literal("LIMIT_EXCEEDED"),
      Schema_Literal("RESOURCE_NOT_FOUND"),
      Schema_Literal("THROTTLING"),
      Schema_Literal("INVALID_PARAMETER"),
    ]).annotate({ identifier: "ServiceActionAssociationErrorCode" }),
  );

export type ServiceActionAssociationErrorCode =
  typeof ServiceActionAssociationErrorCode.Type;

export const ServiceActionAssociationErrorMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024).annotate({
        identifier: "ServiceActionAssociationErrorMessage",
      }),
    ),
  );

export type ServiceActionAssociationErrorMessage =
  typeof ServiceActionAssociationErrorMessage.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(150).annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const ProvisioningArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CLOUD_FORMATION_TEMPLATE"),
    Schema_Literal("MARKETPLACE_AMI"),
    Schema_Literal("MARKETPLACE_CAR"),
    Schema_Literal("TERRAFORM_OPEN_SOURCE"),
    Schema_Literal("TERRAFORM_CLOUD"),
    Schema_Literal("EXTERNAL"),
  ]).annotate({ identifier: "ProvisioningArtifactType" }),
);

export type ProvisioningArtifactType = typeof ProvisioningArtifactType.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CODESTAR").annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const SourceRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "SourceRevision" }),
  ),
);

export type SourceRevision = typeof SourceRevision.Type;

export const ParameterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "ParameterKey" }),
  ),
);

export type ParameterKey = typeof ParameterKey.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "ParameterValue" }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const ServiceActionDefinitionValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024).annotate({
        identifier: "ServiceActionDefinitionValue",
      }),
    ),
);

export type ServiceActionDefinitionValue =
  typeof ServiceActionDefinitionValue.Type;

export const ProvisionedProductStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("UNDER_CHANGE"),
    Schema_Literal("TAINTED"),
    Schema_Literal("ERROR"),
    Schema_Literal("PLAN_IN_PROGRESS"),
  ]).annotate({ identifier: "ProvisionedProductStatus" }),
);

export type ProvisionedProductStatus = typeof ProvisionedProductStatus.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1224),
    schemaPattern_12.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const ProvisionedProductPlanStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("CREATE_IN_PROGRESS"),
      Schema_Literal("CREATE_SUCCESS"),
      Schema_Literal("CREATE_FAILED"),
      Schema_Literal("EXECUTE_IN_PROGRESS"),
      Schema_Literal("EXECUTE_SUCCESS"),
      Schema_Literal("EXECUTE_FAILED"),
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
  Schema_Union([
    Schema_Literal("ADD"),
    Schema_Literal("MODIFY"),
    Schema_Literal("REMOVE"),
  ]).annotate({ identifier: "ChangeAction" }),
);

export type ChangeAction = typeof ChangeAction.Type;

export const PlanResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "PlanResourceType" }),
  ),
);

export type PlanResourceType = typeof PlanResourceType.Type;

export const Replacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRUE"),
    Schema_Literal("FALSE"),
    Schema_Literal("CONDITIONAL"),
  ]).annotate({ identifier: "Replacement" }),
);

export type Replacement = typeof Replacement.Type;

export const ResourceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROPERTIES"),
    Schema_Literal("METADATA"),
    Schema_Literal("CREATIONPOLICY"),
    Schema_Literal("UPDATEPOLICY"),
    Schema_Literal("DELETIONPOLICY"),
    Schema_Literal("TAGS"),
  ]).annotate({ identifier: "ResourceAttribute" }),
);

export type ResourceAttribute = typeof ResourceAttribute.Type;

export const ParameterConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowedValues: Schema_optionalKey(Schema_Array(Schema_String)),
    AllowedPattern: Schema_optionalKey(Schema_String),
    ConstraintDescription: Schema_optionalKey(Schema_String),
    MaxLength: Schema_optionalKey(Schema_String),
    MinLength: Schema_optionalKey(Schema_String),
    MaxValue: Schema_optionalKey(Schema_String),
    MinValue: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ParameterConstraints" }),
);

export type ParameterConstraints = typeof ParameterConstraints.Type;

export const ProvisioningArtifactOutputKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_13.annotate({
        identifier: "ProvisioningArtifactOutputKey",
      }),
    ),
);

export type ProvisioningArtifactOutputKey =
  typeof ProvisioningArtifactOutputKey.Type;

export const OutputDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "OutputDescription" }),
  ),
);

export type OutputDescription = typeof OutputDescription.Type;

export const RecordError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RecordError" }),
);

export type RecordError = typeof RecordError.Type;

export const ExecutionParameterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({
      identifier: "ExecutionParameterKey",
    }),
  ),
);

export type ExecutionParameterKey = typeof ExecutionParameterKey.Type;

export const ExecutionParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "ExecutionParameterType",
    }),
  ),
);

export type ExecutionParameterType = typeof ExecutionParameterType.Type;

export const ExecutionParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512).annotate({
      identifier: "ExecutionParameterValue",
    }),
  ),
);

export type ExecutionParameterValue = typeof ExecutionParameterValue.Type;

export const AccessLevelFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Account"),
    Schema_Literal("Role"),
    Schema_Literal("User"),
  ]).annotate({ identifier: "AccessLevelFilterKey" }),
);

export type AccessLevelFilterKey = typeof AccessLevelFilterKey.Type;

export const StackInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CURRENT"),
    Schema_Literal("OUTDATED"),
    Schema_Literal("INOPERABLE"),
  ]).annotate({ identifier: "StackInstanceStatus" }),
);

export type StackInstanceStatus = typeof StackInstanceStatus.Type;

export const ProductViewAggregationValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Value: Schema_optionalKey(Schema_String),
      ApproximateCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "ProductViewAggregationValue" }),
);

export type ProductViewAggregationValue =
  typeof ProductViewAggregationValue.Type;

export const StackSetOperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE"),
    Schema_Literal("UPDATE"),
    Schema_Literal("DELETE"),
  ]).annotate({ identifier: "StackSetOperationType" }),
);

export type StackSetOperationType = typeof StackSetOperationType.Type;

export const PropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "PropertyValue" }),
  ),
);

export type PropertyValue = typeof PropertyValue.Type;

export const EvaluationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("STATIC"), Schema_Literal("DYNAMIC")]).annotate({
    identifier: "EvaluationType",
  }),
);

export type EvaluationType = typeof EvaluationType.Type;

export const RecordTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_14.annotate({ identifier: "RecordTagKey" }),
  ),
);

export type RecordTagKey = typeof RecordTagKey.Type;

export const RecordTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_14.annotate({ identifier: "RecordTagValue" }),
  ),
);

export type RecordTagValue = typeof RecordTagValue.Type;

export const UniqueTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_15.annotate({ identifier: "UniqueTagKey" }),
  ),
);

export type UniqueTagKey = typeof UniqueTagKey.Type;

export const UniqueTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_15.annotate({ identifier: "UniqueTagValue" }),
  ),
);

export type UniqueTagValue = typeof UniqueTagValue.Type;

export const CodeStarConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1224),
    schemaPattern_16.annotate({ identifier: "CodeStarConnectionArn" }),
  ),
);

export type CodeStarConnectionArn = typeof CodeStarConnectionArn.Type;

export const Repository = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "Repository" }),
  ),
);

export type Repository = typeof Repository.Type;

export const RepositoryBranch = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(250).annotate({ identifier: "RepositoryBranch" }),
  ),
);

export type RepositoryBranch = typeof RepositoryBranch.Type;

export const RepositoryArtifactPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({
      identifier: "RepositoryArtifactPath",
    }),
  ),
);

export type RepositoryArtifactPath = typeof RepositoryArtifactPath.Type;

export const LastSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "LastSyncStatus" }),
);

export type LastSyncStatus = typeof LastSyncStatus.Type;

export const RequiresRecreation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEVER"),
    Schema_Literal("CONDITIONALLY"),
    Schema_Literal("ALWAYS"),
  ]).annotate({ identifier: "RequiresRecreation" }),
);

export type RequiresRecreation = typeof RequiresRecreation.Type;

export const AssociateProductWithPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProductId: Id,
      PortfolioId: Id,
      SourcePortfolioId: Schema_optionalKey(Id),
    }),
  );

export type AssociateProductWithPortfolioInput =
  typeof AssociateProductWithPortfolioInput.Type;

export const CopyProductOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CopyProductToken: Schema_optionalKey(Id),
  }),
);

export type CopyProductOutput = typeof CopyProductOutput.Type;

export const CreatePortfolioShareOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PortfolioShareToken: Schema_optionalKey(Id),
  }),
);

export type CreatePortfolioShareOutput = typeof CreatePortfolioShareOutput.Type;

export const DeleteConstraintInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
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
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PlanId: Id,
      IgnoreErrors: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type DeleteProvisionedProductPlanInput =
  typeof DeleteProvisionedProductPlanInput.Type;

export const DeleteProvisioningArtifactInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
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
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      CopyProductToken: Id,
    }),
);

export type DescribeCopyProductStatusInput =
  typeof DescribeCopyProductStatusInput.Type;

export const DescribePortfolioInput = DeleteConstraintInput;

export type DescribePortfolioInput = typeof DescribePortfolioInput.Type;

export const DescribePortfolioShareStatusInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PortfolioShareToken: Id,
    }),
  );

export type DescribePortfolioShareStatusInput =
  typeof DescribePortfolioShareStatusInput.Type;

export const DescribeProductViewInput = DeleteConstraintInput;

export type DescribeProductViewInput = typeof DescribeProductViewInput.Type;

export const DescribeServiceActionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Id,
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
  }),
);

export type DescribeServiceActionInput = typeof DescribeServiceActionInput.Type;

export const DescribeServiceActionExecutionParametersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisionedProductId: Id,
      ServiceActionId: Id,
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    }),
  );

export type DescribeServiceActionExecutionParametersInput =
  typeof DescribeServiceActionExecutionParametersInput.Type;

export const DisassociateProductFromPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProductId: Id,
      PortfolioId: Id,
    }),
  );

export type DisassociateProductFromPortfolioInput =
  typeof DisassociateProductFromPortfolioInput.Type;

export const ListProvisioningArtifactsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProductId: Id,
    }),
);

export type ListProvisioningArtifactsInput =
  typeof ListProvisioningArtifactsInput.Type;

export const ServiceActionAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceActionId: Id,
    ProductId: Id,
    ProvisioningArtifactId: Id,
  }).annotate({ identifier: "ServiceActionAssociation" }),
);

export type ServiceActionAssociation = typeof ServiceActionAssociation.Type;

export const LaunchPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Id),
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LaunchPath" }),
);

export type LaunchPath = typeof LaunchPath.Type;

export const AcceptPortfolioShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    PortfolioId: Id,
    PortfolioShareType: Schema_optionalKey(PortfolioShareType),
  }),
);

export type AcceptPortfolioShareInput = typeof AcceptPortfolioShareInput.Type;

export const RejectPortfolioShareInput = AcceptPortfolioShareInput;

export type RejectPortfolioShareInput = typeof RejectPortfolioShareInput.Type;

export const InvalidParametersException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(ErrorMessage),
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
    Schema_Struct({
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
  Schema_Struct({
    BudgetName: Schema_optionalKey(BudgetName),
  }).annotate({ identifier: "BudgetDetail" }),
);

export type BudgetDetail = typeof BudgetDetail.Type;

export const AssociatePrincipalWithPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PortfolioId: Id,
      PrincipalARN: PrincipalARN,
      PrincipalType: PrincipalType,
    }),
  );

export type AssociatePrincipalWithPortfolioInput =
  typeof AssociatePrincipalWithPortfolioInput.Type;

export const DisassociatePrincipalFromPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PortfolioId: Id,
      PrincipalARN: PrincipalARN,
      PrincipalType: Schema_optionalKey(PrincipalType),
    }),
  );

export type DisassociatePrincipalFromPortfolioInput =
  typeof DisassociatePrincipalFromPortfolioInput.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrincipalARN: Schema_optionalKey(PrincipalARN),
    PrincipalType: Schema_optionalKey(PrincipalType),
  }).annotate({ identifier: "Principal" }),
);

export type Principal = typeof Principal.Type;

export const AssociateServiceActionWithProvisioningArtifactInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductId: Id,
      ProvisioningArtifactId: Id,
      ServiceActionId: Id,
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      IdempotencyToken: Schema_optionalKey(IdempotencyToken),
    }),
  );

export type AssociateServiceActionWithProvisioningArtifactInput =
  typeof AssociateServiceActionWithProvisioningArtifactInput.Type;

export const DeleteServiceActionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Id,
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    IdempotencyToken: Schema_optionalKey(IdempotencyToken),
  }),
);

export type DeleteServiceActionInput = typeof DeleteServiceActionInput.Type;

export const DisassociateServiceActionFromProvisioningArtifactInput =
  AssociateServiceActionWithProvisioningArtifactInput;

export type DisassociateServiceActionFromProvisioningArtifactInput =
  typeof DisassociateServiceActionFromProvisioningArtifactInput.Type;

export const ExecuteProvisionedProductPlanInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PlanId: Id,
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type ExecuteProvisionedProductPlanInput =
  typeof ExecuteProvisionedProductPlanInput.Type;

export const AssociateTagOptionWithResourceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceId: Schema_String,
      TagOptionId: TagOptionId,
    }),
  );

export type AssociateTagOptionWithResourceInput =
  typeof AssociateTagOptionWithResourceInput.Type;

export const DeleteTagOptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    Id: Schema_optionalKey(Id),
    Name: Schema_optionalKey(ProductViewName),
  }),
);

export type DescribeProductInput = typeof DescribeProductInput.Type;

export const DescribeProductAsAdminInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      Id: Schema_optionalKey(Id),
      Name: Schema_optionalKey(ProductViewName),
      SourcePortfolioId: Schema_optionalKey(Id),
    }),
);

export type DescribeProductAsAdminInput =
  typeof DescribeProductAsAdminInput.Type;

export const CopyProductInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    SourceProductArn: ProductArn,
    TargetProductId: Schema_optionalKey(Id),
    TargetProductName: Schema_optionalKey(ProductViewName),
    SourceProvisioningArtifactIdentifiers: Schema_optionalKey(
      Schema_Array(SourceProvisioningArtifactPropertiesMap),
    ),
    CopyOptions: Schema_optionalKey(Schema_Array(CopyOption)),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CopyProductInput = typeof CopyProductInput.Type;

export const CreateConstraintInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    PortfolioId: Id,
    ProductId: Id,
    Parameters: Schema_String,
    Type: ConstraintType,
    Description: Schema_optionalKey(ConstraintDescription),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CreateConstraintInput = typeof CreateConstraintInput.Type;

export const UpdateConstraintInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    Id: Id,
    Description: Schema_optionalKey(ConstraintDescription),
    Parameters: Schema_optionalKey(Schema_String),
  }),
);

export type UpdateConstraintInput = typeof UpdateConstraintInput.Type;

export const ConstraintSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(ConstraintType),
    Description: Schema_optionalKey(ConstraintDescription),
  }).annotate({ identifier: "ConstraintSummary" }),
);

export type ConstraintSummary = typeof ConstraintSummary.Type;

export const ConstraintDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConstraintId: Schema_optionalKey(Id),
    Type: Schema_optionalKey(ConstraintType),
    Description: Schema_optionalKey(ConstraintDescription),
    Owner: Schema_optionalKey(AccountId),
    ProductId: Schema_optionalKey(Id),
    PortfolioId: Schema_optionalKey(Id),
  }).annotate({ identifier: "ConstraintDetail" }),
);

export type ConstraintDetail = typeof ConstraintDetail.Type;

export const ProvisioningArtifactPreferences = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StackSetAccounts: Schema_optionalKey(Schema_Array(AccountId)),
      StackSetRegions: Schema_optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "ProvisioningArtifactPreferences" }),
);

export type ProvisioningArtifactPreferences =
  typeof ProvisioningArtifactPreferences.Type;

export const ProvisioningPreferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StackSetAccounts: Schema_optionalKey(Schema_Array(AccountId)),
    StackSetRegions: Schema_optionalKey(Schema_Array(Schema_String)),
    StackSetFailureToleranceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    StackSetFailureTolerancePercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    StackSetMaxConcurrencyCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    StackSetMaxConcurrencyPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ProvisioningPreferences" }),
);

export type ProvisioningPreferences = typeof ProvisioningPreferences.Type;

export const ShareError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Accounts: Schema_optionalKey(Schema_Array(AccountId)),
    Message: Schema_optionalKey(Schema_String),
    Error: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ShareError" }),
);

export type ShareError = typeof ShareError.Type;

export const ProductViewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Id),
    ProductId: Schema_optionalKey(Id),
    Name: Schema_optionalKey(ProductViewName),
    Owner: Schema_optionalKey(ProductViewOwner),
    ShortDescription: Schema_optionalKey(ProductViewShortDescription),
    Type: Schema_optionalKey(ProductType),
    Distributor: Schema_optionalKey(Schema_String),
    HasDefaultPath: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SupportEmail: Schema_optionalKey(SupportEmail),
    SupportDescription: Schema_optionalKey(SupportDescription),
    SupportUrl: Schema_optionalKey(SupportUrl),
  }).annotate({ identifier: "ProductViewSummary" }),
);

export type ProductViewSummary = typeof ProductViewSummary.Type;

export const CreateProvisionedProductPlanOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PlanName: Schema_optionalKey(Schema_String),
      PlanId: Schema_optionalKey(Id),
      ProvisionProductId: Schema_optionalKey(Id),
      ProvisionedProductName: Schema_optionalKey(ProvisionedProductName),
      ProvisioningArtifactId: Schema_optionalKey(Id),
    }),
  );

export type CreateProvisionedProductPlanOutput =
  typeof CreateProvisionedProductPlanOutput.Type;

export const DescribeProvisionedProductInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      Id: Schema_optionalKey(Id),
      Name: Schema_optionalKey(ProvisionedProductName),
    }),
);

export type DescribeProvisionedProductInput =
  typeof DescribeProvisionedProductInput.Type;

export const ImportAsProvisionedProductInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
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
    Schema_Struct({
      PlanName: Schema_optionalKey(Schema_String),
      PlanId: Schema_optionalKey(Id),
      ProvisionProductId: Schema_optionalKey(Id),
      ProvisionProductName: Schema_optionalKey(ProvisionedProductName),
      PlanType: Schema_optionalKey(ProvisionedProductPlanType),
      ProvisioningArtifactId: Schema_optionalKey(Id),
    }).annotate({ identifier: "ProvisionedProductPlanSummary" }),
);

export type ProvisionedProductPlanSummary =
  typeof ProvisionedProductPlanSummary.Type;

export const ServiceActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Id),
    Name: Schema_optionalKey(ServiceActionName),
    Description: Schema_optionalKey(ServiceActionDescription),
    DefinitionType: Schema_optionalKey(ServiceActionDefinitionType),
  }).annotate({ identifier: "ServiceActionSummary" }),
);

export type ServiceActionSummary = typeof ServiceActionSummary.Type;

export const CreateTagOptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagOptionKey,
    Value: TagOptionValue,
  }),
);

export type CreateTagOptionInput = typeof CreateTagOptionInput.Type;

export const UpdateTagOptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: TagOptionId,
    Value: Schema_optionalKey(TagOptionValue),
    Active: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateTagOptionInput = typeof UpdateTagOptionInput.Type;

export const TagOptionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagOptionKey),
    Value: Schema_optionalKey(TagOptionValue),
    Active: Schema_optionalKey(Schema_Boolean),
    Id: Schema_optionalKey(TagOptionId),
    Owner: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TagOptionDetail" }),
);

export type TagOptionDetail = typeof TagOptionDetail.Type;

export const TagOptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagOptionKey),
    Values: Schema_optionalKey(Schema_Array(TagOptionValue)),
  }).annotate({ identifier: "TagOptionSummary" }),
);

export type TagOptionSummary = typeof TagOptionSummary.Type;

export const ListTagOptionsFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagOptionKey),
    Value: Schema_optionalKey(TagOptionValue),
    Active: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ListTagOptionsFilters" }),
);

export type ListTagOptionsFilters = typeof ListTagOptionsFilters.Type;

export const DescribeCopyProductStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CopyProductStatus: Schema_optionalKey(CopyProductStatus),
      TargetProductId: Schema_optionalKey(Id),
      StatusDetail: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeCopyProductStatusOutput =
  typeof DescribeCopyProductStatusOutput.Type;

export const UpdatePortfolioShareOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PortfolioShareToken: Schema_optionalKey(Id),
    Status: Schema_optionalKey(ShareStatus),
  }),
);

export type UpdatePortfolioShareOutput = typeof UpdatePortfolioShareOutput.Type;

export const PortfolioShareDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrincipalId: Schema_optionalKey(Id),
    Type: Schema_optionalKey(DescribePortfolioShareType),
    Accepted: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    ShareTagOptions: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SharePrincipals: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "PortfolioShareDetail" }),
);

export type PortfolioShareDetail = typeof PortfolioShareDetail.Type;

export const DescribePortfolioSharesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PortfolioId: Id,
      Type: DescribePortfolioShareType,
      PageToken: Schema_optionalKey(PageToken),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PlanId: Id,
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
    }),
  );

export type DescribeProvisionedProductPlanInput =
  typeof DescribeProvisionedProductPlanInput.Type;

export const DescribeRecordInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    Id: Id,
    PageToken: Schema_optionalKey(PageToken),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type DescribeRecordInput = typeof DescribeRecordInput.Type;

export const GetProvisionedProductOutputsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProvisionedProductId: Schema_optionalKey(Id),
      ProvisionedProductName: Schema_optionalKey(ProvisionedProductName),
      OutputKeys: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(60),
        ),
      ),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
    }),
  );

export type GetProvisionedProductOutputsInput =
  typeof GetProvisionedProductOutputsInput.Type;

export const ListAcceptedPortfolioSharesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PageToken: Schema_optionalKey(PageToken),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      PortfolioShareType: Schema_optionalKey(PortfolioShareType),
    }),
  );

export type ListAcceptedPortfolioSharesInput =
  typeof ListAcceptedPortfolioSharesInput.Type;

export const ListBudgetsForResourceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ResourceId: Id,
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
    }),
);

export type ListBudgetsForResourceInput =
  typeof ListBudgetsForResourceInput.Type;

export const ListConstraintsForPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PortfolioId: Id,
      ProductId: Schema_optionalKey(Id),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListConstraintsForPortfolioInput =
  typeof ListConstraintsForPortfolioInput.Type;

export const ListLaunchPathsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    ProductId: Id,
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    PageToken: Schema_optionalKey(PageToken),
  }),
);

export type ListLaunchPathsInput = typeof ListLaunchPathsInput.Type;

export const ListPortfolioAccessInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    PortfolioId: Id,
    OrganizationParentId: Schema_optionalKey(Id),
    PageToken: Schema_optionalKey(PageToken),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListPortfolioAccessInput = typeof ListPortfolioAccessInput.Type;

export const ListPortfolioAccessOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountIds: Schema_optionalKey(Schema_Array(AccountId)),
    NextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type ListPortfolioAccessOutput = typeof ListPortfolioAccessOutput.Type;

export const ListPortfoliosInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    PageToken: Schema_optionalKey(PageToken),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListPortfoliosInput = typeof ListPortfoliosInput.Type;

export const ListPortfoliosForProductInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProductId: Id,
      PageToken: Schema_optionalKey(PageToken),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PortfolioId: Id,
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
    }),
);

export type ListPrincipalsForPortfolioInput =
  typeof ListPrincipalsForPortfolioInput.Type;

export const ListProvisioningArtifactsForServiceActionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceActionId: Id,
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    }),
  );

export type ListProvisioningArtifactsForServiceActionInput =
  typeof ListProvisioningArtifactsForServiceActionInput.Type;

export const ListResourcesForTagOptionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TagOptionId: TagOptionId,
      ResourceType: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
    }),
);

export type ListResourcesForTagOptionInput =
  typeof ListResourcesForTagOptionInput.Type;

export const ListServiceActionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    PageToken: Schema_optionalKey(PageToken),
  }),
);

export type ListServiceActionsInput = typeof ListServiceActionsInput.Type;

export const ListServiceActionsForProvisioningArtifactInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductId: Id,
      ProvisioningArtifactId: Id,
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    }),
  );

export type ListServiceActionsForProvisioningArtifactInput =
  typeof ListServiceActionsForProvisioningArtifactInput.Type;

export const ListStackInstancesForProvisionedProductInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProvisionedProductId: Id,
      PageToken: Schema_optionalKey(PageToken),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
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
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProvisioningArtifactId: Schema_optionalKey(Id),
      ProductId: Schema_optionalKey(Id),
      ProvisioningArtifactName: Schema_optionalKey(ProvisioningArtifactName),
      ProductName: Schema_optionalKey(ProductViewName),
      Verbose: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
      IncludeProvisioningArtifactParameters: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type DescribeProvisioningArtifactInput =
  typeof DescribeProvisioningArtifactInput.Type;

export const DescribeProvisioningParametersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProductId: Schema_optionalKey(Id),
      ProductName: Schema_optionalKey(ProductViewName),
      ProvisioningArtifactId: Schema_optionalKey(Id),
      ProvisioningArtifactName: Schema_optionalKey(ProvisioningArtifactName),
      PathId: Schema_optionalKey(Id),
      PathName: Schema_optionalKey(PortfolioDisplayName),
    }),
  );

export type DescribeProvisioningParametersInput =
  typeof DescribeProvisioningParametersInput.Type;

export const GetProvisionedProductOutputsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Outputs: Schema_optionalKey(Schema_Array(RecordOutput)),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
  );

export type GetProvisionedProductOutputsOutput =
  typeof GetProvisionedProductOutputsOutput.Type;

export const GetAWSOrganizationsAccessStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccessStatus: Schema_optionalKey(AccessStatus),
    }),
  );

export type GetAWSOrganizationsAccessStatusOutput =
  typeof GetAWSOrganizationsAccessStatusOutput.Type;

export const ListOrganizationPortfolioAccessInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PortfolioId: Id,
      OrganizationNodeType: OrganizationNodeType,
      PageToken: Schema_optionalKey(PageToken),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListOrganizationPortfolioAccessInput =
  typeof ListOrganizationPortfolioAccessInput.Type;

export const OrganizationNode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(OrganizationNodeType),
    Value: Schema_optionalKey(OrganizationNodeValue),
  }).annotate({ identifier: "OrganizationNode" }),
);

export type OrganizationNode = typeof OrganizationNode.Type;

export const ListResourcesForTagOptionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceDetails: Schema_optionalKey(Schema_Array(ResourceDetail)),
      PageToken: Schema_optionalKey(PageToken),
    }),
);

export type ListResourcesForTagOptionOutput =
  typeof ListResourcesForTagOptionOutput.Type;

export const NotifyTerminateProvisionedProductEngineWorkflowResultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkflowToken: EngineWorkflowToken,
      RecordId: Id,
      Status: EngineWorkflowStatus,
      FailureReason: Schema_optionalKey(EngineWorkflowFailureReason),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type NotifyTerminateProvisionedProductEngineWorkflowResultInput =
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultInput.Type;

export const NotifyUpdateProvisionedProductEngineWorkflowResultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkflowToken: EngineWorkflowToken,
      RecordId: Id,
      Status: EngineWorkflowStatus,
      FailureReason: Schema_optionalKey(EngineWorkflowFailureReason),
      Outputs: Schema_optionalKey(Schema_Array(RecordOutput)),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type NotifyUpdateProvisionedProductEngineWorkflowResultInput =
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultInput.Type;

export const SearchProductsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    Filters: Schema_optionalKey(ProductViewFilters),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    SortBy: Schema_optionalKey(ProductViewSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    PageToken: Schema_optionalKey(PageToken),
  }),
);

export type SearchProductsInput = typeof SearchProductsInput.Type;

export const SearchProductsAsAdminInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    PortfolioId: Schema_optionalKey(Id),
    Filters: Schema_optionalKey(ProductViewFilters),
    SortBy: Schema_optionalKey(ProductViewSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    PageToken: Schema_optionalKey(PageToken),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    ProductSource: Schema_optionalKey(ProductSource),
  }),
);

export type SearchProductsAsAdminInput = typeof SearchProductsAsAdminInput.Type;

export const TerminateProvisionedProductInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisionedProductName: Schema_optionalKey(ProvisionedProductNameOrArn),
      ProvisionedProductId: Schema_optionalKey(Id),
      TerminateToken: IdempotencyToken,
      IgnoreErrors: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      RetainPhysicalResources: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type TerminateProvisionedProductInput =
  typeof TerminateProvisionedProductInput.Type;

export const ProvisioningArtifactSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(Id),
      Name: Schema_optionalKey(ProvisioningArtifactName),
      Description: Schema_optionalKey(ProvisioningArtifactDescription),
      CreatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ProvisioningArtifactMetadata: Schema_optionalKey(
        ProvisioningArtifactInfo,
      ),
    }).annotate({ identifier: "ProvisioningArtifactSummary" }),
);

export type ProvisioningArtifactSummary =
  typeof ProvisioningArtifactSummary.Type;

export const UpdateProvisioningArtifactInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProductId: Id,
      ProvisioningArtifactId: Id,
      Name: Schema_optionalKey(ProvisioningArtifactName),
      Description: Schema_optionalKey(ProvisioningArtifactDescription),
      Active: Schema_optionalKey(Schema_Boolean),
      Guidance: Schema_optionalKey(ProvisioningArtifactGuidance),
    }),
);

export type UpdateProvisioningArtifactInput =
  typeof UpdateProvisioningArtifactInput.Type;

export const ProvisioningArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Id),
    Name: Schema_optionalKey(ProvisioningArtifactName),
    Description: Schema_optionalKey(ProvisioningArtifactDescription),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Guidance: Schema_optionalKey(ProvisioningArtifactGuidance),
  }).annotate({ identifier: "ProvisioningArtifact" }),
);

export type ProvisioningArtifact = typeof ProvisioningArtifact.Type;

export const FailedServiceActionAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceActionId: Schema_optionalKey(Id),
      ProductId: Schema_optionalKey(Id),
      ProvisioningArtifactId: Schema_optionalKey(Id),
      ErrorCode: Schema_optionalKey(ServiceActionAssociationErrorCode),
      ErrorMessage: Schema_optionalKey(ServiceActionAssociationErrorMessage),
    }).annotate({ identifier: "FailedServiceActionAssociation" }),
);

export type FailedServiceActionAssociation =
  typeof FailedServiceActionAssociation.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PortfolioDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Id),
    ARN: Schema_optionalKey(ResourceARN),
    DisplayName: Schema_optionalKey(PortfolioDisplayName),
    Description: Schema_optionalKey(PortfolioDescription),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ProviderName: Schema_optionalKey(ProviderName),
  }).annotate({ identifier: "PortfolioDetail" }),
);

export type PortfolioDetail = typeof PortfolioDetail.Type;

export const ProvisioningArtifactProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(ProvisioningArtifactName),
      Description: Schema_optionalKey(ProvisioningArtifactDescription),
      Info: Schema_optionalKey(ProvisioningArtifactInfo),
      Type: Schema_optionalKey(ProvisioningArtifactType),
      DisableTemplateValidation: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ProvisioningArtifactProperties" }),
);

export type ProvisioningArtifactProperties =
  typeof ProvisioningArtifactProperties.Type;

export const ProvisioningArtifactDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Id),
    Name: Schema_optionalKey(ProvisioningArtifactName),
    Description: Schema_optionalKey(ProvisioningArtifactName),
    Type: Schema_optionalKey(ProvisioningArtifactType),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Active: Schema_optionalKey(Schema_Boolean),
    Guidance: Schema_optionalKey(ProvisioningArtifactGuidance),
    SourceRevision: Schema_optionalKey(SourceRevision),
  }).annotate({ identifier: "ProvisioningArtifactDetail" }),
);

export type ProvisioningArtifactDetail = typeof ProvisioningArtifactDetail.Type;

export const UpdateProvisioningParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Key: Schema_optionalKey(ParameterKey),
      Value: Schema_optionalKey(ParameterValue),
      UsePreviousValue: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "UpdateProvisioningParameter" }),
);

export type UpdateProvisioningParameter =
  typeof UpdateProvisioningParameter.Type;

export const ProvisioningParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(ParameterKey),
    Value: Schema_optionalKey(ParameterValue),
  }).annotate({ identifier: "ProvisioningParameter" }),
);

export type ProvisioningParameter = typeof ProvisioningParameter.Type;

export const ServiceActionDefinitionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ServiceActionDefinitionValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("Name"),
        Schema_Literal("Version"),
        Schema_Literal("AssumeRole"),
        Schema_Literal("Parameters"),
      ]),
    ).annotate({
      identifier: "ServiceActionDefinitionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ServiceActionDefinitionMap = typeof ServiceActionDefinitionMap.Type;

export const ProvisionedProductDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ProvisionedProductNameOrArn),
    Arn: Schema_optionalKey(ProvisionedProductNameOrArn),
    Type: Schema_optionalKey(Schema_String),
    Id: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(ProvisionedProductStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IdempotencyToken: Schema_optionalKey(IdempotencyToken),
    LastRecordId: Schema_optionalKey(Schema_String),
    LastProvisioningRecordId: Schema_optionalKey(Id),
    LastSuccessfulProvisioningRecordId: Schema_optionalKey(Id),
    ProductId: Schema_optionalKey(Id),
    ProvisioningArtifactId: Schema_optionalKey(Id),
    LaunchRoleArn: Schema_optionalKey(RoleArn),
  }).annotate({ identifier: "ProvisionedProductDetail" }),
);

export type ProvisionedProductDetail = typeof ProvisionedProductDetail.Type;

export const ProvisioningArtifactParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterKey: Schema_optionalKey(ParameterKey),
      DefaultValue: Schema_optionalKey(Schema_String),
      ParameterType: Schema_optionalKey(Schema_String),
      IsNoEcho: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
      Description: Schema_optionalKey(Schema_String),
      ParameterConstraints: Schema_optionalKey(ParameterConstraints),
    }).annotate({ identifier: "ProvisioningArtifactParameter" }),
);

export type ProvisioningArtifactParameter =
  typeof ProvisioningArtifactParameter.Type;

export const ProvisioningArtifactOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(ProvisioningArtifactOutputKey),
    Description: Schema_optionalKey(OutputDescription),
  }).annotate({ identifier: "ProvisioningArtifactOutput" }),
);

export type ProvisioningArtifactOutput = typeof ProvisioningArtifactOutput.Type;

export const ExecutionParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ExecutionParameterKey),
    Type: Schema_optionalKey(ExecutionParameterType),
    DefaultValues: Schema_optionalKey(
      Schema_Array(ExecutionParameterValue).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    ),
  }).annotate({ identifier: "ExecutionParameter" }),
);

export type ExecutionParameter = typeof ExecutionParameter.Type;

export const ExecutionParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(ExecutionParameterValue).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
    ).annotate({
      identifier: "ExecutionParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExecutionParameterMap = typeof ExecutionParameterMap.Type;

export const AccessLevelFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(AccessLevelFilterKey),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AccessLevelFilter" }),
);

export type AccessLevelFilter = typeof AccessLevelFilter.Type;

export const StackInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Account: Schema_optionalKey(AccountId),
    Region: Schema_optionalKey(Schema_String),
    StackInstanceStatus: Schema_optionalKey(StackInstanceStatus),
  }).annotate({ identifier: "StackInstance" }),
);

export type StackInstance = typeof StackInstance.Type;

export const ProductViewAggregations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(ProductViewAggregationValue)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ProductViewAggregations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProductViewAggregations = typeof ProductViewAggregations.Type;

export const UpdateProvisioningPreferences = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StackSetAccounts: Schema_optionalKey(Schema_Array(AccountId)),
      StackSetRegions: Schema_optionalKey(Schema_Array(Schema_String)),
      StackSetFailureToleranceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      StackSetFailureTolerancePercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      StackSetMaxConcurrencyCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      StackSetMaxConcurrencyPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      StackSetOperationType: Schema_optionalKey(StackSetOperationType),
    }).annotate({ identifier: "UpdateProvisioningPreferences" }),
);

export type UpdateProvisioningPreferences =
  typeof UpdateProvisioningPreferences.Type;

export const ProvisionedProductProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, PropertyValue).check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      Schema_isPropertyNames(
        Schema_Union([Schema_Literal("OWNER"), Schema_Literal("LAUNCH_ROLE")]),
      ).annotate({
        identifier: "ProvisionedProductProperties",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ProvisionedProductProperties =
  typeof ProvisionedProductProperties.Type;

export const RecordTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(RecordTagKey),
    Value: Schema_optionalKey(RecordTagValue),
  }).annotate({ identifier: "RecordTag" }),
);

export type RecordTag = typeof RecordTag.Type;

export const UniqueTagResourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Key: Schema_optionalKey(UniqueTagKey),
      Value: Schema_optionalKey(UniqueTagValue),
    }).annotate({ identifier: "UniqueTagResourceIdentifier" }),
);

export type UniqueTagResourceIdentifier =
  typeof UniqueTagResourceIdentifier.Type;

export const CodeStarParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: CodeStarConnectionArn,
    Repository: Repository,
    Branch: RepositoryBranch,
    ArtifactPath: RepositoryArtifactPath,
  }).annotate({ identifier: "CodeStarParameters" }),
);

export type CodeStarParameters = typeof CodeStarParameters.Type;

export const LastSync = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LastSyncTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSyncStatus: Schema_optionalKey(LastSyncStatus),
    LastSyncStatusMessage: Schema_optionalKey(Schema_String),
    LastSuccessfulSyncTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSuccessfulSyncProvisioningArtifactId: Schema_optionalKey(Id),
  }).annotate({ identifier: "LastSync" }),
);

export type LastSync = typeof LastSync.Type;

export const ResourceTargetDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attribute: Schema_optionalKey(ResourceAttribute),
    Name: Schema_optionalKey(Schema_String),
    RequiresRecreation: Schema_optionalKey(RequiresRecreation),
  }).annotate({ identifier: "ResourceTargetDefinition" }),
);

export type ResourceTargetDefinition = typeof ResourceTargetDefinition.Type;

export const BatchAssociateServiceActionWithProvisioningArtifactInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceActionAssociations: Schema_Array(ServiceActionAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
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
    Schema_Struct({
      Budgets: Schema_optionalKey(Schema_Array(BudgetDetail)),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
);

export type ListBudgetsForResourceOutput =
  typeof ListBudgetsForResourceOutput.Type;

export const ListPrincipalsForPortfolioOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Principals: Schema_optionalKey(Schema_Array(Principal)),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListPrincipalsForPortfolioOutput =
  typeof ListPrincipalsForPortfolioOutput.Type;

export const CreateConstraintOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConstraintDetail: Schema_optionalKey(ConstraintDetail),
    ConstraintParameters: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Status),
  }),
);

export type CreateConstraintOutput = typeof CreateConstraintOutput.Type;

export const DescribeConstraintOutput = CreateConstraintOutput;

export type DescribeConstraintOutput = typeof DescribeConstraintOutput.Type;

export const ListConstraintsForPortfolioOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConstraintDetails: Schema_optionalKey(Schema_Array(ConstraintDetail)),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListConstraintsForPortfolioOutput =
  typeof ListConstraintsForPortfolioOutput.Type;

export const UpdateConstraintOutput = CreateConstraintOutput;

export type UpdateConstraintOutput = typeof UpdateConstraintOutput.Type;

export const ShareDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SuccessfulShares: Schema_optionalKey(Schema_Array(AccountId)),
    ShareErrors: Schema_optionalKey(Schema_Array(ShareError)),
  }).annotate({ identifier: "ShareDetails" }),
);

export type ShareDetails = typeof ShareDetails.Type;

export const ListProvisionedProductPlansOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisionedProductPlans: Schema_optionalKey(
        Schema_Array(ProvisionedProductPlanSummary),
      ),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListProvisionedProductPlansOutput =
  typeof ListProvisionedProductPlansOutput.Type;

export const ListServiceActionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceActionSummaries: Schema_optionalKey(
      Schema_Array(ServiceActionSummary),
    ),
    NextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type ListServiceActionsOutput = typeof ListServiceActionsOutput.Type;

export const ListServiceActionsForProvisioningArtifactOutput =
  ListServiceActionsOutput;

export type ListServiceActionsForProvisioningArtifactOutput =
  typeof ListServiceActionsForProvisioningArtifactOutput.Type;

export const CreateTagOptionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagOptionDetail: Schema_optionalKey(TagOptionDetail),
  }),
);

export type CreateTagOptionOutput = typeof CreateTagOptionOutput.Type;

export const DescribeTagOptionOutput = CreateTagOptionOutput;

export type DescribeTagOptionOutput = typeof DescribeTagOptionOutput.Type;

export const ListTagOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagOptionDetails: Schema_optionalKey(Schema_Array(TagOptionDetail)),
    PageToken: Schema_optionalKey(PageToken),
  }),
);

export type ListTagOptionsOutput = typeof ListTagOptionsOutput.Type;

export const UpdateTagOptionOutput = CreateTagOptionOutput;

export type UpdateTagOptionOutput = typeof UpdateTagOptionOutput.Type;

export const ListTagOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(ListTagOptionsFilters),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    PageToken: Schema_optionalKey(PageToken),
  }),
);

export type ListTagOptionsInput = typeof ListTagOptionsInput.Type;

export const DescribePortfolioSharesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextPageToken: Schema_optionalKey(PageToken),
      PortfolioShareDetails: Schema_optionalKey(
        Schema_Array(PortfolioShareDetail),
      ),
    }),
);

export type DescribePortfolioSharesOutput =
  typeof DescribePortfolioSharesOutput.Type;

export const CreatePortfolioShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    PortfolioId: Id,
    AccountId: Schema_optionalKey(AccountId),
    OrganizationNode: Schema_optionalKey(OrganizationNode),
    ShareTagOptions: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SharePrincipals: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type CreatePortfolioShareInput = typeof CreatePortfolioShareInput.Type;

export const DeletePortfolioShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    PortfolioId: Id,
    AccountId: Schema_optionalKey(AccountId),
    OrganizationNode: Schema_optionalKey(OrganizationNode),
  }),
);

export type DeletePortfolioShareInput = typeof DeletePortfolioShareInput.Type;

export const ListOrganizationPortfolioAccessOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationNodes: Schema_optionalKey(Schema_Array(OrganizationNode)),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListOrganizationPortfolioAccessOutput =
  typeof ListOrganizationPortfolioAccessOutput.Type;

export const UpdatePortfolioShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    PortfolioId: Id,
    AccountId: Schema_optionalKey(AccountId),
    OrganizationNode: Schema_optionalKey(OrganizationNode),
    ShareTagOptions: Schema_optionalKey(Schema_Boolean),
    SharePrincipals: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdatePortfolioShareInput = typeof UpdatePortfolioShareInput.Type;

export const DescribeProductOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductViewSummary: Schema_optionalKey(ProductViewSummary),
    ProvisioningArtifacts: Schema_optionalKey(
      Schema_Array(ProvisioningArtifact),
    ),
    Budgets: Schema_optionalKey(Schema_Array(BudgetDetail)),
    LaunchPaths: Schema_optionalKey(Schema_Array(LaunchPath)),
  }),
);

export type DescribeProductOutput = typeof DescribeProductOutput.Type;

export const DescribeProductViewOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductViewSummary: Schema_optionalKey(ProductViewSummary),
    ProvisioningArtifacts: Schema_optionalKey(
      Schema_Array(ProvisioningArtifact),
    ),
  }),
);

export type DescribeProductViewOutput = typeof DescribeProductViewOutput.Type;

export const ProvisioningArtifactView = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductViewSummary: Schema_optionalKey(ProductViewSummary),
    ProvisioningArtifact: Schema_optionalKey(ProvisioningArtifact),
  }).annotate({ identifier: "ProvisioningArtifactView" }),
);

export type ProvisioningArtifactView = typeof ProvisioningArtifactView.Type;

export const BatchAssociateServiceActionWithProvisioningArtifactOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FailedServiceActionAssociations: Schema_optionalKey(
        Schema_Array(FailedServiceActionAssociation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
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
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    DisplayName: PortfolioDisplayName,
    Description: Schema_optionalKey(PortfolioDescription),
    ProviderName: ProviderName,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    ),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CreatePortfolioInput = typeof CreatePortfolioInput.Type;

export const UpdatePortfolioInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    Id: Id,
    DisplayName: Schema_optionalKey(PortfolioDisplayName),
    Description: Schema_optionalKey(PortfolioDescription),
    ProviderName: Schema_optionalKey(ProviderName),
    AddTags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    ),
    RemoveTags: Schema_optionalKey(Schema_Array(TagKey)),
  }),
);

export type UpdatePortfolioInput = typeof UpdatePortfolioInput.Type;

export const LaunchPathSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Id),
    ConstraintSummaries: Schema_optionalKey(Schema_Array(ConstraintSummary)),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LaunchPathSummary" }),
);

export type LaunchPathSummary = typeof LaunchPathSummary.Type;

export const ProvisionedProductAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(ProvisionedProductNameOrArn),
      Arn: Schema_optionalKey(ProvisionedProductNameOrArn),
      Type: Schema_optionalKey(Schema_String),
      Id: Schema_optionalKey(Id),
      Status: Schema_optionalKey(ProvisionedProductStatus),
      StatusMessage: Schema_optionalKey(Schema_String),
      CreatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      IdempotencyToken: Schema_optionalKey(IdempotencyToken),
      LastRecordId: Schema_optionalKey(Id),
      LastProvisioningRecordId: Schema_optionalKey(Id),
      LastSuccessfulProvisioningRecordId: Schema_optionalKey(Id),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      PhysicalId: Schema_optionalKey(Schema_String),
      ProductId: Schema_optionalKey(Id),
      ProductName: Schema_optionalKey(ProductViewName),
      ProvisioningArtifactId: Schema_optionalKey(Id),
      ProvisioningArtifactName: Schema_optionalKey(ProvisioningArtifactName),
      UserArn: Schema_optionalKey(Schema_String),
      UserArnSession: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ProvisionedProductAttribute" }),
);

export type ProvisionedProductAttribute =
  typeof ProvisionedProductAttribute.Type;

export const CreatePortfolioOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PortfolioDetail: Schema_optionalKey(PortfolioDetail),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreatePortfolioOutput = typeof CreatePortfolioOutput.Type;

export const DescribePortfolioOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PortfolioDetail: Schema_optionalKey(PortfolioDetail),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    TagOptions: Schema_optionalKey(Schema_Array(TagOptionDetail)),
    Budgets: Schema_optionalKey(Schema_Array(BudgetDetail)),
  }),
);

export type DescribePortfolioOutput = typeof DescribePortfolioOutput.Type;

export const ListAcceptedPortfolioSharesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PortfolioDetails: Schema_optionalKey(Schema_Array(PortfolioDetail)),
      NextPageToken: Schema_optionalKey(PageToken),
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
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProductId: Id,
      Parameters: ProvisioningArtifactProperties,
      IdempotencyToken: IdempotencyToken,
    }),
);

export type CreateProvisioningArtifactInput =
  typeof CreateProvisioningArtifactInput.Type;

export const CreateProvisioningArtifactOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisioningArtifactDetail: Schema_optionalKey(
        ProvisioningArtifactDetail,
      ),
      Info: Schema_optionalKey(ProvisioningArtifactInfo),
      Status: Schema_optionalKey(Status),
    }),
  );

export type CreateProvisioningArtifactOutput =
  typeof CreateProvisioningArtifactOutput.Type;

export const ListProvisioningArtifactsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProvisioningArtifactDetails: Schema_optionalKey(
        Schema_Array(ProvisioningArtifactDetail),
      ),
      NextPageToken: Schema_optionalKey(PageToken),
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
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      PlanName: Schema_String,
      PlanType: ProvisionedProductPlanType,
      NotificationArns: Schema_optionalKey(
        Schema_Array(NotificationArn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
      PathId: Schema_optionalKey(Id),
      ProductId: Id,
      ProvisionedProductName: ProvisionedProductName,
      ProvisioningArtifactId: Id,
      ProvisioningParameters: Schema_optionalKey(
        Schema_Array(UpdateProvisioningParameter),
      ),
      IdempotencyToken: IdempotencyToken,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateProvisionedProductPlanInput =
  typeof CreateProvisionedProductPlanInput.Type;

export const ProvisionedProductPlanDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CreatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      PathId: Schema_optionalKey(Id),
      ProductId: Schema_optionalKey(Id),
      PlanName: Schema_optionalKey(Schema_String),
      PlanId: Schema_optionalKey(Id),
      ProvisionProductId: Schema_optionalKey(Id),
      ProvisionProductName: Schema_optionalKey(ProvisionedProductName),
      PlanType: Schema_optionalKey(ProvisionedProductPlanType),
      ProvisioningArtifactId: Schema_optionalKey(Id),
      Status: Schema_optionalKey(ProvisionedProductPlanStatus),
      UpdatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NotificationArns: Schema_optionalKey(
        Schema_Array(NotificationArn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
      ProvisioningParameters: Schema_optionalKey(
        Schema_Array(UpdateProvisioningParameter),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      StatusMessage: Schema_optionalKey(StatusMessage),
    }).annotate({ identifier: "ProvisionedProductPlanDetails" }),
);

export type ProvisionedProductPlanDetails =
  typeof ProvisionedProductPlanDetails.Type;

export const ProvisionProductInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    ProductId: Schema_optionalKey(Id),
    ProductName: Schema_optionalKey(ProductViewName),
    ProvisioningArtifactId: Schema_optionalKey(Id),
    ProvisioningArtifactName: Schema_optionalKey(ProvisioningArtifactName),
    PathId: Schema_optionalKey(Id),
    PathName: Schema_optionalKey(PortfolioDisplayName),
    ProvisionedProductName: ProvisionedProductName,
    ProvisioningParameters: Schema_optionalKey(
      Schema_Array(ProvisioningParameter),
    ),
    ProvisioningPreferences: Schema_optionalKey(ProvisioningPreferences),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    NotificationArns: Schema_optionalKey(
      Schema_Array(NotificationArn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    ProvisionToken: IdempotencyToken,
  }),
);

export type ProvisionProductInput = typeof ProvisionProductInput.Type;

export const CreateServiceActionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ServiceActionName,
    DefinitionType: ServiceActionDefinitionType,
    Definition: ServiceActionDefinitionMap,
    Description: Schema_optionalKey(ServiceActionDescription),
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CreateServiceActionInput = typeof CreateServiceActionInput.Type;

export const UpdateServiceActionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Id,
    Name: Schema_optionalKey(ServiceActionName),
    Definition: Schema_optionalKey(ServiceActionDefinitionMap),
    Description: Schema_optionalKey(ServiceActionDescription),
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
  }),
);

export type UpdateServiceActionInput = typeof UpdateServiceActionInput.Type;

export const ServiceActionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceActionSummary: Schema_optionalKey(ServiceActionSummary),
    Definition: Schema_optionalKey(ServiceActionDefinitionMap),
  }).annotate({ identifier: "ServiceActionDetail" }),
);

export type ServiceActionDetail = typeof ServiceActionDetail.Type;

export const DescribeProvisionedProductOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisionedProductDetail: Schema_optionalKey(ProvisionedProductDetail),
      CloudWatchDashboards: Schema_optionalKey(
        Schema_Array(CloudWatchDashboard),
      ),
    }),
  );

export type DescribeProvisionedProductOutput =
  typeof DescribeProvisionedProductOutput.Type;

export const ScanProvisionedProductsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProvisionedProducts: Schema_optionalKey(
        Schema_Array(ProvisionedProductDetail),
      ),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
);

export type ScanProvisionedProductsOutput =
  typeof ScanProvisionedProductsOutput.Type;

export const DescribeProvisioningArtifactOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisioningArtifactDetail: Schema_optionalKey(
        ProvisioningArtifactDetail,
      ),
      Info: Schema_optionalKey(ProvisioningArtifactInfo),
      Status: Schema_optionalKey(Status),
      ProvisioningArtifactParameters: Schema_optionalKey(
        Schema_Array(ProvisioningArtifactParameter),
      ),
    }),
  );

export type DescribeProvisioningArtifactOutput =
  typeof DescribeProvisioningArtifactOutput.Type;

export const DescribeProvisioningParametersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisioningArtifactParameters: Schema_optionalKey(
        Schema_Array(ProvisioningArtifactParameter),
      ),
      ConstraintSummaries: Schema_optionalKey(Schema_Array(ConstraintSummary)),
      UsageInstructions: Schema_optionalKey(Schema_Array(UsageInstruction)),
      TagOptions: Schema_optionalKey(Schema_Array(TagOptionSummary)),
      ProvisioningArtifactPreferences: Schema_optionalKey(
        ProvisioningArtifactPreferences,
      ),
      ProvisioningArtifactOutputs: Schema_optionalKey(
        Schema_Array(ProvisioningArtifactOutput).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(60),
        ),
      ),
      ProvisioningArtifactOutputKeys: Schema_optionalKey(
        Schema_Array(ProvisioningArtifactOutput).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(60),
        ),
      ),
    }),
  );

export type DescribeProvisioningParametersOutput =
  typeof DescribeProvisioningParametersOutput.Type;

export const DescribeServiceActionExecutionParametersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceActionParameters: Schema_optionalKey(
        Schema_Array(ExecutionParameter),
      ),
    }),
  );

export type DescribeServiceActionExecutionParametersOutput =
  typeof DescribeServiceActionExecutionParametersOutput.Type;

export const ExecuteProvisionedProductServiceActionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisionedProductId: Id,
      ServiceActionId: Id,
      ExecuteToken: IdempotencyToken,
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      Parameters: Schema_optionalKey(ExecutionParameterMap),
    }),
  );

export type ExecuteProvisionedProductServiceActionInput =
  typeof ExecuteProvisionedProductServiceActionInput.Type;

export const ListProvisionedProductPlansInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProvisionProductId: Schema_optionalKey(Id),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
      AccessLevelFilter: Schema_optionalKey(AccessLevelFilter),
    }),
  );

export type ListProvisionedProductPlansInput =
  typeof ListProvisionedProductPlansInput.Type;

export const ListRecordHistoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    AccessLevelFilter: Schema_optionalKey(AccessLevelFilter),
    SearchFilter: Schema_optionalKey(ListRecordHistorySearchFilter),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    PageToken: Schema_optionalKey(PageToken),
  }),
);

export type ListRecordHistoryInput = typeof ListRecordHistoryInput.Type;

export const ScanProvisionedProductsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      AccessLevelFilter: Schema_optionalKey(AccessLevelFilter),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
    }),
);

export type ScanProvisionedProductsInput =
  typeof ScanProvisionedProductsInput.Type;

export const SearchProvisionedProductsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      AccessLevelFilter: Schema_optionalKey(AccessLevelFilter),
      Filters: Schema_optionalKey(ProvisionedProductFilters),
      SortBy: Schema_optionalKey(Schema_String),
      SortOrder: Schema_optionalKey(SortOrder),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      PageToken: Schema_optionalKey(PageToken),
    }),
);

export type SearchProvisionedProductsInput =
  typeof SearchProvisionedProductsInput.Type;

export const ListStackInstancesForProvisionedProductOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StackInstances: Schema_optionalKey(Schema_Array(StackInstance)),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListStackInstancesForProvisionedProductOutput =
  typeof ListStackInstancesForProvisionedProductOutput.Type;

export const SearchProductsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductViewSummaries: Schema_optionalKey(Schema_Array(ProductViewSummary)),
    ProductViewAggregations: Schema_optionalKey(ProductViewAggregations),
    NextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type SearchProductsOutput = typeof SearchProductsOutput.Type;

export const UpdateProvisionedProductInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProvisionedProductName: Schema_optionalKey(ProvisionedProductNameOrArn),
      ProvisionedProductId: Schema_optionalKey(Id),
      ProductId: Schema_optionalKey(Id),
      ProductName: Schema_optionalKey(ProductViewName),
      ProvisioningArtifactId: Schema_optionalKey(Id),
      ProvisioningArtifactName: Schema_optionalKey(ProvisioningArtifactName),
      PathId: Schema_optionalKey(Id),
      PathName: Schema_optionalKey(PortfolioDisplayName),
      ProvisioningParameters: Schema_optionalKey(
        Schema_Array(UpdateProvisioningParameter),
      ),
      ProvisioningPreferences: Schema_optionalKey(
        UpdateProvisioningPreferences,
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      UpdateToken: IdempotencyToken,
    }),
);

export type UpdateProvisionedProductInput =
  typeof UpdateProvisionedProductInput.Type;

export const UpdateProvisionedProductPropertiesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceptLanguage: Schema_optionalKey(AcceptLanguage),
      ProvisionedProductId: Id,
      ProvisionedProductProperties: ProvisionedProductProperties,
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type UpdateProvisionedProductPropertiesInput =
  typeof UpdateProvisionedProductPropertiesInput.Type;

export const UpdateProvisionedProductPropertiesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisionedProductId: Schema_optionalKey(Id),
      ProvisionedProductProperties: Schema_optionalKey(
        ProvisionedProductProperties,
      ),
      RecordId: Schema_optionalKey(Id),
      Status: Schema_optionalKey(RecordStatus),
    }),
  );

export type UpdateProvisionedProductPropertiesOutput =
  typeof UpdateProvisionedProductPropertiesOutput.Type;

export const RecordDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordId: Schema_optionalKey(Id),
    ProvisionedProductName: Schema_optionalKey(ProvisionedProductName),
    Status: Schema_optionalKey(RecordStatus),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ProvisionedProductType: Schema_optionalKey(Schema_String),
    RecordType: Schema_optionalKey(Schema_String),
    ProvisionedProductId: Schema_optionalKey(Id),
    ProductId: Schema_optionalKey(Id),
    ProvisioningArtifactId: Schema_optionalKey(Id),
    PathId: Schema_optionalKey(Id),
    RecordErrors: Schema_optionalKey(Schema_Array(RecordError)),
    RecordTags: Schema_optionalKey(
      Schema_Array(RecordTag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    LaunchRoleArn: Schema_optionalKey(RoleArn),
  }).annotate({ identifier: "RecordDetail" }),
);

export type RecordDetail = typeof RecordDetail.Type;

export const EngineWorkflowResourceIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UniqueTag: Schema_optionalKey(UniqueTagResourceIdentifier),
    }).annotate({ identifier: "EngineWorkflowResourceIdentifier" }),
  );

export type EngineWorkflowResourceIdentifier =
  typeof EngineWorkflowResourceIdentifier.Type;

export const SourceConnectionParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeStar: Schema_optionalKey(CodeStarParameters),
  }).annotate({ identifier: "SourceConnectionParameters" }),
);

export type SourceConnectionParameters = typeof SourceConnectionParameters.Type;

export const ResourceChangeDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Target: Schema_optionalKey(ResourceTargetDefinition),
    Evaluation: Schema_optionalKey(EvaluationType),
    CausingEntity: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ResourceChangeDetail" }),
);

export type ResourceChangeDetail = typeof ResourceChangeDetail.Type;

export const DescribePortfolioShareStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PortfolioShareToken: Schema_optionalKey(Id),
      PortfolioId: Schema_optionalKey(Id),
      OrganizationNodeValue: Schema_optionalKey(OrganizationNodeValue),
      Status: Schema_optionalKey(ShareStatus),
      ShareDetails: Schema_optionalKey(ShareDetails),
    }),
  );

export type DescribePortfolioShareStatusOutput =
  typeof DescribePortfolioShareStatusOutput.Type;

export const ListProvisioningArtifactsForServiceActionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisioningArtifactViews: Schema_optionalKey(
        Schema_Array(ProvisioningArtifactView),
      ),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListProvisioningArtifactsForServiceActionOutput =
  typeof ListProvisioningArtifactsForServiceActionOutput.Type;

export const ListLaunchPathsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LaunchPathSummaries: Schema_optionalKey(Schema_Array(LaunchPathSummary)),
    NextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type ListLaunchPathsOutput = typeof ListLaunchPathsOutput.Type;

export const SearchProvisionedProductsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProvisionedProducts: Schema_optionalKey(
        Schema_Array(ProvisionedProductAttribute),
      ),
      TotalResultsCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
);

export type SearchProvisionedProductsOutput =
  typeof SearchProvisionedProductsOutput.Type;

export const CreateServiceActionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceActionDetail: Schema_optionalKey(ServiceActionDetail),
  }),
);

export type CreateServiceActionOutput = typeof CreateServiceActionOutput.Type;

export const DescribeServiceActionOutput = CreateServiceActionOutput;

export type DescribeServiceActionOutput =
  typeof DescribeServiceActionOutput.Type;

export const UpdateServiceActionOutput = CreateServiceActionOutput;

export type UpdateServiceActionOutput = typeof UpdateServiceActionOutput.Type;

export const DescribeRecordOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordDetail: Schema_optionalKey(RecordDetail),
    RecordOutputs: Schema_optionalKey(Schema_Array(RecordOutput)),
    NextPageToken: Schema_optionalKey(PageToken),
  }),
);

export type DescribeRecordOutput = typeof DescribeRecordOutput.Type;

export const ExecuteProvisionedProductPlanOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RecordDetail: Schema_optionalKey(RecordDetail),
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
  Schema_Struct({
    RecordDetails: Schema_optionalKey(Schema_Array(RecordDetail)),
    NextPageToken: Schema_optionalKey(PageToken),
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
    Schema_Struct({
      WorkflowToken: EngineWorkflowToken,
      RecordId: Id,
      Status: EngineWorkflowStatus,
      FailureReason: Schema_optionalKey(EngineWorkflowFailureReason),
      ResourceIdentifier: Schema_optionalKey(EngineWorkflowResourceIdentifier),
      Outputs: Schema_optionalKey(Schema_Array(RecordOutput)),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type NotifyProvisionProductEngineWorkflowResultInput =
  typeof NotifyProvisionProductEngineWorkflowResultInput.Type;

export const SourceConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(SourceType),
    ConnectionParameters: SourceConnectionParameters,
  }).annotate({ identifier: "SourceConnection" }),
);

export type SourceConnection = typeof SourceConnection.Type;

export const SourceConnectionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(SourceType),
    ConnectionParameters: Schema_optionalKey(SourceConnectionParameters),
    LastSync: Schema_optionalKey(LastSync),
  }).annotate({ identifier: "SourceConnectionDetail" }),
);

export type SourceConnectionDetail = typeof SourceConnectionDetail.Type;

export const ResourceChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(ChangeAction),
    LogicalResourceId: Schema_optionalKey(Schema_String),
    PhysicalResourceId: Schema_optionalKey(Schema_String),
    ResourceType: Schema_optionalKey(PlanResourceType),
    Replacement: Schema_optionalKey(Replacement),
    Scope: Schema_optionalKey(Schema_Array(ResourceAttribute)),
    Details: Schema_optionalKey(Schema_Array(ResourceChangeDetail)),
  }).annotate({ identifier: "ResourceChange" }),
);

export type ResourceChange = typeof ResourceChange.Type;

export const CreateProductInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    Name: ProductViewName,
    Owner: ProductViewOwner,
    Description: Schema_optionalKey(ProductViewShortDescription),
    Distributor: Schema_optionalKey(ProductViewOwner),
    SupportDescription: Schema_optionalKey(SupportDescription),
    SupportEmail: Schema_optionalKey(SupportEmail),
    SupportUrl: Schema_optionalKey(SupportUrl),
    ProductType: ProductType,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    ),
    ProvisioningArtifactParameters: Schema_optionalKey(
      ProvisioningArtifactProperties,
    ),
    IdempotencyToken: IdempotencyToken,
    SourceConnection: Schema_optionalKey(SourceConnection),
  }),
);

export type CreateProductInput = typeof CreateProductInput.Type;

export const UpdateProductInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptLanguage: Schema_optionalKey(AcceptLanguage),
    Id: Id,
    Name: Schema_optionalKey(ProductViewName),
    Owner: Schema_optionalKey(ProductViewOwner),
    Description: Schema_optionalKey(ProductViewShortDescription),
    Distributor: Schema_optionalKey(ProductViewOwner),
    SupportDescription: Schema_optionalKey(SupportDescription),
    SupportEmail: Schema_optionalKey(SupportEmail),
    SupportUrl: Schema_optionalKey(SupportUrl),
    AddTags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    ),
    RemoveTags: Schema_optionalKey(Schema_Array(TagKey)),
    SourceConnection: Schema_optionalKey(SourceConnection),
  }),
);

export type UpdateProductInput = typeof UpdateProductInput.Type;

export const ProductViewDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductViewSummary: Schema_optionalKey(ProductViewSummary),
    Status: Schema_optionalKey(Status),
    ProductARN: Schema_optionalKey(ResourceARN),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SourceConnection: Schema_optionalKey(SourceConnectionDetail),
  }).annotate({ identifier: "ProductViewDetail" }),
);

export type ProductViewDetail = typeof ProductViewDetail.Type;

export const DescribeProvisionedProductPlanOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisionedProductPlanDetails: Schema_optionalKey(
        ProvisionedProductPlanDetails,
      ),
      ResourceChanges: Schema_optionalKey(Schema_Array(ResourceChange)),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
  );

export type DescribeProvisionedProductPlanOutput =
  typeof DescribeProvisionedProductPlanOutput.Type;

export const CreateProductOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductViewDetail: Schema_optionalKey(ProductViewDetail),
    ProvisioningArtifactDetail: Schema_optionalKey(ProvisioningArtifactDetail),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateProductOutput = typeof CreateProductOutput.Type;

export const DescribeProductAsAdminOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProductViewDetail: Schema_optionalKey(ProductViewDetail),
      ProvisioningArtifactSummaries: Schema_optionalKey(
        Schema_Array(ProvisioningArtifactSummary),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      TagOptions: Schema_optionalKey(Schema_Array(TagOptionDetail)),
      Budgets: Schema_optionalKey(Schema_Array(BudgetDetail)),
    }),
);

export type DescribeProductAsAdminOutput =
  typeof DescribeProductAsAdminOutput.Type;

export const SearchProductsAsAdminOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProductViewDetails: Schema_optionalKey(Schema_Array(ProductViewDetail)),
      NextPageToken: Schema_optionalKey(PageToken),
    }),
);

export type SearchProductsAsAdminOutput =
  typeof SearchProductsAsAdminOutput.Type;

export const UpdateProductOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductViewDetail: Schema_optionalKey(ProductViewDetail),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type UpdateProductOutput = typeof UpdateProductOutput.Type;
