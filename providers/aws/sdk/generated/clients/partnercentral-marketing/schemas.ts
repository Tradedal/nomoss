// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  Date as Schema_Date,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[A-Za-z]+\\/campaign\\/)?camp-[A-Za-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z][A-Z0-9_]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^tmpl-[0-9a-z]{13}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\x21-\\x3F\\x41-\\x7E]+@[\\x21-\\x3F\\x41-\\x7E]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\s\"'()<>\\\\]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^eng-grp-[0-9a-z]{14}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^camp-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:partnercentral:[\\w+=/,.@-]*:[0-9]{12}:catalog\\/([a-zA-Z]+)\\/campaign\\/[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ast-[0-9a-z]{13}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[A-Za-z]+\\/social-connection\\/)?sc-[0-9a-z]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^atsk-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^etsk-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\n\\r]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w:/+=,.@-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*( [A-Za-z0-9_]+)*$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/[^\\s]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+(\\.\\d{1,2})?$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sc-[0-9a-z]{13}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\s]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9]*$", "u")),
);

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ResourceId: optionalKey(Schema_String),
    ResourceType: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ResourceId: optionalKey(Schema_String),
    ResourceType: optionalKey(Schema_String),
    Reason: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    RetryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ThrottlingException;

export type InternalServerException = typeof InternalServerException.Type;

export const CreateCampaignResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(18),
      schemaPattern_9,
    ),
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_10,
    ),
  }),
);

export type CreateCampaignResponse = typeof CreateCampaignResponse.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ResourceType: optionalKey(Schema_String),
      QuotaCode: optionalKey(Schema_String),
      ServiceCode: optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_10,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const TagResourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type TagResourceResponse = typeof TagResourceResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_10,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_16,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UntagResourceResponse = TagResourceResponse;

export type UntagResourceResponse = typeof UntagResourceResponse.Type;

export const UpdateCampaignResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(18),
      schemaPattern_9,
    ),
  }),
);

export type UpdateCampaignResponse = typeof UpdateCampaignResponse.Type;

export const Catalog = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS"), Literal("Sandbox")]).annotate({
    identifier: "Catalog",
  }),
);

export type Catalog = typeof Catalog.Type;

export const BatchCreateCampaignAssetEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceAssetTemplateIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_18,
      ),
    }).annotate({ identifier: "BatchCreateCampaignAssetEntry" }),
);

export type BatchCreateCampaignAssetEntry =
  typeof BatchCreateCampaignAssetEntry.Type;

export const BatchCreateCampaignAssetError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceAssetTemplateId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_18,
      ),
      Code: Schema_String,
      Message: Schema_String,
    }).annotate({ identifier: "BatchCreateCampaignAssetError" }),
);

export type BatchCreateCampaignAssetError =
  typeof BatchCreateCampaignAssetError.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FIELD_VALIDATION_FAILED"),
    Literal("CANNOT_PARSE"),
    Literal("OTHER"),
    Literal("CAMPAIGN_INCOMPLETE"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("INCOMPATIBLE_BENEFIT_AWS_PARTNER_STATE").annotate({
      identifier: "AccessDeniedExceptionReason",
    }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const FileRef = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_20,
    ),
    VersionId: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "FileRef" }),
);

export type FileRef = typeof FileRef.Type;

export const MonetaryValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Amount: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20),
      schemaPattern_22,
    ),
    CurrencyCode: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(3),
      schemaPattern_23,
    ),
  }).annotate({ identifier: "MonetaryValue" }),
);

export type MonetaryValue = typeof MonetaryValue.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_16,
    ),
    Value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FACEBOOK"), Literal("LINKEDIN"), Literal("X")]).annotate({
    identifier: "Platform",
  }),
);

export type Platform = typeof Platform.Type;

export const CampaignAssetState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INACTIVE"), Literal("ACTIVE")]).annotate({
    identifier: "CampaignAssetState",
  }),
);

export type CampaignAssetState = typeof CampaignAssetState.Type;

export const AttemptStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "AttemptStatus" }),
);

export type AttemptStatus = typeof AttemptStatus.Type;

export const CampaignAssetStateReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ASSET_NOT_FOUND"),
    Literal("ASSET_NOT_STARTABLE"),
    Literal("ASSET_START_IN_PROGRESS"),
    Literal("ASSET_ALREADY_ACTIVE"),
    Literal("SEND_WINDOW_TOO_SOON"),
    Literal("REQUIRED_FIELD_MISSING"),
    Literal("RECIPIENT_LIST_MISSING"),
    Literal("ENGAGEMENT_GROUPS_UNAVAILABLE"),
    Literal("SENDER_EMAIL_MISSING"),
    Literal("END_ON_MISSING"),
    Literal("ASSET_CONTENT_MISSING"),
    Literal("ASSET_NOT_ACTIVATABLE"),
    Literal("TEMPLATE_CHANGED"),
    Literal("PARTNER_IMAGE_REJECTED"),
    Literal("PREREQUISITE_ASSET_NOT_ACTIVE"),
    Literal("PARTNER_NOT_PROVISIONED"),
    Literal("RECIPIENT_LIST_EMPTY"),
    Literal("RECIPIENT_LIMIT_EXCEEDED"),
    Literal("CONTACT_OPT_IN_REQUIRED"),
    Literal("MAILING_CREDITS_EXHAUSTED"),
    Literal("SENDER_EMAIL_INVALID"),
    Literal("SOCIAL_CONNECTION_MISSING"),
    Literal("SOCIAL_CONNECTION_EXPIRED"),
    Literal("SOCIAL_CONNECTION_PAGE_REQUIRED"),
    Literal("DELIVERY_FAILED"),
    Literal("INTERNAL_ERROR"),
    Literal("MAILING_CREDITS_INSUFFICIENT"),
    Literal("PARTNER_PROFILE_FIELD_MISSING"),
    Literal("PARTNER_PROFILE_FIELD_DOES_NOT_FIT"),
    Literal("SOCIAL_CONNECTION_NOT_CHOSEN"),
    Literal("PRIVACY_POLICY_URL_MISSING"),
    Literal("PARTNER_ADDRESS_MISSING"),
    Literal("SEND_MODE_MISSING"),
    Literal("CONTENT_REJECTED"),
    Literal("URL_NOT_ALLOWED"),
    Literal("SENDER_NOT_APPROVED"),
  ]).annotate({ identifier: "CampaignAssetStateReason" }),
);

