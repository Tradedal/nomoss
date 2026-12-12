// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{0,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{0,120}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{1,2048}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?=.{1,255}$)(arn:.*|engi-[0-9a-z]{13})$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^O[0-9]{1,19}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{1,255}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{0,40}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{0,255}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^eng-[0-9a-z]{14}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(arn:.*|eng-[0-9a-z]{14})$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{1,3}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^engi-[0-9,a-z]{13}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:partnercentral::[0-9]{12}:[a-zA-Z]+\\/engagement-invitation\\/engi-[0-9,a-z]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{20,2000}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{3,80}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^job-[0-9a-z]{13}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9]{12}|\\w{1,12})$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\u007E\\u00A0-\\uD7FF\\uE000-\\uFFFD]{1,80}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^task-[0-9a-z]{14}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:partnercentral-selling:.*:.*:catalog\\/.*\\/prospecting-from-engagement-task\\/task-[0-9a-z]{14}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ctx-[0-9a-z]{14}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=.{0,2048}$)arn:aws:iam::\\d{12}:role\\/([-+=,.@_a-zA-Z0-9]+\\/)*[-+=,.@_a-zA-Z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(arn:.*|task-[0-9a-z]{13})$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[1-9][0-9]*$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^S-[0-9]{1,19}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=.{1,1000}$)arn:[\\w+=/,.@-]+:partnercentral:[\\w+=/,.@-]*:[0-9]{12}:catalog\\/([a-zA-Z]+)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=.{0,2048}$)(arn:aws:iam::\\d{12}:role\\/([-+=,.@_a-zA-Z0-9]+\\/)*)?[-+=,.@_a-zA-Z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("task-[0-9a-z]{13}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=.{1,128}$)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=.{0,80}$)[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{0,80}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^((0|([1-9][0-9]{0,30}))(\\.[0-9]{0,2})?)?$", "u"),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{1,80}$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(0|([1-9][0-9]{0,30}))(\\.[0-9]{0,2})?$", "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[1-9][0-9]{3}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=.{0,256}$)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{1,120}$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:aws-marketplace:[a-z]{1,2}-[a-z]*-\\d+:\\d{12}:AWSMarketplace\\/Offer\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:aws-marketplace:[a-z]{1,2}-[a-z]*-\\d+:\\d{12}:AWSMarketplace\\/OfferSet\\/offerset-.*",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{4,255}$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{0,20}$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{9}$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/(calculator\\.aws|pricing\\.calculator\\.aws\\.eu)\\/#\\/estimate\\?id=[a-f0-9]{32,64}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=.{4,255}$)((http|https):\\/\\/)??(www[.])??([a-zA-Z0-9]|-)+?([.][a-zA-Z0-9(-|/|=|?)??]+?)+?$",
      "u",
    ),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=.{1,80}$)[a-zA-Z0-9.!#$%&'*+/=?^_{|}~-]+@[a-zA-Z0-9-]+(?:.[a-zA-Z0-9-]+)*$",
      "u",
    ),
  ),
);

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = ResourceNotFoundException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ResourceNotFoundException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = ResourceNotFoundException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CatalogIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "CatalogIdentifier" }),
  ),
);

export type CatalogIdentifier = typeof CatalogIdentifier.Type;

export const EngagementInvitationArnOrIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_6.annotate({
        identifier: "EngagementInvitationArnOrIdentifier",
      }),
    ),
  );

export type EngagementInvitationArnOrIdentifier =
  typeof EngagementInvitationArnOrIdentifier.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUEST_VALIDATION_FAILED"),
    Schema_Literal("BUSINESS_VALIDATION_FAILED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const AccessDeniedExceptionErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("INCOMPATIBLE_BENEFIT_AWS_PARTNER_STATE").annotate({
      identifier: "AccessDeniedExceptionErrorCode",
    }),
);

export type AccessDeniedExceptionErrorCode =
  typeof AccessDeniedExceptionErrorCode.Type;

export const OpportunityIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_7.annotate({ identifier: "OpportunityIdentifier" }),
  ),
);

export type OpportunityIdentifier = typeof OpportunityIdentifier.Type;

export const RelatedEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Solutions"),
    Schema_Literal("AwsProducts"),
    Schema_Literal("AwsMarketplaceOffers"),
    Schema_Literal("AwsMarketplaceOfferSets"),
    Schema_Literal("AwsMarketplaceSolutions"),
    Schema_Literal("AwsMarketplaceProducts"),
  ]).annotate({ identifier: "RelatedEntityType" }),
);

export type RelatedEntityType = typeof RelatedEntityType.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "ClientToken" })),
);

export type ClientToken = typeof ClientToken.Type;

export const EngagementTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_9.annotate({ identifier: "EngagementTitle" }),
  ),
);

export type EngagementTitle = typeof EngagementTitle.Type;

export const EngagementDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_10.annotate({ identifier: "EngagementDescription" }),
  ),
);

export type EngagementDescription = typeof EngagementDescription.Type;

export const EngagementIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "EngagementIdentifier" }),
  ),
);

export type EngagementIdentifier = typeof EngagementIdentifier.Type;

export const EngagementArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_12.annotate({ identifier: "EngagementArn" }),
  ),
);

export type EngagementArn = typeof EngagementArn.Type;

export const EngagementArnOrIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_13.annotate({ identifier: "EngagementArnOrIdentifier" }),
  ),
);

export type EngagementArnOrIdentifier = typeof EngagementArnOrIdentifier.Type;

export const EngagementContextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CustomerProject"),
    Schema_Literal("Lead"),
    Schema_Literal("ProspectingResult"),
  ]).annotate({ identifier: "EngagementContextType" }),
);

export type EngagementContextType = typeof EngagementContextType.Type;

export const EngagementContextIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_14.annotate({ identifier: "EngagementContextIdentifier" }),
    ),
);

export type EngagementContextIdentifier =
  typeof EngagementContextIdentifier.Type;

export const EngagementInvitationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_15.annotate({
        identifier: "EngagementInvitationIdentifier",
      }),
    ),
);

export type EngagementInvitationIdentifier =
  typeof EngagementInvitationIdentifier.Type;

export const EngagementInvitationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_16.annotate({ identifier: "EngagementInvitationArn" }),
  ),
);

export type EngagementInvitationArn = typeof EngagementInvitationArn.Type;

export const PrimaryNeedFromAws = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Co-Sell - Architectural Validation"),
    Schema_Literal("Co-Sell - Business Presentation"),
    Schema_Literal("Co-Sell - Competitive Information"),
    Schema_Literal("Co-Sell - Pricing Assistance"),
    Schema_Literal("Co-Sell - Technical Consultation"),
    Schema_Literal("Co-Sell - Total Cost of Ownership Evaluation"),
    Schema_Literal("Co-Sell - Deal Support"),
    Schema_Literal("Co-Sell - Support for Public Tender / RFx"),
  ]).annotate({ identifier: "PrimaryNeedFromAws" }),
);

export type PrimaryNeedFromAws = typeof PrimaryNeedFromAws.Type;

export const NationalSecurity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Yes"), Schema_Literal("No")]).annotate({
    identifier: "NationalSecurity",
  }),
);

export type NationalSecurity = typeof NationalSecurity.Type;

export const OpportunityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Net New Business"),
    Schema_Literal("Flat Renewal"),
    Schema_Literal("Expansion"),
  ]).annotate({ identifier: "OpportunityType" }),
);

export type OpportunityType = typeof OpportunityType.Type;

export const OpportunityOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS Referral"),
    Schema_Literal("Partner Referral"),
  ]).annotate({ identifier: "OpportunityOrigin" }),
);

export type OpportunityOrigin = typeof OpportunityOrigin.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("Opportunity").annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_7.annotate({ identifier: "ResourceIdentifier" }),
  ),
);

export type ResourceIdentifier = typeof ResourceIdentifier.Type;

export const ResourceTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_18.annotate({ identifier: "ResourceTemplateName" }),
  ),
);

export type ResourceTemplateName = typeof ResourceTemplateName.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_12.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ResourceSnapshotJobIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_19.annotate({
        identifier: "ResourceSnapshotJobIdentifier",
      }),
    ),
);

export type ResourceSnapshotJobIdentifier =
  typeof ResourceSnapshotJobIdentifier.Type;

export const ResourceSnapshotJobArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_12.annotate({ identifier: "ResourceSnapshotJobArn" }),
  ),
);

export type ResourceSnapshotJobArn = typeof ResourceSnapshotJobArn.Type;

export const SalesInvolvementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("For Visibility Only"),
    Schema_Literal("Co-Sell"),
  ]).annotate({ identifier: "SalesInvolvementType" }),
);

export type SalesInvolvementType = typeof SalesInvolvementType.Type;

export const Visibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Full"), Schema_Literal("Limited")]).annotate({
    identifier: "Visibility",
  }),
);

export type Visibility = typeof Visibility.Type;

export const InvolvementTypeChangeReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("Expansion Opportunity"),
      Schema_Literal("Change in Deal Information"),
      Schema_Literal("Customer Requested"),
      Schema_Literal("Technical Complexity"),
      Schema_Literal("Risk Mitigation"),
    ]).annotate({ identifier: "InvolvementTypeChangeReason" }),
);

export type InvolvementTypeChangeReason =
  typeof InvolvementTypeChangeReason.Type;

export const AwsAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_20.annotate({ identifier: "AwsAccount" }),
  ),
);

export type AwsAccount = typeof AwsAccount.Type;

export const EngagementInvitationPayloadType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("OpportunityInvitation"),
      Schema_Literal("LeadInvitation"),
    ]).annotate({ identifier: "EngagementInvitationPayloadType" }),
);

export type EngagementInvitationPayloadType =
  typeof EngagementInvitationPayloadType.Type;

export const InvitationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCEPTED"),
    Schema_Literal("PENDING"),
    Schema_Literal("REJECTED"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "InvitationStatus" }),
);

export type InvitationStatus = typeof InvitationStatus.Type;

export const RejectionReasonString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_21.annotate({ identifier: "RejectionReasonString" }),
  ),
);

export type RejectionReasonString = typeof RejectionReasonString.Type;

export const InvitationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern.annotate({ identifier: "InvitationMessage" }),
  ),
);

export type InvitationMessage = typeof InvitationMessage.Type;

export const OpportunityArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_22.annotate({ identifier: "OpportunityArn" }),
  ),
);

export type OpportunityArn = typeof OpportunityArn.Type;

export const ProspectingTaskIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_23.annotate({ identifier: "ProspectingTaskIdentifier" }),
  ),
);

export type ProspectingTaskIdentifier = typeof ProspectingTaskIdentifier.Type;

export const ProspectingTaskArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_24.annotate({ identifier: "ProspectingTaskArn" }),
  ),
);

export type ProspectingTaskArn = typeof ProspectingTaskArn.Type;

export const TaskName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TaskName" }),
  ),
);

export type TaskName = typeof TaskName.Type;

export const ResourceSnapshotJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Running"), Schema_Literal("Stopped")]).annotate(
    { identifier: "ResourceSnapshotJobStatus" },
  ),
);

export type ResourceSnapshotJobStatus = typeof ResourceSnapshotJobStatus.Type;

export const ResourceSnapshotJobRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_26.annotate({ identifier: "ResourceSnapshotJobRoleArn" }),
  ),
);

export type ResourceSnapshotJobRoleArn = typeof ResourceSnapshotJobRoleArn.Type;

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETE"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "TaskStatus" }),
);

export type TaskStatus = typeof TaskStatus.Type;

export const TaskArnOrIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_27.annotate({ identifier: "TaskArnOrIdentifier" }),
  ),
);

export type TaskArnOrIdentifier = typeof TaskArnOrIdentifier.Type;

export const ParticipantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SENDER"), Schema_Literal("RECEIVER")]).annotate(
    { identifier: "ParticipantType" },
  ),
);

export type ParticipantType = typeof ParticipantType.Type;

export const LastModifiedDate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterLastModifiedDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    BeforeLastModifiedDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "LastModifiedDate" }),
);

export type LastModifiedDate = typeof LastModifiedDate.Type;

export const Stage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Prospect"),
    Schema_Literal("Qualified"),
    Schema_Literal("Technical Validation"),
    Schema_Literal("Business Validation"),
    Schema_Literal("Committed"),
    Schema_Literal("Launched"),
    Schema_Literal("Closed Lost"),
  ]).annotate({ identifier: "Stage" }),
);

export type Stage = typeof Stage.Type;

export const ReviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Pending Submission"),
    Schema_Literal("Submitted"),
    Schema_Literal("In review"),
    Schema_Literal("Approved"),
    Schema_Literal("Rejected"),
    Schema_Literal("Action Required"),
  ]).annotate({ identifier: "ReviewStatus" }),
);

export type ReviewStatus = typeof ReviewStatus.Type;

export const CreatedDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterCreatedDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    BeforeCreatedDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "CreatedDateFilter" }),
);

export type CreatedDateFilter = typeof CreatedDateFilter.Type;

export const ContextIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_28.annotate({ identifier: "ContextIdentifier" }),
  ),
);

export type ContextIdentifier = typeof ContextIdentifier.Type;

export const SolutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Active"),
    Schema_Literal("Inactive"),
    Schema_Literal("Draft"),
  ]).annotate({ identifier: "SolutionStatus" }),
);

export type SolutionStatus = typeof SolutionStatus.Type;

export const SolutionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_29.annotate({ identifier: "SolutionIdentifier" }),
  ),
);

export type SolutionIdentifier = typeof SolutionIdentifier.Type;

export const AwsMarketplaceSolutionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(2048),
    schemaPattern_22.annotate({ identifier: "AwsMarketplaceSolutionArn" }),
  ),
);

export type AwsMarketplaceSolutionArn = typeof AwsMarketplaceSolutionArn.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_30.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof TaggableResourceArn.Type;

export const ResourceSnapshotJobRoleIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_31.annotate({
        identifier: "ResourceSnapshotJobRoleIdentifier",
      }),
    ),
  );

export type ResourceSnapshotJobRoleIdentifier =
  typeof ResourceSnapshotJobRoleIdentifier.Type;

export const TaskIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_32.annotate({ identifier: "TaskIdentifier" }),
  ),
);

export type TaskIdentifier = typeof TaskIdentifier.Type;

export const TaskArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_12.annotate({ identifier: "TaskArn" })),
);

export type TaskArn = typeof TaskArn.Type;

