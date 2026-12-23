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
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(|[A-Za-z]{2,3})$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\d{12})$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]*$", "u")),
);

export const DomainLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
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
  Struct({
    requestId: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
  }),
);

export type DuplicateRequest = typeof DuplicateRequest.Type;

export const TLDRulesViolation = DomainLimitExceeded;

export type TLDRulesViolation = typeof TLDRulesViolation.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const OperationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "OperationId" }),
  ),
);

export type OperationId = typeof OperationId.Type;

export const LangCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "LangCode" })),
);

export type LangCode = typeof LangCode.Type;

export const DomainAvailability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("AVAILABLE_RESERVED"),
    Literal("AVAILABLE_PREORDER"),
    Literal("UNAVAILABLE"),
    Literal("UNAVAILABLE_PREMIUM"),
    Literal("UNAVAILABLE_RESTRICTED"),
    Literal("RESERVED"),
    Literal("DONT_KNOW"),
    Literal("INVALID_NAME_FOR_TLD"),
    Literal("PENDING"),
  ]).annotate({ identifier: "DomainAvailability" }),
);

export type DomainAvailability = typeof DomainAvailability.Type;

export const TldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(255).annotate({ identifier: "TldName" }),
  ),
);

export type TldName = typeof TldName.Type;

export const DomainAuthCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "DomainAuthCode" }),
  ),
);

export type DomainAuthCode = typeof DomainAuthCode.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ReachabilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING"), Literal("DONE"), Literal("EXPIRED")]).annotate({
    identifier: "ReachabilityStatus",
  }),
);

export type ReachabilityStatus = typeof ReachabilityStatus.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(254).annotate({ identifier: "Email" }),
  ),
);

export type Email = typeof Email.Type;

export const ContactNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(30).annotate({ identifier: "ContactNumber" }),
  ),
);

export type ContactNumber = typeof ContactNumber.Type;

export const DnssecKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Algorithm: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Flags: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    PublicKey: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32768)),
    ),
    DigestType: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Digest: optionalKey(Schema_String),
    KeyTag: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Id: optionalKey(Schema_String),
  }).annotate({ identifier: "DnssecKey" }),
);

export type DnssecKey = typeof DnssecKey.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("IN_PROGRESS"),
    Literal("ERROR"),
    Literal("SUCCESSFUL"),
    Literal("FAILED"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REGISTER_DOMAIN"),
    Literal("DELETE_DOMAIN"),
    Literal("TRANSFER_IN_DOMAIN"),
    Literal("UPDATE_DOMAIN_CONTACT"),
    Literal("UPDATE_NAMESERVER"),
    Literal("CHANGE_PRIVACY_PROTECTION"),
    Literal("DOMAIN_LOCK"),
    Literal("ENABLE_AUTORENEW"),
    Literal("DISABLE_AUTORENEW"),
    Literal("ADD_DNSSEC"),
    Literal("REMOVE_DNSSEC"),
    Literal("EXPIRE_DOMAIN"),
    Literal("TRANSFER_OUT_DOMAIN"),
    Literal("CHANGE_DOMAIN_OWNER"),
    Literal("RENEW_DOMAIN"),
    Literal("PUSH_DOMAIN"),
    Literal("INTERNAL_TRANSFER_OUT_DOMAIN"),
    Literal("INTERNAL_TRANSFER_IN_DOMAIN"),
    Literal("RELEASE_TO_GANDI"),
    Literal("TRANSFER_ON_RENEW"),
    Literal("RESTORE_DOMAIN"),
  ]).annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const StatusFlag = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_ACCEPTANCE"),
    Literal("PENDING_CUSTOMER_ACTION"),
    Literal("PENDING_AUTHORIZATION"),
    Literal("PENDING_PAYMENT_VERIFICATION"),
    Literal("PENDING_SUPPORT_CASE"),
  ]).annotate({ identifier: "StatusFlag" }),
);

export type StatusFlag = typeof StatusFlag.Type;

export const PageMarker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096).annotate({ identifier: "PageMarker" }),
  ),
);

export type PageMarker = typeof PageMarker.Type;

export const ListOperationsSortAttributeName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("SubmittedDate").annotate({
      identifier: "ListOperationsSortAttributeName",
    }),
);

export type ListOperationsSortAttributeName =
  typeof ListOperationsSortAttributeName.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASC"), Literal("DESC")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const Label = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "Label" }),
  ),
);

