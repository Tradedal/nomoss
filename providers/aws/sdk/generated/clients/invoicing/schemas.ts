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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?! )[\\p{L}\\p{N}\\p{Z}\\-_]*(?<! )$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:invoicing::[0-9]{12}:procurement-portal-preference\\/[-a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:(invoicing)::[0-9]{12}:[-a-zA-Z0-9/:_]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

export const AccountIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern.annotate({ identifier: "AccountIdString" }),
  ),
);

export type AccountIdString = typeof AccountIdString.Type;

export const BasicString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "BasicString" }),
  ),
);

export type BasicString = typeof BasicString.Type;

export const InvoiceUnitArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "InvoiceUnitArnString" }),
  ),
);

export type InvoiceUnitArnString = typeof InvoiceUnitArnString.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("nonMemberPresent"),
    Schema_Literal("maxAccountsExceeded"),
    Schema_Literal("maxInvoiceUnitsExceeded"),
    Schema_Literal("duplicateInvoiceUnit"),
    Schema_Literal("mutualExclusionError"),
    Schema_Literal("accountMembershipError"),
    Schema_Literal("taxSettingsError"),
    Schema_Literal("expiredNextToken"),
    Schema_Literal("invalidNextToken"),
    Schema_Literal("invalidInput"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("cannotParse"),
    Schema_Literal("unknownOperation"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const InvoiceUnitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_4.annotate({ identifier: "InvoiceUnitName" }),
  ),
);

export type InvoiceUnitName = typeof InvoiceUnitName.Type;

export const DescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(500),
    schemaPattern_5.annotate({ identifier: "DescriptionString" }),
  ),
);

export type DescriptionString = typeof DescriptionString.Type;

export const BasicStringWithoutSpace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_6.annotate({ identifier: "BasicStringWithoutSpace" }),
  ),
);

export type BasicStringWithoutSpace = typeof BasicStringWithoutSpace.Type;

export const ProcurementPortalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SAP_BUSINESS_NETWORK"),
    Schema_Literal("COUPA"),
  ]).annotate({ identifier: "ProcurementPortalName" }),
);

export type ProcurementPortalName = typeof ProcurementPortalName.Type;

export const BuyerDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("NetworkID").annotate({ identifier: "BuyerDomain" }),
);

export type BuyerDomain = typeof BuyerDomain.Type;

export const SupplierDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("NetworkID").annotate({ identifier: "SupplierDomain" }),
);

export type SupplierDomain = typeof SupplierDomain.Type;

export const SensitiveBasicStringWithoutSpace =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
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
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_7.annotate({
        identifier: "ProcurementPortalPreferenceArnString",
      }),
    ),
  );

export type ProcurementPortalPreferenceArnString =
  typeof ProcurementPortalPreferenceArnString.Type;

export const StringWithoutNewLine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_8.annotate({ identifier: "StringWithoutNewLine" }),
  ),
);

export type StringWithoutNewLine = typeof StringWithoutNewLine.Type;

export const NextTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    schemaPattern_5.annotate({ identifier: "NextTokenString" }),
  ),
);

export type NextTokenString = typeof NextTokenString.Type;

export const ProcurementPortalIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "ProcurementPortalIdString" }),
  ),
);

export type ProcurementPortalIdString = typeof ProcurementPortalIdString.Type;

export const TagrisArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_9.annotate({ identifier: "TagrisArn" }),
  ),
);

export type TagrisArn = typeof TagrisArn.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof ResourceTagKey.Type;

export const ProcurementPortalPreferenceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PENDING_VERIFICATION"),
      Schema_Literal("VALIDATED"),
      Schema_Literal("TEST_INITIALIZED"),
      Schema_Literal("TEST_INITIALIZATION_FAILED"),
      Schema_Literal("TEST_FAILED"),
      Schema_Literal("ACTIVE"),
      Schema_Literal("SUSPENDED"),
    ]).annotate({ identifier: "ProcurementPortalPreferenceStatus" }),
  );

export type ProcurementPortalPreferenceStatus =
  typeof ProcurementPortalPreferenceStatus.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof ResourceTagValue.Type;

export const EinvoiceDeliveryDocumentType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("AWS_CLOUD_INVOICE"),
      Schema_Literal("AWS_CLOUD_CREDIT_MEMO"),
      Schema_Literal("AWS_MARKETPLACE_INVOICE"),
      Schema_Literal("AWS_MARKETPLACE_CREDIT_MEMO"),
      Schema_Literal("AWS_REQUEST_FOR_PAYMENT"),
    ]).annotate({ identifier: "EinvoiceDeliveryDocumentType" }),
);