export const ReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InvitationAccessDenied"),
    Schema_Literal("InvitationValidationFailed"),
    Schema_Literal("EngagementAccessDenied"),
    Schema_Literal("OpportunityAccessDenied"),
    Schema_Literal("ResourceSnapshotJobAccessDenied"),
    Schema_Literal("ResourceSnapshotJobValidationFailed"),
    Schema_Literal("ResourceSnapshotJobConflict"),
    Schema_Literal("EngagementValidationFailed"),
    Schema_Literal("EngagementConflict"),
    Schema_Literal("OpportunitySubmissionFailed"),
    Schema_Literal("EngagementInvitationConflict"),
    Schema_Literal("InternalError"),
    Schema_Literal("OpportunityValidationFailed"),
    Schema_Literal("OpportunityConflict"),
    Schema_Literal("ResourceSnapshotAccessDenied"),
    Schema_Literal("ResourceSnapshotValidationFailed"),
    Schema_Literal("ResourceSnapshotConflict"),
    Schema_Literal("ServiceQuotaExceeded"),
    Schema_Literal("RequestThrottled"),
    Schema_Literal("ContextNotFound"),
    Schema_Literal("CustomerProjectContextNotPermitted"),
    Schema_Literal("DisqualifiedLeadNotPermitted"),
  ]).annotate({ identifier: "ReasonCode" }),
);

export type ReasonCode = typeof ReasonCode.Type;

export const ProspectingTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ProspectingTaskStatus" }),
);

export type ProspectingTaskStatus = typeof ProspectingTaskStatus.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_33.annotate({ identifier: "TagKey" })),
);

export type TagKey = typeof TagKey.Type;

export const ValidationExceptionErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("REQUIRED_FIELD_MISSING"),
      Schema_Literal("INVALID_ENUM_VALUE"),
      Schema_Literal("INVALID_STRING_FORMAT"),
      Schema_Literal("INVALID_VALUE"),
      Schema_Literal("NOT_ENOUGH_VALUES"),
      Schema_Literal("TOO_MANY_VALUES"),
      Schema_Literal("INVALID_RESOURCE_STATE"),
      Schema_Literal("DUPLICATE_KEY_VALUE"),
      Schema_Literal("VALUE_OUT_OF_RANGE"),
      Schema_Literal("ACTION_NOT_PERMITTED"),
    ]).annotate({ identifier: "ValidationExceptionErrorCode" }),
);

export type ValidationExceptionErrorCode =
  typeof ValidationExceptionErrorCode.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_34.annotate({ identifier: "Email" }),
  ),
);

export type Email = typeof Email.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_35.annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_36.annotate({ identifier: "PhoneNumber" }),
  ),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const JobTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_35.annotate({ identifier: "JobTitle" }),
  ),
);

export type JobTitle = typeof JobTitle.Type;

export const DeliveryModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SaaS or PaaS"),
    Schema_Literal("BYOL or AMI"),
    Schema_Literal("Managed Services"),
    Schema_Literal("Professional Services"),
    Schema_Literal("Resell"),
    Schema_Literal("Other"),
  ]).annotate({ identifier: "DeliveryModel" }),
);

export type DeliveryModel = typeof DeliveryModel.Type;

export const SalesActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Initialized discussions with customer"),
    Schema_Literal("Customer has shown interest in solution"),
    Schema_Literal("Conducted POC / Demo"),
    Schema_Literal("In evaluation / planning stage"),
    Schema_Literal("Agreed on solution to Business Problem"),
    Schema_Literal("Completed Action Plan"),
    Schema_Literal("Finalized Deployment Need"),
    Schema_Literal("SOW Signed"),
  ]).annotate({ identifier: "SalesActivity" }),
);

export type SalesActivity = typeof SalesActivity.Type;

export const CompetitorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Oracle Cloud"),
    Schema_Literal("On-Prem"),
    Schema_Literal("Co-location"),
    Schema_Literal("Akamai"),
    Schema_Literal("AliCloud"),
    Schema_Literal("Google Cloud Platform"),
    Schema_Literal("IBM Softlayer"),
    Schema_Literal("Microsoft Azure"),
    Schema_Literal("Other- Cost Optimization"),
    Schema_Literal("No Competition"),
    Schema_Literal("*Other"),
  ]).annotate({ identifier: "CompetitorName" }),
);

export type CompetitorName = typeof CompetitorName.Type;

export const AwsPartition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("aws-eusc").annotate({ identifier: "AwsPartition" }),
);

export type AwsPartition = typeof AwsPartition.Type;

export const MarketingSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Marketing Activity"),
    Schema_Literal("None"),
  ]).annotate({ identifier: "MarketingSource" }),
);

export type MarketingSource = typeof MarketingSource.Type;

export const Channel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS Marketing Central"),
    Schema_Literal("Content Syndication"),
    Schema_Literal("Display"),
    Schema_Literal("Email"),
    Schema_Literal("Live Event"),
    Schema_Literal("Out Of Home (OOH)"),
    Schema_Literal("Print"),
    Schema_Literal("Search"),
    Schema_Literal("Social"),
    Schema_Literal("Telemarketing"),
    Schema_Literal("TV"),
    Schema_Literal("Video"),
    Schema_Literal("Virtual Event"),
  ]).annotate({ identifier: "Channel" }),
);

export type Channel = typeof Channel.Type;

export const AwsFundingUsed = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Yes"), Schema_Literal("No")]).annotate({
    identifier: "AwsFundingUsed",
  }),
);

export type AwsFundingUsed = typeof AwsFundingUsed.Type;

export const RevenueModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Contract"),
    Schema_Literal("Pay-as-you-go"),
    Schema_Literal("Subscription"),
  ]).annotate({ identifier: "RevenueModel" }),
);

export type RevenueModel = typeof RevenueModel.Type;

export const DateShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_40.annotate({ identifier: "DateShape" })),
);

export type DateShape = typeof DateShape.Type;

export const ClosedLostReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Customer Deficiency"),
    Schema_Literal("Delay / Cancellation of Project"),
    Schema_Literal("Legal / Tax / Regulatory"),
    Schema_Literal("Lost to Competitor - Google"),
    Schema_Literal("Lost to Competitor - Microsoft"),
    Schema_Literal("Lost to Competitor - SoftLayer"),
    Schema_Literal("Lost to Competitor - VMWare"),
    Schema_Literal("Lost to Competitor - Other"),
    Schema_Literal("No Opportunity"),
    Schema_Literal("On Premises Deployment"),
    Schema_Literal("Partner Gap"),
    Schema_Literal("Price"),
    Schema_Literal("Security / Compliance"),
    Schema_Literal("Technical Limitations"),
    Schema_Literal("Customer Experience"),
    Schema_Literal("Other"),
    Schema_Literal("People/Relationship/Governance"),
    Schema_Literal("Product/Technology"),
    Schema_Literal("Financial/Commercial"),
  ]).annotate({ identifier: "ClosedLostReason" }),
);

export type ClosedLostReason = typeof ClosedLostReason.Type;

export const NextStepsHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_String,
    Time: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "NextStepsHistory" }),
);

export type NextStepsHistory = typeof NextStepsHistory.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_41.annotate({ identifier: "TagValue" })),
);

export type TagValue = typeof TagValue.Type;

export const AwsClosedLostReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Administrative"),
    Schema_Literal("Business Associate Agreement"),
    Schema_Literal("Company Acquired/Dissolved"),
    Schema_Literal("Competitive Offering"),
    Schema_Literal("Customer Data Requirement"),
    Schema_Literal("Customer Deficiency"),
    Schema_Literal("Customer Experience"),
    Schema_Literal("Delay / Cancellation of Project"),
    Schema_Literal("Duplicate"),
    Schema_Literal("Duplicate Opportunity"),
    Schema_Literal("Executive Blocker"),
    Schema_Literal("Failed Vetting"),
    Schema_Literal("Feature Limitation"),
    Schema_Literal("Financial/Commercial"),
    Schema_Literal("Insufficient Amazon Value"),
    Schema_Literal("Insufficient AWS Value"),
    Schema_Literal("International Constraints"),
    Schema_Literal("Legal / Tax / Regulatory"),
    Schema_Literal("Legal Terms and Conditions"),
    Schema_Literal("Lost to Competitor"),
    Schema_Literal("Lost to Competitor - Google"),
    Schema_Literal("Lost to Competitor - Microsoft"),
    Schema_Literal("Lost to Competitor - Other"),
    Schema_Literal("Lost to Competitor - Rackspace"),
    Schema_Literal("Lost to Competitor - SoftLayer"),
    Schema_Literal("Lost to Competitor - VMWare"),
    Schema_Literal("No Customer Reference"),
    Schema_Literal("No Integration Resources"),
    Schema_Literal("No Opportunity"),
    Schema_Literal("No Perceived Value of MP"),
    Schema_Literal("No Response"),
    Schema_Literal("Not Committed to AWS"),
    Schema_Literal("No Update"),
    Schema_Literal("On Premises Deployment"),
    Schema_Literal("Other"),
    Schema_Literal("Other (Details in Description)"),
    Schema_Literal("Partner Gap"),
    Schema_Literal("Past Due"),
    Schema_Literal("People/Relationship/Governance"),
    Schema_Literal("Platform Technology Limitation"),
    Schema_Literal("Preference for Competitor"),
    Schema_Literal("Price"),
    Schema_Literal("Product/Technology"),
    Schema_Literal("Product Not on AWS"),
    Schema_Literal("Security / Compliance"),
    Schema_Literal("Self-Service"),
    Schema_Literal("Technical Limitations"),
    Schema_Literal("Term Sheet Impasse"),
  ]).annotate({ identifier: "AwsClosedLostReason" }),
);

export type AwsClosedLostReason = typeof AwsClosedLostReason.Type;

export const AwsOpportunityStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Not Started"),
    Schema_Literal("In Progress"),
    Schema_Literal("Prospect"),
    Schema_Literal("Engaged"),
    Schema_Literal("Identified"),
    Schema_Literal("Qualify"),
    Schema_Literal("Research"),
    Schema_Literal("Seller Engaged"),
    Schema_Literal("Evaluating"),
    Schema_Literal("Seller Registered"),
    Schema_Literal("Term Sheet Negotiation"),
    Schema_Literal("Contract Negotiation"),
    Schema_Literal("Onboarding"),
    Schema_Literal("Building Integration"),
    Schema_Literal("Qualified"),
    Schema_Literal("On-hold"),
    Schema_Literal("Technical Validation"),
    Schema_Literal("Business Validation"),
    Schema_Literal("Committed"),
    Schema_Literal("Launched"),
    Schema_Literal("Deferred to Partner"),
    Schema_Literal("Closed Lost"),
    Schema_Literal("Completed"),
    Schema_Literal("Closed Incomplete"),
  ]).annotate({ identifier: "AwsOpportunityStage" }),
);

export type AwsOpportunityStage = typeof AwsOpportunityStage.Type;

export const ProfileNextStepsHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_String,
    Time: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ProfileNextStepsHistory" }),
);

export type ProfileNextStepsHistory = typeof ProfileNextStepsHistory.Type;

export const AwsMemberBusinessTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWSSalesRep"),
    Schema_Literal("AWSAccountOwner"),
    Schema_Literal("WWPSPDM"),
    Schema_Literal("PDM"),
    Schema_Literal("PSM"),
    Schema_Literal("ISVSM"),
    Schema_Literal("Signatory"),
  ]).annotate({ identifier: "AwsMemberBusinessTitle" }),
);

export type AwsMemberBusinessTitle = typeof AwsMemberBusinessTitle.Type;

export const EngagementScore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("High"),
    Schema_Literal("Medium"),
    Schema_Literal("Low"),
  ]).annotate({ identifier: "EngagementScore" }),
);

export type EngagementScore = typeof EngagementScore.Type;

export const OpportunityQuality = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Score: Schema_optionalKey(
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
    Trend: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "OpportunityQuality" }),
);

export type OpportunityQuality = typeof OpportunityQuality.Type;

export const AwsMarketplaceSolutionIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(2048),
      schemaPattern_22.annotate({
        identifier: "AwsMarketplaceSolutionIdentifier",
      }),
    ),
  );

export type AwsMarketplaceSolutionIdentifier =
  typeof AwsMarketplaceSolutionIdentifier.Type;

export const AwsMarketplaceProductArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(2048),
    schemaPattern_22.annotate({ identifier: "AwsMarketplaceProductArn" }),
  ),
);

export type AwsMarketplaceProductArn = typeof AwsMarketplaceProductArn.Type;

export const MemberCompanyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_42.annotate({ identifier: "MemberCompanyName" }),
  ),
);

export type MemberCompanyName = typeof MemberCompanyName.Type;

export const LeadInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LeadReadinessScore: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LeadInsights" }),
);

export type LeadInsights = typeof LeadInsights.Type;

export const AwsMarketplaceOfferIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_43.annotate({
        identifier: "AwsMarketplaceOfferIdentifier",
      }),
    ),
);

export type AwsMarketplaceOfferIdentifier =
  typeof AwsMarketplaceOfferIdentifier.Type;

export const AwsMarketplaceOfferSetIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_44.annotate({
        identifier: "AwsMarketplaceOfferSetIdentifier",
      }),
    ),
  );

export type AwsMarketplaceOfferSetIdentifier =
  typeof AwsMarketplaceOfferSetIdentifier.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASCENDING"),
    Schema_Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const ListTasksSortName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("StartTime").annotate({ identifier: "ListTasksSortName" }),
);

export type ListTasksSortName = typeof ListTasksSortName.Type;

export const OpportunityEngagementInvitationSortName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("InvitationDate").annotate({
      identifier: "OpportunityEngagementInvitationSortName",
    }),
  );

export type OpportunityEngagementInvitationSortName =
  typeof OpportunityEngagementInvitationSortName.Type;

export const EngagementSortName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CreatedDate").annotate({ identifier: "EngagementSortName" }),
);

export type EngagementSortName = typeof EngagementSortName.Type;

export const OpportunitySortName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LastModifiedDate"),
    Schema_Literal("Identifier"),
    Schema_Literal("CustomerCompanyName"),
    Schema_Literal("CreatedDate"),
    Schema_Literal("TargetCloseDate"),
  ]).annotate({ identifier: "OpportunitySortName" }),
);

export type OpportunitySortName = typeof OpportunitySortName.Type;

export const ProspectingFromEngagementTaskSortName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("StartTime"),
      Schema_Literal("TaskName"),
      Schema_Literal("FailedEngagementCount"),
    ]).annotate({ identifier: "ProspectingFromEngagementTaskSortName" }),
  );

export type ProspectingFromEngagementTaskSortName =
  typeof ProspectingFromEngagementTaskSortName.Type;

export const SortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CreatedDate").annotate({ identifier: "SortBy" }),
);

export type SortBy = typeof SortBy.Type;

export const ResourceSnapshotArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_12.annotate({ identifier: "ResourceSnapshotArn" }),
  ),
);

export type ResourceSnapshotArn = typeof ResourceSnapshotArn.Type;

export const SolutionSortName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Identifier"),
    Schema_Literal("Name"),
    Schema_Literal("Status"),
    Schema_Literal("Category"),
    Schema_Literal("CreatedDate"),
  ]).annotate({ identifier: "SolutionSortName" }),
);

export type SolutionSortName = typeof SolutionSortName.Type;

export const SolutionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_29.annotate({ identifier: "SolutionArn" })),
);

export type SolutionArn = typeof SolutionArn.Type;

export const LeadQualificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ default: "Unqualified" }).check(
    schemaPattern.annotate({ identifier: "LeadQualificationStatus" }),
  ),
);

