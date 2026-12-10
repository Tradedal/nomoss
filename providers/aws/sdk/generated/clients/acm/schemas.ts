// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)*[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^-{5}BEGIN PRIVATE KEY-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END PRIVATE KEY-{5}(\\u000D?\\u000A)?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:certificate\\/[\\w+=,.@-]+",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\w+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm-pca:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^Z[A-Z0-9]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9a-f]{2}(:[0-9a-f]{2}){1,19}$", "u"),
  ),
);

export const InvalidArnException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }),
);

export type InvalidArnException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidParameterException = InvalidArnException;

export type InvalidParameterException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidTagException = InvalidArnException;

export type InvalidTagException = {
  readonly message?: typeof Schema.String.Type;
};

export const ResourceNotFoundException = InvalidArnException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const TagPolicyException = InvalidArnException;

export type TagPolicyException = {
  readonly message?: typeof Schema.String.Type;
};

export const TooManyTagsException = InvalidArnException;

export type TooManyTagsException = {
  readonly message?: typeof Schema.String.Type;
};

export const ValidationException = InvalidArnException;

export type ValidationException = {
  readonly message?: typeof Schema.String.Type;
};

export const ConflictException = InvalidArnException;

export type ConflictException = {
  readonly message?: typeof Schema.String.Type;
};

export const ServiceQuotaExceededException = InvalidArnException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InternalServerException = InvalidArnException;

export type InternalServerException = {
  readonly message?: typeof Schema.String.Type;
};

export const ResourceInUseException = InvalidArnException;

export type ResourceInUseException = {
  readonly message?: typeof Schema.String.Type;
};

export const RequestInProgressException = InvalidArnException;

export type RequestInProgressException = {
  readonly message?: typeof Schema.String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
);

export type Unit = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Never.Type>
>;

export const GetAcmeExternalAccountBindingCredentialsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      KeyId: Schema.optionalKey(Schema.String),
      MacKey: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
    }),
  );

export type GetAcmeExternalAccountBindingCredentialsResponse = {
  readonly KeyId?: typeof Schema.String.Type;
  readonly MacKey?: typeof Schema.String.Type;
};

export const LimitExceededException = InvalidArnException;

export type LimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const ListAcmeEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListAcmeEndpointsRequest = {
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const InvalidArgsException = InvalidArnException;

export type InvalidArgsException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidDomainValidationOptionsException = InvalidArnException;

export type InvalidDomainValidationOptionsException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidStateException = InvalidArnException;

export type InvalidStateException = {
  readonly message?: typeof Schema.String.Type;
};

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Schema.String.Type;

export const ThrottlingReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reason: Schema.optionalKey(Schema.String),
    resource: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ThrottlingReason" }),
);

export type ThrottlingReason = {
  readonly reason?: typeof Schema.String.Type;
  readonly resource?: typeof Schema.String.Type;
};

export const AcmeEndpointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_2.annotate({ identifier: "AcmeEndpointArn" }),
  ),
);

export type AcmeEndpointArn = typeof Schema.String.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(253).annotate({
      expected: "a string with at most 253 code points",
    }),
    schemaPattern_3.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof Schema.String.Type;

export const AcmeDomainValidationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_4.annotate({ identifier: "AcmeDomainValidationArn" }),
  ),
);

export type AcmeDomainValidationArn = typeof Schema.String.Type;

export const AcmeAuthorizationBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("PRE_APPROVED").annotate({
    identifier: "AcmeAuthorizationBehavior",
  }),
);

export type AcmeAuthorizationBehavior = "PRE_APPROVED";

export const AcmeContact: Schema.Codec<AcmeContact> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("REQUIRED"),
      Schema.Literal("NOT_REQUIRED"),
    ]).annotate({ identifier: "AcmeContact" }),
  );

export type AcmeContact = "REQUIRED" | "NOT_REQUIRED";

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_5.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof Schema.String.Type;

export const AcmeExternalAccountBindingArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
      schemaPattern_6.annotate({ identifier: "AcmeExternalAccountBindingArn" }),
    ),
);

export type AcmeExternalAccountBindingArn = typeof Schema.String.Type;

export const PassphraseBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      expected: "a string with at least 4 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "PassphraseBlob",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type PassphraseBlob = typeof Schema.String.Type;

export const CertificateBody = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32768).annotate({
      expected: "a string with at most 32768 code points",
    }),
    schemaPattern_7.annotate({ identifier: "CertificateBody" }),
  ),
);

export type CertificateBody = typeof Schema.String.Type;

export const CertificateChain = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2097152).annotate({
      expected: "a string with at most 2097152 code points",
    }),
    schemaPattern_8.annotate({ identifier: "CertificateChain" }),
  ),
);

export type CertificateChain = typeof Schema.String.Type;

export const PrivateKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(524288).annotate({
      expected: "a string with at most 524288 code points",
    }),
    schemaPattern_9.annotate({ identifier: "PrivateKey" }),
  ),
);

export type PrivateKey = typeof Schema.String.Type;

export const ExpiryEventsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DaysBeforeExpiry: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "ExpiryEventsConfiguration" }),
);

export type ExpiryEventsConfiguration = {
  readonly DaysBeforeExpiry?: typeof Schema.Number.Type;
};

export const CertificateBodyBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32768).annotate({
      identifier: "CertificateBodyBlob",
      expected: "a string with at most 32768 code points",
    }),
  ),
);

export type CertificateBodyBlob = typeof Schema.String.Type;

export const PrivateKeyBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      identifier: "PrivateKeyBlob",
      expected: "a string with at most 8192 code points",
    }),
  ),
);

export type PrivateKeyBlob = typeof Schema.String.Type;

export const CertificateChainBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2097152).annotate({
      identifier: "CertificateChainBlob",
      expected: "a string with at most 2097152 code points",
    }),
  ),
);

export type CertificateChainBlob = typeof Schema.String.Type;

export const CertificateArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_10.annotate({ identifier: "CertificateArn" }),
  ),
);

export type CertificateArn = typeof Schema.String.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
    schemaPattern_11.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema.String.Type;

export const CertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING_VALIDATION"),
    Schema.Literal("ISSUED"),
    Schema.Literal("INACTIVE"),
    Schema.Literal("EXPIRED"),
    Schema.Literal("VALIDATION_TIMED_OUT"),
    Schema.Literal("REVOKED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "CertificateStatus" }),
);

export type CertificateStatus =
  | "PENDING_VALIDATION"
  | "ISSUED"
  | "INACTIVE"
  | "EXPIRED"
  | "VALIDATION_TIMED_OUT"
  | "REVOKED"
  | "FAILED";

export const CertificateKeyPairOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS_MANAGED"),
    Schema.Literal("ACME"),
    Schema.Literal("CUSTOMER_PROVIDED"),
  ]).annotate({ identifier: "CertificateKeyPairOrigin" }),
);

export type CertificateKeyPairOrigin =
  | "AWS_MANAGED"
  | "ACME"
  | "CUSTOMER_PROVIDED";

export const SortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("CREATED_AT").annotate({ identifier: "SortBy" }),
);

export type SortBy = "CREATED_AT";

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ASCENDING"),
    Schema.Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = "ASCENDING" | "DESCENDING";

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_12.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof Schema.String.Type;

export const DomainNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(253).annotate({
      expected: "a string with at most 253 code points",
    }),
    schemaPattern_13.annotate({ identifier: "DomainNameString" }),
  ),
);

export type DomainNameString = typeof Schema.String.Type;

export const ValidationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EMAIL"),
    Schema.Literal("DNS"),
    Schema.Literal("HTTP"),
  ]).annotate({ identifier: "ValidationMethod" }),
);

export type ValidationMethod = "EMAIL" | "DNS" | "HTTP";

export const PcaArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_14.annotate({ identifier: "PcaArn" }),
  ),
);

export type PcaArn = typeof Schema.String.Type;

export const KeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RSA_1024"),
    Schema.Literal("RSA_2048"),
    Schema.Literal("RSA_3072"),
    Schema.Literal("RSA_4096"),
    Schema.Literal("EC_prime256v1"),
    Schema.Literal("EC_secp384r1"),
    Schema.Literal("EC_secp521r1"),
  ]).annotate({ identifier: "KeyAlgorithm" }),
);

export type KeyAlgorithm =
  | "RSA_1024"
  | "RSA_2048"
  | "RSA_3072"
  | "RSA_4096"
  | "EC_prime256v1"
  | "EC_secp384r1"
  | "EC_secp521r1";

export const CertificateManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("CLOUDFRONT").annotate({ identifier: "CertificateManagedBy" }),
);

export type CertificateManagedBy = "CLOUDFRONT";

export const RevocationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("UNSPECIFIED"),
    Schema.Literal("KEY_COMPROMISE"),
    Schema.Literal("CA_COMPROMISE"),
    Schema.Literal("AFFILIATION_CHANGED"),
    Schema.Literal("SUPERCEDED"),
    Schema.Literal("SUPERSEDED"),
    Schema.Literal("CESSATION_OF_OPERATION"),
    Schema.Literal("CERTIFICATE_HOLD"),
    Schema.Literal("REMOVE_FROM_CRL"),
    Schema.Literal("PRIVILEGE_WITHDRAWN"),
    Schema.Literal("A_A_COMPROMISE"),
  ]).annotate({ identifier: "RevocationReason" }),
);

export type RevocationReason =
  | "UNSPECIFIED"
  | "KEY_COMPROMISE"
  | "CA_COMPROMISE"
  | "AFFILIATION_CHANGED"
  | "SUPERCEDED"
  | "SUPERSEDED"
  | "CESSATION_OF_OPERATION"
  | "CERTIFICATE_HOLD"
  | "REMOVE_FROM_CRL"
  | "PRIVILEGE_WITHDRAWN"
  | "A_A_COMPROMISE";

