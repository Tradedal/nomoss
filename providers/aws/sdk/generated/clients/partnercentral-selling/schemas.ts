// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
  Literal,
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

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{0,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{0,120}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{1,2048}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?=.{1,255}$)(arn:.*|engi-[0-9a-z]{13})$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^O[0-9]{1,19}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{0,255}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{1,255}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]*:partnercentral:[a-z0-9\\-]*:[0-9]{12}:catalog\\/[a-zA-Z]+\\/customer-account\\/cust-acc-[0-9a-z]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^cust-acc-[0-9a-z]{13}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{0,40}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^eng-[0-9a-z]{14}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(arn:.*|eng-[0-9a-z]{14})$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{1,3}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^engi-[0-9,a-z]{13}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:partnercentral::[0-9]{12}:[a-zA-Z]+\\/engagement-invitation\\/engi-[0-9,a-z]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{20,2000}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{3,80}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^job-[0-9a-z]{13}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(arn:.*|cust-acc-[0-9a-z]{13})$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(arn:.*|bulkjob-[0-9a-z]{13})$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]*:partnercentral:[a-z0-9\\-]*:[0-9]{12}:catalog\\/[a-zA-Z]+\\/customer-account-bulk-job\\/bulkjob-[0-9a-z]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^bulkjob-[0-9a-z]{13}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9]{12}|\\w{1,12})$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\u007E\\u00A0-\\uD7FF\\uE000-\\uFFFD]{1,80}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^task-[0-9a-z]{14}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ctx-[0-9a-z]{14}$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{0,2048}$)arn:aws:iam::\\d{12}:role\\/([-+=,.@_a-zA-Z0-9]+\\/)*[-+=,.@_a-zA-Z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(arn:.*|task-[0-9a-z]{13})$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(arn:.*|eng-grp-[0-9a-z]{14})$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-9][0-9]*$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^S-[0-9]{1,19}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{1,1000}$)arn:[\\w+=/,.@-]+:partnercentral:[\\w+=/,.@-]*:[0-9]{12}:catalog\\/([a-zA-Z]+)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{0,2048}$)(arn:aws:iam::\\d{12}:role\\/([-+=,.@_a-zA-Z0-9]+\\/)*)?[-+=,.@_a-zA-Z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^eng-grp-[0-9a-z]{14}$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(s3:\\/\\/|https:\\/\\/).*$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("task-[0-9a-z]{13}$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{1,128}$)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{0,80}$)[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{0,80}$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{4,255}$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{9}$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{0,20}$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{0,256}$)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^((0|([1-9][0-9]{0,30}))(\\.[0-9]{0,2})?)?$", "u"),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{1,80}$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(0|([1-9][0-9]{0,30}))(\\.[0-9]{0,2})?$", "u"),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[1-9][0-9]{3}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$",
      "u",
    ),
  ),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]{1,120}$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:aws-marketplace:[a-z]{1,2}-[a-z]*-\\d+:\\d{12}:AWSMarketplace\\/Offer\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:aws-marketplace:[a-z]{1,2}-[a-z]*-\\d+:\\d{12}:AWSMarketplace\\/OfferSet\\/offerset-.*",
      "u",
    ),
  ),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/(calculator\\.aws|pricing\\.calculator\\.aws\\.eu)\\/#\\/estimate\\?id=[a-f0-9]{32,64}$",
      "u",
    ),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9_+-]+(?:\\/[A-Za-z0-9_+-]+)*$", "u"),
  ),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{4,255}$)((http|https):\\/\\/)??(www[.])??([a-zA-Z0-9]|-)+?([.][a-zA-Z0-9(-|/|=|?)??]+?)+?$",
      "u",
    ),
  ),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{1,80}$)[a-zA-Z0-9.!#$%&'*+/=?^_{|}~-]+@[a-zA-Z0-9-]+(?:.[a-zA-Z0-9-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?:[01][0-9]|2[0-3]):[0-5][0-9]$", "u")),
);

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ConflictException = ResourceNotFoundException;

export type ConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ThrottlingException = ResourceNotFoundException;

export type ThrottlingException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InternalServerException = ResourceNotFoundException;

export type InternalServerException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = ResourceNotFoundException;

export type ServiceQuotaExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const CatalogIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "CatalogIdentifier" }),
  ),
);

export type CatalogIdentifier = typeof Schema_String.Type;

export const EngagementInvitationArnOrIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_6.annotate({
        identifier: "EngagementInvitationArnOrIdentifier",
      }),
    ),
  );

export type EngagementInvitationArnOrIdentifier = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUEST_VALIDATION_FAILED"),
    Literal("BUSINESS_VALIDATION_FAILED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason =
  | "REQUEST_VALIDATION_FAILED"
  | "BUSINESS_VALIDATION_FAILED";

export const AccessDeniedExceptionErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INCOMPATIBLE_BENEFIT_AWS_PARTNER_STATE"),
      Literal("SEARCH_OPPORTUNITIES_NOT_ENABLED"),
      Literal("SEARCH_OPPORTUNITIES_DATA_NOT_ROUTED_TO_DDB"),
      Literal("OPPORTUNITY_BULK_JOB_NOT_ENABLED"),
    ]).annotate({ identifier: "AccessDeniedExceptionErrorCode" }),
);

export type AccessDeniedExceptionErrorCode =
  | "INCOMPATIBLE_BENEFIT_AWS_PARTNER_STATE"
  | "SEARCH_OPPORTUNITIES_NOT_ENABLED"
  | "SEARCH_OPPORTUNITIES_DATA_NOT_ROUTED_TO_DDB"
  | "OPPORTUNITY_BULK_JOB_NOT_ENABLED";

export const OpportunityIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_7.annotate({ identifier: "OpportunityIdentifier" }),
  ),
);

export type OpportunityIdentifier = typeof Schema_String.Type;

export const RelatedEntityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Solutions"),
    Literal("AwsProducts"),
    Literal("AwsMarketplaceOffers"),
    Literal("AwsMarketplaceOfferSets"),
    Literal("AwsMarketplaceSolutions"),
    Literal("AwsMarketplaceProducts"),
  ]).annotate({ identifier: "RelatedEntityType" }),
);

export type RelatedEntityType =
  | "Solutions"
  | "AwsProducts"
  | "AwsMarketplaceOffers"
  | "AwsMarketplaceOfferSets"
  | "AwsMarketplaceSolutions"
  | "AwsMarketplaceProducts";

export const PartnerAccountIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "PartnerAccountIdentifier" }),
  ),
);

export type PartnerAccountIdentifier = typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "ClientToken" })),
);

export type ClientToken = typeof Schema_String.Type;

export const CustomerAccountArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_10.annotate({ identifier: "CustomerAccountArn" }),
  ),
);

export type CustomerAccountArn = typeof Schema_String.Type;

export const CustomerAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "CustomerAccountId" }),
  ),
);

export type CustomerAccountId = typeof Schema_String.Type;

export const EnrichmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("ENRICHED"),
    Literal("NO_MATCH_FOUND"),
    Literal("ACTION_REQUIRED"),
  ]).annotate({ identifier: "EnrichmentStatus" }),
);

export type EnrichmentStatus =
  | "PENDING"
  | "ENRICHED"
  | "NO_MATCH_FOUND"
  | "ACTION_REQUIRED";

export const EngagementTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_12.annotate({ identifier: "EngagementTitle" }),
  ),
);

export type EngagementTitle = typeof Schema_String.Type;

export const EngagementDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_8.annotate({ identifier: "EngagementDescription" }),
  ),
);

export type EngagementDescription = typeof Schema_String.Type;

export const EngagementIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_13.annotate({ identifier: "EngagementIdentifier" }),
  ),
);

export type EngagementIdentifier = typeof Schema_String.Type;

export const EngagementArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_14.annotate({ identifier: "EngagementArn" }),
  ),
);

export type EngagementArn = typeof Schema_String.Type;

export const EngagementArnOrIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "EngagementArnOrIdentifier" }),
  ),
);

export type EngagementArnOrIdentifier = typeof Schema_String.Type;

export const EngagementContextType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CustomerProject"),
    Literal("Lead"),
    Literal("ProspectingResult"),
    Literal("CustomerAccount"),
  ]).annotate({ identifier: "EngagementContextType" }),
);

export type EngagementContextType =
  | "CustomerProject"
  | "Lead"
  | "ProspectingResult"
  | "CustomerAccount";

export const EngagementContextIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_16.annotate({ identifier: "EngagementContextIdentifier" }),
    ),
);

export type EngagementContextIdentifier = typeof Schema_String.Type;

export const EngagementInvitationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_17.annotate({
        identifier: "EngagementInvitationIdentifier",
      }),
    ),
);

export type EngagementInvitationIdentifier = typeof Schema_String.Type;

export const EngagementInvitationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_18.annotate({ identifier: "EngagementInvitationArn" }),
  ),
);

export type EngagementInvitationArn = typeof Schema_String.Type;

export const PrimaryNeedFromAws = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Co-Sell - Architectural Validation"),
    Literal("Co-Sell - Business Presentation"),
    Literal("Co-Sell - Competitive Information"),
    Literal("Co-Sell - Pricing Assistance"),
    Literal("Co-Sell - Technical Consultation"),
    Literal("Co-Sell - Total Cost of Ownership Evaluation"),
    Literal("Co-Sell - Deal Support"),
    Literal("Co-Sell - Support for Public Tender / RFx"),
  ]).annotate({ identifier: "PrimaryNeedFromAws" }),
);

export type PrimaryNeedFromAws =
  | "Co-Sell - Architectural Validation"
  | "Co-Sell - Business Presentation"
  | "Co-Sell - Competitive Information"
  | "Co-Sell - Pricing Assistance"
  | "Co-Sell - Technical Consultation"
  | "Co-Sell - Total Cost of Ownership Evaluation"
  | "Co-Sell - Deal Support"
  | "Co-Sell - Support for Public Tender / RFx";

export const NationalSecurity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Yes"), Literal("No")]).annotate({
    identifier: "NationalSecurity",
  }),
);

export type NationalSecurity = "Yes" | "No";

export const OpportunityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Net New Business"),
    Literal("Flat Renewal"),
    Literal("Expansion"),
  ]).annotate({ identifier: "OpportunityType" }),
);

export type OpportunityType = "Net New Business" | "Flat Renewal" | "Expansion";

export const OpportunityOrigin = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS Referral"), Literal("Partner Referral")]).annotate({
    identifier: "OpportunityOrigin",
  }),
);

export type OpportunityOrigin = "AWS Referral" | "Partner Referral";

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Opportunity").annotate({ identifier: "ResourceType" }),
);

export type ResourceType = "Opportunity";

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_7.annotate({ identifier: "ResourceIdentifier" }),
  ),
);

export type ResourceIdentifier = typeof Schema_String.Type;

export const ResourceTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_20.annotate({ identifier: "ResourceTemplateName" }),
  ),
);

export type ResourceTemplateName = typeof Schema_String.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_14.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof Schema_String.Type;

export const ResourceSnapshotJobIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_21.annotate({
        identifier: "ResourceSnapshotJobIdentifier",
      }),
    ),
);

export type ResourceSnapshotJobIdentifier = typeof Schema_String.Type;

export const ResourceSnapshotJobArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_14.annotate({ identifier: "ResourceSnapshotJobArn" }),
  ),
);

export type ResourceSnapshotJobArn = typeof Schema_String.Type;

export const CustomerAccountArnOrIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_22.annotate({
        identifier: "CustomerAccountArnOrIdentifier",
      }),
    ),
);

export type CustomerAccountArnOrIdentifier = typeof Schema_String.Type;

export const SalesInvolvementType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("For Visibility Only"), Literal("Co-Sell")]).annotate({
    identifier: "SalesInvolvementType",
  }),
);

export type SalesInvolvementType = "For Visibility Only" | "Co-Sell";

export const Visibility = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Full"), Literal("Limited")]).annotate({
    identifier: "Visibility",
  }),
);

export type Visibility = "Full" | "Limited";

export const InvolvementTypeChangeReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("Expansion Opportunity"),
      Literal("Change in Deal Information"),
      Literal("Customer Requested"),
      Literal("Technical Complexity"),
      Literal("Risk Mitigation"),
    ]).annotate({ identifier: "InvolvementTypeChangeReason" }),
);

export type InvolvementTypeChangeReason =
  | "Expansion Opportunity"
  | "Change in Deal Information"
  | "Customer Requested"
  | "Technical Complexity"
  | "Risk Mitigation";

export const Issue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Severity: optionalKey(Schema_String),
    Code: optionalKey(Schema_String),
    Message: optionalKey(Schema_String),
  }).annotate({ identifier: "Issue" }),
);

export type Issue = {
  readonly Severity?: typeof Schema_String.Type;
  readonly Code?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const CustomerAccountFailureReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("DUPLICATE_CUSTOMER_MATCH"),
      Literal("PROCESSING_ERROR"),
    ]).annotate({ identifier: "CustomerAccountFailureReason" }),
);

export type CustomerAccountFailureReason =
  | "DUPLICATE_CUSTOMER_MATCH"
  | "PROCESSING_ERROR";

export const BulkJobArnOrIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_23.annotate({ identifier: "BulkJobArnOrIdentifier" }),
  ),
);

export type BulkJobArnOrIdentifier = typeof Schema_String.Type;

export const BulkJobArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_24.annotate({ identifier: "BulkJobArn" })),
);

export type BulkJobArn = typeof Schema_String.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_25.annotate({ identifier: "JobId" })),
);

export type JobId = typeof Schema_String.Type;

export const BulkJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "BulkJobStatus" }),
);

export type BulkJobStatus =
  | "SUBMITTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "FAILED";

export const FileName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "FileName" }),
  ),
);

export type FileName = typeof Schema_String.Type;

export const BulkReportType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FAILED_RECORDS"), Literal("ALL_RECORDS")]).annotate({
    identifier: "BulkReportType",
  }),
);

export type BulkReportType = "FAILED_RECORDS" | "ALL_RECORDS";

export const BulkReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NOT_STARTED"),
    Literal("IN_PROGRESS"),
    Literal("AVAILABLE"),
    Literal("FAILED"),
    Literal("EXPIRED"),
  ]).annotate({ identifier: "BulkReportStatus" }),
);

export type BulkReportStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "AVAILABLE"
  | "FAILED"
  | "EXPIRED";

export const AwsAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_26.annotate({ identifier: "AwsAccount" }),
  ),
);

export type AwsAccount = typeof Schema_String.Type;

export const EngagementInvitationPayloadType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("OpportunityInvitation"),
      Literal("LeadInvitation"),
      Literal("AccountPlanningInvitation"),
    ]).annotate({ identifier: "EngagementInvitationPayloadType" }),
);

export type EngagementInvitationPayloadType =
  | "OpportunityInvitation"
  | "LeadInvitation"
  | "AccountPlanningInvitation";

export const InvitationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCEPTED"),
    Literal("PENDING"),
    Literal("REJECTED"),
    Literal("EXPIRED"),
  ]).annotate({ identifier: "InvitationStatus" }),
);

export type InvitationStatus = "ACCEPTED" | "PENDING" | "REJECTED" | "EXPIRED";

export const RejectionReasonString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_27.annotate({ identifier: "RejectionReasonString" }),
  ),
);

export type RejectionReasonString = typeof Schema_String.Type;

export const InvitationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern.annotate({ identifier: "InvitationMessage" }),
  ),
);

export type InvitationMessage = typeof Schema_String.Type;

export const OpportunityArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_28.annotate({ identifier: "OpportunityArn" }),
  ),
);

export type OpportunityArn = typeof Schema_String.Type;

export const BulkJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_25.annotate({ identifier: "BulkJobId" })),
);

export type BulkJobId = typeof Schema_String.Type;

export const BulkFileFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("CSV").annotate({ identifier: "BulkFileFormat" }),
);

export type BulkFileFormat = "CSV";

export const ProspectingTaskIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_29.annotate({ identifier: "ProspectingTaskIdentifier" }),
  ),
);

export type ProspectingTaskIdentifier = typeof Schema_String.Type;

export const ProspectingTaskArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_28.annotate({ identifier: "ProspectingTaskArn" }),
  ),
);

export type ProspectingTaskArn = typeof Schema_String.Type;

export const TaskName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TaskName" }),
  ),
);

export type TaskName = typeof Schema_String.Type;

export const ResourceSnapshotJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Running"), Literal("Stopped")]).annotate({
    identifier: "ResourceSnapshotJobStatus",
  }),
);

export type ResourceSnapshotJobStatus = "Running" | "Stopped";

export const ResourceSnapshotJobRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_31.annotate({ identifier: "ResourceSnapshotJobRoleArn" }),
  ),
);

export type ResourceSnapshotJobRoleArn = typeof Schema_String.Type;

export const BulkRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUCCEEDED"), Literal("FAILED")]).annotate({
    identifier: "BulkRecordStatus",
  }),
);

export type BulkRecordStatus = "SUCCEEDED" | "FAILED";

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("COMPLETE"),
    Literal("FAILED"),
  ]).annotate({ identifier: "TaskStatus" }),
);

export type TaskStatus = "IN_PROGRESS" | "COMPLETE" | "FAILED";

export const TaskArnOrIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_32.annotate({ identifier: "TaskArnOrIdentifier" }),
  ),
);

export type TaskArnOrIdentifier = typeof Schema_String.Type;

export const ReadinessLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SalesReady"),
    Literal("MarketingReady"),
    Literal("LowPotential"),
  ]).annotate({ identifier: "ReadinessLevel" }),
);

export type ReadinessLevel = "SalesReady" | "MarketingReady" | "LowPotential";

export const EngagementGroupArnOrIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_33.annotate({
        identifier: "EngagementGroupArnOrIdentifier",
      }),
    ),
);

export type EngagementGroupArnOrIdentifier = typeof Schema_String.Type;

export const LeadsNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "LeadsNextToken" }),
  ),
);

export type LeadsNextToken = typeof Schema_String.Type;

export const ParticipantType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SENDER"), Literal("RECEIVER")]).annotate({
    identifier: "ParticipantType",
  }),
);

export type ParticipantType = "SENDER" | "RECEIVER";

export const LastModifiedDate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AfterLastModifiedDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    BeforeLastModifiedDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "LastModifiedDate" }),
);

export type LastModifiedDate = {
  readonly AfterLastModifiedDate?: typeof Schema_String.Type;
  readonly BeforeLastModifiedDate?: typeof Schema_String.Type;
};

export const Stage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Prospect"),
    Literal("Qualified"),
    Literal("Technical Validation"),
    Literal("Business Validation"),
    Literal("Committed"),
    Literal("Launched"),
    Literal("Closed Lost"),
  ]).annotate({ identifier: "Stage" }),
);

export type Stage =
  | "Prospect"
  | "Qualified"
  | "Technical Validation"
  | "Business Validation"
  | "Committed"
  | "Launched"
  | "Closed Lost";

export const ReviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending Submission"),
    Literal("Submitted"),
    Literal("In review"),
    Literal("Approved"),
    Literal("Rejected"),
    Literal("Action Required"),
  ]).annotate({ identifier: "ReviewStatus" }),
);

export type ReviewStatus =
  | "Pending Submission"
  | "Submitted"
  | "In review"
  | "Approved"
  | "Rejected"
  | "Action Required";

export const CreatedDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AfterCreatedDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    BeforeCreatedDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "CreatedDateFilter" }),
);

export type CreatedDateFilter = {
  readonly AfterCreatedDate?: typeof Schema_String.Type;
  readonly BeforeCreatedDate?: typeof Schema_String.Type;
};

export const ContextIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_34.annotate({ identifier: "ContextIdentifier" }),
  ),
);

export type ContextIdentifier = typeof Schema_String.Type;

export const SolutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Active"), Literal("Inactive"), Literal("Draft")]).annotate({
    identifier: "SolutionStatus",
  }),
);

export type SolutionStatus = "Active" | "Inactive" | "Draft";

export const SolutionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_35.annotate({ identifier: "SolutionIdentifier" }),
  ),
);

export type SolutionIdentifier = typeof Schema_String.Type;

export const AwsMarketplaceSolutionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(2048),
    schemaPattern_28.annotate({ identifier: "AwsMarketplaceSolutionArn" }),
  ),
);

export type AwsMarketplaceSolutionArn = typeof Schema_String.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_36.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof Schema_String.Type;

export const ResourceSnapshotJobRoleIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_37.annotate({
        identifier: "ResourceSnapshotJobRoleIdentifier",
      }),
    ),
  );

export type ResourceSnapshotJobRoleIdentifier = typeof Schema_String.Type;

export const EngagementSearchKeyword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(500).annotate({ identifier: "EngagementSearchKeyword" }),
  ),
);

export type EngagementSearchKeyword = typeof Schema_String.Type;

export const GroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_38.annotate({ identifier: "GroupId" }),
  ),
);

export type GroupId = typeof Schema_String.Type;

export const SearchKeyword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(500).annotate({ identifier: "SearchKeyword" }),
  ),
);

export type SearchKeyword = typeof Schema_String.Type;

export const FileUri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(2000),
    schemaPattern_39.annotate({ identifier: "FileUri" }),
  ),
);

export type FileUri = typeof Schema_String.Type;

export const TaskIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_40.annotate({ identifier: "TaskIdentifier" }),
  ),
);

export type TaskIdentifier = typeof Schema_String.Type;

export const TaskArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_14.annotate({ identifier: "TaskArn" })),
);

export type TaskArn = typeof Schema_String.Type;

export const ReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InvitationAccessDenied"),
    Literal("InvitationValidationFailed"),
    Literal("EngagementAccessDenied"),
    Literal("OpportunityAccessDenied"),
    Literal("ResourceSnapshotJobAccessDenied"),
    Literal("ResourceSnapshotJobValidationFailed"),
    Literal("ResourceSnapshotJobConflict"),
    Literal("EngagementValidationFailed"),
    Literal("EngagementConflict"),
    Literal("OpportunitySubmissionFailed"),
    Literal("EngagementInvitationConflict"),
    Literal("InternalError"),
    Literal("OpportunityValidationFailed"),
    Literal("OpportunityConflict"),
    Literal("ResourceSnapshotAccessDenied"),
    Literal("ResourceSnapshotValidationFailed"),
    Literal("ResourceSnapshotConflict"),
    Literal("ServiceQuotaExceeded"),
    Literal("RequestThrottled"),
    Literal("ContextNotFound"),
    Literal("CustomerProjectContextNotPermitted"),
    Literal("DisqualifiedLeadNotPermitted"),
  ]).annotate({ identifier: "ReasonCode" }),
);

export type ReasonCode =
  | "InvitationAccessDenied"
  | "InvitationValidationFailed"
  | "EngagementAccessDenied"
  | "OpportunityAccessDenied"
  | "ResourceSnapshotJobAccessDenied"
  | "ResourceSnapshotJobValidationFailed"
  | "ResourceSnapshotJobConflict"
  | "EngagementValidationFailed"
  | "EngagementConflict"
  | "OpportunitySubmissionFailed"
  | "EngagementInvitationConflict"
  | "InternalError"
  | "OpportunityValidationFailed"
  | "OpportunityConflict"
  | "ResourceSnapshotAccessDenied"
  | "ResourceSnapshotValidationFailed"
  | "ResourceSnapshotConflict"
  | "ServiceQuotaExceeded"
  | "RequestThrottled"
  | "ContextNotFound"
  | "CustomerProjectContextNotPermitted"
  | "DisqualifiedLeadNotPermitted";

export const ProspectingTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ProspectingTaskStatus" }),
);

export type ProspectingTaskStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "FAILED";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_41.annotate({ identifier: "TagKey" })),
);

export type TagKey = typeof Schema_String.Type;

export const ValidationExceptionErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("REQUIRED_FIELD_MISSING"),
      Literal("INVALID_ENUM_VALUE"),
      Literal("INVALID_STRING_FORMAT"),
      Literal("INVALID_VALUE"),
      Literal("NOT_ENOUGH_VALUES"),
      Literal("TOO_MANY_VALUES"),
      Literal("INVALID_RESOURCE_STATE"),
      Literal("DUPLICATE_KEY_VALUE"),
      Literal("VALUE_OUT_OF_RANGE"),
      Literal("ACTION_NOT_PERMITTED"),
    ]).annotate({ identifier: "ValidationExceptionErrorCode" }),
);

export type ValidationExceptionErrorCode =
  | "REQUIRED_FIELD_MISSING"
  | "INVALID_ENUM_VALUE"
  | "INVALID_STRING_FORMAT"
  | "INVALID_VALUE"
  | "NOT_ENOUGH_VALUES"
  | "TOO_MANY_VALUES"
  | "INVALID_RESOURCE_STATE"
  | "DUPLICATE_KEY_VALUE"
  | "VALUE_OUT_OF_RANGE"
  | "ACTION_NOT_PERMITTED";

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_42.annotate({ identifier: "Email" }),
  ),
);

export type Email = typeof Schema_String.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_43.annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Schema_String.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_44.annotate({ identifier: "PhoneNumber" }),
  ),
);

export type PhoneNumber = typeof Schema_String.Type;

export const JobTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_43.annotate({ identifier: "JobTitle" }),
  ),
);

export type JobTitle = typeof Schema_String.Type;

export const WebsiteUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_45.annotate({ identifier: "WebsiteUrl" }),
  ),
);

export type WebsiteUrl = typeof Schema_String.Type;

export const DunsNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_46.annotate({ identifier: "DunsNumber" }),
  ),
);

export type DunsNumber = typeof Schema_String.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(253).annotate({ identifier: "Domain" }),
  ),
);

export type Domain = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_48.annotate({ identifier: "TagValue" })),
);

export type TagValue = typeof Schema_String.Type;

export const DeliveryModel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SaaS or PaaS"),
    Literal("BYOL or AMI"),
    Literal("Managed Services"),
    Literal("Professional Services"),
    Literal("Resell"),
    Literal("Other"),
  ]).annotate({ identifier: "DeliveryModel" }),
);

export type DeliveryModel =
  | "SaaS or PaaS"
  | "BYOL or AMI"
  | "Managed Services"
  | "Professional Services"
  | "Resell"
  | "Other";

export const SalesActivity = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Initialized discussions with customer"),
    Literal("Customer has shown interest in solution"),
    Literal("Conducted POC / Demo"),
    Literal("In evaluation / planning stage"),
    Literal("Agreed on solution to Business Problem"),
    Literal("Completed Action Plan"),
    Literal("Finalized Deployment Need"),
    Literal("SOW Signed"),
  ]).annotate({ identifier: "SalesActivity" }),
);

export type SalesActivity =
  | "Initialized discussions with customer"
  | "Customer has shown interest in solution"
  | "Conducted POC / Demo"
  | "In evaluation / planning stage"
  | "Agreed on solution to Business Problem"
  | "Completed Action Plan"
  | "Finalized Deployment Need"
  | "SOW Signed";

export const CompetitorName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Oracle Cloud"),
    Literal("On-Prem"),
    Literal("Co-location"),
    Literal("Akamai"),
    Literal("AliCloud"),
    Literal("Google Cloud Platform"),
    Literal("IBM Softlayer"),
    Literal("Microsoft Azure"),
    Literal("Other- Cost Optimization"),
    Literal("No Competition"),
    Literal("*Other"),
  ]).annotate({ identifier: "CompetitorName" }),
);

export type CompetitorName =
  | "Oracle Cloud"
  | "On-Prem"
  | "Co-location"
  | "Akamai"
  | "AliCloud"
  | "Google Cloud Platform"
  | "IBM Softlayer"
  | "Microsoft Azure"
  | "Other- Cost Optimization"
  | "No Competition"
  | "*Other";

export const AwsPartition = /* @__PURE__ */ initializeSchema(() =>
  Literal("aws-eusc").annotate({ identifier: "AwsPartition" }),
);

export type AwsPartition = "aws-eusc";

export const MarketingSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Marketing Activity"), Literal("None")]).annotate({
    identifier: "MarketingSource",
  }),
);

export type MarketingSource = "Marketing Activity" | "None";

export const Channel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWS Marketing Central"),
    Literal("Content Syndication"),
    Literal("Display"),
    Literal("Email"),
    Literal("Live Event"),
    Literal("Out Of Home (OOH)"),
    Literal("Print"),
    Literal("Search"),
    Literal("Social"),
    Literal("Telemarketing"),
    Literal("TV"),
    Literal("Video"),
    Literal("Virtual Event"),
  ]).annotate({ identifier: "Channel" }),
);

