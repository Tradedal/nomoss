// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Schema } from "effect";

export type _String2gndawza14j3i = string;

export const _String2gndawza14j3i = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "_String2gndawza14j3i",
  }),
);

export type _String2em5uwn6b1jfa = string;

export const _String2em5uwn6b1jfa = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]*$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]*$",
      identifier: "_String2em5uwn6b1jfa",
    }),
  );

export type _String243blrymdh3nk = string;

export const _String243blrymdh3nk = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(45).annotate({
    expected: "a string with at most 45 code points",
    identifier: "_String243blrymdh3nk",
  }),
);

export type Nameserver = {
  readonly Name: _String2em5uwn6b1jfa;
  readonly GlueIps?: globalThis.ReadonlyArray<_String243blrymdh3nk>;
};

export const Nameserver = Schema.Struct({
  Name: _String2em5uwn6b1jfa,
  GlueIps: Schema.optionalKey(Schema.Array(_String243blrymdh3nk)),
}).annotate({ identifier: "Nameserver" });

export type _String2fh6xdfve0ois = string;

export const _String2fh6xdfve0ois = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
  .check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
      identifier: "_String2fh6xdfve0ois",
    }),
  );

export type ContactType =
  | "PERSON"
  | "COMPANY"
  | "ASSOCIATION"
  | "PUBLIC_BODY"
  | "RESELLER";

export const ContactType = Schema.Literals([
  "PERSON",
  "COMPANY",
  "ASSOCIATION",
  "PUBLIC_BODY",
  "RESELLER",
]).annotate({ identifier: "ContactType" });

export type CountryCode =
  | "AC"
  | "AD"
  | "AE"
  | "AF"
  | "AG"
  | "AI"
  | "AL"
  | "AM"
  | "AN"
  | "AO"
  | "AQ"
  | "AR"
  | "AS"
  | "AT"
  | "AU"
  | "AW"
  | "AX"
  | "AZ"
  | "BA"
  | "BB"
  | "BD"
  | "BE"
  | "BF"
  | "BG"
  | "BH"
  | "BI"
  | "BJ"
  | "BL"
  | "BM"
  | "BN"
  | "BO"
  | "BQ"
  | "BR"
  | "BS"
  | "BT"
  | "BV"
  | "BW"
  | "BY"
  | "BZ"
  | "CA"
  | "CC"
  | "CD"
  | "CF"
  | "CG"
  | "CH"
  | "CI"
  | "CK"
  | "CL"
  | "CM"
  | "CN"
  | "CO"
  | "CR"
  | "CU"
  | "CV"
  | "CW"
  | "CX"
  | "CY"
  | "CZ"
  | "DE"
  | "DJ"
  | "DK"
  | "DM"
  | "DO"
  | "DZ"
  | "EC"
  | "EE"
  | "EG"
  | "EH"
  | "ER"
  | "ES"
  | "ET"
  | "FI"
  | "FJ"
  | "FK"
  | "FM"
  | "FO"
  | "FR"
  | "GA"
  | "GB"
  | "GD"
  | "GE"
  | "GF"
  | "GG"
  | "GH"
  | "GI"
  | "GL"
  | "GM"
  | "GN"
  | "GP"
  | "GQ"
  | "GR"
  | "GS"
  | "GT"
  | "GU"
  | "GW"
  | "GY"
  | "HK"
  | "HM"
  | "HN"
  | "HR"
  | "HT"
  | "HU"
  | "ID"
  | "IE"
  | "IL"
  | "IM"
  | "IN"
  | "IO"
  | "IQ"
  | "IR"
  | "IS"
  | "IT"
  | "JE"
  | "JM"
  | "JO"
  | "JP"
  | "KE"
  | "KG"
  | "KH"
  | "KI"
  | "KM"
  | "KN"
  | "KP"
  | "KR"
  | "KW"
  | "KY"
  | "KZ"
  | "LA"
  | "LB"
  | "LC"
  | "LI"
  | "LK"
  | "LR"
  | "LS"
  | "LT"
  | "LU"
  | "LV"
  | "LY"
  | "MA"
  | "MC"
  | "MD"
  | "ME"
  | "MF"
  | "MG"
  | "MH"
  | "MK"
  | "ML"
  | "MM"
  | "MN"
  | "MO"
  | "MP"
  | "MQ"
  | "MR"
  | "MS"
  | "MT"
  | "MU"
  | "MV"
  | "MW"
  | "MX"
  | "MY"
  | "MZ"
  | "NA"
  | "NC"
  | "NE"
  | "NF"
  | "NG"
  | "NI"
  | "NL"
  | "NO"
  | "NP"
  | "NR"
  | "NU"
  | "NZ"
  | "OM"
  | "PA"
  | "PE"
  | "PF"
  | "PG"
  | "PH"
  | "PK"
  | "PL"
  | "PM"
  | "PN"
  | "PR"
  | "PS"
  | "PT"
  | "PW"
  | "PY"
  | "QA"
  | "RE"
  | "RO"
  | "RS"
  | "RU"
  | "RW"
  | "SA"
  | "SB"
  | "SC"
  | "SD"
  | "SE"
  | "SG"
  | "SH"
  | "SI"
  | "SJ"
  | "SK"
  | "SL"
  | "SM"
  | "SN"
  | "SO"
  | "SR"
  | "SS"
  | "ST"
  | "SV"
  | "SX"
  | "SY"
  | "SZ"
  | "TC"
  | "TD"
  | "TF"
  | "TG"
  | "TH"
  | "TJ"
  | "TK"
  | "TL"
  | "TM"
  | "TN"
  | "TO"
  | "TP"
  | "TR"
  | "TT"
  | "TV"
  | "TW"
  | "TZ"
  | "UA"
  | "UG"
  | "US"
  | "UY"
  | "UZ"
  | "VA"
  | "VC"
  | "VE"
  | "VG"
  | "VI"
  | "VN"
  | "VU"
  | "WF"
  | "WS"
  | "YE"
  | "YT"
  | "ZA"
  | "ZM"
  | "ZW";