export type EinvoiceDeliveryDocumentType =
  typeof EinvoiceDeliveryDocumentType.Type;

export const EinvoiceDeliveryAttachmentType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INVOICE_PDF"),
      Schema_Literal("RFP_PDF"),
    ]).annotate({ identifier: "EinvoiceDeliveryAttachmentType" }),
);

export type EinvoiceDeliveryAttachmentType =
  typeof EinvoiceDeliveryAttachmentType.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CXML").annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const ConnectionTestingMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROD_ENV_DOLLAR_TEST"),
    Schema_Literal("TEST_ENV_REPLAY_TEST"),
  ]).annotate({ identifier: "ConnectionTestingMethod" }),
);

export type ConnectionTestingMethod = typeof ConnectionTestingMethod.Type;

export const EmailString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "EmailString" }),
  ),
);

export type EmailString = typeof EmailString.Type;

export const ListInvoiceSummariesResourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ACCOUNT_ID"),
      Schema_Literal("INVOICE_ID"),
    ]).annotate({ identifier: "ListInvoiceSummariesResourceType" }),
  );

export type ListInvoiceSummariesResourceType =
  typeof ListInvoiceSummariesResourceType.Type;

export const DateInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    Month: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(12).annotate({
        expected: "a value less than or equal to 12",
      }),
    ),
    Year: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(2005).annotate({
        expected: "a value greater than or equal to 2005",
      }),
      Schema_isLessThanOrEqualTo(2050).annotate({
        expected: "a value less than or equal to 2050",
      }),
    ),
  }).annotate({ identifier: "BillingPeriod" }),
);

export type BillingPeriod = typeof BillingPeriod.Type;

export const ReceiverRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SELLER"),
    Schema_Literal("RESELLER"),
    Schema_Literal("BUYER"),
  ]).annotate({ identifier: "ReceiverRole" }),
);

export type ReceiverRole = typeof ReceiverRole.Type;

export const InvoiceFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ONE_TIME"),
    Schema_Literal("RECURRING"),
  ]).annotate({ identifier: "InvoiceFrequency" }),
);

export type InvoiceFrequency = typeof InvoiceFrequency.Type;

export const BillType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ANNIVERSARY"),
    Schema_Literal("PURCHASE"),
    Schema_Literal("REFUND"),
  ]).annotate({ identifier: "BillType" }),
);

export type BillType = typeof BillType.Type;

export const InvoiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INVOICE"),
    Schema_Literal("CREDIT_MEMO"),
    Schema_Literal("PAYMENT_RECEIPT"),
  ]).annotate({ identifier: "InvoiceType" }),
);

export type InvoiceType = typeof InvoiceType.Type;

export const EinvoiceDeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DELIVERED"),
    Schema_Literal("NOT_DELIVERED"),
  ]).annotate({ identifier: "EinvoiceDeliveryStatus" }),
);

export type EinvoiceDeliveryStatus = typeof EinvoiceDeliveryStatus.Type;

export const TaxAuthorityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ISSUED"),
    Schema_Literal("CANCELLED"),
  ]).annotate({ identifier: "TaxAuthorityStatus" }),
);

export type TaxAuthorityStatus = typeof TaxAuthorityStatus.Type;

export const SupplierIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "SupplierIdString" }),
  ),
);

export type SupplierIdString = typeof SupplierIdString.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(2),
    schemaPattern_11.annotate({ identifier: "CountryCode" }),
  ),
);

export type CountryCode = typeof CountryCode.Type;

export const ProcurementPortalEnv = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PROD"), Schema_Literal("TEST")]).annotate({
    identifier: "ProcurementPortalEnv",
  }),
);

export type ProcurementPortalEnv = typeof ProcurementPortalEnv.Type;

export const PurchaseOrderDataSourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ASSOCIATED_PURCHASE_ORDER_REQUIRED"),
      Schema_Literal("PURCHASE_ORDER_NOT_REQUIRED"),
    ]).annotate({ identifier: "PurchaseOrderDataSourceType" }),
);

export type PurchaseOrderDataSourceType =
  typeof PurchaseOrderDataSourceType.Type;

export const SupplementalDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GOVERNMENT_INVOICE"),
    Schema_Literal("TAX_E_INVOICE"),
    Schema_Literal("PAYMENT_RECEIPT"),
    Schema_Literal("SUPPLEMENT"),
  ]).annotate({ identifier: "SupplementalDocumentType" }),
);

export type SupplementalDocumentType = typeof SupplementalDocumentType.Type;

export const BillingEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS"),
    Schema_Literal("AWS_MARKETPLACE"),
  ]).annotate({ identifier: "BillingEntity" }),
);