export type Channel =
  | "AWS Marketing Central"
  | "Content Syndication"
  | "Display"
  | "Email"
  | "Live Event"
  | "Out Of Home (OOH)"
  | "Print"
  | "Search"
  | "Social"
  | "Telemarketing"
  | "TV"
  | "Video"
  | "Virtual Event";

export const AwsFundingUsed = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Yes"), Literal("No")]).annotate({
    identifier: "AwsFundingUsed",
  }),
);

export type AwsFundingUsed = "Yes" | "No";

export const RevenueModel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Contract"),
    Literal("Pay-as-you-go"),
    Literal("Subscription"),
  ]).annotate({ identifier: "RevenueModel" }),
);

export type RevenueModel = "Contract" | "Pay-as-you-go" | "Subscription";

export const DateShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_52.annotate({ identifier: "DateShape" })),
);

export type DateShape = typeof Schema_String.Type;

export const ClosedLostReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Customer Deficiency"),
    Literal("Delay / Cancellation of Project"),
    Literal("Legal / Tax / Regulatory"),
    Literal("Lost to Competitor - Google"),
    Literal("Lost to Competitor - Microsoft"),
    Literal("Lost to Competitor - SoftLayer"),
    Literal("Lost to Competitor - VMWare"),
    Literal("Lost to Competitor - Other"),
    Literal("No Opportunity"),
    Literal("On Premises Deployment"),
    Literal("Partner Gap"),
    Literal("Price"),
    Literal("Security / Compliance"),
    Literal("Technical Limitations"),
    Literal("Customer Experience"),
    Literal("Other"),
    Literal("People/Relationship/Governance"),
    Literal("Product/Technology"),
    Literal("Financial/Commercial"),
  ]).annotate({ identifier: "ClosedLostReason" }),
);

export type ClosedLostReason =
  | "Customer Deficiency"
  | "Delay / Cancellation of Project"
  | "Legal / Tax / Regulatory"
  | "Lost to Competitor - Google"
  | "Lost to Competitor - Microsoft"
  | "Lost to Competitor - SoftLayer"
  | "Lost to Competitor - VMWare"
  | "Lost to Competitor - Other"
  | "No Opportunity"
  | "On Premises Deployment"
  | "Partner Gap"
  | "Price"
  | "Security / Compliance"
  | "Technical Limitations"
  | "Customer Experience"
  | "Other"
  | "People/Relationship/Governance"
  | "Product/Technology"
  | "Financial/Commercial";

export const NextStepsHistory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_String,
    Time: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "NextStepsHistory" }),
);

export type NextStepsHistory = {
  readonly Value: typeof Schema_String.Type;
  readonly Time: typeof Schema_String.Type;
};

export const AwsClosedLostReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Administrative"),
    Literal("Business Associate Agreement"),
    Literal("Company Acquired/Dissolved"),
    Literal("Competitive Offering"),
    Literal("Customer Data Requirement"),
    Literal("Customer Deficiency"),
    Literal("Customer Experience"),
    Literal("Delay / Cancellation of Project"),
    Literal("Duplicate"),
    Literal("Duplicate Opportunity"),
    Literal("Executive Blocker"),
    Literal("Failed Vetting"),
    Literal("Feature Limitation"),
    Literal("Financial/Commercial"),
    Literal("Insufficient Amazon Value"),
    Literal("Insufficient AWS Value"),
    Literal("International Constraints"),
    Literal("Legal / Tax / Regulatory"),
    Literal("Legal Terms and Conditions"),
    Literal("Lost to Competitor"),
    Literal("Lost to Competitor - Google"),
    Literal("Lost to Competitor - Microsoft"),
    Literal("Lost to Competitor - Other"),
    Literal("Lost to Competitor - Rackspace"),
    Literal("Lost to Competitor - SoftLayer"),
    Literal("Lost to Competitor - VMWare"),
    Literal("No Customer Reference"),
    Literal("No Integration Resources"),
    Literal("No Opportunity"),
    Literal("No Perceived Value of MP"),
    Literal("No Response"),
    Literal("Not Committed to AWS"),
    Literal("No Update"),
    Literal("On Premises Deployment"),
    Literal("Other"),
    Literal("Other (Details in Description)"),
    Literal("Partner Gap"),
    Literal("Past Due"),
    Literal("People/Relationship/Governance"),
    Literal("Platform Technology Limitation"),
    Literal("Preference for Competitor"),
    Literal("Price"),
    Literal("Product/Technology"),
    Literal("Product Not on AWS"),
    Literal("Security / Compliance"),
    Literal("Self-Service"),
    Literal("Technical Limitations"),
    Literal("Term Sheet Impasse"),
  ]).annotate({ identifier: "AwsClosedLostReason" }),
);

export type AwsClosedLostReason =
  | "Administrative"
  | "Business Associate Agreement"
  | "Company Acquired/Dissolved"
  | "Competitive Offering"
  | "Customer Data Requirement"
  | "Customer Deficiency"
  | "Customer Experience"
  | "Delay / Cancellation of Project"
  | "Duplicate"
  | "Duplicate Opportunity"
  | "Executive Blocker"
  | "Failed Vetting"
  | "Feature Limitation"
  | "Financial/Commercial"
  | "Insufficient Amazon Value"
  | "Insufficient AWS Value"
  | "International Constraints"
  | "Legal / Tax / Regulatory"
  | "Legal Terms and Conditions"
  | "Lost to Competitor"
  | "Lost to Competitor - Google"
  | "Lost to Competitor - Microsoft"
  | "Lost to Competitor - Other"
  | "Lost to Competitor - Rackspace"
  | "Lost to Competitor - SoftLayer"
  | "Lost to Competitor - VMWare"
  | "No Customer Reference"
  | "No Integration Resources"
  | "No Opportunity"
  | "No Perceived Value of MP"
  | "No Response"
  | "Not Committed to AWS"
  | "No Update"
  | "On Premises Deployment"
  | "Other"
  | "Other (Details in Description)"
  | "Partner Gap"
  | "Past Due"
  | "People/Relationship/Governance"
  | "Platform Technology Limitation"
  | "Preference for Competitor"
  | "Price"
  | "Product/Technology"
  | "Product Not on AWS"
  | "Security / Compliance"
  | "Self-Service"
  | "Technical Limitations"
  | "Term Sheet Impasse";

export const AwsOpportunityStage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Not Started"),
    Literal("In Progress"),
    Literal("Prospect"),
    Literal("Engaged"),
    Literal("Identified"),
    Literal("Qualify"),
    Literal("Research"),
    Literal("Seller Engaged"),
    Literal("Evaluating"),
    Literal("Seller Registered"),
    Literal("Term Sheet Negotiation"),
    Literal("Contract Negotiation"),
    Literal("Onboarding"),
    Literal("Building Integration"),
    Literal("Qualified"),
    Literal("On-hold"),
    Literal("Technical Validation"),
    Literal("Business Validation"),
    Literal("Committed"),
    Literal("Launched"),
    Literal("Deferred to Partner"),
    Literal("Closed Lost"),
    Literal("Completed"),
    Literal("Closed Incomplete"),
  ]).annotate({ identifier: "AwsOpportunityStage" }),
);

export type AwsOpportunityStage =
  | "Not Started"
  | "In Progress"
  | "Prospect"
  | "Engaged"
  | "Identified"
  | "Qualify"
  | "Research"
  | "Seller Engaged"
  | "Evaluating"
  | "Seller Registered"
  | "Term Sheet Negotiation"
  | "Contract Negotiation"
  | "Onboarding"
  | "Building Integration"
  | "Qualified"
  | "On-hold"
  | "Technical Validation"
  | "Business Validation"
  | "Committed"
  | "Launched"
  | "Deferred to Partner"
  | "Closed Lost"
  | "Completed"
  | "Closed Incomplete";

export const ProfileNextStepsHistory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_String,
    Time: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ProfileNextStepsHistory" }),
);

export type ProfileNextStepsHistory = {
  readonly Value: typeof Schema_String.Type;
  readonly Time: typeof Schema_String.Type;
};

export const AwsMemberBusinessTitle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWSSalesRep"),
    Literal("AWSAccountOwner"),
    Literal("WWPSPDM"),
    Literal("PDM"),
    Literal("PSM"),
    Literal("ISVSM"),
    Literal("Signatory"),
  ]).annotate({ identifier: "AwsMemberBusinessTitle" }),
);

export type AwsMemberBusinessTitle =
  | "AWSSalesRep"
  | "AWSAccountOwner"
  | "WWPSPDM"
  | "PDM"
  | "PSM"
  | "ISVSM"
  | "Signatory";

export const EngagementScore = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("High"), Literal("Medium"), Literal("Low")]).annotate({
    identifier: "EngagementScore",
  }),
);

export type EngagementScore = "High" | "Medium" | "Low";

export const OpportunityQuality = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Score: optionalKey(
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
    Trend: optionalKey(Schema_String),
  }).annotate({ identifier: "OpportunityQuality" }),
);

export type OpportunityQuality = {
  readonly Score?: typeof Schema_Number.Type;
  readonly Trend?: typeof Schema_String.Type;
};

export const AwsMarketplaceSolutionIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(2048),
      schemaPattern_28.annotate({
        identifier: "AwsMarketplaceSolutionIdentifier",
      }),
    ),
  );

export type AwsMarketplaceSolutionIdentifier = typeof Schema_String.Type;

export const AwsMarketplaceProductArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(2048),
    schemaPattern_28.annotate({ identifier: "AwsMarketplaceProductArn" }),
  ),
);

export type AwsMarketplaceProductArn = typeof Schema_String.Type;

export const AwsEnrichmentCustomer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountName: optionalKey(Schema_String),
    Industry: optionalKey(Schema_String),
    SubIndustry: optionalKey(Schema_String),
    Sector: optionalKey(Schema_String),
    Segment: optionalKey(Schema_String),
    CompanySize: optionalKey(Schema_String),
    Region: optionalKey(Schema_String),
    SubRegion: optionalKey(Schema_String),
    Geo: optionalKey(Schema_String),
    Country: optionalKey(Schema_String),
    CustomerAccountPlanningQualification: optionalKey(Schema_String),
    EligiblePrograms: optionalKey(
      Schema_Array(Schema_String).check(isMaxLength(50)),
    ),
  }).annotate({ identifier: "AwsEnrichmentCustomer" }),
);

export type AwsEnrichmentCustomer = {
  readonly AccountName?: typeof Schema_String.Type;
  readonly Industry?: typeof Schema_String.Type;
  readonly SubIndustry?: typeof Schema_String.Type;
  readonly Sector?: typeof Schema_String.Type;
  readonly Segment?: typeof Schema_String.Type;
  readonly CompanySize?: typeof Schema_String.Type;
  readonly Region?: typeof Schema_String.Type;
  readonly SubRegion?: typeof Schema_String.Type;
  readonly Geo?: typeof Schema_String.Type;
  readonly Country?: typeof Schema_String.Type;
  readonly CustomerAccountPlanningQualification?: typeof Schema_String.Type;
  readonly EligiblePrograms?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AwsEnrichmentInsights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MarketplaceEngagementScore: optionalKey(Schema_String),
    SolutionCategory: optionalKey(Schema_String),
    SolutionScore: optionalKey(Schema_String),
    SolutionSubCategory: optionalKey(Schema_String),
  }).annotate({ identifier: "AwsEnrichmentInsights" }),
);

export type AwsEnrichmentInsights = {
  readonly MarketplaceEngagementScore?: typeof Schema_String.Type;
  readonly SolutionCategory?: typeof Schema_String.Type;
  readonly SolutionScore?: typeof Schema_String.Type;
  readonly SolutionSubCategory?: typeof Schema_String.Type;
};

export const AggregatableField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENRICHMENT_STATUS"),
    Literal("AWS_INDUSTRY"),
    Literal("SEGMENT"),
    Literal("REGION"),
    Literal("SOLUTION_CATEGORY"),
    Literal("ACCOUNT_PLANNING_QUALIFICATION"),
    Literal("PROGRAM_ELIGIBILITY"),
    Literal("MARKETPLACE_ENGAGEMENT_SCORE"),
    Literal("GEO"),
    Literal("COUNTRY"),
    Literal("SOLUTION_SCORE"),
  ]).annotate({ identifier: "AggregatableField" }),
);

export type AggregatableField =
  | "ENRICHMENT_STATUS"
  | "AWS_INDUSTRY"
  | "SEGMENT"
  | "REGION"
  | "SOLUTION_CATEGORY"
  | "ACCOUNT_PLANNING_QUALIFICATION"
  | "PROGRAM_ELIGIBILITY"
  | "MARKETPLACE_ENGAGEMENT_SCORE"
  | "GEO"
  | "COUNTRY"
  | "SOLUTION_SCORE";

export const Bucket = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Values: Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(2)),
    Count: Schema_Number.annotate({ format: "int32" }).check(isInt()),
  }).annotate({ identifier: "Bucket" }),
);

export type Bucket = {
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
  readonly Count: typeof Schema_Number.Type;
};

export const MemberCompanyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_53.annotate({ identifier: "MemberCompanyName" }),
  ),
);

export type MemberCompanyName = typeof Schema_String.Type;

export const AwsMarketplaceOfferIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_54.annotate({
        identifier: "AwsMarketplaceOfferIdentifier",
      }),
    ),
);

export type AwsMarketplaceOfferIdentifier = typeof Schema_String.Type;

export const AwsMarketplaceOfferSetIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_55.annotate({
        identifier: "AwsMarketplaceOfferSetIdentifier",
      }),
    ),
  );

export type AwsMarketplaceOfferSetIdentifier = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = "ASCENDING" | "DESCENDING";

export const ListTasksSortName = /* @__PURE__ */ initializeSchema(() =>
  Literal("StartTime").annotate({ identifier: "ListTasksSortName" }),
);

export type ListTasksSortName = "StartTime";

export const EngagementGroupSortName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Count"), Literal("UpdatedAt")]).annotate({
    identifier: "EngagementGroupSortName",
  }),
);

export type EngagementGroupSortName = "Count" | "UpdatedAt";

export const EngagementGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "EngagementGroupArn" }),
  ),
);

export type EngagementGroupArn = typeof Schema_String.Type;

export const EngagementGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "EngagementGroupName" }),
  ),
);

export type EngagementGroupName = typeof Schema_String.Type;

export const EngagementGroupDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({
      identifier: "EngagementGroupDescription",
    }),
  ),
);

export type EngagementGroupDescription = typeof Schema_String.Type;

export const OpportunityEngagementInvitationSortName =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("InvitationDate").annotate({
      identifier: "OpportunityEngagementInvitationSortName",
    }),
  );

export type OpportunityEngagementInvitationSortName = "InvitationDate";

export const EngagementSortName = /* @__PURE__ */ initializeSchema(() =>
  Literal("CreatedDate").annotate({ identifier: "EngagementSortName" }),
);

export type EngagementSortName = "CreatedDate";

export const OpportunitySortName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LastModifiedDate"),
    Literal("Identifier"),
    Literal("CustomerCompanyName"),
    Literal("CreatedDate"),
    Literal("TargetCloseDate"),
  ]).annotate({ identifier: "OpportunitySortName" }),
);

export type OpportunitySortName =
  | "LastModifiedDate"
  | "Identifier"
  | "CustomerCompanyName"
  | "CreatedDate"
  | "TargetCloseDate";

export const BulkFileName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "BulkFileName" }),
  ),
);

export type BulkFileName = typeof Schema_String.Type;

export const BulkOperationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BULK_CREATE"), Literal("BULK_UPDATE")]).annotate({
    identifier: "BulkOperationType",
  }),
);

export type BulkOperationType = "BULK_CREATE" | "BULK_UPDATE";

export const ProspectingFromEngagementTaskSortName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("StartTime"),
      Literal("TaskName"),
      Literal("FailedEngagementCount"),
    ]).annotate({ identifier: "ProspectingFromEngagementTaskSortName" }),
  );

export type ProspectingFromEngagementTaskSortName =
  | "StartTime"
  | "TaskName"
  | "FailedEngagementCount";

export const SortBy = /* @__PURE__ */ initializeSchema(() =>
  Literal("CreatedDate").annotate({ identifier: "SortBy" }),
);

export type SortBy = "CreatedDate";

export const ResourceSnapshotArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_14.annotate({ identifier: "ResourceSnapshotArn" }),
  ),
);

export type ResourceSnapshotArn = typeof Schema_String.Type;

export const SolutionSortName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Identifier"),
    Literal("Name"),
    Literal("Status"),
    Literal("Category"),
    Literal("CreatedDate"),
  ]).annotate({ identifier: "SolutionSortName" }),
);

export type SolutionSortName =
  | "Identifier"
  | "Name"
  | "Status"
  | "Category"
  | "CreatedDate";

export const SolutionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_35.annotate({ identifier: "SolutionArn" })),
);

export type SolutionArn = typeof Schema_String.Type;

export const SortableField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPANY_NAME"),
    Literal("CREATED_DATE"),
    Literal("LAST_MODIFIED_DATE"),
    Literal("MARKETPLACE_ENGAGEMENT_SCORE"),
    Literal("SOLUTION_SCORE"),
  ]).annotate({ identifier: "SortableField" }),
);

export type SortableField =
  | "COMPANY_NAME"
  | "CREATED_DATE"
  | "LAST_MODIFIED_DATE"
  | "MARKETPLACE_ENGAGEMENT_SCORE"
  | "SOLUTION_SCORE";

export const CustomerAccountDetailsSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CompanyName: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_3,
      ),
    }).annotate({ identifier: "CustomerAccountDetailsSummary" }),
);

export type CustomerAccountDetailsSummary = {
  readonly CompanyName: typeof Schema_String.Type;
};

export const EngagementSearchSortName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EngagementId"),
    Literal("Title"),
    Literal("PartnerId"),
    Literal("CreatedAt"),
    Literal("LastModifiedAt"),
    Literal("MemberCount"),
    Literal("ProspectingCustomerGeo"),
    Literal("ProspectingCustomerRegion"),
    Literal("ProspectingCustomerIndustry"),
    Literal("ProspectingCustomerSegment"),
    Literal("ProspectingCustomerCountry"),
    Literal("ProspectingCustomerCompanySize"),
    Literal("ProspectingInsightsMarketplaceEngagementScore"),
    Literal("ProspectingInsightsSolutionCategory"),
    Literal("ProspectingInsightsSolutionSubCategory"),
    Literal("LeadQualificationStatus"),
    Literal("LeadReadinessScore"),
    Literal("LeadCustomerIndustry"),
    Literal("LeadCustomerCountryCode"),
    Literal("LeadCustomerAwsMaturity"),
    Literal("LeadCustomerMarketSegment"),
    Literal("LeadCustomerCompanyName"),
    Literal("LeadInteractionsContactFirstName"),
    Literal("LeadInteractionsContactLastName"),
    Literal("LeadInteractionsUsecase"),
    Literal("LeadInteractionsContactBusinessTitle"),
  ]).annotate({ identifier: "EngagementSearchSortName" }),
);

export type EngagementSearchSortName =
  | "EngagementId"
  | "Title"
  | "PartnerId"
  | "CreatedAt"
  | "LastModifiedAt"
  | "MemberCount"
  | "ProspectingCustomerGeo"
  | "ProspectingCustomerRegion"
  | "ProspectingCustomerIndustry"
  | "ProspectingCustomerSegment"
  | "ProspectingCustomerCountry"
  | "ProspectingCustomerCompanySize"
  | "ProspectingInsightsMarketplaceEngagementScore"
  | "ProspectingInsightsSolutionCategory"
  | "ProspectingInsightsSolutionSubCategory"
  | "LeadQualificationStatus"
  | "LeadReadinessScore"
  | "LeadCustomerIndustry"
  | "LeadCustomerCountryCode"
  | "LeadCustomerAwsMaturity"
  | "LeadCustomerMarketSegment"
  | "LeadCustomerCompanyName"
  | "LeadInteractionsContactFirstName"
  | "LeadInteractionsContactLastName"
  | "LeadInteractionsUsecase"
  | "LeadInteractionsContactBusinessTitle";

export const OpportunitySearchSortName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OpportunityId"),
    Literal("Stage"),
    Literal("ReviewStatus"),
    Literal("CustomerCompanyName"),
    Literal("LastModifiedDate"),
    Literal("TargetCloseDate"),
    Literal("CreatedDate"),
    Literal("CountryCode"),
    Literal("PartnerProjectTitle"),
    Literal("OpportunityType"),
    Literal("PartnerOpportunityIdentifier"),
    Literal("Industry"),
    Literal("AwsAccountId"),
    Literal("Origin"),
    Literal("NextStep"),
    Literal("CosellMotion"),
    Literal("OpportunityOwner"),
    Literal("EngagementScore"),
    Literal("EstimatedMrr"),
    Literal("Tags"),
    Literal("OfferId"),
    Literal("OfferSetId"),
    Literal("ApnPrograms"),
  ]).annotate({ identifier: "OpportunitySearchSortName" }),
);

export type OpportunitySearchSortName =
  | "OpportunityId"
  | "Stage"
  | "ReviewStatus"
  | "CustomerCompanyName"
  | "LastModifiedDate"
  | "TargetCloseDate"
  | "CreatedDate"
  | "CountryCode"
  | "PartnerProjectTitle"
  | "OpportunityType"
  | "PartnerOpportunityIdentifier"
  | "Industry"
  | "AwsAccountId"
  | "Origin"
  | "NextStep"
  | "CosellMotion"
  | "OpportunityOwner"
  | "EngagementScore"
  | "EstimatedMrr"
  | "Tags"
  | "OfferId"
  | "OfferSetId"
  | "ApnPrograms";

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("US"),
    Literal("AF"),
    Literal("AX"),
    Literal("AL"),
    Literal("DZ"),
    Literal("AS"),
    Literal("AD"),
    Literal("AO"),
    Literal("AI"),
    Literal("AQ"),
    Literal("AG"),
    Literal("AR"),
    Literal("AM"),
    Literal("AW"),
    Literal("AU"),
    Literal("AT"),
    Literal("AZ"),
    Literal("BS"),
    Literal("BH"),
    Literal("BD"),
    Literal("BB"),
    Literal("BY"),
    Literal("BE"),
    Literal("BZ"),
    Literal("BJ"),
    Literal("BM"),
    Literal("BT"),
    Literal("BO"),
    Literal("BQ"),
    Literal("BA"),
    Literal("BW"),
    Literal("BV"),
    Literal("BR"),
    Literal("IO"),
    Literal("BN"),
    Literal("BG"),
    Literal("BF"),
    Literal("BI"),
    Literal("KH"),
    Literal("CM"),
    Literal("CA"),
    Literal("CV"),
    Literal("KY"),
    Literal("CF"),
    Literal("TD"),
    Literal("CL"),
    Literal("CN"),
    Literal("CX"),
    Literal("CC"),
    Literal("CO"),
    Literal("KM"),
    Literal("CG"),
    Literal("CK"),
    Literal("CR"),
    Literal("CI"),
    Literal("HR"),
    Literal("CU"),
    Literal("CW"),
    Literal("CY"),
    Literal("CZ"),
    Literal("CD"),
    Literal("DK"),
    Literal("DJ"),
    Literal("DM"),
    Literal("DO"),
    Literal("EC"),
    Literal("EG"),
    Literal("SV"),
    Literal("GQ"),
    Literal("ER"),
    Literal("EE"),
    Literal("ET"),
    Literal("FK"),
    Literal("FO"),
    Literal("FJ"),
    Literal("FI"),
    Literal("FR"),
    Literal("GF"),
    Literal("PF"),
    Literal("TF"),
    Literal("GA"),
    Literal("GM"),
    Literal("GE"),
    Literal("DE"),
    Literal("GH"),
    Literal("GI"),
    Literal("GR"),
    Literal("GL"),
    Literal("GD"),
    Literal("GP"),
    Literal("GU"),
    Literal("GT"),
    Literal("GG"),
    Literal("GN"),
    Literal("GW"),
    Literal("GY"),
    Literal("HT"),
    Literal("HM"),
    Literal("VA"),
    Literal("HN"),
    Literal("HK"),
    Literal("HU"),
    Literal("IS"),
    Literal("IN"),
    Literal("ID"),
    Literal("IR"),
    Literal("IQ"),
    Literal("IE"),
    Literal("IM"),
    Literal("IL"),
    Literal("IT"),
    Literal("JM"),
    Literal("JP"),
    Literal("JE"),
    Literal("JO"),
    Literal("KZ"),
    Literal("KE"),
    Literal("KI"),
    Literal("KR"),
    Literal("KW"),
    Literal("KG"),
    Literal("LA"),
    Literal("LV"),
    Literal("LB"),
    Literal("LS"),
    Literal("LR"),
    Literal("LY"),
    Literal("LI"),
    Literal("LT"),
    Literal("LU"),
    Literal("MO"),
    Literal("MK"),
    Literal("MG"),
    Literal("MW"),
    Literal("MY"),
    Literal("MV"),
    Literal("ML"),
    Literal("MT"),
    Literal("MH"),
    Literal("MQ"),
    Literal("MR"),
    Literal("MU"),
    Literal("YT"),
    Literal("MX"),
    Literal("FM"),
    Literal("MD"),
    Literal("MC"),
    Literal("MN"),
    Literal("ME"),
    Literal("MS"),
    Literal("MA"),
    Literal("MZ"),
    Literal("MM"),
    Literal("NA"),
    Literal("NR"),
    Literal("NP"),
    Literal("NL"),
    Literal("AN"),
    Literal("NC"),
    Literal("NZ"),
    Literal("NI"),
    Literal("NE"),
    Literal("NG"),
    Literal("NU"),
    Literal("NF"),
    Literal("MP"),
    Literal("NO"),
    Literal("OM"),
    Literal("PK"),
    Literal("PW"),
    Literal("PS"),
    Literal("PA"),
    Literal("PG"),
    Literal("PY"),
    Literal("PE"),
    Literal("PH"),
    Literal("PN"),
    Literal("PL"),
    Literal("PT"),
    Literal("PR"),
    Literal("QA"),
    Literal("RE"),
    Literal("RO"),
    Literal("RU"),
    Literal("RW"),
    Literal("BL"),
    Literal("SH"),
    Literal("KN"),
    Literal("LC"),
    Literal("MF"),
    Literal("PM"),
    Literal("VC"),
    Literal("WS"),
    Literal("SM"),
    Literal("ST"),
    Literal("SA"),
    Literal("SN"),
    Literal("RS"),
    Literal("SC"),
    Literal("SL"),
    Literal("SG"),
    Literal("SX"),
    Literal("SK"),
    Literal("SI"),
    Literal("SB"),
    Literal("SO"),
    Literal("ZA"),
    Literal("GS"),
    Literal("SS"),
    Literal("ES"),
    Literal("LK"),
    Literal("SD"),
    Literal("SR"),
    Literal("SJ"),
    Literal("SZ"),
    Literal("SE"),
    Literal("CH"),
    Literal("SY"),
    Literal("TW"),
    Literal("TJ"),
    Literal("TZ"),
    Literal("TH"),
    Literal("TL"),
    Literal("TG"),
    Literal("TK"),
    Literal("TO"),
    Literal("TT"),
    Literal("TN"),
    Literal("TR"),
    Literal("TM"),
    Literal("TC"),
    Literal("TV"),
    Literal("UG"),
    Literal("UA"),
    Literal("AE"),
    Literal("GB"),
    Literal("UM"),
    Literal("UY"),
    Literal("UZ"),
    Literal("VU"),
    Literal("VE"),
    Literal("VN"),
    Literal("VG"),
    Literal("VI"),
    Literal("WF"),
    Literal("EH"),
    Literal("YE"),
    Literal("ZM"),
    Literal("ZW"),
  ]).annotate({ identifier: "CountryCode", format: "password" }),
);

