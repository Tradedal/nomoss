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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,64}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{1,1000}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]{1,64}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(arn:.+|ben-[0-9a-z]{14})$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ben-[0-9a-z]{14}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(arn:.+|benappl-[0-9a-z]{14})$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^benappl-[0-9a-z]{14}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(arn:.+|benalloc-[0-9a-z]{14})$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^benalloc-[0-9a-z]{14}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(arn:.+benalloc-[0-9a-z]{14})$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:partnercentral:[\\w+=/,.@-]*:[0-9]{12}:catalog\\/([a-zA-Z]+)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(s3:\\/\\/|https:\\/\\/).*", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      QuotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CatalogName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "CatalogName" })),
);

export type CatalogName = typeof CatalogName.Type;

export const BenefitApplicationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_9.annotate({ identifier: "BenefitApplicationIdentifier" }),
    ),
);

export type BenefitApplicationIdentifier =
  typeof BenefitApplicationIdentifier.Type;

export const Amendment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldPath: Schema_String,
    NewValue: Schema_String,
  }).annotate({ identifier: "Amendment" }),
);

export type Amendment = typeof Amendment.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("other"),
    Schema_Literal("BUSINESS_VALIDATION_FAILED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const BenefitApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_10.annotate({ identifier: "BenefitApplicationId" }),
  ),
);

export type BenefitApplicationId = typeof BenefitApplicationId.Type;

export const BenefitApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "BenefitApplicationName",
    }),
  ),
);

export type BenefitApplicationName = typeof BenefitApplicationName.Type;

export const BenefitApplicationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000).annotate({
        identifier: "BenefitApplicationDescription",
      }),
    ),
);

export type BenefitApplicationDescription =
  typeof BenefitApplicationDescription.Type;

export const FulfillmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREDITS"),
    Schema_Literal("CASH"),
    Schema_Literal("ACCESS"),
  ]).annotate({ identifier: "FulfillmentType" }),
);

export type FulfillmentType = typeof FulfillmentType.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "Arn" })),
);

export type Arn = typeof Arn.Type;

export const Program = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "Program" }),
  ),
);

export type Program = typeof Program.Type;

export const BenefitStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("INACTIVE")]).annotate(
    { identifier: "BenefitStatus" },
  ),
);

export type BenefitStatus = typeof BenefitStatus.Type;

export const BenefitAllocationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_11.annotate({ identifier: "BenefitAllocationIdentifier" }),
    ),
);

export type BenefitAllocationIdentifier =
  typeof BenefitAllocationIdentifier.Type;

export const BenefitAllocationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_12.annotate({ identifier: "BenefitAllocationId" }),
  ),
);

export type BenefitAllocationId = typeof BenefitAllocationId.Type;

export const BenefitAllocationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_13.annotate({ identifier: "BenefitAllocationArn" }),
  ),
);

export type BenefitAllocationArn = typeof BenefitAllocationArn.Type;

export const BenefitAllocationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("INACTIVE"),
    Schema_Literal("FULFILLED"),
  ]).annotate({ identifier: "BenefitAllocationStatus" }),
);

export type BenefitAllocationStatus = typeof BenefitAllocationStatus.Type;

export const BenefitId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "BenefitId" })),
);

export type BenefitId = typeof BenefitId.Type;

export const BenefitApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_SUBMISSION"),
    Schema_Literal("IN_REVIEW"),
    Schema_Literal("ACTION_REQUIRED"),
    Schema_Literal("APPROVED"),
    Schema_Literal("REJECTED"),
    Schema_Literal("CANCELED"),
  ]).annotate({ identifier: "BenefitApplicationStatus" }),
);

export type BenefitApplicationStatus = typeof BenefitApplicationStatus.Type;

export const StatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "StatusReasonCode" }),
  ),
);

export type StatusReasonCode = typeof StatusReasonCode.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern_14.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof TaggableResourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_15.annotate({ identifier: "TagKey" }),
  ),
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

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(256),
    schemaPattern_15.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ContactEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(80),
    schemaPattern_16.annotate({ identifier: "ContactEmail" }),
  ),
);

export type ContactEmail = typeof ContactEmail.Type;

export const ContactFirstName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(80).annotate({ identifier: "ContactFirstName" }),
  ),
);

