// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(|[A-Za-z]{2,3})$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(\\d{12})$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]*$", "u")),
);

export const DomainLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }),
);

export type DomainLimitExceeded = typeof DomainLimitExceeded.Type;

export const InvalidInput = DomainLimitExceeded;

export type InvalidInput = typeof InvalidInput.Type;

export const OperationLimitExceeded = DomainLimitExceeded;

export type OperationLimitExceeded = typeof OperationLimitExceeded.Type;

export const UnsupportedTLD = DomainLimitExceeded;

export type UnsupportedTLD = typeof UnsupportedTLD.Type;

export const DnssecLimitExceeded = DomainLimitExceeded;

export type DnssecLimitExceeded = typeof DnssecLimitExceeded.Type;

export const DuplicateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    requestId: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
  }),
);

export type DuplicateRequest = typeof DuplicateRequest.Type;

export const TLDRulesViolation = DomainLimitExceeded;

export type TLDRulesViolation = typeof TLDRulesViolation.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "DomainName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const OperationId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "OperationId",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type OperationId = typeof OperationId.Type;

export const LangCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern.annotate({ identifier: "LangCode" })),
);

export type LangCode = typeof LangCode.Type;

export const DomainAvailability = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AVAILABLE"),
    Schema.Literal("AVAILABLE_RESERVED"),
    Schema.Literal("AVAILABLE_PREORDER"),
    Schema.Literal("UNAVAILABLE"),
    Schema.Literal("UNAVAILABLE_PREMIUM"),
    Schema.Literal("UNAVAILABLE_RESTRICTED"),
    Schema.Literal("RESERVED"),
    Schema.Literal("DONT_KNOW"),
    Schema.Literal("INVALID_NAME_FOR_TLD"),
    Schema.Literal("PENDING"),
  ]).annotate({ identifier: "DomainAvailability" }),
);

export type DomainAvailability = typeof DomainAvailability.Type;

export const TldName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "TldName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type TldName = typeof TldName.Type;

export const DomainAuthCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "DomainAuthCode",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type DomainAuthCode = typeof DomainAuthCode.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ReachabilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING"),
    Schema.Literal("DONE"),
    Schema.Literal("EXPIRED"),
  ]).annotate({ identifier: "ReachabilityStatus" }),
);

export type ReachabilityStatus = typeof ReachabilityStatus.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(254).annotate({
      identifier: "Email",
      expected: "a string with at most 254 code points",
    }),
  ),
);

export type Email = typeof Email.Type;

export const ContactNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      identifier: "ContactNumber",
      expected: "a string with at most 30 code points",
    }),
  ),
);

export type ContactNumber = typeof ContactNumber.Type;

export const DnssecKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Algorithm: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Flags: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    PublicKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
    ),
    DigestType: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Digest: Schema.optionalKey(Schema.String),
    KeyTag: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Id: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DnssecKey" }),
);

export type DnssecKey = typeof DnssecKey.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUBMITTED"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("ERROR"),
    Schema.Literal("SUCCESSFUL"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("REGISTER_DOMAIN"),
    Schema.Literal("DELETE_DOMAIN"),
    Schema.Literal("TRANSFER_IN_DOMAIN"),
    Schema.Literal("UPDATE_DOMAIN_CONTACT"),
    Schema.Literal("UPDATE_NAMESERVER"),
    Schema.Literal("CHANGE_PRIVACY_PROTECTION"),
    Schema.Literal("DOMAIN_LOCK"),
    Schema.Literal("ENABLE_AUTORENEW"),
    Schema.Literal("DISABLE_AUTORENEW"),
    Schema.Literal("ADD_DNSSEC"),
    Schema.Literal("REMOVE_DNSSEC"),
    Schema.Literal("EXPIRE_DOMAIN"),
    Schema.Literal("TRANSFER_OUT_DOMAIN"),
    Schema.Literal("CHANGE_DOMAIN_OWNER"),
    Schema.Literal("RENEW_DOMAIN"),
    Schema.Literal("PUSH_DOMAIN"),
    Schema.Literal("INTERNAL_TRANSFER_OUT_DOMAIN"),
    Schema.Literal("INTERNAL_TRANSFER_IN_DOMAIN"),
    Schema.Literal("RELEASE_TO_GANDI"),
    Schema.Literal("TRANSFER_ON_RENEW"),
    Schema.Literal("RESTORE_DOMAIN"),
  ]).annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const StatusFlag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING_ACCEPTANCE"),
    Schema.Literal("PENDING_CUSTOMER_ACTION"),
    Schema.Literal("PENDING_AUTHORIZATION"),
    Schema.Literal("PENDING_PAYMENT_VERIFICATION"),
    Schema.Literal("PENDING_SUPPORT_CASE"),
  ]).annotate({ identifier: "StatusFlag" }),
);

export type StatusFlag = typeof StatusFlag.Type;

export const PageMarker = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "PageMarker",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type PageMarker = typeof PageMarker.Type;

export const ListOperationsSortAttributeName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("SubmittedDate").annotate({
      identifier: "ListOperationsSortAttributeName",
    }),
);

