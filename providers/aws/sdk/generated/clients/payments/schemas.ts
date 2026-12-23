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
  isUnique,
  Literal,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Z]{2,3}-[0-9]{4}-[0-9]{4}-[0-9]{4}(-[0-9]{4})?$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S(.*\\S)?$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9-]+:payments::[0-9]{12}:payment-instrument:[a-z0-9-]{1,64}|[a-z0-9-]{1,64})$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:payments::[0-9]{12}:payment-instrument:[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^-?((0|[1-9]\\d*)(\\.\\d+)?)$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{4}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]{1,4}$", "u")),
);

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ThrottlingException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(Schema_String),
    resourceType: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CANNOT_PARSE"),
    Literal("FIELD_VALIDATION_FAILED"),
    Literal("INVALID_PAGINATION_TOKEN"),
    Literal("UNSUPPORTED_ACTION"),
    Literal("OTHER"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("NOT_AUTHORIZED"),
      Literal("INVALID_ACCOUNT_STATE"),
      Literal("OTHER"),
    ]).annotate({ identifier: "AccessDeniedExceptionReason" }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const BalanceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INVOICES_DUE"),
    Literal("INVOICES_PAST_DUE"),
    Literal("OUTSTANDING_CREDIT_MEMOS"),
  ]).annotate({ identifier: "BalanceType" }),
);

export type BalanceType = typeof BalanceType.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const FinancialRecordIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(17),
    isMaxCodePoints(23),
    schemaPattern.annotate({ identifier: "FinancialRecordIdentifier" }),
  ),
);

export type FinancialRecordIdentifier = typeof FinancialRecordIdentifier.Type;

export const InvoiceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "InvoiceId" }),
  ),
);

export type InvoiceId = typeof InvoiceId.Type;

export const PaymentInstrumentIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_3.annotate({ identifier: "PaymentInstrumentIdentifier" }),
    ),
);

export type PaymentInstrumentIdentifier =
  typeof PaymentInstrumentIdentifier.Type;

export const FinancialRecordType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INVOICE"), Literal("CREDIT_MEMO")]).annotate({
    identifier: "FinancialRecordType",
  }),
);

export type FinancialRecordType = typeof FinancialRecordType.Type;

export const SettlementStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OPEN"), Literal("CLOSED")]).annotate({
    identifier: "SettlementStatus",
  }),
);

export type SettlementStatus = typeof SettlementStatus.Type;

export const FinancialRecordSortField = /* @__PURE__ */ initializeSchema(() =>
  Literal("ISSUED_AT").annotate({ identifier: "FinancialRecordSortField" }),
);

export type FinancialRecordSortField = typeof FinancialRecordSortField.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const FinancialRecordId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(17),
    isMaxCodePoints(23),
    schemaPattern.annotate({ identifier: "FinancialRecordId" }),
  ),
);

export type FinancialRecordId = typeof FinancialRecordId.Type;

export const FinancialRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OUTSTANDING"),
    Literal("PROCESSING"),
    Literal("SETTLED"),
    Literal("CANCELED"),
  ]).annotate({ identifier: "FinancialRecordStatus" }),
);

export type FinancialRecordStatus = typeof FinancialRecordStatus.Type;

export const BatchErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NOT_FOUND"), Literal("INTERNAL_ERROR")]).annotate({
    identifier: "BatchErrorCode",
  }),
);

export type BatchErrorCode = typeof BatchErrorCode.Type;

export const ValidationExceptionFieldName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "ValidationExceptionFieldName",
      }),
    ),
);

export type ValidationExceptionFieldName =
  typeof ValidationExceptionFieldName.Type;

export const MerchantOfRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "MerchantOfRecord" }),
  ),
);

export type MerchantOfRecord = typeof MerchantOfRecord.Type;

export const PaymentInstrumentArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "PaymentInstrumentArn" }),
  ),
);

export type PaymentInstrumentArn = typeof PaymentInstrumentArn.Type;

export const PaymentMethod = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CARD"),
    Literal("US_ACH_BANK_ACCOUNT"),
    Literal("SEPA_BANK_ACCOUNT"),
    Literal("UK_BACS_BANK_ACCOUNT"),
    Literal("IN_NET_BANKING"),
    Literal("CN_BANK_REDIRECT"),
    Literal("UPI"),
    Literal("PIX"),
    Literal("PAY_BY_INVOICE"),
  ]).annotate({ identifier: "PaymentMethod" }),
);

export type PaymentMethod = typeof PaymentMethod.Type;

export const PaymentInstrumentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("PENDING_SETUP"),
    Literal("SETUP_IN_PROGRESS"),
    Literal("INVALID"),
  ]).annotate({ identifier: "PaymentInstrumentStatus" }),
);

