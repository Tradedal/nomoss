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
      "^[\\u0020-\\u007E\\u00A0-\\uD7FF\\uE000-\\uFFFD\\n]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pacinv-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(partner-[A-Za-z0-9]{13}|arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[A-Za-z-_]+\\/partner\\/partner-[A-Za-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(bp-[A-Za-z0-9]{13}|arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[A-Za-z-_]+\\/business-plan\\/bp-[A-Za-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^bpitem-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/(AWS|Sandbox)\\/(campaign\\/[A-Za-z0-9-]{1,64}|opportunity\\/O[0-9]{1,19})$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^bp-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[A-Za-z-_]+\\/business-plan\\/bp-[A-Za-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\u007E\\u00A0-\\uD7FF\\uE000-\\uFFFD]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F-\\u009F\\uFFFE\\uFFFF]*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^bptask-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pac-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:partnercentral:[a-z0-9\\-]*::catalog\\/[a-zA-Z]+\\/connection\\/pac-[A-Za-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:partnercentral:[a-z0-9\\-]*::catalog\\/[a-zA-Z]+\\/connection-invitation\\/pacinv-[A-Za-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pprofiletask-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[A-Za-z-_]+\\/partner\\/partner-[A-Za-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^partner-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(https|HTTPS):\\/\\/[^\\/\\s]+(\\/\\S*)?$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:partnercentral:[a-z0-9\\-]*:[0-9]{12}:catalog\\/[a-zA-Z]+\\/connection-preferences$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pprofile-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pqatask-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pqdtask-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_-]+(:[a-zA-Z]+)?$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:[A-Za-z0-9._:/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(arn:[a-z-]+:s3:::|https:\\/\\/)[\\s\\S]*$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}-[A-Z]{2}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^bphistory-[a-z0-9]{13}$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z0-9]{1,3}$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z0-9]{2}$", "u")),
);

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ServiceCode: optionalKey(Schema_String),
    QuotaCode: optionalKey(Schema_String),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const Catalog = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "Catalog" }),
  ),
);

export type Catalog = typeof Catalog.Type;

export const ConnectionInvitationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "ConnectionInvitationId" }),
  ),
);

export type ConnectionInvitationId = typeof ConnectionInvitationId.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUEST_VALIDATION_FAILED"),
    Literal("BUSINESS_VALIDATION_FAILED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("LIMIT_EXCEEDED_NUMBER_OF_EMAIL"),
      Literal("LIMIT_EXCEEDED_NUMBER_OF_DOMAIN"),
      Literal("LIMIT_EXCEEDED_NUMBER_OF_CONNECTION_INVITATION_PER_DAY"),
      Literal("LIMIT_EXCEEDED_NUMBER_OF_ACTIVE_CONNECTION"),
      Literal("LIMIT_EXCEEDED_NUMBER_OF_OPEN_CONNECTION_INVITATION"),
      Literal("LIMIT_EXCEEDED_NUMBER_OF_PROFILE_UPDATE_PER_DAY"),
      Literal("LIMIT_EXCEEDED_NUMBER_OF_PROFILE_VISIBILITY_UPDATE_PER_DAY"),
      Literal("LIMIT_EXCEEDED_NUMBER_OF_ITEM_PER_BUSINESS_PLAN"),
      Literal("LIMIT_EXCEEDED_NUMBER_OF_ATTACHMENT_PER_BUSINESS_PLAN"),
      Literal("LIMIT_EXCEEDED_NUMBER_OF_BUSINESS_PLAN_PER_YEAR"),
    ]).annotate({ identifier: "ServiceQuotaExceededExceptionReason" }),
  );

export type ServiceQuotaExceededExceptionReason =
  typeof ServiceQuotaExceededExceptionReason.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ACCESS_DENIED"),
      Literal("INCOMPATIBLE_BENEFIT_AWS_PARTNER_STATE"),
      Literal("INCOMPATIBLE_PARTNER_STATE"),
    ]).annotate({ identifier: "AccessDeniedExceptionReason" }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const ResourceNotFoundExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PARTNER_NOT_FOUND"),
      Literal("PARTNER_PROFILE_NOT_FOUND"),
      Literal("PARTNER_PROFILE_TASK_NOT_FOUND"),
      Literal("PARTNER_DOMAIN_NOT_FOUND"),
      Literal("SENDER_PROFILE_NOT_FOUND"),
      Literal("RECEIVER_PROFILE_NOT_FOUND"),
      Literal("CONNECTION_INVITATION_NOT_FOUND"),
      Literal("CONNECTION_NOT_FOUND"),
      Literal("VERIFICATION_NOT_FOUND"),
      Literal("QUALIFICATIONS_ASSOCIATION_TASK_NOT_FOUND"),
      Literal("QUALIFICATIONS_DISASSOCIATION_TASK_NOT_FOUND"),
      Literal("BUSINESS_PLAN_NOT_FOUND"),
      Literal("BUSINESS_PLAN_ITEM_NOT_FOUND"),
      Literal("BUSINESS_PLAN_ATTACHMENT_NOT_FOUND"),
      Literal("BUSINESS_PLAN_SUBMISSION_TASK_NOT_FOUND"),
      Literal("BUSINESS_PLAN_ATTACHMENT_IMPORT_TASK_NOT_FOUND"),
    ]).annotate({ identifier: "ResourceNotFoundExceptionReason" }),
);

export type ResourceNotFoundExceptionReason =
  typeof ResourceNotFoundExceptionReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CONFLICT_CLIENT_TOKEN"),
    Literal("DUPLICATE_PARTNER"),
    Literal("INCOMPATIBLE_PROFILE_STATE"),
    Literal("INCOMPATIBLE_PARTNER_PROFILE_TASK_STATE"),
    Literal("DUPLICATE_CONNECTION_INVITATION"),
    Literal("INCOMPATIBLE_CONNECTION_INVITATION_STATE"),
    Literal("INCOMPATIBLE_CONNECTION_INVITATION_RECEIVER"),
    Literal("DUPLICATE_CONNECTION"),
    Literal("INCOMPATIBLE_CONNECTION_STATE"),
    Literal("INCOMPATIBLE_CONNECTION_PREFERENCES_REVISION"),
    Literal("ACCOUNT_ALREADY_VERIFIED"),
    Literal("VERIFICATION_ALREADY_IN_PROGRESS"),
    Literal("INCOMPATIBLE_QUALIFICATIONS_ASSOCIATION_TASK_STATE"),
    Literal("DUPLICATE_METRIC_NAME"),
    Literal("INCOMPATIBLE_TASK_STATE"),
    Literal("DUPLICATE_BUSINESS_PLAN_NAME"),
    Literal("INCOMPATIBLE_BUSINESS_PLAN_STATE"),
    Literal("INCOMPATIBLE_BUSINESS_PLAN_LINKED_ITEM"),
  ]).annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const PartnerIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_5.annotate({ identifier: "PartnerIdentifier" }),
  ),
);

export type PartnerIdentifier = typeof PartnerIdentifier.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(320),
    schemaPattern_6.annotate({ identifier: "Email" }),
  ),
);

export type Email = typeof Email.Type;

export const EmailVerificationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(6),
    isMaxCodePoints(6),
    schemaPattern_7.annotate({ identifier: "EmailVerificationCode" }),
  ),
);

export type EmailVerificationCode = typeof EmailVerificationCode.Type;

export const BusinessPlanIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_8.annotate({ identifier: "BusinessPlanIdentifier" }),
  ),
);

export type BusinessPlanIdentifier = typeof BusinessPlanIdentifier.Type;

export const BusinessPlanItemId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "BusinessPlanItemId" }),
  ),
);

export type BusinessPlanItemId = typeof BusinessPlanItemId.Type;

export const AssociationResourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
      schemaPattern_10.annotate({
        identifier: "AssociationResourceIdentifier",
      }),
    ),
);

export type AssociationResourceIdentifier =
  typeof AssociationResourceIdentifier.Type;

export const BusinessPlanId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_11.annotate({ identifier: "BusinessPlanId" }),
  ),
);

export type BusinessPlanId = typeof BusinessPlanId.Type;

export const BusinessPlanArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_12.annotate({ identifier: "BusinessPlanArn" }),
  ),
);

export type BusinessPlanArn = typeof BusinessPlanArn.Type;

export const BusinessPlanName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_13.annotate({ identifier: "BusinessPlanName" }),
  ),
);

export type BusinessPlanName = typeof BusinessPlanName.Type;