export type ListOperationsSortAttributeName =
  typeof ListOperationsSortAttributeName.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ASC"), Schema.Literal("DESC")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const Label = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "Label",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type Label = typeof Label.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_2.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const DnssecPublicKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(32768).annotate({
      identifier: "DnssecPublicKey",
      expected: "a string with at most 32768 code points",
    }),
  ),
);

export type DnssecPublicKey = typeof DnssecPublicKey.Type;

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(3).annotate({
      identifier: "Currency",
      expected: "a string with at most 3 code points",
    }),
  ),
);

export type Currency = typeof Currency.Type;

export const PriceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("REGISTRY_PREMIUM"),
  ]).annotate({ identifier: "PriceType" }),
);

export type PriceType = typeof PriceType.Type;

export const Transferable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TRANSFERABLE"),
    Schema.Literal("UNTRANSFERABLE"),
    Schema.Literal("DONT_KNOW"),
    Schema.Literal("DOMAIN_IN_OWN_ACCOUNT"),
    Schema.Literal("DOMAIN_IN_ANOTHER_ACCOUNT"),
    Schema.Literal("PREMIUM_DOMAIN"),
    Schema.Literal("PENDING"),
  ]).annotate({ identifier: "Transferable" }),
);

export type Transferable = typeof Transferable.Type;

export const HostName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_3.annotate({ identifier: "HostName" }),
  ),
);

export type HostName = typeof HostName.Type;

export const GlueIp = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(45).annotate({
      identifier: "GlueIp",
      expected: "a string with at most 45 code points",
    }),
  ),
);

export type GlueIp = typeof GlueIp.Type;

export const ContactName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "ContactName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ContactName = typeof ContactName.Type;

export const ContactType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PERSON"),
    Schema.Literal("COMPANY"),
    Schema.Literal("ASSOCIATION"),
    Schema.Literal("PUBLIC_BODY"),
    Schema.Literal("RESELLER"),
  ]).annotate({ identifier: "ContactType" }),
);

export type ContactType = typeof ContactType.Type;

export const AddressLine = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "AddressLine",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type AddressLine = typeof AddressLine.Type;

