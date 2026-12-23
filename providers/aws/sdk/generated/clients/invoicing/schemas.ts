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
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?! )[\\p{L}\\p{N}\\p{Z}\\-_]*(?<! )$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:invoicing::[0-9]{12}:procurement-portal-preference\\/[-a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:(invoicing)::[0-9]{12}:[-a-zA-Z0-9/:_]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

export const AccountIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern.annotate({ identifier: "AccountIdString" }),
  ),
);

export type AccountIdString = typeof AccountIdString.Type;

export const BasicString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "BasicString" }),
  ),
);

export type BasicString = typeof BasicString.Type;

export const InvoiceUnitArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "InvoiceUnitArnString" }),
  ),
);

export type InvoiceUnitArnString = typeof InvoiceUnitArnString.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("nonMemberPresent"),
    Literal("maxAccountsExceeded"),
    Literal("maxInvoiceUnitsExceeded"),
    Literal("duplicateInvoiceUnit"),
    Literal("mutualExclusionError"),
    Literal("accountMembershipError"),
    Literal("taxSettingsError"),
    Literal("expiredNextToken"),
    Literal("invalidNextToken"),
    Literal("invalidInput"),
    Literal("fieldValidationFailed"),
    Literal("cannotParse"),
    Literal("unknownOperation"),
    Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const InvoiceUnitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_4.annotate({ identifier: "InvoiceUnitName" }),
  ),
);

export type InvoiceUnitName = typeof InvoiceUnitName.Type;

export const DescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(500),
    schemaPattern_5.annotate({ identifier: "DescriptionString" }),
  ),
);

export type DescriptionString = typeof DescriptionString.Type;

export const BasicStringWithoutSpace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_6.annotate({ identifier: "BasicStringWithoutSpace" }),
  ),
);

export type BasicStringWithoutSpace = typeof BasicStringWithoutSpace.Type;

export const ProcurementPortalName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SAP_BUSINESS_NETWORK"),
    Literal("COUPA"),
    Literal("JAGGAER"),
    Literal("ZIP"),
    Literal("CUSTOM"),
  ]).annotate({ identifier: "ProcurementPortalName" }),
);

export type ProcurementPortalName = typeof ProcurementPortalName.Type;

export const BuyerDomain = /* @__PURE__ */ initializeSchema(() =>
  Literal("NetworkID").annotate({ identifier: "BuyerDomain" }),
);

export type BuyerDomain = typeof BuyerDomain.Type;

export const EmailString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_7.annotate({ identifier: "EmailString" }),
  ),
);

export type EmailString = typeof EmailString.Type;

export const SupplierDomain = /* @__PURE__ */ initializeSchema(() =>
  Literal("NetworkID").annotate({ identifier: "SupplierDomain" }),
);

export type SupplierDomain = typeof SupplierDomain.Type;

export const SensitiveBasicStringWithoutSpace =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(1024),
      schemaPattern_6.annotate({
        identifier: "SensitiveBasicStringWithoutSpace",
      }),
    ),
  );

export type SensitiveBasicStringWithoutSpace =
  typeof SensitiveBasicStringWithoutSpace.Type;

export const ProcurementPortalPreferenceArnString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_8.annotate({
        identifier: "ProcurementPortalPreferenceArnString",
      }),
    ),
  );

export type ProcurementPortalPreferenceArnString =
  typeof ProcurementPortalPreferenceArnString.Type;

export const EinvoiceIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_6.annotate({ identifier: "EinvoiceIdString" }),
  ),
);

export type EinvoiceIdString = typeof EinvoiceIdString.Type;

export const DocumentFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("UBL_2_1"), Literal("CXML_1_2")]).annotate({
    identifier: "DocumentFormat",
  }),
);

export type DocumentFormat = typeof DocumentFormat.Type;

export const DocumentContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(10485760).annotate({ identifier: "DocumentContent" }),
  ),
);

export type DocumentContent = typeof DocumentContent.Type;

export const StringWithoutNewLine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_9.annotate({ identifier: "StringWithoutNewLine" }),
  ),
);

export type StringWithoutNewLine = typeof StringWithoutNewLine.Type;

export const NextTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_5.annotate({ identifier: "NextTokenString" }),
  ),
);

export type NextTokenString = typeof NextTokenString.Type;

export const ProcurementPortalIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "ProcurementPortalIdString" }),
  ),
);

export type ProcurementPortalIdString = typeof ProcurementPortalIdString.Type;

export const TagrisArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "TagrisArn" }),
  ),
);

export type TagrisArn = typeof TagrisArn.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof ResourceTagKey.Type;

export const ProcurementPortalPreferenceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PENDING_VERIFICATION"),
      Literal("VALIDATED"),
      Literal("TEST_INITIALIZED"),
      Literal("TEST_INITIALIZATION_FAILED"),
      Literal("TEST_FAILED"),
      Literal("ACTIVE"),
      Literal("SUSPENDED"),
    ]).annotate({ identifier: "ProcurementPortalPreferenceStatus" }),
  );