export type ContactFirstName = typeof ContactFirstName.Type;

export const ContactLastName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(80).annotate({ identifier: "ContactLastName" }),
  ),
);

export type ContactLastName = typeof ContactLastName.Type;

export const FileURI = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000),
    schemaPattern_17.annotate({ identifier: "FileURI" }),
  ),
);

export type FileURI = typeof FileURI.Type;

export const AccessDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AccessDetails" }),
);

export type AccessDetails = typeof AccessDetails.Type;

export const FileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("application/msword"),
    Schema_Literal(
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ),
    Schema_Literal(
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ),
    Schema_Literal(
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ),
    Schema_Literal("application/pdf"),
    Schema_Literal("image/png"),
    Schema_Literal("image/jpeg"),
    Schema_Literal("image/svg+xml"),
    Schema_Literal("text/csv"),
  ]).annotate({ identifier: "FileType" }),
);

export type FileType = typeof FileType.Type;

export const BenefitAllocationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "BenefitAllocationName",
    }),
  ),
);

export type BenefitAllocationName = typeof BenefitAllocationName.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OPPORTUNITY"),
    Schema_Literal("BENEFIT_ALLOCATION"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Attributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Attributes = typeof Attributes.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AED"),
    Schema_Literal("AMD"),
    Schema_Literal("ARS"),
    Schema_Literal("AUD"),
    Schema_Literal("AWG"),
    Schema_Literal("AZN"),
    Schema_Literal("BBD"),
    Schema_Literal("BDT"),
    Schema_Literal("BGN"),
    Schema_Literal("BMD"),
    Schema_Literal("BND"),
    Schema_Literal("BOB"),
    Schema_Literal("BRL"),
    Schema_Literal("BSD"),
    Schema_Literal("BYR"),
    Schema_Literal("BZD"),
    Schema_Literal("CAD"),
    Schema_Literal("CHF"),
    Schema_Literal("CLP"),
    Schema_Literal("CNY"),
    Schema_Literal("COP"),
    Schema_Literal("CRC"),
    Schema_Literal("CZK"),
    Schema_Literal("DKK"),
    Schema_Literal("DOP"),
    Schema_Literal("EEK"),
    Schema_Literal("EGP"),
    Schema_Literal("EUR"),
    Schema_Literal("GBP"),
    Schema_Literal("GEL"),
    Schema_Literal("GHS"),
    Schema_Literal("GTQ"),
    Schema_Literal("GYD"),
    Schema_Literal("HKD"),
    Schema_Literal("HNL"),
    Schema_Literal("HRK"),
    Schema_Literal("HTG"),
    Schema_Literal("HUF"),
    Schema_Literal("IDR"),
    Schema_Literal("ILS"),
    Schema_Literal("INR"),
    Schema_Literal("ISK"),
    Schema_Literal("JMD"),
    Schema_Literal("JPY"),
    Schema_Literal("KES"),
    Schema_Literal("KHR"),
    Schema_Literal("KRW"),
    Schema_Literal("KYD"),
    Schema_Literal("KZT"),
    Schema_Literal("LBP"),
    Schema_Literal("LKR"),
    Schema_Literal("LTL"),
    Schema_Literal("LVL"),
    Schema_Literal("MAD"),
    Schema_Literal("MNT"),
    Schema_Literal("MOP"),
    Schema_Literal("MUR"),
    Schema_Literal("MVR"),
    Schema_Literal("MXN"),
    Schema_Literal("MYR"),
    Schema_Literal("NAD"),
    Schema_Literal("NGN"),
    Schema_Literal("NIO"),
    Schema_Literal("NOK"),
    Schema_Literal("NZD"),
    Schema_Literal("PAB"),
    Schema_Literal("PEN"),
    Schema_Literal("PHP"),
    Schema_Literal("PKR"),
    Schema_Literal("PLN"),
    Schema_Literal("PYG"),
    Schema_Literal("QAR"),
    Schema_Literal("RON"),
    Schema_Literal("RUB"),
    Schema_Literal("SAR"),
    Schema_Literal("SEK"),
    Schema_Literal("SGD"),
    Schema_Literal("SIT"),
    Schema_Literal("SKK"),
    Schema_Literal("THB"),
    Schema_Literal("TND"),
    Schema_Literal("TRY"),
    Schema_Literal("TTD"),
    Schema_Literal("TWD"),
    Schema_Literal("TZS"),
    Schema_Literal("UAH"),
    Schema_Literal("USD"),
    Schema_Literal("UYU"),
    Schema_Literal("UZS"),
    Schema_Literal("VND"),
    Schema_Literal("XAF"),
    Schema_Literal("XCD"),
    Schema_Literal("XOF"),
    Schema_Literal("XPF"),
    Schema_Literal("ZAR"),
  ]).annotate({ identifier: "CurrencyCode" }),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const GetBenefitInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogName,
    Identifier: Schema_String.check(schemaPattern_5),
  }),
);