export type Label = typeof Label.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_2.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const DnssecPublicKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(32768).annotate({ identifier: "DnssecPublicKey" }),
  ),
);

export type DnssecPublicKey = typeof DnssecPublicKey.Type;

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(3).annotate({ identifier: "Currency" }),
  ),
);

export type Currency = typeof Currency.Type;

export const PriceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("REGISTRY_PREMIUM")]).annotate({
    identifier: "PriceType",
  }),
);

export type PriceType = typeof PriceType.Type;

export const Transferable = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TRANSFERABLE"),
    Literal("UNTRANSFERABLE"),
    Literal("DONT_KNOW"),
    Literal("DOMAIN_IN_OWN_ACCOUNT"),
    Literal("DOMAIN_IN_ANOTHER_ACCOUNT"),
    Literal("PREMIUM_DOMAIN"),
    Literal("PENDING"),
  ]).annotate({ identifier: "Transferable" }),
);

export type Transferable = typeof Transferable.Type;

export const HostName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "HostName" }),
  ),
);

export type HostName = typeof HostName.Type;

export const GlueIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(45).annotate({ identifier: "GlueIp" }),
  ),
);

export type GlueIp = typeof GlueIp.Type;

export const ContactName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "ContactName" }),
  ),
);

export type ContactName = typeof ContactName.Type;

export const ContactType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PERSON"),
    Literal("COMPANY"),
    Literal("ASSOCIATION"),
    Literal("PUBLIC_BODY"),
    Literal("RESELLER"),
  ]).annotate({ identifier: "ContactType" }),
);

export type ContactType = typeof ContactType.Type;

export const AddressLine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "AddressLine" }),
  ),
);

export type AddressLine = typeof AddressLine.Type;

export const City = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "City" }),
  ),
);

export type City = typeof City.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "State" }),
  ),
);

export type State = typeof State.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AC"),
    Literal("AD"),
    Literal("AE"),
    Literal("AF"),
    Literal("AG"),
    Literal("AI"),
    Literal("AL"),
    Literal("AM"),
    Literal("AN"),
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
    Literal("CC"),
    Literal("CD"),
    Literal("CF"),
    Literal("CG"),
    Literal("CH"),
    Literal("CI"),
    Literal("CK"),
    Literal("CL"),
    Literal("CM"),
    Literal("CN"),
    Literal("CO"),
    Literal("CR"),
    Literal("CU"),
    Literal("CV"),
    Literal("CW"),
    Literal("CX"),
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
    Literal("HM"),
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
    Literal("KP"),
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
    Literal("SJ"),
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
    Literal("TP"),
    Literal("TR"),
    Literal("TT"),
    Literal("TV"),
    Literal("TW"),
    Literal("TZ"),
    Literal("UA"),
    Literal("UG"),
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
    Literal("WS"),
    Literal("YE"),
    Literal("YT"),
    Literal("ZA"),
    Literal("ZM"),
    Literal("ZW"),
  ]).annotate({ identifier: "CountryCode", format: "password" }),
);

export type CountryCode = typeof CountryCode.Type;

export const ZipCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "ZipCode" }),
  ),
);

export type ZipCode = typeof ZipCode.Type;

export const DomainPriceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "DomainPriceName" }),
  ),
);

export type DomainPriceName = typeof DomainPriceName.Type;

export const ListDomainsAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DomainName"), Literal("Expiry")]).annotate({
    identifier: "ListDomainsAttributeName",
  }),
);

export type ListDomainsAttributeName = typeof ListDomainsAttributeName.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LE"), Literal("GE"), Literal("BEGINS_WITH")]).annotate({
    identifier: "Operator",
  }),
);