export type CountryCode =
  | "US"
  | "AF"
  | "AX"
  | "AL"
  | "DZ"
  | "AS"
  | "AD"
  | "AO"
  | "AI"
  | "AQ"
  | "AG"
  | "AR"
  | "AM"
  | "AW"
  | "AU"
  | "AT"
  | "AZ"
  | "BS"
  | "BH"
  | "BD"
  | "BB"
  | "BY"
  | "BE"
  | "BZ"
  | "BJ"
  | "BM"
  | "BT"
  | "BO"
  | "BQ"
  | "BA"
  | "BW"
  | "BV"
  | "BR"
  | "IO"
  | "BN"
  | "BG"
  | "BF"
  | "BI"
  | "KH"
  | "CM"
  | "CA"
  | "CV"
  | "KY"
  | "CF"
  | "TD"
  | "CL"
  | "CN"
  | "CX"
  | "CC"
  | "CO"
  | "KM"
  | "CG"
  | "CK"
  | "CR"
  | "CI"
  | "HR"
  | "CU"
  | "CW"
  | "CY"
  | "CZ"
  | "CD"
  | "DK"
  | "DJ"
  | "DM"
  | "DO"
  | "EC"
  | "EG"
  | "SV"
  | "GQ"
  | "ER"
  | "EE"
  | "ET"
  | "FK"
  | "FO"
  | "FJ"
  | "FI"
  | "FR"
  | "GF"
  | "PF"
  | "TF"
  | "GA"
  | "GM"
  | "GE"
  | "DE"
  | "GH"
  | "GI"
  | "GR"
  | "GL"
  | "GD"
  | "GP"
  | "GU"
  | "GT"
  | "GG"
  | "GN"
  | "GW"
  | "GY"
  | "HT"
  | "HM"
  | "VA"
  | "HN"
  | "HK"
  | "HU"
  | "IS"
  | "IN"
  | "ID"
  | "IR"
  | "IQ"
  | "IE"
  | "IM"
  | "IL"
  | "IT"
  | "JM"
  | "JP"
  | "JE"
  | "JO"
  | "KZ"
  | "KE"
  | "KI"
  | "KR"
  | "KW"
  | "KG"
  | "LA"
  | "LV"
  | "LB"
  | "LS"
  | "LR"
  | "LY"
  | "LI"
  | "LT"
  | "LU"
  | "MO"
  | "MK"
  | "MG"
  | "MW"
  | "MY"
  | "MV"
  | "ML"
  | "MT"
  | "MH"
  | "MQ"
  | "MR"
  | "MU"
  | "YT"
  | "MX"
  | "FM"
  | "MD"
  | "MC"
  | "MN"
  | "ME"
  | "MS"
  | "MA"
  | "MZ"
  | "MM"
  | "NA"
  | "NR"
  | "NP"
  | "NL"
  | "AN"
  | "NC"
  | "NZ"
  | "NI"
  | "NE"
  | "NG"
  | "NU"
  | "NF"
  | "MP"
  | "NO"
  | "OM"
  | "PK"
  | "PW"
  | "PS"
  | "PA"
  | "PG"
  | "PY"
  | "PE"
  | "PH"
  | "PN"
  | "PL"
  | "PT"
  | "PR"
  | "QA"
  | "RE"
  | "RO"
  | "RU"
  | "RW"
  | "BL"
  | "SH"
  | "KN"
  | "LC"
  | "MF"
  | "PM"
  | "VC"
  | "WS"
  | "SM"
  | "ST"
  | "SA"
  | "SN"
  | "RS"
  | "SC"
  | "SL"
  | "SG"
  | "SX"
  | "SK"
  | "SI"
  | "SB"
  | "SO"
  | "ZA"
  | "GS"
  | "SS"
  | "ES"
  | "LK"
  | "SD"
  | "SR"
  | "SJ"
  | "SZ"
  | "SE"
  | "CH"
  | "SY"
  | "TW"
  | "TJ"
  | "TZ"
  | "TH"
  | "TL"
  | "TG"
  | "TK"
  | "TO"
  | "TT"
  | "TN"
  | "TR"
  | "TM"
  | "TC"
  | "TV"
  | "UG"
  | "UA"
  | "AE"
  | "GB"
  | "UM"
  | "UY"
  | "UZ"
  | "VU"
  | "VE"
  | "VN"
  | "VG"
  | "VI"
  | "WF"
  | "EH"
  | "YE"
  | "ZM"
  | "ZW";

export const LeadQualificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ default: "Unqualified" }).check(
    schemaPattern.annotate({ identifier: "LeadQualificationStatus" }),
  ),
);

export type LeadQualificationStatus = typeof Schema_String.Type;

export const Industry = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Aerospace"),
    Literal("Agriculture"),
    Literal("Automotive"),
    Literal("Computers and Electronics"),
    Literal("Consumer Goods"),
    Literal("Education"),
    Literal("Energy - Oil and Gas"),
    Literal("Energy - Power and Utilities"),
    Literal("Financial Services"),
    Literal("Gaming"),
    Literal("Government"),
    Literal("Healthcare"),
    Literal("Hospitality"),
    Literal("Life Sciences"),
    Literal("Manufacturing"),
    Literal("Marketing and Advertising"),
    Literal("Media and Entertainment"),
    Literal("Mining"),
    Literal("Non-Profit Organization"),
    Literal("Professional Services"),
    Literal("Real Estate and Construction"),
    Literal("Retail"),
    Literal("Software and Internet"),
    Literal("Telecommunications"),
    Literal("Transportation and Logistics"),
    Literal("Travel"),
    Literal("Wholesale and Distribution"),
    Literal("Other"),
  ]).annotate({ identifier: "Industry" }),
);

export type Industry =
  | "Aerospace"
  | "Agriculture"
  | "Automotive"
  | "Computers and Electronics"
  | "Consumer Goods"
  | "Education"
  | "Energy - Oil and Gas"
  | "Energy - Power and Utilities"
  | "Financial Services"
  | "Gaming"
  | "Government"
  | "Healthcare"
  | "Hospitality"
  | "Life Sciences"
  | "Manufacturing"
  | "Marketing and Advertising"
  | "Media and Entertainment"
  | "Mining"
  | "Non-Profit Organization"
  | "Professional Services"
  | "Real Estate and Construction"
  | "Retail"
  | "Software and Internet"
  | "Telecommunications"
  | "Transportation and Logistics"
  | "Travel"
  | "Wholesale and Distribution"
  | "Other";

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("USD"),
    Literal("EUR"),
    Literal("GBP"),
    Literal("AUD"),
    Literal("CAD"),
    Literal("CNY"),
    Literal("NZD"),
    Literal("INR"),
    Literal("JPY"),
    Literal("CHF"),
    Literal("SEK"),
    Literal("AED"),
    Literal("AFN"),
    Literal("ALL"),
    Literal("AMD"),
    Literal("ANG"),
    Literal("AOA"),
    Literal("ARS"),
    Literal("AWG"),
    Literal("AZN"),
    Literal("BAM"),
    Literal("BBD"),
    Literal("BDT"),
    Literal("BGN"),
    Literal("BHD"),
    Literal("BIF"),
    Literal("BMD"),
    Literal("BND"),
    Literal("BOB"),
    Literal("BOV"),
    Literal("BRL"),
    Literal("BSD"),
    Literal("BTN"),
    Literal("BWP"),
    Literal("BYN"),
    Literal("BZD"),
    Literal("CDF"),
    Literal("CHE"),
    Literal("CHW"),
    Literal("CLF"),
    Literal("CLP"),
    Literal("COP"),
    Literal("COU"),
    Literal("CRC"),
    Literal("CUC"),
    Literal("CUP"),
    Literal("CVE"),
    Literal("CZK"),
    Literal("DJF"),
    Literal("DKK"),
    Literal("DOP"),
    Literal("DZD"),
    Literal("EGP"),
    Literal("ERN"),
    Literal("ETB"),
    Literal("FJD"),
    Literal("FKP"),
    Literal("GEL"),
    Literal("GHS"),
    Literal("GIP"),
    Literal("GMD"),
    Literal("GNF"),
    Literal("GTQ"),
    Literal("GYD"),
    Literal("HKD"),
    Literal("HNL"),
    Literal("HRK"),
    Literal("HTG"),
    Literal("HUF"),
    Literal("IDR"),
    Literal("ILS"),
    Literal("IQD"),
    Literal("IRR"),
    Literal("ISK"),
    Literal("JMD"),
    Literal("JOD"),
    Literal("KES"),
    Literal("KGS"),
    Literal("KHR"),
    Literal("KMF"),
    Literal("KPW"),
    Literal("KRW"),
    Literal("KWD"),
    Literal("KYD"),
    Literal("KZT"),
    Literal("LAK"),
    Literal("LBP"),
    Literal("LKR"),
    Literal("LRD"),
    Literal("LSL"),
    Literal("LYD"),
    Literal("MAD"),
    Literal("MDL"),
    Literal("MGA"),
    Literal("MKD"),
    Literal("MMK"),
    Literal("MNT"),
    Literal("MOP"),
    Literal("MRU"),
    Literal("MUR"),
    Literal("MVR"),
    Literal("MWK"),
    Literal("MXN"),
    Literal("MXV"),
    Literal("MYR"),
    Literal("MZN"),
    Literal("NAD"),
    Literal("NGN"),
    Literal("NIO"),
    Literal("NOK"),
    Literal("NPR"),
    Literal("OMR"),
    Literal("PAB"),
    Literal("PEN"),
    Literal("PGK"),
    Literal("PHP"),
    Literal("PKR"),
    Literal("PLN"),
    Literal("PYG"),
    Literal("QAR"),
    Literal("RON"),
    Literal("RSD"),
    Literal("RUB"),
    Literal("RWF"),
    Literal("SAR"),
    Literal("SBD"),
    Literal("SCR"),
    Literal("SDG"),
    Literal("SGD"),
    Literal("SHP"),
    Literal("SLL"),
    Literal("SOS"),
    Literal("SRD"),
    Literal("SSP"),
    Literal("STN"),
    Literal("SVC"),
    Literal("SYP"),
    Literal("SZL"),
    Literal("THB"),
    Literal("TJS"),
    Literal("TMT"),
    Literal("TND"),
    Literal("TOP"),
    Literal("TRY"),
    Literal("TTD"),
    Literal("TWD"),
    Literal("TZS"),
    Literal("UAH"),
    Literal("UGX"),
    Literal("USN"),
    Literal("UYI"),
    Literal("UYU"),
    Literal("UZS"),
    Literal("VEF"),
    Literal("VND"),
    Literal("VUV"),
    Literal("WST"),
    Literal("XAF"),
    Literal("XCD"),
    Literal("XDR"),
    Literal("XOF"),
    Literal("XPF"),
    Literal("XSU"),
    Literal("XUA"),
    Literal("YER"),
    Literal("ZAR"),
    Literal("ZMW"),
    Literal("ZWL"),
  ]).annotate({ identifier: "CurrencyCode", format: "password" }),
);

export type CurrencyCode =
  | "USD"
  | "EUR"
  | "GBP"
  | "AUD"
  | "CAD"
  | "CNY"
  | "NZD"
  | "INR"
  | "JPY"
  | "CHF"
  | "SEK"
  | "AED"
  | "AFN"
  | "ALL"
  | "AMD"
  | "ANG"
  | "AOA"
  | "ARS"
  | "AWG"
  | "AZN"
  | "BAM"
  | "BBD"
  | "BDT"
  | "BGN"
  | "BHD"
  | "BIF"
  | "BMD"
  | "BND"
  | "BOB"
  | "BOV"
  | "BRL"
  | "BSD"
  | "BTN"
  | "BWP"
  | "BYN"
  | "BZD"
  | "CDF"
  | "CHE"
  | "CHW"
  | "CLF"
  | "CLP"
  | "COP"
  | "COU"
  | "CRC"
  | "CUC"
  | "CUP"
  | "CVE"
  | "CZK"
  | "DJF"
  | "DKK"
  | "DOP"
  | "DZD"
  | "EGP"
  | "ERN"
  | "ETB"
  | "FJD"
  | "FKP"
  | "GEL"
  | "GHS"
  | "GIP"
  | "GMD"
  | "GNF"
  | "GTQ"
  | "GYD"
  | "HKD"
  | "HNL"
  | "HRK"
  | "HTG"
  | "HUF"
  | "IDR"
  | "ILS"
  | "IQD"
  | "IRR"
  | "ISK"
  | "JMD"
  | "JOD"
  | "KES"
  | "KGS"
  | "KHR"
  | "KMF"
  | "KPW"
  | "KRW"
  | "KWD"
  | "KYD"
  | "KZT"
  | "LAK"
  | "LBP"
  | "LKR"
  | "LRD"
  | "LSL"
  | "LYD"
  | "MAD"
  | "MDL"
  | "MGA"
  | "MKD"
  | "MMK"
  | "MNT"
  | "MOP"
  | "MRU"
  | "MUR"
  | "MVR"
  | "MWK"
  | "MXN"
  | "MXV"
  | "MYR"
  | "MZN"
  | "NAD"
  | "NGN"
  | "NIO"
  | "NOK"
  | "NPR"
  | "OMR"
  | "PAB"
  | "PEN"
  | "PGK"
  | "PHP"
  | "PKR"
  | "PLN"
  | "PYG"
  | "QAR"
  | "RON"
  | "RSD"
  | "RUB"
  | "RWF"
  | "SAR"
  | "SBD"
  | "SCR"
  | "SDG"
  | "SGD"
  | "SHP"
  | "SLL"
  | "SOS"
  | "SRD"
  | "SSP"
  | "STN"
  | "SVC"
  | "SYP"
  | "SZL"
  | "THB"
  | "TJS"
  | "TMT"
  | "TND"
  | "TOP"
  | "TRY"
  | "TTD"
  | "TWD"
  | "TZS"
  | "UAH"
  | "UGX"
  | "USN"
  | "UYI"
  | "UYU"
  | "UZS"
  | "VEF"
  | "VND"
  | "VUV"
  | "WST"
  | "XAF"
  | "XCD"
  | "XDR"
  | "XOF"
  | "XPF"
  | "XSU"
  | "XUA"
  | "YER"
  | "ZAR"
  | "ZMW"
  | "ZWL";

export const PaymentFrequency = /* @__PURE__ */ initializeSchema(() =>
  Literal("Monthly").annotate({ identifier: "PaymentFrequency" }),
);

export type PaymentFrequency = "Monthly";

export const EstimationUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_56.annotate({ identifier: "EstimationUrl" }),
  ),
);

export type EstimationUrl = typeof Schema_String.Type;

export const ExpectedContractDurationTerm = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("Months").annotate({ identifier: "ExpectedContractDurationTerm" }),
);

export type ExpectedContractDurationTerm = "Months";

export const RecommendationAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "RecommendationAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RecommendationAttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const FilterableField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENRICHMENT_STATUS"),
    Literal("COMPANY_NAME"),
    Literal("AWS_INDUSTRY"),
    Literal("ACCOUNT_PLANNING_QUALIFICATION"),
    Literal("PROGRAM_ELIGIBILITY"),
    Literal("IMPORT_ID"),
    Literal("CREATED_DATE"),
    Literal("LAST_MODIFIED_DATE"),
    Literal("GEO"),
    Literal("COUNTRY"),
    Literal("SEGMENT"),
    Literal("SOLUTION_CATEGORY"),
    Literal("MARKETPLACE_ENGAGEMENT_SCORE"),
    Literal("SOLUTION_SCORE"),
  ]).annotate({ identifier: "FilterableField" }),
);

export type FilterableField =
  | "ENRICHMENT_STATUS"
  | "COMPANY_NAME"
  | "AWS_INDUSTRY"
  | "ACCOUNT_PLANNING_QUALIFICATION"
  | "PROGRAM_ELIGIBILITY"
  | "IMPORT_ID"
  | "CREATED_DATE"
  | "LAST_MODIFIED_DATE"
  | "GEO"
  | "COUNTRY"
  | "SEGMENT"
  | "SOLUTION_CATEGORY"
  | "MARKETPLACE_ENGAGEMENT_SCORE"
  | "SOLUTION_SCORE";

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        StringValue: Schema_String,
      }).annotate({ title: "StringValue" }),
      Struct({
        StringListValue: Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ).check(isMinLength(1), isMaxLength(20)),
      }).annotate({ title: "StringListValue" }),
      Struct({
        LongValue: Schema_Number.annotate({ format: "int64" }).check(isInt()),
      }).annotate({ title: "LongValue" }),
      Struct({
        DateValue: Schema_String.annotate({ format: "date-time" }),
      }).annotate({ title: "DateValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FilterValue" }),
);

export type FilterValue =
  | {
      readonly StringValue: typeof Schema_String.Type;
    }
  | {
      readonly StringListValue: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly LongValue: typeof Schema_Number.Type;
    }
  | {
      readonly DateValue: typeof Schema_String.Type;
    };

export const Alias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_43.annotate({ identifier: "Alias" }),
  ),
);

export type Alias = typeof Schema_String.Type;

export const ReceiverResponsibility = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Distributor"),
    Literal("Reseller"),
    Literal("Hardware Partner"),
    Literal("Managed Service Provider"),
    Literal("Software Partner"),
    Literal("Services Partner"),
    Literal("Training Partner"),
    Literal("Co-Sell Facilitator"),
    Literal("Facilitator"),
  ]).annotate({ identifier: "ReceiverResponsibility" }),
);

export type ReceiverResponsibility =
  | "Distributor"
  | "Reseller"
  | "Hardware Partner"
  | "Managed Service Provider"
  | "Software Partner"
  | "Services Partner"
  | "Training Partner"
  | "Co-Sell Facilitator"
  | "Facilitator";

export const AwsEnrichmentCustomerSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Industry: optionalKey(Schema_String),
      AccountPlanningQualification: optionalKey(Schema_String),
      EligiblePrograms: optionalKey(
        Schema_Array(Schema_String).check(isMaxLength(50)),
      ),
      Geo: optionalKey(Schema_String),
      Country: optionalKey(Schema_String),
      Segment: optionalKey(Schema_String),
    }).annotate({ identifier: "AwsEnrichmentCustomerSummary" }),
);

export type AwsEnrichmentCustomerSummary = {
  readonly Industry?: typeof Schema_String.Type;
  readonly AccountPlanningQualification?: typeof Schema_String.Type;
  readonly EligiblePrograms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Geo?: typeof Schema_String.Type;
  readonly Country?: typeof Schema_String.Type;
  readonly Segment?: typeof Schema_String.Type;
};

export const AwsEnrichmentInsightsSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MarketplaceEngagementScore: optionalKey(Schema_String),
      SolutionCategory: optionalKey(Schema_String),
      SolutionScore: optionalKey(Schema_String),
    }).annotate({ identifier: "AwsEnrichmentInsightsSummary" }),
);

export type AwsEnrichmentInsightsSummary = {
  readonly MarketplaceEngagementScore?: typeof Schema_String.Type;
  readonly SolutionCategory?: typeof Schema_String.Type;
  readonly SolutionScore?: typeof Schema_String.Type;
};

export const EngagementSearchFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EngagementId"),
    Literal("Title"),
    Literal("PartnerId"),
    Literal("CreatedAt"),
    Literal("LastModifiedAt"),
    Literal("MemberCount"),
    Literal("ProspectingCustomerGeo"),
    Literal("ProspectingCustomerRegion"),
    Literal("ProspectingCustomerIndustry"),
    Literal("ProspectingCustomerSegment"),
    Literal("ProspectingCustomerCountry"),
    Literal("ProspectingCustomerCompanySize"),
    Literal("ProspectingInsightsMarketplaceEngagementScore"),
    Literal("ProspectingInsightsSolutionCategory"),
    Literal("ProspectingInsightsSolutionSubCategory"),
    Literal("LeadQualificationStatus"),
    Literal("LeadReadinessScore"),
    Literal("LeadCustomerIndustry"),
    Literal("LeadCustomerCountryCode"),
    Literal("LeadCustomerAwsMaturity"),
    Literal("LeadCustomerMarketSegment"),
    Literal("LeadInteractionsSourceType"),
    Literal("LeadCustomerCompanyName"),
    Literal("LeadInteractionsContactFirstName"),
    Literal("LeadInteractionsContactLastName"),
    Literal("LeadInteractionsUsecase"),
    Literal("LeadInteractionsSourceName"),
    Literal("LeadInteractionsContactBusinessTitle"),
    Literal("ContextType"),
  ]).annotate({ identifier: "EngagementSearchFilterName" }),
);

export type EngagementSearchFilterName =
  | "EngagementId"
  | "Title"
  | "PartnerId"
  | "CreatedAt"
  | "LastModifiedAt"
  | "MemberCount"
  | "ProspectingCustomerGeo"
  | "ProspectingCustomerRegion"
  | "ProspectingCustomerIndustry"
  | "ProspectingCustomerSegment"
  | "ProspectingCustomerCountry"
  | "ProspectingCustomerCompanySize"
  | "ProspectingInsightsMarketplaceEngagementScore"
  | "ProspectingInsightsSolutionCategory"
  | "ProspectingInsightsSolutionSubCategory"
  | "LeadQualificationStatus"
  | "LeadReadinessScore"
  | "LeadCustomerIndustry"
  | "LeadCustomerCountryCode"
  | "LeadCustomerAwsMaturity"
  | "LeadCustomerMarketSegment"
  | "LeadInteractionsSourceType"
  | "LeadCustomerCompanyName"
  | "LeadInteractionsContactFirstName"
  | "LeadInteractionsContactLastName"
  | "LeadInteractionsUsecase"
  | "LeadInteractionsSourceName"
  | "LeadInteractionsContactBusinessTitle"
  | "ContextType";

export const OpportunitySearchFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("OpportunityId"),
      Literal("Stage"),
      Literal("ReviewStatus"),
      Literal("CustomerCompanyName"),
      Literal("LastModifiedDate"),
      Literal("TargetCloseDate"),
      Literal("CreatedDate"),
      Literal("CountryCode"),
      Literal("PartnerProjectTitle"),
      Literal("OpportunityType"),
      Literal("PartnerOpportunityIdentifier"),
      Literal("Industry"),
      Literal("AwsAccountId"),
      Literal("ApnPrograms"),
      Literal("Origin"),
      Literal("Tags"),
      Literal("NextStep"),
      Literal("OfferId"),
      Literal("OfferSetId"),
      Literal("AwsMarketplaceSolution"),
      Literal("CosellMotion"),
      Literal("OpportunityOwner"),
      Literal("EstimatedMrr"),
      Literal("EngagementScore"),
    ]).annotate({ identifier: "OpportunitySearchFilterName" }),
);

export type OpportunitySearchFilterName =
  | "OpportunityId"
  | "Stage"
  | "ReviewStatus"
  | "CustomerCompanyName"
  | "LastModifiedDate"
  | "TargetCloseDate"
  | "CreatedDate"
  | "CountryCode"
  | "PartnerProjectTitle"
  | "OpportunityType"
  | "PartnerOpportunityIdentifier"
  | "Industry"
  | "AwsAccountId"
  | "ApnPrograms"
  | "Origin"
  | "Tags"
  | "NextStep"
  | "OfferId"
  | "OfferSetId"
  | "AwsMarketplaceSolution"
  | "CosellMotion"
  | "OpportunityOwner"
  | "EstimatedMrr"
  | "EngagementScore";

export const CompanyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_53.annotate({ identifier: "CompanyName" }),
  ),
);

export type CompanyName = typeof Schema_String.Type;

export const CompanyWebsiteUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_58.annotate({ identifier: "CompanyWebsiteUrl" }),
  ),
);

export type CompanyWebsiteUrl = typeof Schema_String.Type;

export const EngagementCustomerProjectTitle = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern.annotate({ identifier: "EngagementCustomerProjectTitle" }),
    ),
);

export type EngagementCustomerProjectTitle = typeof Schema_String.Type;

export const EngagementCustomerBusinessProblem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      schemaPattern_19.annotate({
        identifier: "EngagementCustomerBusinessProblem",
      }),
    ),
  );

export type EngagementCustomerBusinessProblem = typeof Schema_String.Type;

export const LeadIndustry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "LeadIndustry" }),
  ),
);

export type LeadIndustry = typeof Schema_String.Type;

export const LeadWebsiteUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMaxCodePoints(255).annotate({ identifier: "LeadWebsiteUrl" }),
  ),
);

export type LeadWebsiteUrl = typeof Schema_String.Type;

export const AwsMaturity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "AwsMaturity" }),
  ),
);

export type AwsMaturity = typeof Schema_String.Type;

export const LeadMarketSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "LeadMarketSegment" }),
  ),
);

export type LeadMarketSegment = typeof Schema_String.Type;

export const EngagementUseCase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "EngagementUseCase" }),
  ),
);

export type EngagementUseCase = typeof Schema_String.Type;

export const LeadBusinessProblem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMaxCodePoints(2000).annotate({ identifier: "LeadBusinessProblem" }),
  ),
);

export type LeadBusinessProblem = typeof Schema_String.Type;

export const AccountWebsiteUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMaxCodePoints(255).annotate({ identifier: "AccountWebsiteUrl" }),
  ),
);

export type AccountWebsiteUrl = typeof Schema_String.Type;

export const MonetaryAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_51.annotate({ identifier: "MonetaryAmount" }),
  ),
);

export type MonetaryAmount = typeof Schema_String.Type;

export const SenderContactEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_59.annotate({ identifier: "SenderContactEmail" }),
  ),
);

export type SenderContactEmail = typeof Schema_String.Type;

export const ContactWindow = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MORNING"),
    Literal("AFTERNOON"),
    Literal("EVENING"),
  ]).annotate({ identifier: "ContactWindow" }),
);

export type ContactWindow = "MORNING" | "AFTERNOON" | "EVENING";

export const ProspectingAccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "ProspectingAccountName" }),
  ),
);

export type ProspectingAccountName = typeof Schema_String.Type;

export const ProspectingGeo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "ProspectingGeo" }),
  ),
);

export type ProspectingGeo = typeof Schema_String.Type;

export const ProspectingRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "ProspectingRegion" }),
  ),
);

export type ProspectingRegion = typeof Schema_String.Type;

export const ProspectingSubRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "ProspectingSubRegion" }),
  ),
);

export type ProspectingSubRegion = typeof Schema_String.Type;

export const ProspectingSubIndustry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "ProspectingSubIndustry" }),
  ),
);

export type ProspectingSubIndustry = typeof Schema_String.Type;

export const ProspectingSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "ProspectingSegment" }),
  ),
);

export type ProspectingSegment = typeof Schema_String.Type;

export const ProspectingCompanySize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "ProspectingCompanySize" }),
  ),
);

export type ProspectingCompanySize = typeof Schema_String.Type;

export const ProspectingPublicProfileSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMaxCodePoints(5000).annotate({
        identifier: "ProspectingPublicProfileSummary",
      }),
    ),
);

export type ProspectingPublicProfileSummary = typeof Schema_String.Type;

export const EngagementScoreLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "EngagementScoreLevel" }),
  ),
);

export type EngagementScoreLevel = typeof Schema_String.Type;

export const EngagementSearchStringValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(255).annotate({
        identifier: "EngagementSearchStringValue",
      }),
    ),
);

export type EngagementSearchStringValue = typeof Schema_String.Type;

export const SearchFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "SearchFilterValue" }),
  ),
);

export type SearchFilterValue = typeof Schema_String.Type;

export const Amount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_49.annotate({ identifier: "Amount" }),
  ),
);

export type Amount = typeof Schema_String.Type;

export const SearchEngagementScore = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("High"), Literal("Medium"), Literal("Low")]).annotate({
    identifier: "SearchEngagementScore",
    format: "password",
  }),
);

export type SearchEngagementScore = "High" | "Medium" | "Low";

export const OpportunitySearchOpportunityQuality =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Score: optionalKey(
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
    }).annotate({ identifier: "OpportunitySearchOpportunityQuality" }),
  );

export type OpportunitySearchOpportunityQuality = {
  readonly Score?: typeof Schema_Number.Type;
};

export const LeadCountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMaxCodePoints(10).annotate({ identifier: "LeadCountryCode" }),
  ),
);

export type LeadCountryCode = typeof Schema_String.Type;

export const LeadJobTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "LeadJobTitle" }),
  ),
);

export type LeadJobTitle = typeof Schema_String.Type;

export const LeadEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "LeadEmail" }),
  ),
);

export type LeadEmail = typeof Schema_String.Type;

export const LeadPhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMaxCodePoints(255).annotate({ identifier: "LeadPhoneNumber" }),
  ),
);