export const SearchCertificatesSortBy: Schema.Codec<SearchCertificatesSortBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("CREATED_AT"),
      Schema.Literal("NOT_AFTER"),
      Schema.Literal("STATUS"),
      Schema.Literal("RENEWAL_STATUS"),
      Schema.Literal("EXPORTED"),
      Schema.Literal("IN_USE"),
      Schema.Literal("NOT_BEFORE"),
      Schema.Literal("KEY_ALGORITHM"),
      Schema.Literal("TYPE"),
      Schema.Literal("CERTIFICATE_ARN"),
      Schema.Literal("COMMON_NAME"),
      Schema.Literal("REVOKED_AT"),
      Schema.Literal("RENEWAL_ELIGIBILITY"),
      Schema.Literal("ISSUED_AT"),
      Schema.Literal("MANAGED_BY"),
      Schema.Literal("EXPORT_OPTION"),
      Schema.Literal("VALIDATION_METHOD"),
      Schema.Literal("IMPORTED_AT"),
      Schema.Literal("ACME_ENDPOINT_ARN"),
      Schema.Literal("ACME_ACCOUNT_ID"),
      Schema.Literal("CERTIFICATE_KEY_PAIR_ORIGIN"),
    ]).annotate({ identifier: "SearchCertificatesSortBy" }),
  );

export type SearchCertificatesSortBy =
  | "CREATED_AT"
  | "NOT_AFTER"
  | "STATUS"
  | "RENEWAL_STATUS"
  | "EXPORTED"
  | "IN_USE"
  | "NOT_BEFORE"
  | "KEY_ALGORITHM"
  | "TYPE"
  | "CERTIFICATE_ARN"
  | "COMMON_NAME"
  | "REVOKED_AT"
  | "RENEWAL_ELIGIBILITY"
  | "ISSUED_AT"
  | "MANAGED_BY"
  | "EXPORT_OPTION"
  | "VALIDATION_METHOD"
  | "IMPORTED_AT"
  | "ACME_ENDPOINT_ARN"
  | "ACME_ACCOUNT_ID"
  | "CERTIFICATE_KEY_PAIR_ORIGIN";

export const SearchCertificatesSortOrder: Schema.Codec<SearchCertificatesSortOrder> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ASCENDING"),
      Schema.Literal("DESCENDING"),
    ]).annotate({ identifier: "SearchCertificatesSortOrder" }),
  );

export type SearchCertificatesSortOrder = "ASCENDING" | "DESCENDING";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_15.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema.String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_15.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema.String.Type;

export const TimeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MINUTES"),
    Schema.Literal("HOURS"),
    Schema.Literal("DAYS"),
  ]).annotate({ identifier: "TimeType" }),
);

export type TimeType = "MINUTES" | "HOURS" | "DAYS";

export const AcmeAccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("VALID"),
    Schema.Literal("DEACTIVATED"),
    Schema.Literal("REVOKED"),
  ]).annotate({ identifier: "AcmeAccountStatus" }),
);

export type AcmeAccountStatus = "VALID" | "DEACTIVATED" | "REVOKED";

export const PrevalidationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("DNS_PREVALIDATION").annotate({
    identifier: "PrevalidationType",
  }),
);

export type PrevalidationType = "DNS_PREVALIDATION";

export const AcmeDomainValidationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("VALIDATING"),
    Schema.Literal("VALID"),
    Schema.Literal("INVALID"),
    Schema.Literal("DELETING"),
  ]).annotate({ identifier: "AcmeDomainValidationStatus" }),
);

export type AcmeDomainValidationStatus =
  | "VALIDATING"
  | "VALID"
  | "INVALID"
  | "DELETING";

export const AcmeEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("DELETING"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "AcmeEndpointStatus" }),
);

export type AcmeEndpointStatus = "CREATING" | "ACTIVE" | "DELETING" | "FAILED";

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NO_AVAILABLE_CONTACTS"),
    Schema.Literal("ADDITIONAL_VERIFICATION_REQUIRED"),
    Schema.Literal("DOMAIN_NOT_ALLOWED"),
    Schema.Literal("INVALID_PUBLIC_DOMAIN"),
    Schema.Literal("DOMAIN_VALIDATION_DENIED"),
    Schema.Literal("CAA_ERROR"),
    Schema.Literal("PCA_LIMIT_EXCEEDED"),
    Schema.Literal("PCA_INVALID_ARN"),
    Schema.Literal("PCA_INVALID_STATE"),
    Schema.Literal("PCA_REQUEST_FAILED"),
    Schema.Literal("PCA_NAME_CONSTRAINTS_VALIDATION"),
    Schema.Literal("PCA_RESOURCE_NOT_FOUND"),
    Schema.Literal("PCA_INVALID_ARGS"),
    Schema.Literal("PCA_INVALID_DURATION"),
    Schema.Literal("PCA_ACCESS_DENIED"),
    Schema.Literal("SLR_NOT_FOUND"),
    Schema.Literal("OTHER"),
  ]).annotate({ identifier: "FailureReason" }),
);

export type FailureReason =
  | "NO_AVAILABLE_CONTACTS"
  | "ADDITIONAL_VERIFICATION_REQUIRED"
  | "DOMAIN_NOT_ALLOWED"
  | "INVALID_PUBLIC_DOMAIN"
  | "DOMAIN_VALIDATION_DENIED"
  | "CAA_ERROR"
  | "PCA_LIMIT_EXCEEDED"
  | "PCA_INVALID_ARN"
  | "PCA_INVALID_STATE"
  | "PCA_REQUEST_FAILED"
  | "PCA_NAME_CONSTRAINTS_VALIDATION"
  | "PCA_RESOURCE_NOT_FOUND"
  | "PCA_INVALID_ARGS"
  | "PCA_INVALID_DURATION"
  | "PCA_ACCESS_DENIED"
  | "SLR_NOT_FOUND"
  | "OTHER";

export const CertificateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IMPORTED"),
    Schema.Literal("AMAZON_ISSUED"),
    Schema.Literal("PRIVATE"),
  ]).annotate({ identifier: "CertificateType" }),
);

export type CertificateType = "IMPORTED" | "AMAZON_ISSUED" | "PRIVATE";

export const RenewalEligibility = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ELIGIBLE"),
    Schema.Literal("INELIGIBLE"),
  ]).annotate({ identifier: "RenewalEligibility" }),
);

export type RenewalEligibility = "ELIGIBLE" | "INELIGIBLE";

export const AcmeAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "AcmeAccountId",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type AcmeAccountId = typeof Schema.String.Type;

export const ExtendedKeyUsageName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TLS_WEB_SERVER_AUTHENTICATION"),
    Schema.Literal("TLS_WEB_CLIENT_AUTHENTICATION"),
    Schema.Literal("CODE_SIGNING"),
    Schema.Literal("EMAIL_PROTECTION"),
    Schema.Literal("TIME_STAMPING"),
    Schema.Literal("OCSP_SIGNING"),
    Schema.Literal("IPSEC_END_SYSTEM"),
    Schema.Literal("IPSEC_TUNNEL"),
    Schema.Literal("IPSEC_USER"),
    Schema.Literal("ANY"),
    Schema.Literal("NONE"),
    Schema.Literal("CUSTOM"),
  ]).annotate({ identifier: "ExtendedKeyUsageName" }),
);

export type ExtendedKeyUsageName =
  | "TLS_WEB_SERVER_AUTHENTICATION"
  | "TLS_WEB_CLIENT_AUTHENTICATION"
  | "CODE_SIGNING"
  | "EMAIL_PROTECTION"
  | "TIME_STAMPING"
  | "OCSP_SIGNING"
  | "IPSEC_END_SYSTEM"
  | "IPSEC_TUNNEL"
  | "IPSEC_USER"
  | "ANY"
  | "NONE"
  | "CUSTOM";

export const KeyUsageName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DIGITAL_SIGNATURE"),
    Schema.Literal("NON_REPUDIATION"),
    Schema.Literal("KEY_ENCIPHERMENT"),
    Schema.Literal("DATA_ENCIPHERMENT"),
    Schema.Literal("KEY_AGREEMENT"),
    Schema.Literal("CERTIFICATE_SIGNING"),
    Schema.Literal("CRL_SIGNING"),
    Schema.Literal("ENCIPHER_ONLY"),
    Schema.Literal("DECIPHER_ONLY"),
    Schema.Literal("ANY"),
    Schema.Literal("CUSTOM"),
  ]).annotate({ identifier: "KeyUsageName" }),
);

export type KeyUsageName =
  | "DIGITAL_SIGNATURE"
  | "NON_REPUDIATION"
  | "KEY_ENCIPHERMENT"
  | "DATA_ENCIPHERMENT"
  | "KEY_AGREEMENT"
  | "CERTIFICATE_SIGNING"
  | "CRL_SIGNING"
  | "ENCIPHER_ONLY"
  | "DECIPHER_ONLY"
  | "ANY"
  | "CUSTOM";

export const CertificateExport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "CertificateExport" }),
);

export type CertificateExport = "ENABLED" | "DISABLED";

export const CertificateTransparencyLoggingPreference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "CertificateTransparencyLoggingPreference" }),
  );

export type CertificateTransparencyLoggingPreference = "ENABLED" | "DISABLED";

export const HostedZoneId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_16.annotate({ identifier: "HostedZoneId" }),
  ),
);

export type HostedZoneId = typeof Schema.String.Type;

export const PublicKeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RSA_2048"),
    Schema.Literal("EC_prime256v1"),
    Schema.Literal("EC_secp384r1"),
  ]).annotate({ identifier: "PublicKeyAlgorithm" }),
);

export type PublicKeyAlgorithm = "RSA_2048" | "EC_prime256v1" | "EC_secp384r1";

export const AcmeDomainValidationFailureReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ACCESS_DENIED"),
      Schema.Literal("DOMAIN_MISMATCH"),
      Schema.Literal("DOMAIN_NOT_ALLOWED"),
      Schema.Literal("ENDPOINT_NOT_ACTIVE"),
      Schema.Literal("HOSTED_ZONE_NOT_FOUND"),
      Schema.Literal("INTERNAL_FAILURE"),
      Schema.Literal("INVALID_CHANGE_BATCH"),
      Schema.Literal("INVALID_PUBLIC_DOMAIN"),
      Schema.Literal("TIMED_OUT"),
    ]).annotate({ identifier: "AcmeDomainValidationFailureReason" }),
  );

export type AcmeDomainValidationFailureReason =
  | "ACCESS_DENIED"
  | "DOMAIN_MISMATCH"
  | "DOMAIN_NOT_ALLOWED"
  | "ENDPOINT_NOT_ACTIVE"
  | "HOSTED_ZONE_NOT_FOUND"
  | "INTERNAL_FAILURE"
  | "INVALID_CHANGE_BATCH"
  | "INVALID_PUBLIC_DOMAIN"
  | "TIMED_OUT";

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING_VALIDATION"),
    Schema.Literal("SUCCESS"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = "PENDING_VALIDATION" | "SUCCESS" | "FAILED";

export const HttpRedirect = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RedirectFrom: Schema.optionalKey(Schema.String),
    RedirectTo: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "HttpRedirect" }),
);

export type HttpRedirect = {
  readonly RedirectFrom?: typeof Schema.String.Type;
  readonly RedirectTo?: typeof Schema.String.Type;
};

export const RenewalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING_AUTO_RENEWAL"),
    Schema.Literal("PENDING_VALIDATION"),
    Schema.Literal("SUCCESS"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "RenewalStatus" }),
);

export type RenewalStatus =
  | "PENDING_AUTO_RENEWAL"
  | "PENDING_VALIDATION"
  | "SUCCESS"
  | "FAILED";

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING_DOMAIN_VALIDATION"),
    Schema.Literal("SUCCESS"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = "PENDING_DOMAIN_VALIDATION" | "SUCCESS" | "FAILED";

export const UpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("DOMAIN_VALIDATION_METHOD").annotate({
    identifier: "UpdateType",
  }),
);

export type UpdateType = "DOMAIN_VALIDATION_METHOD";

export const SerialNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(59).annotate({
      expected: "a string with at most 59 code points",
    }),
    schemaPattern_17.annotate({ identifier: "SerialNumber" }),
  ),
);

export type SerialNumber = typeof Schema.String.Type;

export const DomainScopeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "DomainScopeOption" }),
);

export type DomainScopeOption = "ENABLED" | "DISABLED";

export const RecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("CNAME").annotate({ identifier: "RecordType" }),
);

export type RecordType = "CNAME";

export const TimestampRange = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "TimestampRange" }),
);

export type TimestampRange = {
  readonly Start?: typeof Schema.Number.Type;
  readonly End?: typeof Schema.Number.Type;
};

export const CustomAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ObjectIdentifier: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CustomAttribute" }),
);

export type CustomAttribute = {
  readonly ObjectIdentifier?: typeof Schema.String.Type;
  readonly Value?: typeof Schema.String.Type;
};

export const OtherName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ObjectIdentifier: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "OtherName" }),
);

export type OtherName = {
  readonly ObjectIdentifier?: typeof Schema.String.Type;
  readonly Value?: typeof Schema.String.Type;
};

export const FilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "FilterString",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type FilterString = typeof Schema.String.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("CONTAINS"), Schema.Literal("EQUALS")]).annotate(
    { identifier: "ComparisonOperator" },
  ),
);

export type ComparisonOperator = "CONTAINS" | "EQUALS";

export const DeleteCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateArn: Arn,
  }),
);

export type DeleteCertificateRequest = {
  readonly CertificateArn: Arn;
};

export const DescribeCertificateRequest = DeleteCertificateRequest;

export type DescribeCertificateRequest = {
  readonly CertificateArn: Arn;
};

export const GetCertificateRequest = DeleteCertificateRequest;

export type GetCertificateRequest = {
  readonly CertificateArn: Arn;
};

export const ImportCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateArn: Schema.optionalKey(Arn),
  }),
);

export type ImportCertificateResponse = {
  readonly CertificateArn?: Arn;
};

export const ListTagsForCertificateRequest = DeleteCertificateRequest;

export type ListTagsForCertificateRequest = {
  readonly CertificateArn: Arn;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceArn: Arn;
};

export const RenewCertificateRequest = DeleteCertificateRequest;

export type RenewCertificateRequest = {
  readonly CertificateArn: Arn;
};

export const RequestCertificateResponse = ImportCertificateResponse;

export type RequestCertificateResponse = {
  readonly CertificateArn?: Arn;
};

export const RevokeCertificateResponse = ImportCertificateResponse;

export type RevokeCertificateResponse = {
  readonly CertificateArn?: Arn;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    throttlingReasons: Schema.optionalKey(Schema.Array(ThrottlingReason)),
  }),
);

export type ThrottlingException = {
  readonly message?: typeof Schema.String.Type;
  readonly throttlingReasons?: ReadonlyArray<ThrottlingReason>;
};

export const CreateAcmeEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeEndpointArn: Schema.optionalKey(AcmeEndpointArn),
  }),
);

export type CreateAcmeEndpointResponse = {
  readonly AcmeEndpointArn?: AcmeEndpointArn;
};

export const DeleteAcmeEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeEndpointArn: AcmeEndpointArn,
  }),
);

export type DeleteAcmeEndpointRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const DescribeAcmeAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeEndpointArn: AcmeEndpointArn,
    AccountUrl: Schema.String,
  }),
);

export type DescribeAcmeAccountRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly AccountUrl: typeof Schema.String.Type;
};

export const DescribeAcmeEndpointRequest = DeleteAcmeEndpointRequest;

export type DescribeAcmeEndpointRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const ListAcmeAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    AcmeEndpointArn: AcmeEndpointArn,
  }),
);

export type ListAcmeAccountsRequest = {
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const ListAcmeDomainValidationsRequest = ListAcmeAccountsRequest;

export type ListAcmeDomainValidationsRequest = {
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const ListAcmeExternalAccountBindingsRequest = ListAcmeAccountsRequest;

export type ListAcmeExternalAccountBindingsRequest = {
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const RevokeAcmeAccountRequest = DescribeAcmeAccountRequest;

export type RevokeAcmeAccountRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly AccountUrl: typeof Schema.String.Type;
};

export const CreateAcmeDomainValidationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AcmeDomainValidationArn: AcmeDomainValidationArn,
    }),
  );

export type CreateAcmeDomainValidationResponse = {
  readonly AcmeDomainValidationArn: AcmeDomainValidationArn;
};

export const DeleteAcmeDomainValidationRequest =
  CreateAcmeDomainValidationResponse;

export type DeleteAcmeDomainValidationRequest = {
  readonly AcmeDomainValidationArn: AcmeDomainValidationArn;
};

export const DescribeAcmeDomainValidationRequest =
  CreateAcmeDomainValidationResponse;

export type DescribeAcmeDomainValidationRequest = {
  readonly AcmeDomainValidationArn: AcmeDomainValidationArn;
};

export const DeleteAcmeExternalAccountBindingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AcmeExternalAccountBindingArn: AcmeExternalAccountBindingArn,
    }),
  );

export type DeleteAcmeExternalAccountBindingRequest = {
  readonly AcmeExternalAccountBindingArn: AcmeExternalAccountBindingArn;
};

export const DescribeAcmeExternalAccountBindingRequest =
  DeleteAcmeExternalAccountBindingRequest;

export type DescribeAcmeExternalAccountBindingRequest = {
  readonly AcmeExternalAccountBindingArn: AcmeExternalAccountBindingArn;
};

export const GetAcmeExternalAccountBindingCredentialsRequest =
  DeleteAcmeExternalAccountBindingRequest;

export type GetAcmeExternalAccountBindingCredentialsRequest = {
  readonly AcmeExternalAccountBindingArn: AcmeExternalAccountBindingArn;
};

export const RevokeAcmeExternalAccountBindingRequest =
  DeleteAcmeExternalAccountBindingRequest;

export type RevokeAcmeExternalAccountBindingRequest = {
  readonly AcmeExternalAccountBindingArn: AcmeExternalAccountBindingArn;
};

export const AcmeExternalAccountBinding = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeExternalAccountBindingArn: Schema.optionalKey(
      AcmeExternalAccountBindingArn,
    ),
    AcmeEndpointArn: Schema.optionalKey(AcmeEndpointArn),
    RoleArn: Schema.optionalKey(RoleArn),
    ExpiresAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RevokedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastUsedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AcmeExternalAccountBinding" }),
);

export type AcmeExternalAccountBinding = {
  readonly AcmeExternalAccountBindingArn?: AcmeExternalAccountBindingArn;
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly RoleArn?: RoleArn;
  readonly ExpiresAt?: typeof Schema.Number.Type;
  readonly RevokedAt?: typeof Schema.Number.Type;
  readonly LastUsedAt?: typeof Schema.Number.Type;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly UpdatedAt?: typeof Schema.Number.Type;
};

export const AcmeExternalAccountBindingSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AcmeExternalAccountBindingArn: Schema.optionalKey(
        AcmeExternalAccountBindingArn,
      ),
      AcmeEndpointArn: Schema.optionalKey(AcmeEndpointArn),
      RoleArn: Schema.optionalKey(RoleArn),
      ExpiresAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      RevokedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LastUsedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      CreatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      UpdatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "AcmeExternalAccountBindingSummary" }),
  );

