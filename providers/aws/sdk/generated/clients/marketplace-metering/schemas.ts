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
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9/=:_.@]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_/-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+ -=._:\\/@]+$", "u")),
);

export const DisabledApiException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    MeteringRecordId: Schema_optionalKey(Schema_String),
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "ProductCode" }),
  ),
);

export type ProductCode = typeof ProductCode.Type;

export const UsageDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "UsageDimension" }),
  ),
);

export type UsageDimension = typeof UsageDimension.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const Nonce = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "CustomerIdentifier" }),
  ),
);

export type CustomerIdentifier = typeof CustomerIdentifier.Type;

export const CustomerAWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "CustomerAWSAccountId" }),
  ),
);

export type CustomerAWSAccountId = typeof CustomerAWSAccountId.Type;

export const LicenseArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "LicenseArn" })),
);

export type LicenseArn = typeof LicenseArn.Type;

export const UsageRecordResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Success"),
    Schema_Literal("CustomerNotSubscribed"),
    Schema_Literal("DuplicateRecord"),
  ]).annotate({ identifier: "UsageRecordResultStatus" }),
);

export type UsageRecordResultStatus = typeof UsageRecordResultStatus.Type;

export const AgreementId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_6.annotate({ identifier: "AgreementId" }),
  ),
);

export type AgreementId = typeof AgreementId.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RegisterUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductCode: ProductCode,
    PublicKeyVersion: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Nonce: Schema_optionalKey(Nonce),
  }),
);

export type RegisterUsageRequest = typeof RegisterUsageRequest.Type;

export const RegisterUsageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PublicKeyRotationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Signature: Schema_optionalKey(NonEmptyString),
  }),
);

export type RegisterUsageResult = typeof RegisterUsageResult.Type;

export const ResolveCustomerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistrationToken: NonEmptyString,
  }),
);

export type ResolveCustomerRequest = typeof ResolveCustomerRequest.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AgreementId: Schema_optionalKey(AgreementId),
  }).annotate({ identifier: "Metadata" }),
);

export type Metadata = typeof Metadata.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ResolveCustomerResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomerIdentifier: Schema_optionalKey(CustomerIdentifier),
    ProductCode: Schema_optionalKey(ProductCode),
    CustomerAWSAccountId: Schema_optionalKey(CustomerAWSAccountId),
    LicenseArn: Schema_optionalKey(LicenseArn),
    Metadata: Schema_optionalKey(Metadata),
  }),
);

export type ResolveCustomerResult = typeof ResolveCustomerResult.Type;

export const UsageAllocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllocatedUsageQuantity: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
    ),
  }).annotate({ identifier: "UsageAllocation" }),
);

export type UsageAllocation = typeof UsageAllocation.Type;

export const MeterUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductCode: ProductCode,
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UsageDimension: UsageDimension,
    UsageQuantity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    DryRun: Schema_optionalKey(Schema_Boolean),
    UsageAllocations: Schema_optionalKey(
      Schema_Array(UsageAllocation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2500),
      ),
    ),
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type MeterUsageRequest = typeof MeterUsageRequest.Type;

export const UsageRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CustomerIdentifier: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
    ),
    Dimension: UsageDimension,
    Quantity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    UsageAllocations: Schema_optionalKey(
      Schema_Array(UsageAllocation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2500),
      ),
    ),
    CustomerAWSAccountId: Schema_optionalKey(CustomerAWSAccountId),
    LicenseArn: Schema_optionalKey(LicenseArn),
  }).annotate({ identifier: "UsageRecord" }),
);

export type UsageRecord = typeof UsageRecord.Type;

export const BatchMeterUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UsageRecords: Schema_Array(UsageRecord).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
    ),
    ProductCode: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
    ),
  }),
);

export type BatchMeterUsageRequest = typeof BatchMeterUsageRequest.Type;

export const UsageRecordResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UsageRecord: Schema_optionalKey(UsageRecord),
    MeteringRecordId: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(UsageRecordResultStatus),
  }).annotate({ identifier: "UsageRecordResult" }),
);

export type UsageRecordResult = typeof UsageRecordResult.Type;

export const BatchMeterUsageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Results: Schema_optionalKey(Schema_Array(UsageRecordResult)),
    UnprocessedRecords: Schema_optionalKey(
      Schema_Array(UsageRecord).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    ),
  }),
);

export type BatchMeterUsageResult = typeof BatchMeterUsageResult.Type;