export type LeadPhoneNumber = typeof Schema_String.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MONDAY"),
    Literal("TUESDAY"),
    Literal("WEDNESDAY"),
    Literal("THURSDAY"),
    Literal("FRIDAY"),
    Literal("SATURDAY"),
    Literal("SUNDAY"),
  ]).annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";

export const UtcTimeOfDay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(5),
    schemaPattern_60.annotate({ identifier: "UtcTimeOfDay" }),
  ),
);

export type UtcTimeOfDay = typeof Schema_String.Type;

export const GetSellingSystemSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
    }),
);

export type GetSellingSystemSettingsRequest = {
  readonly Catalog: CatalogIdentifier;
};

export const AcceptEngagementInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      Identifier: EngagementInvitationArnOrIdentifier,
    }),
  );

export type AcceptEngagementInvitationRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: EngagementInvitationArnOrIdentifier;
};

export const GetEngagementInvitationRequest = AcceptEngagementInvitationRequest;

export type GetEngagementInvitationRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: EngagementInvitationArnOrIdentifier;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    Reason: optionalKey(AccessDeniedExceptionErrorCode),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: AccessDeniedExceptionErrorCode;
};

export const CreateOpportunityResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: OpportunityIdentifier,
    PartnerOpportunityIdentifier: optionalKey(Schema_String),
    LastModifiedDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type CreateOpportunityResponse = {
  readonly Id: OpportunityIdentifier;
  readonly PartnerOpportunityIdentifier?: typeof Schema_String.Type;
  readonly LastModifiedDate?: typeof Schema_String.Type;
};

export const GetAwsOpportunitySummaryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      RelatedOpportunityIdentifier: OpportunityIdentifier,
    }),
);

export type GetAwsOpportunitySummaryRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly RelatedOpportunityIdentifier: OpportunityIdentifier;
};

export const GetOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    Identifier: OpportunityIdentifier,
  }),
);

export type GetOpportunityRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: OpportunityIdentifier;
};

export const UpdateOpportunityResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: OpportunityIdentifier,
    LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type UpdateOpportunityResponse = {
  readonly Id: OpportunityIdentifier;
  readonly LastModifiedDate: typeof Schema_String.Type;
};

export const AssociateOpportunityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      OpportunityIdentifier: OpportunityIdentifier,
      RelatedEntityType: RelatedEntityType,
      RelatedEntityIdentifier: Schema_String.check(schemaPattern),
    }),
);

export type AssociateOpportunityRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly OpportunityIdentifier: OpportunityIdentifier;
  readonly RelatedEntityType: RelatedEntityType;
  readonly RelatedEntityIdentifier: typeof Schema_String.Type;
};

export const DisassociateOpportunityRequest = AssociateOpportunityRequest;

export type DisassociateOpportunityRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly OpportunityIdentifier: OpportunityIdentifier;
  readonly RelatedEntityType: RelatedEntityType;
  readonly RelatedEntityIdentifier: typeof Schema_String.Type;
};

export const CreateCustomerAccountResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: CustomerAccountArn,
      Id: CustomerAccountId,
      Status: EnrichmentStatus,
      Catalog: CatalogIdentifier,
      PartnerAccountIdentifier: optionalKey(PartnerAccountIdentifier),
      CreatedDate: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreateCustomerAccountResponse = {
  readonly Arn: CustomerAccountArn;
  readonly Id: CustomerAccountId;
  readonly Status: EnrichmentStatus;
  readonly Catalog: CatalogIdentifier;
  readonly PartnerAccountIdentifier?: PartnerAccountIdentifier;
  readonly CreatedDate: typeof Schema_String.Type;
};

export const UpdateCustomerAccountResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: CustomerAccountArn,
      Id: CustomerAccountId,
      Status: EnrichmentStatus,
      Catalog: CatalogIdentifier,
      PartnerAccountIdentifier: optionalKey(PartnerAccountIdentifier),
      CreatedDate: Schema_String.annotate({ format: "date-time" }),
      LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type UpdateCustomerAccountResponse = {
  readonly Arn: CustomerAccountArn;
  readonly Id: CustomerAccountId;
  readonly Status: EnrichmentStatus;
  readonly Catalog: CatalogIdentifier;
  readonly PartnerAccountIdentifier?: PartnerAccountIdentifier;
  readonly CreatedDate: typeof Schema_String.Type;
  readonly LastModifiedDate: typeof Schema_String.Type;
};

export const CreateEngagementResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(EngagementIdentifier),
    Arn: optionalKey(EngagementArn),
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }),
);

export type CreateEngagementResponse = {
  readonly Id?: EngagementIdentifier;
  readonly Arn?: EngagementArn;
  readonly ModifiedAt?: typeof Schema_String.Type;
};

export const GetEngagementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    Identifier: EngagementArnOrIdentifier,
  }),
);

export type GetEngagementRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: EngagementArnOrIdentifier;
};

export const ListEngagementMembersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      Identifier: EngagementArnOrIdentifier,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 5 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListEngagementMembersRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: EngagementArnOrIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateEngagementContextResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EngagementId: optionalKey(EngagementIdentifier),
      EngagementArn: optionalKey(EngagementArn),
      EngagementLastModifiedAt: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ContextId: optionalKey(EngagementContextIdentifier),
    }),
);

export type CreateEngagementContextResponse = {
  readonly EngagementId?: EngagementIdentifier;
  readonly EngagementArn?: EngagementArn;
  readonly EngagementLastModifiedAt?: typeof Schema_String.Type;
  readonly ContextId?: EngagementContextIdentifier;
};

export const UpdateEngagementContextResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EngagementId: EngagementIdentifier,
      EngagementArn: EngagementArn,
      EngagementLastModifiedAt: Schema_String.annotate({ format: "date-time" }),
      ContextId: EngagementContextIdentifier,
    }),
);

export type UpdateEngagementContextResponse = {
  readonly EngagementId: EngagementIdentifier;
  readonly EngagementArn: EngagementArn;
  readonly EngagementLastModifiedAt: typeof Schema_String.Type;
  readonly ContextId: EngagementContextIdentifier;
};

export const CreateEngagementInvitationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: EngagementInvitationIdentifier,
      Arn: EngagementInvitationArn,
    }),
  );

export type CreateEngagementInvitationResponse = {
  readonly Id: EngagementInvitationIdentifier;
  readonly Arn: EngagementInvitationArn;
};

export const CreateResourceSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      EngagementIdentifier: EngagementIdentifier,
      ResourceType: ResourceType,
      ResourceIdentifier: ResourceIdentifier,
      ResourceSnapshotTemplateIdentifier: ResourceTemplateName,
      ClientToken: ClientToken,
    }),
);

export type CreateResourceSnapshotRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly EngagementIdentifier: EngagementIdentifier;
  readonly ResourceType: ResourceType;
  readonly ResourceIdentifier: ResourceIdentifier;
  readonly ResourceSnapshotTemplateIdentifier: ResourceTemplateName;
  readonly ClientToken: ClientToken;
};

export const GetResourceSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    EngagementIdentifier: EngagementIdentifier,
    ResourceType: ResourceType,
    ResourceIdentifier: ResourceIdentifier,
    ResourceSnapshotTemplateIdentifier: ResourceTemplateName,
    Revision: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type GetResourceSnapshotRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly EngagementIdentifier: EngagementIdentifier;
  readonly ResourceType: ResourceType;
  readonly ResourceIdentifier: ResourceIdentifier;
  readonly ResourceSnapshotTemplateIdentifier: ResourceTemplateName;
  readonly Revision?: typeof Schema_Number.Type;
};

export const CreateResourceSnapshotResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(ResourceArn),
      Revision: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
);

export type CreateResourceSnapshotResponse = {
  readonly Arn?: ResourceArn;
  readonly Revision?: typeof Schema_Number.Type;
};

export const DeleteResourceSnapshotJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      ResourceSnapshotJobIdentifier: ResourceSnapshotJobIdentifier,
    }),
  );

export type DeleteResourceSnapshotJobRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ResourceSnapshotJobIdentifier: ResourceSnapshotJobIdentifier;
};

export const GetResourceSnapshotJobRequest = DeleteResourceSnapshotJobRequest;

export type GetResourceSnapshotJobRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ResourceSnapshotJobIdentifier: ResourceSnapshotJobIdentifier;
};

export const StartResourceSnapshotJobRequest = DeleteResourceSnapshotJobRequest;

export type StartResourceSnapshotJobRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ResourceSnapshotJobIdentifier: ResourceSnapshotJobIdentifier;
};

export const StopResourceSnapshotJobRequest = DeleteResourceSnapshotJobRequest;

export type StopResourceSnapshotJobRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ResourceSnapshotJobIdentifier: ResourceSnapshotJobIdentifier;
};

export const CreateResourceSnapshotJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: optionalKey(ResourceSnapshotJobIdentifier),
      Arn: optionalKey(ResourceSnapshotJobArn),
    }),
  );

export type CreateResourceSnapshotJobResponse = {
  readonly Id?: ResourceSnapshotJobIdentifier;
  readonly Arn?: ResourceSnapshotJobArn;
};

export const DeleteCustomerAccountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      Identifier: CustomerAccountArnOrIdentifier,
    }),
);

export type DeleteCustomerAccountRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: CustomerAccountArnOrIdentifier;
};

export const GetCustomerAccountRequest = DeleteCustomerAccountRequest;

export type GetCustomerAccountRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: CustomerAccountArnOrIdentifier;
};

export const SubmitOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    Identifier: OpportunityIdentifier,
    InvolvementType: SalesInvolvementType,
    Visibility: optionalKey(Visibility),
  }),
);

export type SubmitOpportunityRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: OpportunityIdentifier;
  readonly InvolvementType: SalesInvolvementType;
  readonly Visibility?: Visibility;
};

export const AwsSubmission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvolvementType: SalesInvolvementType,
    Visibility: optionalKey(Visibility),
  }).annotate({ identifier: "AwsSubmission" }),
);

export type AwsSubmission = {
  readonly InvolvementType: SalesInvolvementType;
  readonly Visibility?: Visibility;
};

export const GetCustomerAccountBulkJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      Identifier: BulkJobArnOrIdentifier,
    }),
  );

export type GetCustomerAccountBulkJobRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: BulkJobArnOrIdentifier;
};

export const StartCustomerAccountBulkJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: BulkJobArn,
      Id: JobId,
      Status: BulkJobStatus,
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartCustomerAccountBulkJobResponse = {
  readonly Arn: BulkJobArn;
  readonly Id: JobId;
  readonly Status: BulkJobStatus;
  readonly CreatedAt: typeof Schema_String.Type;
};

export const CustomerAccountBulkJobFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: optionalKey(BulkJobArnOrIdentifier),
      Status: optionalKey(BulkJobStatus),
    }).annotate({ identifier: "CustomerAccountBulkJobFilter" }),
);

export type CustomerAccountBulkJobFilter = {
  readonly Identifier?: BulkJobArnOrIdentifier;
  readonly Status?: BulkJobStatus;
};

export const GetCustomerAccountBulkJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: BulkJobArn,
      Id: JobId,
      Status: BulkJobStatus,
      FileName: optionalKey(FileName),
      TotalRecords: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ProcessedRecords: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
      ),
      SuccessCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      FailureCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      DeletedCount: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(isInt()),
      FailureReason: optionalKey(Schema_String),
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      CompletedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }),
  );

export type GetCustomerAccountBulkJobResponse = {
  readonly Arn: BulkJobArn;
  readonly Id: JobId;
  readonly Status: BulkJobStatus;
  readonly FileName?: FileName;
  readonly TotalRecords: typeof Schema_Number.Type;
  readonly ProcessedRecords: typeof Schema_Number.Type;
  readonly SuccessCount: typeof Schema_Number.Type;
  readonly FailureCount: typeof Schema_Number.Type;
  readonly DeletedCount: typeof Schema_Number.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_String.Type;
  readonly CompletedAt?: typeof Schema_String.Type;
};

export const CustomerAccountBulkJobSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: BulkJobArn,
      Id: JobId,
      Status: BulkJobStatus,
      FileName: optionalKey(FileName),
      TotalRecords: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ProcessedRecords: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
      ),
      SuccessCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      FailureCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      DeletedCount: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(isInt()),
      FailureReason: optionalKey(Schema_String),
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      CompletedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "CustomerAccountBulkJobSummary" }),
);

export type CustomerAccountBulkJobSummary = {
  readonly Arn: BulkJobArn;
  readonly Id: JobId;
  readonly Status: BulkJobStatus;
  readonly FileName?: FileName;
  readonly TotalRecords: typeof Schema_Number.Type;
  readonly ProcessedRecords: typeof Schema_Number.Type;
  readonly SuccessCount: typeof Schema_Number.Type;
  readonly FailureCount: typeof Schema_Number.Type;
  readonly DeletedCount: typeof Schema_Number.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_String.Type;
  readonly CompletedAt?: typeof Schema_String.Type;
};

export const GetCustomerAccountBulkJobReportUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      Identifier: BulkJobArnOrIdentifier,
      ReportType: optionalKey(BulkReportType),
    }),
  );

export type GetCustomerAccountBulkJobReportUrlRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: BulkJobArnOrIdentifier;
  readonly ReportType?: BulkReportType;
};

export const GetCustomerAccountBulkJobReportUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportStatus: BulkReportStatus,
      ReportType: BulkReportType,
      Url: optionalKey(Schema_String.annotate({ format: "password" })),
      ExpiresAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      FailureReason: optionalKey(Schema_String),
    }),
  );

export type GetCustomerAccountBulkJobReportUrlResponse = {
  readonly ReportStatus: BulkReportStatus;
  readonly ReportType: BulkReportType;
  readonly Url?: typeof Schema_String.Type;
  readonly ExpiresAt?: typeof Schema_String.Type;
  readonly FailureReason?: typeof Schema_String.Type;
};

export const ListEngagementResourceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      EngagementIdentifier: optionalKey(EngagementIdentifier),
      ResourceType: optionalKey(ResourceType),
      ResourceIdentifier: optionalKey(ResourceIdentifier),
      CreatedBy: optionalKey(AwsAccount),
    }),
  );

export type ListEngagementResourceAssociationsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly EngagementIdentifier?: EngagementIdentifier;
  readonly ResourceType?: ResourceType;
  readonly ResourceIdentifier?: ResourceIdentifier;
  readonly CreatedBy?: AwsAccount;
};

export const ListResourceSnapshotsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      EngagementIdentifier: EngagementIdentifier,
      ResourceType: optionalKey(ResourceType),
      ResourceIdentifier: optionalKey(ResourceIdentifier),
      ResourceSnapshotTemplateIdentifier: optionalKey(ResourceTemplateName),
      CreatedBy: optionalKey(AwsAccount),
    }),
);

export type ListResourceSnapshotsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly EngagementIdentifier: EngagementIdentifier;
  readonly ResourceType?: ResourceType;
  readonly ResourceIdentifier?: ResourceIdentifier;
  readonly ResourceSnapshotTemplateIdentifier?: ResourceTemplateName;
  readonly CreatedBy?: AwsAccount;
};

export const EngagementResourceAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      EngagementId: optionalKey(EngagementIdentifier),
      ResourceType: optionalKey(ResourceType),
      ResourceId: optionalKey(ResourceIdentifier),
      CreatedBy: optionalKey(AwsAccount),
    }).annotate({ identifier: "EngagementResourceAssociationSummary" }),
  );

export type EngagementResourceAssociationSummary = {
  readonly Catalog: CatalogIdentifier;
  readonly EngagementId?: EngagementIdentifier;
  readonly ResourceType?: ResourceType;
  readonly ResourceId?: ResourceIdentifier;
  readonly CreatedBy?: AwsAccount;
};

export const EngagementSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(EngagementArn),
    Id: optionalKey(EngagementIdentifier),
    Title: optionalKey(EngagementTitle),
    CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    CreatedBy: optionalKey(AwsAccount),
    MemberCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ModifiedBy: optionalKey(AwsAccount),
    ContextTypes: optionalKey(
      Schema_Array(EngagementContextType).check(isMinLength(0), isMaxLength(5)),
    ),
  }).annotate({ identifier: "EngagementSummary" }),
);

export type EngagementSummary = {
  readonly Arn?: EngagementArn;
  readonly Id?: EngagementIdentifier;
  readonly Title?: EngagementTitle;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly CreatedBy?: AwsAccount;
  readonly MemberCount?: typeof Schema_Number.Type;
  readonly ModifiedAt?: typeof Schema_String.Type;
  readonly ModifiedBy?: AwsAccount;
  readonly ContextTypes?: ReadonlyArray<EngagementContextType>;
};

export const RejectEngagementInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      Identifier: EngagementInvitationArnOrIdentifier,
      RejectionReason: optionalKey(RejectionReasonString),
    }),
  );

export type RejectEngagementInvitationRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: EngagementInvitationArnOrIdentifier;
  readonly RejectionReason?: RejectionReasonString;
};

export const ListOpportunityBulkJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      JobId: optionalKey(BulkJobId),
      Status: optionalKey(BulkJobStatus),
    }),
);

export type ListOpportunityBulkJobsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly JobId?: BulkJobId;
  readonly Status?: BulkJobStatus;
};

export const StartOpportunityBulkJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: BulkJobId,
    }),
);

export type StartOpportunityBulkJobResponse = {
  readonly JobId: BulkJobId;
};

export const GetOpportunityBulkJobReportUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      JobId: BulkJobId,
      ReportFormat: BulkFileFormat,
      ReportType: optionalKey(BulkReportType),
    }),
  );

export type GetOpportunityBulkJobReportUrlRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly JobId: BulkJobId;
  readonly ReportFormat: BulkFileFormat;
  readonly ReportType?: BulkReportType;
};

export const GetOpportunityBulkJobReportUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportStatus: BulkReportStatus,
      ReportType: BulkReportType,
      ReportFormat: BulkFileFormat,
      Url: optionalKey(Schema_String.annotate({ format: "password" })),
      ExpiresAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      FailureReason: optionalKey(Schema_String),
    }),
  );

export type GetOpportunityBulkJobReportUrlResponse = {
  readonly ReportStatus: BulkReportStatus;
  readonly ReportType: BulkReportType;
  readonly ReportFormat: BulkFileFormat;
  readonly Url?: typeof Schema_String.Type;
  readonly ExpiresAt?: typeof Schema_String.Type;
  readonly FailureReason?: typeof Schema_String.Type;
};

export const GetProspectingFromEngagementTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      TaskIdentifier: ProspectingTaskIdentifier,
    }),
  );

export type GetProspectingFromEngagementTaskRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly TaskIdentifier: ProspectingTaskIdentifier;
};

export const StartProspectingFromEngagementTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      Identifiers: Schema_Array(EngagementIdentifier).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      TaskName: TaskName,
      ClientToken: ClientToken,
    }),
  );

export type StartProspectingFromEngagementTaskRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifiers: ReadonlyArray<EngagementIdentifier>;
  readonly TaskName: TaskName;
  readonly ClientToken: ClientToken;
};

export const ProspectingTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskId: ProspectingTaskIdentifier,
    TaskArn: ProspectingTaskArn,
    TaskName: TaskName,
    StartTime: Schema_String.annotate({ format: "date-time" }),
    EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    TotalEngagementCount: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(isInt()),
    CompletedEngagementCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    FailedEngagementCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
  }).annotate({ identifier: "ProspectingTaskSummary" }),
);

export type ProspectingTaskSummary = {
  readonly TaskId: ProspectingTaskIdentifier;
  readonly TaskArn: ProspectingTaskArn;
  readonly TaskName: TaskName;
  readonly StartTime: typeof Schema_String.Type;
  readonly EndTime?: typeof Schema_String.Type;
  readonly TotalEngagementCount: typeof Schema_Number.Type;
  readonly CompletedEngagementCount: typeof Schema_Number.Type;
  readonly FailedEngagementCount: typeof Schema_Number.Type;
};

export const GetResourceSnapshotJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      Id: optionalKey(ResourceSnapshotJobIdentifier),
      Arn: optionalKey(ResourceSnapshotJobArn),
      EngagementId: optionalKey(EngagementIdentifier),
      ResourceType: optionalKey(ResourceType),
      ResourceId: optionalKey(ResourceIdentifier),
      ResourceArn: optionalKey(ResourceArn),
      ResourceSnapshotTemplateName: optionalKey(ResourceTemplateName),
      CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Status: optionalKey(ResourceSnapshotJobStatus),
      LastSuccessfulExecutionDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastFailure: optionalKey(Schema_String),
    }),
);

export type GetResourceSnapshotJobResponse = {
  readonly Catalog: CatalogIdentifier;
  readonly Id?: ResourceSnapshotJobIdentifier;
  readonly Arn?: ResourceSnapshotJobArn;
  readonly EngagementId?: EngagementIdentifier;
  readonly ResourceType?: ResourceType;
  readonly ResourceId?: ResourceIdentifier;
  readonly ResourceArn?: ResourceArn;
  readonly ResourceSnapshotTemplateName?: ResourceTemplateName;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly Status?: ResourceSnapshotJobStatus;
  readonly LastSuccessfulExecutionDate?: typeof Schema_String.Type;
  readonly LastFailure?: typeof Schema_String.Type;
};

export const ResourceSnapshotJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceSnapshotJobIdentifier),
    Arn: optionalKey(ResourceSnapshotJobArn),
    EngagementId: optionalKey(EngagementIdentifier),
    Status: optionalKey(ResourceSnapshotJobStatus),
  }).annotate({ identifier: "ResourceSnapshotJobSummary" }),
);

export type ResourceSnapshotJobSummary = {
  readonly Id?: ResourceSnapshotJobIdentifier;
  readonly Arn?: ResourceSnapshotJobArn;
  readonly EngagementId?: EngagementIdentifier;
  readonly Status?: ResourceSnapshotJobStatus;
};

export const GetSellingSystemSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      ResourceSnapshotJobRoleArn: optionalKey(ResourceSnapshotJobRoleArn),
    }),
  );

export type GetSellingSystemSettingsResponse = {
  readonly Catalog: CatalogIdentifier;
  readonly ResourceSnapshotJobRoleArn?: ResourceSnapshotJobRoleArn;
};

export const PutSellingSystemSettingsResponse =
  GetSellingSystemSettingsResponse;

export type PutSellingSystemSettingsResponse = {
  readonly Catalog: CatalogIdentifier;
  readonly ResourceSnapshotJobRoleArn?: ResourceSnapshotJobRoleArn;
};

export const ListCustomerAccountBulkJobResultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      Identifier: BulkJobArnOrIdentifier,
      Status: optionalKey(BulkRecordStatus),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListCustomerAccountBulkJobResultsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: BulkJobArnOrIdentifier;
  readonly Status?: BulkRecordStatus;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListOpportunityBulkJobResultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      JobId: BulkJobId,
      Status: optionalKey(BulkRecordStatus),
    }),
  );

export type ListOpportunityBulkJobResultsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly JobId: BulkJobId;
  readonly Status?: BulkRecordStatus;
};

export const BulkJobResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestId: Schema_String,
    Status: BulkRecordStatus,
    ResourceIdentifier: optionalKey(Schema_String),
    ErrorCode: optionalKey(Schema_String),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "BulkJobResult" }),
);

export type BulkJobResult = {
  readonly RequestId: typeof Schema_String.Type;
  readonly Status: BulkRecordStatus;
  readonly ResourceIdentifier?: typeof Schema_String.Type;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceArn: TaggableResourceArn;
};

export const PutSellingSystemSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      ResourceSnapshotJobRoleIdentifier: optionalKey(
        ResourceSnapshotJobRoleIdentifier,
      ),
    }),
);

export type PutSellingSystemSettingsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ResourceSnapshotJobRoleIdentifier?: ResourceSnapshotJobRoleIdentifier;
};

export const StartCustomerAccountBulkJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      FileUri: FileUri,
    }),
  );

export type StartCustomerAccountBulkJobRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ClientToken: ClientToken;
  readonly FileUri: FileUri;
};

export const StartOpportunityBulkJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      FileURI: FileUri,
      FileFormat: BulkFileFormat,
    }),
);

export type StartOpportunityBulkJobRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ClientToken: ClientToken;
  readonly FileURI: FileUri;
  readonly FileFormat: BulkFileFormat;
};

export const StartEngagementByAcceptingInvitationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskId: optionalKey(TaskIdentifier),
      TaskArn: optionalKey(TaskArn),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TaskStatus: optionalKey(TaskStatus),
      Message: optionalKey(Schema_String),
      ReasonCode: optionalKey(ReasonCode),
      OpportunityId: optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: optionalKey(ResourceSnapshotJobIdentifier),
      EngagementInvitationId: optionalKey(EngagementInvitationIdentifier),
    }),
  );

export type StartEngagementByAcceptingInvitationTaskResponse = {
  readonly TaskId?: TaskIdentifier;
  readonly TaskArn?: TaskArn;
  readonly StartTime?: typeof Schema_String.Type;
  readonly TaskStatus?: TaskStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly ReasonCode?: ReasonCode;
  readonly OpportunityId?: OpportunityIdentifier;
  readonly ResourceSnapshotJobId?: ResourceSnapshotJobIdentifier;
  readonly EngagementInvitationId?: EngagementInvitationIdentifier;
};

export const StartEngagementFromOpportunityTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskId: optionalKey(TaskIdentifier),
      TaskArn: optionalKey(TaskArn),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TaskStatus: optionalKey(TaskStatus),
      Message: optionalKey(Schema_String),
      ReasonCode: optionalKey(ReasonCode),
      OpportunityId: optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: optionalKey(ResourceSnapshotJobIdentifier),
      EngagementId: optionalKey(EngagementIdentifier),
      EngagementInvitationId: optionalKey(EngagementInvitationIdentifier),
    }),
  );

export type StartEngagementFromOpportunityTaskResponse = {
  readonly TaskId?: TaskIdentifier;
  readonly TaskArn?: TaskArn;
  readonly StartTime?: typeof Schema_String.Type;
  readonly TaskStatus?: TaskStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly ReasonCode?: ReasonCode;
  readonly OpportunityId?: OpportunityIdentifier;
  readonly ResourceSnapshotJobId?: ResourceSnapshotJobIdentifier;
  readonly EngagementId?: EngagementIdentifier;
  readonly EngagementInvitationId?: EngagementInvitationIdentifier;
};

export const StartOpportunityFromEngagementTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskId: optionalKey(TaskIdentifier),
      TaskArn: optionalKey(TaskArn),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TaskStatus: optionalKey(TaskStatus),
      Message: optionalKey(Schema_String),
      ReasonCode: optionalKey(ReasonCode),
      OpportunityId: optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: optionalKey(ResourceSnapshotJobIdentifier),
      EngagementId: optionalKey(EngagementIdentifier),
      ContextId: optionalKey(ContextIdentifier),
    }),
  );

export type StartOpportunityFromEngagementTaskResponse = {
  readonly TaskId?: TaskIdentifier;
  readonly TaskArn?: TaskArn;
  readonly StartTime?: typeof Schema_String.Type;
  readonly TaskStatus?: TaskStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly ReasonCode?: ReasonCode;
  readonly OpportunityId?: OpportunityIdentifier;
  readonly ResourceSnapshotJobId?: ResourceSnapshotJobIdentifier;
  readonly EngagementId?: EngagementIdentifier;
  readonly ContextId?: ContextIdentifier;
};

export const ListEngagementByAcceptingInvitationTaskSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskId: optionalKey(TaskIdentifier),
      TaskArn: optionalKey(TaskArn),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TaskStatus: optionalKey(TaskStatus),
      Message: optionalKey(Schema_String),
      ReasonCode: optionalKey(ReasonCode),
      OpportunityId: optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: optionalKey(ResourceSnapshotJobIdentifier),
      EngagementInvitationId: optionalKey(EngagementInvitationIdentifier),
    }).annotate({
      identifier: "ListEngagementByAcceptingInvitationTaskSummary",
    }),
  );

export type ListEngagementByAcceptingInvitationTaskSummary = {
  readonly TaskId?: TaskIdentifier;
  readonly TaskArn?: TaskArn;
  readonly StartTime?: typeof Schema_String.Type;
  readonly TaskStatus?: TaskStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly ReasonCode?: ReasonCode;
  readonly OpportunityId?: OpportunityIdentifier;
  readonly ResourceSnapshotJobId?: ResourceSnapshotJobIdentifier;
  readonly EngagementInvitationId?: EngagementInvitationIdentifier;
};

export const ListEngagementFromOpportunityTaskSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskId: optionalKey(TaskIdentifier),
      TaskArn: optionalKey(TaskArn),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TaskStatus: optionalKey(TaskStatus),
      Message: optionalKey(Schema_String),
      ReasonCode: optionalKey(ReasonCode),
      OpportunityId: optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: optionalKey(ResourceSnapshotJobIdentifier),
      EngagementId: optionalKey(EngagementIdentifier),
      EngagementInvitationId: optionalKey(EngagementInvitationIdentifier),
    }).annotate({ identifier: "ListEngagementFromOpportunityTaskSummary" }),
  );

export type ListEngagementFromOpportunityTaskSummary = {
  readonly TaskId?: TaskIdentifier;
  readonly TaskArn?: TaskArn;
  readonly StartTime?: typeof Schema_String.Type;
  readonly TaskStatus?: TaskStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly ReasonCode?: ReasonCode;
  readonly OpportunityId?: OpportunityIdentifier;
  readonly ResourceSnapshotJobId?: ResourceSnapshotJobIdentifier;
  readonly EngagementId?: EngagementIdentifier;
  readonly EngagementInvitationId?: EngagementInvitationIdentifier;
};

export const ListOpportunityFromEngagementTaskSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskId: optionalKey(TaskIdentifier),
      TaskArn: optionalKey(TaskArn),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TaskStatus: optionalKey(TaskStatus),
      Message: optionalKey(Schema_String),
      ReasonCode: optionalKey(ReasonCode),
      OpportunityId: optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: optionalKey(ResourceSnapshotJobIdentifier),
      EngagementId: optionalKey(EngagementIdentifier),
      ContextId: optionalKey(ContextIdentifier),
    }).annotate({ identifier: "ListOpportunityFromEngagementTaskSummary" }),
  );

export type ListOpportunityFromEngagementTaskSummary = {
  readonly TaskId?: TaskIdentifier;
  readonly TaskArn?: TaskArn;
  readonly StartTime?: typeof Schema_String.Type;
  readonly TaskStatus?: TaskStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly ReasonCode?: ReasonCode;
  readonly OpportunityId?: OpportunityIdentifier;
  readonly ResourceSnapshotJobId?: ResourceSnapshotJobIdentifier;
  readonly EngagementId?: EngagementIdentifier;
  readonly ContextId?: ContextIdentifier;
};

export const StartProspectingFromEngagementTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identifiers: Schema_Array(EngagementIdentifier).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      TaskName: TaskName,
      Message: optionalKey(Schema_String),
      ReasonCode: optionalKey(Schema_String),
      StartTime: Schema_String.annotate({ format: "date-time" }),
      TaskId: optionalKey(ProspectingTaskIdentifier),
      TaskArn: optionalKey(ProspectingTaskArn),
      TaskStatus: ProspectingTaskStatus,
    }),
  );

export type StartProspectingFromEngagementTaskResponse = {
  readonly Identifiers: ReadonlyArray<EngagementIdentifier>;
  readonly TaskName: TaskName;
  readonly Message?: typeof Schema_String.Type;
  readonly ReasonCode?: typeof Schema_String.Type;
  readonly StartTime: typeof Schema_String.Type;
  readonly TaskId?: ProspectingTaskIdentifier;
  readonly TaskArn?: ProspectingTaskArn;
  readonly TaskStatus: ProspectingTaskStatus;
};

export const EngagementProspectingResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EngagementIdentifier: EngagementIdentifier,
      EngagementContextId: optionalKey(Schema_String.check(schemaPattern_30)),
      Status: ProspectingTaskStatus,
      ReasonCode: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "EngagementProspectingResult" }),
);

export type EngagementProspectingResult = {
  readonly EngagementIdentifier: EngagementIdentifier;
  readonly EngagementContextId?: typeof Schema_String.Type;
  readonly Status: ProspectingTaskStatus;
  readonly ReasonCode?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: TaggableResourceArn;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const ValidationExceptionError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FieldName: optionalKey(Schema_String),
    Message: Schema_String,
    Code: ValidationExceptionErrorCode,
  }).annotate({ identifier: "ValidationExceptionError" }),
);

export type ValidationExceptionError = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
  readonly Code: ValidationExceptionErrorCode;
};

export const AssigneeContact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Email: Email,
    FirstName: Name,
    LastName: Name,
    Phone: optionalKey(PhoneNumber),
    BusinessTitle: JobTitle,
  }).annotate({ identifier: "AssigneeContact" }),
);

export type AssigneeContact = {
  readonly Email: Email;
  readonly FirstName: Name;
  readonly LastName: Name;
  readonly Phone?: PhoneNumber;
  readonly BusinessTitle: JobTitle;
};

export const Contact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Email: optionalKey(Email),
    FirstName: optionalKey(Name),
    LastName: optionalKey(Name),
    BusinessTitle: optionalKey(JobTitle),
    Phone: optionalKey(PhoneNumber),
  }).annotate({ identifier: "Contact" }),
);

export type Contact = {
  readonly Email?: Email;
  readonly FirstName?: Name;
  readonly LastName?: Name;
  readonly BusinessTitle?: JobTitle;
  readonly Phone?: PhoneNumber;
};

export const OpportunitySearchTeamMember = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirstName: optionalKey(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_43),
      ),
      LastName: optionalKey(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_43),
      ),
      BusinessTitle: optionalKey(JobTitle),
    }).annotate({ identifier: "OpportunitySearchTeamMember" }),
);

export type OpportunitySearchTeamMember = {
  readonly FirstName?: typeof Schema_String.Type;
  readonly LastName?: typeof Schema_String.Type;
  readonly BusinessTitle?: JobTitle;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const Marketing = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CampaignName: optionalKey(Schema_String),
    Source: optionalKey(MarketingSource),
    UseCases: optionalKey(Schema_Array(Schema_String)),
    Channels: optionalKey(Schema_Array(Channel)),
    AwsFundingUsed: optionalKey(AwsFundingUsed),
  }).annotate({ identifier: "Marketing" }),
);

export type Marketing = {
  readonly CampaignName?: typeof Schema_String.Type;
  readonly Source?: MarketingSource;
  readonly UseCases?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Channels?: ReadonlyArray<Channel>;
  readonly AwsFundingUsed?: AwsFundingUsed;
};

export const TargetCloseDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AfterTargetCloseDate: optionalKey(DateShape),
    BeforeTargetCloseDate: optionalKey(DateShape),
  }).annotate({ identifier: "TargetCloseDateFilter" }),
);

export type TargetCloseDateFilter = {
  readonly AfterTargetCloseDate?: DateShape;
  readonly BeforeTargetCloseDate?: DateShape;
};

export const OpportunitySearchLifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReviewStatus: optionalKey(ReviewStatus),
    Stage: optionalKey(Stage),
    NextSteps: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
    TargetCloseDate: optionalKey(DateShape),
  }).annotate({ identifier: "OpportunitySearchLifeCycle" }),
);

export type OpportunitySearchLifeCycle = {
  readonly ReviewStatus?: ReviewStatus;
  readonly Stage?: Stage;
  readonly NextSteps?: typeof Schema_String.Type;
  readonly TargetCloseDate?: DateShape;
};

export const LifeCycleForView = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetCloseDate: optionalKey(DateShape),
    ReviewStatus: optionalKey(ReviewStatus),
    Stage: optionalKey(Stage),
    NextSteps: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
  }).annotate({ identifier: "LifeCycleForView" }),
);

export type LifeCycleForView = {
  readonly TargetCloseDate?: DateShape;
  readonly ReviewStatus?: ReviewStatus;
  readonly Stage?: Stage;
  readonly NextSteps?: typeof Schema_String.Type;
};

export const LifeCycleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Stage: optionalKey(Stage),
    ClosedLostReason: optionalKey(ClosedLostReason),
    NextSteps: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
    TargetCloseDate: optionalKey(DateShape),
    ReviewStatus: optionalKey(ReviewStatus),
    ReviewComments: optionalKey(Schema_String),
    ReviewStatusReason: optionalKey(Schema_String),
  }).annotate({ identifier: "LifeCycleSummary" }),
);

export type LifeCycleSummary = {
  readonly Stage?: Stage;
  readonly ClosedLostReason?: ClosedLostReason;
  readonly NextSteps?: typeof Schema_String.Type;
  readonly TargetCloseDate?: DateShape;
  readonly ReviewStatus?: ReviewStatus;
  readonly ReviewComments?: typeof Schema_String.Type;
  readonly ReviewStatusReason?: typeof Schema_String.Type;
};

export const LifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Stage: optionalKey(Stage),
    ClosedLostReason: optionalKey(ClosedLostReason),
    NextSteps: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
    TargetCloseDate: optionalKey(DateShape),
    ReviewStatus: optionalKey(ReviewStatus),
    ReviewComments: optionalKey(Schema_String),
    ReviewStatusReason: optionalKey(Schema_String),
    NextStepsHistory: optionalKey(
      Schema_Array(NextStepsHistory).check(isMaxLength(50)),
    ),
  }).annotate({ identifier: "LifeCycle" }),
);

export type LifeCycle = {
  readonly Stage?: Stage;
  readonly ClosedLostReason?: ClosedLostReason;
  readonly NextSteps?: typeof Schema_String.Type;
  readonly TargetCloseDate?: DateShape;
  readonly ReviewStatus?: ReviewStatus;
  readonly ReviewComments?: typeof Schema_String.Type;
  readonly ReviewStatusReason?: typeof Schema_String.Type;
  readonly NextStepsHistory?: ReadonlyArray<NextStepsHistory>;
};

export const AwsOpportunityLifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetCloseDate: optionalKey(DateShape),
    ClosedLostReason: optionalKey(AwsClosedLostReason),
    Stage: optionalKey(AwsOpportunityStage),
    NextSteps: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
    NextStepsHistory: optionalKey(
      Schema_Array(ProfileNextStepsHistory).check(isMaxLength(50)),
    ),
  }).annotate({ identifier: "AwsOpportunityLifeCycle" }),
);

export type AwsOpportunityLifeCycle = {
  readonly TargetCloseDate?: DateShape;
  readonly ClosedLostReason?: AwsClosedLostReason;
  readonly Stage?: AwsOpportunityStage;
  readonly NextSteps?: typeof Schema_String.Type;
  readonly NextStepsHistory?: ReadonlyArray<ProfileNextStepsHistory>;
};

export const AwsTeamMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Email: optionalKey(Email),
    FirstName: optionalKey(Name),
    LastName: optionalKey(Name),
    BusinessTitle: optionalKey(AwsMemberBusinessTitle),
  }).annotate({ identifier: "AwsTeamMember" }),
);

export type AwsTeamMember = {
  readonly Email?: Email;
  readonly FirstName?: Name;
  readonly LastName?: Name;
  readonly BusinessTitle?: AwsMemberBusinessTitle;
};

export const AwsOpportunityRelatedEntities = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsProducts: optionalKey(Schema_Array(Schema_String)),
      Solutions: optionalKey(Schema_Array(SolutionIdentifier)),
      AwsMarketplaceSolutions: optionalKey(
        Schema_Array(AwsMarketplaceSolutionIdentifier),
      ),
      AwsMarketplaceProducts: optionalKey(
        Schema_Array(AwsMarketplaceProductArn),
      ),
    }).annotate({ identifier: "AwsOpportunityRelatedEntities" }),
);

export type AwsOpportunityRelatedEntities = {
  readonly AwsProducts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Solutions?: ReadonlyArray<SolutionIdentifier>;
  readonly AwsMarketplaceSolutions?: ReadonlyArray<AwsMarketplaceSolutionIdentifier>;
  readonly AwsMarketplaceProducts?: ReadonlyArray<AwsMarketplaceProductArn>;
};

export const AwsEnrichment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Customer: optionalKey(AwsEnrichmentCustomer),
    Insights: optionalKey(AwsEnrichmentInsights),
  }).annotate({ identifier: "AwsEnrichment" }),
);

export type AwsEnrichment = {
  readonly Customer?: AwsEnrichmentCustomer;
  readonly Insights?: AwsEnrichmentInsights;
};

export const AggregationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupBy: Schema_Array(AggregatableField).check(
      isMinLength(1),
      isMaxLength(1),
    ),
  }).annotate({ identifier: "AggregationRequest" }),
);

export type AggregationRequest = {
  readonly GroupBy: ReadonlyArray<AggregatableField>;
};

export const AggregationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupBy: Schema_Array(AggregatableField).check(
      isMinLength(1),
      isMaxLength(2),
    ),
    Buckets: Schema_Array(Bucket).check(isMinLength(0), isMaxLength(100)),
    OtherCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
  }).annotate({ identifier: "AggregationResult" }),
);

export type AggregationResult = {
  readonly GroupBy: ReadonlyArray<AggregatableField>;
  readonly Buckets: ReadonlyArray<Bucket>;
  readonly OtherCount: typeof Schema_Number.Type;
};

export const EngagementMemberSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompanyName: optionalKey(MemberCompanyName),
    WebsiteUrl: optionalKey(Schema_String),
  }).annotate({ identifier: "EngagementMemberSummary" }),
);

export type EngagementMemberSummary = {
  readonly CompanyName?: MemberCompanyName;
  readonly WebsiteUrl?: typeof Schema_String.Type;
};

export const EngagementMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompanyName: optionalKey(MemberCompanyName),
    WebsiteUrl: optionalKey(Schema_String),
    AccountId: optionalKey(AwsAccount),
  }).annotate({ identifier: "EngagementMember" }),
);

export type EngagementMember = {
  readonly CompanyName?: MemberCompanyName;
  readonly WebsiteUrl?: typeof Schema_String.Type;
  readonly AccountId?: AwsAccount;
};

export const RelatedEntityIdentifiers = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AwsMarketplaceOffers: optionalKey(
      Schema_Array(AwsMarketplaceOfferIdentifier),
    ),
    AwsMarketplaceOfferSets: optionalKey(
      Schema_Array(AwsMarketplaceOfferSetIdentifier),
    ),
    Solutions: optionalKey(Schema_Array(SolutionIdentifier)),
    AwsProducts: optionalKey(Schema_Array(Schema_String)),
    AwsMarketplaceSolutions: optionalKey(
      Schema_Array(AwsMarketplaceSolutionIdentifier),
    ),
    AwsMarketplaceProducts: optionalKey(Schema_Array(AwsMarketplaceProductArn)),
  }).annotate({ identifier: "RelatedEntityIdentifiers" }),
);

export type RelatedEntityIdentifiers = {
  readonly AwsMarketplaceOffers?: ReadonlyArray<AwsMarketplaceOfferIdentifier>;
  readonly AwsMarketplaceOfferSets?: ReadonlyArray<AwsMarketplaceOfferSetIdentifier>;
  readonly Solutions?: ReadonlyArray<SolutionIdentifier>;
  readonly AwsProducts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AwsMarketplaceSolutions?: ReadonlyArray<AwsMarketplaceSolutionIdentifier>;
  readonly AwsMarketplaceProducts?: ReadonlyArray<AwsMarketplaceProductArn>;
};

export const OpportunitySearchRelatedEntityIdentifiers =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsMarketplaceOffers: optionalKey(
        Schema_Array(AwsMarketplaceOfferIdentifier),
      ),
      AwsMarketplaceOfferSets: optionalKey(
        Schema_Array(AwsMarketplaceOfferSetIdentifier),
      ),
      AwsMarketplaceSolutions: optionalKey(
        Schema_Array(AwsMarketplaceSolutionIdentifier),
      ),
      Solutions: optionalKey(Schema_Array(SolutionIdentifier)),
    }).annotate({ identifier: "OpportunitySearchRelatedEntityIdentifiers" }),
  );

export type OpportunitySearchRelatedEntityIdentifiers = {
  readonly AwsMarketplaceOffers?: ReadonlyArray<AwsMarketplaceOfferIdentifier>;
  readonly AwsMarketplaceOfferSets?: ReadonlyArray<AwsMarketplaceOfferSetIdentifier>;
  readonly AwsMarketplaceSolutions?: ReadonlyArray<AwsMarketplaceSolutionIdentifier>;
  readonly Solutions?: ReadonlyArray<SolutionIdentifier>;
};

export const ListTasksSortBase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortOrder: SortOrder,
    SortBy: ListTasksSortName,
  }).annotate({ identifier: "ListTasksSortBase" }),
);

export type ListTasksSortBase = {
  readonly SortOrder: SortOrder;
  readonly SortBy: ListTasksSortName;
};

export const EngagementGroupSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: EngagementGroupSortName,
    SortOrder: SortOrder,
  }).annotate({ identifier: "EngagementGroupSort" }),
);

export type EngagementGroupSort = {
  readonly SortBy: EngagementGroupSortName;
  readonly SortOrder: SortOrder;
};

export const EngagementGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: GroupId,
    Arn: optionalKey(EngagementGroupArn),
    Catalog: optionalKey(CatalogIdentifier),
    Name: optionalKey(EngagementGroupName),
    Description: optionalKey(EngagementGroupDescription),
    Count: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ReadinessLevel: optionalKey(ReadinessLevel),
    UpdatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "EngagementGroupSummary" }),
);

export type EngagementGroupSummary = {
  readonly Id: GroupId;
  readonly Arn?: EngagementGroupArn;
  readonly Catalog?: CatalogIdentifier;
  readonly Name?: EngagementGroupName;
  readonly Description?: EngagementGroupDescription;
  readonly Count?: typeof Schema_Number.Type;
  readonly ReadinessLevel?: ReadinessLevel;
  readonly UpdatedAt?: typeof Schema_String.Type;
};

export const OpportunityEngagementInvitationSort =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SortOrder: SortOrder,
      SortBy: OpportunityEngagementInvitationSortName,
    }).annotate({ identifier: "OpportunityEngagementInvitationSort" }),
  );

export type OpportunityEngagementInvitationSort = {
  readonly SortOrder: SortOrder;
  readonly SortBy: OpportunityEngagementInvitationSortName;
};

export const EngagementSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortOrder: SortOrder,
    SortBy: EngagementSortName,
  }).annotate({ identifier: "EngagementSort" }),
);

export type EngagementSort = {
  readonly SortOrder: SortOrder;
  readonly SortBy: EngagementSortName;
};

export const OpportunitySort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortOrder: SortOrder,
    SortBy: OpportunitySortName,
  }).annotate({ identifier: "OpportunitySort" }),
);

export type OpportunitySort = {
  readonly SortOrder: SortOrder;
  readonly SortBy: OpportunitySortName;
};

export const OpportunityBulkJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: BulkJobId,
    Status: BulkJobStatus,
    TotalRecords: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ProcessedRecords: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    SuccessCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    FailureCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    StartedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    CompletedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    FailureReason: optionalKey(Schema_String),
    FileName: optionalKey(BulkFileName),
    OperationType: optionalKey(BulkOperationType),
  }).annotate({ identifier: "OpportunityBulkJobSummary" }),
);

export type OpportunityBulkJobSummary = {
  readonly JobId: BulkJobId;
  readonly Status: BulkJobStatus;
  readonly TotalRecords: typeof Schema_Number.Type;
  readonly ProcessedRecords: typeof Schema_Number.Type;
  readonly SuccessCount: typeof Schema_Number.Type;
  readonly FailureCount: typeof Schema_Number.Type;
  readonly CreatedAt: typeof Schema_String.Type;
  readonly StartedAt?: typeof Schema_String.Type;
  readonly CompletedAt?: typeof Schema_String.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly FileName?: BulkFileName;
  readonly OperationType?: BulkOperationType;
};

export const ProspectingFromEngagementTaskSort =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SortOrder: SortOrder,
      SortBy: ProspectingFromEngagementTaskSortName,
    }).annotate({ identifier: "ProspectingFromEngagementTaskSort" }),
  );

export type ProspectingFromEngagementTaskSort = {
  readonly SortOrder: SortOrder;
  readonly SortBy: ProspectingFromEngagementTaskSortName;
};

export const SortObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(SortBy),
    SortOrder: optionalKey(SortOrder),
  }).annotate({ identifier: "SortObject" }),
);

export type SortObject = {
  readonly SortBy?: SortBy;
  readonly SortOrder?: SortOrder;
};

export const ResourceSnapshotSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(ResourceSnapshotArn),
    Revision: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ResourceType: optionalKey(ResourceType),
    ResourceId: optionalKey(ResourceIdentifier),
    ResourceSnapshotTemplateName: optionalKey(ResourceTemplateName),
    CreatedBy: optionalKey(AwsAccount),
  }).annotate({ identifier: "ResourceSnapshotSummary" }),
);

export type ResourceSnapshotSummary = {
  readonly Arn?: ResourceSnapshotArn;
  readonly Revision?: typeof Schema_Number.Type;
  readonly ResourceType?: ResourceType;
  readonly ResourceId?: ResourceIdentifier;
  readonly ResourceSnapshotTemplateName?: ResourceTemplateName;
  readonly CreatedBy?: AwsAccount;
};

export const SolutionSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortOrder: SortOrder,
    SortBy: SolutionSortName,
  }).annotate({ identifier: "SolutionSort" }),
);

export type SolutionSort = {
  readonly SortOrder: SortOrder;
  readonly SortBy: SolutionSortName;
};

export const SolutionBase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    Id: SolutionIdentifier,
    Arn: optionalKey(SolutionArn),
    Name: Schema_String,
    Status: SolutionStatus,
    Category: Schema_String,
    CreatedDate: Schema_String.annotate({ format: "date-time" }),
    AwsMarketplaceSolutionArn: optionalKey(AwsMarketplaceSolutionArn),
  }).annotate({ identifier: "SolutionBase" }),
);

export type SolutionBase = {
  readonly Catalog: CatalogIdentifier;
  readonly Id: SolutionIdentifier;
  readonly Arn?: SolutionArn;
  readonly Name: typeof Schema_String.Type;
  readonly Status: SolutionStatus;
  readonly Category: typeof Schema_String.Type;
  readonly CreatedDate: typeof Schema_String.Type;
  readonly AwsMarketplaceSolutionArn?: AwsMarketplaceSolutionArn;
};

export const CustomerAccountSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: SortableField,
    SortOrder: SortOrder,
  }).annotate({ identifier: "CustomerAccountSort" }),
);

export type CustomerAccountSort = {
  readonly SortBy: SortableField;
  readonly SortOrder: SortOrder;
};

export const EngagementSearchSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: EngagementSearchSortName,
    SortOrder: SortOrder,
  }).annotate({ identifier: "EngagementSearchSort" }),
);

export type EngagementSearchSort = {
  readonly SortBy: EngagementSearchSortName;
  readonly SortOrder: SortOrder;
};

export const OpportunitySearchSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: OpportunitySearchSortName,
    SortOrder: SortOrder,
  }).annotate({ identifier: "OpportunitySearchSort" }),
);

export type OpportunitySearchSort = {
  readonly SortBy: OpportunitySearchSortName;
  readonly SortOrder: SortOrder;
};

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    City: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
    PostalCode: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_47),
    ),
    StateOrRegion: optionalKey(Schema_String.annotate({ format: "password" })),
    CountryCode: optionalKey(CountryCode),
    StreetAddress: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
  }).annotate({ identifier: "Address" }),
);

export type Address = {
  readonly City?: typeof Schema_String.Type;
  readonly PostalCode?: typeof Schema_String.Type;
  readonly StateOrRegion?: typeof Schema_String.Type;
  readonly CountryCode?: CountryCode;
  readonly StreetAddress?: typeof Schema_String.Type;
};

export const AddressSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    City: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
    PostalCode: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_47),
    ),
    StateOrRegion: optionalKey(Schema_String.annotate({ format: "password" })),
    CountryCode: optionalKey(CountryCode),
  }).annotate({ identifier: "AddressSummary" }),
);

export type AddressSummary = {
  readonly City?: typeof Schema_String.Type;
  readonly PostalCode?: typeof Schema_String.Type;
  readonly StateOrRegion?: typeof Schema_String.Type;
  readonly CountryCode?: CountryCode;
};

export const OpportunitySearchAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CountryCode: optionalKey(CountryCode),
  }).annotate({ identifier: "OpportunitySearchAddress" }),
);

export type OpportunitySearchAddress = {
  readonly CountryCode?: CountryCode;
};

export const MonetaryValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Amount: Schema_String.check(schemaPattern_51),
    CurrencyCode: CurrencyCode,
  }).annotate({ identifier: "MonetaryValue" }),
);

export type MonetaryValue = {
  readonly Amount: typeof Schema_String.Type;
  readonly CurrencyCode: CurrencyCode;
};

export const ExpectedCustomerSpend = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Amount: optionalKey(
      Schema_String.annotate({ format: "password", default: "" }).check(
        schemaPattern_49,
      ),
    ),
    CurrencyCode: CurrencyCode,
    Frequency: PaymentFrequency,
    TargetCompany: Schema_String.check(schemaPattern_50),
    EstimationUrl: optionalKey(EstimationUrl),
  }).annotate({ identifier: "ExpectedCustomerSpend" }),
);

export type ExpectedCustomerSpend = {
  readonly Amount?: typeof Schema_String.Type;
  readonly CurrencyCode: CurrencyCode;
  readonly Frequency: PaymentFrequency;
  readonly TargetCompany: typeof Schema_String.Type;
  readonly EstimationUrl?: EstimationUrl;
};

export const ExpectedContractDuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Term: ExpectedContractDurationTerm,
    Value: Schema_String,
  }).annotate({ identifier: "ExpectedContractDuration" }),
);

export type ExpectedContractDuration = {
  readonly Term: ExpectedContractDurationTerm;
  readonly Value: typeof Schema_String.Type;
};

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: Schema_String,
    Details: Schema_String,
    Attributes: optionalKey(RecommendationAttributeMap),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = {
  readonly Type: typeof Schema_String.Type;
  readonly Details: typeof Schema_String.Type;
  readonly Attributes?: RecommendationAttributeMap;
};

export const FilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: FilterableField,
    Value: FilterValue,
  }).annotate({ identifier: "FilterCondition" }),
);

export type FilterCondition = {
  readonly Key: FilterableField;
  readonly Value: FilterValue;
};

export const AccountReceiver = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Alias: optionalKey(Alias),
    AwsAccountId: AwsAccount,
  }).annotate({ identifier: "AccountReceiver" }),
);

export type AccountReceiver = {
  readonly Alias?: Alias;
  readonly AwsAccountId: AwsAccount;
};

export const AwsEnrichmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Customer: optionalKey(AwsEnrichmentCustomerSummary),
    Insights: optionalKey(AwsEnrichmentInsightsSummary),
  }).annotate({ identifier: "AwsEnrichmentSummary" }),
);

export type AwsEnrichmentSummary = {
  readonly Customer?: AwsEnrichmentCustomerSummary;
  readonly Insights?: AwsEnrichmentInsightsSummary;
};

export const EngagementCustomer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Industry: Industry,
    CompanyName: CompanyName,
    WebsiteUrl: CompanyWebsiteUrl,
    CountryCode: CountryCode,
  }).annotate({ identifier: "EngagementCustomer" }),
);

export type EngagementCustomer = {
  readonly Industry: Industry;
  readonly CompanyName: CompanyName;
  readonly WebsiteUrl: CompanyWebsiteUrl;
  readonly CountryCode: CountryCode;
};

export const EngagementCustomerProjectDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Title: EngagementCustomerProjectTitle,
      BusinessProblem: EngagementCustomerBusinessProblem,
      TargetCompletionDate: Schema_String.check(schemaPattern_52),
    }).annotate({ identifier: "EngagementCustomerProjectDetails" }),
  );

export type EngagementCustomerProjectDetails = {
  readonly Title: EngagementCustomerProjectTitle;
  readonly BusinessProblem: EngagementCustomerBusinessProblem;
  readonly TargetCompletionDate: typeof Schema_String.Type;
};

export const LeadInvitationCustomer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Industry: optionalKey(LeadIndustry),
    CompanyName: CompanyName,
    WebsiteUrl: optionalKey(LeadWebsiteUrl),
    CountryCode: optionalKey(
      Schema_String.annotate({ format: "password", default: "" }).check(
        isMaxCodePoints(10),
      ),
    ),
    AwsMaturity: optionalKey(AwsMaturity),
    MarketSegment: optionalKey(LeadMarketSegment),
  }).annotate({ identifier: "LeadInvitationCustomer" }),
);