export const BusinessPlanLocation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GLOBAL"),
    Literal("ASIA_PACIFIC_AND_JAPAN"),
    Literal("EUROPE_MIDDLE_EAST_AND_AFRICA"),
    Literal("GREATER_CHINA"),
    Literal("LATIN_AMERICA"),
    Literal("NORTH_AMERICA"),
    Literal("AUSTRALIA_AND_NEW_ZEALAND"),
    Literal("BRAZIL_SUB_REGION"),
    Literal("CANADA_SUB_REGION"),
    Literal("CHINA_MAINLAND_AND_HONG_KONG"),
    Literal("EUROPE_CENTRAL"),
    Literal("EUROPE_NORTH"),
    Literal("EUROPE_SOUTH"),
    Literal("FRANCE_SUB_REGION"),
    Literal("GERMANY_SUB_REGION"),
    Literal("INDIA_SUB_REGION"),
    Literal("ISRAEL_SUB_REGION"),
    Literal("JAPAN_SUB_REGION"),
    Literal("KOREA_SUB_REGION"),
    Literal("MEXICO_SUB_REGION"),
    Literal("MIDDLE_EAST_NORTH_AFRICA_AND_TURKEY"),
    Literal("NORTHERN_LATIN_AMERICA"),
    Literal("SOUTHEAST_ASIA"),
    Literal("SOUTHERN_LATIN_AMERICA"),
    Literal("SUB_SAHARAN_AFRICA"),
    Literal("TAIWAN_SUB_REGION"),
    Literal("UNITED_KINGDOM_AND_IRELAND"),
    Literal("UNITED_STATES_SUB_REGION"),
    Literal("AD"),
    Literal("AE"),
    Literal("AF"),
    Literal("AG"),
    Literal("AI"),
    Literal("AL"),
    Literal("AM"),
    Literal("AO"),
    Literal("AQ"),
    Literal("AR"),
    Literal("AS"),
    Literal("AT"),
    Literal("AU"),
    Literal("AW"),
    Literal("AX"),
    Literal("AZ"),
    Literal("BA"),
    Literal("BB"),
    Literal("BD"),
    Literal("BE"),
    Literal("BF"),
    Literal("BG"),
    Literal("BH"),
    Literal("BI"),
    Literal("BJ"),
    Literal("BL"),
    Literal("BM"),
    Literal("BN"),
    Literal("BO"),
    Literal("BQ"),
    Literal("BR"),
    Literal("BS"),
    Literal("BT"),
    Literal("BV"),
    Literal("BW"),
    Literal("BY"),
    Literal("BZ"),
    Literal("CA"),
    Literal("CD"),
    Literal("CF"),
    Literal("CG"),
    Literal("CH"),
    Literal("CI"),
    Literal("CL"),
    Literal("CM"),
    Literal("CN"),
    Literal("CO"),
    Literal("CR"),
    Literal("CU"),
    Literal("CV"),
    Literal("CW"),
    Literal("CY"),
    Literal("CZ"),
    Literal("DE"),
    Literal("DJ"),
    Literal("DK"),
    Literal("DM"),
    Literal("DO"),
    Literal("DZ"),
    Literal("EC"),
    Literal("EE"),
    Literal("EG"),
    Literal("EH"),
    Literal("ER"),
    Literal("ES"),
    Literal("ET"),
    Literal("FI"),
    Literal("FJ"),
    Literal("FK"),
    Literal("FM"),
    Literal("FO"),
    Literal("FR"),
    Literal("GA"),
    Literal("GB"),
    Literal("GD"),
    Literal("GE"),
    Literal("GF"),
    Literal("GG"),
    Literal("GH"),
    Literal("GI"),
    Literal("GL"),
    Literal("GM"),
    Literal("GN"),
    Literal("GP"),
    Literal("GQ"),
    Literal("GR"),
    Literal("GS"),
    Literal("GT"),
    Literal("GU"),
    Literal("GW"),
    Literal("GY"),
    Literal("HK"),
    Literal("HN"),
    Literal("HR"),
    Literal("HT"),
    Literal("HU"),
    Literal("ID"),
    Literal("IE"),
    Literal("IL"),
    Literal("IM"),
    Literal("IN"),
    Literal("IO"),
    Literal("IQ"),
    Literal("IR"),
    Literal("IS"),
    Literal("IT"),
    Literal("JE"),
    Literal("JM"),
    Literal("JO"),
    Literal("JP"),
    Literal("KE"),
    Literal("KG"),
    Literal("KH"),
    Literal("KI"),
    Literal("KM"),
    Literal("KN"),
    Literal("KR"),
    Literal("KW"),
    Literal("KY"),
    Literal("KZ"),
    Literal("LA"),
    Literal("LB"),
    Literal("LC"),
    Literal("LI"),
    Literal("LK"),
    Literal("LR"),
    Literal("LS"),
    Literal("LT"),
    Literal("LU"),
    Literal("LV"),
    Literal("LY"),
    Literal("MA"),
    Literal("MC"),
    Literal("MD"),
    Literal("ME"),
    Literal("MF"),
    Literal("MG"),
    Literal("MH"),
    Literal("MK"),
    Literal("ML"),
    Literal("MM"),
    Literal("MN"),
    Literal("MO"),
    Literal("MP"),
    Literal("MQ"),
    Literal("MR"),
    Literal("MS"),
    Literal("MT"),
    Literal("MU"),
    Literal("MV"),
    Literal("MW"),
    Literal("MX"),
    Literal("MY"),
    Literal("MZ"),
    Literal("NA"),
    Literal("NC"),
    Literal("NE"),
    Literal("NF"),
    Literal("NG"),
    Literal("NI"),
    Literal("NL"),
    Literal("NO"),
    Literal("NP"),
    Literal("NR"),
    Literal("NU"),
    Literal("NZ"),
    Literal("OM"),
    Literal("PA"),
    Literal("PE"),
    Literal("PF"),
    Literal("PG"),
    Literal("PH"),
    Literal("PK"),
    Literal("PL"),
    Literal("PM"),
    Literal("PN"),
    Literal("PR"),
    Literal("PS"),
    Literal("PT"),
    Literal("PW"),
    Literal("PY"),
    Literal("QA"),
    Literal("RE"),
    Literal("RO"),
    Literal("RS"),
    Literal("RU"),
    Literal("RW"),
    Literal("SA"),
    Literal("SB"),
    Literal("SC"),
    Literal("SD"),
    Literal("SE"),
    Literal("SG"),
    Literal("SH"),
    Literal("SI"),
    Literal("SK"),
    Literal("SL"),
    Literal("SM"),
    Literal("SN"),
    Literal("SO"),
    Literal("SR"),
    Literal("SS"),
    Literal("ST"),
    Literal("SV"),
    Literal("SX"),
    Literal("SY"),
    Literal("SZ"),
    Literal("TC"),
    Literal("TD"),
    Literal("TF"),
    Literal("TG"),
    Literal("TH"),
    Literal("TJ"),
    Literal("TK"),
    Literal("TL"),
    Literal("TM"),
    Literal("TN"),
    Literal("TO"),
    Literal("TR"),
    Literal("TT"),
    Literal("TV"),
    Literal("TW"),
    Literal("TZ"),
    Literal("UA"),
    Literal("UG"),
    Literal("UM"),
    Literal("US"),
    Literal("UY"),
    Literal("UZ"),
    Literal("VA"),
    Literal("VC"),
    Literal("VE"),
    Literal("VG"),
    Literal("VI"),
    Literal("VN"),
    Literal("VU"),
    Literal("WF"),
    Literal("XK"),
    Literal("YE"),
    Literal("YT"),
    Literal("ZA"),
    Literal("ZM"),
    Literal("ZW"),
  ]).annotate({ identifier: "BusinessPlanLocation" }),
);

export type BusinessPlanLocation = typeof BusinessPlanLocation.Type;

export const AnalysisDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(51200),
    schemaPattern_14.annotate({ identifier: "AnalysisDocument" }),
  ),
);

export type AnalysisDocument = typeof AnalysisDocument.Type;

export const BusinessPlanStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DRAFT"),
    Literal("ACTIVE"),
    Literal("CANCELED"),
    Literal("COMPLETED"),
    Literal("IN_REVIEW"),
  ]).annotate({ identifier: "BusinessPlanStatus" }),
);

export type BusinessPlanStatus = typeof BusinessPlanStatus.Type;

export const BusinessPlanSubmissionTaskId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern_15.annotate({ identifier: "BusinessPlanSubmissionTaskId" }),
    ),
);

export type BusinessPlanSubmissionTaskId =
  typeof BusinessPlanSubmissionTaskId.Type;

export const BusinessPlanSubmissionTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("IN_PROGRESS"),
      Literal("SUCCEEDED"),
      Literal("FAILED"),
      Literal("CANCELED"),
    ]).annotate({ identifier: "BusinessPlanSubmissionTaskStatus" }),
  );

export type BusinessPlanSubmissionTaskStatus =
  typeof BusinessPlanSubmissionTaskStatus.Type;

export const ConnectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_16.annotate({ identifier: "ConnectionId" }),
  ),
);

export type ConnectionId = typeof ConnectionId.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OPPORTUNITY_COLLABORATION"), Literal("SUBSIDIARY")]).annotate(
    { identifier: "ConnectionType" },
  ),
);

export type ConnectionType = typeof ConnectionType.Type;

export const ConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_17.annotate({ identifier: "ConnectionArn" }),
  ),
);

export type ConnectionArn = typeof ConnectionArn.Type;

export const AwsAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_18.annotate({ identifier: "AwsAccountId" }),
  ),
);

export type AwsAccountId = typeof AwsAccountId.Type;

export const ConnectionInvitationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_19.annotate({ identifier: "ConnectionInvitationArn" }),
  ),
);

export type ConnectionInvitationArn = typeof ConnectionInvitationArn.Type;

export const ParticipantIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "ParticipantIdentifier" }),
  ),
);

export type ParticipantIdentifier = typeof ParticipantIdentifier.Type;

export const ParticipantType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SENDER"), Literal("RECEIVER")]).annotate({
    identifier: "ParticipantType",
  }),
);

export type ParticipantType = typeof ParticipantType.Type;

export const InvitationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("ACCEPTED"),
    Literal("REJECTED"),
    Literal("CANCELED"),
    Literal("EXPIRED"),
  ]).annotate({ identifier: "InvitationStatus" }),
);

export type InvitationStatus = typeof InvitationStatus.Type;

export const SensitiveUnicodeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(80),
    schemaPattern_13.annotate({ identifier: "SensitiveUnicodeString" }),
  ),
);

export type SensitiveUnicodeString = typeof SensitiveUnicodeString.Type;

export const ProfileTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(80),
    schemaPattern_20.annotate({ identifier: "ProfileTaskId" }),
  ),
);

export type ProfileTaskId = typeof ProfileTaskId.Type;

export const PartnerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_21.annotate({ identifier: "PartnerArn" }),
  ),
);

export type PartnerArn = typeof PartnerArn.Type;

export const PartnerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_22.annotate({ identifier: "PartnerId" })),
);

export type PartnerId = typeof PartnerId.Type;

export const ProfileTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("CANCELED"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ProfileTaskStatus" }),
);

export type ProfileTaskStatus = typeof ProfileTaskStatus.Type;

export const BusinessPlanItemType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GOAL"),
    Literal("KPI"),
    Literal("INITIATIVE"),
    Literal("ACTIVITY"),
    Literal("PARTNERSHIP_GOAL"),
    Literal("STRATEGIC_GOAL"),
  ]).annotate({ identifier: "BusinessPlanItemType" }),
);

export type BusinessPlanItemType = typeof BusinessPlanItemType.Type;

export const BusinessPlanItemName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_23.annotate({ identifier: "BusinessPlanItemName" }),
  ),
);

export type BusinessPlanItemName = typeof BusinessPlanItemName.Type;