export type LeadQualificationStatus = typeof LeadQualificationStatus.Type;

export const Industry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Aerospace"),
    Schema_Literal("Agriculture"),
    Schema_Literal("Automotive"),
    Schema_Literal("Computers and Electronics"),
    Schema_Literal("Consumer Goods"),
    Schema_Literal("Education"),
    Schema_Literal("Energy - Oil and Gas"),
    Schema_Literal("Energy - Power and Utilities"),
    Schema_Literal("Financial Services"),
    Schema_Literal("Gaming"),
    Schema_Literal("Government"),
    Schema_Literal("Healthcare"),
    Schema_Literal("Hospitality"),
    Schema_Literal("Life Sciences"),
    Schema_Literal("Manufacturing"),
    Schema_Literal("Marketing and Advertising"),
    Schema_Literal("Media and Entertainment"),
    Schema_Literal("Mining"),
    Schema_Literal("Non-Profit Organization"),
    Schema_Literal("Professional Services"),
    Schema_Literal("Real Estate and Construction"),
    Schema_Literal("Retail"),
    Schema_Literal("Software and Internet"),
    Schema_Literal("Telecommunications"),
    Schema_Literal("Transportation and Logistics"),
    Schema_Literal("Travel"),
    Schema_Literal("Wholesale and Distribution"),
    Schema_Literal("Other"),
  ]).annotate({ identifier: "Industry" }),
);

export type Industry = typeof Industry.Type;

export const WebsiteUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_45.annotate({ identifier: "WebsiteUrl" }),
  ),
);

export type WebsiteUrl = typeof WebsiteUrl.Type;

export const DunsNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_47.annotate({ identifier: "DunsNumber" }),
  ),
);

export type DunsNumber = typeof DunsNumber.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("USD"),
    Schema_Literal("EUR"),
    Schema_Literal("GBP"),
    Schema_Literal("AUD"),
    Schema_Literal("CAD"),
    Schema_Literal("CNY"),
    Schema_Literal("NZD"),
    Schema_Literal("INR"),
    Schema_Literal("JPY"),
    Schema_Literal("CHF"),
    Schema_Literal("SEK"),
    Schema_Literal("AED"),
    Schema_Literal("AFN"),
    Schema_Literal("ALL"),
    Schema_Literal("AMD"),
    Schema_Literal("ANG"),
    Schema_Literal("AOA"),
    Schema_Literal("ARS"),
    Schema_Literal("AWG"),
    Schema_Literal("AZN"),
    Schema_Literal("BAM"),
    Schema_Literal("BBD"),
    Schema_Literal("BDT"),
    Schema_Literal("BGN"),
    Schema_Literal("BHD"),
    Schema_Literal("BIF"),
    Schema_Literal("BMD"),
    Schema_Literal("BND"),
    Schema_Literal("BOB"),
    Schema_Literal("BOV"),
    Schema_Literal("BRL"),
    Schema_Literal("BSD"),
    Schema_Literal("BTN"),
    Schema_Literal("BWP"),
    Schema_Literal("BYN"),
    Schema_Literal("BZD"),
    Schema_Literal("CDF"),
    Schema_Literal("CHE"),
    Schema_Literal("CHW"),
    Schema_Literal("CLF"),
    Schema_Literal("CLP"),
    Schema_Literal("COP"),
    Schema_Literal("COU"),
    Schema_Literal("CRC"),
    Schema_Literal("CUC"),
    Schema_Literal("CUP"),
    Schema_Literal("CVE"),
    Schema_Literal("CZK"),
    Schema_Literal("DJF"),
    Schema_Literal("DKK"),
    Schema_Literal("DOP"),
    Schema_Literal("DZD"),
    Schema_Literal("EGP"),
    Schema_Literal("ERN"),
    Schema_Literal("ETB"),
    Schema_Literal("FJD"),
    Schema_Literal("FKP"),
    Schema_Literal("GEL"),
    Schema_Literal("GHS"),
    Schema_Literal("GIP"),
    Schema_Literal("GMD"),
    Schema_Literal("GNF"),
    Schema_Literal("GTQ"),
    Schema_Literal("GYD"),
    Schema_Literal("HKD"),
    Schema_Literal("HNL"),
    Schema_Literal("HRK"),
    Schema_Literal("HTG"),
    Schema_Literal("HUF"),
    Schema_Literal("IDR"),
    Schema_Literal("ILS"),
    Schema_Literal("IQD"),
    Schema_Literal("IRR"),
    Schema_Literal("ISK"),
    Schema_Literal("JMD"),
    Schema_Literal("JOD"),
    Schema_Literal("KES"),
    Schema_Literal("KGS"),
    Schema_Literal("KHR"),
    Schema_Literal("KMF"),
    Schema_Literal("KPW"),
    Schema_Literal("KRW"),
    Schema_Literal("KWD"),
    Schema_Literal("KYD"),
    Schema_Literal("KZT"),
    Schema_Literal("LAK"),
    Schema_Literal("LBP"),
    Schema_Literal("LKR"),
    Schema_Literal("LRD"),
    Schema_Literal("LSL"),
    Schema_Literal("LYD"),
    Schema_Literal("MAD"),
    Schema_Literal("MDL"),
    Schema_Literal("MGA"),
    Schema_Literal("MKD"),
    Schema_Literal("MMK"),
    Schema_Literal("MNT"),
    Schema_Literal("MOP"),
    Schema_Literal("MRU"),
    Schema_Literal("MUR"),
    Schema_Literal("MVR"),
    Schema_Literal("MWK"),
    Schema_Literal("MXN"),
    Schema_Literal("MXV"),
    Schema_Literal("MYR"),
    Schema_Literal("MZN"),
    Schema_Literal("NAD"),
    Schema_Literal("NGN"),
    Schema_Literal("NIO"),
    Schema_Literal("NOK"),
    Schema_Literal("NPR"),
    Schema_Literal("OMR"),
    Schema_Literal("PAB"),
    Schema_Literal("PEN"),
    Schema_Literal("PGK"),
    Schema_Literal("PHP"),
    Schema_Literal("PKR"),
    Schema_Literal("PLN"),
    Schema_Literal("PYG"),
    Schema_Literal("QAR"),
    Schema_Literal("RON"),
    Schema_Literal("RSD"),
    Schema_Literal("RUB"),
    Schema_Literal("RWF"),
    Schema_Literal("SAR"),
    Schema_Literal("SBD"),
    Schema_Literal("SCR"),
    Schema_Literal("SDG"),
    Schema_Literal("SGD"),
    Schema_Literal("SHP"),
    Schema_Literal("SLL"),
    Schema_Literal("SOS"),
    Schema_Literal("SRD"),
    Schema_Literal("SSP"),
    Schema_Literal("STN"),
    Schema_Literal("SVC"),
    Schema_Literal("SYP"),
    Schema_Literal("SZL"),
    Schema_Literal("THB"),
    Schema_Literal("TJS"),
    Schema_Literal("TMT"),
    Schema_Literal("TND"),
    Schema_Literal("TOP"),
    Schema_Literal("TRY"),
    Schema_Literal("TTD"),
    Schema_Literal("TWD"),
    Schema_Literal("TZS"),
    Schema_Literal("UAH"),
    Schema_Literal("UGX"),
    Schema_Literal("USN"),
    Schema_Literal("UYI"),
    Schema_Literal("UYU"),
    Schema_Literal("UZS"),
    Schema_Literal("VEF"),
    Schema_Literal("VND"),
    Schema_Literal("VUV"),
    Schema_Literal("WST"),
    Schema_Literal("XAF"),
    Schema_Literal("XCD"),
    Schema_Literal("XDR"),
    Schema_Literal("XOF"),
    Schema_Literal("XPF"),
    Schema_Literal("XSU"),
    Schema_Literal("XUA"),
    Schema_Literal("YER"),
    Schema_Literal("ZAR"),
    Schema_Literal("ZMW"),
    Schema_Literal("ZWL"),
  ]).annotate({ identifier: "CurrencyCode", format: "password" }),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const PaymentFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("Monthly").annotate({ identifier: "PaymentFrequency" }),
);

export type PaymentFrequency = typeof PaymentFrequency.Type;

export const EstimationUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_48.annotate({ identifier: "EstimationUrl" }),
  ),
);

export type EstimationUrl = typeof EstimationUrl.Type;

export const ExpectedContractDurationTerm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("Months").annotate({
      identifier: "ExpectedContractDurationTerm",
    }),
);

export type ExpectedContractDurationTerm =
  typeof ExpectedContractDurationTerm.Type;

export const RecommendationAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "RecommendationAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RecommendationAttributeMap = typeof RecommendationAttributeMap.Type;

export const Alias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_35.annotate({ identifier: "Alias" }),
  ),
);

export type Alias = typeof Alias.Type;

export const ReceiverResponsibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Distributor"),
    Schema_Literal("Reseller"),
    Schema_Literal("Hardware Partner"),
    Schema_Literal("Managed Service Provider"),
    Schema_Literal("Software Partner"),
    Schema_Literal("Services Partner"),
    Schema_Literal("Training Partner"),
    Schema_Literal("Co-Sell Facilitator"),
    Schema_Literal("Facilitator"),
  ]).annotate({ identifier: "ReceiverResponsibility" }),
);

export type ReceiverResponsibility = typeof ReceiverResponsibility.Type;

export const CompanyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_42.annotate({ identifier: "CompanyName" }),
  ),
);

export type CompanyName = typeof CompanyName.Type;

export const CompanyWebsiteUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_49.annotate({ identifier: "CompanyWebsiteUrl" }),
  ),
);

export type CompanyWebsiteUrl = typeof CompanyWebsiteUrl.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("US"),
    Schema_Literal("AF"),
    Schema_Literal("AX"),
    Schema_Literal("AL"),
    Schema_Literal("DZ"),
    Schema_Literal("AS"),
    Schema_Literal("AD"),
    Schema_Literal("AO"),
    Schema_Literal("AI"),
    Schema_Literal("AQ"),
    Schema_Literal("AG"),
    Schema_Literal("AR"),
    Schema_Literal("AM"),
    Schema_Literal("AW"),
    Schema_Literal("AU"),
    Schema_Literal("AT"),
    Schema_Literal("AZ"),
    Schema_Literal("BS"),
    Schema_Literal("BH"),
    Schema_Literal("BD"),
    Schema_Literal("BB"),
    Schema_Literal("BY"),
    Schema_Literal("BE"),
    Schema_Literal("BZ"),
    Schema_Literal("BJ"),
    Schema_Literal("BM"),
    Schema_Literal("BT"),
    Schema_Literal("BO"),
    Schema_Literal("BQ"),
    Schema_Literal("BA"),
    Schema_Literal("BW"),
    Schema_Literal("BV"),
    Schema_Literal("BR"),
    Schema_Literal("IO"),
    Schema_Literal("BN"),
    Schema_Literal("BG"),
    Schema_Literal("BF"),
    Schema_Literal("BI"),
    Schema_Literal("KH"),
    Schema_Literal("CM"),
    Schema_Literal("CA"),
    Schema_Literal("CV"),
    Schema_Literal("KY"),
    Schema_Literal("CF"),
    Schema_Literal("TD"),
    Schema_Literal("CL"),
    Schema_Literal("CN"),
    Schema_Literal("CX"),
    Schema_Literal("CC"),
    Schema_Literal("CO"),
    Schema_Literal("KM"),
    Schema_Literal("CG"),
    Schema_Literal("CK"),
    Schema_Literal("CR"),
    Schema_Literal("CI"),
    Schema_Literal("HR"),
    Schema_Literal("CU"),
    Schema_Literal("CW"),
    Schema_Literal("CY"),
    Schema_Literal("CZ"),
    Schema_Literal("CD"),
    Schema_Literal("DK"),
    Schema_Literal("DJ"),
    Schema_Literal("DM"),
    Schema_Literal("DO"),
    Schema_Literal("EC"),
    Schema_Literal("EG"),
    Schema_Literal("SV"),
    Schema_Literal("GQ"),
    Schema_Literal("ER"),
    Schema_Literal("EE"),
    Schema_Literal("ET"),
    Schema_Literal("FK"),
    Schema_Literal("FO"),
    Schema_Literal("FJ"),
    Schema_Literal("FI"),
    Schema_Literal("FR"),
    Schema_Literal("GF"),
    Schema_Literal("PF"),
    Schema_Literal("TF"),
    Schema_Literal("GA"),
    Schema_Literal("GM"),
    Schema_Literal("GE"),
    Schema_Literal("DE"),
    Schema_Literal("GH"),
    Schema_Literal("GI"),
    Schema_Literal("GR"),
    Schema_Literal("GL"),
    Schema_Literal("GD"),
    Schema_Literal("GP"),
    Schema_Literal("GU"),
    Schema_Literal("GT"),
    Schema_Literal("GG"),
    Schema_Literal("GN"),
    Schema_Literal("GW"),
    Schema_Literal("GY"),
    Schema_Literal("HT"),
    Schema_Literal("HM"),
    Schema_Literal("VA"),
    Schema_Literal("HN"),
    Schema_Literal("HK"),
    Schema_Literal("HU"),
    Schema_Literal("IS"),
    Schema_Literal("IN"),
    Schema_Literal("ID"),
    Schema_Literal("IR"),
    Schema_Literal("IQ"),
    Schema_Literal("IE"),
    Schema_Literal("IM"),
    Schema_Literal("IL"),
    Schema_Literal("IT"),
    Schema_Literal("JM"),
    Schema_Literal("JP"),
    Schema_Literal("JE"),
    Schema_Literal("JO"),
    Schema_Literal("KZ"),
    Schema_Literal("KE"),
    Schema_Literal("KI"),
    Schema_Literal("KR"),
    Schema_Literal("KW"),
    Schema_Literal("KG"),
    Schema_Literal("LA"),
    Schema_Literal("LV"),
    Schema_Literal("LB"),
    Schema_Literal("LS"),
    Schema_Literal("LR"),
    Schema_Literal("LY"),
    Schema_Literal("LI"),
    Schema_Literal("LT"),
    Schema_Literal("LU"),
    Schema_Literal("MO"),
    Schema_Literal("MK"),
    Schema_Literal("MG"),
    Schema_Literal("MW"),
    Schema_Literal("MY"),
    Schema_Literal("MV"),
    Schema_Literal("ML"),
    Schema_Literal("MT"),
    Schema_Literal("MH"),
    Schema_Literal("MQ"),
    Schema_Literal("MR"),
    Schema_Literal("MU"),
    Schema_Literal("YT"),
    Schema_Literal("MX"),
    Schema_Literal("FM"),
    Schema_Literal("MD"),
    Schema_Literal("MC"),
    Schema_Literal("MN"),
    Schema_Literal("ME"),
    Schema_Literal("MS"),
    Schema_Literal("MA"),
    Schema_Literal("MZ"),
    Schema_Literal("MM"),
    Schema_Literal("NA"),
    Schema_Literal("NR"),
    Schema_Literal("NP"),
    Schema_Literal("NL"),
    Schema_Literal("AN"),
    Schema_Literal("NC"),
    Schema_Literal("NZ"),
    Schema_Literal("NI"),
    Schema_Literal("NE"),
    Schema_Literal("NG"),
    Schema_Literal("NU"),
    Schema_Literal("NF"),
    Schema_Literal("MP"),
    Schema_Literal("NO"),
    Schema_Literal("OM"),
    Schema_Literal("PK"),
    Schema_Literal("PW"),
    Schema_Literal("PS"),
    Schema_Literal("PA"),
    Schema_Literal("PG"),
    Schema_Literal("PY"),
    Schema_Literal("PE"),
    Schema_Literal("PH"),
    Schema_Literal("PN"),
    Schema_Literal("PL"),
    Schema_Literal("PT"),
    Schema_Literal("PR"),
    Schema_Literal("QA"),
    Schema_Literal("RE"),
    Schema_Literal("RO"),
    Schema_Literal("RU"),
    Schema_Literal("RW"),
    Schema_Literal("BL"),
    Schema_Literal("SH"),
    Schema_Literal("KN"),
    Schema_Literal("LC"),
    Schema_Literal("MF"),
    Schema_Literal("PM"),
    Schema_Literal("VC"),
    Schema_Literal("WS"),
    Schema_Literal("SM"),
    Schema_Literal("ST"),
    Schema_Literal("SA"),
    Schema_Literal("SN"),
    Schema_Literal("RS"),
    Schema_Literal("SC"),
    Schema_Literal("SL"),
    Schema_Literal("SG"),
    Schema_Literal("SX"),
    Schema_Literal("SK"),
    Schema_Literal("SI"),
    Schema_Literal("SB"),
    Schema_Literal("SO"),
    Schema_Literal("ZA"),
    Schema_Literal("GS"),
    Schema_Literal("SS"),
    Schema_Literal("ES"),
    Schema_Literal("LK"),
    Schema_Literal("SD"),
    Schema_Literal("SR"),
    Schema_Literal("SJ"),
    Schema_Literal("SZ"),
    Schema_Literal("SE"),
    Schema_Literal("CH"),
    Schema_Literal("SY"),
    Schema_Literal("TW"),
    Schema_Literal("TJ"),
    Schema_Literal("TZ"),
    Schema_Literal("TH"),
    Schema_Literal("TL"),
    Schema_Literal("TG"),
    Schema_Literal("TK"),
    Schema_Literal("TO"),
    Schema_Literal("TT"),
    Schema_Literal("TN"),
    Schema_Literal("TR"),
    Schema_Literal("TM"),
    Schema_Literal("TC"),
    Schema_Literal("TV"),
    Schema_Literal("UG"),
    Schema_Literal("UA"),
    Schema_Literal("AE"),
    Schema_Literal("GB"),
    Schema_Literal("UM"),
    Schema_Literal("UY"),
    Schema_Literal("UZ"),
    Schema_Literal("VU"),
    Schema_Literal("VE"),
    Schema_Literal("VN"),
    Schema_Literal("VG"),
    Schema_Literal("VI"),
    Schema_Literal("WF"),
    Schema_Literal("EH"),
    Schema_Literal("YE"),
    Schema_Literal("ZM"),
    Schema_Literal("ZW"),
  ]).annotate({ identifier: "CountryCode", format: "password" }),
);