export type LeadInvitationCustomer = {
  readonly Industry?: LeadIndustry;
  readonly CompanyName: CompanyName;
  readonly WebsiteUrl?: LeadWebsiteUrl;
  readonly CountryCode?: typeof Schema_String.Type;
  readonly AwsMaturity?: AwsMaturity;
  readonly MarketSegment?: LeadMarketSegment;
};

export const LeadInvitationInteraction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceType: optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_8),
    ),
    SourceId: optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_8),
    ),
    SourceName: optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_8),
    ),
    Usecase: optionalKey(EngagementUseCase),
    ContactBusinessTitle: JobTitle,
  }).annotate({ identifier: "LeadInvitationInteraction" }),
);

export type LeadInvitationInteraction = {
  readonly SourceType?: typeof Schema_String.Type;
  readonly SourceId?: typeof Schema_String.Type;
  readonly SourceName?: typeof Schema_String.Type;
  readonly Usecase?: EngagementUseCase;
  readonly ContactBusinessTitle: JobTitle;
};

export const AccountCustomer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Industry: optionalKey(LeadIndustry),
    CompanyName: CompanyName,
    WebsiteUrl: optionalKey(AccountWebsiteUrl),
    CountryCode: optionalKey(CountryCode),
  }).annotate({ identifier: "AccountCustomer" }),
);

export type AccountCustomer = {
  readonly Industry?: LeadIndustry;
  readonly CompanyName: CompanyName;
  readonly WebsiteUrl?: AccountWebsiteUrl;
  readonly CountryCode?: CountryCode;
};

export const AmountMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MonetaryAmount).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AmountMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AmountMap = Readonly<
  Record<typeof Schema_String.Type, MonetaryAmount>
>;

export const AwsProductOptimization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: Schema_String,
    SavingsAmount: MonetaryAmount,
  }).annotate({ identifier: "AwsProductOptimization" }),
);

export type AwsProductOptimization = {
  readonly Description: typeof Schema_String.Type;
  readonly SavingsAmount: MonetaryAmount;
};

export const SenderContact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Email: SenderContactEmail,
    FirstName: optionalKey(Name),
    LastName: optionalKey(Name),
    BusinessTitle: optionalKey(JobTitle),
    Phone: optionalKey(PhoneNumber),
  }).annotate({ identifier: "SenderContact" }),
);

export type SenderContact = {
  readonly Email: SenderContactEmail;
  readonly FirstName?: Name;
  readonly LastName?: Name;
  readonly BusinessTitle?: JobTitle;
  readonly Phone?: PhoneNumber;
};

export const PreferredContactWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Window: optionalKey(ContactWindow),
    Timezone: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_57,
      ),
    ),
  }).annotate({ identifier: "PreferredContactWindow" }),
);

export type PreferredContactWindow = {
  readonly Window?: ContactWindow;
  readonly Timezone?: typeof Schema_String.Type;
};

export const ProspectingResultCustomer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountName: optionalKey(ProspectingAccountName),
    Geo: optionalKey(ProspectingGeo),
    Region: optionalKey(ProspectingRegion),
    SubRegion: optionalKey(ProspectingSubRegion),
    Country: optionalKey(CountryCode),
    Industry: optionalKey(Industry),
    SubIndustry: optionalKey(ProspectingSubIndustry),
    Segment: optionalKey(ProspectingSegment),
    CompanySize: optionalKey(ProspectingCompanySize),
    EligiblePrograms: optionalKey(Schema_Array(Schema_String)),
    PublicProfileSummary: optionalKey(ProspectingPublicProfileSummary),
  }).annotate({ identifier: "ProspectingResultCustomer" }),
);

export type ProspectingResultCustomer = {
  readonly AccountName?: ProspectingAccountName;
  readonly Geo?: ProspectingGeo;
  readonly Region?: ProspectingRegion;
  readonly SubRegion?: ProspectingSubRegion;
  readonly Country?: CountryCode;
  readonly Industry?: Industry;
  readonly SubIndustry?: ProspectingSubIndustry;
  readonly Segment?: ProspectingSegment;
  readonly CompanySize?: ProspectingCompanySize;
  readonly EligiblePrograms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly PublicProfileSummary?: ProspectingPublicProfileSummary;
};

export const ProspectingInsights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MarketplaceEngagementScore: optionalKey(EngagementScoreLevel),
    SolutionScore: optionalKey(Schema_String),
    SolutionCategory: optionalKey(Schema_String),
    SolutionSubCategory: optionalKey(Schema_String),
  }).annotate({ identifier: "ProspectingInsights" }),
);

export type ProspectingInsights = {
  readonly MarketplaceEngagementScore?: EngagementScoreLevel;
  readonly SolutionScore?: typeof Schema_String.Type;
  readonly SolutionCategory?: typeof Schema_String.Type;
  readonly SolutionSubCategory?: typeof Schema_String.Type;
};

export const EngagementSearchFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          StringValue: EngagementSearchStringValue,
        }).annotate({ title: "StringValue" }),
        Struct({
          StringListValue: Schema_Array(EngagementSearchStringValue).check(
            isMinLength(1),
            isMaxLength(20),
          ),
        }).annotate({ title: "StringListValue" }),
        Struct({
          LongValue: Schema_Number.annotate({ format: "int64" }).check(isInt()),
        }).annotate({ title: "LongValue" }),
        Struct({
          DateValue: Schema_String.annotate({ format: "date-time" }),
        }).annotate({ title: "DateValue" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "EngagementSearchFilterValue" }),
);

export type EngagementSearchFilterValue =
  | {
      readonly StringValue: EngagementSearchStringValue;
    }
  | {
      readonly StringListValue: ReadonlyArray<EngagementSearchStringValue>;
    }
  | {
      readonly LongValue: typeof Schema_Number.Type;
    }
  | {
      readonly DateValue: typeof Schema_String.Type;
    };

export const OpportunitySearchFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          StringValue: SearchFilterValue,
        }).annotate({ title: "StringValue" }),
        Struct({
          StringListValue: Schema_Array(SearchFilterValue).check(
            isMinLength(1),
            isMaxLength(20),
          ),
        }).annotate({ title: "StringListValue" }),
        Struct({
          LongValue: Schema_Number.annotate({ format: "int64" }).check(isInt()),
        }).annotate({ title: "LongValue" }),
        Struct({
          DoubleValue: Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
          ),
        }).annotate({ title: "DoubleValue" }),
        Struct({
          DateValue: Schema_String.annotate({ format: "date-time" }),
        }).annotate({ title: "DateValue" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "OpportunitySearchFilterValue" }),
);

export type OpportunitySearchFilterValue =
  | {
      readonly StringValue: SearchFilterValue;
    }
  | {
      readonly StringListValue: ReadonlyArray<SearchFilterValue>;
    }
  | {
      readonly LongValue: typeof Schema_Number.Type;
    }
  | {
      readonly DoubleValue: typeof Schema_Number.Type;
    }
  | {
      readonly DateValue: typeof Schema_String.Type;
    };

export const OpportunitySearchExpectedCustomerSpend =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Amount: optionalKey(Amount),
      CurrencyCode: CurrencyCode,
    }).annotate({ identifier: "OpportunitySearchExpectedCustomerSpend" }),
  );

export type OpportunitySearchExpectedCustomerSpend = {
  readonly Amount?: Amount;
  readonly CurrencyCode: CurrencyCode;
};

export const OpportunitySearchInsights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EngagementScore: optionalKey(SearchEngagementScore),
    OpportunityQuality: optionalKey(OpportunitySearchOpportunityQuality),
  }).annotate({ identifier: "OpportunitySearchInsights" }),
);

export type OpportunitySearchInsights = {
  readonly EngagementScore?: SearchEngagementScore;
  readonly OpportunityQuality?: OpportunitySearchOpportunityQuality;
};

export const LeadAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    City: optionalKey(Schema_String.check(isMaxCodePoints(255))),
    PostalCode: optionalKey(Schema_String.check(isMaxCodePoints(20))),
    StateOrRegion: optionalKey(Schema_String.check(isMaxCodePoints(255))),
    CountryCode: optionalKey(LeadCountryCode),
  }).annotate({ identifier: "LeadAddress" }),
);

export type LeadAddress = {
  readonly City?: typeof Schema_String.Type;
  readonly PostalCode?: typeof Schema_String.Type;
  readonly StateOrRegion?: typeof Schema_String.Type;
  readonly CountryCode?: LeadCountryCode;
};

export const LeadContact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BusinessTitle: LeadJobTitle,
    Email: LeadEmail,
    FirstName: Name,
    LastName: Name,
    Phone: optionalKey(LeadPhoneNumber),
  }).annotate({ identifier: "LeadContact" }),
);

export type LeadContact = {
  readonly BusinessTitle: LeadJobTitle;
  readonly Email: LeadEmail;
  readonly FirstName: Name;
  readonly LastName: Name;
  readonly Phone?: LeadPhoneNumber;
};

export const BestOutreachWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Day: DayOfWeek,
    StartTimeUtc: UtcTimeOfDay,
    EndTimeUtc: UtcTimeOfDay,
  }).annotate({ identifier: "BestOutreachWindow" }),
);

export type BestOutreachWindow = {
  readonly Day: DayOfWeek;
  readonly StartTimeUtc: UtcTimeOfDay;
  readonly EndTimeUtc: UtcTimeOfDay;
};

export const ListCustomerAccountBulkJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      Filter: optionalKey(CustomerAccountBulkJobFilter),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListCustomerAccountBulkJobsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Filter?: CustomerAccountBulkJobFilter;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListCustomerAccountBulkJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(CustomerAccountBulkJobSummary).check(
        isMaxLength(100),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListCustomerAccountBulkJobsResponse = {
  readonly items: ReadonlyArray<CustomerAccountBulkJobSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListEngagementResourceAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EngagementResourceAssociationSummaries: Schema_Array(
        EngagementResourceAssociationSummary,
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListEngagementResourceAssociationsResponse = {
  readonly EngagementResourceAssociationSummaries: ReadonlyArray<EngagementResourceAssociationSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListEngagementsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EngagementSummaryList: Schema_Array(EngagementSummary),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListEngagementsResponse = {
  readonly EngagementSummaryList: ReadonlyArray<EngagementSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListProspectingFromEngagementTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String.check(schemaPattern_4)),
      TaskSummaries: Schema_Array(ProspectingTaskSummary),
    }),
  );

export type ListProspectingFromEngagementTasksResponse = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly TaskSummaries: ReadonlyArray<ProspectingTaskSummary>;
};

export const ListResourceSnapshotJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceSnapshotJobSummaries: Schema_Array(ResourceSnapshotJobSummary),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListResourceSnapshotJobsResponse = {
  readonly ResourceSnapshotJobSummaries: ReadonlyArray<ResourceSnapshotJobSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListCustomerAccountBulkJobResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Results: Schema_Array(BulkJobResult),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListCustomerAccountBulkJobResultsResponse = {
  readonly Results: ReadonlyArray<BulkJobResult>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListOpportunityBulkJobResultsResponse =
  ListCustomerAccountBulkJobResultsResponse;

export type ListOpportunityBulkJobResultsResponse = {
  readonly Results: ReadonlyArray<BulkJobResult>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListEngagementByAcceptingInvitationTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskSummaries: optionalKey(
        Schema_Array(ListEngagementByAcceptingInvitationTaskSummary),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListEngagementByAcceptingInvitationTasksResponse = {
  readonly TaskSummaries?: ReadonlyArray<ListEngagementByAcceptingInvitationTaskSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListEngagementFromOpportunityTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskSummaries: optionalKey(
        Schema_Array(ListEngagementFromOpportunityTaskSummary),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListEngagementFromOpportunityTasksResponse = {
  readonly TaskSummaries?: ReadonlyArray<ListEngagementFromOpportunityTaskSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListOpportunityFromEngagementTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskSummaries: optionalKey(
        Schema_Array(ListOpportunityFromEngagementTaskSummary),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListOpportunityFromEngagementTasksResponse = {
  readonly TaskSummaries?: ReadonlyArray<ListOpportunityFromEngagementTaskSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetProspectingFromEngagementTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskId: ProspectingTaskIdentifier,
      TaskArn: ProspectingTaskArn,
      TaskName: TaskName,
      StartTime: Schema_String.annotate({ format: "date-time" }),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Engagements: Schema_Array(EngagementProspectingResult),
    }),
  );

export type GetProspectingFromEngagementTaskResponse = {
  readonly TaskId: ProspectingTaskIdentifier;
  readonly TaskArn: ProspectingTaskArn;
  readonly TaskName: TaskName;
  readonly StartTime: typeof Schema_String.Type;
  readonly EndTime?: typeof Schema_String.Type;
  readonly Engagements: ReadonlyArray<EngagementProspectingResult>;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: ValidationExceptionReason,
    ErrorList: optionalKey(Schema_Array(ValidationExceptionError)),
  }),
);

export type ValidationException = {
  readonly Message: typeof Schema_String.Type;
  readonly Reason: ValidationExceptionReason;
  readonly ErrorList?: ReadonlyArray<ValidationExceptionError>;
};

export const AssignOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    Identifier: OpportunityIdentifier,
    Assignee: AssigneeContact,
  }),
);

export type AssignOpportunityRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: OpportunityIdentifier;
  readonly Assignee: AssigneeContact;
};

export const AwsOpportunityCustomer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Contacts: optionalKey(Schema_Array(Contact)),
  }).annotate({ identifier: "AwsOpportunityCustomer" }),
);

export type AwsOpportunityCustomer = {
  readonly Contacts?: ReadonlyArray<Contact>;
};

export const CreateResourceSnapshotJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      EngagementIdentifier: EngagementIdentifier,
      ResourceType: ResourceType,
      ResourceIdentifier: ResourceIdentifier,
      ResourceSnapshotTemplateIdentifier: ResourceTemplateName,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
  );

export type CreateResourceSnapshotJobRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ClientToken: ClientToken;
  readonly EngagementIdentifier: EngagementIdentifier;
  readonly ResourceType: ResourceType;
  readonly ResourceIdentifier: ResourceIdentifier;
  readonly ResourceSnapshotTemplateIdentifier: ResourceTemplateName;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags: ReadonlyArray<Tag>;
};

export const StartEngagementByAcceptingInvitationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      Identifier: EngagementInvitationArnOrIdentifier,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
  );

export type StartEngagementByAcceptingInvitationTaskRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ClientToken: ClientToken;
  readonly Identifier: EngagementInvitationArnOrIdentifier;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const StartEngagementFromOpportunityTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      Identifier: OpportunityIdentifier,
      AwsSubmission: AwsSubmission,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
  );

export type StartEngagementFromOpportunityTaskRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ClientToken: ClientToken;
  readonly Identifier: OpportunityIdentifier;
  readonly AwsSubmission: AwsSubmission;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const StartOpportunityFromEngagementTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      Identifier: EngagementArnOrIdentifier,
      ContextIdentifier: ContextIdentifier,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
  );

export type StartOpportunityFromEngagementTaskRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ClientToken: ClientToken;
  readonly Identifier: EngagementArnOrIdentifier;
  readonly ContextIdentifier: ContextIdentifier;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: TaggableResourceArn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const GetCustomerAccountStatisticsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TotalCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      Aggregations: optionalKey(
        Schema_Array(AggregationResult).check(isMinLength(1), isMaxLength(10)),
      ),
    }),
  );

export type GetCustomerAccountStatisticsResponse = {
  readonly TotalCount: typeof Schema_Number.Type;
  readonly Aggregations?: ReadonlyArray<AggregationResult>;
};

export const ListEngagementMembersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EngagementMemberList: Schema_Array(EngagementMember).check(
        isMaxLength(10),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListEngagementMembersResponse = {
  readonly EngagementMemberList: ReadonlyArray<EngagementMember>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListEngagementByAcceptingInvitationTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String.check(schemaPattern_4)),
      Sort: optionalKey(ListTasksSortBase),
      Catalog: CatalogIdentifier,
      TaskStatus: optionalKey(
        Schema_Array(TaskStatus).check(isMinLength(1), isMaxLength(3)),
      ),
      OpportunityIdentifier: optionalKey(
        Schema_Array(OpportunityIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      EngagementInvitationIdentifier: optionalKey(
        Schema_Array(EngagementInvitationArnOrIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      TaskIdentifier: optionalKey(
        Schema_Array(TaskArnOrIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    }),
  );

export type ListEngagementByAcceptingInvitationTasksRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Sort?: ListTasksSortBase;
  readonly Catalog: CatalogIdentifier;
  readonly TaskStatus?: ReadonlyArray<TaskStatus>;
  readonly OpportunityIdentifier?: ReadonlyArray<OpportunityIdentifier>;
  readonly EngagementInvitationIdentifier?: ReadonlyArray<EngagementInvitationArnOrIdentifier>;
  readonly TaskIdentifier?: ReadonlyArray<TaskArnOrIdentifier>;
};

export const ListEngagementFromOpportunityTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String.check(schemaPattern_4)),
      Sort: optionalKey(ListTasksSortBase),
      Catalog: CatalogIdentifier,
      TaskStatus: optionalKey(
        Schema_Array(TaskStatus).check(isMinLength(1), isMaxLength(3)),
      ),
      TaskIdentifier: optionalKey(
        Schema_Array(TaskArnOrIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      OpportunityIdentifier: optionalKey(
        Schema_Array(OpportunityIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      EngagementIdentifier: optionalKey(
        Schema_Array(EngagementArnOrIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    }),
  );

export type ListEngagementFromOpportunityTasksRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Sort?: ListTasksSortBase;
  readonly Catalog: CatalogIdentifier;
  readonly TaskStatus?: ReadonlyArray<TaskStatus>;
  readonly TaskIdentifier?: ReadonlyArray<TaskArnOrIdentifier>;
  readonly OpportunityIdentifier?: ReadonlyArray<OpportunityIdentifier>;
  readonly EngagementIdentifier?: ReadonlyArray<EngagementArnOrIdentifier>;
};

export const ListOpportunityFromEngagementTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String.check(schemaPattern_4)),
      Sort: optionalKey(ListTasksSortBase),
      Catalog: CatalogIdentifier,
      TaskStatus: optionalKey(
        Schema_Array(TaskStatus).check(isMinLength(1), isMaxLength(3)),
      ),
      TaskIdentifier: optionalKey(
        Schema_Array(TaskArnOrIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      OpportunityIdentifier: optionalKey(
        Schema_Array(OpportunityIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      EngagementIdentifier: optionalKey(
        Schema_Array(EngagementArnOrIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      ContextIdentifier: optionalKey(
        Schema_Array(ContextIdentifier).check(isMinLength(1), isMaxLength(10)),
      ),
    }),
  );

export type ListOpportunityFromEngagementTasksRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Sort?: ListTasksSortBase;
  readonly Catalog: CatalogIdentifier;
  readonly TaskStatus?: ReadonlyArray<TaskStatus>;
  readonly TaskIdentifier?: ReadonlyArray<TaskArnOrIdentifier>;
  readonly OpportunityIdentifier?: ReadonlyArray<OpportunityIdentifier>;
  readonly EngagementIdentifier?: ReadonlyArray<EngagementArnOrIdentifier>;
  readonly ContextIdentifier?: ReadonlyArray<ContextIdentifier>;
};

export const ListEngagementGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      ReadinessLevel: optionalKey(ReadinessLevel),
      Sort: optionalKey(EngagementGroupSort),
      EngagementGroupIdentifiers: optionalKey(
        Schema_Array(EngagementGroupArnOrIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(LeadsNextToken),
    }),
);

export type ListEngagementGroupsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ReadinessLevel?: ReadinessLevel;
  readonly Sort?: EngagementGroupSort;
  readonly EngagementGroupIdentifiers?: ReadonlyArray<EngagementGroupArnOrIdentifier>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: LeadsNextToken;
};

export const ListEngagementGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EngagementGroupSummaries: optionalKey(
        Schema_Array(EngagementGroupSummary),
      ),
      NextToken: optionalKey(LeadsNextToken),
    }),
);

export type ListEngagementGroupsResponse = {
  readonly EngagementGroupSummaries?: ReadonlyArray<EngagementGroupSummary>;
  readonly NextToken?: LeadsNextToken;
};

export const ListEngagementInvitationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      Sort: optionalKey(OpportunityEngagementInvitationSort),
      PayloadType: optionalKey(Schema_Array(EngagementInvitationPayloadType)),
      ParticipantType: ParticipantType,
      Status: optionalKey(
        Schema_Array(InvitationStatus).check(isMinLength(1), isMaxLength(10)),
      ),
      EngagementIdentifier: optionalKey(
        Schema_Array(EngagementArnOrIdentifier).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      SenderAwsAccountId: optionalKey(
        Schema_Array(AwsAccount).check(isMinLength(1), isMaxLength(10)),
      ),
    }),
  );

export type ListEngagementInvitationsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Sort?: OpportunityEngagementInvitationSort;
  readonly PayloadType?: ReadonlyArray<EngagementInvitationPayloadType>;
  readonly ParticipantType: ParticipantType;
  readonly Status?: ReadonlyArray<InvitationStatus>;
  readonly EngagementIdentifier?: ReadonlyArray<EngagementArnOrIdentifier>;
  readonly SenderAwsAccountId?: ReadonlyArray<AwsAccount>;
};

export const ListEngagementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    CreatedBy: optionalKey(
      Schema_Array(AwsAccount).check(isMinLength(1), isMaxLength(10)),
    ),
    ExcludeCreatedBy: optionalKey(
      Schema_Array(AwsAccount).check(isMinLength(1), isMaxLength(10)),
    ),
    ContextTypes: optionalKey(
      Schema_Array(EngagementContextType).check(isMinLength(0), isMaxLength(5)),
    ),
    ExcludeContextTypes: optionalKey(
      Schema_Array(EngagementContextType).check(isMinLength(0), isMaxLength(5)),
    ),
    Sort: optionalKey(EngagementSort),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    EngagementIdentifier: optionalKey(
      Schema_Array(EngagementArnOrIdentifier).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    ),
  }),
);

export type ListEngagementsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly CreatedBy?: ReadonlyArray<AwsAccount>;
  readonly ExcludeCreatedBy?: ReadonlyArray<AwsAccount>;
  readonly ContextTypes?: ReadonlyArray<EngagementContextType>;
  readonly ExcludeContextTypes?: ReadonlyArray<EngagementContextType>;
  readonly Sort?: EngagementSort;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly EngagementIdentifier?: ReadonlyArray<EngagementArnOrIdentifier>;
};

export const ListOpportunitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    Sort: optionalKey(OpportunitySort),
    LastModifiedDate: optionalKey(LastModifiedDate),
    Identifier: optionalKey(
      Schema_Array(OpportunityIdentifier).check(isMaxLength(20)),
    ),
    LifeCycleStage: optionalKey(Schema_Array(Stage).check(isMaxLength(10))),
    LifeCycleReviewStatus: optionalKey(
      Schema_Array(ReviewStatus).check(isMaxLength(10)),
    ),
    CustomerCompanyName: optionalKey(
      Schema_Array(Schema_String).check(isMaxLength(10)),
    ),
    CreatedDate: optionalKey(CreatedDateFilter),
    TargetCloseDate: optionalKey(TargetCloseDateFilter),
  }),
);

export type ListOpportunitiesRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Sort?: OpportunitySort;
  readonly LastModifiedDate?: LastModifiedDate;
  readonly Identifier?: ReadonlyArray<OpportunityIdentifier>;
  readonly LifeCycleStage?: ReadonlyArray<Stage>;
  readonly LifeCycleReviewStatus?: ReadonlyArray<ReviewStatus>;
  readonly CustomerCompanyName?: ReadonlyArray<typeof Schema_String.Type>;
  readonly CreatedDate?: CreatedDateFilter;
  readonly TargetCloseDate?: TargetCloseDateFilter;
};

export const ListOpportunityBulkJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OpportunityBulkJobSummaries: Schema_Array(OpportunityBulkJobSummary),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListOpportunityBulkJobsResponse = {
  readonly OpportunityBulkJobSummaries: ReadonlyArray<OpportunityBulkJobSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListProspectingFromEngagementTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      TaskIdentifier: optionalKey(
        Schema_Array(ProspectingTaskIdentifier).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      TaskName: optionalKey(
        Schema_Array(TaskName).check(isMinLength(0), isMaxLength(10)),
      ),
      StartAfter: optionalKey(Schema_String.annotate({ format: "date-time" })),
      StartBefore: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Sort: optionalKey(ProspectingFromEngagementTaskSort),
    }),
  );

export type ListProspectingFromEngagementTasksRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly TaskIdentifier?: ReadonlyArray<ProspectingTaskIdentifier>;
  readonly TaskName?: ReadonlyArray<TaskName>;
  readonly StartAfter?: typeof Schema_String.Type;
  readonly StartBefore?: typeof Schema_String.Type;
  readonly Sort?: ProspectingFromEngagementTaskSort;
};

export const ListResourceSnapshotJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      EngagementIdentifier: optionalKey(EngagementIdentifier),
      Status: optionalKey(ResourceSnapshotJobStatus),
      Sort: optionalKey(SortObject),
    }),
);

export type ListResourceSnapshotJobsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly EngagementIdentifier?: EngagementIdentifier;
  readonly Status?: ResourceSnapshotJobStatus;
  readonly Sort?: SortObject;
};

export const ListResourceSnapshotsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceSnapshotSummaries: Schema_Array(ResourceSnapshotSummary),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListResourceSnapshotsResponse = {
  readonly ResourceSnapshotSummaries: ReadonlyArray<ResourceSnapshotSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSolutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    Sort: optionalKey(SolutionSort),
    Status: optionalKey(Schema_Array(SolutionStatus).check(isMaxLength(10))),
    Identifier: optionalKey(
      Schema_Array(SolutionIdentifier).check(isMaxLength(20)),
    ),
    Category: optionalKey(Schema_Array(Schema_String).check(isMaxLength(10))),
    AwsMarketplaceSolutionArn: optionalKey(
      Schema_Array(AwsMarketplaceSolutionArn).check(isMaxLength(10)),
    ),
  }),
);

export type ListSolutionsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Sort?: SolutionSort;
  readonly Status?: ReadonlyArray<SolutionStatus>;
  readonly Identifier?: ReadonlyArray<SolutionIdentifier>;
  readonly Category?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AwsMarketplaceSolutionArn?: ReadonlyArray<AwsMarketplaceSolutionArn>;
};

export const ListSolutionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SolutionSummaries: Schema_Array(SolutionBase),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListSolutionsResponse = {
  readonly SolutionSummaries: ReadonlyArray<SolutionBase>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CustomerAccountData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompanyName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    WebsiteUrl: optionalKey(WebsiteUrl),
    Duns: optionalKey(DunsNumber),
    Address: optionalKey(Address),
    Industry: optionalKey(Schema_String),
    OtherIndustry: optionalKey(Schema_String.check(schemaPattern_8)),
    Domain: optionalKey(Domain),
    ParentCompanyName: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
    ),
  }).annotate({ identifier: "CustomerAccountData" }),
);

export type CustomerAccountData = {
  readonly CompanyName: typeof Schema_String.Type;
  readonly WebsiteUrl?: WebsiteUrl;
  readonly Duns?: DunsNumber;
  readonly Address?: Address;
  readonly Industry?: typeof Schema_String.Type;
  readonly OtherIndustry?: typeof Schema_String.Type;
  readonly Domain?: Domain;
  readonly ParentCompanyName?: typeof Schema_String.Type;
};

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Industry: optionalKey(Industry),
    OtherIndustry: optionalKey(Schema_String.check(schemaPattern_8)),
    CompanyName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    WebsiteUrl: optionalKey(WebsiteUrl),
    AwsAccountId: optionalKey(AwsAccount),
    Address: optionalKey(Address),
    Duns: optionalKey(DunsNumber),
  }).annotate({ identifier: "Account" }),
);

export type Account = {
  readonly Industry?: Industry;
  readonly OtherIndustry?: typeof Schema_String.Type;
  readonly CompanyName: typeof Schema_String.Type;
  readonly WebsiteUrl?: WebsiteUrl;
  readonly AwsAccountId?: AwsAccount;
  readonly Address?: Address;
  readonly Duns?: DunsNumber;
};

