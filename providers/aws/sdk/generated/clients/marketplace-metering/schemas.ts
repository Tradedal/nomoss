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
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9/=:_.@]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(0|[1-9][0-9]{0,9})(\\.[0-9]{1,6})?$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_/-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9+ -=._:\\/@]+$", "u")),
);

export const DisabledApiException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type DisabledApiException = typeof DisabledApiException.Type;

export const InvalidCustomerIdentifierException = DisabledApiException;

export type InvalidCustomerIdentifierException =
  typeof InvalidCustomerIdentifierException.Type;

export const InvalidLicenseException = DisabledApiException;

export type InvalidLicenseException = typeof InvalidLicenseException.Type;

export const InvalidProductCodeException = DisabledApiException;

export type InvalidProductCodeException =
  typeof InvalidProductCodeException.Type;

export const InvalidTagException = DisabledApiException;

export type InvalidTagException = typeof InvalidTagException.Type;

export const InvalidUsageAllocationsException = DisabledApiException;

export type InvalidUsageAllocationsException =
  typeof InvalidUsageAllocationsException.Type;

export const InvalidUsageDimensionException = DisabledApiException;

export type InvalidUsageDimensionException =
  typeof InvalidUsageDimensionException.Type;

export const ThrottlingException = DisabledApiException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const TimestampOutOfBoundsException = DisabledApiException;

export type TimestampOutOfBoundsException =
  typeof TimestampOutOfBoundsException.Type;

export const InternalServiceErrorException = DisabledApiException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const MeterUsageResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MeteringRecordId: optionalKey(Schema_String),
  }),
);

export type MeterUsageResult = typeof MeterUsageResult.Type;

export const CustomerNotEntitledException = DisabledApiException;

export type CustomerNotEntitledException =
  typeof CustomerNotEntitledException.Type;

export const DuplicateRequestException = DisabledApiException;

export type DuplicateRequestException = typeof DuplicateRequestException.Type;

export const InvalidEndpointRegionException = DisabledApiException;

export type InvalidEndpointRegionException =
  typeof InvalidEndpointRegionException.Type;

export const IdempotencyConflictException = DisabledApiException;

export type IdempotencyConflictException =
  typeof IdempotencyConflictException.Type;

export const InvalidPublicKeyVersionException = DisabledApiException;

export type InvalidPublicKeyVersionException =
  typeof InvalidPublicKeyVersionException.Type;

export const InvalidRegionException = DisabledApiException;

export type InvalidRegionException = typeof InvalidRegionException.Type;

export const PlatformNotSupportedException = DisabledApiException;

export type PlatformNotSupportedException =
  typeof PlatformNotSupportedException.Type;

export const ExpiredTokenException = DisabledApiException;

export type ExpiredTokenException = typeof ExpiredTokenException.Type;

export const InvalidTokenException = DisabledApiException;

export type InvalidTokenException = typeof InvalidTokenException.Type;

export const ProductCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "ProductCode" }),
  ),
);

export type ProductCode = typeof ProductCode.Type;

export const UsageDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "UsageDimension" }),
  ),
);

export type UsageDimension = typeof UsageDimension.Type;

export const UsageQuantityAsDecimalString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(17),
      schemaPattern_4.annotate({ identifier: "UsageQuantityAsDecimalString" }),
    ),
);

export type UsageQuantityAsDecimalString =
  typeof UsageQuantityAsDecimalString.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const Nonce = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "Nonce" }),
  ),
);

export type Nonce = typeof Nonce.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const CustomerIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "CustomerIdentifier" }),
  ),
);

export type CustomerIdentifier = typeof CustomerIdentifier.Type;

export const CustomerAWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "CustomerAWSAccountId" }),
  ),
);

export type CustomerAWSAccountId = typeof CustomerAWSAccountId.Type;

export const LicenseArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "LicenseArn" })),
);

export type LicenseArn = typeof LicenseArn.Type;

export const UsageRecordResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Success"),
    Literal("CustomerNotSubscribed"),
    Literal("DuplicateRecord"),
  ]).annotate({ identifier: "UsageRecordResultStatus" }),
);