export type CampaignAssetStateReason = typeof CampaignAssetStateReason.Type;

export const CampaignAssetActivationTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("IN_PROGRESS"),
      Literal("SUCCEEDED"),
      Literal("PARTIAL_FAILURE"),
      Literal("FAILED"),
    ]).annotate({ identifier: "CampaignAssetActivationTaskStatus" }),
  );

export type CampaignAssetActivationTaskStatus =
  typeof CampaignAssetActivationTaskStatus.Type;

export const CampaignAssetExportTaskStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("IN_PROGRESS"),
      Literal("COMPLETED"),
      Literal("FAILED"),
    ]).annotate({ identifier: "CampaignAssetExportTaskStatus" }),
);

export type CampaignAssetExportTaskStatus =
  typeof CampaignAssetExportTaskStatus.Type;

export const CampaignState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DRAFT"), Literal("ACTIVE"), Literal("COMPLETED")]).annotate({
    identifier: "CampaignState",
  }),
);

export type CampaignState = typeof CampaignState.Type;

export const Industry = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FINANCIAL_SERVICES"),
    Literal("HEALTHCARE"),
    Literal("MANUFACTURING"),
    Literal("RETAIL"),
    Literal("MEDIA_ENTERTAINMENT"),
    Literal("ENERGY"),
    Literal("EDUCATION"),
    Literal("GOVERNMENT"),
    Literal("TELECOMMUNICATIONS"),
    Literal("AUTOMOTIVE"),
    Literal("INSURANCE"),
    Literal("OTHER"),
  ]).annotate({ identifier: "Industry" }),
);

export type Industry = typeof Industry.Type;

export const AssetLanguage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("en"),
    Literal("es"),
    Literal("es-419"),
    Literal("fr"),
    Literal("de"),
    Literal("it"),
    Literal("pt-BR"),
    Literal("id"),
    Literal("tr"),
    Literal("ja"),
    Literal("ko"),
    Literal("zh-Hans"),
    Literal("zh-Hant"),
    Literal("ar"),
  ]).annotate({ identifier: "AssetLanguage" }),
);

export type AssetLanguage = typeof AssetLanguage.Type;

export const CustomerSegment = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENTERPRISE"),
    Literal("SMB"),
    Literal("PUBLIC_SECTOR"),
    Literal("ISV"),
  ]).annotate({ identifier: "CustomerSegment" }),
);

export type CustomerSegment = typeof CustomerSegment.Type;

export const Theme = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AI"),
    Literal("MIGRATION_MODERNIZATION"),
    Literal("SECURITY"),
    Literal("DATA_ANALYTICS"),
    Literal("AWS_TRAINING_CERTIFICATION"),
    Literal("AWS_MARKETPLACE"),
    Literal("CONNECT"),
    Literal("EVENTS"),
  ]).annotate({ identifier: "Theme" }),
);

export type Theme = typeof Theme.Type;

export const CampaignTemplateCollection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("GENERAL"), Literal("BUILD_WITH_AI")]).annotate({
    identifier: "CampaignTemplateCollection",
  }),
);

export type CampaignTemplateCollection = typeof CampaignTemplateCollection.Type;

export const CampaignSocialConnections = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(16),
        schemaPattern_24,
      ),
    ).check(isMinLength(1), isMaxLength(1)),
  ).check(
    isPropertyNames(
      Union([Literal("FACEBOOK"), Literal("LINKEDIN"), Literal("X")]),
    ).annotate({
      identifier: "CampaignSocialConnections",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CampaignSocialConnections = typeof CampaignSocialConnections.Type;

export const SendMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ON_ACTIVATION"), Literal("SCHEDULED")]).annotate({
    identifier: "SendMode",
  }),
);

export type SendMode = typeof SendMode.Type;