export type AcmeExternalAccountBindingSummary = {
  readonly AcmeExternalAccountBindingArn?: AcmeExternalAccountBindingArn;
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly RoleArn?: RoleArn;
  readonly ExpiresAt?: typeof Schema.Number.Type;
  readonly RevokedAt?: typeof Schema.Number.Type;
  readonly LastUsedAt?: typeof Schema.Number.Type;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly UpdatedAt?: typeof Schema.Number.Type;
};

export const ExportCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateArn: Arn,
    Passphrase: PassphraseBlob,
  }),
);

export type ExportCertificateRequest = {
  readonly CertificateArn: Arn;
  readonly Passphrase: PassphraseBlob;
};

export const GetCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Certificate: Schema.optionalKey(CertificateBody),
    CertificateChain: Schema.optionalKey(CertificateChain),
  }),
);

export type GetCertificateResponse = {
  readonly Certificate?: CertificateBody;
  readonly CertificateChain?: CertificateChain;
};

export const ExportCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Certificate: Schema.optionalKey(CertificateBody),
    CertificateChain: Schema.optionalKey(CertificateChain),
    PrivateKey: Schema.optionalKey(PrivateKey),
  }),
);

export type ExportCertificateResponse = {
  readonly Certificate?: CertificateBody;
  readonly CertificateChain?: CertificateChain;
  readonly PrivateKey?: PrivateKey;
};

export const GetAccountConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ExpiryEvents: Schema.optionalKey(ExpiryEventsConfiguration),
    }),
);

export type GetAccountConfigurationResponse = {
  readonly ExpiryEvents?: ExpiryEventsConfiguration;
};

export const ListCertificateDomainValidationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CertificateArn: CertificateArn,
      NextToken: Schema.optionalKey(NextToken),
      MaxItems: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListCertificateDomainValidationsRequest = {
  readonly CertificateArn: CertificateArn;
  readonly NextToken?: NextToken;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const PutAccountConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ExpiryEvents: Schema.optionalKey(ExpiryEventsConfiguration),
      IdempotencyToken: IdempotencyToken,
    }),
);

export type PutAccountConfigurationRequest = {
  readonly ExpiryEvents?: ExpiryEventsConfiguration;
  readonly IdempotencyToken: IdempotencyToken;
};

export const ResendValidationEmailRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CertificateArn: Arn,
      Domain: DomainNameString,
      ValidationDomain: DomainNameString,
    }),
);

export type ResendValidationEmailRequest = {
  readonly CertificateArn: Arn;
  readonly Domain: DomainNameString;
  readonly ValidationDomain: DomainNameString;
};

export const DomainValidationOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainNameString,
    ValidationDomain: DomainNameString,
  }).annotate({ identifier: "DomainValidationOption" }),
);

export type DomainValidationOption = {
  readonly DomainName: DomainNameString;
  readonly ValidationDomain: DomainNameString;
};

export const EmailValidationChallenge = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ValidationEmails: Schema.optionalKey(Schema.Array(Schema.String)),
    ValidationDomain: Schema.optionalKey(DomainNameString),
  }).annotate({ identifier: "EmailValidationChallenge" }),
);

export type EmailValidationChallenge = {
  readonly ValidationEmails?: ReadonlyArray<typeof Schema.String.Type>;
  readonly ValidationDomain?: DomainNameString;
};

export const DomainValidationMethodUpdateSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      From: Schema.optionalKey(ValidationMethod),
      To: Schema.optionalKey(ValidationMethod),
    }).annotate({ identifier: "DomainValidationMethodUpdateSummary" }),
  );

export type DomainValidationMethodUpdateSummary = {
  readonly From?: ValidationMethod;
  readonly To?: ValidationMethod;
};

export const RevokeCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateArn: Arn,
    RevocationReason: RevocationReason,
  }),
);

export type RevokeCertificateRequest = {
  readonly CertificateArn: Arn;
  readonly RevocationReason: RevocationReason;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Arn,
    TagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: Arn;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value?: TagValue;
};

export const Expiration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Type: TimeType,
  }).annotate({ identifier: "Expiration" }),
);

export type Expiration = {
  readonly Value: typeof Schema.Number.Type;
  readonly Type: TimeType;
};

export const AcmeAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountUrl: Schema.optionalKey(Schema.String),
    PublicKeyThumbprint: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(AcmeAccountStatus),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AcmeExternalAccountBindingArn: Schema.optionalKey(
      AcmeExternalAccountBindingArn,
    ),
    Contacts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "AcmeAccount" }),
);

export type AcmeAccount = {
  readonly AccountUrl?: typeof Schema.String.Type;
  readonly PublicKeyThumbprint?: typeof Schema.String.Type;
  readonly Status?: AcmeAccountStatus;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly AcmeExternalAccountBindingArn?: AcmeExternalAccountBindingArn;
  readonly Contacts?: ReadonlyArray<typeof Schema.String.Type>;
};

export const AcmeAccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountUrl: Schema.optionalKey(Schema.String),
    PublicKeyThumbprint: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(AcmeAccountStatus),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AcmeExternalAccountBindingArn: Schema.optionalKey(
      AcmeExternalAccountBindingArn,
    ),
    Contacts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "AcmeAccountSummary" }),
);

export type AcmeAccountSummary = {
  readonly AccountUrl?: typeof Schema.String.Type;
  readonly PublicKeyThumbprint?: typeof Schema.String.Type;
  readonly Status?: AcmeAccountStatus;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly AcmeExternalAccountBindingArn?: AcmeExternalAccountBindingArn;
  readonly Contacts?: ReadonlyArray<typeof Schema.String.Type>;
};

export const ExtendedKeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(ExtendedKeyUsageName),
    OID: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ExtendedKeyUsage" }),
);

export type ExtendedKeyUsage = {
  readonly Name?: ExtendedKeyUsageName;
  readonly OID?: typeof Schema.String.Type;
};

export const KeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(KeyUsageName),
  }).annotate({ identifier: "KeyUsage" }),
);

export type KeyUsage = {
  readonly Name?: KeyUsageName;
};

export const Filters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    extendedKeyUsage: Schema.optionalKey(Schema.Array(ExtendedKeyUsageName)),
    keyUsage: Schema.optionalKey(Schema.Array(KeyUsageName)),
    keyTypes: Schema.optionalKey(Schema.Array(KeyAlgorithm)),
    exportOption: Schema.optionalKey(CertificateExport),
    managedBy: Schema.optionalKey(CertificateManagedBy),
  }).annotate({ identifier: "Filters" }),
);

export type Filters = {
  readonly extendedKeyUsage?: ReadonlyArray<ExtendedKeyUsageName>;
  readonly keyUsage?: ReadonlyArray<KeyUsageName>;
  readonly keyTypes?: ReadonlyArray<KeyAlgorithm>;
  readonly exportOption?: CertificateExport;
  readonly managedBy?: CertificateManagedBy;
};

export const CertificateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateArn: Schema.optionalKey(Arn),
    DomainName: Schema.optionalKey(DomainNameString),
    SubjectAlternativeNameSummaries: Schema.optionalKey(
      Schema.Array(DomainNameString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    HasAdditionalSubjectAlternativeNames: Schema.optionalKey(Schema.Boolean),
    Status: Schema.optionalKey(CertificateStatus),
    Type: Schema.optionalKey(CertificateType),
    KeyAlgorithm: Schema.optionalKey(Schema.String),
    KeyUsages: Schema.optionalKey(Schema.Array(KeyUsageName)),
    ExtendedKeyUsages: Schema.optionalKey(Schema.Array(ExtendedKeyUsageName)),
    ExportOption: Schema.optionalKey(CertificateExport),
    InUse: Schema.optionalKey(Schema.Boolean),
    Exported: Schema.optionalKey(Schema.Boolean),
    RenewalEligibility: Schema.optionalKey(RenewalEligibility),
    NotBefore: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    NotAfter: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    IssuedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ImportedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RevokedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ManagedBy: Schema.optionalKey(CertificateManagedBy),
    CertificateKeyPairOrigin: Schema.optionalKey(CertificateKeyPairOrigin),
  }).annotate({ identifier: "CertificateSummary" }),
);

export type CertificateSummary = {
  readonly CertificateArn?: Arn;
  readonly DomainName?: DomainNameString;
  readonly SubjectAlternativeNameSummaries?: ReadonlyArray<DomainNameString>;
  readonly HasAdditionalSubjectAlternativeNames?: typeof Schema.Boolean.Type;
  readonly Status?: CertificateStatus;
  readonly Type?: CertificateType;
  readonly KeyAlgorithm?: typeof Schema.String.Type;
  readonly KeyUsages?: ReadonlyArray<KeyUsageName>;
  readonly ExtendedKeyUsages?: ReadonlyArray<ExtendedKeyUsageName>;
  readonly ExportOption?: CertificateExport;
  readonly InUse?: typeof Schema.Boolean.Type;
  readonly Exported?: typeof Schema.Boolean.Type;
  readonly RenewalEligibility?: RenewalEligibility;
  readonly NotBefore?: typeof Schema.Number.Type;
  readonly NotAfter?: typeof Schema.Number.Type;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly IssuedAt?: typeof Schema.Number.Type;
  readonly ImportedAt?: typeof Schema.Number.Type;
  readonly RevokedAt?: typeof Schema.Number.Type;
  readonly ManagedBy?: CertificateManagedBy;
  readonly CertificateKeyPairOrigin?: CertificateKeyPairOrigin;
};

export const CertificateOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateTransparencyLoggingPreference: Schema.optionalKey(
      CertificateTransparencyLoggingPreference,
    ),
    Export: Schema.optionalKey(CertificateExport),
    ValidationMethod: Schema.optionalKey(ValidationMethod),
  }).annotate({ identifier: "CertificateOptions" }),
);