export const AccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Industry: optionalKey(Industry),
    OtherIndustry: optionalKey(Schema_String.check(schemaPattern_8)),
    CompanyName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    WebsiteUrl: optionalKey(WebsiteUrl),
    Address: optionalKey(AddressSummary),
  }).annotate({ identifier: "AccountSummary" }),
);

export type AccountSummary = {
  readonly Industry?: Industry;
  readonly OtherIndustry?: typeof Schema_String.Type;
  readonly CompanyName: typeof Schema_String.Type;
  readonly WebsiteUrl?: WebsiteUrl;
  readonly Address?: AddressSummary;
};

export const OpportunitySearchAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompanyName: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
    ),
    Industry: optionalKey(Industry),
    AwsAccountId: optionalKey(Schema_String.annotate({ format: "password" })),
    Address: optionalKey(OpportunitySearchAddress),
  }).annotate({ identifier: "OpportunitySearchAccount" }),
);

export type OpportunitySearchAccount = {
  readonly CompanyName?: typeof Schema_String.Type;
  readonly Industry?: Industry;
  readonly AwsAccountId?: typeof Schema_String.Type;
  readonly Address?: OpportunitySearchAddress;
};

export const SoftwareRevenue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryModel: optionalKey(RevenueModel),
    Value: optionalKey(MonetaryValue),
    EffectiveDate: optionalKey(DateShape),
    ExpirationDate: optionalKey(DateShape),
  }).annotate({ identifier: "SoftwareRevenue" }),
);

export type SoftwareRevenue = {
  readonly DeliveryModel?: RevenueModel;
  readonly Value?: MonetaryValue;
  readonly EffectiveDate?: DateShape;
  readonly ExpirationDate?: DateShape;
};

export const AwsSoftwareRevenue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(MonetaryValue),
    Discount: optionalKey(Schema_String),
    EffectiveDate: optionalKey(Schema_String),
    ExpirationDate: optionalKey(Schema_String),
  }).annotate({ identifier: "AwsSoftwareRevenue" }),
);

export type AwsSoftwareRevenue = {
  readonly Value?: MonetaryValue;
  readonly Discount?: typeof Schema_String.Type;
  readonly EffectiveDate?: typeof Schema_String.Type;
  readonly ExpirationDate?: typeof Schema_String.Type;
};

export const AwsOpportunityProject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExpectedCustomerSpend: optionalKey(
      Schema_Array(ExpectedCustomerSpend).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    AwsPartition: optionalKey(AwsPartition),
  }).annotate({ identifier: "AwsOpportunityProject" }),
);

export type AwsOpportunityProject = {
  readonly ExpectedCustomerSpend?: ReadonlyArray<ExpectedCustomerSpend>;
  readonly AwsPartition?: AwsPartition;
};

export const ProjectDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BusinessProblem: EngagementCustomerBusinessProblem,
    Title: Schema_String.check(schemaPattern),
    TargetCompletionDate: DateShape,
    ExpectedCustomerSpend: Schema_Array(ExpectedCustomerSpend).check(
      isMinLength(0),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "ProjectDetails" }),
);

export type ProjectDetails = {
  readonly BusinessProblem: EngagementCustomerBusinessProblem;
  readonly Title: typeof Schema_String.Type;
  readonly TargetCompletionDate: DateShape;
  readonly ExpectedCustomerSpend: ReadonlyArray<ExpectedCustomerSpend>;
};

export const Project = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryModels: optionalKey(Schema_Array(DeliveryModel)),
    ExpectedCustomerSpend: optionalKey(
      Schema_Array(ExpectedCustomerSpend).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    ExpectedContractDuration: optionalKey(ExpectedContractDuration),
    Title: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
    ApnPrograms: optionalKey(Schema_Array(Schema_String)),
    CustomerBusinessProblem: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_19),
    ),
    CustomerUseCase: optionalKey(Schema_String),
    RelatedOpportunityIdentifier: optionalKey(OpportunityIdentifier),
    SalesActivities: optionalKey(Schema_Array(SalesActivity)),
    CompetitorName: optionalKey(CompetitorName),
    OtherCompetitorNames: optionalKey(Schema_String.check(schemaPattern_8)),
    OtherSolutionDescription: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
    AdditionalComments: optionalKey(Schema_String.check(schemaPattern)),
    AwsPartition: optionalKey(AwsPartition),
  }).annotate({ identifier: "Project" }),
);

export type Project = {
  readonly DeliveryModels?: ReadonlyArray<DeliveryModel>;
  readonly ExpectedCustomerSpend?: ReadonlyArray<ExpectedCustomerSpend>;
  readonly ExpectedContractDuration?: ExpectedContractDuration;
  readonly Title?: typeof Schema_String.Type;
  readonly ApnPrograms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly CustomerBusinessProblem?: typeof Schema_String.Type;
  readonly CustomerUseCase?: typeof Schema_String.Type;
  readonly RelatedOpportunityIdentifier?: OpportunityIdentifier;
  readonly SalesActivities?: ReadonlyArray<SalesActivity>;
  readonly CompetitorName?: CompetitorName;
  readonly OtherCompetitorNames?: typeof Schema_String.Type;
  readonly OtherSolutionDescription?: typeof Schema_String.Type;
  readonly AdditionalComments?: typeof Schema_String.Type;
  readonly AwsPartition?: AwsPartition;
};

export const ProjectSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryModels: optionalKey(Schema_Array(DeliveryModel)),
    ExpectedCustomerSpend: optionalKey(
      Schema_Array(ExpectedCustomerSpend).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    ExpectedContractDuration: optionalKey(ExpectedContractDuration),
  }).annotate({ identifier: "ProjectSummary" }),
);

export type ProjectSummary = {
  readonly DeliveryModels?: ReadonlyArray<DeliveryModel>;
  readonly ExpectedCustomerSpend?: ReadonlyArray<ExpectedCustomerSpend>;
  readonly ExpectedContractDuration?: ExpectedContractDuration;
};

export const ProjectView = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryModels: optionalKey(Schema_Array(DeliveryModel)),
    ExpectedCustomerSpend: optionalKey(
      Schema_Array(ExpectedCustomerSpend).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    ExpectedContractDuration: optionalKey(ExpectedContractDuration),
    CustomerUseCase: optionalKey(Schema_String),
    SalesActivities: optionalKey(Schema_Array(SalesActivity)),
    OtherSolutionDescription: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
  }).annotate({ identifier: "ProjectView" }),
);

export type ProjectView = {
  readonly DeliveryModels?: ReadonlyArray<DeliveryModel>;
  readonly ExpectedCustomerSpend?: ReadonlyArray<ExpectedCustomerSpend>;
  readonly ExpectedContractDuration?: ExpectedContractDuration;
  readonly CustomerUseCase?: typeof Schema_String.Type;
  readonly SalesActivities?: ReadonlyArray<SalesActivity>;
  readonly OtherSolutionDescription?: typeof Schema_String.Type;
};

export const Filter: Codec<Filter> = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AndAllFilters: optionalKey(
      Schema_Array(suspend((): Codec<Filter> => Filter)).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    ),
    OrAllFilters: optionalKey(
      Schema_Array(suspend((): Codec<Filter> => Filter)).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    ),
    NotFilter: optionalKey(suspend((): Codec<Filter> => Filter)),
    EqualsTo: optionalKey(FilterCondition),
    ContainsAny: optionalKey(FilterCondition),
    ContainsAll: optionalKey(FilterCondition),
    GreaterThan: optionalKey(FilterCondition),
    GreaterThanOrEquals: optionalKey(FilterCondition),
    LessThan: optionalKey(FilterCondition),
    LessThanOrEquals: optionalKey(FilterCondition),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly AndAllFilters?: ReadonlyArray<Filter>;
  readonly OrAllFilters?: ReadonlyArray<Filter>;
  readonly NotFilter?: Filter;
  readonly EqualsTo?: FilterCondition;
  readonly ContainsAny?: FilterCondition;
  readonly ContainsAll?: FilterCondition;
  readonly GreaterThan?: FilterCondition;
  readonly GreaterThanOrEquals?: FilterCondition;
  readonly LessThan?: FilterCondition;
  readonly LessThanOrEquals?: FilterCondition;
};

export const Receiver = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Account: AccountReceiver,
      }).annotate({ title: "Account" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Receiver" }),
);

export type Receiver = {
  readonly Account: AccountReceiver;
};

export const CustomerAccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: CustomerAccountArn,
    Id: CustomerAccountId,
    Catalog: CatalogIdentifier,
    EnrichmentStatus: EnrichmentStatus,
    PartnerAccountIdentifier: optionalKey(PartnerAccountIdentifier),
    CreatedDate: Schema_String.annotate({ format: "date-time" }),
    LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
    CustomerAccount: CustomerAccountDetailsSummary,
    AwsEnrichment: optionalKey(AwsEnrichmentSummary),
  }).annotate({ identifier: "CustomerAccountSummary" }),
);

export type CustomerAccountSummary = {
  readonly Arn: CustomerAccountArn;
  readonly Id: CustomerAccountId;
  readonly Catalog: CatalogIdentifier;
  readonly EnrichmentStatus: EnrichmentStatus;
  readonly PartnerAccountIdentifier?: PartnerAccountIdentifier;
  readonly CreatedDate: typeof Schema_String.Type;
  readonly LastModifiedDate: typeof Schema_String.Type;
  readonly CustomerAccount: CustomerAccountDetailsSummary;
  readonly AwsEnrichment?: AwsEnrichmentSummary;
};

export const CustomerProjectsContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Customer: optionalKey(EngagementCustomer),
    Project: optionalKey(EngagementCustomerProjectDetails),
  }).annotate({ identifier: "CustomerProjectsContext" }),
);

export type CustomerProjectsContext = {
  readonly Customer?: EngagementCustomer;
  readonly Project?: EngagementCustomerProjectDetails;
};

export const LeadInvitationPayload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Customer: LeadInvitationCustomer,
    Interaction: LeadInvitationInteraction,
  }).annotate({ identifier: "LeadInvitationPayload" }),
);

export type LeadInvitationPayload = {
  readonly Customer: LeadInvitationCustomer;
  readonly Interaction: LeadInvitationInteraction;
};

export const CustomerAccountContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountIdentifier: optionalKey(CustomerAccountArnOrIdentifier),
    Customer: optionalKey(AccountCustomer),
  }).annotate({ identifier: "CustomerAccountContext" }),
);

export type CustomerAccountContext = {
  readonly AccountIdentifier?: CustomerAccountArnOrIdentifier;
  readonly Customer?: AccountCustomer;
};

export const AwsProductDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductCode: Schema_String,
    ServiceCode: optionalKey(Schema_String),
    Categories: Schema_Array(Schema_String).check(
      isMinLength(0),
      isMaxLength(20),
    ),
    Amount: optionalKey(MonetaryAmount),
    OptimizedAmount: optionalKey(MonetaryAmount),
    PotentialSavingsAmount: optionalKey(MonetaryAmount),
    Optimizations: Schema_Array(AwsProductOptimization).check(
      isMinLength(0),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "AwsProductDetails" }),
);

export type AwsProductDetails = {
  readonly ProductCode: typeof Schema_String.Type;
  readonly ServiceCode?: typeof Schema_String.Type;
  readonly Categories: ReadonlyArray<typeof Schema_String.Type>;
  readonly Amount?: MonetaryAmount;
  readonly OptimizedAmount?: MonetaryAmount;
  readonly PotentialSavingsAmount?: MonetaryAmount;
  readonly Optimizations: ReadonlyArray<AwsProductOptimization>;
};

export const AccountPlanningInvitationPayload =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountIdentifier: optionalKey(CustomerAccountArnOrIdentifier),
      Customer: optionalKey(AccountCustomer),
      SenderContacts: optionalKey(
        Schema_Array(SenderContact).check(isMinLength(1), isMaxLength(3)),
      ),
      PreferredContact: optionalKey(PreferredContactWindow),
    }).annotate({ identifier: "AccountPlanningInvitationPayload" }),
  );

export type AccountPlanningInvitationPayload = {
  readonly AccountIdentifier?: CustomerAccountArnOrIdentifier;
  readonly Customer?: AccountCustomer;
  readonly SenderContacts?: ReadonlyArray<SenderContact>;
  readonly PreferredContact?: PreferredContactWindow;
};

export const InvitationProspectingResultAws = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Customer: optionalKey(ProspectingResultCustomer),
      Insights: optionalKey(ProspectingInsights),
    }).annotate({ identifier: "InvitationProspectingResultAws" }),
);

export type InvitationProspectingResultAws = {
  readonly Customer?: ProspectingResultCustomer;
  readonly Insights?: ProspectingInsights;
};

export const ProspectingResultAws = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Customer: optionalKey(ProspectingResultCustomer),
    Insights: optionalKey(ProspectingInsights),
    StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    TaskId: optionalKey(ProspectingTaskIdentifier),
    TaskArn: optionalKey(TaskArn),
    TaskName: optionalKey(TaskName),
  }).annotate({ identifier: "ProspectingResultAws" }),
);

export type ProspectingResultAws = {
  readonly Customer?: ProspectingResultCustomer;
  readonly Insights?: ProspectingInsights;
  readonly StartTime?: typeof Schema_String.Type;
  readonly EndTime?: typeof Schema_String.Type;
  readonly TaskId?: ProspectingTaskIdentifier;
  readonly TaskArn?: TaskArn;
  readonly TaskName?: TaskName;
};

export const EngagementSearchPredicate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: EngagementSearchFilterName,
    Value: EngagementSearchFilterValue,
  }).annotate({ identifier: "EngagementSearchPredicate" }),
);

export type EngagementSearchPredicate = {
  readonly Key: EngagementSearchFilterName;
  readonly Value: EngagementSearchFilterValue;
};

export const OpportunitySearchPredicate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: OpportunitySearchFilterName,
    Value: OpportunitySearchFilterValue,
  }).annotate({ identifier: "OpportunitySearchPredicate" }),
);

export type OpportunitySearchPredicate = {
  readonly Key: OpportunitySearchFilterName;
  readonly Value: OpportunitySearchFilterValue;
};

export const OpportunitySearchProject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Title: optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_8),
    ),
    ApnPrograms: optionalKey(Schema_Array(Schema_String)),
    ExpectedCustomerSpend: optionalKey(
      Schema_Array(OpportunitySearchExpectedCustomerSpend).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "OpportunitySearchProject" }),
);

export type OpportunitySearchProject = {
  readonly Title?: typeof Schema_String.Type;
  readonly ApnPrograms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ExpectedCustomerSpend?: ReadonlyArray<OpportunitySearchExpectedCustomerSpend>;
};

export const OpportunitySearchAwsSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Origin: optionalKey(OpportunityOrigin),
      CosellMotion: optionalKey(Schema_String.annotate({ format: "password" })),
      Insights: optionalKey(OpportunitySearchInsights),
    }).annotate({ identifier: "OpportunitySearchAwsSummary" }),
);

export type OpportunitySearchAwsSummary = {
  readonly Origin?: OpportunityOrigin;
  readonly CosellMotion?: typeof Schema_String.Type;
  readonly Insights?: OpportunitySearchInsights;
};

export const LeadCustomer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Industry: optionalKey(LeadIndustry),
    CompanyName: CompanyName,
    WebsiteUrl: optionalKey(LeadWebsiteUrl),
    Address: optionalKey(LeadAddress),
    AwsMaturity: optionalKey(AwsMaturity),
    MarketSegment: optionalKey(LeadMarketSegment),
  }).annotate({ identifier: "LeadCustomer" }),
);

export type LeadCustomer = {
  readonly Industry?: LeadIndustry;
  readonly CompanyName: CompanyName;
  readonly WebsiteUrl?: LeadWebsiteUrl;
  readonly Address?: LeadAddress;
  readonly AwsMaturity?: AwsMaturity;
  readonly MarketSegment?: LeadMarketSegment;
};

export const LeadInteraction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceType: optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_8),
    ),
    SourceId: optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_8),
    ),
    SourceName: optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_8),
    ),
    Usecase: optionalKey(EngagementUseCase),
    InteractionDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CustomerAction: optionalKey(
      Schema_String.annotate({ default: "" }).check(isMaxCodePoints(255)),
    ),
    BusinessProblem: optionalKey(LeadBusinessProblem),
    Contact: LeadContact,
  }).annotate({ identifier: "LeadInteraction" }),
);

export type LeadInteraction = {
  readonly SourceType?: typeof Schema_String.Type;
  readonly SourceId?: typeof Schema_String.Type;
  readonly SourceName?: typeof Schema_String.Type;
  readonly Usecase?: EngagementUseCase;
  readonly InteractionDate?: typeof Schema_String.Type;
  readonly CustomerAction?: typeof Schema_String.Type;
  readonly BusinessProblem?: LeadBusinessProblem;
  readonly Contact: LeadContact;
};

export const ChannelRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecommendedChannel: Schema_String,
    BestOutreachWindows: optionalKey(
      Schema_Array(BestOutreachWindow).check(
        isMinLength(1),
        isMaxLength(7),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "ChannelRecommendation" }),
);

export type ChannelRecommendation = {
  readonly RecommendedChannel: typeof Schema_String.Type;
  readonly BestOutreachWindows?: ReadonlyArray<BestOutreachWindow>;
};

export const CreateCustomerAccountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      Account: CustomerAccountData,
      PartnerAccountIdentifier: optionalKey(PartnerAccountIdentifier),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      ClientToken: optionalKey(ClientToken),
    }),
);

export type CreateCustomerAccountRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Account: CustomerAccountData;
  readonly PartnerAccountIdentifier?: PartnerAccountIdentifier;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly ClientToken?: ClientToken;
};

export const GetCustomerAccountResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: CustomerAccountArn,
    Id: CustomerAccountId,
    Catalog: CatalogIdentifier,
    EnrichmentStatus: EnrichmentStatus,
    PartnerAccountIdentifier: optionalKey(PartnerAccountIdentifier),
    CreatedDate: Schema_String.annotate({ format: "date-time" }),
    LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
    Issues: optionalKey(Schema_Array(Issue)),
    AwsEnrichment: optionalKey(AwsEnrichment),
    ReasonCode: optionalKey(CustomerAccountFailureReason),
    Message: optionalKey(Schema_String),
    ExistingCustomerAccountArn: optionalKey(CustomerAccountArn),
    Account: CustomerAccountData,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }),
);

export type GetCustomerAccountResponse = {
  readonly Arn: CustomerAccountArn;
  readonly Id: CustomerAccountId;
  readonly Catalog: CatalogIdentifier;
  readonly EnrichmentStatus: EnrichmentStatus;
  readonly PartnerAccountIdentifier?: PartnerAccountIdentifier;
  readonly CreatedDate: typeof Schema_String.Type;
  readonly LastModifiedDate: typeof Schema_String.Type;
  readonly Issues?: ReadonlyArray<Issue>;
  readonly AwsEnrichment?: AwsEnrichment;
  readonly ReasonCode?: CustomerAccountFailureReason;
  readonly Message?: typeof Schema_String.Type;
  readonly ExistingCustomerAccountArn?: CustomerAccountArn;
  readonly Account: CustomerAccountData;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateCustomerAccountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      Identifier: CustomerAccountArnOrIdentifier,
      Account: CustomerAccountData,
      PartnerAccountIdentifier: optionalKey(PartnerAccountIdentifier),
      LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type UpdateCustomerAccountRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Identifier: CustomerAccountArnOrIdentifier;
  readonly Account: CustomerAccountData;
  readonly PartnerAccountIdentifier?: PartnerAccountIdentifier;
  readonly LastModifiedDate: typeof Schema_String.Type;
};

export const Customer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Account: optionalKey(Account),
    Contacts: optionalKey(Schema_Array(Contact)),
  }).annotate({ identifier: "Customer" }),
);

export type Customer = {
  readonly Account?: Account;
  readonly Contacts?: ReadonlyArray<Contact>;
};

export const CustomerSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Account: optionalKey(AccountSummary),
  }).annotate({ identifier: "CustomerSummary" }),
);

export type CustomerSummary = {
  readonly Account?: AccountSummary;
};

export const OpportunitySearchCustomer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Account: optionalKey(OpportunitySearchAccount),
  }).annotate({ identifier: "OpportunitySearchCustomer" }),
);

export type OpportunitySearchCustomer = {
  readonly Account?: OpportunitySearchAccount;
};

export const OpportunityInvitationPayload = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SenderContacts: optionalKey(
        Schema_Array(SenderContact).check(isMinLength(1), isMaxLength(3)),
      ),
      ReceiverResponsibilities: Schema_Array(ReceiverResponsibility),
      Customer: EngagementCustomer,
      Project: ProjectDetails,
      OpportunityType: optionalKey(OpportunityType),
    }).annotate({ identifier: "OpportunityInvitationPayload" }),
);

export type OpportunityInvitationPayload = {
  readonly SenderContacts?: ReadonlyArray<SenderContact>;
  readonly ReceiverResponsibilities: ReadonlyArray<ReceiverResponsibility>;
  readonly Customer: EngagementCustomer;
  readonly Project: ProjectDetails;
  readonly OpportunityType?: OpportunityType;
};

export const GetCustomerAccountStatisticsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      Filter: optionalKey(Filter),
      Aggregations: optionalKey(
        Schema_Array(AggregationRequest).check(isMinLength(1), isMaxLength(10)),
      ),
      IncludeMissing: optionalKey(Schema_Boolean),
    }),
  );

export type GetCustomerAccountStatisticsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Filter?: Filter;
  readonly Aggregations?: ReadonlyArray<AggregationRequest>;
  readonly IncludeMissing?: typeof Schema_Boolean.Type;
};

export const SearchCustomerAccountsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      Filter: optionalKey(Filter),
      Sort: optionalKey(CustomerAccountSort),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
);

export type SearchCustomerAccountsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Filter?: Filter;
  readonly Sort?: CustomerAccountSort;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const EngagementInvitationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(Schema_String),
      PayloadType: optionalKey(EngagementInvitationPayloadType),
      Id: EngagementInvitationArnOrIdentifier,
      EngagementId: optionalKey(EngagementIdentifier),
      EngagementTitle: optionalKey(EngagementTitle),
      Status: optionalKey(InvitationStatus),
      InvitationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ExpirationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SenderAwsAccountId: optionalKey(AwsAccount),
      SenderCompanyName: optionalKey(Schema_String.check(schemaPattern_3)),
      Receiver: optionalKey(Receiver),
      Catalog: CatalogIdentifier,
      ParticipantType: optionalKey(ParticipantType),
    }).annotate({ identifier: "EngagementInvitationSummary" }),
);

export type EngagementInvitationSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly PayloadType?: EngagementInvitationPayloadType;
  readonly Id: EngagementInvitationArnOrIdentifier;
  readonly EngagementId?: EngagementIdentifier;
  readonly EngagementTitle?: EngagementTitle;
  readonly Status?: InvitationStatus;
  readonly InvitationDate?: typeof Schema_String.Type;
  readonly ExpirationDate?: typeof Schema_String.Type;
  readonly SenderAwsAccountId?: AwsAccount;
  readonly SenderCompanyName?: typeof Schema_String.Type;
  readonly Receiver?: Receiver;
  readonly Catalog: CatalogIdentifier;
  readonly ParticipantType?: ParticipantType;
};

export const SearchCustomerAccountsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomerAccountSummaries: Schema_Array(CustomerAccountSummary),
      NextToken: optionalKey(Schema_String),
    }),
);

export type SearchCustomerAccountsResponse = {
  readonly CustomerAccountSummaries: ReadonlyArray<CustomerAccountSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const AwsProductInsights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CurrencyCode: CurrencyCode,
    Frequency: PaymentFrequency,
    TotalAmount: optionalKey(MonetaryAmount),
    TotalOptimizedAmount: optionalKey(MonetaryAmount),
    TotalPotentialSavingsAmount: optionalKey(MonetaryAmount),
    TotalAmountByCategory: AmountMap,
    AwsProducts: Schema_Array(AwsProductDetails).check(
      isMinLength(0),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "AwsProductInsights" }),
);

export type AwsProductInsights = {
  readonly CurrencyCode: CurrencyCode;
  readonly Frequency: PaymentFrequency;
  readonly TotalAmount?: MonetaryAmount;
  readonly TotalOptimizedAmount?: MonetaryAmount;
  readonly TotalPotentialSavingsAmount?: MonetaryAmount;
  readonly TotalAmountByCategory: AmountMap;
  readonly AwsProducts: ReadonlyArray<AwsProductDetails>;
};

export const ProspectingResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Aws: optionalKey(ProspectingResultAws),
  }).annotate({ identifier: "ProspectingResult" }),
);

export type ProspectingResult = {
  readonly Aws?: ProspectingResultAws;
};

export const EngagementSearchFilter: Codec<EngagementSearchFilter> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AndAllFilters: optionalKey(
        Schema_Array(
          suspend((): Codec<EngagementSearchFilter> => EngagementSearchFilter),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
      OrAllFilters: optionalKey(
        Schema_Array(
          suspend((): Codec<EngagementSearchFilter> => EngagementSearchFilter),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
      NotFilter: optionalKey(
        suspend((): Codec<EngagementSearchFilter> => EngagementSearchFilter),
      ),
      EqualsTo: optionalKey(EngagementSearchPredicate),
      ContainsAny: optionalKey(EngagementSearchPredicate),
      ContainsAll: optionalKey(EngagementSearchPredicate),
      GreaterThan: optionalKey(EngagementSearchPredicate),
      GreaterThanOrEquals: optionalKey(EngagementSearchPredicate),
      LessThan: optionalKey(EngagementSearchPredicate),
      LessThanOrEquals: optionalKey(EngagementSearchPredicate),
    }).annotate({ identifier: "EngagementSearchFilter" }),
  );

export type EngagementSearchFilter = {
  readonly AndAllFilters?: ReadonlyArray<EngagementSearchFilter>;
  readonly OrAllFilters?: ReadonlyArray<EngagementSearchFilter>;
  readonly NotFilter?: EngagementSearchFilter;
  readonly EqualsTo?: EngagementSearchPredicate;
  readonly ContainsAny?: EngagementSearchPredicate;
  readonly ContainsAll?: EngagementSearchPredicate;
  readonly GreaterThan?: EngagementSearchPredicate;
  readonly GreaterThanOrEquals?: EngagementSearchPredicate;
  readonly LessThan?: EngagementSearchPredicate;
  readonly LessThanOrEquals?: EngagementSearchPredicate;
};

export const OpportunitySearchFilter: Codec<OpportunitySearchFilter> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AndAllFilters: optionalKey(
        Schema_Array(
          suspend(
            (): Codec<OpportunitySearchFilter> => OpportunitySearchFilter,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
      OrAllFilters: optionalKey(
        Schema_Array(
          suspend(
            (): Codec<OpportunitySearchFilter> => OpportunitySearchFilter,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
      NotFilter: optionalKey(
        suspend((): Codec<OpportunitySearchFilter> => OpportunitySearchFilter),
      ),
      EqualsTo: optionalKey(OpportunitySearchPredicate),
      ContainsAny: optionalKey(OpportunitySearchPredicate),
      ContainsAll: optionalKey(OpportunitySearchPredicate),
      GreaterThan: optionalKey(OpportunitySearchPredicate),
      GreaterThanOrEquals: optionalKey(OpportunitySearchPredicate),
      LessThan: optionalKey(OpportunitySearchPredicate),
      LessThanOrEquals: optionalKey(OpportunitySearchPredicate),
    }).annotate({ identifier: "OpportunitySearchFilter" }),
  );

export type OpportunitySearchFilter = {
  readonly AndAllFilters?: ReadonlyArray<OpportunitySearchFilter>;
  readonly OrAllFilters?: ReadonlyArray<OpportunitySearchFilter>;
  readonly NotFilter?: OpportunitySearchFilter;
  readonly EqualsTo?: OpportunitySearchPredicate;
  readonly ContainsAny?: OpportunitySearchPredicate;
  readonly ContainsAll?: OpportunitySearchPredicate;
  readonly GreaterThan?: OpportunitySearchPredicate;
  readonly GreaterThanOrEquals?: OpportunitySearchPredicate;
  readonly LessThan?: OpportunitySearchPredicate;
  readonly LessThanOrEquals?: OpportunitySearchPredicate;
};

export const LeadInsights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LeadReadinessScore: optionalKey(Schema_String),
    ChannelRecommendation: optionalKey(ChannelRecommendation),
  }).annotate({ identifier: "LeadInsights" }),
);

export type LeadInsights = {
  readonly LeadReadinessScore?: typeof Schema_String.Type;
  readonly ChannelRecommendation?: ChannelRecommendation;
};

export const CreateOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    PrimaryNeedsFromAws: optionalKey(Schema_Array(PrimaryNeedFromAws)),
    NationalSecurity: optionalKey(NationalSecurity),
    PartnerOpportunityIdentifier: optionalKey(
      Schema_String.check(schemaPattern_2),
    ),
    Customer: optionalKey(Customer),
    Project: optionalKey(Project),
    OpportunityType: optionalKey(OpportunityType),
    Marketing: optionalKey(Marketing),
    SoftwareRevenue: optionalKey(SoftwareRevenue),
    ClientToken: ClientToken,
    LifeCycle: optionalKey(LifeCycle),
    Origin: optionalKey(OpportunityOrigin),
    OpportunityTeam: optionalKey(Schema_Array(Contact).check(isMaxLength(10))),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }),
);