export const CountryCode = Schema.Literals([
  "AC",
  "AD",
  "AE",
  "AF",
  "AG",
  "AI",
  "AL",
  "AM",
  "AN",
  "AO",
  "AQ",
  "AR",
  "AS",
  "AT",
  "AU",
  "AW",
  "AX",
  "AZ",
  "BA",
  "BB",
  "BD",
  "BE",
  "BF",
  "BG",
  "BH",
  "BI",
  "BJ",
  "BL",
  "BM",
  "BN",
  "BO",
  "BQ",
  "BR",
  "BS",
  "BT",
  "BV",
  "BW",
  "BY",
  "BZ",
  "CA",
  "CC",
  "CD",
  "CF",
  "CG",
  "CH",
  "CI",
  "CK",
  "CL",
  "CM",
  "CN",
  "CO",
  "CR",
  "CU",
  "CV",
  "CW",
  "CX",
  "CY",
  "CZ",
  "DE",
  "DJ",
  "DK",
  "DM",
  "DO",
  "DZ",
  "EC",
  "EE",
  "EG",
  "EH",
  "ER",
  "ES",
  "ET",
  "FI",
  "FJ",
  "FK",
  "FM",
  "FO",
  "FR",
  "GA",
  "GB",
  "GD",
  "GE",
  "GF",
  "GG",
  "GH",
  "GI",
  "GL",
  "GM",
  "GN",
  "GP",
  "GQ",
  "GR",
  "GS",
  "GT",
  "GU",
  "GW",
  "GY",
  "HK",
  "HM",
  "HN",
  "HR",
  "HT",
  "HU",
  "ID",
  "IE",
  "IL",
  "IM",
  "IN",
  "IO",
  "IQ",
  "IR",
  "IS",
  "IT",
  "JE",
  "JM",
  "JO",
  "JP",
  "KE",
  "KG",
  "KH",
  "KI",
  "KM",
  "KN",
  "KP",
  "KR",
  "KW",
  "KY",
  "KZ",
  "LA",
  "LB",
  "LC",
  "LI",
  "LK",
  "LR",
  "LS",
  "LT",
  "LU",
  "LV",
  "LY",
  "MA",
  "MC",
  "MD",
  "ME",
  "MF",
  "MG",
  "MH",
  "MK",
  "ML",
  "MM",
  "MN",
  "MO",
  "MP",
  "MQ",
  "MR",
  "MS",
  "MT",
  "MU",
  "MV",
  "MW",
  "MX",
  "MY",
  "MZ",
  "NA",
  "NC",
  "NE",
  "NF",
  "NG",
  "NI",
  "NL",
  "NO",
  "NP",
  "NR",
  "NU",
  "NZ",
  "OM",
  "PA",
  "PE",
  "PF",
  "PG",
  "PH",
  "PK",
  "PL",
  "PM",
  "PN",
  "PR",
  "PS",
  "PT",
  "PW",
  "PY",
  "QA",
  "RE",
  "RO",
  "RS",
  "RU",
  "RW",
  "SA",
  "SB",
  "SC",
  "SD",
  "SE",
  "SG",
  "SH",
  "SI",
  "SJ",
  "SK",
  "SL",
  "SM",
  "SN",
  "SO",
  "SR",
  "SS",
  "ST",
  "SV",
  "SX",
  "SY",
  "SZ",
  "TC",
  "TD",
  "TF",
  "TG",
  "TH",
  "TJ",
  "TK",
  "TL",
  "TM",
  "TN",
  "TO",
  "TP",
  "TR",
  "TT",
  "TV",
  "TW",
  "TZ",
  "UA",
  "UG",
  "US",
  "UY",
  "UZ",
  "VA",
  "VC",
  "VE",
  "VG",
  "VI",
  "VN",
  "VU",
  "WF",
  "WS",
  "YE",
  "YT",
  "ZA",
  "ZM",
  "ZW",
]).annotate({ format: "password", identifier: "CountryCode" });