export const BusinessPlanItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NOT_STARTED"),
    Literal("ON_TRACK"),
    Literal("AT_RISK"),
    Literal("DROPPED"),
    Literal("COMPLETED"),
    Literal("MISSED"),
    Literal("NOT_COMPLETE"),
  ]).annotate({ identifier: "BusinessPlanItemStatus" }),
);

export type BusinessPlanItemStatus = typeof BusinessPlanItemStatus.Type;

export const BusinessPlanItemOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_23.annotate({ identifier: "BusinessPlanItemOwner" }),
  ),
);

export type BusinessPlanItemOwner = typeof BusinessPlanItemOwner.Type;

export const BusinessPlanItemStage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BUILD"),
    Literal("MARKET"),
    Literal("SELL"),
    Literal("ONBOARD"),
  ]).annotate({ identifier: "BusinessPlanItemStage" }),
);

export type BusinessPlanItemStage = typeof BusinessPlanItemStage.Type;

export const BusinessPlanItemKeyword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_23.annotate({ identifier: "BusinessPlanItemKeyword" }),
  ),
);

export type BusinessPlanItemKeyword = typeof BusinessPlanItemKeyword.Type;

export const CompletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLETED"), Literal("DID_NOT_MEET")]).annotate({
    identifier: "CompletionStatus",
  }),
);

export type CompletionStatus = typeof CompletionStatus.Type;

export const PrimarySolutionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SOFTWARE_PRODUCTS"),
    Literal("CONSULTING_SERVICES"),
    Literal("PROFESSIONAL_SERVICES"),
    Literal("MANAGED_SERVICES"),
    Literal("HARDWARE_PRODUCTS"),
    Literal("COMMUNICATION_SERVICES"),
    Literal("VALUE_ADDED_RESALE_AWS_SERVICES"),
    Literal("TRAINING_SERVICES"),
  ]).annotate({ identifier: "PrimarySolutionType" }),
);

export type PrimarySolutionType = typeof PrimarySolutionType.Type;

export const FileName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_24.annotate({ identifier: "FileName" }),
  ),
);

export type FileName = typeof FileName.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(253),
    schemaPattern_25.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const AttachmentDownloadUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(8192),
    schemaPattern_26.annotate({ identifier: "AttachmentDownloadUrl" }),
  ),
);

export type AttachmentDownloadUrl = typeof AttachmentDownloadUrl.Type;

export const BusinessPlanAttachmentImportTaskId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern_15.annotate({
        identifier: "BusinessPlanAttachmentImportTaskId",
      }),
    ),
  );

export type BusinessPlanAttachmentImportTaskId =
  typeof BusinessPlanAttachmentImportTaskId.Type;

export const BusinessPlanAttachmentImportTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("IN_PROGRESS"),
      Literal("SUCCEEDED"),
      Literal("FAILED"),
      Literal("CANCELED"),
    ]).annotate({ identifier: "BusinessPlanAttachmentImportTaskStatus" }),
  );

export type BusinessPlanAttachmentImportTaskStatus =
  typeof BusinessPlanAttachmentImportTaskStatus.Type;

export const AwsEngagement = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "AwsEngagement",
  }),
);

export type AwsEngagement = typeof AwsEngagement.Type;

export const ConnectionPreferencesArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_27.annotate({ identifier: "ConnectionPreferencesArn" }),
  ),
);

export type ConnectionPreferencesArn = typeof ConnectionPreferencesArn.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALLOW_ALL"),
    Literal("DENY_ALL"),
    Literal("ALLOW_BY_DEFAULT_DENY_SOME"),
  ]).annotate({ identifier: "AccessType" }),
);

export type AccessType = typeof AccessType.Type;

export const ProfileVisibility = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PRIVATE"), Literal("PUBLIC")]).annotate({
    identifier: "ProfileVisibility",
  }),
);

export type ProfileVisibility = typeof ProfileVisibility.Type;

export const PartnerProfileId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_28.annotate({ identifier: "PartnerProfileId" }),
  ),
);

export type PartnerProfileId = typeof PartnerProfileId.Type;

export const QualificationsAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ASSOCIATED"), Literal("NOT_ASSOCIATED")]).annotate({
      identifier: "QualificationsAssociationStatus",
    }),
);

export type QualificationsAssociationStatus =
  typeof QualificationsAssociationStatus.Type;

export const QualificationsAssociationTaskId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern_29.annotate({
        identifier: "QualificationsAssociationTaskId",
      }),
    ),
);

export type QualificationsAssociationTaskId =
  typeof QualificationsAssociationTaskId.Type;

export const QualificationsAssociationTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("IN_PROGRESS"), Literal("SUCCEEDED")]).annotate({
      identifier: "QualificationsAssociationTaskStatus",
    }),
  );

export type QualificationsAssociationTaskStatus =
  typeof QualificationsAssociationTaskStatus.Type;

export const QualificationsDisassociationTaskId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern_30.annotate({
        identifier: "QualificationsDisassociationTaskId",
      }),
    ),
  );

export type QualificationsDisassociationTaskId =
  typeof QualificationsDisassociationTaskId.Type;

export const QualificationsDisassociationTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("IN_PROGRESS"), Literal("SUCCEEDED")]).annotate({
      identifier: "QualificationsDisassociationTaskStatus",
    }),
  );

export type QualificationsDisassociationTaskStatus =
  typeof QualificationsDisassociationTaskStatus.Type;

export const VerificationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BUSINESS_VERIFICATION"),
    Literal("REGISTRANT_VERIFICATION"),
  ]).annotate({ identifier: "VerificationType" }),
);

export type VerificationType = typeof VerificationType.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_CUSTOMER_ACTION"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
    Literal("SUCCEEDED"),
    Literal("REJECTED"),
  ]).annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof VerificationStatus.Type;

export const VerificationStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_13.annotate({ identifier: "VerificationStatusReason" }),
  ),
);

export type VerificationStatusReason = typeof VerificationStatusReason.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_31.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const BusinessPlanHistoryScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PLAN"), Literal("ITEM")]).annotate({
    identifier: "BusinessPlanHistoryScope",
  }),
);

export type BusinessPlanHistoryScope = typeof BusinessPlanHistoryScope.Type;

export const ConnectionTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_32.annotate({ identifier: "ConnectionTypeFilter" }),
  ),
);

export type ConnectionTypeFilter = typeof ConnectionTypeFilter.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_33.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof TaggableResourceArn.Type;

export const FileUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_34.annotate({ identifier: "FileUrl" }),
  ),
);

export type FileUrl = typeof FileUrl.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const BusinessValidationCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INCOMPATIBLE_CONNECTION_INVITATION_REQUEST"),
    Literal("INCOMPATIBLE_LEGAL_NAME"),
    Literal("INCOMPATIBLE_KNOW_YOUR_BUSINESS_STATUS"),
    Literal("INCOMPATIBLE_IDENTITY_VERIFICATION_STATUS"),
    Literal("INVALID_ACCOUNT_LINKING_STATUS"),
    Literal("INVALID_ACCOUNT_STATE"),
    Literal("INCOMPATIBLE_DOMAIN"),
    Literal("INELIGIBLE_ACCOUNT_TIER"),
    Literal("MISSING_ACTIVE_SUBSIDIARY_CONNECTION"),
    Literal("INCOMPATIBLE_SUBSIDIARY_CONNECTION"),
    Literal("INCOMPATIBLE_PRIMARY_PARTNER"),
    Literal("QUALIFICATIONS_ASSOCIATION_LIMIT_EXCEEDED"),
    Literal("QUALIFICATIONS_ASSOCIATION_NOT_FOUND"),
    Literal("QUALIFICATIONS_ASSOCIATION_EXISTS"),
    Literal("INCOMPATIBLE_SUBSIDIARY_AUTHORIZATION"),
    Literal("INCOMPATIBLE_BUSINESS_PLAN_DATE"),
    Literal("INVALID_VALUE"),
    Literal("INCOMPATIBLE_CATALOG"),
    Literal("INCOMPATIBLE_LOCATION"),
    Literal("INCOMPATIBLE_BUSINESS_PLAN_PARENT_ITEM"),
    Literal("INCOMPATIBLE_BUSINESS_PLAN_LINKED_ITEM"),
    Literal("INCOMPATIBLE_BUSINESS_PLAN_ITEM"),
    Literal("INCOMPATIBLE_ASSOCIATION_RESOURCE"),
    Literal("INCOMPATIBLE_ANALYSIS_DOCUMENT"),
    Literal("INCOMPATIBLE_BUSINESS_PLAN_ASSOCIATION"),
    Literal("INTERNAL_PROCESSING_ERROR"),
    Literal("REWORK_NEEDED"),
  ]).annotate({ identifier: "BusinessValidationCode" }),
);

export type BusinessValidationCode = typeof BusinessValidationCode.Type;

export const UnicodeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(80),
    schemaPattern_13.annotate({ identifier: "UnicodeString" }),
  ),
);

export type UnicodeString = typeof UnicodeString.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_26.annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Url.Type;

export const IndustrySegment = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AGRICULTURE_MINING"),
    Literal("BIOTECHNOLOGY"),
    Literal("BUSINESS_CONSUMER_SERVICES"),
    Literal("BUSINESS_SERV"),
    Literal("COMMUNICATIONS"),
    Literal("COMPUTER_HARDWARE"),
    Literal("COMPUTERS_ELECTRONICS"),
    Literal("COMPUTER_SOFTWARE"),
    Literal("CONSUMER_GOODS"),
    Literal("CONSUMER_RELATED"),
    Literal("EDUCATION"),
    Literal("ENERGY_UTILITIES"),
    Literal("FINANCIAL_SERVICES"),
    Literal("GAMING"),
    Literal("GOVERNMENT"),
    Literal("GOVERNMENT_EDUCATION_PUBLIC_SERVICES"),
    Literal("HEALTHCARE"),
    Literal("HEALTHCARE_PHARMACEUTICALS_BIOTECH"),
    Literal("INDUSTRIAL_ENERGY"),
    Literal("INTERNET_SPECIFIC"),
    Literal("LIFE_SCIENCES"),
    Literal("MANUFACTURING"),
    Literal("MEDIA_ENTERTAINMENT_LEISURE"),
    Literal("MEDIA_ENTERTAINMENT"),
    Literal("MEDICAL_HEALTH"),
    Literal("NON_PROFIT_ORGANIZATION"),
    Literal("OTHER"),
    Literal("PROFESSIONAL_SERVICES"),
    Literal("REAL_ESTATE_CONSTRUCTION"),
    Literal("RETAIL"),
    Literal("RETAIL_WHOLESALE_DISTRIBUTION"),
    Literal("SEMICONDUCTOR_ELECTR"),
    Literal("SOFTWARE_INTERNET"),
    Literal("TELECOMMUNICATIONS"),
    Literal("TRANSPORTATION_LOGISTICS"),
    Literal("TRAVEL_HOSPITALITY"),
    Literal("WHOLESALE_DISTRIBUTION"),
  ]).annotate({ identifier: "IndustrySegment" }),
);