export const ValidationExceptionFieldCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("VALUE_TOO_SHORT"),
      Literal("VALUE_TOO_LONG"),
      Literal("PATTERN_MISMATCH"),
      Literal("DISALLOWED_HTML_TAG"),
      Literal("WRONG_VALUE_TYPE"),
      Literal("FILE_REFERENCE_INVALID"),
      Literal("FILE_REFERENCE_NOT_OWNED"),
      Literal("IMAGE_FORMAT_NOT_SUPPORTED"),
      Literal("IMAGE_FORMAT_NOT_ALLOWED"),
      Literal("IMAGE_TOO_LARGE"),
      Literal("FILE_TOO_LARGE"),
      Literal("SCAN_REJECTED"),
      Literal("UNKNOWN_FIELD"),
      Literal("IMAGE_ASPECT_RATIO_MISMATCH"),
      Literal("FIELD_SET_ON_CAMPAIGN"),
      Literal("EMAIL_COLUMN_MISSING"),
      Literal("RECIPIENT_LIST_TOO_LARGE"),
      Literal("RECIPIENT_LIST_EMPTY"),
      Literal("INVALID_VALUE"),
      Literal("NOT_SUPPORTED_FOR_CATEGORY"),
      Literal("RECIPIENT_LIST_NOT_UTF8"),
      Literal("FIELD_FROM_PARTNER_PROFILE"),
      Literal("COPY_SOURCE_INVALID"),
      Literal("SENDER_DOMAIN_NOT_ALLIANCE_LEAD"),
      Literal("SENDER_DOMAIN_DKIM_MISSING"),
      Literal("SENDER_DOMAIN_DMARC_MISSING"),
      Literal("PARTNER_BADGE_NOT_ELIGIBLE"),
    ]).annotate({ identifier: "ValidationExceptionFieldCode" }),
);

export type ValidationExceptionFieldCode =
  typeof ValidationExceptionFieldCode.Type;

export const CompanySize = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STARTUP"),
    Literal("SMALL_BUSINESS"),
    Literal("MID_MARKET"),
    Literal("ENTERPRISE"),
    Literal("GLOBAL_ENTERPRISE"),
  ]).annotate({ identifier: "CompanySize" }),
);

export type CompanySize = typeof CompanySize.Type;

export const PartnerProfileBranding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisplayName: optionalKey(Schema_String),
    WebsiteUrl: optionalKey(Schema_String),
    LogoUrl: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_25,
      ),
    ),
    RefreshedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "PartnerProfileBranding" }),
);

export type PartnerProfileBranding = typeof PartnerProfileBranding.Type;

export const PartnerBadgeDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Url: Schema_String,
    AttachedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "PartnerBadgeDetail" }),
);

export type PartnerBadgeDetail = typeof PartnerBadgeDetail.Type;

export const CampaignAssetCategory = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EMAIL"),
    Literal("LANDING_PAGE"),
    Literal("SOCIAL_POST"),
    Literal("BANNER_AD"),
    Literal("DOCUMENT"),
  ]).annotate({ identifier: "CampaignAssetCategory" }),
);

export type CampaignAssetCategory = typeof CampaignAssetCategory.Type;

export const DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING"), Literal("DELIVERED"), Literal("FAILED")]).annotate(
    { identifier: "DeliveryStatus" },
  ),
);

export type DeliveryStatus = typeof DeliveryStatus.Type;

export const FileFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PDF"),
    Literal("DOCX"),
    Literal("PPTX"),
    Literal("HTML"),
    Literal("IMAGE"),
  ]).annotate({ identifier: "FileFormat" }),
);

export type FileFormat = typeof FileFormat.Type;

export const CampaignAssetActivationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("IN_PROGRESS"),
      Literal("SUCCEEDED"),
      Literal("FAILED"),
    ]).annotate({ identifier: "CampaignAssetActivationStatus" }),
);

export type CampaignAssetActivationStatus =
  typeof CampaignAssetActivationStatus.Type;

export const CampaignAssetExportFailureCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("EXPORT_TIMEOUT"),
      Literal("EXPORT_TOO_LARGE"),
      Literal("PACKAGING_ERROR"),
      Literal("SOURCE_OBJECT_MISSING"),
      Literal("INTERNAL_ERROR"),
    ]).annotate({ identifier: "CampaignAssetExportFailureCode" }),
);

export type CampaignAssetExportFailureCode =
  typeof CampaignAssetExportFailureCode.Type;

export const ReferenceMaterial = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    Url: optionalKey(Schema_String),
  }).annotate({ identifier: "ReferenceMaterial" }),
);

export type ReferenceMaterial = typeof ReferenceMaterial.Type;

export const CampaignSortName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NAME"),
    Literal("STATE"),
    Literal("START_ON"),
    Literal("CREATED_AT"),
  ]).annotate({ identifier: "CampaignSortName" }),
);

export type CampaignSortName = typeof CampaignSortName.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const SocialConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AUTHORIZED"),
    Literal("EXPIRED"),
    Literal("PAGE_REQUIRED"),
  ]).annotate({ identifier: "SocialConnectionStatus" }),
);

export type SocialConnectionStatus = typeof SocialConnectionStatus.Type;

export const CampaignSetting = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SENDER_EMAIL"),
    Literal("END_ON"),
    Literal("EMAIL_TARGET"),
    Literal("PRIVACY_POLICY_URL"),
    Literal("PARTNER_ADDRESS"),
    Literal("PARTNER_BADGE"),
  ]).annotate({ identifier: "CampaignSetting" }),
);

export type CampaignSetting = typeof CampaignSetting.Type;

export const PartnerProfileField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISPLAY_NAME"),
    Literal("WEBSITE_URL"),
    Literal("LOGO"),
    Literal("WEBSITE_DOMAIN"),
    Literal("COPYRIGHT_LINE"),
    Literal("PARTNER_DETAILS"),
    Literal("COPYRIGHT_AND_DETAILS"),
    Literal("COPYRIGHT_YEAR_LINE"),
  ]).annotate({ identifier: "PartnerProfileField" }),
);

export type PartnerProfileField = typeof PartnerProfileField.Type;

export const ScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING"), Literal("CLEAN"), Literal("REJECTED")]).annotate({
    identifier: "ScanStatus",
  }),
);

export type ScanStatus = typeof ScanStatus.Type;