export type ProcurementPortalPreferenceStatus =
  typeof ProcurementPortalPreferenceStatus.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof ResourceTagValue.Type;

export const EinvoiceDeliveryDocumentType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("AWS_CLOUD_INVOICE"),
      Literal("AWS_CLOUD_CREDIT_MEMO"),
      Literal("AWS_MARKETPLACE_INVOICE"),
      Literal("AWS_MARKETPLACE_CREDIT_MEMO"),
      Literal("AWS_REQUEST_FOR_PAYMENT"),
    ]).annotate({ identifier: "EinvoiceDeliveryDocumentType" }),
);

export type EinvoiceDeliveryDocumentType =
  typeof EinvoiceDeliveryDocumentType.Type;

export const EinvoiceDeliveryAttachmentType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("INVOICE_PDF"), Literal("RFP_PDF")]).annotate({
      identifier: "EinvoiceDeliveryAttachmentType",
    }),
);

export type EinvoiceDeliveryAttachmentType =
  typeof EinvoiceDeliveryAttachmentType.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CXML"), Literal("UBL")]).annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const ConnectionTestingMethod = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROD_ENV_DOLLAR_TEST"),
    Literal("TEST_ENV_REPLAY_TEST"),
  ]).annotate({ identifier: "ConnectionTestingMethod" }),
);

export type ConnectionTestingMethod = typeof ConnectionTestingMethod.Type;

export const ListInvoiceSummariesResourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ACCOUNT_ID"), Literal("INVOICE_ID")]).annotate({
      identifier: "ListInvoiceSummariesResourceType",
    }),
  );

export type ListInvoiceSummariesResourceType =
  typeof ListInvoiceSummariesResourceType.Type;

export const DateInterval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DateInterval" }),
);

export type DateInterval = typeof DateInterval.Type;

export const BillingPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Month: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(12).annotate({
        expected: "a value less than or equal to 12",
      }),
    ),
    Year: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(2005).annotate({
        expected: "a value greater than or equal to 2005",
      }),
      isLessThanOrEqualTo(2050).annotate({
        expected: "a value less than or equal to 2050",
      }),
    ),
  }).annotate({ identifier: "BillingPeriod" }),
);

export type BillingPeriod = typeof BillingPeriod.Type;

export const ReceiverRole = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELLER"), Literal("RESELLER"), Literal("BUYER")]).annotate({
    identifier: "ReceiverRole",
  }),
);

export type ReceiverRole = typeof ReceiverRole.Type;

export const InvoiceFrequency = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ONE_TIME"), Literal("RECURRING")]).annotate({
    identifier: "InvoiceFrequency",
  }),
);

export type InvoiceFrequency = typeof InvoiceFrequency.Type;

export const BillType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ANNIVERSARY"),
    Literal("PURCHASE"),
    Literal("REFUND"),
  ]).annotate({ identifier: "BillType" }),
);

export type BillType = typeof BillType.Type;

export const InvoiceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INVOICE"),
    Literal("CREDIT_MEMO"),
    Literal("PAYMENT_RECEIPT"),
    Literal("SETTLEMENT_STATEMENT"),
    Literal("SETTLEMENT_STATEMENT_CREDIT"),
  ]).annotate({ identifier: "InvoiceType" }),
);

export type InvoiceType = typeof InvoiceType.Type;

export const EinvoiceDeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DELIVERED"), Literal("NOT_DELIVERED")]).annotate({
    identifier: "EinvoiceDeliveryStatus",
  }),
);

export type EinvoiceDeliveryStatus = typeof EinvoiceDeliveryStatus.Type;

export const TaxAuthorityStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ISSUED"), Literal("CANCELLED")]).annotate({
    identifier: "TaxAuthorityStatus",
  }),
);

export type TaxAuthorityStatus = typeof TaxAuthorityStatus.Type;

export const SupplierIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "SupplierIdString" }),
  ),
);

export type SupplierIdString = typeof SupplierIdString.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(2),
    schemaPattern_11.annotate({ identifier: "CountryCode" }),
  ),
);

export type CountryCode = typeof CountryCode.Type;

export const ProcurementPortalEnv = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PROD"), Literal("TEST")]).annotate({
    identifier: "ProcurementPortalEnv",
  }),
);

export type ProcurementPortalEnv = typeof ProcurementPortalEnv.Type;

export const PurchaseOrderDataSourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ASSOCIATED_PURCHASE_ORDER_REQUIRED"),
      Literal("PURCHASE_ORDER_NOT_REQUIRED"),
    ]).annotate({ identifier: "PurchaseOrderDataSourceType" }),
);

export type PurchaseOrderDataSourceType =
  typeof PurchaseOrderDataSourceType.Type;

export const SupplementalDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GOVERNMENT_INVOICE"),
    Literal("TAX_E_INVOICE"),
    Literal("PAYMENT_RECEIPT"),
    Literal("SUPPLEMENT"),
  ]).annotate({ identifier: "SupplementalDocumentType" }),
);

export type SupplementalDocumentType = typeof SupplementalDocumentType.Type;