export const City = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "City",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type City = typeof City.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "State",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type State = typeof State.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AC"),
    Schema.Literal("AD"),
    Schema.Literal("AE"),
    Schema.Literal("AF"),
    Schema.Literal("AG"),
    Schema.Literal("AI"),
    Schema.Literal("AL"),
    Schema.Literal("AM"),
    Schema.Literal("AN"),
    Schema.Literal("AO"),
    Schema.Literal("AQ"),
    Schema.Literal("AR"),
    Schema.Literal("AS"),
    Schema.Literal("AT"),
    Schema.Literal("AU"),
    Schema.Literal("AW"),
    Schema.Literal("AX"),
    Schema.Literal("AZ"),
    Schema.Literal("BA"),
    Schema.Literal("BB"),
    Schema.Literal("BD"),
    Schema.Literal("BE"),
    Schema.Literal("BF"),
    Schema.Literal("BG"),
    Schema.Literal("BH"),
    Schema.Literal("BI"),
    Schema.Literal("BJ"),
    Schema.Literal("BL"),
    Schema.Literal("BM"),
    Schema.Literal("BN"),
    Schema.Literal("BO"),
    Schema.Literal("BQ"),
    Schema.Literal("BR"),
    Schema.Literal("BS"),
    Schema.Literal("BT"),
    Schema.Literal("BV"),
    Schema.Literal("BW"),
    Schema.Literal("BY"),
    Schema.Literal("BZ"),
    Schema.Literal("CA"),
    Schema.Literal("CC"),
    Schema.Literal("CD"),
    Schema.Literal("CF"),
    Schema.Literal("CG"),
    Schema.Literal("CH"),
    Schema.Literal("CI"),
    Schema.Literal("CK"),
    Schema.Literal("CL"),
    Schema.Literal("CM"),
    Schema.Literal("CN"),
    Schema.Literal("CO"),
    Schema.Literal("CR"),
    Schema.Literal("CU"),
    Schema.Literal("CV"),
    Schema.Literal("CW"),
    Schema.Literal("CX"),
    Schema.Literal("CY"),
    Schema.Literal("CZ"),
    Schema.Literal("DE"),
    Schema.Literal("DJ"),
    Schema.Literal("DK"),
    Schema.Literal("DM"),
    Schema.Literal("DO"),
    Schema.Literal("DZ"),
    Schema.Literal("EC"),
    Schema.Literal("EE"),
    Schema.Literal("EG"),
    Schema.Literal("EH"),
    Schema.Literal("ER"),
    Schema.Literal("ES"),
    Schema.Literal("ET"),
    Schema.Literal("FI"),
    Schema.Literal("FJ"),
    Schema.Literal("FK"),
    Schema.Literal("FM"),
    Schema.Literal("FO"),
    Schema.Literal("FR"),
    Schema.Literal("GA"),
    Schema.Literal("GB"),
    Schema.Literal("GD"),
    Schema.Literal("GE"),
    Schema.Literal("GF"),
    Schema.Literal("GG"),
    Schema.Literal("GH"),
    Schema.Literal("GI"),
    Schema.Literal("GL"),
    Schema.Literal("GM"),
    Schema.Literal("GN"),
    Schema.Literal("GP"),
    Schema.Literal("GQ"),
    Schema.Literal("GR"),
    Schema.Literal("GS"),
    Schema.Literal("GT"),
    Schema.Literal("GU"),
    Schema.Literal("GW"),
    Schema.Literal("GY"),
    Schema.Literal("HK"),
    Schema.Literal("HM"),
    Schema.Literal("HN"),
    Schema.Literal("HR"),
    Schema.Literal("HT"),
    Schema.Literal("HU"),
    Schema.Literal("ID"),
    Schema.Literal("IE"),
    Schema.Literal("IL"),
    Schema.Literal("IM"),
    Schema.Literal("IN"),
    Schema.Literal("IO"),
    Schema.Literal("IQ"),
    Schema.Literal("IR"),
    Schema.Literal("IS"),
    Schema.Literal("IT"),
    Schema.Literal("JE"),
    Schema.Literal("JM"),
    Schema.Literal("JO"),
    Schema.Literal("JP"),
    Schema.Literal("KE"),
    Schema.Literal("KG"),
    Schema.Literal("KH"),
    Schema.Literal("KI"),
    Schema.Literal("KM"),
    Schema.Literal("KN"),
    Schema.Literal("KP"),
    Schema.Literal("KR"),
    Schema.Literal("KW"),
    Schema.Literal("KY"),
    Schema.Literal("KZ"),
    Schema.Literal("LA"),
    Schema.Literal("LB"),
    Schema.Literal("LC"),
    Schema.Literal("LI"),
    Schema.Literal("LK"),
    Schema.Literal("LR"),
    Schema.Literal("LS"),
    Schema.Literal("LT"),
    Schema.Literal("LU"),
    Schema.Literal("LV"),
    Schema.Literal("LY"),
    Schema.Literal("MA"),
    Schema.Literal("MC"),
    Schema.Literal("MD"),
    Schema.Literal("ME"),
    Schema.Literal("MF"),
    Schema.Literal("MG"),
    Schema.Literal("MH"),
    Schema.Literal("MK"),
    Schema.Literal("ML"),
    Schema.Literal("MM"),
    Schema.Literal("MN"),
    Schema.Literal("MO"),
    Schema.Literal("MP"),
    Schema.Literal("MQ"),
    Schema.Literal("MR"),
    Schema.Literal("MS"),
    Schema.Literal("MT"),
    Schema.Literal("MU"),
    Schema.Literal("MV"),
    Schema.Literal("MW"),
    Schema.Literal("MX"),
    Schema.Literal("MY"),
    Schema.Literal("MZ"),
    Schema.Literal("NA"),
    Schema.Literal("NC"),
    Schema.Literal("NE"),
    Schema.Literal("NF"),
    Schema.Literal("NG"),
    Schema.Literal("NI"),
    Schema.Literal("NL"),
    Schema.Literal("NO"),
    Schema.Literal("NP"),
    Schema.Literal("NR"),
    Schema.Literal("NU"),
    Schema.Literal("NZ"),
    Schema.Literal("OM"),
    Schema.Literal("PA"),
    Schema.Literal("PE"),
    Schema.Literal("PF"),
    Schema.Literal("PG"),
    Schema.Literal("PH"),
    Schema.Literal("PK"),
    Schema.Literal("PL"),
    Schema.Literal("PM"),
    Schema.Literal("PN"),
    Schema.Literal("PR"),
    Schema.Literal("PS"),
    Schema.Literal("PT"),
    Schema.Literal("PW"),
    Schema.Literal("PY"),
    Schema.Literal("QA"),
    Schema.Literal("RE"),
    Schema.Literal("RO"),
    Schema.Literal("RS"),
    Schema.Literal("RU"),
    Schema.Literal("RW"),
    Schema.Literal("SA"),
    Schema.Literal("SB"),
    Schema.Literal("SC"),
    Schema.Literal("SD"),
    Schema.Literal("SE"),
    Schema.Literal("SG"),
    Schema.Literal("SH"),
    Schema.Literal("SI"),
    Schema.Literal("SJ"),
    Schema.Literal("SK"),
    Schema.Literal("SL"),
    Schema.Literal("SM"),
    Schema.Literal("SN"),
    Schema.Literal("SO"),
    Schema.Literal("SR"),
    Schema.Literal("SS"),
    Schema.Literal("ST"),
    Schema.Literal("SV"),
    Schema.Literal("SX"),
    Schema.Literal("SY"),
    Schema.Literal("SZ"),
    Schema.Literal("TC"),
    Schema.Literal("TD"),
    Schema.Literal("TF"),
    Schema.Literal("TG"),
    Schema.Literal("TH"),
    Schema.Literal("TJ"),
    Schema.Literal("TK"),
    Schema.Literal("TL"),
    Schema.Literal("TM"),
    Schema.Literal("TN"),
    Schema.Literal("TO"),
    Schema.Literal("TP"),
    Schema.Literal("TR"),
    Schema.Literal("TT"),
    Schema.Literal("TV"),
    Schema.Literal("TW"),
    Schema.Literal("TZ"),
    Schema.Literal("UA"),
    Schema.Literal("UG"),
    Schema.Literal("US"),
    Schema.Literal("UY"),
    Schema.Literal("UZ"),
    Schema.Literal("VA"),
    Schema.Literal("VC"),
    Schema.Literal("VE"),
    Schema.Literal("VG"),
    Schema.Literal("VI"),
    Schema.Literal("VN"),
    Schema.Literal("VU"),
    Schema.Literal("WF"),
    Schema.Literal("WS"),
    Schema.Literal("YE"),
    Schema.Literal("YT"),
    Schema.Literal("ZA"),
    Schema.Literal("ZM"),
    Schema.Literal("ZW"),
  ]).annotate({ identifier: "CountryCode", format: "password" }),
);