export type CertificateOptions = {
  readonly CertificateTransparencyLoggingPreference?: CertificateTransparencyLoggingPreference;
  readonly Export?: CertificateExport;
  readonly ValidationMethod?: ValidationMethod;
};

export const PublicCertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AllowedKeyAlgorithms: Schema.optionalKey(Schema.Array(PublicKeyAlgorithm)),
  }).annotate({ identifier: "PublicCertificateAuthority" }),
);

export type PublicCertificateAuthority = {
  readonly AllowedKeyAlgorithms?: ReadonlyArray<PublicKeyAlgorithm>;
};

export const FailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Reason: Schema.optionalKey(AcmeDomainValidationFailureReason),
    Message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "FailureDetails" }),
);

export type FailureDetails = {
  readonly Reason?: AcmeDomainValidationFailureReason;
  readonly Message?: typeof Schema.String.Type;
};

export const AcmCertificateMetadataFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Schema.Struct({
          Status: CertificateStatus,
        }).annotate({ title: "Status" }),
        Schema.Struct({
          RenewalStatus: RenewalStatus,
        }).annotate({ title: "RenewalStatus" }),
        Schema.Struct({
          Type: CertificateType,
        }).annotate({ title: "Type" }),
        Schema.Struct({
          InUse: Schema.Boolean,
        }).annotate({ title: "InUse" }),
        Schema.Struct({
          Exported: Schema.Boolean,
        }).annotate({ title: "Exported" }),
        Schema.Struct({
          ExportOption: CertificateExport,
        }).annotate({ title: "ExportOption" }),
        Schema.Struct({
          ManagedBy: CertificateManagedBy,
        }).annotate({ title: "ManagedBy" }),
        Schema.Struct({
          ValidationMethod: ValidationMethod,
        }).annotate({ title: "ValidationMethod" }),
        Schema.Struct({
          CertificateKeyPairOrigin: CertificateKeyPairOrigin,
        }).annotate({ title: "CertificateKeyPairOrigin" }),
        Schema.Struct({
          AcmeEndpointArn: Arn,
        }).annotate({ title: "AcmeEndpointArn" }),
        Schema.Struct({
          AcmeAccountId: AcmeAccountId,
        }).annotate({ title: "AcmeAccountId" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AcmCertificateMetadataFilter" }),
);

export type AcmCertificateMetadataFilter =
  | {
      readonly Status: CertificateStatus;
    }
  | {
      readonly RenewalStatus: RenewalStatus;
    }
  | {
      readonly Type: CertificateType;
    }
  | {
      readonly InUse: typeof Schema.Boolean.Type;
    }
  | {
      readonly Exported: typeof Schema.Boolean.Type;
    }
  | {
      readonly ExportOption: CertificateExport;
    }
  | {
      readonly ManagedBy: CertificateManagedBy;
    }
  | {
      readonly ValidationMethod: ValidationMethod;
    }
  | {
      readonly CertificateKeyPairOrigin: CertificateKeyPairOrigin;
    }
  | {
      readonly AcmeEndpointArn: Arn;
    }
  | {
      readonly AcmeAccountId: AcmeAccountId;
    };

export const AcmCertificateMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Exported: Schema.optionalKey(Schema.Boolean),
    ImportedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    InUse: Schema.optionalKey(Schema.Boolean),
    IssuedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RenewalEligibility: Schema.optionalKey(RenewalEligibility),
    RevokedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(CertificateStatus),
    RenewalStatus: Schema.optionalKey(RenewalStatus),
    Type: Schema.optionalKey(CertificateType),
    ExportOption: Schema.optionalKey(CertificateExport),
    ManagedBy: Schema.optionalKey(CertificateManagedBy),
    ValidationMethod: Schema.optionalKey(ValidationMethod),
    CertificateKeyPairOrigin: Schema.optionalKey(CertificateKeyPairOrigin),
    AcmeEndpointArn: Schema.optionalKey(Arn),
    AcmeAccountId: Schema.optionalKey(AcmeAccountId),
  }).annotate({ identifier: "AcmCertificateMetadata" }),
);

export type AcmCertificateMetadata = {
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly Exported?: typeof Schema.Boolean.Type;
  readonly ImportedAt?: typeof Schema.Number.Type;
  readonly InUse?: typeof Schema.Boolean.Type;
  readonly IssuedAt?: typeof Schema.Number.Type;
  readonly RenewalEligibility?: RenewalEligibility;
  readonly RevokedAt?: typeof Schema.Number.Type;
  readonly Status?: CertificateStatus;
  readonly RenewalStatus?: RenewalStatus;
  readonly Type?: CertificateType;
  readonly ExportOption?: CertificateExport;
  readonly ManagedBy?: CertificateManagedBy;
  readonly ValidationMethod?: ValidationMethod;
  readonly CertificateKeyPairOrigin?: CertificateKeyPairOrigin;
  readonly AcmeEndpointArn?: Arn;
  readonly AcmeAccountId?: AcmeAccountId;
};

export const DomainScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExactDomain: Schema.optionalKey(DomainScopeOption),
    Subdomains: Schema.optionalKey(DomainScopeOption),
    Wildcards: Schema.optionalKey(DomainScopeOption),
  }).annotate({ identifier: "DomainScope" }),
);

export type DomainScope = {
  readonly ExactDomain?: DomainScopeOption;
  readonly Subdomains?: DomainScopeOption;
  readonly Wildcards?: DomainScopeOption;
};

export const ResourceRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Type: RecordType,
    Value: Schema.String,
  }).annotate({ identifier: "ResourceRecord" }),
);

export type ResourceRecord = {
  readonly Name: typeof Schema.String.Type;
  readonly Type: RecordType;
  readonly Value: typeof Schema.String.Type;
};

export const DistinguishedName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CommonName: Schema.optionalKey(Schema.String),
    DomainComponents: Schema.optionalKey(Schema.Array(Schema.String)),
    Country: Schema.optionalKey(Schema.String),
    CustomAttributes: Schema.optionalKey(Schema.Array(CustomAttribute)),
    DistinguishedNameQualifier: Schema.optionalKey(Schema.String),
    GenerationQualifier: Schema.optionalKey(Schema.String),
    GivenName: Schema.optionalKey(Schema.String),
    Initials: Schema.optionalKey(Schema.String),
    Locality: Schema.optionalKey(Schema.String),
    Organization: Schema.optionalKey(Schema.String),
    OrganizationalUnit: Schema.optionalKey(Schema.String),
    Pseudonym: Schema.optionalKey(Schema.String),
    SerialNumber: Schema.optionalKey(Schema.String),
    State: Schema.optionalKey(Schema.String),
    Surname: Schema.optionalKey(Schema.String),
    Title: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DistinguishedName" }),
);

export type DistinguishedName = {
  readonly CommonName?: typeof Schema.String.Type;
  readonly DomainComponents?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Country?: typeof Schema.String.Type;
  readonly CustomAttributes?: ReadonlyArray<CustomAttribute>;
  readonly DistinguishedNameQualifier?: typeof Schema.String.Type;
  readonly GenerationQualifier?: typeof Schema.String.Type;
  readonly GivenName?: typeof Schema.String.Type;
  readonly Initials?: typeof Schema.String.Type;
  readonly Locality?: typeof Schema.String.Type;
  readonly Organization?: typeof Schema.String.Type;
  readonly OrganizationalUnit?: typeof Schema.String.Type;
  readonly Pseudonym?: typeof Schema.String.Type;
  readonly SerialNumber?: typeof Schema.String.Type;
  readonly State?: typeof Schema.String.Type;
  readonly Surname?: typeof Schema.String.Type;
  readonly Title?: typeof Schema.String.Type;
};

export const CommonNameFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: FilterString,
    ComparisonOperator: ComparisonOperator,
  }).annotate({ identifier: "CommonNameFilter" }),
);

export type CommonNameFilter = {
  readonly Value: FilterString;
  readonly ComparisonOperator: ComparisonOperator;
};

export const DnsNameFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: FilterString,
    ComparisonOperator: ComparisonOperator,
  }).annotate({ identifier: "DnsNameFilter" }),
);

export type DnsNameFilter = {
  readonly Value: FilterString;
  readonly ComparisonOperator: ComparisonOperator;
};

export const CreateAcmeExternalAccountBindingResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ExternalAccountBinding: Schema.optionalKey(AcmeExternalAccountBinding),
    }),
  );

export type CreateAcmeExternalAccountBindingResponse = {
  readonly ExternalAccountBinding?: AcmeExternalAccountBinding;
};

export const DescribeAcmeExternalAccountBindingResponse =
  CreateAcmeExternalAccountBindingResponse;

export type DescribeAcmeExternalAccountBindingResponse = {
  readonly ExternalAccountBinding?: AcmeExternalAccountBinding;
};

export const ListAcmeExternalAccountBindingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ExternalAccountBindings: Schema.optionalKey(
        Schema.Array(AcmeExternalAccountBindingSummary),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListAcmeExternalAccountBindingsResponse = {
  readonly ExternalAccountBindings?: ReadonlyArray<AcmeExternalAccountBindingSummary>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const UpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: Schema.optionalKey(UpdateStatus),
    Type: Schema.optionalKey(UpdateType),
    DomainValidationMethodUpdateSummary: Schema.optionalKey(
      DomainValidationMethodUpdateSummary,
    ),
    RequestedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "UpdateSummary" }),
);

export type UpdateSummary = {
  readonly Status?: UpdateStatus;
  readonly Type?: UpdateType;
  readonly DomainValidationMethodUpdateSummary?: DomainValidationMethodUpdateSummary;
  readonly RequestedAt?: typeof Schema.Number.Type;
  readonly UpdatedAt?: typeof Schema.Number.Type;
};

export const AddTagsToCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CertificateArn: Arn,
      Tags: Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    }),
);