export const BillingEntity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS"), Literal("AWS_MARKETPLACE")]).annotate({
    identifier: "BillingEntity",
  }),
);

export type BillingEntity = typeof BillingEntity.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(3).annotate({ identifier: "CurrencyCode" }),
  ),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const BatchGetInvoiceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountIds: Schema_Array(AccountIdString).check(
        isMinLength(1),
        isMaxLength(1000),
      ),
    }),
);

export type BatchGetInvoiceProfileRequest =
  typeof BatchGetInvoiceProfileRequest.Type;

export const InvoiceUnitRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LinkedAccounts: optionalKey(
      Schema_Array(AccountIdString).check(isMinLength(0), isMaxLength(1000)),
    ),
    BillSourceAccounts: optionalKey(
      Schema_Array(AccountIdString).check(isMinLength(0), isMaxLength(1000)),
    ),
  }).annotate({ identifier: "InvoiceUnitRule" }),
);

export type InvoiceUnitRule = typeof InvoiceUnitRule.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(BasicString),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    retryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    message: optionalKey(BasicString),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: BasicString,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(BasicString),
    resourceId: optionalKey(BasicString),
    resourceType: optionalKey(BasicString),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: BasicString,
    message: BasicString,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ReceiverAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddressLine1: optionalKey(BasicString),
    AddressLine2: optionalKey(BasicString),
    AddressLine3: optionalKey(BasicString),
    DistrictOrCounty: optionalKey(BasicString),
    City: optionalKey(BasicString),
    StateOrRegion: optionalKey(BasicString),
    CountryCode: optionalKey(BasicString),
    CompanyName: optionalKey(BasicString),
    PostalCode: optionalKey(BasicString),
  }).annotate({ identifier: "ReceiverAddress", format: "password" }),
);

export type ReceiverAddress = typeof ReceiverAddress.Type;

export const CurrencyExchangeDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceCurrencyCode: optionalKey(BasicString),
    TargetCurrencyCode: optionalKey(BasicString),
    Rate: optionalKey(BasicString),
  }).annotate({ identifier: "CurrencyExchangeDetails" }),
);

export type CurrencyExchangeDetails = typeof CurrencyExchangeDetails.Type;

export const DiscountsBreakdownAmount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(BasicString),
    Amount: optionalKey(BasicString),
    Rate: optionalKey(BasicString),
  }).annotate({ identifier: "DiscountsBreakdownAmount" }),
);

export type DiscountsBreakdownAmount = typeof DiscountsBreakdownAmount.Type;

export const TaxesBreakdownAmount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(BasicString),
    Amount: optionalKey(BasicString),
    Rate: optionalKey(BasicString),
  }).annotate({ identifier: "TaxesBreakdownAmount" }),
);

export type TaxesBreakdownAmount = typeof TaxesBreakdownAmount.Type;

export const FeesBreakdownAmount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(BasicString),
    Amount: optionalKey(BasicString),
    Rate: optionalKey(BasicString),
  }).annotate({ identifier: "FeesBreakdownAmount" }),
);

export type FeesBreakdownAmount = typeof FeesBreakdownAmount.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(BasicString),
    resourceName: optionalKey(InvoiceUnitArnString),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateInvoiceUnitResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceUnitArn: optionalKey(InvoiceUnitArnString),
  }),
);

export type CreateInvoiceUnitResponse = typeof CreateInvoiceUnitResponse.Type;

export const DeleteInvoiceUnitResponse = CreateInvoiceUnitResponse;

export type DeleteInvoiceUnitResponse = typeof DeleteInvoiceUnitResponse.Type;

export const GetInvoiceUnitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceUnitArn: InvoiceUnitArnString,
    AsOf: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetInvoiceUnitRequest = typeof GetInvoiceUnitRequest.Type;

export const UpdateInvoiceUnitResponse = CreateInvoiceUnitResponse;

export type UpdateInvoiceUnitResponse = typeof UpdateInvoiceUnitResponse.Type;

export const Filters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Names: optionalKey(Schema_Array(InvoiceUnitName)),
    InvoiceReceivers: optionalKey(
      Schema_Array(AccountIdString).check(isMinLength(1), isMaxLength(1000)),
    ),
    Accounts: optionalKey(
      Schema_Array(AccountIdString).check(isMinLength(1), isMaxLength(1000)),
    ),
    BillSourceAccounts: optionalKey(
      Schema_Array(AccountIdString).check(isMinLength(1), isMaxLength(1000)),
    ),
  }).annotate({ identifier: "Filters" }),
);

export type Filters = typeof Filters.Type;

export const DeleteInvoiceUnitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceUnitArn: InvoiceUnitArnString,
    ClientToken: optionalKey(BasicStringWithoutSpace),
  }),
);

export type DeleteInvoiceUnitRequest = typeof DeleteInvoiceUnitRequest.Type;

export const ListProcurementPortalPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(BasicStringWithoutSpace),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListProcurementPortalPreferencesRequest =
  typeof ListProcurementPortalPreferencesRequest.Type;