export type IndustrySegment = typeof IndustrySegment.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_35.annotate({ identifier: "Locale" })),
);

export type Locale = typeof Locale.Type;

export const ProfileValidationErrorReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INVALID_CONTENT"),
      Literal("DUPLICATE_PROFILE"),
      Literal("INVALID_LOGO"),
      Literal("INVALID_LOGO_URL"),
      Literal("INVALID_LOGO_FILE"),
      Literal("INVALID_LOGO_SIZE"),
      Literal("INVALID_WEBSITE_URL"),
    ]).annotate({ identifier: "ProfileValidationErrorReason" }),
);

export type ProfileValidationErrorReason =
  typeof ProfileValidationErrorReason.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AttachmentSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS"), Literal("PARTNER")]).annotate({
    identifier: "AttachmentSource",
  }),
);

export type AttachmentSource = typeof AttachmentSource.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "ContentType" }),
  ),
);

export type ContentType = typeof ContentType.Type;

export const RegistrantVerificationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CompletionUrl: Schema_String,
      CompletionUrlExpiresAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "RegistrantVerificationResponse" }),
);

export type RegistrantVerificationResponse =
  typeof RegistrantVerificationResponse.Type;

export const BusinessPlanHistoryEntryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_36.annotate({ identifier: "BusinessPlanHistoryEntryId" }),
  ),
);

export type BusinessPlanHistoryEntryId = typeof BusinessPlanHistoryEntryId.Type;

export const BusinessPlanHistoryAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATE"), Literal("UPDATE"), Literal("DELETE")]).annotate({
    identifier: "BusinessPlanHistoryAction",
  }),
);

export type BusinessPlanHistoryAction = typeof BusinessPlanHistoryAction.Type;

export const BusinessPlanHistoryChangeActor = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("PARTNER"), Literal("AWS")]).annotate({
      identifier: "BusinessPlanHistoryChangeActor",
    }),
);

export type BusinessPlanHistoryChangeActor =
  typeof BusinessPlanHistoryChangeActor.Type;

export const BusinessPlanItemDisplayName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_23.annotate({ identifier: "BusinessPlanItemDisplayName" }),
    ),
);

export type BusinessPlanItemDisplayName =
  typeof BusinessPlanItemDisplayName.Type;

export const RegistrantVerificationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "RegistrantVerificationDetails" }),
);

export type RegistrantVerificationDetails =
  typeof RegistrantVerificationDetails.Type;

export const FieldValidationCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUIRED_FIELD_MISSING"),
    Literal("DUPLICATE_VALUE"),
    Literal("INVALID_VALUE"),
    Literal("INVALID_STRING_FORMAT"),
    Literal("TOO_MANY_VALUES"),
    Literal("ACTION_NOT_PERMITTED"),
    Literal("INVALID_ENUM_VALUE"),
    Literal("INVALID_DATE_RANGE"),
  ]).annotate({ identifier: "FieldValidationCode" }),
);

export type FieldValidationCode = typeof FieldValidationCode.Type;

export const ConnectionTypeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("CANCELED")]).annotate({
    identifier: "ConnectionTypeStatus",
  }),
);

export type ConnectionTypeStatus = typeof ConnectionTypeStatus.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(2),
    schemaPattern_37.annotate({ identifier: "CountryCode" }),
  ),
);

export type CountryCode = typeof CountryCode.Type;

export const SubdivisionCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(3),
    schemaPattern_38.annotate({ identifier: "SubdivisionCode" }),
  ),
);

export type SubdivisionCode = typeof SubdivisionCode.Type;

export const BusinessPlanHistoryAttributeName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_23.annotate({
        identifier: "BusinessPlanHistoryAttributeName",
      }),
    ),
  );

export type BusinessPlanHistoryAttributeName =
  typeof BusinessPlanHistoryAttributeName.Type;

export const LegalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(80),
    schemaPattern_13.annotate({ identifier: "LegalName" }),
  ),
);

export type LegalName = typeof LegalName.Type;

export const RegistrationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(80),
    schemaPattern_13.annotate({ identifier: "RegistrationId" }),
  ),
);

export type RegistrationId = typeof RegistrationId.Type;

export const JurisdictionCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(2),
    schemaPattern_39.annotate({ identifier: "JurisdictionCode" }),
  ),
);

export type JurisdictionCode = typeof JurisdictionCode.Type;

export const SellerProfileId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_2.annotate({ identifier: "SellerProfileId" }),
  ),
);

export type SellerProfileId = typeof SellerProfileId.Type;

export const GetBusinessPlanSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
    }),
);

export type GetBusinessPlanSettingsRequest =
  typeof GetBusinessPlanSettingsRequest.Type;

export const GetConnectionPreferencesRequest = GetBusinessPlanSettingsRequest;

export type GetConnectionPreferencesRequest =
  typeof GetConnectionPreferencesRequest.Type;

export const GetConnectionInvitationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Identifier: ConnectionInvitationId,
    }),
);

export type GetConnectionInvitationRequest =
  typeof GetConnectionInvitationRequest.Type;

export const AcceptConnectionInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Identifier: ConnectionInvitationId,
      ClientToken: ClientToken,
    }),
  );

export type AcceptConnectionInvitationRequest =
  typeof AcceptConnectionInvitationRequest.Type;

export const CancelConnectionInvitationRequest =
  AcceptConnectionInvitationRequest;

export type CancelConnectionInvitationRequest =
  typeof CancelConnectionInvitationRequest.Type;

export const RejectConnectionInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Identifier: ConnectionInvitationId,
      ClientToken: ClientToken,
      Reason: optionalKey(Schema_String.check(isMaxCodePoints(256))),
    }),
  );

export type RejectConnectionInvitationRequest =
  typeof RejectConnectionInvitationRequest.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      Reason: ServiceQuotaExceededExceptionReason,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: AccessDeniedExceptionReason,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: ResourceNotFoundExceptionReason,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: ConflictExceptionReason,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const GetAllianceLeadContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
    }),
);

export type GetAllianceLeadContactRequest =
  typeof GetAllianceLeadContactRequest.Type;

export const GetPartnerRequest = GetAllianceLeadContactRequest;

export type GetPartnerRequest = typeof GetPartnerRequest.Type;

export const GetProfileUpdateTaskRequest = GetAllianceLeadContactRequest;

export type GetProfileUpdateTaskRequest =
  typeof GetProfileUpdateTaskRequest.Type;

export const GetProfileVisibilityRequest = GetAllianceLeadContactRequest;

export type GetProfileVisibilityRequest =
  typeof GetProfileVisibilityRequest.Type;

export const GetQualificationsAssociationDetailsRequest =
  GetAllianceLeadContactRequest;

export type GetQualificationsAssociationDetailsRequest =
  typeof GetQualificationsAssociationDetailsRequest.Type;

export const GetQualificationsAssociationTaskRequest =
  GetAllianceLeadContactRequest;

export type GetQualificationsAssociationTaskRequest =
  typeof GetQualificationsAssociationTaskRequest.Type;

export const GetQualificationsDisassociationTaskRequest =
  GetAllianceLeadContactRequest;

export type GetQualificationsDisassociationTaskRequest =
  typeof GetQualificationsDisassociationTaskRequest.Type;

export const SendEmailVerificationCodeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Email: Email,
    }),
  );

export type SendEmailVerificationCodeRequest =
  typeof SendEmailVerificationCodeRequest.Type;

export const AssociateAwsTrainingCertificationEmailDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: optionalKey(ClientToken),
      Email: Email,
      EmailVerificationCode: EmailVerificationCode,
    }),
  );

export type AssociateAwsTrainingCertificationEmailDomainRequest =
  typeof AssociateAwsTrainingCertificationEmailDomainRequest.Type;

export const CancelBusinessPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Identifier: BusinessPlanIdentifier,
    ClientToken: optionalKey(ClientToken),
  }),
);

export type CancelBusinessPlanRequest = typeof CancelBusinessPlanRequest.Type;

export const GetBusinessPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Identifier: BusinessPlanIdentifier,
  }),
);

export type GetBusinessPlanRequest = typeof GetBusinessPlanRequest.Type;

export const GetBusinessPlanItemSchemaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
    }),
  );

export type GetBusinessPlanItemSchemaRequest =
  typeof GetBusinessPlanItemSchemaRequest.Type;

export const StartBusinessPlanSubmissionTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      ClientToken: optionalKey(ClientToken),
    }),
  );

export type StartBusinessPlanSubmissionTaskRequest =
  typeof StartBusinessPlanSubmissionTaskRequest.Type;

export const DeleteBusinessPlanItemRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      PlanItemId: BusinessPlanItemId,
    }),
);

export type DeleteBusinessPlanItemRequest =
  typeof DeleteBusinessPlanItemRequest.Type;

export const GetBusinessPlanItemRequest = DeleteBusinessPlanItemRequest;

export type GetBusinessPlanItemRequest = typeof GetBusinessPlanItemRequest.Type;

export const AssociateBusinessPlanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      PlanItemId: BusinessPlanItemId,
      AssociationResourceIdentifier: AssociationResourceIdentifier,
    }),
);

export type AssociateBusinessPlanRequest =
  typeof AssociateBusinessPlanRequest.Type;

export const DisassociateBusinessPlanRequest = AssociateBusinessPlanRequest;