export const LayoutFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HTML"), Literal("PDF"), Literal("IMAGE")]).annotate({
    identifier: "LayoutFormat",
  }),
);

export type LayoutFormat = typeof LayoutFormat.Type;

export const LayoutPageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FORM"), Literal("CONFIRMATION")]).annotate({
    identifier: "LayoutPageType",
  }),
);

export type LayoutPageType = typeof LayoutPageType.Type;

export const CampaignAssetTemplateType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EMAIL"),
    Literal("SOCIAL_POST"),
    Literal("LANDING_PAGE"),
    Literal("BANNER_AD"),
    Literal("DOCUMENT"),
  ]).annotate({ identifier: "CampaignAssetTemplateType" }),
);

export type CampaignAssetTemplateType = typeof CampaignAssetTemplateType.Type;

export const CampaignAssetImageSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CampaignIdentifier: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(200),
      schemaPattern,
    ),
    CampaignAssetIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(17),
      schemaPattern_11,
    ),
    FieldId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_19,
    ),
  }).annotate({ identifier: "CampaignAssetImageSource" }),
);

export type CampaignAssetImageSource = typeof CampaignAssetImageSource.Type;

export const TemplateFieldSection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HEADER"), Literal("BODY"), Literal("FOOTER")]).annotate({
    identifier: "TemplateFieldSection",
  }),
);

export type TemplateFieldSection = typeof TemplateFieldSection.Type;

export const TextFieldType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinLength: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaxLength: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Pattern: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    Placeholder: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(100000),
      ),
    ),
  }).annotate({ identifier: "TextFieldType" }),
);

export type TextFieldType = typeof TextFieldType.Type;

export const RichTextFieldType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxLength: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AllowedTags: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(16),
        schemaPattern_26,
      ),
    ).check(isMinLength(1), isMaxLength(40)),
    Placeholder: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(100000),
      ),
    ),
  }).annotate({ identifier: "RichTextFieldType" }),
);

export type RichTextFieldType = typeof RichTextFieldType.Type;

export const ImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PNG"), Literal("JPEG")]).annotate({
    identifier: "ImageFormat",
  }),
);

export type ImageFormat = typeof ImageFormat.Type;

export const DeactivateCampaignAssetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      CampaignIdentifier: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(200),
        schemaPattern,
      ),
      CampaignAssetIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_11,
      ),
    }),
);

export type DeactivateCampaignAssetRequest =
  typeof DeactivateCampaignAssetRequest.Type;

export const DeleteCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    CampaignIdentifier: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(200),
      schemaPattern,
    ),
  }),
);

export type DeleteCampaignRequest = typeof DeleteCampaignRequest.Type;

export const DeleteCampaignAssetRequest = DeactivateCampaignAssetRequest;

export type DeleteCampaignAssetRequest = typeof DeleteCampaignAssetRequest.Type;

export const DeleteSocialConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Identifier: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(200),
        schemaPattern_12,
      ),
      ClientToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    }),
);

export type DeleteSocialConnectionRequest =
  typeof DeleteSocialConnectionRequest.Type;

export const GetCampaignRequest = DeleteCampaignRequest;

export type GetCampaignRequest = typeof GetCampaignRequest.Type;

export const GetCampaignAssetRequest = DeactivateCampaignAssetRequest;

export type GetCampaignAssetRequest = typeof GetCampaignAssetRequest.Type;

export const GetCampaignAssetActivationTaskRequest = DeleteCampaignRequest;

export type GetCampaignAssetActivationTaskRequest =
  typeof GetCampaignAssetActivationTaskRequest.Type;

export const GetCampaignAssetExportTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      CampaignIdentifier: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(200),
        schemaPattern,
      ),
      CampaignAssetExportTaskIdentifier: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_14,
      ),
    }),
  );

export type GetCampaignAssetExportTaskRequest =
  typeof GetCampaignAssetExportTaskRequest.Type;

export const GetCampaignTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Identifier: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(18),
      schemaPattern_3,
    ),
  }),
);

export type GetCampaignTemplateRequest = typeof GetCampaignTemplateRequest.Type;

export const ListCampaignAssetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    CampaignIdentifier: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(200),
      schemaPattern,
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
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
  }),
);

export type ListCampaignAssetsRequest = typeof ListCampaignAssetsRequest.Type;

export const StartCampaignAssetActivationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      CampaignIdentifier: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(200),
        schemaPattern,
      ),
      CampaignAssetIdentifiers: Schema_Array(
        Schema_String.check(
          isMinCodePoints(17),
          isMaxCodePoints(17),
          schemaPattern_11,
        ),
      ).check(isMinLength(1), isMaxLength(25)),
      ClientToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    }),
  );

export type StartCampaignAssetActivationTaskRequest =
  typeof StartCampaignAssetActivationTaskRequest.Type;

export const StartCampaignAssetExportTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      CampaignIdentifier: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(200),
        schemaPattern,
      ),
      ClientToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    }),
  );

export type StartCampaignAssetExportTaskRequest =
  typeof StartCampaignAssetExportTaskRequest.Type;

export const BatchCreateCampaignAssetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      CampaignIdentifier: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(200),
        schemaPattern,
      ),
      Entries: Schema_Array(BatchCreateCampaignAssetEntry).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }),
);

export type BatchCreateCampaignAssetRequest =
  typeof BatchCreateCampaignAssetRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    Reason: optionalKey(AccessDeniedExceptionReason),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1000),
        schemaPattern_10,
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_10,
    ),
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateSocialConnectionAuthorizationUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Platform: Platform,
    }),
  );