export const ListProcurementPortalsRequest =
  ListProcurementPortalPreferencesRequest;

export type ListProcurementPortalsRequest =
  typeof ListProcurementPortalsRequest.Type;

export const ProcurementPortalPreferenceSelector =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InvoiceUnitArns: optionalKey(
        Schema_Array(InvoiceUnitArnString).check(
          isMinLength(0),
          isMaxLength(500),
        ),
      ),
      SellerOfRecords: optionalKey(
        Schema_Array(BasicStringWithoutSpace).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "ProcurementPortalPreferenceSelector" }),
  );

export type ProcurementPortalPreferenceSelector =
  typeof ProcurementPortalPreferenceSelector.Type;

export const MarketplacePunchOutPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApprovalRequestRedirectUrl: optionalKey(BasicStringWithoutSpace),
    }).annotate({ identifier: "MarketplacePunchOutPreference" }),
);

export type MarketplacePunchOutPreference =
  typeof MarketplacePunchOutPreference.Type;

export const Contact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(BasicString),
    Email: optionalKey(EmailString),
  }).annotate({ identifier: "Contact", format: "password" }),
);

export type Contact = typeof Contact.Type;

export const TestEnvPreferenceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BuyerDomain: BuyerDomain,
    BuyerIdentifier: BasicStringWithoutSpace,
    SupplierDomain: SupplierDomain,
    SupplierIdentifier: BasicStringWithoutSpace,
    ProcurementPortalSharedSecret: optionalKey(BasicStringWithoutSpace),
    ProcurementPortalInstanceEndpoint: optionalKey(BasicStringWithoutSpace),
    EinvoiceDeliveryEmail: optionalKey(EmailString),
  }).annotate({ identifier: "TestEnvPreferenceInput" }),
);

export type TestEnvPreferenceInput = typeof TestEnvPreferenceInput.Type;

export const TestEnvPreference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BuyerDomain: BuyerDomain,
    BuyerIdentifier: BasicStringWithoutSpace,
    SupplierDomain: SupplierDomain,
    SupplierIdentifier: BasicStringWithoutSpace,
    ProcurementPortalSharedSecret: optionalKey(BasicStringWithoutSpace),
    ProcurementPortalInstanceEndpoint: optionalKey(BasicStringWithoutSpace),
    PurchaseOrderRetrievalEndpoint: optionalKey(BasicStringWithoutSpace),
    EinvoiceDeliveryEmail: optionalKey(EmailString),
  }).annotate({ identifier: "TestEnvPreference" }),
);

export type TestEnvPreference = typeof TestEnvPreference.Type;

export const CreateProcurementPortalPreferenceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
    }),
  );

export type CreateProcurementPortalPreferenceResponse =
  typeof CreateProcurementPortalPreferenceResponse.Type;

export const DeleteProcurementPortalPreferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      ClientToken: optionalKey(BasicStringWithoutSpace),
    }),
  );

export type DeleteProcurementPortalPreferenceRequest =
  typeof DeleteProcurementPortalPreferenceRequest.Type;

export const DeleteProcurementPortalPreferenceResponse =
  CreateProcurementPortalPreferenceResponse;

export type DeleteProcurementPortalPreferenceResponse =
  typeof DeleteProcurementPortalPreferenceResponse.Type;

export const GetProcurementPortalPreferenceRequest =
  CreateProcurementPortalPreferenceResponse;

export type GetProcurementPortalPreferenceRequest =
  typeof GetProcurementPortalPreferenceRequest.Type;

export const PutProcurementPortalPreferenceResponse =
  CreateProcurementPortalPreferenceResponse;

export type PutProcurementPortalPreferenceResponse =
  typeof PutProcurementPortalPreferenceResponse.Type;

export const SendProcurementPortalValidationRequest =
  DeleteProcurementPortalPreferenceRequest;

export type SendProcurementPortalValidationRequest =
  typeof SendProcurementPortalValidationRequest.Type;

export const SendProcurementPortalValidationResponse =
  CreateProcurementPortalPreferenceResponse;

export type SendProcurementPortalValidationResponse =
  typeof SendProcurementPortalValidationResponse.Type;

export const UpdateProcurementPortalPreferenceStatusResponse =
  CreateProcurementPortalPreferenceResponse;

export type UpdateProcurementPortalPreferenceStatusResponse =
  typeof UpdateProcurementPortalPreferenceStatusResponse.Type;

export const VerifyProcurementPortalValidationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      Code: BasicStringWithoutSpace,
      ClientToken: optionalKey(BasicStringWithoutSpace),
    }),
  );

export type VerifyProcurementPortalValidationRequest =
  typeof VerifyProcurementPortalValidationRequest.Type;

export const VerifyProcurementPortalValidationResponse =
  CreateProcurementPortalPreferenceResponse;

export type VerifyProcurementPortalValidationResponse =
  typeof VerifyProcurementPortalValidationResponse.Type;

export const GetEinvoiceDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EinvoiceId: EinvoiceIdString,
    DocumentFormat: DocumentFormat,
  }),
);