export type Operator = typeof Operator.Type;

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Value.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ExtraParamName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DUNS_NUMBER"),
    Literal("BRAND_NUMBER"),
    Literal("BIRTH_DEPARTMENT"),
    Literal("BIRTH_DATE_IN_YYYY_MM_DD"),
    Literal("BIRTH_COUNTRY"),
    Literal("BIRTH_CITY"),
    Literal("DOCUMENT_NUMBER"),
    Literal("AU_ID_NUMBER"),
    Literal("AU_ID_TYPE"),
    Literal("CA_LEGAL_TYPE"),
    Literal("CA_BUSINESS_ENTITY_TYPE"),
    Literal("CA_LEGAL_REPRESENTATIVE"),
    Literal("CA_LEGAL_REPRESENTATIVE_CAPACITY"),
    Literal("ES_IDENTIFICATION"),
    Literal("ES_IDENTIFICATION_TYPE"),
    Literal("ES_LEGAL_FORM"),
    Literal("FI_BUSINESS_NUMBER"),
    Literal("FI_ID_NUMBER"),
    Literal("FI_NATIONALITY"),
    Literal("FI_ORGANIZATION_TYPE"),
    Literal("IT_NATIONALITY"),
    Literal("IT_PIN"),
    Literal("IT_REGISTRANT_ENTITY_TYPE"),
    Literal("RU_PASSPORT_DATA"),
    Literal("SE_ID_NUMBER"),
    Literal("SG_ID_NUMBER"),
    Literal("VAT_NUMBER"),
    Literal("UK_CONTACT_TYPE"),
    Literal("UK_COMPANY_NUMBER"),
    Literal("EU_COUNTRY_OF_CITIZENSHIP"),
    Literal("AU_PRIORITY_TOKEN"),
    Literal("AU_ELIGIBILITY_TYPE"),
    Literal("AU_POLICY_REASON"),
    Literal("AU_REGISTRANT_NAME"),
  ]).annotate({ identifier: "ExtraParamName" }),
);

export type ExtraParamName = typeof ExtraParamName.Type;

export const ExtraParamValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "ExtraParamValue" }),
  ),
);

export type ExtraParamValue = typeof ExtraParamValue.Type;

export const AcceptDomainTransferFromAnotherAwsAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: DomainName,
      Password: Schema_String.annotate({ format: "password" }),
    }),
  );

export type AcceptDomainTransferFromAnotherAwsAccountRequest =
  typeof AcceptDomainTransferFromAnotherAwsAccountRequest.Type;

export const CancelDomainTransferToAnotherAwsAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      DomainName: DomainName,
      Id: Schema_String,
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
    Struct({
      domainName: optionalKey(DomainName),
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
    Struct({
      DomainName: DomainName,
      SuggestionCount: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(isInt()),
      OnlyAvailable: Schema_Boolean,
      OnlyStandardPrices: optionalKey(Schema_Boolean),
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
    Struct({
      DomainName: DomainName,
      AdminPrivacy: optionalKey(Schema_Boolean),
      RegistrantPrivacy: optionalKey(Schema_Boolean),
      TechPrivacy: optionalKey(Schema_Boolean),
      BillingPrivacy: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateDomainContactPrivacyRequest =
  typeof UpdateDomainContactPrivacyRequest.Type;

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: optionalKey(DomainName),
    AutoRenew: optionalKey(Schema_Boolean),
    TransferLock: optionalKey(Schema_Boolean),
    Expiry: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = typeof DomainSummary.Type;

export const AcceptDomainTransferFromAnotherAwsAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OperationId: optionalKey(OperationId),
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
  Struct({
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

export const RestoreDomainResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type RestoreDomainResponse = typeof RestoreDomainResponse.Type;

export const TransferDomainResponse =
  AcceptDomainTransferFromAnotherAwsAccountResponse;

export type TransferDomainResponse = typeof TransferDomainResponse.Type;

export const TransferDomainToAnotherAwsAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OperationId: optionalKey(OperationId),
      Password: optionalKey(Schema_String.annotate({ format: "password" })),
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
    Struct({
      DomainName: DomainName,
      IdnLangCode: optionalKey(LangCode),
    }),
);

export type CheckDomainAvailabilityRequest =
  typeof CheckDomainAvailabilityRequest.Type;

export const TLDInMaintenance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    tld: optionalKey(TldName),
  }),
);

export type TLDInMaintenance = typeof TLDInMaintenance.Type;

export const CheckDomainTransferabilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: DomainName,
      AuthCode: optionalKey(DomainAuthCode),
    }),
  );

export type CheckDomainTransferabilityRequest =
  typeof CheckDomainTransferabilityRequest.Type;

export const RetrieveDomainAuthCodeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AuthCode: optionalKey(DomainAuthCode),
    }),
);

export type RetrieveDomainAuthCodeResponse =
  typeof RetrieveDomainAuthCodeResponse.Type;

export const DeleteTagsForDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    TagsToDelete: Schema_Array(TagKey),
  }),
);

export type DeleteTagsForDomainRequest = typeof DeleteTagsForDomainRequest.Type;