export type DisassociateBusinessPlanRequest =
  typeof DisassociateBusinessPlanRequest.Type;

export const AssociationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    PlanId: BusinessPlanId,
    PlanItemId: BusinessPlanItemId,
    AssociationResourceArn: AssociationResourceIdentifier,
    AssociatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AssociationSummary" }),
);

export type AssociationSummary = typeof AssociationSummary.Type;

export const GetBusinessPlanItemSchemaResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PlanId: BusinessPlanId,
      PlanArn: BusinessPlanArn,
      Catalog: Catalog,
      Schema: Json.annotate({ expected: "JSON value" }),
    }),
  );

export type GetBusinessPlanItemSchemaResponse =
  typeof GetBusinessPlanItemSchemaResponse.Type;

export const UpdateBusinessPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Identifier: BusinessPlanIdentifier,
    Name: optionalKey(BusinessPlanName),
    EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    Location: optionalKey(BusinessPlanLocation),
    AnalysisDocument: optionalKey(AnalysisDocument),
  }),
);

export type UpdateBusinessPlanRequest = typeof UpdateBusinessPlanRequest.Type;

export const CancelBusinessPlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: BusinessPlanId,
    Arn: BusinessPlanArn,
    Catalog: Catalog,
    Name: BusinessPlanName,
    EndedAt: Schema_String.annotate({ format: "date-time" }),
    Location: BusinessPlanLocation,
    AnalysisDocument: AnalysisDocument,
    Status: BusinessPlanStatus,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type CancelBusinessPlanResponse = typeof CancelBusinessPlanResponse.Type;

export const CreateBusinessPlanResponse = CancelBusinessPlanResponse;

export type CreateBusinessPlanResponse = typeof CreateBusinessPlanResponse.Type;

export const GetBusinessPlanResponse = CancelBusinessPlanResponse;

export type GetBusinessPlanResponse = typeof GetBusinessPlanResponse.Type;

export const UpdateBusinessPlanResponse = CancelBusinessPlanResponse;

export type UpdateBusinessPlanResponse = typeof UpdateBusinessPlanResponse.Type;

export const BusinessPlanSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: BusinessPlanId,
    Arn: BusinessPlanArn,
    Catalog: Catalog,
    Name: BusinessPlanName,
    Status: BusinessPlanStatus,
    Location: BusinessPlanLocation,
    EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "BusinessPlanSummary" }),
);

export type BusinessPlanSummary = typeof BusinessPlanSummary.Type;

export const CancelBusinessPlanSubmissionTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      ClientToken: optionalKey(ClientToken),
      TaskId: BusinessPlanSubmissionTaskId,
    }),
  );

export type CancelBusinessPlanSubmissionTaskRequest =
  typeof CancelBusinessPlanSubmissionTaskRequest.Type;

export const GetBusinessPlanSubmissionTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      TaskId: BusinessPlanSubmissionTaskId,
    }),
  );

export type GetBusinessPlanSubmissionTaskRequest =
  typeof GetBusinessPlanSubmissionTaskRequest.Type;

export const GetConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Identifier: ConnectionId,
  }),
);

export type GetConnectionRequest = typeof GetConnectionRequest.Type;

export const CancelConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Identifier: ConnectionId,
    ConnectionType: ConnectionType,
    Reason: Schema_String.check(isMaxCodePoints(256)),
    ClientToken: ClientToken,
  }),
);

export type CancelConnectionRequest = typeof CancelConnectionRequest.Type;

export const ConnectionInvitationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Id: ConnectionInvitationId,
      Arn: ConnectionInvitationArn,
      ConnectionId: optionalKey(ConnectionId),
      ConnectionType: ConnectionType,
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
      ExpiresAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      OtherParticipantIdentifier: ParticipantIdentifier,
      ParticipantType: ParticipantType,
      Status: InvitationStatus,
    }).annotate({ identifier: "ConnectionInvitationSummary" }),
);

export type ConnectionInvitationSummary =
  typeof ConnectionInvitationSummary.Type;

export const CancelConnectionInvitationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Id: ConnectionInvitationId,
      Arn: ConnectionInvitationArn,
      ConnectionId: optionalKey(ConnectionId),
      ConnectionType: ConnectionType,
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
      ExpiresAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      OtherParticipantIdentifier: ParticipantIdentifier,
      ParticipantType: ParticipantType,
      Status: InvitationStatus,
      InvitationMessage: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      InviterEmail: Email,
      InviterName: SensitiveUnicodeString,
    }),
  );

export type CancelConnectionInvitationResponse =
  typeof CancelConnectionInvitationResponse.Type;

export const CreateConnectionInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      ClientToken: ClientToken,
      ConnectionType: ConnectionType,
      Email: Email,
      Message: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      Name: SensitiveUnicodeString,
      ReceiverIdentifier: ParticipantIdentifier,
    }),
  );

export type CreateConnectionInvitationRequest =
  typeof CreateConnectionInvitationRequest.Type;

export const CreateConnectionInvitationResponse =
  CancelConnectionInvitationResponse;

export type CreateConnectionInvitationResponse =
  typeof CreateConnectionInvitationResponse.Type;

export const GetConnectionInvitationResponse =
  CancelConnectionInvitationResponse;

export type GetConnectionInvitationResponse =
  typeof GetConnectionInvitationResponse.Type;

export const RejectConnectionInvitationResponse =
  CancelConnectionInvitationResponse;

export type RejectConnectionInvitationResponse =
  typeof RejectConnectionInvitationResponse.Type;

export const AllianceLeadContact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirstName: SensitiveUnicodeString,
    LastName: SensitiveUnicodeString,
    Email: Email,
    BusinessTitle: SensitiveUnicodeString,
  }).annotate({ identifier: "AllianceLeadContact" }),
);

export type AllianceLeadContact = typeof AllianceLeadContact.Type;

export const CancelProfileUpdateTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: optionalKey(ClientToken),
      TaskId: ProfileTaskId,
    }),
);

export type CancelProfileUpdateTaskRequest =
  typeof CancelProfileUpdateTaskRequest.Type;

export const PartnerSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Arn: PartnerArn,
    Id: PartnerId,
    LegalName: SensitiveUnicodeString,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PartnerSummary" }),
);

export type PartnerSummary = typeof PartnerSummary.Type;

export const CreateBusinessPlanItemRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      Type: BusinessPlanItemType,
      Name: BusinessPlanItemName,
      Status: optionalKey(BusinessPlanItemStatus),
      Owner: optionalKey(BusinessPlanItemOwner),
      Location: optionalKey(BusinessPlanLocation),
      Stage: optionalKey(BusinessPlanItemStage),
      DueAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ParentItemId: optionalKey(BusinessPlanItemId),
      ContributesToItemIds: optionalKey(
        Schema_Array(BusinessPlanItemId).check(isMaxLength(20)),
      ),
      Keywords: optionalKey(
        Schema_Array(BusinessPlanItemKeyword).check(isMaxLength(20)),
      ),
      Detail: Json.annotate({ expected: "JSON value", format: "password" }),
      ClientToken: optionalKey(ClientToken),
    }),
);

export type CreateBusinessPlanItemRequest =
  typeof CreateBusinessPlanItemRequest.Type;

export const UpdateBusinessPlanItemRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      Type: optionalKey(BusinessPlanItemType),
      Name: BusinessPlanItemName,
      Status: optionalKey(BusinessPlanItemStatus),
      Owner: optionalKey(BusinessPlanItemOwner),
      Location: optionalKey(BusinessPlanLocation),
      Stage: optionalKey(BusinessPlanItemStage),
      DueAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ParentItemId: optionalKey(BusinessPlanItemId),
      ContributesToItemIds: optionalKey(
        Schema_Array(BusinessPlanItemId).check(isMaxLength(20)),
      ),
      Keywords: optionalKey(
        Schema_Array(BusinessPlanItemKeyword).check(isMaxLength(20)),
      ),
      Detail: optionalKey(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
      PlanItemId: BusinessPlanItemId,
    }),
);

export type UpdateBusinessPlanItemRequest =
  typeof UpdateBusinessPlanItemRequest.Type;

export const CreateBusinessPlanItemResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PlanId: BusinessPlanId,
      PlanArn: BusinessPlanArn,
      PlanItemId: BusinessPlanItemId,
      Catalog: Catalog,
      Type: BusinessPlanItemType,
      Name: optionalKey(BusinessPlanItemName),
      Owner: optionalKey(BusinessPlanItemOwner),
      Status: BusinessPlanItemStatus,
      CompletionStatus: optionalKey(CompletionStatus),
      Stage: optionalKey(BusinessPlanItemStage),
      DueAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Location: optionalKey(BusinessPlanLocation),
      ParentItemId: optionalKey(BusinessPlanItemId),
      ContributesToItemIds: optionalKey(
        Schema_Array(BusinessPlanItemId).check(isMaxLength(20)),
      ),
      Keywords: optionalKey(
        Schema_Array(BusinessPlanItemKeyword).check(isMaxLength(20)),
      ),
      Detail: Json.annotate({ expected: "JSON value", format: "password" }),
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreateBusinessPlanItemResponse =
  typeof CreateBusinessPlanItemResponse.Type;

export const GetBusinessPlanItemResponse = CreateBusinessPlanItemResponse;

export type GetBusinessPlanItemResponse =
  typeof GetBusinessPlanItemResponse.Type;

export const UpdateBusinessPlanItemResponse = CreateBusinessPlanItemResponse;

export type UpdateBusinessPlanItemResponse =
  typeof UpdateBusinessPlanItemResponse.Type;

export const DeleteBusinessPlanAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      FileName: FileName,
      ClientToken: optionalKey(ClientToken),
    }),
  );

export type DeleteBusinessPlanAttachmentRequest =
  typeof DeleteBusinessPlanAttachmentRequest.Type;

export const GetBusinessPlanAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      FileName: FileName,
    }),
  );

export type GetBusinessPlanAttachmentRequest =
  typeof GetBusinessPlanAttachmentRequest.Type;

export const DisassociateAwsTrainingCertificationEmailDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: optionalKey(ClientToken),
      DomainName: DomainName,
    }),
  );