export type GetEinvoiceDocumentRequest = typeof GetEinvoiceDocumentRequest.Type;

export const GetEinvoiceDocumentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EinvoiceId: EinvoiceIdString,
      DocumentFormat: DocumentFormat,
      Document: DocumentContent,
    }),
);

export type GetEinvoiceDocumentResponse =
  typeof GetEinvoiceDocumentResponse.Type;

export const GetInvoicePDFRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceId: StringWithoutNewLine,
  }),
);

export type GetInvoicePDFRequest = typeof GetInvoicePDFRequest.Type;

export const ListProcurementPortalSuppliersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PortalIdentifier: ProcurementPortalIdString,
      NextToken: optionalKey(BasicStringWithoutSpace),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListProcurementPortalSuppliersRequest =
  typeof ListProcurementPortalSuppliersRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TagrisArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TagrisArn,
    ResourceTagKeys: Schema_Array(ResourceTagKey).check(
      isMinLength(0),
      isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateProcurementPortalPreferenceStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      EinvoiceDeliveryPreferenceStatus: optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      EinvoiceDeliveryPreferenceStatusReason: optionalKey(BasicString),
      PurchaseOrderRetrievalPreferenceStatus: optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      PurchaseOrderRetrievalPreferenceStatusReason: optionalKey(BasicString),
      ClientToken: optionalKey(BasicStringWithoutSpace),
    }),
  );

export type UpdateProcurementPortalPreferenceStatusRequest =
  typeof UpdateProcurementPortalPreferenceStatusRequest.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: ResourceTagKey,
    Value: ResourceTagValue,
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const InvoiceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentTypes: optionalKey(
      Schema_Array(EinvoiceDeliveryDocumentType).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    AttachmentTypes: optionalKey(Schema_Array(EinvoiceDeliveryAttachmentType)),
  }).annotate({ identifier: "InvoiceConfiguration" }),
);

export type InvoiceConfiguration = typeof InvoiceConfiguration.Type;

export const InvoiceSummariesSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: ListInvoiceSummariesResourceType,
    Value: StringWithoutNewLine,
  }).annotate({ identifier: "InvoiceSummariesSelector" }),
);

export type InvoiceSummariesSelector = typeof InvoiceSummariesSelector.Type;

export const InvoiceSummariesFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimeInterval: optionalKey(DateInterval),
    BillingPeriod: optionalKey(BillingPeriod),
    InvoicingEntity: optionalKey(BasicString),
    ReceiverRole: optionalKey(ReceiverRole),
  }).annotate({ identifier: "InvoiceSummariesFilter" }),
);

export type InvoiceSummariesFilter = typeof InvoiceSummariesFilter.Type;

export const ProcurementPortalSupplier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SupplierIdentifier: SupplierIdString,
    SellerOfRecord: optionalKey(BasicStringWithoutSpace),
    CountryCode: optionalKey(CountryCode),
    Environment: optionalKey(ProcurementPortalEnv),
  }).annotate({ identifier: "ProcurementPortalSupplier" }),
);

export type ProcurementPortalSupplier = typeof ProcurementPortalSupplier.Type;

export const PurchaseOrderDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EinvoiceDeliveryDocumentType: optionalKey(EinvoiceDeliveryDocumentType),
    PurchaseOrderDataSourceType: optionalKey(PurchaseOrderDataSourceType),
  }).annotate({ identifier: "PurchaseOrderDataSource" }),
);

export type PurchaseOrderDataSource = typeof PurchaseOrderDataSource.Type;

export const SupplementalDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentType: optionalKey(SupplementalDocumentType),
    DocumentId: optionalKey(StringWithoutNewLine),
    DocumentUrl: optionalKey(StringWithoutNewLine),
    DocumentUrlExpirationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SupplementalDocument" }),
);

export type SupplementalDocument = typeof SupplementalDocument.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoicingEntity: optionalKey(BasicString),
    BillingEntity: optionalKey(BillingEntity),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const GetInvoiceUnitResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceUnitArn: optionalKey(InvoiceUnitArnString),
    InvoiceReceiver: optionalKey(AccountIdString),
    Name: optionalKey(InvoiceUnitName),
    Description: optionalKey(DescriptionString),
    TaxInheritanceDisabled: optionalKey(Schema_Boolean),
    Rule: optionalKey(InvoiceUnitRule),
    LastModified: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetInvoiceUnitResponse = typeof GetInvoiceUnitResponse.Type;

export const UpdateInvoiceUnitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceUnitArn: InvoiceUnitArnString,
    Description: optionalKey(DescriptionString),
    TaxInheritanceDisabled: optionalKey(Schema_Boolean),
    Rule: optionalKey(InvoiceUnitRule),
    ClientToken: optionalKey(BasicStringWithoutSpace),
  }),
);

export type UpdateInvoiceUnitRequest = typeof UpdateInvoiceUnitRequest.Type;