export type CountryCode = typeof CountryCode.Type;

export const EngagementCustomerProjectTitle = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern.annotate({ identifier: "EngagementCustomerProjectTitle" }),
    ),
);

export type EngagementCustomerProjectTitle =
  typeof EngagementCustomerProjectTitle.Type;

export const EngagementCustomerBusinessProblem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      schemaPattern_17.annotate({
        identifier: "EngagementCustomerBusinessProblem",
      }),
    ),
  );

export type EngagementCustomerBusinessProblem =
  typeof EngagementCustomerBusinessProblem.Type;

export const LeadIndustry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "LeadIndustry" }),
  ),
);

export type LeadIndustry = typeof LeadIndustry.Type;

export const LeadWebsiteUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "LeadWebsiteUrl" }),
  ),
);

export type LeadWebsiteUrl = typeof LeadWebsiteUrl.Type;

export const AwsMaturity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "AwsMaturity" }),
  ),
);

export type AwsMaturity = typeof AwsMaturity.Type;

export const LeadMarketSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "LeadMarketSegment" }),
  ),
);

export type LeadMarketSegment = typeof LeadMarketSegment.Type;

export const EngagementUseCase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "EngagementUseCase" }),
  ),
);

export type EngagementUseCase = typeof EngagementUseCase.Type;

export const LeadBusinessProblem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMaxCodePoints(2000).annotate({
      identifier: "LeadBusinessProblem",
    }),
  ),
);

export type LeadBusinessProblem = typeof LeadBusinessProblem.Type;

export const MonetaryAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_39.annotate({ identifier: "MonetaryAmount" }),
  ),
);

export type MonetaryAmount = typeof MonetaryAmount.Type;

export const SenderContactEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_50.annotate({ identifier: "SenderContactEmail" }),
  ),
);

export type SenderContactEmail = typeof SenderContactEmail.Type;

export const ProspectingAccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({
      identifier: "ProspectingAccountName",
    }),
  ),
);

export type ProspectingAccountName = typeof ProspectingAccountName.Type;

export const ProspectingGeo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "ProspectingGeo" }),
  ),
);

export type ProspectingGeo = typeof ProspectingGeo.Type;

export const ProspectingRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "ProspectingRegion" }),
  ),
);

export type ProspectingRegion = typeof ProspectingRegion.Type;

export const ProspectingSubRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({
      identifier: "ProspectingSubRegion",
    }),
  ),
);

export type ProspectingSubRegion = typeof ProspectingSubRegion.Type;

export const ProspectingSubIndustry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({
      identifier: "ProspectingSubIndustry",
    }),
  ),
);

export type ProspectingSubIndustry = typeof ProspectingSubIndustry.Type;

export const ProspectingSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "ProspectingSegment" }),
  ),
);

export type ProspectingSegment = typeof ProspectingSegment.Type;

export const ProspectingCompanySize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({
      identifier: "ProspectingCompanySize",
    }),
  ),
);

export type ProspectingCompanySize = typeof ProspectingCompanySize.Type;

export const ProspectingPublicProfileSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMaxCodePoints(5000).annotate({
        identifier: "ProspectingPublicProfileSummary",
      }),
    ),
);

export type ProspectingPublicProfileSummary =
  typeof ProspectingPublicProfileSummary.Type;

export const EngagementScoreLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({
      identifier: "EngagementScoreLevel",
    }),
  ),
);

export type EngagementScoreLevel = typeof EngagementScoreLevel.Type;

export const LeadCountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMaxCodePoints(10).annotate({ identifier: "LeadCountryCode" }),
  ),
);

export type LeadCountryCode = typeof LeadCountryCode.Type;

export const LeadJobTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "LeadJobTitle" }),
  ),
);

export type LeadJobTitle = typeof LeadJobTitle.Type;

export const LeadEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "LeadEmail" }),
  ),
);

export type LeadEmail = typeof LeadEmail.Type;

export const LeadPhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "LeadPhoneNumber" }),
  ),
);

export type LeadPhoneNumber = typeof LeadPhoneNumber.Type;

export const GetSellingSystemSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
    }),
);

export type GetSellingSystemSettingsRequest =
  typeof GetSellingSystemSettingsRequest.Type;

export const AcceptEngagementInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      Identifier: EngagementInvitationArnOrIdentifier,
    }),
  );

export type AcceptEngagementInvitationRequest =
  typeof AcceptEngagementInvitationRequest.Type;

export const GetEngagementInvitationRequest = AcceptEngagementInvitationRequest;

export type GetEngagementInvitationRequest =
  typeof GetEngagementInvitationRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    Reason: Schema_optionalKey(AccessDeniedExceptionErrorCode),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const CreateOpportunityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: OpportunityIdentifier,
    PartnerOpportunityIdentifier: Schema_optionalKey(Schema_String),
    LastModifiedDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type CreateOpportunityResponse = typeof CreateOpportunityResponse.Type;

export const GetAwsOpportunitySummaryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      RelatedOpportunityIdentifier: OpportunityIdentifier,
    }),
);

export type GetAwsOpportunitySummaryRequest =
  typeof GetAwsOpportunitySummaryRequest.Type;

export const GetOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    Identifier: OpportunityIdentifier,
  }),
);

export type GetOpportunityRequest = typeof GetOpportunityRequest.Type;

export const UpdateOpportunityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: OpportunityIdentifier,
    LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type UpdateOpportunityResponse = typeof UpdateOpportunityResponse.Type;

export const AssociateOpportunityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      OpportunityIdentifier: OpportunityIdentifier,
      RelatedEntityType: RelatedEntityType,
      RelatedEntityIdentifier: Schema_String.check(schemaPattern),
    }),
);

export type AssociateOpportunityRequest =
  typeof AssociateOpportunityRequest.Type;

export const DisassociateOpportunityRequest = AssociateOpportunityRequest;

export type DisassociateOpportunityRequest =
  typeof DisassociateOpportunityRequest.Type;

export const CreateEngagementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(EngagementIdentifier),
    Arn: Schema_optionalKey(EngagementArn),
    ModifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type CreateEngagementResponse = typeof CreateEngagementResponse.Type;

export const GetEngagementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    Identifier: EngagementArnOrIdentifier,
  }),
);

export type GetEngagementRequest = typeof GetEngagementRequest.Type;

export const ListEngagementMembersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      Identifier: EngagementArnOrIdentifier,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 5 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListEngagementMembersRequest =
  typeof ListEngagementMembersRequest.Type;

export const CreateEngagementContextResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      EngagementArn: Schema_optionalKey(EngagementArn),
      EngagementLastModifiedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ContextId: Schema_optionalKey(EngagementContextIdentifier),
    }),
);

export type CreateEngagementContextResponse =
  typeof CreateEngagementContextResponse.Type;

export const UpdateEngagementContextResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EngagementId: EngagementIdentifier,
      EngagementArn: EngagementArn,
      EngagementLastModifiedAt: Schema_String.annotate({ format: "date-time" }),
      ContextId: EngagementContextIdentifier,
    }),
);

export type UpdateEngagementContextResponse =
  typeof UpdateEngagementContextResponse.Type;

export const CreateEngagementInvitationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: EngagementInvitationIdentifier,
      Arn: EngagementInvitationArn,
    }),
  );

export type CreateEngagementInvitationResponse =
  typeof CreateEngagementInvitationResponse.Type;

export const CreateResourceSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      EngagementIdentifier: EngagementIdentifier,
      ResourceType: ResourceType,
      ResourceIdentifier: ResourceIdentifier,
      ResourceSnapshotTemplateIdentifier: ResourceTemplateName,
      ClientToken: ClientToken,
    }),
);

export type CreateResourceSnapshotRequest =
  typeof CreateResourceSnapshotRequest.Type;

export const GetResourceSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    EngagementIdentifier: EngagementIdentifier,
    ResourceType: ResourceType,
    ResourceIdentifier: ResourceIdentifier,
    ResourceSnapshotTemplateIdentifier: ResourceTemplateName,
    Revision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type GetResourceSnapshotRequest = typeof GetResourceSnapshotRequest.Type;

export const CreateResourceSnapshotResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(ResourceArn),
      Revision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
);

export type CreateResourceSnapshotResponse =
  typeof CreateResourceSnapshotResponse.Type;

export const DeleteResourceSnapshotJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      ResourceSnapshotJobIdentifier: ResourceSnapshotJobIdentifier,
    }),
  );

export type DeleteResourceSnapshotJobRequest =
  typeof DeleteResourceSnapshotJobRequest.Type;

export const GetResourceSnapshotJobRequest = DeleteResourceSnapshotJobRequest;

export type GetResourceSnapshotJobRequest =
  typeof GetResourceSnapshotJobRequest.Type;

export const StartResourceSnapshotJobRequest = DeleteResourceSnapshotJobRequest;

export type StartResourceSnapshotJobRequest =
  typeof StartResourceSnapshotJobRequest.Type;

export const StopResourceSnapshotJobRequest = DeleteResourceSnapshotJobRequest;

export type StopResourceSnapshotJobRequest =
  typeof StopResourceSnapshotJobRequest.Type;

export const CreateResourceSnapshotJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(ResourceSnapshotJobIdentifier),
      Arn: Schema_optionalKey(ResourceSnapshotJobArn),
    }),
  );

export type CreateResourceSnapshotJobResponse =
  typeof CreateResourceSnapshotJobResponse.Type;

export const SubmitOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    Identifier: OpportunityIdentifier,
    InvolvementType: SalesInvolvementType,
    Visibility: Schema_optionalKey(Visibility),
  }),
);

export type SubmitOpportunityRequest = typeof SubmitOpportunityRequest.Type;

export const AwsSubmission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvolvementType: SalesInvolvementType,
    Visibility: Schema_optionalKey(Visibility),
  }).annotate({ identifier: "AwsSubmission" }),
);

export type AwsSubmission = typeof AwsSubmission.Type;

export const ListEngagementResourceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      EngagementIdentifier: Schema_optionalKey(EngagementIdentifier),
      ResourceType: Schema_optionalKey(ResourceType),
      ResourceIdentifier: Schema_optionalKey(ResourceIdentifier),
      CreatedBy: Schema_optionalKey(AwsAccount),
    }),
  );

export type ListEngagementResourceAssociationsRequest =
  typeof ListEngagementResourceAssociationsRequest.Type;

export const ListResourceSnapshotsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      EngagementIdentifier: EngagementIdentifier,
      ResourceType: Schema_optionalKey(ResourceType),
      ResourceIdentifier: Schema_optionalKey(ResourceIdentifier),
      ResourceSnapshotTemplateIdentifier:
        Schema_optionalKey(ResourceTemplateName),
      CreatedBy: Schema_optionalKey(AwsAccount),
    }),
);

export type ListResourceSnapshotsRequest =
  typeof ListResourceSnapshotsRequest.Type;

export const EngagementResourceAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      ResourceType: Schema_optionalKey(ResourceType),
      ResourceId: Schema_optionalKey(ResourceIdentifier),
      CreatedBy: Schema_optionalKey(AwsAccount),
    }).annotate({ identifier: "EngagementResourceAssociationSummary" }),
  );

export type EngagementResourceAssociationSummary =
  typeof EngagementResourceAssociationSummary.Type;

export const EngagementSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(EngagementArn),
    Id: Schema_optionalKey(EngagementIdentifier),
    Title: Schema_optionalKey(EngagementTitle),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CreatedBy: Schema_optionalKey(AwsAccount),
    MemberCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ModifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ModifiedBy: Schema_optionalKey(AwsAccount),
    ContextTypes: Schema_optionalKey(
      Schema_Array(EngagementContextType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "EngagementSummary" }),
);

export type EngagementSummary = typeof EngagementSummary.Type;

export const RejectEngagementInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      Identifier: EngagementInvitationArnOrIdentifier,
      RejectionReason: Schema_optionalKey(RejectionReasonString),
    }),
  );