export type CreateSocialConnectionAuthorizationUrlRequest =
  typeof CreateSocialConnectionAuthorizationUrlRequest.Type;

export const CreateSocialConnectionAuthorizationUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Platform: Platform,
      AuthorizationUrl: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
    }),
  );

export type CreateSocialConnectionAuthorizationUrlResponse =
  typeof CreateSocialConnectionAuthorizationUrlResponse.Type;

export const ListSocialConnectionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Platform: optionalKey(Platform),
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
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    }),
);

export type ListSocialConnectionsRequest =
  typeof ListSocialConnectionsRequest.Type;

export const DeactivateCampaignAssetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_11,
      ),
      State: CampaignAssetState,
      LastActivationStatus: optionalKey(AttemptStatus),
      StateReason: optionalKey(CampaignAssetStateReason),
    }),
);

export type DeactivateCampaignAssetResponse =
  typeof DeactivateCampaignAssetResponse.Type;

export const StartCampaignAssetExportTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_14,
      ),
      Status: CampaignAssetExportTaskStatus,
    }),
  );

export type StartCampaignAssetExportTaskResponse =
  typeof StartCampaignAssetExportTaskResponse.Type;

export const CampaignSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CampaignId: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(18),
      schemaPattern_9,
    ),
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_10,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    State: CampaignState,
    Language: optionalKey(AssetLanguage),
    StartOn: optionalKey(Schema_String.check(schemaPattern_7)),
    EndOn: optionalKey(Schema_String.check(schemaPattern_7)),
    CreatedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    UpdatedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "CampaignSummary" }),
);

export type CampaignSummary = typeof CampaignSummary.Type;

export const SearchCampaignTemplatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      SearchText: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_15,
        ),
      ),
      Industry: optionalKey(
        Schema_Array(Industry).check(isMinLength(1), isMaxLength(50)),
      ),
      UseCase: optionalKey(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
      Language: optionalKey(
        Schema_Array(AssetLanguage).check(isMinLength(1), isMaxLength(50)),
      ),
      AwsServices: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(50)),
      ),
      CustomerSegments: optionalKey(
        Schema_Array(CustomerSegment).check(isMinLength(1), isMaxLength(50)),
      ),
      Themes: optionalKey(
        Schema_Array(Theme).check(isMinLength(1), isMaxLength(50)),
      ),
      Collection: optionalKey(
        Schema_Array(CampaignTemplateCollection).check(
          isMinLength(1),
          isMaxLength(50),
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
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    }),
);

export type SearchCampaignTemplatesRequest =
  typeof SearchCampaignTemplatesRequest.Type;

export const CampaignTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(18),
      schemaPattern_3,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    Industry: optionalKey(Industry),
    UseCase: optionalKey(Schema_String),
    Description: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    ),
    LanguageCode: optionalKey(AssetLanguage),
    Collection: CampaignTemplateCollection,
    AwsServices: optionalKey(
      Schema_Array(Schema_String).check(isMaxLength(20)),
    ),
    CustomerSegments: optionalKey(
      Schema_Array(CustomerSegment).check(isMaxLength(20)),
    ),
    Themes: optionalKey(Schema_Array(Theme).check(isMaxLength(20))),
    ThumbnailUrl: optionalKey(Schema_String),
  }).annotate({ identifier: "CampaignTemplateSummary" }),
);

export type CampaignTemplateSummary = typeof CampaignTemplateSummary.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    FieldId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
    ),
    Message: Schema_String,
    Code: optionalKey(ValidationExceptionFieldCode),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const TargetAudience = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Industries: optionalKey(
      Schema_Array(Industry).check(isMinLength(1), isMaxLength(20)),
    ),
    CompanySizes: optionalKey(
      Schema_Array(CompanySize).check(isMinLength(1), isMaxLength(10)),
    ),
    Countries: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(2),
          schemaPattern_21,
        ),
      ).check(isMinLength(1), isMaxLength(100)),
    ),
  }).annotate({ identifier: "TargetAudience" }),
);

export type TargetAudience = typeof TargetAudience.Type;

export const AssetLinkFieldType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Category: CampaignAssetCategory,
    LabelFieldId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
    ),
  }).annotate({ identifier: "AssetLinkFieldType" }),
);

export type AssetLinkFieldType = typeof AssetLinkFieldType.Type;

export const CampaignAssetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(17),
      schemaPattern_11,
    ),
    Category: CampaignAssetCategory,
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    LinkLabel: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ),
    State: optionalKey(CampaignAssetState),
    LastActivationStatus: optionalKey(AttemptStatus),
    DeliveryStatus: optionalKey(DeliveryStatus),
    DeliveryStatusReason: optionalKey(CampaignAssetStateReason),
    SourceAssetTemplateId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    SocialPlatform: optionalKey(Platform),
    StartedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    FileFormat: optionalKey(FileFormat),
    SendMode: optionalKey(SendMode),
    ScheduledSendAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "CampaignAssetSummary" }),
);

export type CampaignAssetSummary = typeof CampaignAssetSummary.Type;

export const CampaignAssetActivationOutcome = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CampaignAssetId: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_11,
      ),
      Status: CampaignAssetActivationStatus,
      Reason: optionalKey(CampaignAssetStateReason),
      Message: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    }).annotate({ identifier: "CampaignAssetActivationOutcome" }),
);

export type CampaignAssetActivationOutcome =
  typeof CampaignAssetActivationOutcome.Type;