export type AddTagsToCertificateRequest = {
  readonly CertificateArn: Arn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const ImportCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateArn: Schema.optionalKey(Arn),
    Certificate: CertificateBodyBlob,
    PrivateKey: PrivateKeyBlob,
    CertificateChain: Schema.optionalKey(CertificateChainBlob),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type ImportCertificateRequest = {
  readonly CertificateArn?: Arn;
  readonly Certificate: CertificateBodyBlob;
  readonly PrivateKey: PrivateKeyBlob;
  readonly CertificateChain?: CertificateChainBlob;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForCertificateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
);

export type ListTagsForCertificateResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = ListTagsForCertificateResponse;

export type ListTagsForResourceResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
};

export const RemoveTagsFromCertificateRequest = AddTagsToCertificateRequest;

export type RemoveTagsFromCertificateRequest = {
  readonly CertificateArn: Arn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Arn,
    Tags: Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: Arn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateAcmeExternalAccountBindingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IdempotencyToken: Schema.optionalKey(Schema.String),
      AcmeEndpointArn: AcmeEndpointArn,
      RoleArn: RoleArn,
      Expiration: Schema.optionalKey(Expiration),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type CreateAcmeExternalAccountBindingRequest = {
  readonly IdempotencyToken?: typeof Schema.String.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly RoleArn: RoleArn;
  readonly Expiration?: Expiration;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const DescribeAcmeAccountResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AcmeAccount: Schema.optionalKey(AcmeAccount),
    }),
);

export type DescribeAcmeAccountResponse = {
  readonly AcmeAccount?: AcmeAccount;
};

export const ListAcmeAccountsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeAccounts: Schema.optionalKey(Schema.Array(AcmeAccountSummary)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListAcmeAccountsResponse = {
  readonly AcmeAccounts?: ReadonlyArray<AcmeAccountSummary>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListCertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateStatuses: Schema.optionalKey(Schema.Array(CertificateStatus)),
    CertificateKeyPairOrigins: Schema.optionalKey(
      Schema.Array(CertificateKeyPairOrigin).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
    Includes: Schema.optionalKey(Filters),
    NextToken: Schema.optionalKey(NextToken),
    MaxItems: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    SortBy: Schema.optionalKey(SortBy),
    SortOrder: Schema.optionalKey(SortOrder),
  }),
);

export type ListCertificatesRequest = {
  readonly CertificateStatuses?: ReadonlyArray<CertificateStatus>;
  readonly CertificateKeyPairOrigins?: ReadonlyArray<CertificateKeyPairOrigin>;
  readonly Includes?: Filters;
  readonly NextToken?: NextToken;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly SortBy?: SortBy;
  readonly SortOrder?: SortOrder;
};

export const ListCertificatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(NextToken),
    CertificateSummaryList: Schema.optionalKey(
      Schema.Array(CertificateSummary),
    ),
  }),
);

export type ListCertificatesResponse = {
  readonly NextToken?: NextToken;
  readonly CertificateSummaryList?: ReadonlyArray<CertificateSummary>;
};

export const RequestCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainNameString,
    ValidationMethod: Schema.optionalKey(ValidationMethod),
    SubjectAlternativeNames: Schema.optionalKey(
      Schema.Array(DomainNameString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    IdempotencyToken: Schema.optionalKey(IdempotencyToken),
    DomainValidationOptions: Schema.optionalKey(
      Schema.Array(DomainValidationOption).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    Options: Schema.optionalKey(CertificateOptions),
    CertificateAuthorityArn: Schema.optionalKey(PcaArn),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    KeyAlgorithm: Schema.optionalKey(KeyAlgorithm),
    ManagedBy: Schema.optionalKey(CertificateManagedBy),
  }),
);

export type RequestCertificateRequest = {
  readonly DomainName: DomainNameString;
  readonly ValidationMethod?: ValidationMethod;
  readonly SubjectAlternativeNames?: ReadonlyArray<DomainNameString>;
  readonly IdempotencyToken?: IdempotencyToken;
  readonly DomainValidationOptions?: ReadonlyArray<DomainValidationOption>;
  readonly Options?: CertificateOptions;
  readonly CertificateAuthorityArn?: PcaArn;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly KeyAlgorithm?: KeyAlgorithm;
  readonly ManagedBy?: CertificateManagedBy;
};

export const UpdateCertificateOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CertificateArn: Arn,
      Options: CertificateOptions,
    }),
);

export type UpdateCertificateOptionsRequest = {
  readonly CertificateArn: Arn;
  readonly Options: CertificateOptions;
};

export const CertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        PublicCertificateAuthority: PublicCertificateAuthority,
      }).annotate({ title: "PublicCertificateAuthority" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CertificateAuthority" }),
);

export type CertificateAuthority = {
  readonly PublicCertificateAuthority: PublicCertificateAuthority;
};

export const CertificateMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        AcmCertificateMetadata: AcmCertificateMetadata,
      }).annotate({ title: "AcmCertificateMetadata" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CertificateMetadata" }),
);

export type CertificateMetadata = {
  readonly AcmCertificateMetadata: AcmCertificateMetadata;
};

export const DnsPrevalidationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainScope: Schema.optionalKey(DomainScope),
    HostedZoneId: Schema.optionalKey(HostedZoneId),
  }).annotate({ identifier: "DnsPrevalidationOptions" }),
);

export type DnsPrevalidationOptions = {
  readonly DomainScope?: DomainScope;
  readonly HostedZoneId?: HostedZoneId;
};

export const DomainValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainNameString,
    ValidationEmails: Schema.optionalKey(Schema.Array(Schema.String)),
    ValidationDomain: Schema.optionalKey(DomainNameString),
    ValidationStatus: Schema.optionalKey(DomainStatus),
    ResourceRecord: Schema.optionalKey(ResourceRecord),
    HttpRedirect: Schema.optionalKey(HttpRedirect),
    ValidationMethod: Schema.optionalKey(ValidationMethod),
  }).annotate({ identifier: "DomainValidation" }),
);

export type DomainValidation = {
  readonly DomainName: DomainNameString;
  readonly ValidationEmails?: ReadonlyArray<typeof Schema.String.Type>;
  readonly ValidationDomain?: DomainNameString;
  readonly ValidationStatus?: DomainStatus;
  readonly ResourceRecord?: ResourceRecord;
  readonly HttpRedirect?: HttpRedirect;
  readonly ValidationMethod?: ValidationMethod;
};

export const DnsPrevalidationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainScope: Schema.optionalKey(DomainScope),
    HostedZoneId: Schema.optionalKey(HostedZoneId),
    ResourceRecord: Schema.optionalKey(ResourceRecord),
  }).annotate({ identifier: "DnsPrevalidationDetails" }),
);

export type DnsPrevalidationDetails = {
  readonly DomainScope?: DomainScope;
  readonly HostedZoneId?: HostedZoneId;
  readonly ResourceRecord?: ResourceRecord;
};

export const DnsValidationChallenge = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceRecord: Schema.optionalKey(ResourceRecord),
  }).annotate({ identifier: "DnsValidationChallenge" }),
);

export type DnsValidationChallenge = {
  readonly ResourceRecord?: ResourceRecord;
};

export const GeneralName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        DirectoryName: DistinguishedName,
      }).annotate({ title: "DirectoryName" }),
      Schema.Struct({
        DnsName: Schema.String,
      }).annotate({ title: "DnsName" }),
      Schema.Struct({
        IpAddress: Schema.String,
      }).annotate({ title: "IpAddress" }),
      Schema.Struct({
        OtherName: OtherName,
      }).annotate({ title: "OtherName" }),
      Schema.Struct({
        RegisteredId: Schema.String,
      }).annotate({ title: "RegisteredId" }),
      Schema.Struct({
        Rfc822Name: Schema.String,
      }).annotate({ title: "Rfc822Name" }),
      Schema.Struct({
        UniformResourceIdentifier: Schema.String,
      }).annotate({ title: "UniformResourceIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GeneralName" }),
);

export type GeneralName =
  | {
      readonly DirectoryName: DistinguishedName;
    }
  | {
      readonly DnsName: typeof Schema.String.Type;
    }
  | {
      readonly IpAddress: typeof Schema.String.Type;
    }
  | {
      readonly OtherName: OtherName;
    }
  | {
      readonly RegisteredId: typeof Schema.String.Type;
    }
  | {
      readonly Rfc822Name: typeof Schema.String.Type;
    }
  | {
      readonly UniformResourceIdentifier: typeof Schema.String.Type;
    };

export const SubjectFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        CommonName: CommonNameFilter,
      }).annotate({ title: "CommonName" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SubjectFilter" }),
);

export type SubjectFilter = {
  readonly CommonName: CommonNameFilter;
};

export const SubjectAlternativeNameFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Schema.Struct({
          DnsName: DnsNameFilter,
        }).annotate({ title: "DnsName" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SubjectAlternativeNameFilter" }),
);

export type SubjectAlternativeNameFilter = {
  readonly DnsName: DnsNameFilter;
};

export const CreateAcmeEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdempotencyToken: Schema.optionalKey(Schema.String),
    AuthorizationBehavior: AcmeAuthorizationBehavior,
    Contact: Schema.optionalKey(
      Schema.suspend((): Schema.Codec<AcmeContact> => AcmeContact).annotate({
        default: "REQUIRED",
      }),
    ),
    CertificateAuthority: CertificateAuthority,
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    CertificateTags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type CreateAcmeEndpointRequest = {
  readonly IdempotencyToken?: typeof Schema.String.Type;
  readonly AuthorizationBehavior: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority: CertificateAuthority;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CertificateTags?: ReadonlyArray<Tag>;
};

export const UpdateAcmeEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeEndpointArn: AcmeEndpointArn,
    AuthorizationBehavior: Schema.optionalKey(AcmeAuthorizationBehavior),
    Contact: Schema.optionalKey(AcmeContact),
    CertificateAuthority: Schema.optionalKey(CertificateAuthority),
  }),
);

export type UpdateAcmeEndpointRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly AuthorizationBehavior?: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority?: CertificateAuthority;
};

export const AcmeEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeEndpointArn: Schema.optionalKey(AcmeEndpointArn),
    EndpointUrl: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(AcmeEndpointStatus),
    FailureReason: Schema.optionalKey(Schema.String),
    AuthorizationBehavior: Schema.optionalKey(AcmeAuthorizationBehavior),
    Contact: Schema.optionalKey(AcmeContact),
    CertificateAuthority: Schema.optionalKey(CertificateAuthority),
    CertificateTags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AcmeEndpoint" }),
);

export type AcmeEndpoint = {
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly EndpointUrl?: typeof Schema.String.Type;
  readonly Status?: AcmeEndpointStatus;
  readonly FailureReason?: typeof Schema.String.Type;
  readonly AuthorizationBehavior?: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority?: CertificateAuthority;
  readonly CertificateTags?: ReadonlyArray<Tag>;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly UpdatedAt?: typeof Schema.Number.Type;
};

export const AcmeEndpointSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeEndpointArn: Schema.optionalKey(AcmeEndpointArn),
    EndpointUrl: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(AcmeEndpointStatus),
    FailureReason: Schema.optionalKey(Schema.String),
    AuthorizationBehavior: Schema.optionalKey(AcmeAuthorizationBehavior),
    Contact: Schema.optionalKey(AcmeContact),
    CertificateAuthority: Schema.optionalKey(CertificateAuthority),
    CertificateTags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AcmeEndpointSummary" }),
);

export type AcmeEndpointSummary = {
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly EndpointUrl?: typeof Schema.String.Type;
  readonly Status?: AcmeEndpointStatus;
  readonly FailureReason?: typeof Schema.String.Type;
  readonly AuthorizationBehavior?: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority?: CertificateAuthority;
  readonly CertificateTags?: ReadonlyArray<Tag>;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly UpdatedAt?: typeof Schema.Number.Type;
};

export const PrevalidationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        DnsPrevalidation: DnsPrevalidationOptions,
      }).annotate({ title: "DnsPrevalidation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrevalidationOptions" }),
);

export type PrevalidationOptions = {
  readonly DnsPrevalidation: DnsPrevalidationOptions;
};

export const RenewalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RenewalStatus: RenewalStatus,
    DomainValidationOptions: Schema.Array(DomainValidation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1000).annotate({
        expected: "a value with a length of at most 1000",
      }),
    ),
    RenewalStatusReason: Schema.optionalKey(FailureReason),
    UpdatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "RenewalSummary" }),
);

export type RenewalSummary = {
  readonly RenewalStatus: RenewalStatus;
  readonly DomainValidationOptions: ReadonlyArray<DomainValidation>;
  readonly RenewalStatusReason?: FailureReason;
  readonly UpdatedAt: typeof Schema.Number.Type;
};

export const PrevalidationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        DnsPrevalidation: DnsPrevalidationDetails,
      }).annotate({ title: "DnsPrevalidation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrevalidationDetails" }),
);

export type PrevalidationDetails = {
  readonly DnsPrevalidation: DnsPrevalidationDetails;
};

export const ValidationChallenge = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        EmailValidationChallenge: EmailValidationChallenge,
      }).annotate({ title: "EmailValidationChallenge" }),
      Schema.Struct({
        DnsValidationChallenge: DnsValidationChallenge,
      }).annotate({ title: "DnsValidationChallenge" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ValidationChallenge" }),
);

export type ValidationChallenge =
  | {
      readonly EmailValidationChallenge: EmailValidationChallenge;
    }
  | {
      readonly DnsValidationChallenge: DnsValidationChallenge;
    };

export const X509Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Issuer: Schema.optionalKey(DistinguishedName),
    Subject: Schema.optionalKey(DistinguishedName),
    SubjectAlternativeNames: Schema.optionalKey(Schema.Array(GeneralName)),
    ExtendedKeyUsages: Schema.optionalKey(Schema.Array(ExtendedKeyUsageName)),
    KeyAlgorithm: Schema.optionalKey(KeyAlgorithm),
    KeyUsages: Schema.optionalKey(Schema.Array(KeyUsageName)),
    SerialNumber: Schema.optionalKey(SerialNumber),
    NotAfter: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    NotBefore: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "X509Attributes" }),
);

export type X509Attributes = {
  readonly Issuer?: DistinguishedName;
  readonly Subject?: DistinguishedName;
  readonly SubjectAlternativeNames?: ReadonlyArray<GeneralName>;
  readonly ExtendedKeyUsages?: ReadonlyArray<ExtendedKeyUsageName>;
  readonly KeyAlgorithm?: KeyAlgorithm;
  readonly KeyUsages?: ReadonlyArray<KeyUsageName>;
  readonly SerialNumber?: SerialNumber;
  readonly NotAfter?: typeof Schema.Number.Type;
  readonly NotBefore?: typeof Schema.Number.Type;
};

export const X509AttributeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        Subject: SubjectFilter,
      }).annotate({ title: "Subject" }),
      Schema.Struct({
        SubjectAlternativeName: SubjectAlternativeNameFilter,
      }).annotate({ title: "SubjectAlternativeName" }),
      Schema.Struct({
        ExtendedKeyUsage: ExtendedKeyUsageName,
      }).annotate({ title: "ExtendedKeyUsage" }),
      Schema.Struct({
        KeyUsage: KeyUsageName,
      }).annotate({ title: "KeyUsage" }),
      Schema.Struct({
        KeyAlgorithm: KeyAlgorithm,
      }).annotate({ title: "KeyAlgorithm" }),
      Schema.Struct({
        SerialNumber: SerialNumber,
      }).annotate({ title: "SerialNumber" }),
      Schema.Struct({
        NotAfter: TimestampRange,
      }).annotate({ title: "NotAfter" }),
      Schema.Struct({
        NotBefore: TimestampRange,
      }).annotate({ title: "NotBefore" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "X509AttributeFilter" }),
);

export type X509AttributeFilter =
  | {
      readonly Subject: SubjectFilter;
    }
  | {
      readonly SubjectAlternativeName: SubjectAlternativeNameFilter;
    }
  | {
      readonly ExtendedKeyUsage: ExtendedKeyUsageName;
    }
  | {
      readonly KeyUsage: KeyUsageName;
    }
  | {
      readonly KeyAlgorithm: KeyAlgorithm;
    }
  | {
      readonly SerialNumber: SerialNumber;
    }
  | {
      readonly NotAfter: TimestampRange;
    }
  | {
      readonly NotBefore: TimestampRange;
    };

export const DescribeAcmeEndpointResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AcmeEndpoint: Schema.optionalKey(AcmeEndpoint),
    }),
);

export type DescribeAcmeEndpointResponse = {
  readonly AcmeEndpoint?: AcmeEndpoint;
};

export const ListAcmeEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeEndpoints: Schema.optionalKey(Schema.Array(AcmeEndpointSummary)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListAcmeEndpointsResponse = {
  readonly AcmeEndpoints?: ReadonlyArray<AcmeEndpointSummary>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const CreateAcmeDomainValidationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IdempotencyToken: Schema.optionalKey(Schema.String),
      AcmeEndpointArn: AcmeEndpointArn,
      DomainName: DomainName,
      PrevalidationOptions: PrevalidationOptions,
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type CreateAcmeDomainValidationRequest = {
  readonly IdempotencyToken?: typeof Schema.String.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly DomainName: DomainName;
  readonly PrevalidationOptions: PrevalidationOptions;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateAcmeDomainValidationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AcmeDomainValidationArn: AcmeDomainValidationArn,
      PrevalidationOptions: Schema.optionalKey(PrevalidationOptions),
    }),
  );

export type UpdateAcmeDomainValidationRequest = {
  readonly AcmeDomainValidationArn: AcmeDomainValidationArn;
  readonly PrevalidationOptions?: PrevalidationOptions;
};

export const CertificateDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateArn: Schema.optionalKey(Arn),
    DomainName: Schema.optionalKey(DomainNameString),
    SubjectAlternativeNames: Schema.optionalKey(
      Schema.Array(DomainNameString).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ManagedBy: Schema.optionalKey(CertificateManagedBy),
    DomainValidationOptions: Schema.optionalKey(
      Schema.Array(DomainValidation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
    Serial: Schema.optionalKey(Schema.String),
    Subject: Schema.optionalKey(Schema.String),
    Issuer: Schema.optionalKey(Schema.String),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    IssuedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ImportedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(CertificateStatus),
    RevokedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RevocationReason: Schema.optionalKey(RevocationReason),
    NotBefore: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    NotAfter: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    KeyAlgorithm: Schema.optionalKey(Schema.String),
    SignatureAlgorithm: Schema.optionalKey(Schema.String),
    InUseBy: Schema.optionalKey(Schema.Array(Schema.String)),
    FailureReason: Schema.optionalKey(FailureReason),
    Type: Schema.optionalKey(CertificateType),
    RenewalSummary: Schema.optionalKey(RenewalSummary),
    KeyUsages: Schema.optionalKey(Schema.Array(KeyUsage)),
    ExtendedKeyUsages: Schema.optionalKey(Schema.Array(ExtendedKeyUsage)),
    CertificateAuthorityArn: Schema.optionalKey(Arn),
    RenewalEligibility: Schema.optionalKey(RenewalEligibility),
    Options: Schema.optionalKey(CertificateOptions),
    UpdateSummary: Schema.optionalKey(UpdateSummary),
    CertificateKeyPairOrigin: Schema.optionalKey(CertificateKeyPairOrigin),
    AcmeEndpointArn: Schema.optionalKey(Arn),
    AcmeAccountId: Schema.optionalKey(AcmeAccountId),
  }).annotate({ identifier: "CertificateDetail" }),
);