export const InvoiceUnit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceUnitArn: optionalKey(InvoiceUnitArnString),
    InvoiceReceiver: optionalKey(AccountIdString),
    Name: optionalKey(InvoiceUnitName),
    Description: optionalKey(DescriptionString),
    TaxInheritanceDisabled: optionalKey(Schema_Boolean),
    Rule: optionalKey(InvoiceUnitRule),
    LastModified: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InvoiceUnit" }),
);

export type InvoiceUnit = typeof InvoiceUnit.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(BasicString),
    resourceName: optionalKey(InvoiceUnitArnString),
    reason: optionalKey(ValidationExceptionReason),
    fieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const InvoiceProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(AccountIdString),
    ReceiverName: optionalKey(BasicStringWithoutSpace),
    ReceiverAddress: optionalKey(ReceiverAddress),
    ReceiverEmail: optionalKey(SensitiveBasicStringWithoutSpace),
    Issuer: optionalKey(BasicStringWithoutSpace),
    TaxRegistrationNumber: optionalKey(SensitiveBasicStringWithoutSpace),
  }).annotate({ identifier: "InvoiceProfile" }),
);

export type InvoiceProfile = typeof InvoiceProfile.Type;

export const DiscountsBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Breakdown: optionalKey(Schema_Array(DiscountsBreakdownAmount)),
    TotalAmount: optionalKey(BasicString),
  }).annotate({ identifier: "DiscountsBreakdown" }),
);

export type DiscountsBreakdown = typeof DiscountsBreakdown.Type;

export const TaxesBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Breakdown: optionalKey(Schema_Array(TaxesBreakdownAmount)),
    TotalAmount: optionalKey(BasicString),
  }).annotate({ identifier: "TaxesBreakdown" }),
);

export type TaxesBreakdown = typeof TaxesBreakdown.Type;

export const FeesBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Breakdown: optionalKey(Schema_Array(FeesBreakdownAmount)),
    TotalAmount: optionalKey(BasicString),
  }).annotate({ identifier: "FeesBreakdown" }),
);

export type FeesBreakdown = typeof FeesBreakdown.Type;

export const ListInvoiceUnitsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Filters),
    NextToken: optionalKey(NextTokenString),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 500 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    AsOf: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ListInvoiceUnitsRequest = typeof ListInvoiceUnitsRequest.Type;

export const ProcurementPortalPreferenceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsAccountId: AccountIdString,
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      ProcurementPortalName: ProcurementPortalName,
      BuyerDomain: BuyerDomain,
      BuyerIdentifier: BasicStringWithoutSpace,
      SupplierDomain: SupplierDomain,
      SupplierIdentifier: BasicStringWithoutSpace,
      Selector: optionalKey(ProcurementPortalPreferenceSelector),
      EinvoiceDeliveryEnabled: Schema_Boolean,
      PurchaseOrderRetrievalEnabled: Schema_Boolean,
      MarketplacePunchOutEnabled: optionalKey(Schema_Boolean),
      EinvoiceDeliveryPreferenceStatus: optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      EinvoiceDeliveryPreferenceStatusReason: optionalKey(BasicString),
      PurchaseOrderRetrievalPreferenceStatus: optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      PurchaseOrderRetrievalPreferenceStatusReason: optionalKey(BasicString),
      Version: Schema_Number.annotate({ format: "int64" }).check(isInt()),
      CreateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ProcurementPortalPreferenceSummary" }),
  );

export type ProcurementPortalPreferenceSummary =
  typeof ProcurementPortalPreferenceSummary.Type;

export const CreateInvoiceUnitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: InvoiceUnitName,
    InvoiceReceiver: AccountIdString,
    Description: optionalKey(DescriptionString),
    TaxInheritanceDisabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Rule: InvoiceUnitRule,
    ResourceTags: optionalKey(
      Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
    ),
    ClientToken: optionalKey(BasicStringWithoutSpace),
  }),
);

export type CreateInvoiceUnitRequest = typeof CreateInvoiceUnitRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceTags: optionalKey(
        Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TagrisArn,
    ResourceTags: Schema_Array(ResourceTag).check(
      isMinLength(0),
      isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const FeatureConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceConfiguration: optionalKey(InvoiceConfiguration),
  }).annotate({ identifier: "FeatureConfigurations" }),
);

export type FeatureConfigurations = typeof FeatureConfigurations.Type;

export const ListInvoiceSummariesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Selector: InvoiceSummariesSelector,
      Filter: optionalKey(InvoiceSummariesFilter),
      NextToken: optionalKey(NextTokenString),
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
    }),
);

export type ListInvoiceSummariesRequest =
  typeof ListInvoiceSummariesRequest.Type;

export const ListProcurementPortalSuppliersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcurementPortalSuppliers: Schema_Array(ProcurementPortalSupplier),
      NextToken: optionalKey(BasicStringWithoutSpace),
    }),
  );

export type ListProcurementPortalSuppliersResponse =
  typeof ListProcurementPortalSuppliersResponse.Type;