export type PaymentInstrumentStatus = typeof PaymentInstrumentStatus.Type;

export const PaymentInstrumentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "PaymentInstrumentId" }),
  ),
);

export type PaymentInstrumentId = typeof PaymentInstrumentId.Type;

export const LineOfBusiness = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWS_CLOUD_SERVICES"),
    Literal("PROSERVE_MARKETING_AND_TRAINING"),
    Literal("AWS_MARKETPLACE"),
  ]).annotate({ identifier: "LineOfBusiness" }),
);

export type LineOfBusiness = typeof LineOfBusiness.Type;

export const DecimalString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(30),
    schemaPattern_6.annotate({ identifier: "DecimalString" }),
  ),
);

export type DecimalString = typeof DecimalString.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(3),
    schemaPattern_7.annotate({ identifier: "CurrencyCode" }),
  ),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const DueStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DUE"), Literal("PAST_DUE")]).annotate({
    identifier: "DueStatus",
  }),
);

export type DueStatus = typeof DueStatus.Type;

export const BillingPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "BillingPeriod" }),
);

export type BillingPeriod = typeof BillingPeriod.Type;

export const PaymentTerms = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20),
    schemaPattern_8.annotate({ identifier: "PaymentTerms" }),
  ),
);

export type PaymentTerms = typeof PaymentTerms.Type;

export const InvoiceFrequency = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ONE_TIME"), Literal("RECURRING")]).annotate({
    identifier: "InvoiceFrequency",
  }),
);

export type InvoiceFrequency = typeof InvoiceFrequency.Type;

export const CardBrand = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VISA"),
    Literal("MASTERCARD"),
    Literal("AMEX"),
    Literal("DISCOVER"),
    Literal("JCB"),
    Literal("RUPAY"),
    Literal("CHINA_UNIONPAY"),
  ]).annotate({ identifier: "CardBrand" }),
);

export type CardBrand = typeof CardBrand.Type;

export const Last4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(4),
    isMaxCodePoints(4),
    schemaPattern_9.annotate({ identifier: "Last4" }),
  ),
);

export type Last4 = typeof Last4.Type;

export const CardType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREDIT"), Literal("DEBIT")]).annotate({
    identifier: "CardType",
  }),
);

export type CardType = typeof CardType.Type;

export const BankName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "BankName" }),
  ),
);

export type BankName = typeof BankName.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(2),
    schemaPattern_10.annotate({ identifier: "CountryCode" }),
  ),
);

export type CountryCode = typeof CountryCode.Type;

export const BankAccountNumberTail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(4),
    schemaPattern_11.annotate({ identifier: "BankAccountNumberTail" }),
  ),
);

export type BankAccountNumberTail = typeof BankAccountNumberTail.Type;

export const AccountHolderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "AccountHolderName" }),
  ),
);

export type AccountHolderName = typeof AccountHolderName.Type;

export const BankAccountType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CHECKING"), Literal("SAVINGS")]).annotate({
    identifier: "BankAccountType",
  }),
);

export type BankAccountType = typeof BankAccountType.Type;

export const BankCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "BankCode" }),
  ),
);

export type BankCode = typeof BankCode.Type;

export const DisplayLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "DisplayLabel" }),
  ),
);

export type DisplayLabel = typeof DisplayLabel.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(AccessDeniedExceptionReason),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const GetAccountBalanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    balanceType: BalanceType,
    nextToken: optionalKey(PaginationToken),
    maxResults: optionalKey(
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

export type GetAccountBalanceRequest = typeof GetAccountBalanceRequest.Type;

export const ListPaymentInstrumentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(PaginationToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 25 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
);

export type ListPaymentInstrumentsRequest =
  typeof ListPaymentInstrumentsRequest.Type;

export const GetFinancialRecordRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(FinancialRecordIdentifier),
    invoiceIdentifier: optionalKey(InvoiceId),
  }),
);

export type GetFinancialRecordRequest = typeof GetFinancialRecordRequest.Type;

export const FinancialRecordKey = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        identifier: FinancialRecordIdentifier,
      }).annotate({ title: "identifier" }),
      Struct({
        invoiceIdentifier: InvoiceId,
      }).annotate({ title: "invoiceIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FinancialRecordKey" }),
);

export type FinancialRecordKey = typeof FinancialRecordKey.Type;

export const GetPaymentInstrumentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      identifier: PaymentInstrumentIdentifier,
    }),
);

export type GetPaymentInstrumentRequest =
  typeof GetPaymentInstrumentRequest.Type;