export type CountryCode = typeof CountryCode.Type;

export const ZipCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "ZipCode",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ZipCode = typeof ZipCode.Type;

export const DomainPriceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "DomainPriceName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type DomainPriceName = typeof DomainPriceName.Type;

export const ListDomainsAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DomainName"),
    Schema.Literal("Expiry"),
  ]).annotate({ identifier: "ListDomainsAttributeName" }),
);

export type ListDomainsAttributeName = typeof ListDomainsAttributeName.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LE"),
    Schema.Literal("GE"),
    Schema.Literal("BEGINS_WITH"),
  ]).annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "Value",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type Value = typeof Value.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ExtraParamName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DUNS_NUMBER"),
    Schema.Literal("BRAND_NUMBER"),
    Schema.Literal("BIRTH_DEPARTMENT"),
    Schema.Literal("BIRTH_DATE_IN_YYYY_MM_DD"),
    Schema.Literal("BIRTH_COUNTRY"),
    Schema.Literal("BIRTH_CITY"),
    Schema.Literal("DOCUMENT_NUMBER"),
    Schema.Literal("AU_ID_NUMBER"),
    Schema.Literal("AU_ID_TYPE"),
    Schema.Literal("CA_LEGAL_TYPE"),
    Schema.Literal("CA_BUSINESS_ENTITY_TYPE"),
    Schema.Literal("CA_LEGAL_REPRESENTATIVE"),
    Schema.Literal("CA_LEGAL_REPRESENTATIVE_CAPACITY"),
    Schema.Literal("ES_IDENTIFICATION"),
    Schema.Literal("ES_IDENTIFICATION_TYPE"),
    Schema.Literal("ES_LEGAL_FORM"),
    Schema.Literal("FI_BUSINESS_NUMBER"),
    Schema.Literal("FI_ID_NUMBER"),
    Schema.Literal("FI_NATIONALITY"),
    Schema.Literal("FI_ORGANIZATION_TYPE"),
    Schema.Literal("IT_NATIONALITY"),
    Schema.Literal("IT_PIN"),
    Schema.Literal("IT_REGISTRANT_ENTITY_TYPE"),
    Schema.Literal("RU_PASSPORT_DATA"),
    Schema.Literal("SE_ID_NUMBER"),
    Schema.Literal("SG_ID_NUMBER"),
    Schema.Literal("VAT_NUMBER"),
    Schema.Literal("UK_CONTACT_TYPE"),
    Schema.Literal("UK_COMPANY_NUMBER"),
    Schema.Literal("EU_COUNTRY_OF_CITIZENSHIP"),
    Schema.Literal("AU_PRIORITY_TOKEN"),
    Schema.Literal("AU_ELIGIBILITY_TYPE"),
    Schema.Literal("AU_POLICY_REASON"),
    Schema.Literal("AU_REGISTRANT_NAME"),
  ]).annotate({ identifier: "ExtraParamName" }),
);

export type ExtraParamName = typeof ExtraParamName.Type;

export const ExtraParamValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ExtraParamValue",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ExtraParamValue = typeof ExtraParamValue.Type;

export const AcceptDomainTransferFromAnotherAwsAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainName: DomainName,
      Password: Schema.String.annotate({ format: "password" }),
    }),
  );

export type AcceptDomainTransferFromAnotherAwsAccountRequest =
  typeof AcceptDomainTransferFromAnotherAwsAccountRequest.Type;

export const CancelDomainTransferToAnotherAwsAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainName: DomainName,
    }),
  );

export type CancelDomainTransferToAnotherAwsAccountRequest =
  typeof CancelDomainTransferToAnotherAwsAccountRequest.Type;

export const DeleteDomainRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type DeleteDomainRequest = typeof DeleteDomainRequest.Type;

export const DisableDomainAutoRenewRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type DisableDomainAutoRenewRequest =
  typeof DisableDomainAutoRenewRequest.Type;

export const DisableDomainTransferLockRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type DisableDomainTransferLockRequest =
  typeof DisableDomainTransferLockRequest.Type;

export const DisassociateDelegationSignerFromDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainName: DomainName,
      Id: Schema.String,
    }),
  );

export type DisassociateDelegationSignerFromDomainRequest =
  typeof DisassociateDelegationSignerFromDomainRequest.Type;

export const EnableDomainAutoRenewRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type EnableDomainAutoRenewRequest =
  typeof EnableDomainAutoRenewRequest.Type;

export const EnableDomainTransferLockRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type EnableDomainTransferLockRequest =
  typeof EnableDomainTransferLockRequest.Type;

export const GetContactReachabilityStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      domainName: Schema.optionalKey(DomainName),
    }),
  );

export type GetContactReachabilityStatusRequest =
  typeof GetContactReachabilityStatusRequest.Type;

export const GetDomainDetailRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type GetDomainDetailRequest = typeof GetDomainDetailRequest.Type;

export const GetDomainPricesRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type GetDomainPricesRequest = typeof GetDomainPricesRequest.Type;

export const GetDomainSuggestionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DomainName: DomainName,
      SuggestionCount: Schema.Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
      OnlyAvailable: Schema.Boolean,
      OnlyStandardPrices: Schema.optionalKey(Schema.Boolean),
    }),
);

export type GetDomainSuggestionsRequest =
  typeof GetDomainSuggestionsRequest.Type;

export const ListTagsForDomainRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type ListTagsForDomainRequest = typeof ListTagsForDomainRequest.Type;

export const RejectDomainTransferFromAnotherAwsAccountRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type RejectDomainTransferFromAnotherAwsAccountRequest =
  typeof RejectDomainTransferFromAnotherAwsAccountRequest.Type;

export const ResendContactReachabilityEmailRequest =
  GetContactReachabilityStatusRequest;

export type ResendContactReachabilityEmailRequest =
  typeof ResendContactReachabilityEmailRequest.Type;

export const RetrieveDomainAuthCodeRequest =
  CancelDomainTransferToAnotherAwsAccountRequest;

export type RetrieveDomainAuthCodeRequest =
  typeof RetrieveDomainAuthCodeRequest.Type;

export const UpdateDomainContactPrivacyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainName: DomainName,
      AdminPrivacy: Schema.optionalKey(Schema.Boolean),
      RegistrantPrivacy: Schema.optionalKey(Schema.Boolean),
      TechPrivacy: Schema.optionalKey(Schema.Boolean),
      BillingPrivacy: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type UpdateDomainContactPrivacyRequest =
  typeof UpdateDomainContactPrivacyRequest.Type;

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.optionalKey(DomainName),
    AutoRenew: Schema.optionalKey(Schema.Boolean),
    TransferLock: Schema.optionalKey(Schema.Boolean),
    Expiry: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = typeof DomainSummary.Type;

export const AcceptDomainTransferFromAnotherAwsAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OperationId: Schema.optionalKey(OperationId),
    }),
  );

export type AcceptDomainTransferFromAnotherAwsAccountResponse =
  typeof AcceptDomainTransferFromAnotherAwsAccountResponse.Type;

export const AssociateDelegationSignerToDomainResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type AssociateDelegationSignerToDomainResponse =
  typeof AssociateDelegationSignerToDomainResponse.Type;

export const CancelDomainTransferToAnotherAwsAccountResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type CancelDomainTransferToAnotherAwsAccountResponse =
  typeof CancelDomainTransferToAnotherAwsAccountResponse.Type;

export const DeleteDomainResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type DeleteDomainResponse = typeof DeleteDomainResponse.Type;

export const DisableDomainTransferLockResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type DisableDomainTransferLockResponse =
  typeof DisableDomainTransferLockResponse.Type;

export const DisassociateDelegationSignerFromDomainResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type DisassociateDelegationSignerFromDomainResponse =
  typeof DisassociateDelegationSignerFromDomainResponse.Type;

export const EnableDomainTransferLockResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type EnableDomainTransferLockResponse =
  typeof EnableDomainTransferLockResponse.Type;

export const GetOperationDetailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OperationId: OperationId,
  }),
);

export type GetOperationDetailRequest = typeof GetOperationDetailRequest.Type;

export const RegisterDomainResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type RegisterDomainResponse = typeof RegisterDomainResponse.Type;

export const RejectDomainTransferFromAnotherAwsAccountResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type RejectDomainTransferFromAnotherAwsAccountResponse =
  typeof RejectDomainTransferFromAnotherAwsAccountResponse.Type;

export const RenewDomainResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type RenewDomainResponse = typeof RenewDomainResponse.Type;

export const ResendOperationAuthorizationRequest = GetOperationDetailRequest;

export type ResendOperationAuthorizationRequest =
  typeof ResendOperationAuthorizationRequest.Type;

export const TransferDomainResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type TransferDomainResponse = typeof TransferDomainResponse.Type;

export const TransferDomainToAnotherAwsAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OperationId: Schema.optionalKey(OperationId),
      Password: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
    }),
  );

export type TransferDomainToAnotherAwsAccountResponse =
  typeof TransferDomainToAnotherAwsAccountResponse.Type;

export const UpdateDomainContactResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type UpdateDomainContactResponse =
  typeof UpdateDomainContactResponse.Type;

export const UpdateDomainContactPrivacyResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type UpdateDomainContactPrivacyResponse =
  typeof UpdateDomainContactPrivacyResponse.Type;