export type DisassociateAwsTrainingCertificationEmailDomainRequest =
  typeof DisassociateAwsTrainingCertificationEmailDomainRequest.Type;

export const PartnerDomain = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    RegisteredAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PartnerDomain" }),
);

export type PartnerDomain = typeof PartnerDomain.Type;

export const GetBusinessPlanAttachmentImportTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      TaskId: BusinessPlanAttachmentImportTaskId,
    }),
  );

export type GetBusinessPlanAttachmentImportTaskRequest =
  typeof GetBusinessPlanAttachmentImportTaskRequest.Type;

export const GetBusinessPlanSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllowAwsEngagement: AwsEngagement,
      UpdatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }),
);

export type GetBusinessPlanSettingsResponse =
  typeof GetBusinessPlanSettingsResponse.Type;

export const PutBusinessPlanSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      AllowAwsEngagement: optionalKey(AwsEngagement),
      ClientToken: optionalKey(ClientToken),
    }),
);

export type PutBusinessPlanSettingsRequest =
  typeof PutBusinessPlanSettingsRequest.Type;

export const PutBusinessPlanSettingsResponse = GetBusinessPlanSettingsResponse;

export type PutBusinessPlanSettingsResponse =
  typeof PutBusinessPlanSettingsResponse.Type;

export const GetConnectionPreferencesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Arn: ConnectionPreferencesArn,
      AccessType: AccessType,
      ExcludedParticipantIds: optionalKey(
        Schema_Array(ParticipantIdentifier).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
      Revision: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    }),
  );

export type GetConnectionPreferencesResponse =
  typeof GetConnectionPreferencesResponse.Type;

export const UpdateConnectionPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Revision: Schema_Number.annotate({ format: "int64" }).check(isInt()),
      AccessType: AccessType,
      ExcludedParticipantIdentifiers: optionalKey(
        Schema_Array(ParticipantIdentifier).check(
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    }),
  );

export type UpdateConnectionPreferencesRequest =
  typeof UpdateConnectionPreferencesRequest.Type;

export const UpdateConnectionPreferencesResponse =
  GetConnectionPreferencesResponse;

export type UpdateConnectionPreferencesResponse =
  typeof UpdateConnectionPreferencesResponse.Type;

export const PutProfileVisibilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      Visibility: ProfileVisibility,
    }),
);

export type PutProfileVisibilityRequest =
  typeof PutProfileVisibilityRequest.Type;

export const GetProfileVisibilityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      Visibility: ProfileVisibility,
      ProfileId: PartnerProfileId,
    }),
);

export type GetProfileVisibilityResponse =
  typeof GetProfileVisibilityResponse.Type;

export const PutProfileVisibilityResponse = GetProfileVisibilityResponse;

export type PutProfileVisibilityResponse =
  typeof PutProfileVisibilityResponse.Type;

export const QualificationsAssociationPartner =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: optionalKey(PartnerProfileId),
      AccountId: optionalKey(AwsAccountId),
    }).annotate({ identifier: "QualificationsAssociationPartner" }),
  );

export type QualificationsAssociationPartner =
  typeof QualificationsAssociationPartner.Type;

export const GetVerificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VerificationType: VerificationType,
  }),
);

export type GetVerificationRequest = typeof GetVerificationRequest.Type;

export const ListBusinessPlanAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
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
      NextToken: optionalKey(NextToken),
      PlanIdentifier: optionalKey(BusinessPlanIdentifier),
      AssociationResourceIdentifier: optionalKey(AssociationResourceIdentifier),
    }),
  );

export type ListBusinessPlanAssociationsRequest =
  typeof ListBusinessPlanAssociationsRequest.Type;

export const ListBusinessPlanAttachmentImportTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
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
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListBusinessPlanAttachmentImportTasksRequest =
  typeof ListBusinessPlanAttachmentImportTasksRequest.Type;

export const ListBusinessPlanAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      PlanItemId: optionalKey(BusinessPlanItemId),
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
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListBusinessPlanAttachmentsRequest =
  typeof ListBusinessPlanAttachmentsRequest.Type;

export const ListBusinessPlanItemsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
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
      NextToken: optionalKey(NextToken),
      PlanIdentifier: optionalKey(BusinessPlanIdentifier),
      Type: optionalKey(BusinessPlanItemType),
      Status: optionalKey(BusinessPlanItemStatus),
      Location: optionalKey(BusinessPlanLocation),
      ParentItemId: optionalKey(BusinessPlanItemId),
      ContributionByItemId: optionalKey(BusinessPlanItemId),
      ContributionToItemId: optionalKey(BusinessPlanItemId),
    }),
);

export type ListBusinessPlanItemsRequest =
  typeof ListBusinessPlanItemsRequest.Type;

export const ListBusinessPlanSubmissionTasksRequest =
  ListBusinessPlanAttachmentImportTasksRequest;

export type ListBusinessPlanSubmissionTasksRequest =
  typeof ListBusinessPlanSubmissionTasksRequest.Type;

export const ListBusinessPlansRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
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
    NextToken: optionalKey(NextToken),
    Status: optionalKey(BusinessPlanStatus),
    Name: optionalKey(BusinessPlanName),
    Location: optionalKey(BusinessPlanLocation),
    EndedAfter: optionalKey(Schema_String.annotate({ format: "date-time" })),
    EndedBefore: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }),
);

export type ListBusinessPlansRequest = typeof ListBusinessPlansRequest.Type;

export const ListConnectionInvitationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      NextToken: optionalKey(NextToken),
      ConnectionType: optionalKey(ConnectionType),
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
      OtherParticipantIdentifiers: optionalKey(
        Schema_Array(ParticipantIdentifier).check(
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
      ParticipantType: optionalKey(ParticipantType),
      Status: optionalKey(InvitationStatus),
    }),
  );

export type ListConnectionInvitationsRequest =
  typeof ListConnectionInvitationsRequest.Type;

export const ListPartnersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    NextToken: optionalKey(NextToken),
  }),
);

export type ListPartnersRequest = typeof ListPartnersRequest.Type;

export const ListBusinessPlanHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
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
      NextToken: optionalKey(NextToken),
      Scope: optionalKey(BusinessPlanHistoryScope),
      PlanItemId: optionalKey(BusinessPlanItemId),
      Type: optionalKey(BusinessPlanItemType),
    }),
);

export type ListBusinessPlanHistoryRequest =
  typeof ListBusinessPlanHistoryRequest.Type;

export const ListConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    NextToken: optionalKey(NextToken),
    ConnectionType: optionalKey(ConnectionTypeFilter),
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
    OtherParticipantIdentifiers: optionalKey(
      Schema_Array(ParticipantIdentifier).check(
        isMaxLength(100),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }),
);

export type ListConnectionsRequest = typeof ListConnectionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartBusinessPlanAttachmentImportTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      PlanIdentifier: BusinessPlanIdentifier,
      FileUrl: FileUrl,
      PlanItemId: optionalKey(BusinessPlanItemId),
      ClientToken: optionalKey(ClientToken),
    }),
  );

export type StartBusinessPlanAttachmentImportTaskRequest =
  typeof StartBusinessPlanAttachmentImportTaskRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const BusinessPlanErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Reason: BusinessValidationCode,
    Name: optionalKey(Schema_String),
    Message: Schema_String,
  }).annotate({ identifier: "BusinessPlanErrorDetail" }),
);

export type BusinessPlanErrorDetail = typeof BusinessPlanErrorDetail.Type;

export const BusinessValidationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Code: BusinessValidationCode,
  }).annotate({ identifier: "BusinessValidationError" }),
);

export type BusinessValidationError = typeof BusinessValidationError.Type;

export const PartnerProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: PartnerProfileId,
    Name: UnicodeString,
  }).annotate({ identifier: "PartnerProfileSummary" }),
);

export type PartnerProfileSummary = typeof PartnerProfileSummary.Type;

export const AccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: UnicodeString,
  }).annotate({ identifier: "AccountSummary" }),
);

export type AccountSummary = typeof AccountSummary.Type;

export const LocalizedContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisplayName: UnicodeString,
    Description: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(600),
      schemaPattern_13,
    ),
    WebsiteUrl: Url,
    LogoUrl: Url,
    Locale: Locale,
  }).annotate({ identifier: "LocalizedContent" }),
);

export type LocalizedContent = typeof LocalizedContent.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Locale: Schema_String,
    Message: Schema_String,
    Reason: ProfileValidationErrorReason,
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AttachmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlanId: optionalKey(BusinessPlanId),
    PlanArn: optionalKey(BusinessPlanArn),
    Catalog: optionalKey(Catalog),
    FileName: FileName,
    Source: AttachmentSource,
    PlanItemId: optionalKey(BusinessPlanItemId),
    SizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(26214400).annotate({
          expected: "a value less than or equal to 26214400",
        }),
      ),
    ),
    ContentType: optionalKey(ContentType),
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AttachmentSummary" }),
);

export type AttachmentSummary = typeof AttachmentSummary.Type;

export const AttachmentDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileName: FileName,
    Source: AttachmentSource,
    PlanItemId: optionalKey(BusinessPlanItemId),
    SizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(26214400).annotate({
          expected: "a value less than or equal to 26214400",
        }),
      ),
    ),
    ContentType: optionalKey(ContentType),
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AttachmentDetail" }),
);

export type AttachmentDetail = typeof AttachmentDetail.Type;

export const BusinessPlanItemSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlanItemId: BusinessPlanItemId,
    PlanId: BusinessPlanId,
    PlanArn: BusinessPlanArn,
    Catalog: Catalog,
    Type: BusinessPlanItemType,
    Name: optionalKey(BusinessPlanItemName),
    DisplayName: optionalKey(BusinessPlanItemDisplayName),
    Owner: optionalKey(BusinessPlanItemOwner),
    Status: BusinessPlanItemStatus,
    Stage: optionalKey(BusinessPlanItemStage),
    Location: optionalKey(BusinessPlanLocation),
    ParentItemId: optionalKey(BusinessPlanItemId),
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "BusinessPlanItemSummary" }),
);

export type BusinessPlanItemSummary = typeof BusinessPlanItemSummary.Type;