export type BillingEntity = typeof BillingEntity.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(3).annotate({ identifier: "CurrencyCode" }),
  ),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const BatchGetInvoiceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountIds: Schema_Array(AccountIdString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    }),
);

export type BatchGetInvoiceProfileRequest =
  typeof BatchGetInvoiceProfileRequest.Type;

export const InvoiceUnitRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LinkedAccounts: Schema_optionalKey(
      Schema_Array(AccountIdString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
    ),
    BillSourceAccounts: Schema_optionalKey(
      Schema_Array(AccountIdString).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
    ),
  }).annotate({ identifier: "InvoiceUnitRule" }),
);

export type InvoiceUnitRule = typeof InvoiceUnitRule.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(BasicString),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    message: Schema_optionalKey(BasicString),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: BasicString,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(BasicString),
    resourceId: Schema_optionalKey(BasicString),
    resourceType: Schema_optionalKey(BasicString),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: BasicString,
    message: BasicString,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ReceiverAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddressLine1: Schema_optionalKey(BasicString),
    AddressLine2: Schema_optionalKey(BasicString),
    AddressLine3: Schema_optionalKey(BasicString),
    DistrictOrCounty: Schema_optionalKey(BasicString),
    City: Schema_optionalKey(BasicString),
    StateOrRegion: Schema_optionalKey(BasicString),
    CountryCode: Schema_optionalKey(BasicString),
    CompanyName: Schema_optionalKey(BasicString),
    PostalCode: Schema_optionalKey(BasicString),
  }).annotate({ identifier: "ReceiverAddress", format: "password" }),
);

export type ReceiverAddress = typeof ReceiverAddress.Type;

export const CurrencyExchangeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceCurrencyCode: Schema_optionalKey(BasicString),
    TargetCurrencyCode: Schema_optionalKey(BasicString),
    Rate: Schema_optionalKey(BasicString),
  }).annotate({ identifier: "CurrencyExchangeDetails" }),
);

export type CurrencyExchangeDetails = typeof CurrencyExchangeDetails.Type;

export const DiscountsBreakdownAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(BasicString),
    Amount: Schema_optionalKey(BasicString),
    Rate: Schema_optionalKey(BasicString),
  }).annotate({ identifier: "DiscountsBreakdownAmount" }),
);

export type DiscountsBreakdownAmount = typeof DiscountsBreakdownAmount.Type;

export const TaxesBreakdownAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(BasicString),
    Amount: Schema_optionalKey(BasicString),
    Rate: Schema_optionalKey(BasicString),
  }).annotate({ identifier: "TaxesBreakdownAmount" }),
);

export type TaxesBreakdownAmount = typeof TaxesBreakdownAmount.Type;

export const FeesBreakdownAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(BasicString),
    Amount: Schema_optionalKey(BasicString),
    Rate: Schema_optionalKey(BasicString),
  }).annotate({ identifier: "FeesBreakdownAmount" }),
);

export type FeesBreakdownAmount = typeof FeesBreakdownAmount.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(BasicString),
    resourceName: Schema_optionalKey(InvoiceUnitArnString),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateInvoiceUnitResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoiceUnitArn: Schema_optionalKey(InvoiceUnitArnString),
  }),
);

export type CreateInvoiceUnitResponse = typeof CreateInvoiceUnitResponse.Type;

export const DeleteInvoiceUnitResponse = CreateInvoiceUnitResponse;

export type DeleteInvoiceUnitResponse = typeof DeleteInvoiceUnitResponse.Type;

export const GetInvoiceUnitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoiceUnitArn: InvoiceUnitArnString,
    AsOf: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetInvoiceUnitRequest = typeof GetInvoiceUnitRequest.Type;

export const UpdateInvoiceUnitResponse = CreateInvoiceUnitResponse;

export type UpdateInvoiceUnitResponse = typeof UpdateInvoiceUnitResponse.Type;

export const Filters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Names: Schema_optionalKey(Schema_Array(InvoiceUnitName)),
    InvoiceReceivers: Schema_optionalKey(
      Schema_Array(AccountIdString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
    Accounts: Schema_optionalKey(
      Schema_Array(AccountIdString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
    BillSourceAccounts: Schema_optionalKey(
      Schema_Array(AccountIdString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
  }).annotate({ identifier: "Filters" }),
);

export type Filters = typeof Filters.Type;

export const DeleteInvoiceUnitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoiceUnitArn: InvoiceUnitArnString,
    ClientToken: Schema_optionalKey(BasicStringWithoutSpace),
  }),
);

export type DeleteInvoiceUnitRequest = typeof DeleteInvoiceUnitRequest.Type;