export type RejectEngagementInvitationRequest =
  typeof RejectEngagementInvitationRequest.Type;

export const GetProspectingFromEngagementTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      TaskIdentifier: ProspectingTaskIdentifier,
    }),
  );

export type GetProspectingFromEngagementTaskRequest =
  typeof GetProspectingFromEngagementTaskRequest.Type;

export const StartProspectingFromEngagementTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      Identifiers: Schema_Array(EngagementIdentifier).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      TaskName: TaskName,
      ClientToken: ClientToken,
    }),
  );

export type StartProspectingFromEngagementTaskRequest =
  typeof StartProspectingFromEngagementTaskRequest.Type;

export const ProspectingTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskId: ProspectingTaskIdentifier,
    TaskArn: ProspectingTaskArn,
    TaskName: TaskName,
    StartTime: Schema_String.annotate({ format: "date-time" }),
    EndTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    TotalEngagementCount: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    CompletedEngagementCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    FailedEngagementCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
  }).annotate({ identifier: "ProspectingTaskSummary" }),
);

export type ProspectingTaskSummary = typeof ProspectingTaskSummary.Type;

export const GetResourceSnapshotJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      Id: Schema_optionalKey(ResourceSnapshotJobIdentifier),
      Arn: Schema_optionalKey(ResourceSnapshotJobArn),
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      ResourceType: Schema_optionalKey(ResourceType),
      ResourceId: Schema_optionalKey(ResourceIdentifier),
      ResourceArn: Schema_optionalKey(ResourceArn),
      ResourceSnapshotTemplateName: Schema_optionalKey(ResourceTemplateName),
      CreatedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Status: Schema_optionalKey(ResourceSnapshotJobStatus),
      LastSuccessfulExecutionDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastFailure: Schema_optionalKey(Schema_String),
    }),
);

export type GetResourceSnapshotJobResponse =
  typeof GetResourceSnapshotJobResponse.Type;

export const ResourceSnapshotJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResourceSnapshotJobIdentifier),
    Arn: Schema_optionalKey(ResourceSnapshotJobArn),
    EngagementId: Schema_optionalKey(EngagementIdentifier),
    Status: Schema_optionalKey(ResourceSnapshotJobStatus),
  }).annotate({ identifier: "ResourceSnapshotJobSummary" }),
);

export type ResourceSnapshotJobSummary = typeof ResourceSnapshotJobSummary.Type;

export const GetSellingSystemSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      ResourceSnapshotJobRoleArn: Schema_optionalKey(
        ResourceSnapshotJobRoleArn,
      ),
    }),
  );

export type GetSellingSystemSettingsResponse =
  typeof GetSellingSystemSettingsResponse.Type;

export const PutSellingSystemSettingsResponse =
  GetSellingSystemSettingsResponse;

export type PutSellingSystemSettingsResponse =
  typeof PutSellingSystemSettingsResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutSellingSystemSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      ResourceSnapshotJobRoleIdentifier: Schema_optionalKey(
        ResourceSnapshotJobRoleIdentifier,
      ),
    }),
);

export type PutSellingSystemSettingsRequest =
  typeof PutSellingSystemSettingsRequest.Type;

export const StartEngagementByAcceptingInvitationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: Schema_optionalKey(TaskIdentifier),
      TaskArn: Schema_optionalKey(TaskArn),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskStatus: Schema_optionalKey(TaskStatus),
      Message: Schema_optionalKey(Schema_String),
      ReasonCode: Schema_optionalKey(ReasonCode),
      OpportunityId: Schema_optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: Schema_optionalKey(ResourceSnapshotJobIdentifier),
      EngagementInvitationId: Schema_optionalKey(
        EngagementInvitationIdentifier,
      ),
    }),
  );

export type StartEngagementByAcceptingInvitationTaskResponse =
  typeof StartEngagementByAcceptingInvitationTaskResponse.Type;

export const StartEngagementFromOpportunityTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: Schema_optionalKey(TaskIdentifier),
      TaskArn: Schema_optionalKey(TaskArn),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskStatus: Schema_optionalKey(TaskStatus),
      Message: Schema_optionalKey(Schema_String),
      ReasonCode: Schema_optionalKey(ReasonCode),
      OpportunityId: Schema_optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: Schema_optionalKey(ResourceSnapshotJobIdentifier),
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      EngagementInvitationId: Schema_optionalKey(
        EngagementInvitationIdentifier,
      ),
    }),
  );

export type StartEngagementFromOpportunityTaskResponse =
  typeof StartEngagementFromOpportunityTaskResponse.Type;

export const StartOpportunityFromEngagementTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: Schema_optionalKey(TaskIdentifier),
      TaskArn: Schema_optionalKey(TaskArn),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskStatus: Schema_optionalKey(TaskStatus),
      Message: Schema_optionalKey(Schema_String),
      ReasonCode: Schema_optionalKey(ReasonCode),
      OpportunityId: Schema_optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: Schema_optionalKey(ResourceSnapshotJobIdentifier),
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      ContextId: Schema_optionalKey(ContextIdentifier),
    }),
  );

export type StartOpportunityFromEngagementTaskResponse =
  typeof StartOpportunityFromEngagementTaskResponse.Type;

export const ListEngagementByAcceptingInvitationTaskSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: Schema_optionalKey(TaskIdentifier),
      TaskArn: Schema_optionalKey(TaskArn),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskStatus: Schema_optionalKey(TaskStatus),
      Message: Schema_optionalKey(Schema_String),
      ReasonCode: Schema_optionalKey(ReasonCode),
      OpportunityId: Schema_optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: Schema_optionalKey(ResourceSnapshotJobIdentifier),
      EngagementInvitationId: Schema_optionalKey(
        EngagementInvitationIdentifier,
      ),
    }).annotate({
      identifier: "ListEngagementByAcceptingInvitationTaskSummary",
    }),
  );

export type ListEngagementByAcceptingInvitationTaskSummary =
  typeof ListEngagementByAcceptingInvitationTaskSummary.Type;

export const ListEngagementFromOpportunityTaskSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: Schema_optionalKey(TaskIdentifier),
      TaskArn: Schema_optionalKey(TaskArn),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskStatus: Schema_optionalKey(TaskStatus),
      Message: Schema_optionalKey(Schema_String),
      ReasonCode: Schema_optionalKey(ReasonCode),
      OpportunityId: Schema_optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: Schema_optionalKey(ResourceSnapshotJobIdentifier),
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      EngagementInvitationId: Schema_optionalKey(
        EngagementInvitationIdentifier,
      ),
    }).annotate({ identifier: "ListEngagementFromOpportunityTaskSummary" }),
  );

export type ListEngagementFromOpportunityTaskSummary =
  typeof ListEngagementFromOpportunityTaskSummary.Type;

export const ListOpportunityFromEngagementTaskSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: Schema_optionalKey(TaskIdentifier),
      TaskArn: Schema_optionalKey(TaskArn),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TaskStatus: Schema_optionalKey(TaskStatus),
      Message: Schema_optionalKey(Schema_String),
      ReasonCode: Schema_optionalKey(ReasonCode),
      OpportunityId: Schema_optionalKey(OpportunityIdentifier),
      ResourceSnapshotJobId: Schema_optionalKey(ResourceSnapshotJobIdentifier),
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      ContextId: Schema_optionalKey(ContextIdentifier),
    }).annotate({ identifier: "ListOpportunityFromEngagementTaskSummary" }),
  );

export type ListOpportunityFromEngagementTaskSummary =
  typeof ListOpportunityFromEngagementTaskSummary.Type;

export const StartProspectingFromEngagementTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifiers: Schema_Array(EngagementIdentifier).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      TaskName: TaskName,
      Message: Schema_optionalKey(Schema_String),
      ReasonCode: Schema_optionalKey(Schema_String),
      StartTime: Schema_String.annotate({ format: "date-time" }),
      TaskId: Schema_optionalKey(ProspectingTaskIdentifier),
      TaskArn: Schema_optionalKey(ProspectingTaskArn),
      TaskStatus: ProspectingTaskStatus,
    }),
  );

export type StartProspectingFromEngagementTaskResponse =
  typeof StartProspectingFromEngagementTaskResponse.Type;

export const EngagementProspectingResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EngagementIdentifier: EngagementIdentifier,
      EngagementContextId: Schema_optionalKey(
        Schema_String.check(schemaPattern_25),
      ),
      Status: ProspectingTaskStatus,
      ReasonCode: Schema_optionalKey(Schema_String),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "EngagementProspectingResult" }),
);

export type EngagementProspectingResult =
  typeof EngagementProspectingResult.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ValidationExceptionError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldName: Schema_optionalKey(Schema_String),
    Message: Schema_String,
    Code: ValidationExceptionErrorCode,
  }).annotate({ identifier: "ValidationExceptionError" }),
);

export type ValidationExceptionError = typeof ValidationExceptionError.Type;

export const AssigneeContact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Email: Email,
    FirstName: Name,
    LastName: Name,
    Phone: Schema_optionalKey(PhoneNumber),
    BusinessTitle: JobTitle,
  }).annotate({ identifier: "AssigneeContact" }),
);

export type AssigneeContact = typeof AssigneeContact.Type;

export const Contact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Email: Schema_optionalKey(Email),
    FirstName: Schema_optionalKey(Name),
    LastName: Schema_optionalKey(Name),
    BusinessTitle: Schema_optionalKey(JobTitle),
    Phone: Schema_optionalKey(PhoneNumber),
  }).annotate({ identifier: "Contact" }),
);

export type Contact = typeof Contact.Type;

export const Marketing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CampaignName: Schema_optionalKey(Schema_String),
    Source: Schema_optionalKey(MarketingSource),
    UseCases: Schema_optionalKey(Schema_Array(Schema_String)),
    Channels: Schema_optionalKey(Schema_Array(Channel)),
    AwsFundingUsed: Schema_optionalKey(AwsFundingUsed),
  }).annotate({ identifier: "Marketing" }),
);

export type Marketing = typeof Marketing.Type;

export const TargetCloseDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterTargetCloseDate: Schema_optionalKey(DateShape),
    BeforeTargetCloseDate: Schema_optionalKey(DateShape),
  }).annotate({ identifier: "TargetCloseDateFilter" }),
);

export type TargetCloseDateFilter = typeof TargetCloseDateFilter.Type;

export const LifeCycleForView = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetCloseDate: Schema_optionalKey(DateShape),
    ReviewStatus: Schema_optionalKey(ReviewStatus),
    Stage: Schema_optionalKey(Stage),
    NextSteps: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
  }).annotate({ identifier: "LifeCycleForView" }),
);

export type LifeCycleForView = typeof LifeCycleForView.Type;

export const LifeCycleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Stage: Schema_optionalKey(Stage),
    ClosedLostReason: Schema_optionalKey(ClosedLostReason),
    NextSteps: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
    TargetCloseDate: Schema_optionalKey(DateShape),
    ReviewStatus: Schema_optionalKey(ReviewStatus),
    ReviewComments: Schema_optionalKey(Schema_String),
    ReviewStatusReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LifeCycleSummary" }),
);

export type LifeCycleSummary = typeof LifeCycleSummary.Type;

export const LifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Stage: Schema_optionalKey(Stage),
    ClosedLostReason: Schema_optionalKey(ClosedLostReason),
    NextSteps: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
    TargetCloseDate: Schema_optionalKey(DateShape),
    ReviewStatus: Schema_optionalKey(ReviewStatus),
    ReviewComments: Schema_optionalKey(Schema_String),
    ReviewStatusReason: Schema_optionalKey(Schema_String),
    NextStepsHistory: Schema_optionalKey(
      Schema_Array(NextStepsHistory).check(Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "LifeCycle" }),
);

export type LifeCycle = typeof LifeCycle.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AwsOpportunityLifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetCloseDate: Schema_optionalKey(DateShape),
    ClosedLostReason: Schema_optionalKey(AwsClosedLostReason),
    Stage: Schema_optionalKey(AwsOpportunityStage),
    NextSteps: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
    NextStepsHistory: Schema_optionalKey(
      Schema_Array(ProfileNextStepsHistory).check(Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "AwsOpportunityLifeCycle" }),
);

export type AwsOpportunityLifeCycle = typeof AwsOpportunityLifeCycle.Type;

export const AwsTeamMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Email: Schema_optionalKey(Email),
    FirstName: Schema_optionalKey(Name),
    LastName: Schema_optionalKey(Name),
    BusinessTitle: Schema_optionalKey(AwsMemberBusinessTitle),
  }).annotate({ identifier: "AwsTeamMember" }),
);

export type AwsTeamMember = typeof AwsTeamMember.Type;

export const AwsOpportunityRelatedEntities = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsProducts: Schema_optionalKey(Schema_Array(Schema_String)),
      Solutions: Schema_optionalKey(Schema_Array(SolutionIdentifier)),
      AwsMarketplaceSolutions: Schema_optionalKey(
        Schema_Array(AwsMarketplaceSolutionIdentifier),
      ),
      AwsMarketplaceProducts: Schema_optionalKey(
        Schema_Array(AwsMarketplaceProductArn),
      ),
    }).annotate({ identifier: "AwsOpportunityRelatedEntities" }),
);

export type AwsOpportunityRelatedEntities =
  typeof AwsOpportunityRelatedEntities.Type;

export const EngagementMemberSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CompanyName: Schema_optionalKey(MemberCompanyName),
    WebsiteUrl: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EngagementMemberSummary" }),
);

export type EngagementMemberSummary = typeof EngagementMemberSummary.Type;

export const EngagementMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CompanyName: Schema_optionalKey(MemberCompanyName),
    WebsiteUrl: Schema_optionalKey(Schema_String),
    AccountId: Schema_optionalKey(AwsAccount),
  }).annotate({ identifier: "EngagementMember" }),
);

export type EngagementMember = typeof EngagementMember.Type;

export const RelatedEntityIdentifiers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsMarketplaceOffers: Schema_optionalKey(
      Schema_Array(AwsMarketplaceOfferIdentifier),
    ),
    AwsMarketplaceOfferSets: Schema_optionalKey(
      Schema_Array(AwsMarketplaceOfferSetIdentifier),
    ),
    Solutions: Schema_optionalKey(Schema_Array(SolutionIdentifier)),
    AwsProducts: Schema_optionalKey(Schema_Array(Schema_String)),
    AwsMarketplaceSolutions: Schema_optionalKey(
      Schema_Array(AwsMarketplaceSolutionIdentifier),
    ),
    AwsMarketplaceProducts: Schema_optionalKey(
      Schema_Array(AwsMarketplaceProductArn),
    ),
  }).annotate({ identifier: "RelatedEntityIdentifiers" }),
);

export type RelatedEntityIdentifiers = typeof RelatedEntityIdentifiers.Type;

export const ListTasksSortBase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortOrder: SortOrder,
    SortBy: ListTasksSortName,
  }).annotate({ identifier: "ListTasksSortBase" }),
);