export const FieldValidationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Message: Schema_String,
    Code: FieldValidationCode,
  }).annotate({ identifier: "FieldValidationError" }),
);

export type FieldValidationError = typeof FieldValidationError.Type;

export const Headquarters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CountryCode: CountryCode,
    SubdivisionCode: SubdivisionCode,
  }).annotate({ identifier: "Headquarters" }),
);

export type Headquarters = typeof Headquarters.Type;

export const BusinessPlanHistoryAttributeChange =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttributeName: BusinessPlanHistoryAttributeName,
      OldValue: optionalKey(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
      NewValue: optionalKey(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    }).annotate({ identifier: "BusinessPlanHistoryAttributeChange" }),
  );

export type BusinessPlanHistoryAttributeChange =
  typeof BusinessPlanHistoryAttributeChange.Type;

export const BusinessVerificationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LegalName: LegalName,
      RegistrationId: RegistrationId,
      CountryCode: CountryCode,
      JurisdictionOfIncorporation: optionalKey(JurisdictionCode),
    }).annotate({ identifier: "BusinessVerificationDetails" }),
);

export type BusinessVerificationDetails =
  typeof BusinessVerificationDetails.Type;

export const SellerProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: SellerProfileId,
    Name: UnicodeString,
  }).annotate({ identifier: "SellerProfileSummary" }),
);

export type SellerProfileSummary = typeof SellerProfileSummary.Type;

export const ListBusinessPlanAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Associations: Schema_Array(AssociationSummary).check(isMaxLength(100)),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListBusinessPlanAssociationsResponse =
  typeof ListBusinessPlanAssociationsResponse.Type;

export const ListBusinessPlansResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BusinessPlanSummaryList: Schema_Array(BusinessPlanSummary).check(
      isMaxLength(100),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListBusinessPlansResponse = typeof ListBusinessPlansResponse.Type;

export const ListConnectionInvitationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectionInvitationSummaries: Schema_Array(ConnectionInvitationSummary),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListConnectionInvitationsResponse =
  typeof ListConnectionInvitationsResponse.Type;

export const GetAllianceLeadContactResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      AllianceLeadContact: AllianceLeadContact,
    }),
);

export type GetAllianceLeadContactResponse =
  typeof GetAllianceLeadContactResponse.Type;

export const PutAllianceLeadContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      AllianceLeadContact: AllianceLeadContact,
      EmailVerificationCode: optionalKey(EmailVerificationCode),
    }),
);

export type PutAllianceLeadContactRequest =
  typeof PutAllianceLeadContactRequest.Type;

export const PutAllianceLeadContactResponse = GetAllianceLeadContactResponse;

export type PutAllianceLeadContactResponse =
  typeof PutAllianceLeadContactResponse.Type;

export const ListPartnersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PartnerSummaryList: Schema_Array(PartnerSummary).check(isMaxLength(50)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListPartnersResponse = typeof ListPartnersResponse.Type;

export const GetQualificationsAssociationDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      Status: QualificationsAssociationStatus,
      PrimaryPartner: optionalKey(QualificationsAssociationPartner),
      AssociatedPartners: optionalKey(
        Schema_Array(QualificationsAssociationPartner).check(isMaxLength(6)),
      ),
      UpdatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }),
  );

export type GetQualificationsAssociationDetailsResponse =
  typeof GetQualificationsAssociationDetailsResponse.Type;

export const GetQualificationsAssociationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: QualificationsAssociationTaskId,
      Status: QualificationsAssociationTaskStatus,
      PrimaryPartner: QualificationsAssociationPartner,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }),
  );

export type GetQualificationsAssociationTaskResponse =
  typeof GetQualificationsAssociationTaskResponse.Type;

export const GetQualificationsDisassociationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: QualificationsDisassociationTaskId,
      Status: QualificationsDisassociationTaskStatus,
      AssociatedPartner: QualificationsAssociationPartner,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }),
  );

export type GetQualificationsDisassociationTaskResponse =
  typeof GetQualificationsDisassociationTaskResponse.Type;

export const StartQualificationsAssociationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: optionalKey(ClientToken),
      PrimaryPartner: QualificationsAssociationPartner,
    }),
  );

export type StartQualificationsAssociationTaskRequest =
  typeof StartQualificationsAssociationTaskRequest.Type;

export const StartQualificationsAssociationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: QualificationsAssociationTaskId,
      Status: QualificationsAssociationTaskStatus,
      PrimaryPartner: QualificationsAssociationPartner,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartQualificationsAssociationTaskResponse =
  typeof StartQualificationsAssociationTaskResponse.Type;

export const StartQualificationsDisassociationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: optionalKey(ClientToken),
      AssociatedPartner: QualificationsAssociationPartner,
    }),
  );

export type StartQualificationsDisassociationTaskRequest =
  typeof StartQualificationsDisassociationTaskRequest.Type;

export const StartQualificationsDisassociationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: QualificationsDisassociationTaskId,
      Status: QualificationsDisassociationTaskStatus,
      AssociatedPartner: QualificationsAssociationPartner,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartQualificationsDisassociationTaskResponse =
  typeof StartQualificationsDisassociationTaskResponse.Type;

export const CancelBusinessPlanSubmissionTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: BusinessPlanId,
      Arn: BusinessPlanArn,
      Catalog: Catalog,
      TaskId: BusinessPlanSubmissionTaskId,
      Status: BusinessPlanSubmissionTaskStatus,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ErrorDetailList: optionalKey(
        Schema_Array(BusinessPlanErrorDetail).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
    }),
  );

export type CancelBusinessPlanSubmissionTaskResponse =
  typeof CancelBusinessPlanSubmissionTaskResponse.Type;

export const GetBusinessPlanAttachmentImportTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: BusinessPlanId,
      Arn: BusinessPlanArn,
      Catalog: Catalog,
      TaskId: BusinessPlanAttachmentImportTaskId,
      Status: BusinessPlanAttachmentImportTaskStatus,
      FileName: FileName,
      PlanItemId: optionalKey(BusinessPlanItemId),
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ErrorDetailList: optionalKey(
        Schema_Array(BusinessPlanErrorDetail).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
    }),
  );

export type GetBusinessPlanAttachmentImportTaskResponse =
  typeof GetBusinessPlanAttachmentImportTaskResponse.Type;

export const GetBusinessPlanSubmissionTaskResponse =
  CancelBusinessPlanSubmissionTaskResponse;

export type GetBusinessPlanSubmissionTaskResponse =
  typeof GetBusinessPlanSubmissionTaskResponse.Type;

export const StartBusinessPlanAttachmentImportTaskResponse =
  GetBusinessPlanAttachmentImportTaskResponse;

export type StartBusinessPlanAttachmentImportTaskResponse =
  typeof StartBusinessPlanAttachmentImportTaskResponse.Type;

export const StartBusinessPlanSubmissionTaskResponse =
  CancelBusinessPlanSubmissionTaskResponse;

export type StartBusinessPlanSubmissionTaskResponse =
  typeof StartBusinessPlanSubmissionTaskResponse.Type;

export const BusinessPlanAttachmentImportTask =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: BusinessPlanId,
      Arn: BusinessPlanArn,
      Catalog: Catalog,
      TaskId: BusinessPlanAttachmentImportTaskId,
      Status: BusinessPlanAttachmentImportTaskStatus,
      FileName: FileName,
      PlanItemId: optionalKey(BusinessPlanItemId),
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ErrorDetailList: optionalKey(
        Schema_Array(BusinessPlanErrorDetail).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "BusinessPlanAttachmentImportTask" }),
  );

export type BusinessPlanAttachmentImportTask =
  typeof BusinessPlanAttachmentImportTask.Type;

export const BusinessPlanSubmissionTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: BusinessPlanId,
    Arn: BusinessPlanArn,
    Catalog: Catalog,
    TaskId: BusinessPlanSubmissionTaskId,
    Status: BusinessPlanSubmissionTaskStatus,
    StartedAt: Schema_String.annotate({ format: "date-time" }),
    EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ErrorDetailList: optionalKey(
      Schema_Array(BusinessPlanErrorDetail).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "BusinessPlanSubmissionTask" }),
);

export type BusinessPlanSubmissionTask = typeof BusinessPlanSubmissionTask.Type;

export const CreateBusinessPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    ClientToken: optionalKey(ClientToken),
    Name: BusinessPlanName,
    EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    Location: BusinessPlanLocation,
    AnalysisDocument: optionalKey(AnalysisDocument),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
  }),
);

export type CreateBusinessPlanRequest = typeof CreateBusinessPlanRequest.Type;

export const CreatePartnerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    ClientToken: optionalKey(ClientToken),
    LegalName: SensitiveUnicodeString,
    PrimarySolutionType: PrimarySolutionType,
    AllianceLeadContact: AllianceLeadContact,
    EmailVerificationCode: EmailVerificationCode,
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
  }),
);

export type CreatePartnerRequest = typeof CreatePartnerRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: TaggableResourceArn,
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Schema_Array(Tag).check(isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeleteBusinessPlanAttachmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: BusinessPlanId,
      Arn: BusinessPlanArn,
      Catalog: Catalog,
      Attachment: AttachmentSummary,
    }),
  );

export type DeleteBusinessPlanAttachmentResponse =
  typeof DeleteBusinessPlanAttachmentResponse.Type;

export const ListBusinessPlanAttachmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachmentSummaryList: Schema_Array(AttachmentSummary).check(
        isMaxLength(50),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListBusinessPlanAttachmentsResponse =
  typeof ListBusinessPlanAttachmentsResponse.Type;

export const GetBusinessPlanAttachmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: BusinessPlanId,
      Arn: BusinessPlanArn,
      Catalog: Catalog,
      Attachment: AttachmentDetail,
      DownloadUrl: AttachmentDownloadUrl,
    }),
  );

export type GetBusinessPlanAttachmentResponse =
  typeof GetBusinessPlanAttachmentResponse.Type;