export const ListProcurementPortalPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(BasicStringWithoutSpace),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      InvoiceUnitArns: Schema_optionalKey(
        Schema_Array(InvoiceUnitArnString).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(500),
        ),
      ),
      SellerOfRecords: Schema_optionalKey(
        Schema_Array(BasicStringWithoutSpace).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "ProcurementPortalPreferenceSelector" }),
  );

export type ProcurementPortalPreferenceSelector =
  typeof ProcurementPortalPreferenceSelector.Type;

export const MarketplacePunchOutPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApprovalRequestRedirectUrl: Schema_optionalKey(BasicStringWithoutSpace),
    }).annotate({ identifier: "MarketplacePunchOutPreference" }),
);

export type MarketplacePunchOutPreference =
  typeof MarketplacePunchOutPreference.Type;

export const TestEnvPreferenceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BuyerDomain: BuyerDomain,
    BuyerIdentifier: BasicStringWithoutSpace,
    SupplierDomain: SupplierDomain,
    SupplierIdentifier: BasicStringWithoutSpace,
    ProcurementPortalSharedSecret: Schema_optionalKey(BasicStringWithoutSpace),
    ProcurementPortalInstanceEndpoint: Schema_optionalKey(
      BasicStringWithoutSpace,
    ),
  }).annotate({ identifier: "TestEnvPreferenceInput" }),
);

export type TestEnvPreferenceInput = typeof TestEnvPreferenceInput.Type;

export const TestEnvPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BuyerDomain: BuyerDomain,
    BuyerIdentifier: BasicStringWithoutSpace,
    SupplierDomain: SupplierDomain,
    SupplierIdentifier: BasicStringWithoutSpace,
    ProcurementPortalSharedSecret: Schema_optionalKey(BasicStringWithoutSpace),
    ProcurementPortalInstanceEndpoint: Schema_optionalKey(
      BasicStringWithoutSpace,
    ),
    PurchaseOrderRetrievalEndpoint: Schema_optionalKey(BasicStringWithoutSpace),
  }).annotate({ identifier: "TestEnvPreference" }),
);

export type TestEnvPreference = typeof TestEnvPreference.Type;

export const CreateProcurementPortalPreferenceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
    }),
  );

export type CreateProcurementPortalPreferenceResponse =
  typeof CreateProcurementPortalPreferenceResponse.Type;

export const DeleteProcurementPortalPreferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      ClientToken: Schema_optionalKey(BasicStringWithoutSpace),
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
    Schema_Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      Code: BasicStringWithoutSpace,
      ClientToken: Schema_optionalKey(BasicStringWithoutSpace),
    }),
  );

export type VerifyProcurementPortalValidationRequest =
  typeof VerifyProcurementPortalValidationRequest.Type;

export const VerifyProcurementPortalValidationResponse =
  CreateProcurementPortalPreferenceResponse;

export type VerifyProcurementPortalValidationResponse =
  typeof VerifyProcurementPortalValidationResponse.Type;

export const GetInvoicePDFRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoiceId: StringWithoutNewLine,
  }),
);

export type GetInvoicePDFRequest = typeof GetInvoicePDFRequest.Type;

export const ListProcurementPortalSuppliersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PortalIdentifier: ProcurementPortalIdString,
      NextToken: Schema_optionalKey(BasicStringWithoutSpace),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListProcurementPortalSuppliersRequest =
  typeof ListProcurementPortalSuppliersRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TagrisArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TagrisArn,
    ResourceTagKeys: Schema_Array(ResourceTagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateProcurementPortalPreferenceStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      EinvoiceDeliveryPreferenceStatus: Schema_optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      EinvoiceDeliveryPreferenceStatusReason: Schema_optionalKey(BasicString),
      PurchaseOrderRetrievalPreferenceStatus: Schema_optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      PurchaseOrderRetrievalPreferenceStatusReason:
        Schema_optionalKey(BasicString),
      ClientToken: Schema_optionalKey(BasicStringWithoutSpace),
    }),
  );

export type UpdateProcurementPortalPreferenceStatusRequest =
  typeof UpdateProcurementPortalPreferenceStatusRequest.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: ResourceTagKey,
    Value: ResourceTagValue,
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const InvoiceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentTypes: Schema_optionalKey(
      Schema_Array(EinvoiceDeliveryDocumentType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    AttachmentTypes: Schema_optionalKey(
      Schema_Array(EinvoiceDeliveryAttachmentType),
    ),
  }).annotate({ identifier: "InvoiceConfiguration" }),
);

export type InvoiceConfiguration = typeof InvoiceConfiguration.Type;