export type GetBenefitInput = typeof GetBenefitInput.Type;

export const AssociateBenefitApplicationResourceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      BenefitApplicationIdentifier: BenefitApplicationIdentifier,
      ResourceArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1600),
        schemaPattern_2,
      ),
    }),
  );

export type AssociateBenefitApplicationResourceInput =
  typeof AssociateBenefitApplicationResourceInput.Type;

export const CancelBenefitApplicationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      ClientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      Identifier: BenefitApplicationIdentifier,
      Reason: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern_3),
      ),
    }),
);

export type CancelBenefitApplicationInput =
  typeof CancelBenefitApplicationInput.Type;

export const DisassociateBenefitApplicationResourceInput =
  AssociateBenefitApplicationResourceInput;

export type DisassociateBenefitApplicationResourceInput =
  typeof DisassociateBenefitApplicationResourceInput.Type;

export const GetBenefitApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogName,
    Identifier: BenefitApplicationIdentifier,
  }),
);

export type GetBenefitApplicationInput = typeof GetBenefitApplicationInput.Type;

export const RecallBenefitApplicationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      ClientToken: Schema_optionalKey(Schema_String),
      Identifier: BenefitApplicationIdentifier,
      Reason: Schema_String,
    }),
);

export type RecallBenefitApplicationInput =
  typeof RecallBenefitApplicationInput.Type;

export const SubmitBenefitApplicationInput = GetBenefitApplicationInput;

export type SubmitBenefitApplicationInput =
  typeof SubmitBenefitApplicationInput.Type;

export const AmendBenefitApplicationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      ClientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      Revision: Schema_String,
      Identifier: BenefitApplicationIdentifier,
      AmendmentReason: Schema_String.check(Schema_isMaxCodePoints(1000)),
      Amendments: Schema_Array(Amendment),
    }),
);

export type AmendBenefitApplicationInput =
  typeof AmendBenefitApplicationInput.Type;

export const AssociateBenefitApplicationResourceOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(BenefitApplicationId),
      Arn: Schema_optionalKey(Schema_String),
      Revision: Schema_optionalKey(Schema_String),
    }),
  );

export type AssociateBenefitApplicationResourceOutput =
  typeof AssociateBenefitApplicationResourceOutput.Type;

export const CreateBenefitApplicationOutput =
  AssociateBenefitApplicationResourceOutput;

export type CreateBenefitApplicationOutput =
  typeof CreateBenefitApplicationOutput.Type;

export const DisassociateBenefitApplicationResourceOutput =
  AssociateBenefitApplicationResourceOutput;

export type DisassociateBenefitApplicationResourceOutput =
  typeof DisassociateBenefitApplicationResourceOutput.Type;

export const UpdateBenefitApplicationOutput =
  AssociateBenefitApplicationResourceOutput;

export type UpdateBenefitApplicationOutput =
  typeof UpdateBenefitApplicationOutput.Type;

export const GetBenefitOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Schema_String.check(schemaPattern_6)),
    Catalog: Schema_optionalKey(CatalogName),
    Arn: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ),
    Description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1000)),
    ),
    Programs: Schema_optionalKey(Schema_Array(Program)),
    FulfillmentTypes: Schema_optionalKey(Schema_Array(FulfillmentType)),
    BenefitRequestSchema: Schema_optionalKey(
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
    Status: Schema_optionalKey(BenefitStatus),
  }),
);

export type GetBenefitOutput = typeof GetBenefitOutput.Type;