export type _String20wtjmdxqadb6 = string;

export const _String20wtjmdxqadb6 = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
  .check(
    Schema.isMaxCodePoints(30).annotate({
      expected: "a string with at most 30 code points",
      identifier: "_String20wtjmdxqadb6",
    }),
  );

export type _String26v4c71i4lxbt = string;

export const _String26v4c71i4lxbt = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
  .check(
    Schema.isMaxCodePoints(254).annotate({
      expected: "a string with at most 254 code points",
      identifier: "_String26v4c71i4lxbt",
    }),
  );

export type ExtraParamName =
  | "DUNS_NUMBER"
  | "BRAND_NUMBER"
  | "BIRTH_DEPARTMENT"
  | "BIRTH_DATE_IN_YYYY_MM_DD"
  | "BIRTH_COUNTRY"
  | "BIRTH_CITY"
  | "DOCUMENT_NUMBER"
  | "AU_ID_NUMBER"
  | "AU_ID_TYPE"
  | "CA_LEGAL_TYPE"
  | "CA_BUSINESS_ENTITY_TYPE"
  | "CA_LEGAL_REPRESENTATIVE"
  | "CA_LEGAL_REPRESENTATIVE_CAPACITY"
  | "ES_IDENTIFICATION"
  | "ES_IDENTIFICATION_TYPE"
  | "ES_LEGAL_FORM"
  | "FI_BUSINESS_NUMBER"
  | "FI_ID_NUMBER"
  | "FI_NATIONALITY"
  | "FI_ORGANIZATION_TYPE"
  | "IT_NATIONALITY"
  | "IT_PIN"
  | "IT_REGISTRANT_ENTITY_TYPE"
  | "RU_PASSPORT_DATA"
  | "SE_ID_NUMBER"
  | "SG_ID_NUMBER"
  | "VAT_NUMBER"
  | "UK_CONTACT_TYPE"
  | "UK_COMPANY_NUMBER"
  | "EU_COUNTRY_OF_CITIZENSHIP"
  | "AU_PRIORITY_TOKEN"
  | "AU_ELIGIBILITY_TYPE"
  | "AU_POLICY_REASON"
  | "AU_REGISTRANT_NAME";