export const Contact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(BasicString),
    Email: Schema_optionalKey(EmailString),
  }).annotate({ identifier: "Contact", format: "password" }),
);

export type Contact = typeof Contact.Type;

export const InvoiceSummariesSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: ListInvoiceSummariesResourceType,
    Value: StringWithoutNewLine,
  }).annotate({ identifier: "InvoiceSummariesSelector" }),
);

export type InvoiceSummariesSelector = typeof InvoiceSummariesSelector.Type;

export const InvoiceSummariesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeInterval: Schema_optionalKey(DateInterval),
    BillingPeriod: Schema_optionalKey(BillingPeriod),
    InvoicingEntity: Schema_optionalKey(BasicString),
    ReceiverRole: Schema_optionalKey(ReceiverRole),
  }).annotate({ identifier: "InvoiceSummariesFilter" }),
);

export type InvoiceSummariesFilter = typeof InvoiceSummariesFilter.Type;

export const ProcurementPortalSupplier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SupplierIdentifier: SupplierIdString,
    SellerOfRecord: Schema_optionalKey(BasicStringWithoutSpace),
    CountryCode: Schema_optionalKey(CountryCode),
    Environment: Schema_optionalKey(ProcurementPortalEnv),
  }).annotate({ identifier: "ProcurementPortalSupplier" }),
);

export type ProcurementPortalSupplier = typeof ProcurementPortalSupplier.Type;

export const PurchaseOrderDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EinvoiceDeliveryDocumentType: Schema_optionalKey(
      EinvoiceDeliveryDocumentType,
    ),
    PurchaseOrderDataSourceType: Schema_optionalKey(
      PurchaseOrderDataSourceType,
    ),
  }).annotate({ identifier: "PurchaseOrderDataSource" }),
);

export type PurchaseOrderDataSource = typeof PurchaseOrderDataSource.Type;

export const SupplementalDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentType: Schema_optionalKey(SupplementalDocumentType),
    DocumentId: Schema_optionalKey(StringWithoutNewLine),
    DocumentUrl: Schema_optionalKey(StringWithoutNewLine),
    DocumentUrlExpirationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SupplementalDocument" }),
);

export type SupplementalDocument = typeof SupplementalDocument.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoicingEntity: Schema_optionalKey(BasicString),
    BillingEntity: Schema_optionalKey(BillingEntity),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const GetInvoiceUnitResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoiceUnitArn: Schema_optionalKey(InvoiceUnitArnString),
    InvoiceReceiver: Schema_optionalKey(AccountIdString),
    Name: Schema_optionalKey(InvoiceUnitName),
    Description: Schema_optionalKey(DescriptionString),
    TaxInheritanceDisabled: Schema_optionalKey(Schema_Boolean),
    Rule: Schema_optionalKey(InvoiceUnitRule),
    LastModified: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetInvoiceUnitResponse = typeof GetInvoiceUnitResponse.Type;

export const UpdateInvoiceUnitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoiceUnitArn: InvoiceUnitArnString,
    Description: Schema_optionalKey(DescriptionString),
    TaxInheritanceDisabled: Schema_optionalKey(Schema_Boolean),
    Rule: Schema_optionalKey(InvoiceUnitRule),
    ClientToken: Schema_optionalKey(BasicStringWithoutSpace),
  }),
);

export type UpdateInvoiceUnitRequest = typeof UpdateInvoiceUnitRequest.Type;

export const InvoiceUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoiceUnitArn: Schema_optionalKey(InvoiceUnitArnString),
    InvoiceReceiver: Schema_optionalKey(AccountIdString),
    Name: Schema_optionalKey(InvoiceUnitName),
    Description: Schema_optionalKey(DescriptionString),
    TaxInheritanceDisabled: Schema_optionalKey(Schema_Boolean),
    Rule: Schema_optionalKey(InvoiceUnitRule),
    LastModified: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InvoiceUnit" }),
);

export type InvoiceUnit = typeof InvoiceUnit.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(BasicString),
    resourceName: Schema_optionalKey(InvoiceUnitArnString),
    reason: Schema_optionalKey(ValidationExceptionReason),
    fieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const InvoiceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(AccountIdString),
    ReceiverName: Schema_optionalKey(BasicStringWithoutSpace),
    ReceiverAddress: Schema_optionalKey(ReceiverAddress),
    ReceiverEmail: Schema_optionalKey(SensitiveBasicStringWithoutSpace),
    Issuer: Schema_optionalKey(BasicStringWithoutSpace),
    TaxRegistrationNumber: Schema_optionalKey(SensitiveBasicStringWithoutSpace),
  }).annotate({ identifier: "InvoiceProfile" }),
);

export type InvoiceProfile = typeof InvoiceProfile.Type;