export type ListTasksSortBase = typeof ListTasksSortBase.Type;

export const OpportunityEngagementInvitationSort =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SortOrder: SortOrder,
      SortBy: OpportunityEngagementInvitationSortName,
    }).annotate({ identifier: "OpportunityEngagementInvitationSort" }),
  );

export type OpportunityEngagementInvitationSort =
  typeof OpportunityEngagementInvitationSort.Type;

export const EngagementSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortOrder: SortOrder,
    SortBy: EngagementSortName,
  }).annotate({ identifier: "EngagementSort" }),
);

export type EngagementSort = typeof EngagementSort.Type;

export const OpportunitySort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortOrder: SortOrder,
    SortBy: OpportunitySortName,
  }).annotate({ identifier: "OpportunitySort" }),
);

export type OpportunitySort = typeof OpportunitySort.Type;

export const ProspectingFromEngagementTaskSort =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SortOrder: SortOrder,
      SortBy: ProspectingFromEngagementTaskSortName,
    }).annotate({ identifier: "ProspectingFromEngagementTaskSort" }),
  );

export type ProspectingFromEngagementTaskSort =
  typeof ProspectingFromEngagementTaskSort.Type;

export const SortObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(SortBy),
    SortOrder: Schema_optionalKey(SortOrder),
  }).annotate({ identifier: "SortObject" }),
);

export type SortObject = typeof SortObject.Type;

export const ResourceSnapshotSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(ResourceSnapshotArn),
    Revision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ResourceType: Schema_optionalKey(ResourceType),
    ResourceId: Schema_optionalKey(ResourceIdentifier),
    ResourceSnapshotTemplateName: Schema_optionalKey(ResourceTemplateName),
    CreatedBy: Schema_optionalKey(AwsAccount),
  }).annotate({ identifier: "ResourceSnapshotSummary" }),
);

export type ResourceSnapshotSummary = typeof ResourceSnapshotSummary.Type;

export const SolutionSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortOrder: SortOrder,
    SortBy: SolutionSortName,
  }).annotate({ identifier: "SolutionSort" }),
);

export type SolutionSort = typeof SolutionSort.Type;

export const SolutionBase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    Id: SolutionIdentifier,
    Arn: Schema_optionalKey(SolutionArn),
    Name: Schema_String,
    Status: SolutionStatus,
    Category: Schema_String,
    CreatedDate: Schema_String.annotate({ format: "date-time" }),
    AwsMarketplaceSolutionArn: Schema_optionalKey(AwsMarketplaceSolutionArn),
  }).annotate({ identifier: "SolutionBase" }),
);

export type SolutionBase = typeof SolutionBase.Type;

export const MonetaryValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Amount: Schema_String.check(schemaPattern_39),
    CurrencyCode: CurrencyCode,
  }).annotate({ identifier: "MonetaryValue" }),
);

export type MonetaryValue = typeof MonetaryValue.Type;

export const ExpectedCustomerSpend = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Amount: Schema_optionalKey(
      Schema_String.annotate({ format: "password", default: "" }).check(
        schemaPattern_37,
      ),
    ),
    CurrencyCode: CurrencyCode,
    Frequency: PaymentFrequency,
    TargetCompany: Schema_String.check(schemaPattern_38),
    EstimationUrl: Schema_optionalKey(EstimationUrl),
  }).annotate({ identifier: "ExpectedCustomerSpend" }),
);

export type ExpectedCustomerSpend = typeof ExpectedCustomerSpend.Type;

export const ExpectedContractDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Term: ExpectedContractDurationTerm,
    Value: Schema_String,
  }).annotate({ identifier: "ExpectedContractDuration" }),
);

export type ExpectedContractDuration = typeof ExpectedContractDuration.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String,
    Details: Schema_String,
    Attributes: Schema_optionalKey(RecommendationAttributeMap),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const AccountReceiver = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Alias: Schema_optionalKey(Alias),
    AwsAccountId: AwsAccount,
  }).annotate({ identifier: "AccountReceiver" }),
);

export type AccountReceiver = typeof AccountReceiver.Type;

export const EngagementCustomer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Industry: Industry,
    CompanyName: CompanyName,
    WebsiteUrl: CompanyWebsiteUrl,
    CountryCode: CountryCode,
  }).annotate({ identifier: "EngagementCustomer" }),
);

export type EngagementCustomer = typeof EngagementCustomer.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    City: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
    PostalCode: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_46),
    ),
    StateOrRegion: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    CountryCode: Schema_optionalKey(CountryCode),
    StreetAddress: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
  }).annotate({ identifier: "Address" }),
);

export type Address = typeof Address.Type;

export const AddressSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    City: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
    PostalCode: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_46),
    ),
    StateOrRegion: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    CountryCode: Schema_optionalKey(CountryCode),
  }).annotate({ identifier: "AddressSummary" }),
);

export type AddressSummary = typeof AddressSummary.Type;

export const EngagementCustomerProjectDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Title: EngagementCustomerProjectTitle,
      BusinessProblem: EngagementCustomerBusinessProblem,
      TargetCompletionDate: Schema_String.check(schemaPattern_40),
    }).annotate({ identifier: "EngagementCustomerProjectDetails" }),
  );

export type EngagementCustomerProjectDetails =
  typeof EngagementCustomerProjectDetails.Type;

export const LeadInvitationCustomer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Industry: Schema_optionalKey(LeadIndustry),
    CompanyName: CompanyName,
    WebsiteUrl: Schema_optionalKey(LeadWebsiteUrl),
    CountryCode: Schema_optionalKey(
      Schema_String.annotate({ format: "password", default: "" }).check(
        Schema_isMaxCodePoints(10),
      ),
    ),
    AwsMaturity: Schema_optionalKey(AwsMaturity),
    MarketSegment: Schema_optionalKey(LeadMarketSegment),
  }).annotate({ identifier: "LeadInvitationCustomer" }),
);

export type LeadInvitationCustomer = typeof LeadInvitationCustomer.Type;

export const LeadInvitationInteraction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceType: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_10),
    ),
    SourceId: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_10),
    ),
    SourceName: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_10),
    ),
    Usecase: Schema_optionalKey(EngagementUseCase),
    ContactBusinessTitle: JobTitle,
  }).annotate({ identifier: "LeadInvitationInteraction" }),
);

export type LeadInvitationInteraction = typeof LeadInvitationInteraction.Type;

export const AmountMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MonetaryAmount).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AmountMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AmountMap = typeof AmountMap.Type;

export const AwsProductOptimization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_String,
    SavingsAmount: MonetaryAmount,
  }).annotate({ identifier: "AwsProductOptimization" }),
);

export type AwsProductOptimization = typeof AwsProductOptimization.Type;

export const SenderContact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Email: SenderContactEmail,
    FirstName: Schema_optionalKey(Name),
    LastName: Schema_optionalKey(Name),
    BusinessTitle: Schema_optionalKey(JobTitle),
    Phone: Schema_optionalKey(PhoneNumber),
  }).annotate({ identifier: "SenderContact" }),
);

export type SenderContact = typeof SenderContact.Type;

export const ProspectingResultCustomer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountName: Schema_optionalKey(ProspectingAccountName),
    Geo: Schema_optionalKey(ProspectingGeo),
    Region: Schema_optionalKey(ProspectingRegion),
    SubRegion: Schema_optionalKey(ProspectingSubRegion),
    Country: Schema_optionalKey(CountryCode),
    Industry: Schema_optionalKey(Industry),
    SubIndustry: Schema_optionalKey(ProspectingSubIndustry),
    Segment: Schema_optionalKey(ProspectingSegment),
    CompanySize: Schema_optionalKey(ProspectingCompanySize),
    EligiblePrograms: Schema_optionalKey(Schema_Array(Schema_String)),
    PublicProfileSummary: Schema_optionalKey(ProspectingPublicProfileSummary),
  }).annotate({ identifier: "ProspectingResultCustomer" }),
);

export type ProspectingResultCustomer = typeof ProspectingResultCustomer.Type;

export const ProspectingInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MarketplaceEngagementScore: Schema_optionalKey(EngagementScoreLevel),
    SolutionScore: Schema_optionalKey(Schema_String),
    SolutionCategory: Schema_optionalKey(Schema_String),
    SolutionSubCategory: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ProspectingInsights" }),
);

export type ProspectingInsights = typeof ProspectingInsights.Type;

export const LeadAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    City: Schema_optionalKey(Schema_String.check(Schema_isMaxCodePoints(255))),
    PostalCode: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(20)),
    ),
    StateOrRegion: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(255)),
    ),
    CountryCode: Schema_optionalKey(LeadCountryCode),
  }).annotate({ identifier: "LeadAddress" }),
);

export type LeadAddress = typeof LeadAddress.Type;

export const LeadContact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BusinessTitle: LeadJobTitle,
    Email: LeadEmail,
    FirstName: Name,
    LastName: Name,
    Phone: Schema_optionalKey(LeadPhoneNumber),
  }).annotate({ identifier: "LeadContact" }),
);

export type LeadContact = typeof LeadContact.Type;

export const ListEngagementResourceAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EngagementResourceAssociationSummaries: Schema_Array(
        EngagementResourceAssociationSummary,
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListEngagementResourceAssociationsResponse =
  typeof ListEngagementResourceAssociationsResponse.Type;

export const ListEngagementsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngagementSummaryList: Schema_Array(EngagementSummary),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListEngagementsResponse = typeof ListEngagementsResponse.Type;

export const ListProspectingFromEngagementTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String.check(schemaPattern_4)),
      TaskSummaries: Schema_Array(ProspectingTaskSummary),
    }),
  );

export type ListProspectingFromEngagementTasksResponse =
  typeof ListProspectingFromEngagementTasksResponse.Type;

export const ListResourceSnapshotJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceSnapshotJobSummaries: Schema_Array(ResourceSnapshotJobSummary),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListResourceSnapshotJobsResponse =
  typeof ListResourceSnapshotJobsResponse.Type;

export const ListEngagementByAcceptingInvitationTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskSummaries: Schema_optionalKey(
        Schema_Array(ListEngagementByAcceptingInvitationTaskSummary),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListEngagementByAcceptingInvitationTasksResponse =
  typeof ListEngagementByAcceptingInvitationTasksResponse.Type;

export const ListEngagementFromOpportunityTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskSummaries: Schema_optionalKey(
        Schema_Array(ListEngagementFromOpportunityTaskSummary),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListEngagementFromOpportunityTasksResponse =
  typeof ListEngagementFromOpportunityTasksResponse.Type;

export const ListOpportunityFromEngagementTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskSummaries: Schema_optionalKey(
        Schema_Array(ListOpportunityFromEngagementTaskSummary),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListOpportunityFromEngagementTasksResponse =
  typeof ListOpportunityFromEngagementTasksResponse.Type;

export const GetProspectingFromEngagementTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: ProspectingTaskIdentifier,
      TaskArn: ProspectingTaskArn,
      TaskName: TaskName,
      StartTime: Schema_String.annotate({ format: "date-time" }),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Engagements: Schema_Array(EngagementProspectingResult),
    }),
  );

export type GetProspectingFromEngagementTaskResponse =
  typeof GetProspectingFromEngagementTaskResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: ValidationExceptionReason,
    ErrorList: Schema_optionalKey(Schema_Array(ValidationExceptionError)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AssignOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    Identifier: OpportunityIdentifier,
    Assignee: AssigneeContact,
  }),
);

export type AssignOpportunityRequest = typeof AssignOpportunityRequest.Type;

export const AwsOpportunityCustomer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Contacts: Schema_optionalKey(Schema_Array(Contact)),
  }).annotate({ identifier: "AwsOpportunityCustomer" }),
);

export type AwsOpportunityCustomer = typeof AwsOpportunityCustomer.Type;

export const CreateResourceSnapshotJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      EngagementIdentifier: EngagementIdentifier,
      ResourceType: ResourceType,
      ResourceIdentifier: ResourceIdentifier,
      ResourceSnapshotTemplateIdentifier: ResourceTemplateName,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreateResourceSnapshotJobRequest =
  typeof CreateResourceSnapshotJobRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_Array(Tag).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(200),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const StartEngagementByAcceptingInvitationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      Identifier: EngagementInvitationArnOrIdentifier,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
  );

export type StartEngagementByAcceptingInvitationTaskRequest =
  typeof StartEngagementByAcceptingInvitationTaskRequest.Type;

export const StartEngagementFromOpportunityTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      Identifier: OpportunityIdentifier,
      AwsSubmission: AwsSubmission,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
  );

export type StartEngagementFromOpportunityTaskRequest =
  typeof StartEngagementFromOpportunityTaskRequest.Type;

export const StartOpportunityFromEngagementTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      Identifier: EngagementArnOrIdentifier,
      ContextIdentifier: ContextIdentifier,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
  );