export type CertificateDetail = {
  readonly CertificateArn?: Arn;
  readonly DomainName?: DomainNameString;
  readonly SubjectAlternativeNames?: ReadonlyArray<DomainNameString>;
  readonly ManagedBy?: CertificateManagedBy;
  readonly DomainValidationOptions?: ReadonlyArray<DomainValidation>;
  readonly Serial?: typeof Schema.String.Type;
  readonly Subject?: typeof Schema.String.Type;
  readonly Issuer?: typeof Schema.String.Type;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly IssuedAt?: typeof Schema.Number.Type;
  readonly ImportedAt?: typeof Schema.Number.Type;
  readonly Status?: CertificateStatus;
  readonly RevokedAt?: typeof Schema.Number.Type;
  readonly RevocationReason?: RevocationReason;
  readonly NotBefore?: typeof Schema.Number.Type;
  readonly NotAfter?: typeof Schema.Number.Type;
  readonly KeyAlgorithm?: typeof Schema.String.Type;
  readonly SignatureAlgorithm?: typeof Schema.String.Type;
  readonly InUseBy?: ReadonlyArray<typeof Schema.String.Type>;
  readonly FailureReason?: FailureReason;
  readonly Type?: CertificateType;
  readonly RenewalSummary?: RenewalSummary;
  readonly KeyUsages?: ReadonlyArray<KeyUsage>;
  readonly ExtendedKeyUsages?: ReadonlyArray<ExtendedKeyUsage>;
  readonly CertificateAuthorityArn?: Arn;
  readonly RenewalEligibility?: RenewalEligibility;
  readonly Options?: CertificateOptions;
  readonly UpdateSummary?: UpdateSummary;
  readonly CertificateKeyPairOrigin?: CertificateKeyPairOrigin;
  readonly AcmeEndpointArn?: Arn;
  readonly AcmeAccountId?: AcmeAccountId;
};

export const AcmeDomainValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcmeDomainValidationArn: Schema.optionalKey(AcmeDomainValidationArn),
    AcmeEndpointArn: Schema.optionalKey(AcmeEndpointArn),
    DomainName: Schema.optionalKey(DomainName),
    PrevalidationType: Schema.optionalKey(PrevalidationType),
    PrevalidationDetails: Schema.optionalKey(PrevalidationDetails),
    Status: Schema.optionalKey(AcmeDomainValidationStatus),
    FailureDetails: Schema.optionalKey(FailureDetails),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AcmeDomainValidation" }),
);

export type AcmeDomainValidation = {
  readonly AcmeDomainValidationArn?: AcmeDomainValidationArn;
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly DomainName?: DomainName;
  readonly PrevalidationType?: PrevalidationType;
  readonly PrevalidationDetails?: PrevalidationDetails;
  readonly Status?: AcmeDomainValidationStatus;
  readonly FailureDetails?: FailureDetails;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly UpdatedAt?: typeof Schema.Number.Type;
};

export const AcmeDomainValidationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AcmeDomainValidationArn: Schema.optionalKey(AcmeDomainValidationArn),
      AcmeEndpointArn: Schema.optionalKey(AcmeEndpointArn),
      DomainName: Schema.optionalKey(DomainName),
      PrevalidationType: Schema.optionalKey(PrevalidationType),
      PrevalidationDetails: Schema.optionalKey(PrevalidationDetails),
      Status: Schema.optionalKey(AcmeDomainValidationStatus),
      FailureDetails: Schema.optionalKey(FailureDetails),
      CreatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      UpdatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "AcmeDomainValidationSummary" }),
);

export type AcmeDomainValidationSummary = {
  readonly AcmeDomainValidationArn?: AcmeDomainValidationArn;
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly DomainName?: DomainName;
  readonly PrevalidationType?: PrevalidationType;
  readonly PrevalidationDetails?: PrevalidationDetails;
  readonly Status?: AcmeDomainValidationStatus;
  readonly FailureDetails?: FailureDetails;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly UpdatedAt?: typeof Schema.Number.Type;
};

export const ValidationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ValidationMethod: Schema.optionalKey(ValidationMethod),
    ValidationChallenge: Schema.optionalKey(ValidationChallenge),
    ValidationStatus: Schema.optionalKey(DomainStatus),
  }).annotate({ identifier: "ValidationConfiguration" }),
);

export type ValidationConfiguration = {
  readonly ValidationMethod?: ValidationMethod;
  readonly ValidationChallenge?: ValidationChallenge;
  readonly ValidationStatus?: DomainStatus;
};

export const CertificateSearchResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateArn: Schema.optionalKey(Arn),
    X509Attributes: Schema.optionalKey(X509Attributes),
    CertificateMetadata: Schema.optionalKey(CertificateMetadata),
  }).annotate({ identifier: "CertificateSearchResult" }),
);

export type CertificateSearchResult = {
  readonly CertificateArn?: Arn;
  readonly X509Attributes?: X509Attributes;
  readonly CertificateMetadata?: CertificateMetadata;
};

export const CertificateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        CertificateArn: Arn,
      }).annotate({ title: "CertificateArn" }),
      Schema.Struct({
        X509AttributeFilter: X509AttributeFilter,
      }).annotate({ title: "X509AttributeFilter" }),
      Schema.Struct({
        AcmCertificateMetadataFilter: AcmCertificateMetadataFilter,
      }).annotate({ title: "AcmCertificateMetadataFilter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CertificateFilter" }),
);

export type CertificateFilter =
  | {
      readonly CertificateArn: Arn;
    }
  | {
      readonly X509AttributeFilter: X509AttributeFilter;
    }
  | {
      readonly AcmCertificateMetadataFilter: AcmCertificateMetadataFilter;
    };

export const DescribeCertificateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Certificate: Schema.optionalKey(CertificateDetail),
    }),
);

export type DescribeCertificateResponse = {
  readonly Certificate?: CertificateDetail;
};

export const DescribeAcmeDomainValidationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AcmeDomainValidation: Schema.optionalKey(AcmeDomainValidation),
    }),
  );

export type DescribeAcmeDomainValidationResponse = {
  readonly AcmeDomainValidation?: AcmeDomainValidation;
};

export const ListAcmeDomainValidationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AcmeDomainValidations: Schema.optionalKey(
        Schema.Array(AcmeDomainValidationSummary),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListAcmeDomainValidationsResponse = {
  readonly AcmeDomainValidations?: ReadonlyArray<AcmeDomainValidationSummary>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DomainValidationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: DomainNameString,
    ActiveValidationConfiguration: Schema.optionalKey(ValidationConfiguration),
    RequestedValidationConfiguration: Schema.optionalKey(
      ValidationConfiguration,
    ),
  }).annotate({ identifier: "DomainValidationSummary" }),
);

export type DomainValidationSummary = {
  readonly DomainName: DomainNameString;
  readonly ActiveValidationConfiguration?: ValidationConfiguration;
  readonly RequestedValidationConfiguration?: ValidationConfiguration;
};

export const SearchCertificatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Results: Schema.optionalKey(Schema.Array(CertificateSearchResult)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type SearchCertificatesResponse = {
  readonly Results?: ReadonlyArray<CertificateSearchResult>;
  readonly NextToken?: NextToken;
};

export const CertificateFilterStatement: Schema.Codec<CertificateFilterStatement> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Schema.Struct({
          And: Schema.Array(
            Schema.suspend(
              (): Schema.Codec<CertificateFilterStatement> =>
                CertificateFilterStatement,
            ),
          ).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(15).annotate({
              expected: "a value with a length of at most 15",
            }),
          ),
        }).annotate({ title: "And" }),
        Schema.Struct({
          Or: Schema.Array(
            Schema.suspend(
              (): Schema.Codec<CertificateFilterStatement> =>
                CertificateFilterStatement,
            ),
          ).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(15).annotate({
              expected: "a value with a length of at most 15",
            }),
          ),
        }).annotate({ title: "Or" }),
        Schema.Struct({
          Not: Schema.suspend(
            (): Schema.Codec<CertificateFilterStatement> =>
              CertificateFilterStatement,
          ),
        }).annotate({ title: "Not" }),
        Schema.Struct({
          Filter: CertificateFilter,
        }).annotate({ title: "Filter" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CertificateFilterStatement" }),
  );

export type CertificateFilterStatement =
  | {
      readonly And: ReadonlyArray<CertificateFilterStatement>;
    }
  | {
      readonly Or: ReadonlyArray<CertificateFilterStatement>;
    }
  | {
      readonly Not: CertificateFilterStatement;
    }
  | {
      readonly Filter: CertificateFilter;
    };

export const ListCertificateDomainValidationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainValidationSummaryList: Schema.optionalKey(
        Schema.Array(DomainValidationSummary),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListCertificateDomainValidationsResponse = {
  readonly DomainValidationSummaryList?: ReadonlyArray<DomainValidationSummary>;
  readonly NextToken?: NextToken;
};

export const SearchCertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FilterStatement: Schema.optionalKey(CertificateFilterStatement),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 100 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
    SortBy: Schema.optionalKey(
      Schema.suspend(
        (): Schema.Codec<SearchCertificatesSortBy> => SearchCertificatesSortBy,
      ).annotate({ default: "CREATED_AT" }),
    ),
    SortOrder: Schema.optionalKey(
      Schema.suspend(
        (): Schema.Codec<SearchCertificatesSortOrder> =>
          SearchCertificatesSortOrder,
      ).annotate({ default: "ASCENDING" }),
    ),
  }),
);

export type SearchCertificatesRequest = {
  readonly FilterStatement?: CertificateFilterStatement;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
  readonly SortBy?: SearchCertificatesSortBy;
  readonly SortOrder?: SearchCertificatesSortOrder;
};