export type UsageRecordResultStatus = typeof UsageRecordResultStatus.Type;

export const AllocatedUsageQuantityAsDecimalString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(17),
      schemaPattern_4.annotate({
        identifier: "AllocatedUsageQuantityAsDecimalString",
      }),
    ),
  );

export type AllocatedUsageQuantityAsDecimalString =
  typeof AllocatedUsageQuantityAsDecimalString.Type;

export const AgreementId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "AgreementId" }),
  ),
);

export type AgreementId = typeof AgreementId.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_8.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RegisterUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductCode: ProductCode,
    PublicKeyVersion: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Nonce: optionalKey(Nonce),
  }),
);

export type RegisterUsageRequest = typeof RegisterUsageRequest.Type;

export const RegisterUsageResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PublicKeyRotationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Signature: optionalKey(NonEmptyString),
  }),
);

export type RegisterUsageResult = typeof RegisterUsageResult.Type;

export const ResolveCustomerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistrationToken: NonEmptyString,
  }),
);

export type ResolveCustomerRequest = typeof ResolveCustomerRequest.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgreementId: optionalKey(AgreementId),
  }).annotate({ identifier: "Metadata" }),
);

export type Metadata = typeof Metadata.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ResolveCustomerResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomerIdentifier: optionalKey(CustomerIdentifier),
    ProductCode: optionalKey(ProductCode),
    CustomerAWSAccountId: optionalKey(CustomerAWSAccountId),
    LicenseArn: optionalKey(LicenseArn),
    Metadata: optionalKey(Metadata),
  }),
);

export type ResolveCustomerResult = typeof ResolveCustomerResult.Type;

export const UsageAllocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllocatedUsageQuantity: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    AllocatedUsageQuantityAsDecimal: optionalKey(
      AllocatedUsageQuantityAsDecimalString,
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(5))),
  }).annotate({ identifier: "UsageAllocation" }),
);

export type UsageAllocation = typeof UsageAllocation.Type;

export const MeterUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductCode: ProductCode,
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UsageDimension: UsageDimension,
    UsageQuantity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    UsageQuantityAsDecimal: optionalKey(UsageQuantityAsDecimalString),
    DryRun: optionalKey(Schema_Boolean),
    UsageAllocations: optionalKey(
      Schema_Array(UsageAllocation).check(isMinLength(1), isMaxLength(2500)),
    ),
    ClientToken: optionalKey(ClientToken),
  }),
);

export type MeterUsageRequest = typeof MeterUsageRequest.Type;

export const UsageRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CustomerIdentifier: optionalKey(
      Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
    ),
    Dimension: UsageDimension,
    Quantity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    QuantityAsDecimal: optionalKey(UsageQuantityAsDecimalString),
    UsageAllocations: optionalKey(
      Schema_Array(UsageAllocation).check(isMinLength(1), isMaxLength(2500)),
    ),
    CustomerAWSAccountId: optionalKey(CustomerAWSAccountId),
    LicenseArn: optionalKey(LicenseArn),
  }).annotate({ identifier: "UsageRecord" }),
);

export type UsageRecord = typeof UsageRecord.Type;

export const BatchMeterUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UsageRecords: Schema_Array(UsageRecord).check(
      isMinLength(0),
      isMaxLength(25),
    ),
    ProductCode: optionalKey(
      Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
        schemaPattern,
      ),
    ),
  }),
);

export type BatchMeterUsageRequest = typeof BatchMeterUsageRequest.Type;

export const UsageRecordResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UsageRecord: optionalKey(UsageRecord),
    MeteringRecordId: optionalKey(Schema_String),
    Status: optionalKey(UsageRecordResultStatus),
  }).annotate({ identifier: "UsageRecordResult" }),
);

export type UsageRecordResult = typeof UsageRecordResult.Type;

export const BatchMeterUsageResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Results: optionalKey(Schema_Array(UsageRecordResult)),
    UnprocessedRecords: optionalKey(
      Schema_Array(UsageRecord).check(isMinLength(0), isMaxLength(25)),
    ),
  }),
);

export type BatchMeterUsageResult = typeof BatchMeterUsageResult.Type;