export const ExtraParamName = Schema.Literals([
  "DUNS_NUMBER",
  "BRAND_NUMBER",
  "BIRTH_DEPARTMENT",
  "BIRTH_DATE_IN_YYYY_MM_DD",
  "BIRTH_COUNTRY",
  "BIRTH_CITY",
  "DOCUMENT_NUMBER",
  "AU_ID_NUMBER",
  "AU_ID_TYPE",
  "CA_LEGAL_TYPE",
  "CA_BUSINESS_ENTITY_TYPE",
  "CA_LEGAL_REPRESENTATIVE",
  "CA_LEGAL_REPRESENTATIVE_CAPACITY",
  "ES_IDENTIFICATION",
  "ES_IDENTIFICATION_TYPE",
  "ES_LEGAL_FORM",
  "FI_BUSINESS_NUMBER",
  "FI_ID_NUMBER",
  "FI_NATIONALITY",
  "FI_ORGANIZATION_TYPE",
  "IT_NATIONALITY",
  "IT_PIN",
  "IT_REGISTRANT_ENTITY_TYPE",
  "RU_PASSPORT_DATA",
  "SE_ID_NUMBER",
  "SG_ID_NUMBER",
  "VAT_NUMBER",
  "UK_CONTACT_TYPE",
  "UK_COMPANY_NUMBER",
  "EU_COUNTRY_OF_CITIZENSHIP",
  "AU_PRIORITY_TOKEN",
  "AU_ELIGIBILITY_TYPE",
  "AU_POLICY_REASON",
  "AU_REGISTRANT_NAME",
]).annotate({ identifier: "ExtraParamName" });

export type _String2n3d82ng7syqp = string;

export const _String2n3d82ng7syqp = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
  .check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
      identifier: "_String2n3d82ng7syqp",
    }),
  );

export type ExtraParam = {
  readonly Name: ExtraParamName;
  readonly Value: _String2n3d82ng7syqp;
};

export const ExtraParam = Schema.Struct({
  Name: ExtraParamName,
  Value: _String2n3d82ng7syqp,
}).annotate({ identifier: "ExtraParam" });

export type ContactDetail = {
  readonly FirstName?: _String2fh6xdfve0ois;
  readonly LastName?: _String2fh6xdfve0ois;
  readonly ContactType?: ContactType;
  readonly OrganizationName?: _String2fh6xdfve0ois;
  readonly AddressLine1?: _String2fh6xdfve0ois;
  readonly AddressLine2?: _String2fh6xdfve0ois;
  readonly City?: _String2fh6xdfve0ois;
  readonly State?: _String2fh6xdfve0ois;
  readonly CountryCode?: CountryCode;
  readonly ZipCode?: _String2fh6xdfve0ois;
  readonly PhoneNumber?: _String20wtjmdxqadb6;
  readonly Email?: _String26v4c71i4lxbt;
  readonly Fax?: _String20wtjmdxqadb6;
  readonly ExtraParams?: globalThis.ReadonlyArray<ExtraParam>;
};

export const ContactDetail = Schema.Struct({
  FirstName: Schema.optionalKey(_String2fh6xdfve0ois),
  LastName: Schema.optionalKey(_String2fh6xdfve0ois),
  ContactType: Schema.optionalKey(ContactType),
  OrganizationName: Schema.optionalKey(_String2fh6xdfve0ois),
  AddressLine1: Schema.optionalKey(_String2fh6xdfve0ois),
  AddressLine2: Schema.optionalKey(_String2fh6xdfve0ois),
  City: Schema.optionalKey(_String2fh6xdfve0ois),
  State: Schema.optionalKey(_String2fh6xdfve0ois),
  CountryCode: Schema.optionalKey(CountryCode),
  ZipCode: Schema.optionalKey(_String2fh6xdfve0ois),
  PhoneNumber: Schema.optionalKey(_String20wtjmdxqadb6),
  Email: Schema.optionalKey(_String26v4c71i4lxbt),
  Fax: Schema.optionalKey(_String20wtjmdxqadb6),
  ExtraParams: Schema.optionalKey(Schema.Array(ExtraParam)),
}).annotate({ format: "password", identifier: "ContactDetail" });

export type _String2ot1essena5nm = string;

export const _String2ot1essena5nm = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(32768).annotate({
    expected: "a string with at most 32768 code points",
    identifier: "_String2ot1essena5nm",
  }),
);

export type DnssecKey = {
  readonly Algorithm?: number;
  readonly Flags?: number;
  readonly PublicKey?: _String2ot1essena5nm;
  readonly DigestType?: number;
  readonly Digest?: string;
  readonly KeyTag?: number;
  readonly Id?: string;
};