export const ListFinancialRecordsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      types: Schema_Array(FinancialRecordType).check(
        isMinLength(1),
        isMaxLength(20),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      settlementStatuses: optionalKey(
        Schema_Array(SettlementStatus).check(
          isMinLength(1),
          isMaxLength(2),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
      issuedAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      issuedBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      sortBy: optionalKey(FinancialRecordSortField),
      sortOrder: optionalKey(SortOrder),
      nextToken: optionalKey(PaginationToken),
      maxResults: optionalKey(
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

export type ListFinancialRecordsRequest =
  typeof ListFinancialRecordsRequest.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ValidationExceptionFieldName,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const PaymentInstrumentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: PaymentInstrumentId,
    arn: PaymentInstrumentArn,
    paymentMethod: PaymentMethod,
    status: PaymentInstrumentStatus,
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PaymentInstrumentSummary" }),
);

export type PaymentInstrumentSummary = typeof PaymentInstrumentSummary.Type;

export const BusinessUnit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    merchantOfRecord: MerchantOfRecord,
    lineOfBusiness: optionalKey(LineOfBusiness),
  }).annotate({ identifier: "BusinessUnit" }),
);

export type BusinessUnit = typeof BusinessUnit.Type;

export const CurrencyAmount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: DecimalString,
    currency: CurrencyCode,
  }).annotate({ identifier: "CurrencyAmount" }),
);

export type CurrencyAmount = typeof CurrencyAmount.Type;

export const CreditMemoDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    invoiceId: InvoiceId,
    billingPeriod: BillingPeriod,
  }).annotate({ identifier: "CreditMemoDetails" }),
);

export type CreditMemoDetails = typeof CreditMemoDetails.Type;

export const InvoiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    invoiceId: InvoiceId,
    dueStatus: optionalKey(DueStatus),
    billingPeriod: BillingPeriod,
    dueDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    paymentTerms: optionalKey(PaymentTerms),
    invoiceFrequency: InvoiceFrequency,
  }).annotate({ identifier: "InvoiceDetails" }),
);

export type InvoiceDetails = typeof InvoiceDetails.Type;

export const Card = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brand: optionalKey(CardBrand),
    last4: Last4,
    expirationMonth: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(12).annotate({
          expected: "a value less than or equal to 12",
        }),
      ),
    ),
    expirationYear: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(2000).annotate({
          expected: "a value greater than or equal to 2000",
        }),
        isLessThanOrEqualTo(2300).annotate({
          expected: "a value less than or equal to 2300",
        }),
      ),
    ),
    cardType: optionalKey(CardType),
    issuingBank: optionalKey(BankName),
    issuerCountry: optionalKey(CountryCode),
  }).annotate({ identifier: "Card" }),
);

export type Card = typeof Card.Type;

export const UsAchBankAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountNumberTail: optionalKey(BankAccountNumberTail),
    accountHolderName: optionalKey(AccountHolderName),
    bankName: optionalKey(BankName),
    accountType: optionalKey(BankAccountType),
  }).annotate({ identifier: "UsAchBankAccount" }),
);

export type UsAchBankAccount = typeof UsAchBankAccount.Type;

export const SepaBankAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountNumberTail: optionalKey(BankAccountNumberTail),
    accountHolderName: optionalKey(AccountHolderName),
    bankName: optionalKey(BankName),
    accountType: optionalKey(BankAccountType),
  }).annotate({ identifier: "SepaBankAccount" }),
);

export type SepaBankAccount = typeof SepaBankAccount.Type;

export const UkBacsBankAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountNumberTail: optionalKey(BankAccountNumberTail),
    accountHolderName: optionalKey(AccountHolderName),
    bankName: optionalKey(BankName),
    accountType: optionalKey(BankAccountType),
  }).annotate({ identifier: "UkBacsBankAccount" }),
);

export type UkBacsBankAccount = typeof UkBacsBankAccount.Type;

export const InNetBanking = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bankCode: BankCode,
    bankName: optionalKey(BankName),
  }).annotate({ identifier: "InNetBanking" }),
);

export type InNetBanking = typeof InNetBanking.Type;

export const CnBankRedirect = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bankCode: optionalKey(BankCode),
  }).annotate({ identifier: "CnBankRedirect" }),
);

export type CnBankRedirect = typeof CnBankRedirect.Type;

export const Upi = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appName: optionalKey(DisplayLabel),
  }).annotate({ identifier: "Upi" }),
);

export type Upi = typeof Upi.Type;

export const BatchGetFinancialRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      keys: Schema_Array(FinancialRecordKey).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type BatchGetFinancialRecordRequest =
  typeof BatchGetFinancialRecordRequest.Type;