export const ListBenefitsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogName,
    Programs: Schema_optionalKey(
      Schema_Array(Program).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
    ),
    FulfillmentTypes: Schema_optionalKey(
      Schema_Array(FulfillmentType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    Status: Schema_optionalKey(
      Schema_Array(BenefitStatus).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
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
    NextToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
    ),
  }),
);

export type ListBenefitsInput = typeof ListBenefitsInput.Type;

export const BenefitSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Schema_String.check(schemaPattern_6)),
    Catalog: Schema_optionalKey(CatalogName),
    Arn: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ),
    Description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1000)),
    ),
    Programs: Schema_optionalKey(Schema_Array(Program)),
    FulfillmentTypes: Schema_optionalKey(Schema_Array(FulfillmentType)),
    Status: Schema_optionalKey(BenefitStatus),
  }).annotate({ identifier: "BenefitSummary" }),
);

export type BenefitSummary = typeof BenefitSummary.Type;

export const GetBenefitAllocationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogName,
    Identifier: BenefitAllocationIdentifier,
  }),
);

export type GetBenefitAllocationInput = typeof GetBenefitAllocationInput.Type;

export const ListBenefitAllocationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      FulfillmentTypes: Schema_optionalKey(
        Schema_Array(FulfillmentType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
      BenefitIdentifiers: Schema_optionalKey(
        Schema_Array(BenefitId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      BenefitApplicationIdentifiers: Schema_optionalKey(
        Schema_Array(BenefitApplicationIdentifier).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      Status: Schema_optionalKey(
        Schema_Array(BenefitAllocationStatus).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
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
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    }),
);

export type ListBenefitAllocationsInput =
  typeof ListBenefitAllocationsInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: TaggableResourceArn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Message: Schema_String,
    Code: Schema_optionalKey(ValidationExceptionErrorCode),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Contact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Email: Schema_optionalKey(ContactEmail),
    FirstName: Schema_optionalKey(ContactFirstName),
    LastName: Schema_optionalKey(ContactLastName),
    BusinessTitle: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(80),
      ),
    ),
    Phone: Schema_optionalKey(Schema_String.annotate({ format: "password" })),
  }).annotate({ identifier: "Contact" }),
);

export type Contact = typeof Contact.Type;

export const FileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileURI: FileURI,
    BusinessUseCase: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FileInput" }),
);

export type FileInput = typeof FileInput.Type;

export const FileDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileURI: FileURI,
    BusinessUseCase: Schema_optionalKey(Schema_String),
    FileName: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    FileStatus: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
    ),
    FileStatusReason: Schema_optionalKey(Schema_String),
    FileType: Schema_optionalKey(FileType),
    CreatedBy: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "FileDetail" }),
);

export type FileDetail = typeof FileDetail.Type;

export const BenefitAllocationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(BenefitAllocationId),
    Catalog: Schema_optionalKey(CatalogName),
    Arn: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(BenefitAllocationStatus),
    StatusReason: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(BenefitAllocationName),
    BenefitId: Schema_optionalKey(BenefitId),
    BenefitApplicationId: Schema_optionalKey(BenefitApplicationId),
    FulfillmentTypes: Schema_optionalKey(Schema_Array(FulfillmentType)),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ExpiresAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ApplicableBenefitIds: Schema_optionalKey(Schema_Array(BenefitId)),
  }).annotate({ identifier: "BenefitAllocationSummary" }),
);

export type BenefitAllocationSummary = typeof BenefitAllocationSummary.Type;

export const AssociatedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_optionalKey(ResourceType),
    ResourceIdentifier: Schema_optionalKey(Schema_String),
    ResourceArn: Schema_optionalKey(Arn),
  }).annotate({ identifier: "AssociatedResource" }),
);

export type AssociatedResource = typeof AssociatedResource.Type;

export const BenefitApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_optionalKey(CatalogName),
    Name: Schema_optionalKey(BenefitApplicationName),
    Id: Schema_optionalKey(BenefitApplicationId),
    Arn: Schema_optionalKey(Schema_String),
    BenefitId: Schema_optionalKey(BenefitId),
    Programs: Schema_optionalKey(Schema_Array(Program)),
    FulfillmentTypes: Schema_optionalKey(Schema_Array(FulfillmentType)),
    Status: Schema_optionalKey(BenefitApplicationStatus),
    Stage: Schema_optionalKey(Schema_String),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    BenefitApplicationDetails: Schema_optionalKey(Attributes),
    AssociatedResources: Schema_optionalKey(Schema_Array(Arn)),
  }).annotate({ identifier: "BenefitApplicationSummary" }),
);