export const DnssecKey = Schema.Struct({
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
  PublicKey: Schema.optionalKey(_String2ot1essena5nm),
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
}).annotate({ identifier: "DnssecKey" });

export type _Error21tnr961ox0p9 = { readonly message?: string };

export const _Error21tnr961ox0p9 = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error21tnr961ox0p9" });

export type _Error2a0aeq9pjp3dh = { readonly message?: string };

export const _Error2a0aeq9pjp3dh = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2a0aeq9pjp3dh" });

export type OperationStatus =
  | "SUBMITTED"
  | "IN_PROGRESS"
  | "ERROR"
  | "SUCCESSFUL"
  | "FAILED";

export const OperationStatus = Schema.Literals([
  "SUBMITTED",
  "IN_PROGRESS",
  "ERROR",
  "SUCCESSFUL",
  "FAILED",
]).annotate({ identifier: "OperationStatus" });

export type OperationType =
  | "REGISTER_DOMAIN"
  | "DELETE_DOMAIN"
  | "TRANSFER_IN_DOMAIN"
  | "UPDATE_DOMAIN_CONTACT"
  | "UPDATE_NAMESERVER"
  | "CHANGE_PRIVACY_PROTECTION"
  | "DOMAIN_LOCK"
  | "ENABLE_AUTORENEW"
  | "DISABLE_AUTORENEW"
  | "ADD_DNSSEC"
  | "REMOVE_DNSSEC"
  | "EXPIRE_DOMAIN"
  | "TRANSFER_OUT_DOMAIN"
  | "CHANGE_DOMAIN_OWNER"
  | "RENEW_DOMAIN"
  | "PUSH_DOMAIN"
  | "INTERNAL_TRANSFER_OUT_DOMAIN"
  | "INTERNAL_TRANSFER_IN_DOMAIN"
  | "RELEASE_TO_GANDI"
  | "TRANSFER_ON_RENEW"
  | "RESTORE_DOMAIN";

export const OperationType = Schema.Literals([
  "REGISTER_DOMAIN",
  "DELETE_DOMAIN",
  "TRANSFER_IN_DOMAIN",
  "UPDATE_DOMAIN_CONTACT",
  "UPDATE_NAMESERVER",
  "CHANGE_PRIVACY_PROTECTION",
  "DOMAIN_LOCK",
  "ENABLE_AUTORENEW",
  "DISABLE_AUTORENEW",
  "ADD_DNSSEC",
  "REMOVE_DNSSEC",
  "EXPIRE_DOMAIN",
  "TRANSFER_OUT_DOMAIN",
  "CHANGE_DOMAIN_OWNER",
  "RENEW_DOMAIN",
  "PUSH_DOMAIN",
  "INTERNAL_TRANSFER_OUT_DOMAIN",
  "INTERNAL_TRANSFER_IN_DOMAIN",
  "RELEASE_TO_GANDI",
  "TRANSFER_ON_RENEW",
  "RESTORE_DOMAIN",
]).annotate({ identifier: "OperationType" });

export type StatusFlag =
  | "PENDING_ACCEPTANCE"
  | "PENDING_CUSTOMER_ACTION"
  | "PENDING_AUTHORIZATION"
  | "PENDING_PAYMENT_VERIFICATION"
  | "PENDING_SUPPORT_CASE";

export const StatusFlag = Schema.Literals([
  "PENDING_ACCEPTANCE",
  "PENDING_CUSTOMER_ACTION",
  "PENDING_AUTHORIZATION",
  "PENDING_PAYMENT_VERIFICATION",
  "PENDING_SUPPORT_CASE",
]).annotate({ identifier: "StatusFlag" });

export type _String242hv6h1vt20q = string;

export const _String242hv6h1vt20q = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
  .check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
      identifier: "_String242hv6h1vt20q",
    }),
  );

export type _Error2uzophptchbq8 = {
  readonly requestId?: string;
  readonly message?: string;
};