export const CampaignAssetExportFailureReason =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Code: CampaignAssetExportFailureCode,
      Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    }).annotate({ identifier: "CampaignAssetExportFailureReason" }),
  );

export type CampaignAssetExportFailureReason =
  typeof CampaignAssetExportFailureReason.Type;

export const CampaignSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: CampaignSortName,
    SortOrder: SortOrder,
  }).annotate({ identifier: "CampaignSort" }),
);

export type CampaignSort = typeof CampaignSort.Type;

export const SocialConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinCodePoints(16),
      isMaxCodePoints(16),
      schemaPattern_24,
    ),
    Platform: Platform,
    Status: SocialConnectionStatus,
    PageName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    AccountName: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
    ),
    ConnectedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    ExpiresAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "SocialConnectionSummary" }),
);

export type SocialConnectionSummary = typeof SocialConnectionSummary.Type;

export const ActivationIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: CampaignAssetStateReason,
    FieldId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
    ),
    CampaignSetting: optionalKey(CampaignSetting),
    PartnerProfileField: optionalKey(PartnerProfileField),
    AffectedAssetIds: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinCodePoints(17),
          isMaxCodePoints(17),
          schemaPattern_11,
        ),
      ).check(isMaxLength(25)),
    ),
    Message: Schema_String,
  }).annotate({ identifier: "ActivationIssue" }),
);

export type ActivationIssue = typeof ActivationIssue.Type;

export const EmailTargetDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScanStatus: optionalKey(ScanStatus),
    AttachedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    ValidCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    RejectedCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DuplicateCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    FileName: optionalKey(Schema_String),
  }).annotate({ identifier: "EmailTargetDetail" }),
);

export type EmailTargetDetail = typeof EmailTargetDetail.Type;

export const LayoutPreview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Format: LayoutFormat,
    Url: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    PageType: optionalKey(LayoutPageType),
  }).annotate({ identifier: "LayoutPreview" }),
);

export type LayoutPreview = typeof LayoutPreview.Type;

export const TemplateFieldValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Text: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(100000),
        ),
      }).annotate({ title: "Text" }),
      Struct({
        ImageReference: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      }).annotate({ title: "ImageReference" }),
      Struct({
        LinkedAssetId: Schema_String.check(
          isMinCodePoints(17),
          isMaxCodePoints(17),
          schemaPattern_11,
        ),
      }).annotate({ title: "LinkedAssetId" }),
      Struct({
        CampaignAssetImage: CampaignAssetImageSource,
      }).annotate({ title: "CampaignAssetImage" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TemplateFieldValue" }),
);

export type TemplateFieldValue = typeof TemplateFieldValue.Type;

export const ListCampaignsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: Schema_Array(CampaignSummary).check(isMaxLength(100)),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
  }),
);

export type ListCampaignsResponse = typeof ListCampaignsResponse.Type;

export const SearchCampaignTemplatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TotalResults: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      CampaignTemplates: Schema_Array(CampaignTemplateSummary).check(
        isMaxLength(100),
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    }),
);

export type SearchCampaignTemplatesResponse =
  typeof SearchCampaignTemplatesResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    Reason: optionalKey(ValidationExceptionReason),
    FieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    CampaignTemplateId: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(18),
      schemaPattern_3,
    ),
    SenderEmail: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(3),
        isMaxCodePoints(254),
        schemaPattern_4,
      ),
    ),
    PrivacyPolicyUrl: optionalKey(
      Schema_String.check(
        isMinCodePoints(9),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
    ),
    PartnerAddress: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(200),
      ),
    ),
    PartnerBadge: optionalKey(FileRef),
    EmailTarget: optionalKey(FileRef),
    EmailTargetEngagementGroupIds: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ).check(
        isMinLength(1),
        isMaxLength(10),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    TargetAudience: optionalKey(TargetAudience),
    EstimatedBudget: optionalKey(MonetaryValue),
    TotalBudget: optionalKey(MonetaryValue),
    StartOn: optionalKey(Schema_String.check(schemaPattern_7)),
    EndOn: optionalKey(Schema_String.check(schemaPattern_7)),
    ClientToken: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }),
);

export type CreateCampaignRequest = typeof CreateCampaignRequest.Type;

export const UpdateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    CampaignIdentifier: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(200),
      schemaPattern,
    ),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ),
    SenderEmail: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(3),
        isMaxCodePoints(254),
        schemaPattern_4,
      ),
    ),
    PrivacyPolicyUrl: optionalKey(
      Schema_String.check(
        isMinCodePoints(9),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
    ),
    PartnerAddress: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(200),
      ),
    ),
    PartnerBadge: optionalKey(FileRef),
    EmailTarget: optionalKey(FileRef),
    EmailTargetEngagementGroupIds: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ).check(
        isMinLength(1),
        isMaxLength(10),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    SocialConnections: optionalKey(CampaignSocialConnections),
    EstimatedBudget: optionalKey(MonetaryValue),
    TotalBudget: optionalKey(MonetaryValue),
    TargetAudience: optionalKey(TargetAudience),
    ClientToken: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ),
    StartOn: optionalKey(Schema_String.check(schemaPattern_7)),
    EndOn: optionalKey(Schema_String.check(schemaPattern_7)),
  }),
);

export type UpdateCampaignRequest = typeof UpdateCampaignRequest.Type;

export const ListCampaignAssetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: Schema_Array(CampaignAssetSummary).check(isMaxLength(100)),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
  }),
);

export type ListCampaignAssetsResponse = typeof ListCampaignAssetsResponse.Type;