export const ListBusinessPlanItemsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BusinessPlanItemSummaryList: Schema_Array(BusinessPlanItemSummary).check(
        isMaxLength(100),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListBusinessPlanItemsResponse =
  typeof ListBusinessPlanItemsResponse.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        FieldValidationError: FieldValidationError,
      }).annotate({ title: "FieldValidationError" }),
      Struct({
        BusinessValidationError: BusinessValidationError,
      }).annotate({ title: "BusinessValidationError" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ValidationError" }),
);

export type ValidationError = typeof ValidationError.Type;

export const TaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisplayName: UnicodeString,
    Description: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(600),
      schemaPattern_13,
    ),
    WebsiteUrl: Url,
    LogoUrl: Url,
    PrimarySolutionType: PrimarySolutionType,
    IndustrySegments: Schema_Array(IndustrySegment).check(
      isMinLength(1),
      isMaxLength(3),
    ),
    TranslationSourceLocale: Locale,
    LocalizedContents: optionalKey(
      Schema_Array(LocalizedContent).check(isMaxLength(20)),
    ),
    Headquarters: optionalKey(Headquarters),
  }).annotate({ identifier: "TaskDetails" }),
);

export type TaskDetails = typeof TaskDetails.Type;

export const PartnerProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisplayName: UnicodeString,
    Description: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(600),
      schemaPattern_13,
    ),
    WebsiteUrl: Url,
    LogoUrl: Url,
    PrimarySolutionType: PrimarySolutionType,
    IndustrySegments: Schema_Array(IndustrySegment).check(
      isMinLength(1),
      isMaxLength(3),
    ),
    TranslationSourceLocale: Locale,
    LocalizedContents: optionalKey(
      Schema_Array(LocalizedContent).check(isMaxLength(20)),
    ),
    Headquarters: optionalKey(Headquarters),
    ProfileId: optionalKey(PartnerProfileId),
  }).annotate({ identifier: "PartnerProfile" }),
);

export type PartnerProfile = typeof PartnerProfile.Type;

export const BusinessPlanHistoryEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: BusinessPlanHistoryEntryId,
    Scope: BusinessPlanHistoryScope,
    Action: BusinessPlanHistoryAction,
    PlanId: BusinessPlanId,
    PlanArn: BusinessPlanArn,
    PlanItemId: optionalKey(BusinessPlanItemId),
    Catalog: Catalog,
    Type: optionalKey(BusinessPlanItemType),
    ChangedBy: BusinessPlanHistoryChangeActor,
    ChangedAt: Schema_String.annotate({ format: "date-time" }),
    Changes: Schema_Array(BusinessPlanHistoryAttributeChange).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }).annotate({ identifier: "BusinessPlanHistoryEntry" }),
);

export type BusinessPlanHistoryEntry = typeof BusinessPlanHistoryEntry.Type;

export const VerificationDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        BusinessVerificationDetails: BusinessVerificationDetails,
      }).annotate({ title: "BusinessVerificationDetails" }),
      Struct({
        RegistrantVerificationDetails: RegistrantVerificationDetails,
      }).annotate({ title: "RegistrantVerificationDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VerificationDetails" }),
);

export type VerificationDetails = typeof VerificationDetails.Type;

export const BusinessVerificationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BusinessVerificationDetails: BusinessVerificationDetails,
      CompletionUrl: optionalKey(Schema_String),
      CompletionUrlExpiresAt: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "BusinessVerificationResponse" }),
);

export type BusinessVerificationResponse =
  typeof BusinessVerificationResponse.Type;

export const Participant = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PartnerProfile: PartnerProfileSummary,
      }).annotate({ title: "PartnerProfile" }),
      Struct({
        SellerProfile: SellerProfileSummary,
      }).annotate({ title: "SellerProfile" }),
      Struct({
        Account: AccountSummary,
      }).annotate({ title: "Account" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Participant" }),
);

export type Participant = typeof Participant.Type;

export const ListBusinessPlanAttachmentImportTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tasks: Schema_Array(BusinessPlanAttachmentImportTask).check(
        isMaxLength(100),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListBusinessPlanAttachmentImportTasksResponse =
  typeof ListBusinessPlanAttachmentImportTasksResponse.Type;

export const ListBusinessPlanSubmissionTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tasks: Schema_Array(BusinessPlanSubmissionTask).check(isMaxLength(100)),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListBusinessPlanSubmissionTasksResponse =
  typeof ListBusinessPlanSubmissionTasksResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: ValidationExceptionReason,
    ErrorDetails: optionalKey(Schema_Array(ValidationError)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CancelProfileUpdateTaskResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: ProfileTaskId,
      TaskDetails: TaskDetails,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      Status: ProfileTaskStatus,
      EndedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ErrorDetailList: optionalKey(
        Schema_Array(ErrorDetail).check(isMinLength(1), isMaxLength(50)),
      ),
    }),
);

export type CancelProfileUpdateTaskResponse =
  typeof CancelProfileUpdateTaskResponse.Type;

export const GetProfileUpdateTaskResponse = CancelProfileUpdateTaskResponse;

export type GetProfileUpdateTaskResponse =
  typeof GetProfileUpdateTaskResponse.Type;

export const StartProfileUpdateTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: optionalKey(ClientToken),
      TaskDetails: TaskDetails,
    }),
);

export type StartProfileUpdateTaskRequest =
  typeof StartProfileUpdateTaskRequest.Type;

export const StartProfileUpdateTaskResponse = CancelProfileUpdateTaskResponse;

export type StartProfileUpdateTaskResponse =
  typeof StartProfileUpdateTaskResponse.Type;

export const CreatePartnerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Arn: PartnerArn,
    Id: PartnerId,
    LegalName: SensitiveUnicodeString,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    Profile: PartnerProfile,
    AwsTrainingCertificationEmailDomains: optionalKey(
      Schema_Array(PartnerDomain).check(isMaxLength(100)),
    ),
    AllianceLeadContact: AllianceLeadContact,
  }),
);

export type CreatePartnerResponse = typeof CreatePartnerResponse.Type;

export const GetPartnerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Arn: PartnerArn,
    Id: PartnerId,
    LegalName: SensitiveUnicodeString,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    Profile: PartnerProfile,
    AwsTrainingCertificationEmailDomains: optionalKey(
      Schema_Array(PartnerDomain).check(isMaxLength(100)),
    ),
  }),
);

export type GetPartnerResponse = typeof GetPartnerResponse.Type;

export const ListBusinessPlanHistoryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Entries: Schema_Array(BusinessPlanHistoryEntry).check(isMaxLength(100)),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListBusinessPlanHistoryResponse =
  typeof ListBusinessPlanHistoryResponse.Type;

export const StartVerificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    VerificationDetails: optionalKey(VerificationDetails),
  }),
);

export type StartVerificationRequest = typeof StartVerificationRequest.Type;

export const VerificationResponseDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          BusinessVerificationResponse: BusinessVerificationResponse,
        }).annotate({ title: "BusinessVerificationResponse" }),
        Struct({
          RegistrantVerificationResponse: RegistrantVerificationResponse,
        }).annotate({ title: "RegistrantVerificationResponse" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "VerificationResponseDetails" }),
);

export type VerificationResponseDetails =
  typeof VerificationResponseDetails.Type;

export const ConnectionTypeDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    InviterEmail: Email,
    InviterName: SensitiveUnicodeString,
    Status: ConnectionTypeStatus,
    CanceledAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    CanceledBy: optionalKey(AwsAccountId),
    OtherParticipant: Participant,
  }).annotate({ identifier: "ConnectionTypeDetail" }),
);

export type ConnectionTypeDetail = typeof ConnectionTypeDetail.Type;

export const ConnectionTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ConnectionTypeStatus,
    OtherParticipant: Participant,
  }).annotate({ identifier: "ConnectionTypeSummary" }),
);

export type ConnectionTypeSummary = typeof ConnectionTypeSummary.Type;

export const GetVerificationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VerificationType: VerificationType,
    VerificationStatus: VerificationStatus,
    VerificationStatusReason: optionalKey(VerificationStatusReason),
    VerificationResponseDetails: VerificationResponseDetails,
    StartedAt: Schema_String.annotate({ format: "date-time" }),
    CompletedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }),
);

export type GetVerificationResponse = typeof GetVerificationResponse.Type;

export const StartVerificationResponse = GetVerificationResponse;

export type StartVerificationResponse = typeof StartVerificationResponse.Type;

export const ConnectionTypeDetailMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ConnectionTypeDetail).check(
    isPropertyNames(
      Union([Literal("OPPORTUNITY_COLLABORATION"), Literal("SUBSIDIARY")]),
    ).annotate({
      identifier: "ConnectionTypeDetailMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectionTypeDetailMap = typeof ConnectionTypeDetailMap.Type;

export const ConnectionTypeSummaryMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ConnectionTypeSummary).check(
    isPropertyNames(
      Union([Literal("OPPORTUNITY_COLLABORATION"), Literal("SUBSIDIARY")]),
    ).annotate({
      identifier: "ConnectionTypeSummaryMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectionTypeSummaryMap = typeof ConnectionTypeSummaryMap.Type;

export const CancelConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Id: ConnectionId,
    Arn: ConnectionArn,
    OtherParticipantAccountId: AwsAccountId,
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    ConnectionTypes: ConnectionTypeDetailMap,
  }),
);

export type CancelConnectionResponse = typeof CancelConnectionResponse.Type;

export const GetConnectionResponse = CancelConnectionResponse;

export type GetConnectionResponse = typeof GetConnectionResponse.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Id: ConnectionId,
    Arn: ConnectionArn,
    OtherParticipantAccountId: AwsAccountId,
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    ConnectionTypes: ConnectionTypeDetailMap,
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const ConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Catalog,
    Id: ConnectionId,
    Arn: ConnectionArn,
    OtherParticipantAccountId: AwsAccountId,
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    ConnectionTypes: ConnectionTypeSummaryMap,
  }).annotate({ identifier: "ConnectionSummary" }),
);

export type ConnectionSummary = typeof ConnectionSummary.Type;

export const AcceptConnectionInvitationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Connection: Connection,
    }),
  );

export type AcceptConnectionInvitationResponse =
  typeof AcceptConnectionInvitationResponse.Type;

export const ListConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionSummaries: Schema_Array(ConnectionSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListConnectionsResponse = typeof ListConnectionsResponse.Type;