export const DiscountsBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Breakdown: Schema_optionalKey(Schema_Array(DiscountsBreakdownAmount)),
    TotalAmount: Schema_optionalKey(BasicString),
  }).annotate({ identifier: "DiscountsBreakdown" }),
);

export type DiscountsBreakdown = typeof DiscountsBreakdown.Type;

export const TaxesBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Breakdown: Schema_optionalKey(Schema_Array(TaxesBreakdownAmount)),
    TotalAmount: Schema_optionalKey(BasicString),
  }).annotate({ identifier: "TaxesBreakdown" }),
);

export type TaxesBreakdown = typeof TaxesBreakdown.Type;

export const FeesBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Breakdown: Schema_optionalKey(Schema_Array(FeesBreakdownAmount)),
    TotalAmount: Schema_optionalKey(BasicString),
  }).annotate({ identifier: "FeesBreakdown" }),
);

export type FeesBreakdown = typeof FeesBreakdown.Type;

export const ListInvoiceUnitsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(Filters),
    NextToken: Schema_optionalKey(NextTokenString),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 500 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    AsOf: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ListInvoiceUnitsRequest = typeof ListInvoiceUnitsRequest.Type;

export const ProcurementPortalPreferenceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsAccountId: AccountIdString,
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      ProcurementPortalName: ProcurementPortalName,
      BuyerDomain: BuyerDomain,
      BuyerIdentifier: BasicStringWithoutSpace,
      SupplierDomain: SupplierDomain,
      SupplierIdentifier: BasicStringWithoutSpace,
      Selector: Schema_optionalKey(ProcurementPortalPreferenceSelector),
      EinvoiceDeliveryEnabled: Schema_Boolean,
      PurchaseOrderRetrievalEnabled: Schema_Boolean,
      MarketplacePunchOutEnabled: Schema_optionalKey(Schema_Boolean),
      EinvoiceDeliveryPreferenceStatus: Schema_optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      EinvoiceDeliveryPreferenceStatusReason: Schema_optionalKey(BasicString),
      PurchaseOrderRetrievalPreferenceStatus: Schema_optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      PurchaseOrderRetrievalPreferenceStatusReason:
        Schema_optionalKey(BasicString),
      Version: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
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
  Schema_Struct({
    Name: InvoiceUnitName,
    InvoiceReceiver: AccountIdString,
    Description: Schema_optionalKey(DescriptionString),
    TaxInheritanceDisabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Rule: InvoiceUnitRule,
    ResourceTags: Schema_optionalKey(
      Schema_Array(ResourceTag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(200),
      ),
    ),
    ClientToken: Schema_optionalKey(BasicStringWithoutSpace),
  }),
);

export type CreateInvoiceUnitRequest = typeof CreateInvoiceUnitRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceTags: Schema_optionalKey(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TagrisArn,
    ResourceTags: Schema_Array(ResourceTag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const FeatureConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoiceConfiguration: Schema_optionalKey(InvoiceConfiguration),
  }).annotate({ identifier: "FeatureConfigurations" }),
);

export type FeatureConfigurations = typeof FeatureConfigurations.Type;

export const ListInvoiceSummariesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Selector: InvoiceSummariesSelector,
      Filter: Schema_optionalKey(InvoiceSummariesFilter),
      NextToken: Schema_optionalKey(NextTokenString),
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
    }),
);

export type ListInvoiceSummariesRequest =
  typeof ListInvoiceSummariesRequest.Type;

export const ListProcurementPortalSuppliersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcurementPortalSuppliers: Schema_Array(ProcurementPortalSupplier),
      NextToken: Schema_optionalKey(BasicStringWithoutSpace),
    }),
  );

export type ListProcurementPortalSuppliersResponse =
  typeof ListProcurementPortalSuppliersResponse.Type;

export const EinvoiceDeliveryPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EinvoiceDeliveryDocumentTypes: Schema_Array(
      EinvoiceDeliveryDocumentType,
    ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
    EinvoiceDeliveryAttachmentTypes: Schema_optionalKey(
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
  Schema_Struct({
    InvoiceId: Schema_optionalKey(StringWithoutNewLine),
    DocumentUrl: Schema_optionalKey(StringWithoutNewLine),
    DocumentUrlExpirationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SupplementalDocuments: Schema_optionalKey(
      Schema_Array(SupplementalDocument),
    ),
  }).annotate({ identifier: "InvoicePDF" }),
);

export type InvoicePDF = typeof InvoicePDF.Type;

export const ListInvoiceUnitsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvoiceUnits: Schema_optionalKey(Schema_Array(InvoiceUnit)),
    NextToken: Schema_optionalKey(NextTokenString),
  }),
);