export const GetContactReachabilityStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainName: optionalKey(DomainName),
      status: optionalKey(ReachabilityStatus),
    }),
  );

export type GetContactReachabilityStatusResponse =
  typeof GetContactReachabilityStatusResponse.Type;

export const ResendContactReachabilityEmailResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainName: optionalKey(DomainName),
      emailAddress: optionalKey(Email),
      isAlreadyVerified: optionalKey(Schema_Boolean),
    }),
  );

export type ResendContactReachabilityEmailResponse =
  typeof ResendContactReachabilityEmailResponse.Type;

export const BillingRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: optionalKey(DomainName),
    Operation: optionalKey(OperationType),
    InvoiceId: optionalKey(Schema_String),
    BillDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Price: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "BillingRecord" }),
);

export type BillingRecord = typeof BillingRecord.Type;

export const GetOperationDetailResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OperationId: optionalKey(OperationId),
    Status: optionalKey(OperationStatus),
    Message: optionalKey(Schema_String),
    DomainName: optionalKey(DomainName),
    Type: optionalKey(OperationType),
    SubmittedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StatusFlag: optionalKey(StatusFlag),
  }),
);

export type GetOperationDetailResponse = typeof GetOperationDetailResponse.Type;

export const OperationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OperationId: optionalKey(OperationId),
    Status: optionalKey(OperationStatus),
    Type: optionalKey(OperationType),
    SubmittedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DomainName: optionalKey(DomainName),
    Message: optionalKey(Schema_String),
    StatusFlag: optionalKey(StatusFlag),
    LastUpdatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OperationSummary" }),
);

export type OperationSummary = typeof OperationSummary.Type;

export const ListPricesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tld: optionalKey(TldName),
    Marker: optionalKey(PageMarker),
    MaxItems: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListPricesRequest = typeof ListPricesRequest.Type;

export const ViewBillingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Start: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    End: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Marker: optionalKey(PageMarker),
    MaxItems: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ViewBillingRequest = typeof ViewBillingRequest.Type;

export const ListOperationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubmittedSince: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Marker: optionalKey(PageMarker),
    MaxItems: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Status: optionalKey(
      Schema_Array(OperationStatus).check(isMinLength(0), isMaxLength(5)),
    ),
    Type: optionalKey(
      Schema_Array(OperationType).check(isMinLength(0), isMaxLength(21)),
    ),
    SortBy: optionalKey(ListOperationsSortAttributeName),
    SortOrder: optionalKey(SortOrder),
  }),
);

export type ListOperationsRequest = typeof ListOperationsRequest.Type;

export const PushDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    Target: Label,
  }),
);

export type PushDomainRequest = typeof PushDomainRequest.Type;

export const TransferDomainToAnotherAwsAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: DomainName,
      AccountId: AccountId,
    }),
  );

export type TransferDomainToAnotherAwsAccountRequest =
  typeof TransferDomainToAnotherAwsAccountRequest.Type;

export const DnssecSigningAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Algorithm: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Flags: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    PublicKey: optionalKey(DnssecPublicKey),
  }).annotate({ identifier: "DnssecSigningAttributes" }),
);

export type DnssecSigningAttributes = typeof DnssecSigningAttributes.Type;

export const Consent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxPrice: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2000000000).annotate({
        expected: "a value less than or equal to 2000000000",
      }),
    ),
    Currency: Currency,
  }).annotate({ identifier: "Consent" }),
);

export type Consent = typeof Consent.Type;

export const PriceWithCurrency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Price: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Currency: Currency,
    PriceType: optionalKey(PriceType),
  }).annotate({ identifier: "PriceWithCurrency" }),
);

export type PriceWithCurrency = typeof PriceWithCurrency.Type;

export const DomainTransferability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Transferable: optionalKey(Transferable),
  }).annotate({ identifier: "DomainTransferability" }),
);

export type DomainTransferability = typeof DomainTransferability.Type;

export const Nameserver = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: HostName,
    GlueIps: optionalKey(Schema_Array(GlueIp)),
  }).annotate({ identifier: "Nameserver" }),
);

export type Nameserver = typeof Nameserver.Type;

export const SortCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ListDomainsAttributeName,
    SortOrder: SortOrder,
  }).annotate({ identifier: "SortCondition" }),
);

export type SortCondition = typeof SortCondition.Type;

export const FilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ListDomainsAttributeName,
    Operator: Operator,
    Values: Schema_Array(Value).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "FilterCondition" }),
);

