// Generated from the native AWS SDK schemas. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(|[A-Za-z]{2,3})$", "u"),
);

const DomainName = Schema.String.check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "DomainName",
  }),
);

const LangCode = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^(|[A-Za-z]{2,3})$",
    identifier: "LangCode",
  }),
);

const ContactName = Schema.String.annotate({ format: "password" }).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ContactName",
  }),
);

const ContactType = Schema.Literals([
  "PERSON",
  "COMPANY",
  "ASSOCIATION",
  "PUBLIC_BODY",
  "RESELLER",
]).annotate({ identifier: "ContactType" });

const AddressLine = Schema.String.annotate({ format: "password" }).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "AddressLine",
  }),
);

const City = Schema.String.annotate({ format: "password" }).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "City",
  }),
);

const State = Schema.String.annotate({ format: "password" }).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "State",
  }),
);

const CountryCode = Schema.Literals([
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

const ZipCode = Schema.String.annotate({ format: "password" }).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ZipCode",
  }),
);

const ContactNumber = Schema.String.annotate({ format: "password" }).check(
  Schema.isMaxCodePoints(30).annotate({
    expected: "a string with at most 30 code points",
    identifier: "ContactNumber",
  }),
);

const Email = Schema.String.annotate({ format: "password" }).check(
  Schema.isMaxCodePoints(254).annotate({
    expected: "a string with at most 254 code points",
    identifier: "Email",
  }),
);

const ExtraParamName = Schema.Literals([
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

const ExtraParamValue = Schema.String.annotate({ format: "password" }).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "ExtraParamValue",
  }),
);

const ExtraParam = Schema.Struct({
  Name: ExtraParamName,
  Value: ExtraParamValue,
}).annotate({ identifier: "ExtraParam" });

const ContactDetail = Schema.Struct({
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
}).annotate({ format: "password", identifier: "ContactDetail" });

const Currency = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(3).annotate({
    expected: "a string with at most 3 code points",
    identifier: "Currency",
  }),
);

const Consent = Schema.Struct({
  MaxPrice: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2000000000),
  ),
  Currency: Currency,
}).annotate({ identifier: "Consent" });

const ResourceInputProperties = Schema.Struct({
  DomainName: DomainName,
  IdnLangCode: Schema.optionalKey(LangCode),
  DurationInYears: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  ),
  AutoRenew: Schema.Boolean,
  AdminContact: ContactDetail,
  RegistrantContact: ContactDetail,
  TechContact: ContactDetail,
  PrivacyProtectAdminContact: Schema.optionalKey(Schema.Boolean),
  PrivacyProtectRegistrantContact: Schema.optionalKey(Schema.Boolean),
  PrivacyProtectTechContact: Schema.optionalKey(Schema.Boolean),
  BillingContact: Schema.optionalKey(ContactDetail),
  PrivacyProtectBillingContact: Schema.optionalKey(Schema.Boolean),
  Consent: Consent,
  ExpectedAccountId: Schema.String,
  Authorization: Schema.Literal("register-domain"),
});

const OperationId = Schema.String.check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "OperationId",
  }),
);

export type AWSRegisteredDomainProps =
  typeof AWSRegisteredDomainPropsSchema.Type;

export const AWSRegisteredDomainResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53domains",
    resource: "registereddomain",
    operation: "create",
    stateSecretOutputKeys: ["AccountId"],
    stateSecretInputKeys: [
      "ExpectedAccountId",
      "AdminContact",
      "RegistrantContact",
      "TechContact",
      "BillingContact",
    ],
    primaryIdentifier: ["/properties/AccountId", "/properties/DomainName"],
  });

export const AWSRegisteredDomainPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRegisteredDomainResourceSchema,
);

export type AWSRegisteredDomainOutputs =
  typeof AWSRegisteredDomainOutputsSchema.Type;

export const AWSRegisteredDomainOutputsSchema = Schema.Struct({
  OperationId: OperationId,
  AccountId: Schema.String,
  DomainName: DomainName,
});

export type AWSRegisteredDomainRequest =
  typeof AWSRegisteredDomainRequestSchema.Type;

export const AWSRegisteredDomainRequestSchema = ResourceInputProperties;

/**
 * The AWSRegisteredDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRegisteredDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53domains"),
  resource: Schema.tag("registereddomain"),
});

/**
 * The AWSRegisteredDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRegisteredDomainResource<
  Props = AWSRegisteredDomainProps,
> extends ResourceDeclaration<
  typeof AWSRegisteredDomainResourceTypeSchema.Type,
  Props
> {
  /**
   * The OperationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OperationId() {
    return this.readOutput(
      "OperationId",
      AWSRegisteredDomainOutputsSchema.fields.OperationId,
    );
  }
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      AWSRegisteredDomainOutputsSchema.fields.AccountId,
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSRegisteredDomainOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRegisteredDomainOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRegisteredDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRegisteredDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRegisteredDomainDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRegisteredDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegisteredDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRegisteredDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRegisteredDomainResource(fields);
}

/**
 * The AWSRegisteredDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRegisteredDomain = Effect.fn("AWSRegisteredDomain")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRegisteredDomainProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRegisteredDomainPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRegisteredDomainResourceTypeSchema,
      {
        propsSchema: AWSRegisteredDomainPropsSchema,
        requestSchema: AWSRegisteredDomainRequestSchema,
        outputsSchema: AWSRegisteredDomainOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRegisteredDomainResource =
      createAWSRegisteredDomainDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