export type ListInvoiceUnitsResponse = typeof ListInvoiceUnitsResponse.Type;

export const BatchGetInvoiceProfileResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Profiles: Schema_optionalKey(Schema_Array(InvoiceProfile)),
    }),
);

export type BatchGetInvoiceProfileResponse =
  typeof BatchGetInvoiceProfileResponse.Type;

export const AmountBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubTotalAmount: Schema_optionalKey(BasicString),
    Discounts: Schema_optionalKey(DiscountsBreakdown),
    Taxes: Schema_optionalKey(TaxesBreakdown),
    Fees: Schema_optionalKey(FeesBreakdown),
  }).annotate({ identifier: "AmountBreakdown" }),
);

export type AmountBreakdown = typeof AmountBreakdown.Type;

export const ListProcurementPortalPreferencesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcurementPortalPreferences: Schema_optionalKey(
        Schema_Array(ProcurementPortalPreferenceSummary),
      ),
      NextToken: Schema_optionalKey(BasicStringWithoutSpace),
    }),
  );

export type ListProcurementPortalPreferencesResponse =
  typeof ListProcurementPortalPreferencesResponse.Type;

export const ProcurementPortal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PortalIdentifier: ProcurementPortalIdString,
    PortalName: ProcurementPortalName,
    PortalDisplayName: Schema_optionalKey(BasicString),
    DefaultFeatureConfigurations: Schema_optionalKey(FeatureConfigurations),
  }).annotate({ identifier: "ProcurementPortal" }),
);

export type ProcurementPortal = typeof ProcurementPortal.Type;

export const CreateProcurementPortalPreferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcurementPortalName: ProcurementPortalName,
      BuyerDomain: BuyerDomain,
      BuyerIdentifier: BasicStringWithoutSpace,
      SupplierDomain: SupplierDomain,
      SupplierIdentifier: BasicStringWithoutSpace,
      Selector: Schema_optionalKey(ProcurementPortalPreferenceSelector),
      ProcurementPortalSharedSecret: Schema_optionalKey(
        SensitiveBasicStringWithoutSpace,
      ),
      ProcurementPortalInstanceEndpoint: Schema_optionalKey(
        BasicStringWithoutSpace,
      ),
      TestEnvPreference: Schema_optionalKey(TestEnvPreferenceInput),
      EinvoiceDeliveryEnabled: Schema_Boolean,
      EinvoiceDeliveryPreference: Schema_optionalKey(
        EinvoiceDeliveryPreference,
      ),
      PurchaseOrderRetrievalEnabled: Schema_Boolean,
      MarketplacePunchOutEnabled: Schema_optionalKey(Schema_Boolean),
      MarketplacePunchOutPreference: Schema_optionalKey(
        MarketplacePunchOutPreference,
      ),
      Contacts: Schema_Array(Contact).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      ResourceTags: Schema_optionalKey(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
      ClientToken: Schema_optionalKey(BasicStringWithoutSpace),
    }),
  );

export type CreateProcurementPortalPreferenceRequest =
  typeof CreateProcurementPortalPreferenceRequest.Type;

export const PutProcurementPortalPreferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      Selector: Schema_optionalKey(ProcurementPortalPreferenceSelector),
      ProcurementPortalSharedSecret: Schema_optionalKey(
        SensitiveBasicStringWithoutSpace,
      ),
      ProcurementPortalInstanceEndpoint: Schema_optionalKey(
        BasicStringWithoutSpace,
      ),
      TestEnvPreference: Schema_optionalKey(TestEnvPreferenceInput),
      EinvoiceDeliveryEnabled: Schema_Boolean,
      EinvoiceDeliveryPreference: Schema_optionalKey(
        EinvoiceDeliveryPreference,
      ),
      PurchaseOrderRetrievalEnabled: Schema_Boolean,
      MarketplacePunchOutEnabled: Schema_optionalKey(Schema_Boolean),
      MarketplacePunchOutPreference: Schema_optionalKey(
        MarketplacePunchOutPreference,
      ),
      Contacts: Schema_Array(Contact).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      ClientToken: Schema_optionalKey(BasicStringWithoutSpace),
    }),
  );

export type PutProcurementPortalPreferenceRequest =
  typeof PutProcurementPortalPreferenceRequest.Type;