export type StartOpportunityFromEngagementTaskRequest =
  typeof StartOpportunityFromEngagementTaskRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListEngagementMembersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EngagementMemberList: Schema_Array(EngagementMember).check(
        Schema_isMaxLength(10),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListEngagementMembersResponse =
  typeof ListEngagementMembersResponse.Type;

export const ListEngagementByAcceptingInvitationTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String.check(schemaPattern_4)),
      Sort: Schema_optionalKey(ListTasksSortBase),
      Catalog: CatalogIdentifier,
      TaskStatus: Schema_optionalKey(
        Schema_Array(TaskStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
      OpportunityIdentifier: Schema_optionalKey(
        Schema_Array(OpportunityIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      EngagementInvitationIdentifier: Schema_optionalKey(
        Schema_Array(EngagementInvitationArnOrIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      TaskIdentifier: Schema_optionalKey(
        Schema_Array(TaskArnOrIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type ListEngagementByAcceptingInvitationTasksRequest =
  typeof ListEngagementByAcceptingInvitationTasksRequest.Type;

export const ListEngagementFromOpportunityTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String.check(schemaPattern_4)),
      Sort: Schema_optionalKey(ListTasksSortBase),
      Catalog: CatalogIdentifier,
      TaskStatus: Schema_optionalKey(
        Schema_Array(TaskStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
      TaskIdentifier: Schema_optionalKey(
        Schema_Array(TaskArnOrIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      OpportunityIdentifier: Schema_optionalKey(
        Schema_Array(OpportunityIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      EngagementIdentifier: Schema_optionalKey(
        Schema_Array(EngagementArnOrIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type ListEngagementFromOpportunityTasksRequest =
  typeof ListEngagementFromOpportunityTasksRequest.Type;

export const ListOpportunityFromEngagementTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String.check(schemaPattern_4)),
      Sort: Schema_optionalKey(ListTasksSortBase),
      Catalog: CatalogIdentifier,
      TaskStatus: Schema_optionalKey(
        Schema_Array(TaskStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
      TaskIdentifier: Schema_optionalKey(
        Schema_Array(TaskArnOrIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      OpportunityIdentifier: Schema_optionalKey(
        Schema_Array(OpportunityIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      EngagementIdentifier: Schema_optionalKey(
        Schema_Array(EngagementArnOrIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      ContextIdentifier: Schema_optionalKey(
        Schema_Array(ContextIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type ListOpportunityFromEngagementTasksRequest =
  typeof ListOpportunityFromEngagementTasksRequest.Type;

export const ListEngagementInvitationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(Schema_String),
      Sort: Schema_optionalKey(OpportunityEngagementInvitationSort),
      PayloadType: Schema_optionalKey(
        Schema_Array(EngagementInvitationPayloadType),
      ),
      ParticipantType: ParticipantType,
      Status: Schema_optionalKey(
        Schema_Array(InvitationStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      EngagementIdentifier: Schema_optionalKey(
        Schema_Array(EngagementArnOrIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      SenderAwsAccountId: Schema_optionalKey(
        Schema_Array(AwsAccount).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type ListEngagementInvitationsRequest =
  typeof ListEngagementInvitationsRequest.Type;

export const ListEngagementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    CreatedBy: Schema_optionalKey(
      Schema_Array(AwsAccount).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    ExcludeCreatedBy: Schema_optionalKey(
      Schema_Array(AwsAccount).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    ContextTypes: Schema_optionalKey(
      Schema_Array(EngagementContextType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    ExcludeContextTypes: Schema_optionalKey(
      Schema_Array(EngagementContextType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    Sort: Schema_optionalKey(EngagementSort),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(Schema_String),
    EngagementIdentifier: Schema_optionalKey(
      Schema_Array(EngagementArnOrIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
  }),
);

export type ListEngagementsRequest = typeof ListEngagementsRequest.Type;

export const ListOpportunitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(Schema_String),
    Sort: Schema_optionalKey(OpportunitySort),
    LastModifiedDate: Schema_optionalKey(LastModifiedDate),
    Identifier: Schema_optionalKey(
      Schema_Array(OpportunityIdentifier).check(Schema_isMaxLength(20)),
    ),
    LifeCycleStage: Schema_optionalKey(
      Schema_Array(Stage).check(Schema_isMaxLength(10)),
    ),
    LifeCycleReviewStatus: Schema_optionalKey(
      Schema_Array(ReviewStatus).check(Schema_isMaxLength(10)),
    ),
    CustomerCompanyName: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMaxLength(10)),
    ),
    CreatedDate: Schema_optionalKey(CreatedDateFilter),
    TargetCloseDate: Schema_optionalKey(TargetCloseDateFilter),
  }),
);

export type ListOpportunitiesRequest = typeof ListOpportunitiesRequest.Type;

export const ListProspectingFromEngagementTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(Schema_String),
      TaskIdentifier: Schema_optionalKey(
        Schema_Array(ProspectingTaskIdentifier).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      TaskName: Schema_optionalKey(
        Schema_Array(TaskName).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      StartAfter: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      StartBefore: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Sort: Schema_optionalKey(ProspectingFromEngagementTaskSort),
    }),
  );

export type ListProspectingFromEngagementTasksRequest =
  typeof ListProspectingFromEngagementTasksRequest.Type;

export const ListResourceSnapshotJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      EngagementIdentifier: Schema_optionalKey(EngagementIdentifier),
      Status: Schema_optionalKey(ResourceSnapshotJobStatus),
      Sort: Schema_optionalKey(SortObject),
    }),
);

export type ListResourceSnapshotJobsRequest =
  typeof ListResourceSnapshotJobsRequest.Type;

export const ListResourceSnapshotsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceSnapshotSummaries: Schema_Array(ResourceSnapshotSummary),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListResourceSnapshotsResponse =
  typeof ListResourceSnapshotsResponse.Type;

export const ListSolutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(Schema_String),
    Sort: Schema_optionalKey(SolutionSort),
    Status: Schema_optionalKey(
      Schema_Array(SolutionStatus).check(Schema_isMaxLength(10)),
    ),
    Identifier: Schema_optionalKey(
      Schema_Array(SolutionIdentifier).check(Schema_isMaxLength(20)),
    ),
    Category: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMaxLength(10)),
    ),
    AwsMarketplaceSolutionArn: Schema_optionalKey(
      Schema_Array(AwsMarketplaceSolutionArn).check(Schema_isMaxLength(10)),
    ),
  }),
);

export type ListSolutionsRequest = typeof ListSolutionsRequest.Type;

export const ListSolutionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SolutionSummaries: Schema_Array(SolutionBase),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListSolutionsResponse = typeof ListSolutionsResponse.Type;

export const SoftwareRevenue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryModel: Schema_optionalKey(RevenueModel),
    Value: Schema_optionalKey(MonetaryValue),
    EffectiveDate: Schema_optionalKey(DateShape),
    ExpirationDate: Schema_optionalKey(DateShape),
  }).annotate({ identifier: "SoftwareRevenue" }),
);

export type SoftwareRevenue = typeof SoftwareRevenue.Type;

export const AwsSoftwareRevenue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(MonetaryValue),
    Discount: Schema_optionalKey(Schema_String),
    EffectiveDate: Schema_optionalKey(Schema_String),
    ExpirationDate: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AwsSoftwareRevenue" }),
);

export type AwsSoftwareRevenue = typeof AwsSoftwareRevenue.Type;

export const AwsOpportunityProject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExpectedCustomerSpend: Schema_optionalKey(
      Schema_Array(ExpectedCustomerSpend).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    AwsPartition: Schema_optionalKey(AwsPartition),
  }).annotate({ identifier: "AwsOpportunityProject" }),
);

export type AwsOpportunityProject = typeof AwsOpportunityProject.Type;

export const ProjectDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BusinessProblem: EngagementCustomerBusinessProblem,
    Title: Schema_String.check(schemaPattern),
    TargetCompletionDate: DateShape,
    ExpectedCustomerSpend: Schema_Array(ExpectedCustomerSpend).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "ProjectDetails" }),
);

export type ProjectDetails = typeof ProjectDetails.Type;

export const Project = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryModels: Schema_optionalKey(Schema_Array(DeliveryModel)),
    ExpectedCustomerSpend: Schema_optionalKey(
      Schema_Array(ExpectedCustomerSpend).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    ExpectedContractDuration: Schema_optionalKey(ExpectedContractDuration),
    Title: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
    ApnPrograms: Schema_optionalKey(Schema_Array(Schema_String)),
    CustomerBusinessProblem: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
    ),
    CustomerUseCase: Schema_optionalKey(Schema_String),
    RelatedOpportunityIdentifier: Schema_optionalKey(OpportunityIdentifier),
    SalesActivities: Schema_optionalKey(Schema_Array(SalesActivity)),
    CompetitorName: Schema_optionalKey(CompetitorName),
    OtherCompetitorNames: Schema_optionalKey(
      Schema_String.check(schemaPattern_10),
    ),
    OtherSolutionDescription: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
    AdditionalComments: Schema_optionalKey(Schema_String.check(schemaPattern)),
    AwsPartition: Schema_optionalKey(AwsPartition),
  }).annotate({ identifier: "Project" }),
);

export type Project = typeof Project.Type;

export const ProjectSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryModels: Schema_optionalKey(Schema_Array(DeliveryModel)),
    ExpectedCustomerSpend: Schema_optionalKey(
      Schema_Array(ExpectedCustomerSpend).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    ExpectedContractDuration: Schema_optionalKey(ExpectedContractDuration),
  }).annotate({ identifier: "ProjectSummary" }),
);

export type ProjectSummary = typeof ProjectSummary.Type;

export const ProjectView = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryModels: Schema_optionalKey(Schema_Array(DeliveryModel)),
    ExpectedCustomerSpend: Schema_optionalKey(
      Schema_Array(ExpectedCustomerSpend).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    ExpectedContractDuration: Schema_optionalKey(ExpectedContractDuration),
    CustomerUseCase: Schema_optionalKey(Schema_String),
    SalesActivities: Schema_optionalKey(Schema_Array(SalesActivity)),
    OtherSolutionDescription: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_10),
    ),
  }).annotate({ identifier: "ProjectView" }),
);

export type ProjectView = typeof ProjectView.Type;

export const Receiver = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Account: AccountReceiver,
      }).annotate({ title: "Account" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Receiver" }),
);

export type Receiver = typeof Receiver.Type;

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Industry: Schema_optionalKey(Industry),
    OtherIndustry: Schema_optionalKey(Schema_String.check(schemaPattern_10)),
    CompanyName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    WebsiteUrl: Schema_optionalKey(WebsiteUrl),
    AwsAccountId: Schema_optionalKey(AwsAccount),
    Address: Schema_optionalKey(Address),
    Duns: Schema_optionalKey(DunsNumber),
  }).annotate({ identifier: "Account" }),
);

export type Account = typeof Account.Type;

export const AccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Industry: Schema_optionalKey(Industry),
    OtherIndustry: Schema_optionalKey(Schema_String.check(schemaPattern_10)),
    CompanyName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    WebsiteUrl: Schema_optionalKey(WebsiteUrl),
    Address: Schema_optionalKey(AddressSummary),
  }).annotate({ identifier: "AccountSummary" }),
);

export type AccountSummary = typeof AccountSummary.Type;

export const CustomerProjectsContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Customer: Schema_optionalKey(EngagementCustomer),
    Project: Schema_optionalKey(EngagementCustomerProjectDetails),
  }).annotate({ identifier: "CustomerProjectsContext" }),
);

export type CustomerProjectsContext = typeof CustomerProjectsContext.Type;

export const LeadInvitationPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Customer: LeadInvitationCustomer,
    Interaction: LeadInvitationInteraction,
  }).annotate({ identifier: "LeadInvitationPayload" }),
);

export type LeadInvitationPayload = typeof LeadInvitationPayload.Type;

export const AwsProductDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductCode: Schema_String,
    ServiceCode: Schema_optionalKey(Schema_String),
    Categories: Schema_Array(Schema_String).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(20),
    ),
    Amount: Schema_optionalKey(MonetaryAmount),
    OptimizedAmount: Schema_optionalKey(MonetaryAmount),
    PotentialSavingsAmount: Schema_optionalKey(MonetaryAmount),
    Optimizations: Schema_Array(AwsProductOptimization).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "AwsProductDetails" }),
);

export type AwsProductDetails = typeof AwsProductDetails.Type;

export const InvitationProspectingResultAws = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Customer: Schema_optionalKey(ProspectingResultCustomer),
      Insights: Schema_optionalKey(ProspectingInsights),
    }).annotate({ identifier: "InvitationProspectingResultAws" }),
);

export type InvitationProspectingResultAws =
  typeof InvitationProspectingResultAws.Type;

export const ProspectingResultAws = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Customer: Schema_optionalKey(ProspectingResultCustomer),
    Insights: Schema_optionalKey(ProspectingInsights),
    StartTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    EndTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    TaskId: Schema_optionalKey(ProspectingTaskIdentifier),
    TaskArn: Schema_optionalKey(TaskArn),
    TaskName: Schema_optionalKey(TaskName),
  }).annotate({ identifier: "ProspectingResultAws" }),
);

export type ProspectingResultAws = typeof ProspectingResultAws.Type;

export const LeadCustomer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Industry: Schema_optionalKey(LeadIndustry),
    CompanyName: CompanyName,
    WebsiteUrl: Schema_optionalKey(LeadWebsiteUrl),
    Address: Schema_optionalKey(LeadAddress),
    AwsMaturity: Schema_optionalKey(AwsMaturity),
    MarketSegment: Schema_optionalKey(LeadMarketSegment),
  }).annotate({ identifier: "LeadCustomer" }),
);

export type LeadCustomer = typeof LeadCustomer.Type;

export const LeadInteraction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceType: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_10),
    ),
    SourceId: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_10),
    ),
    SourceName: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_10),
    ),
    Usecase: Schema_optionalKey(EngagementUseCase),
    InteractionDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CustomerAction: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(
        Schema_isMaxCodePoints(255),
      ),
    ),
    BusinessProblem: Schema_optionalKey(LeadBusinessProblem),
    Contact: LeadContact,
  }).annotate({ identifier: "LeadInteraction" }),
);

export type LeadInteraction = typeof LeadInteraction.Type;

export const OpportunityInvitationPayload = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SenderContacts: Schema_optionalKey(
        Schema_Array(SenderContact).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
      ReceiverResponsibilities: Schema_Array(ReceiverResponsibility),
      Customer: EngagementCustomer,
      Project: ProjectDetails,
    }).annotate({ identifier: "OpportunityInvitationPayload" }),
);

export type OpportunityInvitationPayload =
  typeof OpportunityInvitationPayload.Type;

export const EngagementInvitationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(Schema_String),
      PayloadType: Schema_optionalKey(EngagementInvitationPayloadType),
      Id: EngagementInvitationArnOrIdentifier,
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      EngagementTitle: Schema_optionalKey(EngagementTitle),
      Status: Schema_optionalKey(InvitationStatus),
      InvitationDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ExpirationDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SenderAwsAccountId: Schema_optionalKey(AwsAccount),
      SenderCompanyName: Schema_optionalKey(
        Schema_String.check(schemaPattern_3),
      ),
      Receiver: Schema_optionalKey(Receiver),
      Catalog: CatalogIdentifier,
      ParticipantType: Schema_optionalKey(ParticipantType),
    }).annotate({ identifier: "EngagementInvitationSummary" }),
);

export type EngagementInvitationSummary =
  typeof EngagementInvitationSummary.Type;

export const Customer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Account: Schema_optionalKey(Account),
    Contacts: Schema_optionalKey(Schema_Array(Contact)),
  }).annotate({ identifier: "Customer" }),
);

export type Customer = typeof Customer.Type;

export const CustomerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Account: Schema_optionalKey(AccountSummary),
  }).annotate({ identifier: "CustomerSummary" }),
);

export type CustomerSummary = typeof CustomerSummary.Type;

export const AwsProductInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CurrencyCode: CurrencyCode,
    Frequency: PaymentFrequency,
    TotalAmount: Schema_optionalKey(MonetaryAmount),
    TotalOptimizedAmount: Schema_optionalKey(MonetaryAmount),
    TotalPotentialSavingsAmount: Schema_optionalKey(MonetaryAmount),
    TotalAmountByCategory: AmountMap,
    AwsProducts: Schema_Array(AwsProductDetails).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "AwsProductInsights" }),
);

export type AwsProductInsights = typeof AwsProductInsights.Type;

export const EnrichmentContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProspectingResultAws: Schema_optionalKey(InvitationProspectingResultAws),
    LeadInsights: Schema_optionalKey(LeadInsights),
  }).annotate({ identifier: "EnrichmentContext" }),
);

export type EnrichmentContext = typeof EnrichmentContext.Type;

export const ProspectingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Aws: Schema_optionalKey(ProspectingResultAws),
  }).annotate({ identifier: "ProspectingResult" }),
);

export type ProspectingResult = typeof ProspectingResult.Type;

export const LeadContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Insights: Schema_optionalKey(LeadInsights),
    QualificationStatus: Schema_optionalKey(LeadQualificationStatus),
    Customer: LeadCustomer,
    Interactions: Schema_Array(LeadInteraction).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "LeadContext" }),
);