export type BenefitApplicationSummary = typeof BenefitApplicationSummary.Type;

export const MonetaryValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Amount: Schema_String,
    CurrencyCode: CurrencyCode,
  }).annotate({ identifier: "MonetaryValue" }),
);

export type MonetaryValue = typeof MonetaryValue.Type;

export const ListBenefitsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BenefitSummaries: Schema_optionalKey(Schema_Array(BenefitSummary)),
    NextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(2048)),
    ),
  }),
);

export type ListBenefitsOutput = typeof ListBenefitsOutput.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: ValidationExceptionReason,
    FieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: TaggableResourceArn,
    tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateBenefitApplicationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      ClientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      Name: Schema_optionalKey(BenefitApplicationName),
      Description: Schema_optionalKey(BenefitApplicationDescription),
      BenefitIdentifier: Schema_String.check(schemaPattern_5),
      FulfillmentTypes: Schema_optionalKey(Schema_Array(FulfillmentType)),
      BenefitApplicationDetails: Schema_optionalKey(
        Schema_Json.annotate({ expected: "JSON value" }),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      AssociatedResources: Schema_optionalKey(
        Schema_Array(Arn).check(Schema_isMaxLength(10)),
      ),
      PartnerContacts: Schema_optionalKey(
        Schema_Array(Contact).check(Schema_isMaxLength(1)),
      ),
      FileDetails: Schema_optionalKey(
        Schema_Array(FileInput).check(Schema_isMaxLength(30)),
      ),
    }),
);

export type CreateBenefitApplicationInput =
  typeof CreateBenefitApplicationInput.Type;

export const UpdateBenefitApplicationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      ClientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      Name: Schema_optionalKey(BenefitApplicationName),
      Description: Schema_optionalKey(BenefitApplicationDescription),
      Identifier: BenefitApplicationIdentifier,
      Revision: Schema_String,
      BenefitApplicationDetails: Schema_optionalKey(
        Schema_Json.annotate({ expected: "JSON value" }),
      ),
      PartnerContacts: Schema_optionalKey(
        Schema_Array(Contact).check(Schema_isMaxLength(1)),
      ),
      FileDetails: Schema_optionalKey(
        Schema_Array(FileInput).check(Schema_isMaxLength(30)),
      ),
    }),
);

export type UpdateBenefitApplicationInput =
  typeof UpdateBenefitApplicationInput.Type;

export const GetBenefitApplicationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(BenefitApplicationId),
      Arn: Schema_optionalKey(Arn),
      Catalog: Schema_optionalKey(CatalogName),
      BenefitId: Schema_optionalKey(BenefitId),
      Name: Schema_optionalKey(BenefitApplicationName),
      Description: Schema_optionalKey(BenefitApplicationDescription),
      FulfillmentTypes: Schema_optionalKey(Schema_Array(FulfillmentType)),
      BenefitApplicationDetails: Schema_optionalKey(
        Schema_Json.annotate({ expected: "JSON value" }),
      ),
      Programs: Schema_optionalKey(Schema_Array(Program)),
      Status: Schema_optionalKey(BenefitApplicationStatus),
      Stage: Schema_optionalKey(Schema_String),
      StatusReason: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(1000)),
      ),
      StatusReasonCode: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      StatusReasonCodes: Schema_optionalKey(
        Schema_Array(StatusReasonCode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Revision: Schema_optionalKey(Schema_String),
      AssociatedResources: Schema_optionalKey(
        Schema_Array(Arn).check(Schema_isMaxLength(10)),
      ),
      PartnerContacts: Schema_optionalKey(Schema_Array(Contact)),
      FileDetails: Schema_optionalKey(
        Schema_Array(FileDetail).check(Schema_isMaxLength(30)),
      ),
    }),
);

export type GetBenefitApplicationOutput =
  typeof GetBenefitApplicationOutput.Type;