export const UpdateDomainNameserversResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type UpdateDomainNameserversResponse =
  typeof UpdateDomainNameserversResponse.Type;

export const CheckDomainAvailabilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DomainName: DomainName,
      IdnLangCode: Schema.optionalKey(LangCode),
    }),
);

export type CheckDomainAvailabilityRequest =
  typeof CheckDomainAvailabilityRequest.Type;

export const TLDInMaintenance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    tld: Schema.optionalKey(TldName),
  }),
);

export type TLDInMaintenance = typeof TLDInMaintenance.Type;

export const CheckDomainTransferabilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainName: DomainName,
      AuthCode: Schema.optionalKey(DomainAuthCode),
    }),
  );

export type CheckDomainTransferabilityRequest =
  typeof CheckDomainTransferabilityRequest.Type;

export const RetrieveDomainAuthCodeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AuthCode: Schema.optionalKey(DomainAuthCode),
    }),
);

export type RetrieveDomainAuthCodeResponse =
  typeof RetrieveDomainAuthCodeResponse.Type;

export const DeleteTagsForDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainName,
    TagsToDelete: Schema.Array(TagKey),
  }),
);

export type DeleteTagsForDomainRequest = typeof DeleteTagsForDomainRequest.Type;

export const GetContactReachabilityStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      domainName: Schema.optionalKey(DomainName),
      status: Schema.optionalKey(ReachabilityStatus),
    }),
  );

export type GetContactReachabilityStatusResponse =
  typeof GetContactReachabilityStatusResponse.Type;

export const ResendContactReachabilityEmailResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      domainName: Schema.optionalKey(DomainName),
      emailAddress: Schema.optionalKey(Email),
      isAlreadyVerified: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ResendContactReachabilityEmailResponse =
  typeof ResendContactReachabilityEmailResponse.Type;

export const BillingRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.optionalKey(DomainName),
    Operation: Schema.optionalKey(OperationType),
    InvoiceId: Schema.optionalKey(Schema.String),
    BillDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Price: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "BillingRecord" }),
);

export type BillingRecord = typeof BillingRecord.Type;

export const GetOperationDetailResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OperationId: Schema.optionalKey(OperationId),
    Status: Schema.optionalKey(OperationStatus),
    Message: Schema.optionalKey(Schema.String),
    DomainName: Schema.optionalKey(DomainName),
    Type: Schema.optionalKey(OperationType),
    SubmittedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastUpdatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StatusFlag: Schema.optionalKey(StatusFlag),
  }),
);

export type GetOperationDetailResponse = typeof GetOperationDetailResponse.Type;

export const OperationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OperationId: Schema.optionalKey(OperationId),
    Status: Schema.optionalKey(OperationStatus),
    Type: Schema.optionalKey(OperationType),
    SubmittedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DomainName: Schema.optionalKey(DomainName),
    Message: Schema.optionalKey(Schema.String),
    StatusFlag: Schema.optionalKey(StatusFlag),
    LastUpdatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "OperationSummary" }),
);

export type OperationSummary = typeof OperationSummary.Type;

export const ListPricesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tld: Schema.optionalKey(TldName),
    Marker: Schema.optionalKey(PageMarker),
    MaxItems: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListPricesRequest = typeof ListPricesRequest.Type;

export const ViewBillingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Start: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    End: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Marker: Schema.optionalKey(PageMarker),
    MaxItems: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ViewBillingRequest = typeof ViewBillingRequest.Type;

export const ListOperationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubmittedSince: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Marker: Schema.optionalKey(PageMarker),
    MaxItems: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Status: Schema.optionalKey(
      Schema.Array(OperationStatus).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    Type: Schema.optionalKey(
      Schema.Array(OperationType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(21).annotate({
          expected: "a value with a length of at most 21",
        }),
      ),
    ),
    SortBy: Schema.optionalKey(ListOperationsSortAttributeName),
    SortOrder: Schema.optionalKey(SortOrder),
  }),
);

export type ListOperationsRequest = typeof ListOperationsRequest.Type;

export const PushDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainName,
    Target: Label,
  }),
);

export type PushDomainRequest = typeof PushDomainRequest.Type;

export const TransferDomainToAnotherAwsAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainName: DomainName,
      AccountId: AccountId,
    }),
  );

export type TransferDomainToAnotherAwsAccountRequest =
  typeof TransferDomainToAnotherAwsAccountRequest.Type;

export const DnssecSigningAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Algorithm: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Flags: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    PublicKey: Schema.optionalKey(DnssecPublicKey),
  }).annotate({ identifier: "DnssecSigningAttributes" }),
);

export type DnssecSigningAttributes = typeof DnssecSigningAttributes.Type;

export const Consent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxPrice: Schema.Number.annotate({ format: "double", default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(2000000000).annotate({
        expected: "a value less than or equal to 2000000000",
      }),
    ),
    Currency: Currency,
  }).annotate({ identifier: "Consent" }),
);

export type Consent = typeof Consent.Type;

export const PriceWithCurrency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Price: Schema.Number.annotate({ format: "double", default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Currency: Currency,
    PriceType: Schema.optionalKey(PriceType),
  }).annotate({ identifier: "PriceWithCurrency" }),
);