export const EinvoiceDeliveryPreference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EinvoiceDeliveryDocumentTypes: Schema_Array(
      EinvoiceDeliveryDocumentType,
    ).check(isMinLength(0), isMaxLength(10)),
    EinvoiceDeliveryAttachmentTypes: optionalKey(
      Schema_Array(EinvoiceDeliveryAttachmentType),
    ),
    Protocol: Protocol,
    PurchaseOrderDataSources: Schema_Array(PurchaseOrderDataSource),
    ConnectionTestingMethod: ConnectionTestingMethod,
    EinvoiceDeliveryActivationDate: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
  }).annotate({ identifier: "EinvoiceDeliveryPreference" }),
);

export type EinvoiceDeliveryPreference = typeof EinvoiceDeliveryPreference.Type;

export const InvoicePDF = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceId: optionalKey(StringWithoutNewLine),
    DocumentUrl: optionalKey(StringWithoutNewLine),
    DocumentUrlExpirationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SupplementalDocuments: optionalKey(Schema_Array(SupplementalDocument)),
  }).annotate({ identifier: "InvoicePDF" }),
);

export type InvoicePDF = typeof InvoicePDF.Type;

export const ListInvoiceUnitsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoiceUnits: optionalKey(Schema_Array(InvoiceUnit)),
    NextToken: optionalKey(NextTokenString),
  }),
);

export type ListInvoiceUnitsResponse = typeof ListInvoiceUnitsResponse.Type;

export const BatchGetInvoiceProfileResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Profiles: optionalKey(Schema_Array(InvoiceProfile)),
    }),
);

export type BatchGetInvoiceProfileResponse =
  typeof BatchGetInvoiceProfileResponse.Type;

export const AmountBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubTotalAmount: optionalKey(BasicString),
    Discounts: optionalKey(DiscountsBreakdown),
    Taxes: optionalKey(TaxesBreakdown),
    Fees: optionalKey(FeesBreakdown),
  }).annotate({ identifier: "AmountBreakdown" }),
);

export type AmountBreakdown = typeof AmountBreakdown.Type;

export const ListProcurementPortalPreferencesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcurementPortalPreferences: optionalKey(
        Schema_Array(ProcurementPortalPreferenceSummary),
      ),
      NextToken: optionalKey(BasicStringWithoutSpace),
    }),
  );

export type ListProcurementPortalPreferencesResponse =
  typeof ListProcurementPortalPreferencesResponse.Type;

export const ProcurementPortal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PortalIdentifier: ProcurementPortalIdString,
    PortalName: ProcurementPortalName,
    PortalDisplayName: optionalKey(BasicString),
    DefaultFeatureConfigurations: optionalKey(FeatureConfigurations),
  }).annotate({ identifier: "ProcurementPortal" }),
);

export type ProcurementPortal = typeof ProcurementPortal.Type;

export const CreateProcurementPortalPreferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcurementPortalName: ProcurementPortalName,
      BuyerDomain: BuyerDomain,
      BuyerIdentifier: BasicStringWithoutSpace,
      EinvoiceDeliveryEmail: optionalKey(EmailString),
      SupplierDomain: SupplierDomain,
      SupplierIdentifier: BasicStringWithoutSpace,
      Selector: optionalKey(ProcurementPortalPreferenceSelector),
      ProcurementPortalSharedSecret: optionalKey(
        SensitiveBasicStringWithoutSpace,
      ),
      ProcurementPortalInstanceEndpoint: optionalKey(BasicStringWithoutSpace),
      TestEnvPreference: optionalKey(TestEnvPreferenceInput),
      EinvoiceDeliveryEnabled: Schema_Boolean,
      EinvoiceDeliveryPreference: optionalKey(EinvoiceDeliveryPreference),
      PurchaseOrderRetrievalEnabled: Schema_Boolean,
      MarketplacePunchOutEnabled: optionalKey(Schema_Boolean),
      MarketplacePunchOutPreference: optionalKey(MarketplacePunchOutPreference),
      Contacts: optionalKey(
        Schema_Array(Contact).check(isMinLength(0), isMaxLength(1)),
      ),
      ResourceTags: optionalKey(
        Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
      ),
      ClientToken: optionalKey(BasicStringWithoutSpace),
    }),
  );

export type CreateProcurementPortalPreferenceRequest =
  typeof CreateProcurementPortalPreferenceRequest.Type;

export const PutProcurementPortalPreferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      Selector: optionalKey(ProcurementPortalPreferenceSelector),
      ProcurementPortalSharedSecret: optionalKey(
        SensitiveBasicStringWithoutSpace,
      ),
      ProcurementPortalInstanceEndpoint: optionalKey(BasicStringWithoutSpace),
      TestEnvPreference: optionalKey(TestEnvPreferenceInput),
      EinvoiceDeliveryEnabled: Schema_Boolean,
      EinvoiceDeliveryPreference: optionalKey(EinvoiceDeliveryPreference),
      PurchaseOrderRetrievalEnabled: Schema_Boolean,
      MarketplacePunchOutEnabled: optionalKey(Schema_Boolean),
      MarketplacePunchOutPreference: optionalKey(MarketplacePunchOutPreference),
      Contacts: optionalKey(
        Schema_Array(Contact).check(isMinLength(0), isMaxLength(1)),
      ),
      ClientToken: optionalKey(BasicStringWithoutSpace),
    }),
  );