export const FinancialRecordError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: FinancialRecordKey,
    code: BatchErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "FinancialRecordError" }),
);

export type FinancialRecordError = typeof FinancialRecordError.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(
      Schema_Array(ValidationExceptionField).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListPaymentInstrumentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      paymentInstrumentSummaries: Schema_Array(PaymentInstrumentSummary).check(
        isMaxLength(25),
      ),
      nextToken: optionalKey(PaginationToken),
    }),
);

export type ListPaymentInstrumentsResponse =
  typeof ListPaymentInstrumentsResponse.Type;

export const AccountBalance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amount: CurrencyAmount,
    merchantOfRecord: MerchantOfRecord,
  }).annotate({ identifier: "AccountBalance" }),
);

export type AccountBalance = typeof AccountBalance.Type;

export const Balances = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outstanding: CurrencyAmount,
    processing: CurrencyAmount,
    settled: CurrencyAmount,
    canceled: CurrencyAmount,
  }).annotate({ identifier: "Balances" }),
);

export type Balances = typeof Balances.Type;

export const FinancialRecordDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        invoiceDetails: InvoiceDetails,
      }).annotate({ title: "invoiceDetails" }),
      Struct({
        creditMemoDetails: CreditMemoDetails,
      }).annotate({ title: "creditMemoDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FinancialRecordDetails" }),
);

export type FinancialRecordDetails = typeof FinancialRecordDetails.Type;

export const PaymentInstrumentDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        card: Card,
      }).annotate({ title: "card" }),
      Struct({
        usAchBankAccount: UsAchBankAccount,
      }).annotate({ title: "usAchBankAccount" }),
      Struct({
        sepaBankAccount: SepaBankAccount,
      }).annotate({ title: "sepaBankAccount" }),
      Struct({
        ukBacsBankAccount: UkBacsBankAccount,
      }).annotate({ title: "ukBacsBankAccount" }),
      Struct({
        inNetBanking: InNetBanking,
      }).annotate({ title: "inNetBanking" }),
      Struct({
        cnBankRedirect: CnBankRedirect,
      }).annotate({ title: "cnBankRedirect" }),
      Struct({
        upi: Upi,
      }).annotate({ title: "upi" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PaymentInstrumentDetails" }),
);

export type PaymentInstrumentDetails = typeof PaymentInstrumentDetails.Type;

export const GetAccountBalanceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountBalances: Schema_Array(AccountBalance),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type GetAccountBalanceResponse = typeof GetAccountBalanceResponse.Type;

export const FinancialRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: FinancialRecordId,
    type: FinancialRecordType,
    businessUnit: BusinessUnit,
    amount: CurrencyAmount,
    balances: Balances,
    settlementStatus: SettlementStatus,
    status: FinancialRecordStatus,
    issuedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    closedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FinancialRecordSummary" }),
);

export type FinancialRecordSummary = typeof FinancialRecordSummary.Type;

export const FinancialRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: FinancialRecordId,
    type: FinancialRecordType,
    businessUnit: BusinessUnit,
    amount: CurrencyAmount,
    balances: Balances,
    settlementStatus: SettlementStatus,
    status: FinancialRecordStatus,
    issuedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    closedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    details: FinancialRecordDetails,
  }).annotate({ identifier: "FinancialRecord" }),
);

export type FinancialRecord = typeof FinancialRecord.Type;

export const PaymentInstrument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: PaymentInstrumentArn,
    paymentMethod: PaymentMethod,
    status: PaymentInstrumentStatus,
    details: optionalKey(PaymentInstrumentDetails),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PaymentInstrument" }),
);

export type PaymentInstrument = typeof PaymentInstrument.Type;

export const ListFinancialRecordsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      financialRecordSummaries: Schema_Array(FinancialRecordSummary),
      nextToken: optionalKey(PaginationToken),
    }),
);

export type ListFinancialRecordsResponse =
  typeof ListFinancialRecordsResponse.Type;

export const BatchGetFinancialRecordResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      financialRecords: Schema_Array(FinancialRecord),
      errors: Schema_Array(FinancialRecordError),
    }),
);

export type BatchGetFinancialRecordResponse =
  typeof BatchGetFinancialRecordResponse.Type;

export const GetFinancialRecordResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    financialRecord: FinancialRecord,
  }),
);

export type GetFinancialRecordResponse = typeof GetFinancialRecordResponse.Type;

export const GetPaymentInstrumentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      paymentInstrument: PaymentInstrument,
    }),
);

export type GetPaymentInstrumentResponse =
  typeof GetPaymentInstrumentResponse.Type;