export const GetCampaignAssetActivationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CampaignId: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_9,
      ),
      TaskId: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_13,
      ),
      TaskStatus: CampaignAssetActivationTaskStatus,
      StartedAt: Schema_Date.annotate({ expected: "a valid Date" }),
      EndedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
      Assets: Schema_Array(CampaignAssetActivationOutcome).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    }),
  );

export type GetCampaignAssetActivationTaskResponse =
  typeof GetCampaignAssetActivationTaskResponse.Type;

export const StartCampaignAssetActivationTaskResponse =
  GetCampaignAssetActivationTaskResponse;

export type StartCampaignAssetActivationTaskResponse =
  typeof StartCampaignAssetActivationTaskResponse.Type;

export const GetCampaignAssetExportTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_14,
      ),
      Status: CampaignAssetExportTaskStatus,
      CreatedAt: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      DownloadUrl: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10240)),
      ),
      ExpiresAt: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      FailureReason: optionalKey(CampaignAssetExportFailureReason),
    }),
  );

export type GetCampaignAssetExportTaskResponse =
  typeof GetCampaignAssetExportTaskResponse.Type;

export const ListCampaignsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    CampaignIdentifiers: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinCodePoints(18),
          isMaxCodePoints(200),
          schemaPattern,
        ),
      ).check(isMinLength(1), isMaxLength(100)),
    ),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ),
    States: optionalKey(
      Schema_Array(CampaignState).check(isMinLength(1), isMaxLength(3)),
    ),
    Sort: optionalKey(CampaignSort),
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
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    ),
  }),
);

export type ListCampaignsRequest = typeof ListCampaignsRequest.Type;

export const ListSocialConnectionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: Schema_Array(SocialConnectionSummary).check(isMaxLength(100)),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    }),
);

export type ListSocialConnectionsResponse =
  typeof ListSocialConnectionsResponse.Type;

export const UpdateCampaignAssetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_11,
      ),
      State: CampaignAssetState,
      ActivationIssues: Schema_Array(ActivationIssue).check(isMaxLength(150)),
    }),
);

export type UpdateCampaignAssetResponse =
  typeof UpdateCampaignAssetResponse.Type;

export const Campaign = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CampaignId: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(18),
      schemaPattern_9,
    ),
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_10,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    State: CampaignState,
    CampaignTemplateId: optionalKey(
      Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_3,
      ),
    ),
    Language: optionalKey(AssetLanguage),
    PartnerProfile: optionalKey(PartnerProfileBranding),
    SenderEmail: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(3),
        isMaxCodePoints(254),
        schemaPattern_4,
      ),
    ),
    PrivacyPolicyUrl: optionalKey(
      Schema_String.check(
        isMinCodePoints(9),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
    ),
    PartnerAddress: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(200),
      ),
    ),
    PartnerBadge: optionalKey(PartnerBadgeDetail),
    EmailTarget: optionalKey(EmailTargetDetail),
    EmailTargetEngagementGroupIds: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ).check(
        isMinLength(1),
        isMaxLength(10),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    SocialConnections: optionalKey(CampaignSocialConnections),
    EstimatedBudget: optionalKey(MonetaryValue),
    TotalBudget: optionalKey(MonetaryValue),
    TargetAudience: optionalKey(TargetAudience),
    StartOn: optionalKey(Schema_String.check(schemaPattern_7)),
    EndOn: optionalKey(Schema_String.check(schemaPattern_7)),
    CreatedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    UpdatedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    ActivationIssues: Schema_Array(ActivationIssue).check(isMaxLength(150)),
  }).annotate({ identifier: "Campaign" }),
);

export type Campaign = typeof Campaign.Type;

export const CampaignAssetLayoutOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_17,
    ),
    Label: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    ),
    FieldIds: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
    ).check(isMaxLength(150)),
    LayoutPreviews: optionalKey(
      Schema_Array(LayoutPreview).check(isMaxLength(20)),
    ),
  }).annotate({ identifier: "CampaignAssetLayoutOption" }),
);

export type CampaignAssetLayoutOption = typeof CampaignAssetLayoutOption.Type;

export const ImageFieldType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AllowedFormats: optionalKey(
      Schema_Array(ImageFormat).check(isMaxLength(10)),
    ),
    DefaultValue: optionalKey(LayoutPreview),
    RecommendedWidthPixels: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    RecommendedHeightPixels: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "ImageFieldType" }),
);

export type ImageFieldType = typeof ImageFieldType.Type;

export const FieldValueInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FieldId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_19,
    ),
    Value: optionalKey(TemplateFieldValue),
  }).annotate({ identifier: "FieldValueInput" }),
);

export type FieldValueInput = typeof FieldValueInput.Type;

export const GetCampaignResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Campaign: Campaign,
  }),
);

export type GetCampaignResponse = typeof GetCampaignResponse.Type;

export const CampaignAssetLayout = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Selected: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_17,
      ),
    ),
    Options: Schema_Array(CampaignAssetLayoutOption).check(isMaxLength(10)),
  }).annotate({ identifier: "CampaignAssetLayout" }),
);

export type CampaignAssetLayout = typeof CampaignAssetLayout.Type;