export const ListBenefitAllocationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BenefitAllocationSummaries: Schema_optionalKey(
        Schema_Array(BenefitAllocationSummary),
      ),
      NextToken: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(2048)),
      ),
    }),
);

export type ListBenefitAllocationsOutput =
  typeof ListBenefitAllocationsOutput.Type;

export const ListBenefitApplicationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      Programs: Schema_optionalKey(
        Schema_Array(Program).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      FulfillmentTypes: Schema_optionalKey(
        Schema_Array(FulfillmentType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
      BenefitIdentifiers: Schema_optionalKey(
        Schema_Array(BenefitId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      Status: Schema_optionalKey(
        Schema_Array(BenefitApplicationStatus).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      Stages: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      AssociatedResources: Schema_optionalKey(Schema_Array(AssociatedResource)),
      AssociatedResourceArns: Schema_optionalKey(Schema_Array(Arn)),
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
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    }),
);

export type ListBenefitApplicationsInput =
  typeof ListBenefitApplicationsInput.Type;

export const ListBenefitApplicationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BenefitApplicationSummaries: Schema_optionalKey(
        Schema_Array(BenefitApplicationSummary),
      ),
      NextToken: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(2048)),
      ),
    }),
);

export type ListBenefitApplicationsOutput =
  typeof ListBenefitApplicationsOutput.Type;

export const IssuanceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IssuanceId: Schema_optionalKey(Schema_String),
    IssuanceAmount: Schema_optionalKey(MonetaryValue),
    IssuedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "IssuanceDetail" }),
);

export type IssuanceDetail = typeof IssuanceDetail.Type;

export const CreditCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String,
    Value: MonetaryValue,
    AwsCreditCode: Schema_String,
    Status: BenefitAllocationStatus,
    IssuedAt: Schema_String.annotate({ format: "date-time" }),
    ExpiresAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "CreditCode" }),
);

export type CreditCode = typeof CreditCode.Type;

export const DisbursementDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisbursedAmount: Schema_optionalKey(MonetaryValue),
    IssuanceDetails: Schema_optionalKey(IssuanceDetail),
  }).annotate({ identifier: "DisbursementDetails" }),
);

export type DisbursementDetails = typeof DisbursementDetails.Type;

export const ConsumableDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllocatedAmount: Schema_optionalKey(MonetaryValue),
    RemainingAmount: Schema_optionalKey(MonetaryValue),
    UtilizedAmount: Schema_optionalKey(MonetaryValue),
    IssuanceDetails: Schema_optionalKey(IssuanceDetail),
  }).annotate({ identifier: "ConsumableDetails" }),
);

export type ConsumableDetails = typeof ConsumableDetails.Type;

export const CreditDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllocatedAmount: MonetaryValue,
    IssuedAmount: MonetaryValue,
    Codes: Schema_Array(CreditCode),
  }).annotate({ identifier: "CreditDetails" }),
);

export type CreditDetails = typeof CreditDetails.Type;

export const FulfillmentDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        DisbursementDetails: DisbursementDetails,
      }).annotate({ title: "DisbursementDetails" }),
      Schema_Struct({
        ConsumableDetails: ConsumableDetails,
      }).annotate({ title: "ConsumableDetails" }),
      Schema_Struct({
        CreditDetails: CreditDetails,
      }).annotate({ title: "CreditDetails" }),
      Schema_Struct({
        AccessDetails: AccessDetails,
      }).annotate({ title: "AccessDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FulfillmentDetails" }),
);

export type FulfillmentDetails = typeof FulfillmentDetails.Type;

export const GetBenefitAllocationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(BenefitAllocationId),
    Catalog: Schema_optionalKey(CatalogName),
    Arn: Schema_optionalKey(BenefitAllocationArn),
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(BenefitAllocationStatus),
    StatusReason: Schema_optionalKey(Schema_String),
    BenefitApplicationId: Schema_optionalKey(BenefitApplicationId),
    BenefitId: Schema_optionalKey(BenefitId),
    FulfillmentType: Schema_optionalKey(FulfillmentType),
    ApplicableBenefitIds: Schema_optionalKey(Schema_Array(BenefitId)),
    FulfillmentDetail: Schema_optionalKey(FulfillmentDetails),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    StartsAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ExpiresAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type GetBenefitAllocationOutput = typeof GetBenefitAllocationOutput.Type;