export type LeadContext = typeof LeadContext.Type;

export const UpdateLeadContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QualificationStatus: Schema_optionalKey(LeadQualificationStatus),
    Customer: LeadCustomer,
    Interaction: Schema_optionalKey(LeadInteraction),
    Insights: Schema_optionalKey(LeadInsights),
  }).annotate({ identifier: "UpdateLeadContext" }),
);

export type UpdateLeadContext = typeof UpdateLeadContext.Type;

export const Payload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        OpportunityInvitation: OpportunityInvitationPayload,
      }).annotate({ title: "OpportunityInvitation" }),
      Schema_Struct({
        LeadInvitation: LeadInvitationPayload,
      }).annotate({ title: "LeadInvitation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Payload" }),
);

export type Payload = typeof Payload.Type;

export const ListEngagementInvitationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EngagementInvitationSummaries: Schema_optionalKey(
        Schema_Array(EngagementInvitationSummary),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListEngagementInvitationsResponse =
  typeof ListEngagementInvitationsResponse.Type;

export const CreateOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    PrimaryNeedsFromAws: Schema_optionalKey(Schema_Array(PrimaryNeedFromAws)),
    NationalSecurity: Schema_optionalKey(NationalSecurity),
    PartnerOpportunityIdentifier: Schema_optionalKey(
      Schema_String.check(schemaPattern_2),
    ),
    Customer: Schema_optionalKey(Customer),
    Project: Schema_optionalKey(Project),
    OpportunityType: Schema_optionalKey(OpportunityType),
    Marketing: Schema_optionalKey(Marketing),
    SoftwareRevenue: Schema_optionalKey(SoftwareRevenue),
    ClientToken: ClientToken,
    LifeCycle: Schema_optionalKey(LifeCycle),
    Origin: Schema_optionalKey(OpportunityOrigin),
    OpportunityTeam: Schema_optionalKey(
      Schema_Array(Contact).check(Schema_isMaxLength(10)),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateOpportunityRequest = typeof CreateOpportunityRequest.Type;

export const GetOpportunityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    PrimaryNeedsFromAws: Schema_optionalKey(Schema_Array(PrimaryNeedFromAws)),
    NationalSecurity: Schema_optionalKey(NationalSecurity),
    PartnerOpportunityIdentifier: Schema_optionalKey(
      Schema_String.check(schemaPattern_2),
    ),
    Customer: Schema_optionalKey(Customer),
    Project: Schema_optionalKey(Project),
    OpportunityType: Schema_optionalKey(OpportunityType),
    Marketing: Schema_optionalKey(Marketing),
    SoftwareRevenue: Schema_optionalKey(SoftwareRevenue),
    Id: OpportunityIdentifier,
    Arn: Schema_optionalKey(OpportunityArn),
    LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
    CreatedDate: Schema_String.annotate({ format: "date-time" }),
    RelatedEntityIdentifiers: RelatedEntityIdentifiers,
    LifeCycle: Schema_optionalKey(LifeCycle),
    OpportunityTeam: Schema_optionalKey(
      Schema_Array(Contact).check(Schema_isMaxLength(10)),
    ),
  }),
);

export type GetOpportunityResponse = typeof GetOpportunityResponse.Type;

export const UpdateOpportunityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    PrimaryNeedsFromAws: Schema_optionalKey(Schema_Array(PrimaryNeedFromAws)),
    NationalSecurity: Schema_optionalKey(NationalSecurity),
    PartnerOpportunityIdentifier: Schema_optionalKey(
      Schema_String.check(schemaPattern_2),
    ),
    Customer: Schema_optionalKey(Customer),
    Project: Schema_optionalKey(Project),
    OpportunityType: Schema_optionalKey(OpportunityType),
    Marketing: Schema_optionalKey(Marketing),
    SoftwareRevenue: Schema_optionalKey(SoftwareRevenue),
    LastModifiedDate: Schema_String.annotate({ format: "date-time" }),
    Identifier: OpportunityIdentifier,
    LifeCycle: Schema_optionalKey(LifeCycle),
  }),
);

export type UpdateOpportunityRequest = typeof UpdateOpportunityRequest.Type;

export const OpportunitySummaryView = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OpportunityType: Schema_optionalKey(OpportunityType),
    Lifecycle: Schema_optionalKey(LifeCycleForView),
    OpportunityTeam: Schema_optionalKey(
      Schema_Array(Contact).check(Schema_isMaxLength(10)),
    ),
    PrimaryNeedsFromAws: Schema_optionalKey(Schema_Array(PrimaryNeedFromAws)),
    Customer: Schema_optionalKey(Customer),
    Project: Schema_optionalKey(ProjectView),
    RelatedEntityIdentifiers: Schema_optionalKey(RelatedEntityIdentifiers),
  }).annotate({ identifier: "OpportunitySummaryView" }),
);

export type OpportunitySummaryView = typeof OpportunitySummaryView.Type;

export const OpportunitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    Id: Schema_optionalKey(OpportunityIdentifier),
    Arn: Schema_optionalKey(OpportunityArn),
    PartnerOpportunityIdentifier: Schema_optionalKey(Schema_String),
    OpportunityType: Schema_optionalKey(OpportunityType),
    LastModifiedDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CreatedDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    LifeCycle: Schema_optionalKey(LifeCycleSummary),
    Customer: Schema_optionalKey(CustomerSummary),
    Project: Schema_optionalKey(ProjectSummary),
  }).annotate({ identifier: "OpportunitySummary" }),
);

export type OpportunitySummary = typeof OpportunitySummary.Type;

export const AwsProductsSpendInsightsBySource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Partner: Schema_optionalKey(AwsProductInsights),
      AWS: Schema_optionalKey(AwsProductInsights),
    }).annotate({ identifier: "AwsProductsSpendInsightsBySource" }),
  );

export type AwsProductsSpendInsightsBySource =
  typeof AwsProductsSpendInsightsBySource.Type;

export const EngagementContextPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        CustomerProject: CustomerProjectsContext,
      }).annotate({ title: "CustomerProject" }),
      Schema_Struct({
        Lead: LeadContext,
      }).annotate({ title: "Lead" }),
      Schema_Struct({
        ProspectingResult: ProspectingResult,
      }).annotate({ title: "ProspectingResult" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EngagementContextPayload" }),
);

export type EngagementContextPayload = typeof EngagementContextPayload.Type;

export const UpdateEngagementContextPayload = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          Lead: UpdateLeadContext,
        }).annotate({ title: "Lead" }),
        Schema_Struct({
          CustomerProject: CustomerProjectsContext,
        }).annotate({ title: "CustomerProject" }),
        Schema_Struct({
          ProspectingResult: ProspectingResult,
        }).annotate({ title: "ProspectingResult" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "UpdateEngagementContextPayload" }),
);

export type UpdateEngagementContextPayload =
  typeof UpdateEngagementContextPayload.Type;

export const GetEngagementInvitationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(Schema_String),
      PayloadType: Schema_optionalKey(EngagementInvitationPayloadType),
      Id: EngagementInvitationArnOrIdentifier,
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      EngagementTitle: Schema_optionalKey(EngagementTitle),
      Status: Schema_optionalKey(InvitationStatus),
      InvitationDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ExpirationDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SenderAwsAccountId: Schema_optionalKey(AwsAccount),
      SenderCompanyName: Schema_optionalKey(
        Schema_String.check(schemaPattern_3),
      ),
      Receiver: Schema_optionalKey(Receiver),
      Catalog: CatalogIdentifier,
      RejectionReason: Schema_optionalKey(RejectionReasonString),
      Payload: Schema_optionalKey(Payload),
      InvitationMessage: Schema_optionalKey(InvitationMessage),
      EngagementDescription: Schema_optionalKey(EngagementDescription),
      ExistingMembers: Schema_optionalKey(
        Schema_Array(EngagementMemberSummary),
      ),
      EnrichmentContext: Schema_optionalKey(EnrichmentContext),
    }),
);

export type GetEngagementInvitationResponse =
  typeof GetEngagementInvitationResponse.Type;

export const Invitation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: InvitationMessage,
    Receiver: Receiver,
    Payload: Payload,
  }).annotate({ identifier: "Invitation" }),
);

export type Invitation = typeof Invitation.Type;

export const ListOpportunitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OpportunitySummaries: Schema_Array(OpportunitySummary),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListOpportunitiesResponse = typeof ListOpportunitiesResponse.Type;

export const AwsOpportunityInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextBestActions: Schema_optionalKey(Schema_String),
    EngagementScore: Schema_optionalKey(EngagementScore),
    AwsProductsSpendInsightsBySource: Schema_optionalKey(
      AwsProductsSpendInsightsBySource,
    ),
    OpportunityQuality: Schema_optionalKey(OpportunityQuality),
    Recommendations: Schema_optionalKey(
      Schema_Array(Recommendation).check(Schema_isMaxLength(5)),
    ),
  }).annotate({ identifier: "AwsOpportunityInsights" }),
);

export type AwsOpportunityInsights = typeof AwsOpportunityInsights.Type;

export const CreateEngagementContextRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      EngagementIdentifier: EngagementArnOrIdentifier,
      ClientToken: ClientToken,
      Type: EngagementContextType,
      Payload: EngagementContextPayload,
    }),
);

export type CreateEngagementContextRequest =
  typeof CreateEngagementContextRequest.Type;

export const EngagementContextDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(EngagementContextIdentifier),
    Type: EngagementContextType,
    Payload: Schema_optionalKey(EngagementContextPayload),
  }).annotate({ identifier: "EngagementContextDetails" }),
);

export type EngagementContextDetails = typeof EngagementContextDetails.Type;

export const UpdateEngagementContextRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      EngagementIdentifier: EngagementArnOrIdentifier,
      ContextIdentifier: EngagementContextIdentifier,
      EngagementLastModifiedAt: Schema_String.annotate({ format: "date-time" }),
      Type: EngagementContextType,
      Payload: UpdateEngagementContextPayload,
    }),
);

export type UpdateEngagementContextRequest =
  typeof UpdateEngagementContextRequest.Type;

export const CreateEngagementInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      ClientToken: ClientToken,
      EngagementIdentifier: EngagementIdentifier,
      Invitation: Invitation,
    }),
  );

export type CreateEngagementInvitationRequest =
  typeof CreateEngagementInvitationRequest.Type;

export const GetAwsOpportunitySummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RelatedOpportunityId: Schema_optionalKey(OpportunityIdentifier),
      Origin: Schema_optionalKey(OpportunityOrigin),
      InvolvementType: Schema_optionalKey(SalesInvolvementType),
      Visibility: Schema_optionalKey(Visibility),
      LifeCycle: Schema_optionalKey(AwsOpportunityLifeCycle),
      OpportunityTeam: Schema_optionalKey(Schema_Array(AwsTeamMember)),
      Insights: Schema_optionalKey(AwsOpportunityInsights),
      InvolvementTypeChangeReason: Schema_optionalKey(
        InvolvementTypeChangeReason,
      ),
      RelatedEntityIds: Schema_optionalKey(AwsOpportunityRelatedEntities),
      Customer: Schema_optionalKey(AwsOpportunityCustomer),
      Project: Schema_optionalKey(AwsOpportunityProject),
      CosellMotion: Schema_optionalKey(Schema_String),
      SoftwareRevenue: Schema_optionalKey(AwsSoftwareRevenue),
      Catalog: CatalogIdentifier,
    }),
  );

export type GetAwsOpportunitySummaryResponse =
  typeof GetAwsOpportunitySummaryResponse.Type;

export const AwsOpportunitySummaryFullView = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RelatedOpportunityId: Schema_optionalKey(OpportunityIdentifier),
      Origin: Schema_optionalKey(OpportunityOrigin),
      InvolvementType: Schema_optionalKey(SalesInvolvementType),
      Visibility: Schema_optionalKey(Visibility),
      LifeCycle: Schema_optionalKey(AwsOpportunityLifeCycle),
      OpportunityTeam: Schema_optionalKey(Schema_Array(AwsTeamMember)),
      Insights: Schema_optionalKey(AwsOpportunityInsights),
      InvolvementTypeChangeReason: Schema_optionalKey(
        InvolvementTypeChangeReason,
      ),
      RelatedEntityIds: Schema_optionalKey(AwsOpportunityRelatedEntities),
      Customer: Schema_optionalKey(AwsOpportunityCustomer),
      Project: Schema_optionalKey(AwsOpportunityProject),
      CosellMotion: Schema_optionalKey(Schema_String),
      SoftwareRevenue: Schema_optionalKey(AwsSoftwareRevenue),
    }).annotate({ identifier: "AwsOpportunitySummaryFullView" }),
);

export type AwsOpportunitySummaryFullView =
  typeof AwsOpportunitySummaryFullView.Type;

export const CreateEngagementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogIdentifier,
    ClientToken: ClientToken,
    Title: Schema_optionalKey(EngagementTitle),
    Description: Schema_optionalKey(EngagementDescription),
    Contexts: Schema_optionalKey(
      Schema_Array(EngagementContextDetails).check(Schema_isMaxLength(5)),
    ),
  }),
);

export type CreateEngagementRequest = typeof CreateEngagementRequest.Type;

export const GetEngagementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(EngagementIdentifier),
    Arn: Schema_optionalKey(EngagementArn),
    Title: Schema_optionalKey(EngagementTitle),
    Description: Schema_optionalKey(EngagementDescription),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CreatedBy: Schema_optionalKey(AwsAccount),
    MemberCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ModifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ModifiedBy: Schema_optionalKey(AwsAccount),
    Contexts: Schema_optionalKey(
      Schema_Array(EngagementContextDetails).check(Schema_isMaxLength(5)),
    ),
  }),
);

export type GetEngagementResponse = typeof GetEngagementResponse.Type;

export const ResourceSnapshotPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        OpportunitySummary: OpportunitySummaryView,
      }).annotate({ title: "OpportunitySummary" }),
      Schema_Struct({
        AwsOpportunitySummaryFullView: AwsOpportunitySummaryFullView,
      }).annotate({ title: "AwsOpportunitySummaryFullView" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceSnapshotPayload" }),
);

export type ResourceSnapshotPayload = typeof ResourceSnapshotPayload.Type;

export const GetResourceSnapshotResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogIdentifier,
      Arn: Schema_optionalKey(ResourceArn),
      CreatedBy: Schema_optionalKey(AwsAccount),
      CreatedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EngagementId: Schema_optionalKey(EngagementIdentifier),
      ResourceType: Schema_optionalKey(ResourceType),
      ResourceId: Schema_optionalKey(ResourceIdentifier),
      ResourceSnapshotTemplateName: Schema_optionalKey(ResourceTemplateName),
      Revision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Payload: Schema_optionalKey(ResourceSnapshotPayload),
      TargetMemberAccounts: Schema_optionalKey(
        Schema_Array(AwsAccount).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
);

export type GetResourceSnapshotResponse =
  typeof GetResourceSnapshotResponse.Type;