export const _Error2uzophptchbq8 = Schema.Struct({
  requestId: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2uzophptchbq8" });

export type _Error2qu4ozlnyjv56 = { readonly message?: string };

export const _Error2qu4ozlnyjv56 = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2qu4ozlnyjv56" });

export type _Error2w7e03uyq6fbg = { readonly message?: string };

export const _Error2w7e03uyq6fbg = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2w7e03uyq6fbg" });

export type GetDomainDetailRequest = {
  readonly DomainName: _String2gndawza14j3i;
};

export const GetDomainDetailRequest = Schema.Struct({
  DomainName: _String2gndawza14j3i,
});

export type GetDomainDetailResponse = {
  readonly DomainName?: _String2gndawza14j3i;
  readonly Nameservers?: globalThis.ReadonlyArray<Nameserver>;
  readonly AutoRenew?: boolean;
  readonly AdminContact?: ContactDetail;
  readonly RegistrantContact?: ContactDetail;
  readonly TechContact?: ContactDetail;
  readonly AdminPrivacy?: boolean;
  readonly RegistrantPrivacy?: boolean;
  readonly TechPrivacy?: boolean;
  readonly RegistrarName?: string;
  readonly WhoIsServer?: string;
  readonly RegistrarUrl?: string;
  readonly AbuseContactEmail?: _String26v4c71i4lxbt;
  readonly AbuseContactPhone?: _String20wtjmdxqadb6;
  readonly RegistryDomainId?: string;
  readonly CreationDate?: number;
  readonly UpdatedDate?: number;
  readonly ExpirationDate?: number;
  readonly Reseller?: string;
  readonly DnsSec?: string;
  readonly StatusList?: globalThis.ReadonlyArray<string>;
  readonly DnssecKeys?: globalThis.ReadonlyArray<DnssecKey>;
  readonly BillingContact?: ContactDetail;
  readonly BillingPrivacy?: boolean;
};

export const GetDomainDetailResponse = Schema.Struct({
  DomainName: Schema.optionalKey(_String2gndawza14j3i),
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
  AbuseContactEmail: Schema.optionalKey(_String26v4c71i4lxbt),
  AbuseContactPhone: Schema.optionalKey(_String20wtjmdxqadb6),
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
});

export type InvalidInput = _Error21tnr961ox0p9;

export const InvalidInput = _Error21tnr961ox0p9;

export type UnsupportedTLD = _Error2a0aeq9pjp3dh;

export const UnsupportedTLD = _Error2a0aeq9pjp3dh;

export type GetOperationDetailRequest = {
  readonly OperationId: _String2gndawza14j3i;
};

export const GetOperationDetailRequest = Schema.Struct({
  OperationId: _String2gndawza14j3i,
});

export type GetOperationDetailResponse = {
  readonly OperationId?: _String2gndawza14j3i;
  readonly Status?: OperationStatus;
  readonly Message?: string;
  readonly DomainName?: _String2gndawza14j3i;
  readonly Type?: OperationType;
  readonly SubmittedDate?: number;
  readonly LastUpdatedDate?: number;
  readonly StatusFlag?: StatusFlag;
};

export const GetOperationDetailResponse = Schema.Struct({
  OperationId: Schema.optionalKey(_String2gndawza14j3i),
  Status: Schema.optionalKey(OperationStatus),
  Message: Schema.optionalKey(Schema.String),
  DomainName: Schema.optionalKey(_String2gndawza14j3i),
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
});

export type UpdateDomainNameserversRequest = {
  readonly DomainName: _String2gndawza14j3i;
  readonly FIAuthKey?: _String242hv6h1vt20q;
  readonly Nameservers: globalThis.ReadonlyArray<Nameserver>;
};

export const UpdateDomainNameserversRequest = Schema.Struct({
  DomainName: _String2gndawza14j3i,
  FIAuthKey: Schema.optionalKey(_String242hv6h1vt20q),
  Nameservers: Schema.Array(Nameserver),
});

export type UpdateDomainNameserversResponse = {
  readonly OperationId?: _String2gndawza14j3i;
};

export const UpdateDomainNameserversResponse = Schema.Struct({
  OperationId: Schema.optionalKey(_String2gndawza14j3i),
});

export type DuplicateRequest = _Error2uzophptchbq8;

export const DuplicateRequest = _Error2uzophptchbq8;

export type OperationLimitExceeded = _Error2qu4ozlnyjv56;

export const OperationLimitExceeded = _Error2qu4ozlnyjv56;

export type TLDRulesViolation = _Error2w7e03uyq6fbg;

export const TLDRulesViolation = _Error2w7e03uyq6fbg;