export type PriceWithCurrency = typeof PriceWithCurrency.Type;

export const DomainTransferability = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Transferable: Schema.optionalKey(Transferable),
  }).annotate({ identifier: "DomainTransferability" }),
);

export type DomainTransferability = typeof DomainTransferability.Type;

export const Nameserver = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: HostName,
    GlueIps: Schema.optionalKey(Schema.Array(GlueIp)),
  }).annotate({ identifier: "Nameserver" }),
);

export type Nameserver = typeof Nameserver.Type;

export const SortCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: ListDomainsAttributeName,
    SortOrder: SortOrder,
  }).annotate({ identifier: "SortCondition" }),
);

export type SortCondition = typeof SortCondition.Type;

export const FilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: ListDomainsAttributeName,
    Operator: Operator,
    Values: Schema.Array(Value).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  }).annotate({ identifier: "FilterCondition" }),
);

export type FilterCondition = typeof FilterCondition.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(TagKey),
    Value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ExtraParam = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: ExtraParamName,
    Value: ExtraParamValue,
  }).annotate({ identifier: "ExtraParam" }),
);

export type ExtraParam = typeof ExtraParam.Type;

export const ListDomainsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domains: Schema.optionalKey(Schema.Array(DomainSummary)),
    NextPageMarker: Schema.optionalKey(PageMarker),
  }),
);

export type ListDomainsResponse = typeof ListDomainsResponse.Type;

export const ViewBillingResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextPageMarker: Schema.optionalKey(PageMarker),
    BillingRecords: Schema.optionalKey(Schema.Array(BillingRecord)),
  }),
);

export type ViewBillingResponse = typeof ViewBillingResponse.Type;

export const ListOperationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Operations: Schema.optionalKey(Schema.Array(OperationSummary)),
    NextPageMarker: Schema.optionalKey(PageMarker),
  }),
);

export type ListOperationsResponse = typeof ListOperationsResponse.Type;

export const AssociateDelegationSignerToDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainName: DomainName,
      SigningAttributes: DnssecSigningAttributes,
    }),
  );

export type AssociateDelegationSignerToDomainRequest =
  typeof AssociateDelegationSignerToDomainRequest.Type;

export const RenewDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainName,
    DurationInYears: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    CurrentExpiryYear: Schema.Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    Consent: Schema.optionalKey(Consent),
  }),
);

export type RenewDomainRequest = typeof RenewDomainRequest.Type;

export const CheckDomainAvailabilityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Availability: Schema.optionalKey(DomainAvailability),
      Price: Schema.optionalKey(PriceWithCurrency),
    }),
);

export type CheckDomainAvailabilityResponse =
  typeof CheckDomainAvailabilityResponse.Type;

export const DomainPrice = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(DomainPriceName),
    RegistrationPrice: Schema.optionalKey(PriceWithCurrency),
    TransferPrice: Schema.optionalKey(PriceWithCurrency),
    RenewalPrice: Schema.optionalKey(PriceWithCurrency),
    ChangeOwnershipPrice: Schema.optionalKey(PriceWithCurrency),
    RestorationPrice: Schema.optionalKey(PriceWithCurrency),
  }).annotate({ identifier: "DomainPrice" }),
);

export type DomainPrice = typeof DomainPrice.Type;

export const DomainSuggestion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.optionalKey(DomainName),
    Availability: Schema.optionalKey(Schema.String),
    Price: Schema.optionalKey(PriceWithCurrency),
  }).annotate({ identifier: "DomainSuggestion" }),
);

export type DomainSuggestion = typeof DomainSuggestion.Type;

export const CheckDomainTransferabilityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Transferability: Schema.optionalKey(DomainTransferability),
      Message: Schema.optionalKey(Schema.String),
      Price: Schema.optionalKey(PriceWithCurrency),
    }),
  );

export type CheckDomainTransferabilityResponse =
  typeof CheckDomainTransferabilityResponse.Type;

export const UpdateDomainNameserversRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DomainName: DomainName,
      FIAuthKey: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
      Nameservers: Schema.Array(Nameserver),
    }),
);

export type UpdateDomainNameserversRequest =
  typeof UpdateDomainNameserversRequest.Type;

export const ListDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FilterConditions: Schema.optionalKey(Schema.Array(FilterCondition)),
    SortCondition: Schema.optionalKey(SortCondition),
    Marker: Schema.optionalKey(PageMarker),
    MaxItems: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListDomainsRequest = typeof ListDomainsRequest.Type;

export const ListTagsForDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagList: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type ListTagsForDomainResponse = typeof ListTagsForDomainResponse.Type;

export const UpdateTagsForDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainName,
    TagsToUpdate: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type UpdateTagsForDomainRequest = typeof UpdateTagsForDomainRequest.Type;