export type FilterCondition = typeof FilterCondition.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagKey),
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ExtraParam = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ExtraParamName,
    Value: ExtraParamValue,
  }).annotate({ identifier: "ExtraParam" }),
);

export type ExtraParam = typeof ExtraParam.Type;

export const ListDomainsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Domains: optionalKey(Schema_Array(DomainSummary)),
    NextPageMarker: optionalKey(PageMarker),
  }),
);

export type ListDomainsResponse = typeof ListDomainsResponse.Type;

export const ViewBillingResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextPageMarker: optionalKey(PageMarker),
    BillingRecords: optionalKey(Schema_Array(BillingRecord)),
  }),
);

export type ViewBillingResponse = typeof ViewBillingResponse.Type;

export const ListOperationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Operations: optionalKey(Schema_Array(OperationSummary)),
    NextPageMarker: optionalKey(PageMarker),
  }),
);

export type ListOperationsResponse = typeof ListOperationsResponse.Type;

export const AssociateDelegationSignerToDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: DomainName,
      SigningAttributes: DnssecSigningAttributes,
    }),
  );

export type AssociateDelegationSignerToDomainRequest =
  typeof AssociateDelegationSignerToDomainRequest.Type;

export const RenewDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    DurationInYears: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    CurrentExpiryYear: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(isInt()),
    Consent: optionalKey(Consent),
  }),
);

export type RenewDomainRequest = typeof RenewDomainRequest.Type;

export const RestoreDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    Consent: optionalKey(Consent),
  }),
);

export type RestoreDomainRequest = typeof RestoreDomainRequest.Type;

export const CheckDomainAvailabilityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Availability: optionalKey(DomainAvailability),
      Price: optionalKey(PriceWithCurrency),
    }),
);

export type CheckDomainAvailabilityResponse =
  typeof CheckDomainAvailabilityResponse.Type;

export const DomainPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(DomainPriceName),
    RegistrationPrice: optionalKey(PriceWithCurrency),
    TransferPrice: optionalKey(PriceWithCurrency),
    RenewalPrice: optionalKey(PriceWithCurrency),
    ChangeOwnershipPrice: optionalKey(PriceWithCurrency),
    RestorationPrice: optionalKey(PriceWithCurrency),
  }).annotate({ identifier: "DomainPrice" }),
);

export type DomainPrice = typeof DomainPrice.Type;

export const DomainSuggestion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: optionalKey(DomainName),
    Availability: optionalKey(Schema_String),
    Price: optionalKey(PriceWithCurrency),
  }).annotate({ identifier: "DomainSuggestion" }),
);

export type DomainSuggestion = typeof DomainSuggestion.Type;

export const CheckDomainTransferabilityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Transferability: optionalKey(DomainTransferability),
      Message: optionalKey(Schema_String),
      Price: optionalKey(PriceWithCurrency),
    }),
  );

export type CheckDomainTransferabilityResponse =
  typeof CheckDomainTransferabilityResponse.Type;

export const UpdateDomainNameserversRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: DomainName,
      FIAuthKey: optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
      Nameservers: Schema_Array(Nameserver),
    }),
);

export type UpdateDomainNameserversRequest =
  typeof UpdateDomainNameserversRequest.Type;

export const ListDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterConditions: optionalKey(Schema_Array(FilterCondition)),
    SortCondition: optionalKey(SortCondition),
    Marker: optionalKey(PageMarker),
    MaxItems: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListDomainsRequest = typeof ListDomainsRequest.Type;

export const ListTagsForDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagList: optionalKey(Schema_Array(Tag)),
  }),
);

export type ListTagsForDomainResponse = typeof ListTagsForDomainResponse.Type;

export const UpdateTagsForDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    TagsToUpdate: optionalKey(Schema_Array(Tag)),
  }),
);

export type UpdateTagsForDomainRequest = typeof UpdateTagsForDomainRequest.Type;

export const ContactDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirstName: optionalKey(ContactName),
    LastName: optionalKey(ContactName),
    ContactType: optionalKey(ContactType),
    OrganizationName: optionalKey(ContactName),
    AddressLine1: optionalKey(AddressLine),
    AddressLine2: optionalKey(AddressLine),
    City: optionalKey(City),
    State: optionalKey(State),
    CountryCode: optionalKey(CountryCode),
    ZipCode: optionalKey(ZipCode),
    PhoneNumber: optionalKey(ContactNumber),
    Email: optionalKey(Email),
    Fax: optionalKey(ContactNumber),
    ExtraParams: optionalKey(Schema_Array(ExtraParam)),
  }).annotate({ identifier: "ContactDetail", format: "password" }),
);