export const ProcurementPortalPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AwsAccountId: AccountIdString,
      ProcurementPortalPreferenceArn: ProcurementPortalPreferenceArnString,
      ProcurementPortalName: ProcurementPortalName,
      BuyerDomain: BuyerDomain,
      BuyerIdentifier: BasicStringWithoutSpace,
      SupplierDomain: SupplierDomain,
      SupplierIdentifier: BasicStringWithoutSpace,
      Selector: Schema_optionalKey(ProcurementPortalPreferenceSelector),
      ProcurementPortalSharedSecret: Schema_optionalKey(
        BasicStringWithoutSpace,
      ),
      ProcurementPortalInstanceEndpoint: Schema_optionalKey(
        BasicStringWithoutSpace,
      ),
      PurchaseOrderRetrievalEndpoint: Schema_optionalKey(
        BasicStringWithoutSpace,
      ),
      TestEnvPreference: Schema_optionalKey(TestEnvPreference),
      EinvoiceDeliveryEnabled: Schema_Boolean,
      EinvoiceDeliveryPreference: Schema_optionalKey(
        EinvoiceDeliveryPreference,
      ),
      PurchaseOrderRetrievalEnabled: Schema_Boolean,
      MarketplacePunchOutEnabled: Schema_optionalKey(Schema_Boolean),
      MarketplacePunchOutPreference: Schema_optionalKey(
        MarketplacePunchOutPreference,
      ),
      Contacts: Schema_optionalKey(
        Schema_Array(Contact).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
      EinvoiceDeliveryPreferenceStatus: Schema_optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      EinvoiceDeliveryPreferenceStatusReason: Schema_optionalKey(BasicString),
      PurchaseOrderRetrievalPreferenceStatus: Schema_optionalKey(
        ProcurementPortalPreferenceStatus,
      ),
      PurchaseOrderRetrievalPreferenceStatusReason:
        Schema_optionalKey(BasicString),
      Version: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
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
  Schema_Struct({
    InvoicePDF: Schema_optionalKey(InvoicePDF),
  }),
);

export type GetInvoicePDFResponse = typeof GetInvoicePDFResponse.Type;

export const InvoiceCurrencyAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TotalAmount: Schema_optionalKey(BasicString),
    TotalAmountBeforeTax: Schema_optionalKey(BasicString),
    CurrencyCode: Schema_optionalKey(CurrencyCode),
    AmountBreakdown: Schema_optionalKey(AmountBreakdown),
    CurrencyExchangeDetails: Schema_optionalKey(CurrencyExchangeDetails),
  }).annotate({ identifier: "InvoiceCurrencyAmount" }),
);

export type InvoiceCurrencyAmount = typeof InvoiceCurrencyAmount.Type;

export const ListProcurementPortalsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProcurementPortals: Schema_Array(ProcurementPortal),
      NextToken: Schema_optionalKey(BasicStringWithoutSpace),
    }),
);

export type ListProcurementPortalsResponse =
  typeof ListProcurementPortalsResponse.Type;

export const GetProcurementPortalPreferenceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProcurementPortalPreference: ProcurementPortalPreference,
    }),
  );

export type GetProcurementPortalPreferenceResponse =
  typeof GetProcurementPortalPreferenceResponse.Type;

export const InvoiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(AccountIdString),
    InvoiceId: Schema_optionalKey(BasicString),
    IssuedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DueDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BillSourceAccounts: Schema_optionalKey(Schema_Array(AccountIdString)),
    BillSourceAccountsTotalCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ReceiverRole: Schema_optionalKey(ReceiverRole),
    Entity: Schema_optionalKey(Entity),
    BillingPeriod: Schema_optionalKey(BillingPeriod),
    InvoiceFrequency: Schema_optionalKey(InvoiceFrequency),
    BillType: Schema_optionalKey(BillType),
    InvoiceType: Schema_optionalKey(InvoiceType),
    CommercialInvoiceId: Schema_optionalKey(BasicString),
    OriginalInvoiceId: Schema_optionalKey(BasicString),
    PurchaseOrderNumber: Schema_optionalKey(BasicString),
    EinvoiceDeliveryStatus: Schema_optionalKey(EinvoiceDeliveryStatus),
    TaxAuthorityStatus: Schema_optionalKey(TaxAuthorityStatus),
    BaseCurrencyAmount: Schema_optionalKey(InvoiceCurrencyAmount),
    TaxCurrencyAmount: Schema_optionalKey(InvoiceCurrencyAmount),
    PaymentCurrencyAmount: Schema_optionalKey(InvoiceCurrencyAmount),
  }).annotate({ identifier: "InvoiceSummary" }),
);

export type InvoiceSummary = typeof InvoiceSummary.Type;

export const ListInvoiceSummariesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InvoiceSummaries: Schema_Array(InvoiceSummary),
      NextToken: Schema_optionalKey(NextTokenString),
    }),
);

export type ListInvoiceSummariesResponse =
  typeof ListInvoiceSummariesResponse.Type;