export const ContactDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirstName: Schema.optionalKey(ContactName),
    LastName: Schema.optionalKey(ContactName),
    ContactType: Schema.optionalKey(ContactType),
    OrganizationName: Schema.optionalKey(ContactName),
    AddressLine1: Schema.optionalKey(AddressLine),
    AddressLine2: Schema.optionalKey(AddressLine),
    City: Schema.optionalKey(City),
    State: Schema.optionalKey(State),
    CountryCode: Schema.optionalKey(CountryCode),
    ZipCode: Schema.optionalKey(ZipCode),
    PhoneNumber: Schema.optionalKey(ContactNumber),
    Email: Schema.optionalKey(Email),
    Fax: Schema.optionalKey(ContactNumber),
    ExtraParams: Schema.optionalKey(Schema.Array(ExtraParam)),
  }).annotate({ identifier: "ContactDetail", format: "password" }),
);

export type ContactDetail = typeof ContactDetail.Type;

export const GetDomainPricesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainPrice: Schema.optionalKey(DomainPrice),
  }),
);

export type GetDomainPricesResponse = typeof GetDomainPricesResponse.Type;

export const ListPricesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Prices: Schema.optionalKey(Schema.Array(DomainPrice)),
    NextPageMarker: Schema.optionalKey(PageMarker),
  }),
);

export type ListPricesResponse = typeof ListPricesResponse.Type;

export const GetDomainSuggestionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SuggestionsList: Schema.optionalKey(Schema.Array(DomainSuggestion)),
    }),
);

export type GetDomainSuggestionsResponse =
  typeof GetDomainSuggestionsResponse.Type;

export const GetDomainDetailResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.optionalKey(DomainName),
    Nameservers: Schema.optionalKey(Schema.Array(Nameserver)),
    AutoRenew: Schema.optionalKey(Schema.Boolean),
    AdminContact: Schema.optionalKey(ContactDetail),
    RegistrantContact: Schema.optionalKey(ContactDetail),
    TechContact: Schema.optionalKey(ContactDetail),
    AdminPrivacy: Schema.optionalKey(Schema.Boolean),
    RegistrantPrivacy: Schema.optionalKey(Schema.Boolean),
    TechPrivacy: Schema.optionalKey(Schema.Boolean),
    RegistrarName: Schema.optionalKey(Schema.String),
    WhoIsServer: Schema.optionalKey(Schema.String),
    RegistrarUrl: Schema.optionalKey(Schema.String),
    AbuseContactEmail: Schema.optionalKey(Email),
    AbuseContactPhone: Schema.optionalKey(ContactNumber),
    RegistryDomainId: Schema.optionalKey(Schema.String),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExpirationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Reseller: Schema.optionalKey(Schema.String),
    DnsSec: Schema.optionalKey(Schema.String),
    StatusList: Schema.optionalKey(Schema.Array(Schema.String)),
    DnssecKeys: Schema.optionalKey(Schema.Array(DnssecKey)),
    BillingContact: Schema.optionalKey(ContactDetail),
    BillingPrivacy: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetDomainDetailResponse = typeof GetDomainDetailResponse.Type;

export const RegisterDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainName,
    IdnLangCode: Schema.optionalKey(LangCode),
    DurationInYears: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    AutoRenew: Schema.optionalKey(Schema.Boolean),
    AdminContact: ContactDetail,
    RegistrantContact: ContactDetail,
    TechContact: ContactDetail,
    PrivacyProtectAdminContact: Schema.optionalKey(Schema.Boolean),
    PrivacyProtectRegistrantContact: Schema.optionalKey(Schema.Boolean),
    PrivacyProtectTechContact: Schema.optionalKey(Schema.Boolean),
    BillingContact: Schema.optionalKey(ContactDetail),
    PrivacyProtectBillingContact: Schema.optionalKey(Schema.Boolean),
    Consent: Schema.optionalKey(Consent),
  }),
);

export type RegisterDomainRequest = typeof RegisterDomainRequest.Type;

export const TransferDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainName,
    IdnLangCode: Schema.optionalKey(LangCode),
    DurationInYears: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    Nameservers: Schema.optionalKey(Schema.Array(Nameserver)),
    AuthCode: Schema.optionalKey(DomainAuthCode),
    AutoRenew: Schema.optionalKey(Schema.Boolean),
    AdminContact: ContactDetail,
    RegistrantContact: ContactDetail,
    TechContact: ContactDetail,
    PrivacyProtectAdminContact: Schema.optionalKey(Schema.Boolean),
    PrivacyProtectRegistrantContact: Schema.optionalKey(Schema.Boolean),
    PrivacyProtectTechContact: Schema.optionalKey(Schema.Boolean),
    BillingContact: Schema.optionalKey(ContactDetail),
    PrivacyProtectBillingContact: Schema.optionalKey(Schema.Boolean),
    Consent: Schema.optionalKey(Consent),
  }),
);

export type TransferDomainRequest = typeof TransferDomainRequest.Type;

export const UpdateDomainContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainName,
    AdminContact: Schema.optionalKey(ContactDetail),
    RegistrantContact: Schema.optionalKey(ContactDetail),
    TechContact: Schema.optionalKey(ContactDetail),
    Consent: Schema.optionalKey(Consent),
    BillingContact: Schema.optionalKey(ContactDetail),
  }),
);

export type UpdateDomainContactRequest = typeof UpdateDomainContactRequest.Type;