export type ContactDetail = typeof ContactDetail.Type;

export const GetDomainPricesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainPrice: optionalKey(DomainPrice),
  }),
);

export type GetDomainPricesResponse = typeof GetDomainPricesResponse.Type;

export const ListPricesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Prices: optionalKey(Schema_Array(DomainPrice)),
    NextPageMarker: optionalKey(PageMarker),
  }),
);

export type ListPricesResponse = typeof ListPricesResponse.Type;

export const GetDomainSuggestionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SuggestionsList: optionalKey(Schema_Array(DomainSuggestion)),
    }),
);

export type GetDomainSuggestionsResponse =
  typeof GetDomainSuggestionsResponse.Type;

export const GetDomainDetailResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: optionalKey(DomainName),
    Nameservers: optionalKey(Schema_Array(Nameserver)),
    AutoRenew: optionalKey(Schema_Boolean),
    AdminContact: optionalKey(ContactDetail),
    RegistrantContact: optionalKey(ContactDetail),
    TechContact: optionalKey(ContactDetail),
    AdminPrivacy: optionalKey(Schema_Boolean),
    RegistrantPrivacy: optionalKey(Schema_Boolean),
    TechPrivacy: optionalKey(Schema_Boolean),
    RegistrarName: optionalKey(Schema_String),
    WhoIsServer: optionalKey(Schema_String),
    RegistrarUrl: optionalKey(Schema_String),
    AbuseContactEmail: optionalKey(Email),
    AbuseContactPhone: optionalKey(ContactNumber),
    RegistryDomainId: optionalKey(Schema_String),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpirationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Reseller: optionalKey(Schema_String),
    DnsSec: optionalKey(Schema_String),
    StatusList: optionalKey(Schema_Array(Schema_String)),
    DnssecKeys: optionalKey(Schema_Array(DnssecKey)),
    BillingContact: optionalKey(ContactDetail),
    BillingPrivacy: optionalKey(Schema_Boolean),
  }),
);

export type GetDomainDetailResponse = typeof GetDomainDetailResponse.Type;

export const RegisterDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    IdnLangCode: optionalKey(LangCode),
    DurationInYears: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    AutoRenew: optionalKey(Schema_Boolean),
    AdminContact: ContactDetail,
    RegistrantContact: ContactDetail,
    TechContact: ContactDetail,
    PrivacyProtectAdminContact: optionalKey(Schema_Boolean),
    PrivacyProtectRegistrantContact: optionalKey(Schema_Boolean),
    PrivacyProtectTechContact: optionalKey(Schema_Boolean),
    BillingContact: optionalKey(ContactDetail),
    PrivacyProtectBillingContact: optionalKey(Schema_Boolean),
    Consent: optionalKey(Consent),
  }),
);

export type RegisterDomainRequest = typeof RegisterDomainRequest.Type;

export const TransferDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    IdnLangCode: optionalKey(LangCode),
    DurationInYears: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    Nameservers: optionalKey(Schema_Array(Nameserver)),
    AuthCode: optionalKey(DomainAuthCode),
    AutoRenew: optionalKey(Schema_Boolean),
    AdminContact: ContactDetail,
    RegistrantContact: ContactDetail,
    TechContact: ContactDetail,
    PrivacyProtectAdminContact: optionalKey(Schema_Boolean),
    PrivacyProtectRegistrantContact: optionalKey(Schema_Boolean),
    PrivacyProtectTechContact: optionalKey(Schema_Boolean),
    BillingContact: optionalKey(ContactDetail),
    PrivacyProtectBillingContact: optionalKey(Schema_Boolean),
    Consent: optionalKey(Consent),
  }),
);

export type TransferDomainRequest = typeof TransferDomainRequest.Type;

export const UpdateDomainContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    AdminContact: optionalKey(ContactDetail),
    RegistrantContact: optionalKey(ContactDetail),
    TechContact: optionalKey(ContactDetail),
    Consent: optionalKey(Consent),
    BillingContact: optionalKey(ContactDetail),
  }),
);

export type UpdateDomainContactRequest = typeof UpdateDomainContactRequest.Type;