export type CreateOpportunityRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly PrimaryNeedsFromAws?: ReadonlyArray<PrimaryNeedFromAws>;
  readonly NationalSecurity?: NationalSecurity;
  readonly PartnerOpportunityIdentifier?: typeof Schema_String.Type;
  readonly Customer?: Customer;
  readonly Project?: Project;
  readonly OpportunityType?: OpportunityType;
  readonly Marketing?: Marketing;
  readonly SoftwareRevenue?: SoftwareRevenue;
  readonly ClientToken: ClientToken;
  readonly LifeCycle?: LifeCycle;
  readonly Origin?: OpportunityOrigin;
  readonly OpportunityTeam?: ReadonlyArray<Contact>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetOpportunityResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    PrimaryNeedsFromAws: optionalKey(Schema_Array(PrimaryNeedFromAws)),
    NationalSecurity: optionalKey(NationalSecurity),
    PartnerOpportunityIdentifier: optionalKey(
      Schema_String.check(schemaPattern_2),
    ),
    Customer: optionalKey(Customer),
    Project: optionalKey(Project),
    OpportunityType: optionalKey(OpportunityType),
    Marketing: optionalKey(Marketing),
    SoftwareRevenue: optionalKey(SoftwareRevenue),
    Id: OpportunityIdentifier,
    Arn: optionalKey(OpportunityArn),
    LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
    CreatedDate: Schema_String.annotate({ format: "date-time" }),
    RelatedEntityIdentifiers: RelatedEntityIdentifiers,
    LifeCycle: optionalKey(LifeCycle),
    OpportunityTeam: optionalKey(Schema_Array(Contact).check(isMaxLength(10))),
  }),
);

export type GetOpportunityResponse = {
  readonly Catalog: CatalogIdentifier;
  readonly PrimaryNeedsFromAws?: ReadonlyArray<PrimaryNeedFromAws>;
  readonly NationalSecurity?: NationalSecurity;
  readonly PartnerOpportunityIdentifier?: typeof Schema_String.Type;
  readonly Customer?: Customer;
  readonly Project?: Project;
  readonly OpportunityType?: OpportunityType;
  readonly Marketing?: Marketing;
  readonly SoftwareRevenue?: SoftwareRevenue;
  readonly Id: OpportunityIdentifier;
  readonly Arn?: OpportunityArn;
  readonly LastModifiedDate: typeof Schema_String.Type;
  readonly CreatedDate: typeof Schema_String.Type;
  readonly RelatedEntityIdentifiers: RelatedEntityIdentifiers;
  readonly LifeCycle?: LifeCycle;
  readonly OpportunityTeam?: ReadonlyArray<Contact>;
};

export const UpdateOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    PrimaryNeedsFromAws: optionalKey(Schema_Array(PrimaryNeedFromAws)),
    NationalSecurity: optionalKey(NationalSecurity),
    PartnerOpportunityIdentifier: optionalKey(
      Schema_String.check(schemaPattern_2),
    ),
    Customer: optionalKey(Customer),
    Project: optionalKey(Project),
    OpportunityType: optionalKey(OpportunityType),
    Marketing: optionalKey(Marketing),
    SoftwareRevenue: optionalKey(SoftwareRevenue),
    LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
    Identifier: OpportunityIdentifier,
    LifeCycle: optionalKey(LifeCycle),
  }),
);

export type UpdateOpportunityRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly PrimaryNeedsFromAws?: ReadonlyArray<PrimaryNeedFromAws>;
  readonly NationalSecurity?: NationalSecurity;
  readonly PartnerOpportunityIdentifier?: typeof Schema_String.Type;
  readonly Customer?: Customer;
  readonly Project?: Project;
  readonly OpportunityType?: OpportunityType;
  readonly Marketing?: Marketing;
  readonly SoftwareRevenue?: SoftwareRevenue;
  readonly LastModifiedDate: typeof Schema_String.Type;
  readonly Identifier: OpportunityIdentifier;
  readonly LifeCycle?: LifeCycle;
};

export const OpportunitySummaryView = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpportunityType: optionalKey(OpportunityType),
    Lifecycle: optionalKey(LifeCycleForView),
    OpportunityTeam: optionalKey(Schema_Array(Contact).check(isMaxLength(10))),
    PrimaryNeedsFromAws: optionalKey(Schema_Array(PrimaryNeedFromAws)),
    Customer: optionalKey(Customer),
    Project: optionalKey(ProjectView),
    RelatedEntityIdentifiers: optionalKey(RelatedEntityIdentifiers),
  }).annotate({ identifier: "OpportunitySummaryView" }),
);

export type OpportunitySummaryView = {
  readonly OpportunityType?: OpportunityType;
  readonly Lifecycle?: LifeCycleForView;
  readonly OpportunityTeam?: ReadonlyArray<Contact>;
  readonly PrimaryNeedsFromAws?: ReadonlyArray<PrimaryNeedFromAws>;
  readonly Customer?: Customer;
  readonly Project?: ProjectView;
  readonly RelatedEntityIdentifiers?: RelatedEntityIdentifiers;
};

export const OpportunitySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    Id: optionalKey(OpportunityIdentifier),
    Arn: optionalKey(OpportunityArn),
    PartnerOpportunityIdentifier: optionalKey(Schema_String),
    OpportunityType: optionalKey(OpportunityType),
    LastModifiedDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CreatedDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    LifeCycle: optionalKey(LifeCycleSummary),
    Customer: optionalKey(CustomerSummary),
    Project: optionalKey(ProjectSummary),
  }).annotate({ identifier: "OpportunitySummary" }),
);

export type OpportunitySummary = {
  readonly Catalog: CatalogIdentifier;
  readonly Id?: OpportunityIdentifier;
  readonly Arn?: OpportunityArn;
  readonly PartnerOpportunityIdentifier?: typeof Schema_String.Type;
  readonly OpportunityType?: OpportunityType;
  readonly LastModifiedDate?: typeof Schema_String.Type;
  readonly CreatedDate?: typeof Schema_String.Type;
  readonly LifeCycle?: LifeCycleSummary;
  readonly Customer?: CustomerSummary;
  readonly Project?: ProjectSummary;
};

export const OpportunitySearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: OpportunityIdentifier,
    LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
    CreatedDate: Schema_String.annotate({ format: "date-time" }),
    OpportunityType: optionalKey(OpportunityType),
    PartnerOpportunityIdentifier: optionalKey(
      Schema_String.check(schemaPattern_2),
    ),
    LifeCycle: optionalKey(OpportunitySearchLifeCycle),
    Customer: optionalKey(OpportunitySearchCustomer),
    Project: optionalKey(OpportunitySearchProject),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    RelatedEntityIdentifiers: optionalKey(
      OpportunitySearchRelatedEntityIdentifiers,
    ),
    OpportunityTeam: optionalKey(
      Schema_Array(OpportunitySearchTeamMember).check(isMaxLength(10)),
    ),
    AwsOpportunitySummary: optionalKey(OpportunitySearchAwsSummary),
  }).annotate({ identifier: "OpportunitySearchSummary" }),
);

export type OpportunitySearchSummary = {
  readonly Id: OpportunityIdentifier;
  readonly LastModifiedDate: typeof Schema_String.Type;
  readonly CreatedDate: typeof Schema_String.Type;
  readonly OpportunityType?: OpportunityType;
  readonly PartnerOpportunityIdentifier?: typeof Schema_String.Type;
  readonly LifeCycle?: OpportunitySearchLifeCycle;
  readonly Customer?: OpportunitySearchCustomer;
  readonly Project?: OpportunitySearchProject;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly RelatedEntityIdentifiers?: OpportunitySearchRelatedEntityIdentifiers;
  readonly OpportunityTeam?: ReadonlyArray<OpportunitySearchTeamMember>;
  readonly AwsOpportunitySummary?: OpportunitySearchAwsSummary;
};

export const Payload = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        OpportunityInvitation: OpportunityInvitationPayload,
      }).annotate({ title: "OpportunityInvitation" }),
      Struct({
        LeadInvitation: LeadInvitationPayload,
      }).annotate({ title: "LeadInvitation" }),
      Struct({
        AccountPlanningInvitation: AccountPlanningInvitationPayload,
      }).annotate({ title: "AccountPlanningInvitation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Payload" }),
);

export type Payload =
  | {
      readonly OpportunityInvitation: OpportunityInvitationPayload;
    }
  | {
      readonly LeadInvitation: LeadInvitationPayload;
    }
  | {
      readonly AccountPlanningInvitation: AccountPlanningInvitationPayload;
    };

export const ListEngagementInvitationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EngagementInvitationSummaries: optionalKey(
        Schema_Array(EngagementInvitationSummary),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListEngagementInvitationsResponse = {
  readonly EngagementInvitationSummaries?: ReadonlyArray<EngagementInvitationSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const AwsProductsSpendInsightsBySource =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Partner: optionalKey(AwsProductInsights),
      AWS: optionalKey(AwsProductInsights),
    }).annotate({ identifier: "AwsProductsSpendInsightsBySource" }),
  );

export type AwsProductsSpendInsightsBySource = {
  readonly Partner?: AwsProductInsights;
  readonly AWS?: AwsProductInsights;
};

export const SearchEngagementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    Keyword: optionalKey(EngagementSearchKeyword),
    Filter: optionalKey(EngagementSearchFilter),
    GroupId: optionalKey(GroupId),
    Sort: optionalKey(EngagementSearchSort),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(LeadsNextToken),
  }),
);

export type SearchEngagementsRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly Keyword?: EngagementSearchKeyword;
  readonly Filter?: EngagementSearchFilter;
  readonly GroupId?: GroupId;
  readonly Sort?: EngagementSearchSort;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: LeadsNextToken;
};

export const SearchOpportunitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    Keyword: optionalKey(SearchKeyword),
    Filter: optionalKey(OpportunitySearchFilter),
    Sort: optionalKey(OpportunitySearchSort),
  }),
);

export type SearchOpportunitiesRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Keyword?: SearchKeyword;
  readonly Filter?: OpportunitySearchFilter;
  readonly Sort?: OpportunitySearchSort;
};

export const EnrichmentContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProspectingResultAws: optionalKey(InvitationProspectingResultAws),
    LeadInsights: optionalKey(LeadInsights),
  }).annotate({ identifier: "EnrichmentContext" }),
);

export type EnrichmentContext = {
  readonly ProspectingResultAws?: InvitationProspectingResultAws;
  readonly LeadInsights?: LeadInsights;
};

export const LeadContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Insights: optionalKey(LeadInsights),
    QualificationStatus: optionalKey(LeadQualificationStatus),
    Customer: LeadCustomer,
    Interactions: Schema_Array(LeadInteraction).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "LeadContext" }),
);

export type LeadContext = {
  readonly Insights?: LeadInsights;
  readonly QualificationStatus?: LeadQualificationStatus;
  readonly Customer: LeadCustomer;
  readonly Interactions: ReadonlyArray<LeadInteraction>;
};

export const UpdateLeadContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QualificationStatus: optionalKey(LeadQualificationStatus),
    Customer: LeadCustomer,
    Interaction: optionalKey(LeadInteraction),
    Insights: optionalKey(LeadInsights),
  }).annotate({ identifier: "UpdateLeadContext" }),
);

export type UpdateLeadContext = {
  readonly QualificationStatus?: LeadQualificationStatus;
  readonly Customer: LeadCustomer;
  readonly Interaction?: LeadInteraction;
  readonly Insights?: LeadInsights;
};

export const ListOpportunitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpportunitySummaries: Schema_Array(OpportunitySummary),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListOpportunitiesResponse = {
  readonly OpportunitySummaries: ReadonlyArray<OpportunitySummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const SearchOpportunitiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OpportunitySearchSummaries: Schema_Array(OpportunitySearchSummary),
      NextToken: optionalKey(Schema_String),
    }),
);

export type SearchOpportunitiesResponse = {
  readonly OpportunitySearchSummaries: ReadonlyArray<OpportunitySearchSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const Invitation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: InvitationMessage,
    Receiver: Receiver,
    Payload: Payload,
  }).annotate({ identifier: "Invitation" }),
);

export type Invitation = {
  readonly Message: InvitationMessage;
  readonly Receiver: Receiver;
  readonly Payload: Payload;
};

export const AwsOpportunityInsights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextBestActions: optionalKey(Schema_String),
    EngagementScore: optionalKey(EngagementScore),
    AwsProductsSpendInsightsBySource: optionalKey(
      AwsProductsSpendInsightsBySource,
    ),
    OpportunityQuality: optionalKey(OpportunityQuality),
    Recommendations: optionalKey(
      Schema_Array(Recommendation).check(isMaxLength(5)),
    ),
  }).annotate({ identifier: "AwsOpportunityInsights" }),
);

export type AwsOpportunityInsights = {
  readonly NextBestActions?: typeof Schema_String.Type;
  readonly EngagementScore?: EngagementScore;
  readonly AwsProductsSpendInsightsBySource?: AwsProductsSpendInsightsBySource;
  readonly OpportunityQuality?: OpportunityQuality;
  readonly Recommendations?: ReadonlyArray<Recommendation>;
};

export const GetEngagementInvitationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(Schema_String),
      PayloadType: optionalKey(EngagementInvitationPayloadType),
      Id: EngagementInvitationArnOrIdentifier,
      EngagementId: optionalKey(EngagementIdentifier),
      EngagementTitle: optionalKey(EngagementTitle),
      Status: optionalKey(InvitationStatus),
      InvitationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ExpirationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SenderAwsAccountId: optionalKey(AwsAccount),
      SenderCompanyName: optionalKey(Schema_String.check(schemaPattern_3)),
      Receiver: optionalKey(Receiver),
      Catalog: CatalogIdentifier,
      RejectionReason: optionalKey(RejectionReasonString),
      Payload: optionalKey(Payload),
      InvitationMessage: optionalKey(InvitationMessage),
      EngagementDescription: optionalKey(EngagementDescription),
      ExistingMembers: optionalKey(Schema_Array(EngagementMemberSummary)),
      EnrichmentContext: optionalKey(EnrichmentContext),
    }),
);

export type GetEngagementInvitationResponse = {
  readonly Arn?: typeof Schema_String.Type;
  readonly PayloadType?: EngagementInvitationPayloadType;
  readonly Id: EngagementInvitationArnOrIdentifier;
  readonly EngagementId?: EngagementIdentifier;
  readonly EngagementTitle?: EngagementTitle;
  readonly Status?: InvitationStatus;
  readonly InvitationDate?: typeof Schema_String.Type;
  readonly ExpirationDate?: typeof Schema_String.Type;
  readonly SenderAwsAccountId?: AwsAccount;
  readonly SenderCompanyName?: typeof Schema_String.Type;
  readonly Receiver?: Receiver;
  readonly Catalog: CatalogIdentifier;
  readonly RejectionReason?: RejectionReasonString;
  readonly Payload?: Payload;
  readonly InvitationMessage?: InvitationMessage;
  readonly EngagementDescription?: EngagementDescription;
  readonly ExistingMembers?: ReadonlyArray<EngagementMemberSummary>;
  readonly EnrichmentContext?: EnrichmentContext;
};

export const EngagementContextPayload = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        CustomerProject: CustomerProjectsContext,
      }).annotate({ title: "CustomerProject" }),
      Struct({
        Lead: LeadContext,
      }).annotate({ title: "Lead" }),
      Struct({
        ProspectingResult: ProspectingResult,
      }).annotate({ title: "ProspectingResult" }),
      Struct({
        CustomerAccount: CustomerAccountContext,
      }).annotate({ title: "CustomerAccount" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EngagementContextPayload" }),
);

export type EngagementContextPayload =
  | {
      readonly CustomerProject: CustomerProjectsContext;
    }
  | {
      readonly Lead: LeadContext;
    }
  | {
      readonly ProspectingResult: ProspectingResult;
    }
  | {
      readonly CustomerAccount: CustomerAccountContext;
    };

export const UpdateEngagementContextPayload = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          Lead: UpdateLeadContext,
        }).annotate({ title: "Lead" }),
        Struct({
          CustomerProject: CustomerProjectsContext,
        }).annotate({ title: "CustomerProject" }),
        Struct({
          ProspectingResult: ProspectingResult,
        }).annotate({ title: "ProspectingResult" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "UpdateEngagementContextPayload" }),
);

export type UpdateEngagementContextPayload =
  | {
      readonly Lead: UpdateLeadContext;
    }
  | {
      readonly CustomerProject: CustomerProjectsContext;
    }
  | {
      readonly ProspectingResult: ProspectingResult;
    };

export const CreateEngagementInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      EngagementIdentifier: EngagementIdentifier,
      Invitation: Invitation,
    }),
  );

export type CreateEngagementInvitationRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ClientToken: ClientToken;
  readonly EngagementIdentifier: EngagementIdentifier;
  readonly Invitation: Invitation;
};

export const GetAwsOpportunitySummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RelatedOpportunityId: optionalKey(OpportunityIdentifier),
      Origin: optionalKey(OpportunityOrigin),
      InvolvementType: optionalKey(SalesInvolvementType),
      Visibility: optionalKey(Visibility),
      LifeCycle: optionalKey(AwsOpportunityLifeCycle),
      OpportunityTeam: optionalKey(Schema_Array(AwsTeamMember)),
      Insights: optionalKey(AwsOpportunityInsights),
      InvolvementTypeChangeReason: optionalKey(InvolvementTypeChangeReason),
      RelatedEntityIds: optionalKey(AwsOpportunityRelatedEntities),
      Customer: optionalKey(AwsOpportunityCustomer),
      Project: optionalKey(AwsOpportunityProject),
      CosellMotion: optionalKey(Schema_String),
      CosellMotionReason: optionalKey(Schema_String),
      SoftwareRevenue: optionalKey(AwsSoftwareRevenue),
      Catalog: CatalogIdentifier,
    }),
  );

export type GetAwsOpportunitySummaryResponse = {
  readonly RelatedOpportunityId?: OpportunityIdentifier;
  readonly Origin?: OpportunityOrigin;
  readonly InvolvementType?: SalesInvolvementType;
  readonly Visibility?: Visibility;
  readonly LifeCycle?: AwsOpportunityLifeCycle;
  readonly OpportunityTeam?: ReadonlyArray<AwsTeamMember>;
  readonly Insights?: AwsOpportunityInsights;
  readonly InvolvementTypeChangeReason?: InvolvementTypeChangeReason;
  readonly RelatedEntityIds?: AwsOpportunityRelatedEntities;
  readonly Customer?: AwsOpportunityCustomer;
  readonly Project?: AwsOpportunityProject;
  readonly CosellMotion?: typeof Schema_String.Type;
  readonly CosellMotionReason?: typeof Schema_String.Type;
  readonly SoftwareRevenue?: AwsSoftwareRevenue;
  readonly Catalog: CatalogIdentifier;
};

export const AwsOpportunitySummaryFullView = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RelatedOpportunityId: optionalKey(OpportunityIdentifier),
      Origin: optionalKey(OpportunityOrigin),
      InvolvementType: optionalKey(SalesInvolvementType),
      Visibility: optionalKey(Visibility),
      LifeCycle: optionalKey(AwsOpportunityLifeCycle),
      OpportunityTeam: optionalKey(Schema_Array(AwsTeamMember)),
      Insights: optionalKey(AwsOpportunityInsights),
      InvolvementTypeChangeReason: optionalKey(InvolvementTypeChangeReason),
      RelatedEntityIds: optionalKey(AwsOpportunityRelatedEntities),
      Customer: optionalKey(AwsOpportunityCustomer),
      Project: optionalKey(AwsOpportunityProject),
      CosellMotion: optionalKey(Schema_String),
      CosellMotionReason: optionalKey(Schema_String),
      SoftwareRevenue: optionalKey(AwsSoftwareRevenue),
    }).annotate({ identifier: "AwsOpportunitySummaryFullView" }),
);

export type AwsOpportunitySummaryFullView = {
  readonly RelatedOpportunityId?: OpportunityIdentifier;
  readonly Origin?: OpportunityOrigin;
  readonly InvolvementType?: SalesInvolvementType;
  readonly Visibility?: Visibility;
  readonly LifeCycle?: AwsOpportunityLifeCycle;
  readonly OpportunityTeam?: ReadonlyArray<AwsTeamMember>;
  readonly Insights?: AwsOpportunityInsights;
  readonly InvolvementTypeChangeReason?: InvolvementTypeChangeReason;
  readonly RelatedEntityIds?: AwsOpportunityRelatedEntities;
  readonly Customer?: AwsOpportunityCustomer;
  readonly Project?: AwsOpportunityProject;
  readonly CosellMotion?: typeof Schema_String.Type;
  readonly CosellMotionReason?: typeof Schema_String.Type;
  readonly SoftwareRevenue?: AwsSoftwareRevenue;
};

export const CreateEngagementContextRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      EngagementIdentifier: EngagementArnOrIdentifier,
      ClientToken: ClientToken,
      Type: EngagementContextType,
      Payload: EngagementContextPayload,
    }),
);

export type CreateEngagementContextRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly EngagementIdentifier: EngagementArnOrIdentifier;
  readonly ClientToken: ClientToken;
  readonly Type: EngagementContextType;
  readonly Payload: EngagementContextPayload;
};

export const EngagementContextDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(EngagementContextIdentifier),
    Type: EngagementContextType,
    Payload: optionalKey(EngagementContextPayload),
  }).annotate({ identifier: "EngagementContextDetails" }),
);

export type EngagementContextDetails = {
  readonly Id?: EngagementContextIdentifier;
  readonly Type: EngagementContextType;
  readonly Payload?: EngagementContextPayload;
};

export const UpdateEngagementContextRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      EngagementIdentifier: EngagementArnOrIdentifier,
      ContextIdentifier: EngagementContextIdentifier,
      EngagementLastModifiedAt: Schema_String.annotate({ format: "date-time" }),
      Type: EngagementContextType,
      Payload: UpdateEngagementContextPayload,
    }),
);

export type UpdateEngagementContextRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly EngagementIdentifier: EngagementArnOrIdentifier;
  readonly ContextIdentifier: EngagementContextIdentifier;
  readonly EngagementLastModifiedAt: typeof Schema_String.Type;
  readonly Type: EngagementContextType;
  readonly Payload: UpdateEngagementContextPayload;
};

export const ResourceSnapshotPayload = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        OpportunitySummary: OpportunitySummaryView,
      }).annotate({ title: "OpportunitySummary" }),
      Struct({
        AwsOpportunitySummaryFullView: AwsOpportunitySummaryFullView,
      }).annotate({ title: "AwsOpportunitySummaryFullView" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceSnapshotPayload" }),
);

export type ResourceSnapshotPayload =
  | {
      readonly OpportunitySummary: OpportunitySummaryView;
    }
  | {
      readonly AwsOpportunitySummaryFullView: AwsOpportunitySummaryFullView;
    };

export const CreateEngagementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogIdentifier,
    ClientToken: ClientToken,
    Title: optionalKey(EngagementTitle),
    Description: optionalKey(EngagementDescription),
    Contexts: optionalKey(
      Schema_Array(EngagementContextDetails).check(isMaxLength(5)),
    ),
  }),
);

export type CreateEngagementRequest = {
  readonly Catalog: CatalogIdentifier;
  readonly ClientToken: ClientToken;
  readonly Title?: EngagementTitle;
  readonly Description?: EngagementDescription;
  readonly Contexts?: ReadonlyArray<EngagementContextDetails>;
};

export const GetEngagementResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(EngagementIdentifier),
    Arn: optionalKey(EngagementArn),
    Title: optionalKey(EngagementTitle),
    Description: optionalKey(EngagementDescription),
    CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    CreatedBy: optionalKey(AwsAccount),
    MemberCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ModifiedBy: optionalKey(AwsAccount),
    Contexts: optionalKey(
      Schema_Array(EngagementContextDetails).check(isMaxLength(5)),
    ),
  }),
);

export type GetEngagementResponse = {
  readonly Id?: EngagementIdentifier;
  readonly Arn?: EngagementArn;
  readonly Title?: EngagementTitle;
  readonly Description?: EngagementDescription;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly CreatedBy?: AwsAccount;
  readonly MemberCount?: typeof Schema_Number.Type;
  readonly ModifiedAt?: typeof Schema_String.Type;
  readonly ModifiedBy?: AwsAccount;
  readonly Contexts?: ReadonlyArray<EngagementContextDetails>;
};

export const EngagementSearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(EngagementIdentifier),
    Arn: optionalKey(EngagementArn),
    Title: optionalKey(EngagementTitle),
    Description: optionalKey(EngagementDescription),
    CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    CreatedBy: optionalKey(AwsAccount),
    MemberCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ModifiedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ModifiedBy: optionalKey(AwsAccount),
    Contexts: optionalKey(
      Schema_Array(EngagementContextDetails).check(isMaxLength(5)),
    ),
  }).annotate({ identifier: "EngagementSearchSummary" }),
);

export type EngagementSearchSummary = {
  readonly Id?: EngagementIdentifier;
  readonly Arn?: EngagementArn;
  readonly Title?: EngagementTitle;
  readonly Description?: EngagementDescription;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly CreatedBy?: AwsAccount;
  readonly MemberCount?: typeof Schema_Number.Type;
  readonly ModifiedAt?: typeof Schema_String.Type;
  readonly ModifiedBy?: AwsAccount;
  readonly Contexts?: ReadonlyArray<EngagementContextDetails>;
};

export const GetResourceSnapshotResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogIdentifier,
      Arn: optionalKey(ResourceArn),
      CreatedBy: optionalKey(AwsAccount),
      CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EngagementId: optionalKey(EngagementIdentifier),
      ResourceType: optionalKey(ResourceType),
      ResourceId: optionalKey(ResourceIdentifier),
      ResourceSnapshotTemplateName: optionalKey(ResourceTemplateName),
      Revision: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Payload: optionalKey(ResourceSnapshotPayload),
      TargetMemberAccounts: optionalKey(
        Schema_Array(AwsAccount).check(isMinLength(1), isMaxLength(10)),
      ),
    }),
);

export type GetResourceSnapshotResponse = {
  readonly Catalog: CatalogIdentifier;
  readonly Arn?: ResourceArn;
  readonly CreatedBy?: AwsAccount;
  readonly CreatedAt?: typeof Schema_String.Type;
  readonly EngagementId?: EngagementIdentifier;
  readonly ResourceType?: ResourceType;
  readonly ResourceId?: ResourceIdentifier;
  readonly ResourceSnapshotTemplateName?: ResourceTemplateName;
  readonly Revision?: typeof Schema_Number.Type;
  readonly Payload?: ResourceSnapshotPayload;
  readonly TargetMemberAccounts?: ReadonlyArray<AwsAccount>;
};

export const SearchEngagementsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EngagementSearchSummaries: optionalKey(
      Schema_Array(EngagementSearchSummary),
    ),
    NextToken: optionalKey(LeadsNextToken),
  }),
);

export type SearchEngagementsResponse = {
  readonly EngagementSearchSummaries?: ReadonlyArray<EngagementSearchSummary>;
  readonly NextToken?: LeadsNextToken;
};