export const FieldType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Text: TextFieldType,
      }).annotate({ title: "Text" }),
      Struct({
        RichText: RichTextFieldType,
      }).annotate({ title: "RichText" }),
      Struct({
        Image: ImageFieldType,
      }).annotate({ title: "Image" }),
      Struct({
        AssetLink: AssetLinkFieldType,
      }).annotate({ title: "AssetLink" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FieldType" }),
);

export type FieldType = typeof FieldType.Type;

export const UpdateCampaignAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    CampaignIdentifier: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(200),
      schemaPattern,
    ),
    CampaignAssetIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(17),
      schemaPattern_11,
    ),
    FieldValues: optionalKey(
      Schema_Array(FieldValueInput).check(isMaxLength(150)),
    ),
    Layout: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_17,
      ),
    ),
    SendMode: optionalKey(SendMode),
    ScheduledSendAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    ClientToken: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ),
  }),
);

export type UpdateCampaignAssetRequest = typeof UpdateCampaignAssetRequest.Type;

export const BatchCreateCampaignAssetResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceAssetTemplateId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_18,
      ),
      Id: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_11,
      ),
      Layout: optionalKey(CampaignAssetLayout),
    }).annotate({ identifier: "BatchCreateCampaignAssetResult" }),
);

export type BatchCreateCampaignAssetResult =
  typeof BatchCreateCampaignAssetResult.Type;

export const CampaignAssetTemplateField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FieldId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_19,
    ),
    Label: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    ),
    Description: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    ),
    Section: optionalKey(TemplateFieldSection),
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Required: optionalKey(Schema_Boolean),
    Type: FieldType,
    CampaignSetting: optionalKey(CampaignSetting),
    PartnerProfileField: optionalKey(PartnerProfileField),
  }).annotate({ identifier: "CampaignAssetTemplateField" }),
);

export type CampaignAssetTemplateField = typeof CampaignAssetTemplateField.Type;

export const BatchCreateCampaignAssetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Errors: Schema_Array(BatchCreateCampaignAssetError).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      Successful: optionalKey(
        Schema_Array(BatchCreateCampaignAssetResult).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
    }),
  );

export type BatchCreateCampaignAssetResponse =
  typeof BatchCreateCampaignAssetResponse.Type;

export const CampaignAssetFieldValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Field: CampaignAssetTemplateField,
    Value: optionalKey(TemplateFieldValue),
  }).annotate({ identifier: "CampaignAssetFieldValue" }),
);

export type CampaignAssetFieldValue = typeof CampaignAssetFieldValue.Type;

export const CampaignAssetTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    Type: CampaignAssetTemplateType,
    Label: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    DisplayOrder: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Fields: optionalKey(
      Schema_Array(CampaignAssetTemplateField).check(isMaxLength(150)),
    ),
    LayoutPreviews: optionalKey(
      Schema_Array(LayoutPreview).check(isMaxLength(20)),
    ),
    PrerequisiteAssetTemplateIds: optionalKey(
      Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ).check(isMaxLength(5)),
    ),
    SocialPlatform: optionalKey(Platform),
  }).annotate({ identifier: "CampaignAssetTemplate" }),
);

export type CampaignAssetTemplate = typeof CampaignAssetTemplate.Type;

export const CampaignAsset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(17),
      schemaPattern_11,
    ),
    CampaignId: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(18),
      schemaPattern_9,
    ),
    Category: CampaignAssetCategory,
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    LinkLabel: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    ),
    State: CampaignAssetState,
    LastActivationStatus: optionalKey(AttemptStatus),
    DeliveryStatus: optionalKey(DeliveryStatus),
    DeliveryStatusReason: optionalKey(CampaignAssetStateReason),
    SourceAssetTemplateId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    SocialPlatform: optionalKey(Platform),
    FileFormat: optionalKey(FileFormat),
    SendMode: optionalKey(SendMode),
    ScheduledSendAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    FieldValues: optionalKey(
      Schema_Array(CampaignAssetFieldValue).check(isMaxLength(150)),
    ),
    LayoutPreviews: optionalKey(
      Schema_Array(LayoutPreview).check(isMaxLength(20)),
    ),
    Layout: optionalKey(CampaignAssetLayout),
    ActivationIssues: Schema_Array(ActivationIssue).check(isMaxLength(150)),
    PublicUrl: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    CreatedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    UpdatedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "CampaignAsset" }),
);

export type CampaignAsset = typeof CampaignAsset.Type;

export const CampaignTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinCodePoints(18),
      isMaxCodePoints(18),
      schemaPattern_3,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    Industry: optionalKey(Industry),
    UseCase: optionalKey(Schema_String),
    Description: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    ),
    LanguageCode: optionalKey(AssetLanguage),
    Collection: CampaignTemplateCollection,
    AwsServices: optionalKey(
      Schema_Array(Schema_String).check(isMaxLength(20)),
    ),
    CustomerSegments: optionalKey(
      Schema_Array(CustomerSegment).check(isMaxLength(20)),
    ),
    Themes: optionalKey(Schema_Array(Theme).check(isMaxLength(20))),
    SetupDuration: optionalKey(Schema_String),
    ThumbnailUrl: optionalKey(Schema_String),
    EffectiveDateBegin: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    AssetTemplates: optionalKey(
      Schema_Array(CampaignAssetTemplate).check(isMaxLength(25)),
    ),
    ReferenceMaterials: optionalKey(
      Schema_Array(ReferenceMaterial).check(isMaxLength(30)),
    ),
    CreatedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    UpdatedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "CampaignTemplate" }),
);

export type CampaignTemplate = typeof CampaignTemplate.Type;

export const GetCampaignAssetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Asset: CampaignAsset,
  }),
);

export type GetCampaignAssetResponse = typeof GetCampaignAssetResponse.Type;

export const GetCampaignTemplateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CampaignTemplate: CampaignTemplate,
    }),
);

export type GetCampaignTemplateResponse =
  typeof GetCampaignTemplateResponse.Type;