export type PutProcurementPortalPreferenceRequest =
  typeof PutProcurementPortalPreferenceRequest.Type;

export const ProcurementPortalPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsAccountId: AccountIdString,
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      ProcurementPortalName: ProcurementPortalName,
      BuyerDomain: BuyerDomain,
      BuyerIdentifier: BasicStringWithoutSpace,
      EinvoiceDeliveryEmail: optionalKey(EmailString),
      SupplierDomain: SupplierDomain,
      SupplierIdentifier: BasicStringWithoutSpace,
      Selector: optionalKey(ProcurementPortalPreferenceSelector),
      ProcurementPortalSharedSecret: optionalKey(BasicStringWithoutSpace),
      ProcurementPortalInstanceEndpoint: optionalKey(BasicStringWithoutSpace),
      PurchaseOrderRetrievalEndpoint: optionalKey(BasicStringWithoutSpace),
      TestEnvPreference: optionalKey(TestEnvPreference),
      EinvoiceDeliveryEnabled: Schema_Boolean,
      EinvoiceDeliveryPreference: optionalKey(EinvoiceDeliveryPreference),
      PurchaseOrderRetrievalEnabled: Schema_Boolean,
      MarketplacePunchOutEnabled: optionalKey(Schema_Boolean),
      MarketplacePunchOutPreference: optionalKey(MarketplacePunchOutPreference),
      Contacts: optionalKey(
        Schema_Array(Contact).check(isMinLength(0), isMaxLength(1)),
      ),
      EinvoiceDeliveryPreferenceStatus: optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      EinvoiceDeliveryPreferenceStatusReason: optionalKey(BasicString),
      PurchaseOrderRetrievalPreferenceStatus: optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      PurchaseOrderRetrievalPreferenceStatusReason: optionalKey(BasicString),
      Version: Schema_Number.annotate({ format: "int64" }).check(isInt()),
      CreateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ProcurementPortalPreference" }),
);

export type ProcurementPortalPreference =
  typeof ProcurementPortalPreference.Type;

export const GetInvoicePDFResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvoicePDF: optionalKey(InvoicePDF),
  }),
);

export type GetInvoicePDFResponse = typeof GetInvoicePDFResponse.Type;

export const InvoiceCurrencyAmount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalAmount: optionalKey(BasicString),
    TotalAmountBeforeTax: optionalKey(BasicString),
    CurrencyCode: optionalKey(CurrencyCode),
    AmountBreakdown: optionalKey(AmountBreakdown),
    CurrencyExchangeDetails: optionalKey(CurrencyExchangeDetails),
  }).annotate({ identifier: "InvoiceCurrencyAmount" }),
);

export type InvoiceCurrencyAmount = typeof InvoiceCurrencyAmount.Type;

export const ListProcurementPortalsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProcurementPortals: Schema_Array(ProcurementPortal),
      NextToken: optionalKey(BasicStringWithoutSpace),
    }),
);

export type ListProcurementPortalsResponse =
  typeof ListProcurementPortalsResponse.Type;

export const GetProcurementPortalPreferenceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProcurementPortalPreference: ProcurementPortalPreference,
    }),
  );

export type GetProcurementPortalPreferenceResponse =
  typeof GetProcurementPortalPreferenceResponse.Type;

export const InvoiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(AccountIdString),
    InvoiceId: optionalKey(BasicString),
    IssuedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DueDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BillSourceAccounts: optionalKey(Schema_Array(AccountIdString)),
    BillSourceAccountsTotalCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ReceiverRole: optionalKey(ReceiverRole),
    Entity: optionalKey(Entity),
    BillingPeriod: optionalKey(BillingPeriod),
    InvoiceFrequency: optionalKey(InvoiceFrequency),
    BillType: optionalKey(BillType),
    InvoiceType: optionalKey(InvoiceType),
    CommercialInvoiceId: optionalKey(BasicString),
    OriginalInvoiceId: optionalKey(BasicString),
    PurchaseOrderNumber: optionalKey(BasicString),
    EinvoiceDeliveryStatus: optionalKey(EinvoiceDeliveryStatus),
    TaxAuthorityStatus: optionalKey(TaxAuthorityStatus),
    BaseCurrencyAmount: optionalKey(InvoiceCurrencyAmount),
    TaxCurrencyAmount: optionalKey(InvoiceCurrencyAmount),
    PaymentCurrencyAmount: optionalKey(InvoiceCurrencyAmount),
  }).annotate({ identifier: "InvoiceSummary" }),
);

export type InvoiceSummary = typeof InvoiceSummary.Type;

export const ListInvoiceSummariesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InvoiceSummaries: Schema_Array(InvoiceSummary),
      NextToken: optionalKey(NextTokenString),
    }),
);

export type ListInvoiceSummariesResponse =
  typeof ListInvoiceSummariesResponse.Type;
