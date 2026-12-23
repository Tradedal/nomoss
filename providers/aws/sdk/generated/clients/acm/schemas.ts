// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isUnique,
  Json,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((?!-)[a-z0-9-]{0,62}[a-z0-9]\\.)+(?!-)[a-z0-9-]{1,62}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm-pca:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^-{5}BEGIN PRIVATE KEY-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END PRIVATE KEY-{5}(\\u000D?\\u000A)?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:certificate\\/[\\w+=,.@-]+",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{1,64}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2,4}(-[a-z]+)+-[0-9]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:[a-z0-9-]+:[a-z0-9-]+:[^:]*:[^:]*:.+$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:sns:[a-z]{2,}(-[a-z]+)+-[0-9]+:[0-9]{12}:([A-Za-z0-9_-]{1,256}|[A-Za-z0-9_-]{1,251}\\.fifo)$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9;/?:@&=+$,%_.!~*()']*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\/|[-a-zA-Z0-9;?:@&=+$,%_.!~*()']+(\\/[-a-zA-Z0-9;?:@&=+$,%_.!~*()']+)*)$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^Z[A-Z0-9]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-f]{2}(:[0-9a-f]{2}){1,19}$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm-pca:[\\w+=/,.@-]*:[0-9]+:certificate-authority\\/[\\w+=,.@-]+\\/certificate\\/[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]{12}:acme-endpoint\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]{12}:certificate\\/.+$",
      "u",
    ),
  ),
);

export const InvalidArnException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type InvalidArnException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidParameterException = InvalidArnException;

export type InvalidParameterException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidTagException = InvalidArnException;

export type InvalidTagException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InvalidArnException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const TagPolicyException = InvalidArnException;

export type TagPolicyException = {
  readonly message?: typeof Schema_String.Type;
};

export const TooManyTagsException = InvalidArnException;

export type TooManyTagsException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = InvalidArnException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = InvalidArnException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = InvalidArnException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InternalServerException = InvalidArnException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceInUseException = InvalidArnException;

export type ResourceInUseException = {
  readonly message?: typeof Schema_String.Type;
};

export const RequestInProgressException = InvalidArnException;

export type RequestInProgressException = {
  readonly message?: typeof Schema_String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetAcmeExternalAccountBindingCredentialsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyId: optionalKey(Schema_String),
      MacKey: optionalKey(Schema_String.annotate({ format: "password" })),
    }),
  );

export type GetAcmeExternalAccountBindingCredentialsResponse = {
  readonly KeyId?: typeof Schema_String.Type;
  readonly MacKey?: typeof Schema_String.Type;
};

export const GetInventoryConfigurationInput = Unit;

export type GetInventoryConfigurationInput = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const LimitExceededException = InvalidArnException;

export type LimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ListAcmeEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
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

export type ListAcmeEndpointsRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const InvalidArgsException = InvalidArnException;

export type InvalidArgsException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidDomainValidationOptionsException = InvalidArnException;

export type InvalidDomainValidationOptionsException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidStateException = InvalidArnException;

export type InvalidStateException = {
  readonly message?: typeof Schema_String.Type;
};

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Schema_String.Type;

export const ThrottlingReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: optionalKey(Schema_String),
    resource: optionalKey(Schema_String),
  }).annotate({ identifier: "ThrottlingReason" }),
);

export type ThrottlingReason = {
  readonly reason?: typeof Schema_String.Type;
  readonly resource?: typeof Schema_String.Type;
};

export const AcmeEndpointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_2.annotate({ identifier: "AcmeEndpointArn" }),
  ),
);

export type AcmeEndpointArn = typeof Schema_String.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(253),
    schemaPattern_3.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof Schema_String.Type;

export const AcmeDomainValidationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_4.annotate({ identifier: "AcmeDomainValidationArn" }),
  ),
);

export type AcmeDomainValidationArn = typeof Schema_String.Type;

export const AcmeAuthorizationBehavior = /* @__PURE__ */ initializeSchema(() =>
  Literal("PRE_APPROVED").annotate({ identifier: "AcmeAuthorizationBehavior" }),
);

export type AcmeAuthorizationBehavior = "PRE_APPROVED";

export const AcmeContact: Codec<AcmeContact> = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("REQUIRED"), Literal("NOT_REQUIRED")]).annotate({
      identifier: "AcmeContact",
    }),
);

export type AcmeContact = "REQUIRED" | "NOT_REQUIRED";

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof Schema_String.Type;

export const AcmeExternalAccountBindingArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
      schemaPattern_6.annotate({ identifier: "AcmeExternalAccountBindingArn" }),
    ),
);

export type AcmeExternalAccountBindingArn = typeof Schema_String.Type;

export const MemberCertificateArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "MemberCertificateArn" }),
  ),
);

export type MemberCertificateArn = typeof Schema_String.Type;

export const MemberCertificateAuthorityArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(200),
      schemaPattern_7.annotate({ identifier: "MemberCertificateAuthorityArn" }),
    ),
);

export type MemberCertificateAuthorityArn = typeof Schema_String.Type;

export const PassphraseBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(128).annotate({ identifier: "PassphraseBlob" }),
  ),
);

export type PassphraseBlob = typeof Schema_String.Type;

export const CertificateBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32768),
    schemaPattern_8.annotate({ identifier: "CertificateBody" }),
  ),
);

export type CertificateBody = typeof Schema_String.Type;

export const CertificateChain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2097152),
    schemaPattern_9.annotate({ identifier: "CertificateChain" }),
  ),
);

export type CertificateChain = typeof Schema_String.Type;

export const PrivateKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(524288),
    schemaPattern_10.annotate({ identifier: "PrivateKey" }),
  ),
);

export type PrivateKey = typeof Schema_String.Type;

export const ExpiryEventsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DaysBeforeExpiry: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "ExpiryEventsConfiguration" }),
);

export type ExpiryEventsConfiguration = {
  readonly DaysBeforeExpiry?: typeof Schema_Number.Type;
};

export const CertificateBodyBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32768).annotate({ identifier: "CertificateBodyBlob" }),
  ),
);

export type CertificateBodyBlob = typeof Schema_String.Type;

export const PrivateKeyBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192).annotate({ identifier: "PrivateKeyBlob" }),
  ),
);

export type PrivateKeyBlob = typeof Schema_String.Type;

export const CertificateChainBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2097152).annotate({ identifier: "CertificateChainBlob" }),
  ),
);

export type CertificateChainBlob = typeof Schema_String.Type;

export const CertificateArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_11.annotate({ identifier: "CertificateArn" }),
  ),
);

export type CertificateArn = typeof Schema_String.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10000),
    schemaPattern_12.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const CertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_VALIDATION"),
    Literal("ISSUED"),
    Literal("INACTIVE"),
    Literal("EXPIRED"),
    Literal("VALIDATION_TIMED_OUT"),
    Literal("REVOKED"),
    Literal("FAILED"),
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
  Union([
    Literal("AWS_MANAGED"),
    Literal("ACME"),
    Literal("CUSTOMER_PROVIDED"),
  ]).annotate({ identifier: "CertificateKeyPairOrigin" }),
);

export type CertificateKeyPairOrigin =
  | "AWS_MANAGED"
  | "ACME"
  | "CUSTOMER_PROVIDED";

export const RootHierarchyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("N2_AMAZON_MANAGED"),
    Literal("N2_SFG2_AMAZON_MANAGED"),
  ]).annotate({ identifier: "RootHierarchyType" }),
);

export type RootHierarchyType = "N2_AMAZON_MANAGED" | "N2_SFG2_AMAZON_MANAGED";

export const SortBy = /* @__PURE__ */ initializeSchema(() =>
  Literal("CREATED_AT").annotate({ identifier: "SortBy" }),
);

export type SortBy = "CREATED_AT";

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = "ASCENDING" | "DESCENDING";

export const ContentHashIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_13.annotate({ identifier: "ContentHashIdentifier" }),
  ),
);

export type ContentHashIdentifier = typeof Schema_String.Type;

export const FindingSeverity = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CRITICAL"),
    Literal("HIGH"),
    Literal("MEDIUM"),
    Literal("LOW"),
    Literal("INFORMATIONAL"),
  ]).annotate({ identifier: "FindingSeverity" }),
);

export type FindingSeverity =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "INFORMATIONAL";

export const CertificateHealthSeverity = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CRITICAL"),
    Literal("HIGH"),
    Literal("MEDIUM"),
    Literal("LOW"),
    Literal("INFORMATIONAL"),
    Literal("HEALTHY"),
    Literal("NOT_APPLICABLE"),
    Literal("NOT_EVALUATED"),
  ]).annotate({ identifier: "CertificateHealthSeverity" }),
);

export type CertificateHealthSeverity =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "INFORMATIONAL"
  | "HEALTHY"
  | "NOT_APPLICABLE"
  | "NOT_EVALUATED";

export const TotalCountRelation = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EXACT"), Literal("AT_LEAST")]).annotate({
    identifier: "TotalCountRelation",
  }),
);

export type TotalCountRelation = "EXACT" | "AT_LEAST";

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_14.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof Schema_String.Type;

export const InventoryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "InventoryStatus",
  }),
);

export type InventoryStatus = "ENABLED" | "DISABLED";

export const InventoryTier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ESSENTIALS"), Literal("PRO")]).annotate({
    identifier: "InventoryTier",
  }),
);

export type InventoryTier = "ESSENTIALS" | "PRO";

export const DomainNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(253),
    schemaPattern_15.annotate({ identifier: "DomainNameString" }),
  ),
);

export type DomainNameString = typeof Schema_String.Type;

export const ValidationMethod = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EMAIL"), Literal("DNS"), Literal("HTTP")]).annotate({
    identifier: "ValidationMethod",
  }),
);

export type ValidationMethod = "EMAIL" | "DNS" | "HTTP";

export const PcaArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "PcaArn" }),
  ),
);

export type PcaArn = typeof Schema_String.Type;

export const KeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSA_1024"),
    Literal("RSA_2048"),
    Literal("RSA_3072"),
    Literal("RSA_4096"),
    Literal("EC_prime256v1"),
    Literal("EC_secp384r1"),
    Literal("EC_secp521r1"),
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
  Literal("CLOUDFRONT").annotate({ identifier: "CertificateManagedBy" }),
);

export type CertificateManagedBy = "CLOUDFRONT";

export const CertificateUsage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CLIENT_AND_SERVER_AUTH"),
    Literal("CLIENT_AUTH_ONLY"),
  ]).annotate({ identifier: "CertificateUsage" }),
);

export type CertificateUsage = "CLIENT_AND_SERVER_AUTH" | "CLIENT_AUTH_ONLY";

export const RevocationReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNSPECIFIED"),
    Literal("KEY_COMPROMISE"),
    Literal("CA_COMPROMISE"),
    Literal("AFFILIATION_CHANGED"),
    Literal("SUPERCEDED"),
    Literal("SUPERSEDED"),
    Literal("CESSATION_OF_OPERATION"),
    Literal("CERTIFICATE_HOLD"),
    Literal("REMOVE_FROM_CRL"),
    Literal("PRIVILEGE_WITHDRAWN"),
    Literal("A_A_COMPROMISE"),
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

export const AcmRevocationReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNSPECIFIED"),
    Literal("KEY_COMPROMISE"),
    Literal("CA_COMPROMISE"),
    Literal("AFFILIATION_CHANGED"),
    Literal("SUPERCEDED"),
    Literal("SUPERSEDED"),
    Literal("CESSATION_OF_OPERATION"),
    Literal("CERTIFICATE_HOLD"),
    Literal("REMOVE_FROM_CRL"),
    Literal("PRIVILEGE_WITHDRAWN"),
    Literal("A_A_COMPROMISE"),
  ]).annotate({ identifier: "AcmRevocationReason" }),
);

export type AcmRevocationReason =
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

export const CertificateSerialNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "CertificateSerialNumber" }),
  ),
);

export type CertificateSerialNumber = typeof Schema_String.Type;

export const PrivateCaRevocationReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNSPECIFIED"),
    Literal("KEY_COMPROMISE"),
    Literal("CERTIFICATE_AUTHORITY_COMPROMISE"),
    Literal("AFFILIATION_CHANGED"),
    Literal("SUPERSEDED"),
    Literal("CESSATION_OF_OPERATION"),
    Literal("PRIVILEGE_WITHDRAWN"),
    Literal("A_A_COMPROMISE"),
  ]).annotate({ identifier: "PrivateCaRevocationReason" }),
);

export type PrivateCaRevocationReason =
  | "UNSPECIFIED"
  | "KEY_COMPROMISE"
  | "CERTIFICATE_AUTHORITY_COMPROMISE"
  | "AFFILIATION_CHANGED"
  | "SUPERSEDED"
  | "CESSATION_OF_OPERATION"
  | "PRIVILEGE_WITHDRAWN"
  | "A_A_COMPROMISE";

export const SearchCertificatesSortBy: Codec<SearchCertificatesSortBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("CREATED_AT"),
      Literal("NOT_AFTER"),
      Literal("STATUS"),
      Literal("RENEWAL_STATUS"),
      Literal("EXPORTED"),
      Literal("IN_USE"),
      Literal("NOT_BEFORE"),
      Literal("KEY_ALGORITHM"),
      Literal("TYPE"),
      Literal("CERTIFICATE_ARN"),
      Literal("COMMON_NAME"),
      Literal("REVOKED_AT"),
      Literal("RENEWAL_ELIGIBILITY"),
      Literal("ISSUED_AT"),
      Literal("MANAGED_BY"),
      Literal("EXPORT_OPTION"),
      Literal("VALIDATION_METHOD"),
      Literal("IMPORTED_AT"),
      Literal("ACME_ENDPOINT_ARN"),
      Literal("ACME_ACCOUNT_ID"),
      Literal("CERTIFICATE_KEY_PAIR_ORIGIN"),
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

export const SearchCertificatesSortOrder: Codec<SearchCertificatesSortOrder> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
      identifier: "SearchCertificatesSortOrder",
    }),
  );

export type SearchCertificatesSortOrder = "ASCENDING" | "DESCENDING";

export const SortField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NOT_AFTER"),
    Literal("NOT_BEFORE"),
    Literal("USAGE_COUNT"),
    Literal("SUBJECT"),
    Literal("HIGHEST_FINDING_SEVERITY"),
  ]).annotate({ identifier: "SortField" }),
);

export type SortField =
  | "NOT_AFTER"
  | "NOT_BEFORE"
  | "USAGE_COUNT"
  | "SUBJECT"
  | "HIGHEST_FINDING_SEVERITY";

export const InventorySortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "InventorySortOrder",
  }),
);

export type InventorySortOrder = "ASCENDING" | "DESCENDING";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const PrivateCaCertificateAuthorityStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("CREATING"),
      Literal("PENDING_CERTIFICATE"),
      Literal("ACTIVE"),
      Literal("DELETED"),
      Literal("DISABLED"),
      Literal("EXPIRED"),
      Literal("FAILED"),
    ]).annotate({ identifier: "PrivateCaCertificateAuthorityStatus" }),
  );

export type PrivateCaCertificateAuthorityStatus =
  | "CREATING"
  | "PENDING_CERTIFICATE"
  | "ACTIVE"
  | "DELETED"
  | "DISABLED"
  | "EXPIRED"
  | "FAILED";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(256),
    schemaPattern_16.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const TimeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MINUTES"), Literal("HOURS"), Literal("DAYS")]).annotate({
    identifier: "TimeType",
  }),
);

export type TimeType = "MINUTES" | "HOURS" | "DAYS";

export const AcmeAccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VALID"),
    Literal("DEACTIVATED"),
    Literal("REVOKED"),
  ]).annotate({ identifier: "AcmeAccountStatus" }),
);

export type AcmeAccountStatus = "VALID" | "DEACTIVATED" | "REVOKED";

export const PrevalidationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DNS_PREVALIDATION"), Literal("DNS")]).annotate({
    identifier: "PrevalidationType",
  }),
);

export type PrevalidationType = "DNS_PREVALIDATION" | "DNS";

export const AcmeDomainValidationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VALIDATING"),
    Literal("VALID"),
    Literal("INVALID"),
    Literal("DELETING"),
  ]).annotate({ identifier: "AcmeDomainValidationStatus" }),
);

export type AcmeDomainValidationStatus =
  | "VALIDATING"
  | "VALID"
  | "INVALID"
  | "DELETING";

export const AcmeEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("DELETING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "AcmeEndpointStatus" }),
);

export type AcmeEndpointStatus = "CREATING" | "ACTIVE" | "DELETING" | "FAILED";

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NO_AVAILABLE_CONTACTS"),
    Literal("ADDITIONAL_VERIFICATION_REQUIRED"),
    Literal("DOMAIN_NOT_ALLOWED"),
    Literal("INVALID_PUBLIC_DOMAIN"),
    Literal("DOMAIN_VALIDATION_DENIED"),
    Literal("CAA_ERROR"),
    Literal("PCA_LIMIT_EXCEEDED"),
    Literal("PCA_INVALID_ARN"),
    Literal("PCA_INVALID_STATE"),
    Literal("PCA_REQUEST_FAILED"),
    Literal("PCA_NAME_CONSTRAINTS_VALIDATION"),
    Literal("PCA_RESOURCE_NOT_FOUND"),
    Literal("PCA_INVALID_ARGS"),
    Literal("PCA_INVALID_DURATION"),
    Literal("PCA_ACCESS_DENIED"),
    Literal("SLR_NOT_FOUND"),
    Literal("OTHER"),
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
  Union([
    Literal("IMPORTED"),
    Literal("AMAZON_ISSUED"),
    Literal("PRIVATE"),
  ]).annotate({ identifier: "CertificateType" }),
);

export type CertificateType = "IMPORTED" | "AMAZON_ISSUED" | "PRIVATE";

export const RenewalEligibility = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ELIGIBLE"), Literal("INELIGIBLE")]).annotate({
    identifier: "RenewalEligibility",
  }),
);

export type RenewalEligibility = "ELIGIBLE" | "INELIGIBLE";

export const AcmeAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36).annotate({ identifier: "AcmeAccountId" }),
  ),
);

export type AcmeAccountId = typeof Schema_String.Type;

export const ProvisioningStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLING"),
    Literal("ENABLED"),
    Literal("DISABLING"),
    Literal("DISABLED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ProvisioningStatus" }),
);

export type ProvisioningStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED"
  | "FAILED";

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(32),
    schemaPattern_17.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Schema_String.Type;

export const InventoryExpiryWindowOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "InventoryExpiryWindowOptions" }),
);

export type InventoryExpiryWindowOptions = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InventoryIssuanceTypeOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "InventoryIssuanceTypeOptions" }),
);

export type InventoryIssuanceTypeOptions = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InventoryRegionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "InventoryRegionOptions" }),
);

export type InventoryRegionOptions = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InventoryInUseOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "InventoryInUseOptions" }),
);

export type InventoryInUseOptions = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InventoryKeyAlgorithmOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "InventoryKeyAlgorithmOptions" }),
);

export type InventoryKeyAlgorithmOptions = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InventoryAggregate = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EXPIRY_WINDOW"),
    Literal("ISSUANCE_TYPE"),
    Literal("REGION"),
    Literal("IN_USE"),
    Literal("KEY_ALGORITHM"),
    Literal("HIGHEST_FINDING_SEVERITY"),
  ]).annotate({ identifier: "InventoryAggregate" }),
);

export type InventoryAggregate =
  | "EXPIRY_WINDOW"
  | "ISSUANCE_TYPE"
  | "REGION"
  | "IN_USE"
  | "KEY_ALGORITHM"
  | "HIGHEST_FINDING_SEVERITY";

export const InventoryAggregateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLETE"), Literal("FAILED")]).annotate({
    identifier: "InventoryAggregateStatus",
  }),
);

export type InventoryAggregateStatus = "COMPLETE" | "FAILED";

export const InventoryAggregateGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    Count: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    MinDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    MaxDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "InventoryAggregateGroup" }),
);

export type InventoryAggregateGroup = {
  readonly Value?: typeof Schema_String.Type;
  readonly Count: typeof Schema_Number.Type;
  readonly MinDays?: typeof Schema_Number.Type;
  readonly MaxDays?: typeof Schema_Number.Type;
};

export const ExtendedKeyUsageName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TLS_WEB_SERVER_AUTHENTICATION"),
    Literal("TLS_WEB_CLIENT_AUTHENTICATION"),
    Literal("CODE_SIGNING"),
    Literal("EMAIL_PROTECTION"),
    Literal("TIME_STAMPING"),
    Literal("OCSP_SIGNING"),
    Literal("IPSEC_END_SYSTEM"),
    Literal("IPSEC_TUNNEL"),
    Literal("IPSEC_USER"),
    Literal("ANY"),
    Literal("NONE"),
    Literal("CUSTOM"),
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
  Union([
    Literal("DIGITAL_SIGNATURE"),
    Literal("NON_REPUDIATION"),
    Literal("KEY_ENCIPHERMENT"),
    Literal("DATA_ENCIPHERMENT"),
    Literal("KEY_AGREEMENT"),
    Literal("CERTIFICATE_SIGNING"),
    Literal("CRL_SIGNING"),
    Literal("ENCIPHER_ONLY"),
    Literal("DECIPHER_ONLY"),
    Literal("ANY"),
    Literal("CUSTOM"),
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
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "CertificateExport",
  }),
);

export type CertificateExport = "ENABLED" | "DISABLED";

export const FindingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_18.annotate({ identifier: "FindingId" }),
  ),
);

export type FindingId = typeof Schema_String.Type;

export const FindingRuleId = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NO_VALID_CERTIFICATE"),
    Literal("ACM_RENEWAL_OVERDUE"),
    Literal("EXPIRING_SOON"),
    Literal("NO_USAGE_EVIDENCE"),
    Literal("EXPIRED_CERTIFICATE_IN_USE"),
  ]).annotate({ identifier: "FindingRuleId" }),
);

export type FindingRuleId =
  | "NO_VALID_CERTIFICATE"
  | "ACM_RENEWAL_OVERDUE"
  | "EXPIRING_SOON"
  | "NO_USAGE_EVIDENCE"
  | "EXPIRED_CERTIFICATE_IN_USE";

export const FindingReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("USAGE_NOT_OBSERVABLE"),
    Literal("EXPIRED_NOT_IN_USE"),
    Literal("NOT_IN_USE"),
  ]).annotate({ identifier: "FindingReason" }),
);

export type FindingReason =
  | "USAGE_NOT_OBSERVABLE"
  | "EXPIRED_NOT_IN_USE"
  | "NOT_IN_USE";

export const RelatedResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACM_CERTIFICATE"),
    Literal("PCA_CERTIFICATE"),
    Literal("PCA_CERTIFICATE_AUTHORITY"),
  ]).annotate({ identifier: "RelatedResourceType" }),
);

export type RelatedResourceType =
  | "ACM_CERTIFICATE"
  | "PCA_CERTIFICATE"
  | "PCA_CERTIFICATE_AUTHORITY";

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(11),
    isMaxCodePoints(2048),
    schemaPattern_19.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof Schema_String.Type;

export const IssuanceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AMAZON_ISSUED"),
    Literal("PRIVATE_CA_ISSUED"),
    Literal("IMPORTED"),
    Literal("EXTERNAL"),
    Literal("PRIVATE_CA_DIRECT"),
  ]).annotate({ identifier: "IssuanceType" }),
);

export type IssuanceType =
  | "AMAZON_ISSUED"
  | "PRIVATE_CA_ISSUED"
  | "IMPORTED"
  | "EXTERNAL"
  | "PRIVATE_CA_DIRECT";

export const InventoryAssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CURRENT"), Literal("REPLACED")]).annotate({
    identifier: "InventoryAssociationStatus",
  }),
);

export type InventoryAssociationStatus = "CURRENT" | "REPLACED";

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_20.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema_String.Type;

export const RegionalScopeMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALL_REGIONS"),
    Literal("INCLUDE"),
    Literal("EXCLUDE"),
  ]).annotate({ identifier: "RegionalScopeMode" }),
);

export type RegionalScopeMode = "ALL_REGIONS" | "INCLUDE" | "EXCLUDE";

export const AccountScopeMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALL_ACCOUNTS"),
    Literal("INCLUDE"),
    Literal("EXCLUDE"),
  ]).annotate({ identifier: "AccountScopeMode" }),
);

export type AccountScopeMode = "ALL_ACCOUNTS" | "INCLUDE" | "EXCLUDE";

export const OrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(68),
    schemaPattern_21.annotate({ identifier: "OrganizationalUnitId" }),
  ),
);

export type OrganizationalUnitId = typeof Schema_String.Type;

export const LifecycleManagementStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "LifecycleManagementStatus",
  }),
);

export type LifecycleManagementStatus = "ENABLED" | "DISABLED";

export const InventoryNotificationChannel = /* @__PURE__ */ initializeSchema(
  () => Literal("SNS").annotate({ identifier: "InventoryNotificationChannel" }),
);

export type InventoryNotificationChannel = "SNS";

export const InventoryNotificationTopicArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_22.annotate({
        identifier: "InventoryNotificationTopicArn",
      }),
    ),
);

export type InventoryNotificationTopicArn = typeof Schema_String.Type;

export const InventoryNotificationFrequency = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ONCE"), Literal("DAILY"), Literal("WEEKLY")]).annotate({
      identifier: "InventoryNotificationFrequency",
    }),
);

export type InventoryNotificationFrequency = "ONCE" | "DAILY" | "WEEKLY";

export const CertificateTransparencyLoggingPreference =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "CertificateTransparencyLoggingPreference",
    }),
  );

export type CertificateTransparencyLoggingPreference = "ENABLED" | "DISABLED";

export const MaterialType = /* @__PURE__ */ initializeSchema(() =>
  Literal("X509_CERTIFICATE").annotate({ identifier: "MaterialType" }),
);

export type MaterialType = "X509_CERTIFICATE";

export const ValidityWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NotBefore: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    NotAfter: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ValidityWindow" }),
);

export type ValidityWindow = {
  readonly NotBefore: typeof Schema_Number.Type;
  readonly NotAfter: typeof Schema_Number.Type;
};

export const InventoryCertificateIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Subject: optionalKey(Schema_String),
      Identifiers: Schema_Array(Schema_String).check(isMaxLength(100)),
      HasAdditionalIdentifiers: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "InventoryCertificateIdentity" }),
);

export type InventoryCertificateIdentity = {
  readonly Subject?: typeof Schema_String.Type;
  readonly Identifiers: ReadonlyArray<typeof Schema_String.Type>;
  readonly HasAdditionalIdentifiers?: typeof Schema_Boolean.Type;
};

export const FindingCounts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Critical: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    High: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Medium: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Low: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Informational: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "FindingCounts" }),
);

export type FindingCounts = {
  readonly Critical: typeof Schema_Number.Type;
  readonly High: typeof Schema_Number.Type;
  readonly Medium: typeof Schema_Number.Type;
  readonly Low: typeof Schema_Number.Type;
  readonly Informational: typeof Schema_Number.Type;
};

export const PrivateCaOcspConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    OcspCustomCname: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(253),
        schemaPattern_23,
      ),
    ),
  }).annotate({ identifier: "PrivateCaOcspConfiguration" }),
);

export type PrivateCaOcspConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly OcspCustomCname?: typeof Schema_String.Type;
};

export const AcmCertificateExport = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "AcmCertificateExport",
  }),
);

export type AcmCertificateExport = "ENABLED" | "DISABLED";

export const AcmValidationMethod = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EMAIL"), Literal("DNS"), Literal("HTTP")]).annotate({
    identifier: "AcmValidationMethod",
  }),
);

export type AcmValidationMethod = "EMAIL" | "DNS" | "HTTP";

export const HostedZoneId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_25.annotate({ identifier: "HostedZoneId" }),
  ),
);

export type HostedZoneId = typeof Schema_String.Type;

export const PublicKeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSA_2048"),
    Literal("EC_prime256v1"),
    Literal("EC_secp384r1"),
  ]).annotate({ identifier: "PublicKeyAlgorithm" }),
);

export type PublicKeyAlgorithm = "RSA_2048" | "EC_prime256v1" | "EC_secp384r1";

export const AcmeDomainValidationFailureReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ACCESS_DENIED"),
      Literal("DOMAIN_MISMATCH"),
      Literal("DOMAIN_NOT_ALLOWED"),
      Literal("ENDPOINT_NOT_ACTIVE"),
      Literal("HOSTED_ZONE_NOT_FOUND"),
      Literal("INTERNAL_FAILURE"),
      Literal("INVALID_CHANGE_BATCH"),
      Literal("INVALID_PUBLIC_DOMAIN"),
      Literal("TIMED_OUT"),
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
  Union([
    Literal("PENDING_VALIDATION"),
    Literal("SUCCESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = "PENDING_VALIDATION" | "SUCCESS" | "FAILED";

export const HttpRedirect = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RedirectFrom: optionalKey(Schema_String),
    RedirectTo: optionalKey(Schema_String),
  }).annotate({ identifier: "HttpRedirect" }),
);

export type HttpRedirect = {
  readonly RedirectFrom?: typeof Schema_String.Type;
  readonly RedirectTo?: typeof Schema_String.Type;
};

export const RenewalStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_AUTO_RENEWAL"),
    Literal("PENDING_VALIDATION"),
    Literal("SUCCESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "RenewalStatus" }),
);

export type RenewalStatus =
  | "PENDING_AUTO_RENEWAL"
  | "PENDING_VALIDATION"
  | "SUCCESS"
  | "FAILED";

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_DOMAIN_VALIDATION"),
    Literal("SUCCESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = "PENDING_DOMAIN_VALIDATION" | "SUCCESS" | "FAILED";

export const UpdateType = /* @__PURE__ */ initializeSchema(() =>
  Literal("DOMAIN_VALIDATION_METHOD").annotate({ identifier: "UpdateType" }),
);

export type UpdateType = "DOMAIN_VALIDATION_METHOD";

export const ProvisioningStatusReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("TRUSTED_ACCESS_DISABLED"),
      Literal("INTERNAL_FAILURE"),
    ]).annotate({ identifier: "ProvisioningStatusReasonCode" }),
);

export type ProvisioningStatusReasonCode =
  | "TRUSTED_ACCESS_DISABLED"
  | "INTERNAL_FAILURE";

export const InventoryNotificationDeliveryStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PENDING_VERIFICATION"),
      Literal("VERIFIED"),
      Literal("VERIFICATION_FAILED"),
      Literal("DELIVERED"),
      Literal("DELIVERY_FAILED"),
    ]).annotate({ identifier: "InventoryNotificationDeliveryStatusCode" }),
  );

export type InventoryNotificationDeliveryStatusCode =
  | "PENDING_VERIFICATION"
  | "VERIFIED"
  | "VERIFICATION_FAILED"
  | "DELIVERED"
  | "DELIVERY_FAILED";

export const InventoryTierStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING"), Literal("ACTIVE")]).annotate({
    identifier: "InventoryTierStatus",
  }),
);

export type InventoryTierStatus = "PENDING" | "ACTIVE";

export const InventoryHighestFindingSeverityGroupBy =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("CERTIFICATE_TYPE").annotate({
      identifier: "InventoryHighestFindingSeverityGroupBy",
    }),
  );

export type InventoryHighestFindingSeverityGroupBy = "CERTIFICATE_TYPE";

export const InventoryCertificateType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PUBLIC_TLS"),
    Literal("PRIVATE_TLS"),
    Literal("ACME"),
    Literal("IMPORTED"),
    Literal("OTHER"),
  ]).annotate({ identifier: "InventoryCertificateType" }),
);

export type InventoryCertificateType =
  | "PUBLIC_TLS"
  | "PRIVATE_TLS"
  | "ACME"
  | "IMPORTED"
  | "OTHER";

export const AgentDiscoveryDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Port: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    ServerName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
  }).annotate({ identifier: "AgentDiscoveryDetail" }),
);

export type AgentDiscoveryDetail = {
  readonly Port: typeof Schema_Number.Type;
  readonly ServerName?: typeof Schema_String.Type;
};

export const SerialNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(59),
    schemaPattern_26.annotate({ identifier: "SerialNumber" }),
  ),
);

export type SerialNumber = typeof Schema_String.Type;

export const InventoryAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_20.annotate({ identifier: "InventoryAccountId" }),
  ),
);

export type InventoryAccountId = typeof Schema_String.Type;

export const InventoryRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_17.annotate({ identifier: "InventoryRegion" }),
  ),
);

export type InventoryRegion = typeof Schema_String.Type;

export const InventoryKeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSA_1024"),
    Literal("RSA_2048"),
    Literal("RSA_3072"),
    Literal("RSA_4096"),
    Literal("EC_prime256v1"),
    Literal("EC_secp384r1"),
    Literal("EC_secp521r1"),
    Literal("ED25519"),
    Literal("ED448"),
    Literal("OTHER"),
  ]).annotate({ identifier: "InventoryKeyAlgorithm" }),
);

export type InventoryKeyAlgorithm =
  | "RSA_1024"
  | "RSA_2048"
  | "RSA_3072"
  | "RSA_4096"
  | "EC_prime256v1"
  | "EC_secp384r1"
  | "EC_secp521r1"
  | "ED25519"
  | "ED448"
  | "OTHER";

export const InventoryUsageStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IN_USE"), Literal("NOT_IN_USE")]).annotate({
    identifier: "InventoryUsageStatus",
  }),
);

export type InventoryUsageStatus = "IN_USE" | "NOT_IN_USE";

export const InventoryIssuerDn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "InventoryIssuerDn" }),
  ),
);

export type InventoryIssuerDn = typeof Schema_String.Type;

export const InventoryTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    After: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Before: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InventoryTimeRange" }),
);

export type InventoryTimeRange = {
  readonly After?: typeof Schema_Number.Type;
  readonly Before?: typeof Schema_Number.Type;
};

export const PrivateCaCertificateArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(200),
    schemaPattern_27.annotate({ identifier: "PrivateCaCertificateArn" }),
  ),
);

export type PrivateCaCertificateArn = typeof Schema_String.Type;

export const InventorySignatureAlgorithm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "InventorySignatureAlgorithm",
      }),
    ),
);

export type InventorySignatureAlgorithm = typeof Schema_String.Type;

export const PrivateCaS3ObjectAcl = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PUBLIC_READ"),
    Literal("BUCKET_OWNER_FULL_CONTROL"),
  ]).annotate({ identifier: "PrivateCaS3ObjectAcl" }),
);

export type PrivateCaS3ObjectAcl = "PUBLIC_READ" | "BUCKET_OWNER_FULL_CONTROL";

export const PrivateCaCrlDistributionPointExtensionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OmitExtension: Schema_Boolean,
    }).annotate({
      identifier: "PrivateCaCrlDistributionPointExtensionConfiguration",
    }),
  );

export type PrivateCaCrlDistributionPointExtensionConfiguration = {
  readonly OmitExtension: typeof Schema_Boolean.Type;
};

export const PrivateCaCrlType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLETE"), Literal("PARTITIONED")]).annotate({
    identifier: "PrivateCaCrlType",
  }),
);

export type PrivateCaCrlType = "COMPLETE" | "PARTITIONED";

export const DomainScopeOption = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "DomainScopeOption",
  }),
);

export type DomainScopeOption = "ENABLED" | "DISABLED";

export const RecordType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CNAME").annotate({ identifier: "RecordType" }),
);

export type RecordType = "CNAME";

export const InventoryDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(253).annotate({ identifier: "InventoryDomainName" }),
  ),
);

export type InventoryDomainName = typeof Schema_String.Type;

export const AcmCertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_VALIDATION"),
    Literal("ISSUED"),
    Literal("INACTIVE"),
    Literal("EXPIRED"),
    Literal("VALIDATION_TIMED_OUT"),
    Literal("REVOKED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "AcmCertificateStatus" }),
);

export type AcmCertificateStatus =
  | "PENDING_VALIDATION"
  | "ISSUED"
  | "INACTIVE"
  | "EXPIRED"
  | "VALIDATION_TIMED_OUT"
  | "REVOKED"
  | "FAILED";

export const AcmCertificateType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IMPORTED"),
    Literal("AMAZON_ISSUED"),
    Literal("PRIVATE"),
  ]).annotate({ identifier: "AcmCertificateType" }),
);

export type AcmCertificateType = "IMPORTED" | "AMAZON_ISSUED" | "PRIVATE";

export const AcmRenewalEligibility = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ELIGIBLE"), Literal("INELIGIBLE")]).annotate({
    identifier: "AcmRenewalEligibility",
  }),
);

export type AcmRenewalEligibility = "ELIGIBLE" | "INELIGIBLE";

export const AcmCertificateKeyPairOrigin = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("AWS_MANAGED"),
      Literal("ACME"),
      Literal("CUSTOMER_PROVIDED"),
    ]).annotate({ identifier: "AcmCertificateKeyPairOrigin" }),
);

export type AcmCertificateKeyPairOrigin =
  | "AWS_MANAGED"
  | "ACME"
  | "CUSTOMER_PROVIDED";

export const AcmCertificateManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Literal("CLOUDFRONT").annotate({ identifier: "AcmCertificateManagedBy" }),
);

export type AcmCertificateManagedBy = "CLOUDFRONT";

export const AcmMetadataRevocationReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("UNSPECIFIED"),
      Literal("KEY_COMPROMISE"),
      Literal("CA_COMPROMISE"),
      Literal("AFFILIATION_CHANGED"),
      Literal("SUPERCEDED"),
      Literal("SUPERSEDED"),
      Literal("CESSATION_OF_OPERATION"),
      Literal("CERTIFICATE_HOLD"),
      Literal("REMOVE_FROM_CRL"),
      Literal("PRIVILEGE_WITHDRAWN"),
      Literal("A_A_COMPROMISE"),
    ]).annotate({ identifier: "AcmMetadataRevocationReason" }),
);

export type AcmMetadataRevocationReason =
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

export const InventoryCertificateAuthorityArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(200),
      schemaPattern_7.annotate({
        identifier: "InventoryCertificateAuthorityArn",
      }),
    ),
  );

export type InventoryCertificateAuthorityArn = typeof Schema_String.Type;

export const InventoryAcmeEndpointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_28.annotate({ identifier: "InventoryAcmeEndpointArn" }),
  ),
);

export type InventoryAcmeEndpointArn = typeof Schema_String.Type;

export const InventoryAcmeAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "InventoryAcmeAccountId" }),
  ),
);

export type InventoryAcmeAccountId = typeof Schema_String.Type;

export const PrivateCaMetadataCertificateAuthorityStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("CREATING"),
      Literal("PENDING_CERTIFICATE"),
      Literal("ACTIVE"),
      Literal("DELETED"),
      Literal("DISABLED"),
      Literal("EXPIRED"),
      Literal("FAILED"),
    ]).annotate({ identifier: "PrivateCaMetadataCertificateAuthorityStatus" }),
  );

export type PrivateCaMetadataCertificateAuthorityStatus =
  | "CREATING"
  | "PENDING_CERTIFICATE"
  | "ACTIVE"
  | "DELETED"
  | "DISABLED"
  | "EXPIRED"
  | "FAILED";

export const PrivateCaCertificateAuthorityType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ROOT"), Literal("SUBORDINATE")]).annotate({
      identifier: "PrivateCaCertificateAuthorityType",
    }),
  );

export type PrivateCaCertificateAuthorityType = "ROOT" | "SUBORDINATE";

export const PrivateCaCertificateAuthorityUsageMode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("GENERAL_PURPOSE"),
      Literal("SHORT_LIVED_CERTIFICATE"),
    ]).annotate({ identifier: "PrivateCaCertificateAuthorityUsageMode" }),
  );

export type PrivateCaCertificateAuthorityUsageMode =
  | "GENERAL_PURPOSE"
  | "SHORT_LIVED_CERTIFICATE";

export const PrivateCaKeyStorageSecurityStandard =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("FIPS_140_2_LEVEL_2_OR_HIGHER"),
      Literal("FIPS_140_2_LEVEL_3_OR_HIGHER"),
      Literal("CCPC_LEVEL_1_OR_HIGHER"),
    ]).annotate({ identifier: "PrivateCaKeyStorageSecurityStandard" }),
  );

export type PrivateCaKeyStorageSecurityStandard =
  | "FIPS_140_2_LEVEL_2_OR_HIGHER"
  | "FIPS_140_2_LEVEL_3_OR_HIGHER"
  | "CCPC_LEVEL_1_OR_HIGHER";

export const UsageTargetResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HOST"), Literal("EKS_POD")]).annotate({
    identifier: "UsageTargetResourceType",
  }),
);

export type UsageTargetResourceType = "HOST" | "EKS_POD";

export const InventoryAcmCertificateArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_29.annotate({ identifier: "InventoryAcmCertificateArn" }),
  ),
);

export type InventoryAcmCertificateArn = typeof Schema_String.Type;

export const TimestampRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Start: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    End: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimestampRange" }),
);

export type TimestampRange = {
  readonly Start?: typeof Schema_Number.Type;
  readonly End?: typeof Schema_Number.Type;
};

export const CustomAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectIdentifier: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "CustomAttribute" }),
);

export type CustomAttribute = {
  readonly ObjectIdentifier?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
};

export const OtherName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectIdentifier: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "OtherName" }),
);

export type OtherName = {
  readonly ObjectIdentifier?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
};

export const DomainMatch = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQUALS"),
    Literal("IN_DOMAIN"),
    Literal("CONTAINS"),
  ]).annotate({ identifier: "DomainMatch" }),
);

export type DomainMatch = "EQUALS" | "IN_DOMAIN" | "CONTAINS";

export const AcmCertificateArnMatch = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CURRENT"), Literal("ANY")]).annotate({
    identifier: "AcmCertificateArnMatch",
  }),
);

export type AcmCertificateArnMatch = "CURRENT" | "ANY";

export const PrivateCaCertificateAuthorityRelationship =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ISSUED_BY"), Literal("CA_CERTIFICATE")]).annotate({
      identifier: "PrivateCaCertificateAuthorityRelationship",
    }),
  );

export type PrivateCaCertificateAuthorityRelationship =
  | "ISSUED_BY"
  | "CA_CERTIFICATE";

export const AcmRenewalStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_AUTO_RENEWAL"),
    Literal("PENDING_VALIDATION"),
    Literal("SUCCESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "AcmRenewalStatus" }),
);

export type AcmRenewalStatus =
  | "PENDING_AUTO_RENEWAL"
  | "PENDING_VALIDATION"
  | "SUCCESS"
  | "FAILED";

export const AcmFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NO_AVAILABLE_CONTACTS"),
    Literal("ADDITIONAL_VERIFICATION_REQUIRED"),
    Literal("DOMAIN_NOT_ALLOWED"),
    Literal("INVALID_PUBLIC_DOMAIN"),
    Literal("DOMAIN_VALIDATION_DENIED"),
    Literal("CAA_ERROR"),
    Literal("PCA_LIMIT_EXCEEDED"),
    Literal("PCA_INVALID_ARN"),
    Literal("PCA_INVALID_STATE"),
    Literal("PCA_REQUEST_FAILED"),
    Literal("PCA_NAME_CONSTRAINTS_VALIDATION"),
    Literal("PCA_RESOURCE_NOT_FOUND"),
    Literal("PCA_INVALID_ARGS"),
    Literal("PCA_INVALID_DURATION"),
    Literal("PCA_ACCESS_DENIED"),
    Literal("SLR_NOT_FOUND"),
    Literal("OTHER"),
  ]).annotate({ identifier: "AcmFailureReason" }),
);

export type AcmFailureReason =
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

export const AcmMetadataCertificateExport = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "AcmMetadataCertificateExport",
    }),
);

export type AcmMetadataCertificateExport = "ENABLED" | "DISABLED";

export const AcmMetadataValidationMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("EMAIL"), Literal("DNS"), Literal("HTTP")]).annotate({
      identifier: "AcmMetadataValidationMethod",
    }),
);

export type AcmMetadataValidationMethod = "EMAIL" | "DNS" | "HTTP";

export const AcmUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_DOMAIN_VALIDATION"),
    Literal("SUCCESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "AcmUpdateStatus" }),
);

export type AcmUpdateStatus =
  | "PENDING_DOMAIN_VALIDATION"
  | "SUCCESS"
  | "FAILED";

export const AcmUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Literal("DOMAIN_VALIDATION_METHOD").annotate({ identifier: "AcmUpdateType" }),
);

export type AcmUpdateType = "DOMAIN_VALIDATION_METHOD";

export const FilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "FilterString" }),
  ),
);

export type FilterString = typeof Schema_String.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONTAINS"), Literal("EQUALS")]).annotate({
    identifier: "ComparisonOperator",
  }),
);

export type ComparisonOperator = "CONTAINS" | "EQUALS";

export const DeleteCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    CertificateArn: optionalKey(Arn),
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
  Struct({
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
  Struct({
    message: optionalKey(Schema_String),
    throttlingReasons: optionalKey(Schema_Array(ThrottlingReason)),
  }),
);

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
  readonly throttlingReasons?: ReadonlyArray<ThrottlingReason>;
};

export const CreateAcmeEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcmeEndpointArn: optionalKey(AcmeEndpointArn),
  }),
);

export type CreateAcmeEndpointResponse = {
  readonly AcmeEndpointArn?: AcmeEndpointArn;
};

export const DeleteAcmeEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcmeEndpointArn: AcmeEndpointArn,
  }),
);

export type DeleteAcmeEndpointRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const DescribeAcmeAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcmeEndpointArn: AcmeEndpointArn,
    AccountUrl: Schema_String,
  }),
);

export type DescribeAcmeAccountRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly AccountUrl: typeof Schema_String.Type;
};

export const DescribeAcmeEndpointRequest = DeleteAcmeEndpointRequest;

export type DescribeAcmeEndpointRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const ListAcmeAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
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
    AcmeEndpointArn: AcmeEndpointArn,
  }),
);

export type ListAcmeAccountsRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const ListAcmeDomainValidationsRequest = ListAcmeAccountsRequest;

export type ListAcmeDomainValidationsRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const ListAcmeExternalAccountBindingsRequest = ListAcmeAccountsRequest;

export type ListAcmeExternalAccountBindingsRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
};

export const RevokeAcmeAccountRequest = DescribeAcmeAccountRequest;

export type RevokeAcmeAccountRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly AccountUrl: typeof Schema_String.Type;
};

export const CreateAcmeDomainValidationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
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
  Struct({
    AcmeExternalAccountBindingArn: optionalKey(AcmeExternalAccountBindingArn),
    AcmeEndpointArn: optionalKey(AcmeEndpointArn),
    RoleArn: optionalKey(RoleArn),
    ExpiresAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RevokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUsedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AcmeExternalAccountBinding" }),
);

export type AcmeExternalAccountBinding = {
  readonly AcmeExternalAccountBindingArn?: AcmeExternalAccountBindingArn;
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly RoleArn?: RoleArn;
  readonly ExpiresAt?: typeof Schema_Number.Type;
  readonly RevokedAt?: typeof Schema_Number.Type;
  readonly LastUsedAt?: typeof Schema_Number.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const AcmeExternalAccountBindingSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcmeExternalAccountBindingArn: optionalKey(AcmeExternalAccountBindingArn),
      AcmeEndpointArn: optionalKey(AcmeEndpointArn),
      RoleArn: optionalKey(RoleArn),
      ExpiresAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RevokedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUsedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "AcmeExternalAccountBindingSummary" }),
  );

export type AcmeExternalAccountBindingSummary = {
  readonly AcmeExternalAccountBindingArn?: AcmeExternalAccountBindingArn;
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly RoleArn?: RoleArn;
  readonly ExpiresAt?: typeof Schema_Number.Type;
  readonly RevokedAt?: typeof Schema_Number.Type;
  readonly LastUsedAt?: typeof Schema_Number.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const DeleteMemberCertificateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CertificateArn: MemberCertificateArn,
    }),
);

export type DeleteMemberCertificateInput = {
  readonly CertificateArn: MemberCertificateArn;
};

export const RenewMemberCertificateInput = DeleteMemberCertificateInput;

export type RenewMemberCertificateInput = {
  readonly CertificateArn: MemberCertificateArn;
};

export const RevokeMemberCertificateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CertificateArn: optionalKey(MemberCertificateArn),
    }),
);

export type RevokeMemberCertificateOutput = {
  readonly CertificateArn?: MemberCertificateArn;
};

export const DeleteMemberCertificateAuthorityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: MemberCertificateAuthorityArn,
      PermanentDeletionTimeInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    }),
  );

export type DeleteMemberCertificateAuthorityInput = {
  readonly CertificateAuthorityArn: MemberCertificateAuthorityArn;
  readonly PermanentDeletionTimeInDays?: typeof Schema_Number.Type;
};

export const RestoreMemberCertificateAuthorityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: MemberCertificateAuthorityArn,
    }),
  );

export type RestoreMemberCertificateAuthorityInput = {
  readonly CertificateAuthorityArn: MemberCertificateAuthorityArn;
};

export const ExportCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: Arn,
    Passphrase: PassphraseBlob,
  }),
);

export type ExportCertificateRequest = {
  readonly CertificateArn: Arn;
  readonly Passphrase: PassphraseBlob;
};

export const GetCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Certificate: optionalKey(CertificateBody),
    CertificateChain: optionalKey(CertificateChain),
  }),
);

export type GetCertificateResponse = {
  readonly Certificate?: CertificateBody;
  readonly CertificateChain?: CertificateChain;
};

export const ExportCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Certificate: optionalKey(CertificateBody),
    CertificateChain: optionalKey(CertificateChain),
    PrivateKey: optionalKey(PrivateKey),
  }),
);

export type ExportCertificateResponse = {
  readonly Certificate?: CertificateBody;
  readonly CertificateChain?: CertificateChain;
  readonly PrivateKey?: PrivateKey;
};

export const GetAccountConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExpiryEvents: optionalKey(ExpiryEventsConfiguration),
    }),
);

export type GetAccountConfigurationResponse = {
  readonly ExpiryEvents?: ExpiryEventsConfiguration;
};

export const ListCertificateDomainValidationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateArn: CertificateArn,
      NextToken: optionalKey(NextToken),
      MaxItems: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListCertificateDomainValidationsRequest = {
  readonly CertificateArn: CertificateArn;
  readonly NextToken?: NextToken;
  readonly MaxItems?: typeof Schema_Number.Type;
};

export const ListInventoryRelatedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateIdentifier: ContentHashIdentifier,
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
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    }),
  );

export type ListInventoryRelatedResourcesInput = {
  readonly CertificateIdentifier: ContentHashIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListInventoryUsagesInput = ListInventoryRelatedResourcesInput;

export type ListInventoryUsagesInput = {
  readonly CertificateIdentifier: ContentHashIdentifier;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListInventoryFindingsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateIdentifier: ContentHashIdentifier,
    Severity: optionalKey(FindingSeverity),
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
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListInventoryFindingsInput = {
  readonly CertificateIdentifier: ContentHashIdentifier;
  readonly Severity?: FindingSeverity;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const PutAccountConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExpiryEvents: optionalKey(ExpiryEventsConfiguration),
      IdempotencyToken: IdempotencyToken,
    }),
);

export type PutAccountConfigurationRequest = {
  readonly ExpiryEvents?: ExpiryEventsConfiguration;
  readonly IdempotencyToken: IdempotencyToken;
};

export const InventoryTierScheduledChange = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tier: optionalKey(InventoryTier),
      EffectiveAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "InventoryTierScheduledChange" }),
);

export type InventoryTierScheduledChange = {
  readonly Tier?: InventoryTier;
  readonly EffectiveAt: typeof Schema_Number.Type;
};

export const ResendValidationEmailRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    DomainName: DomainNameString,
    ValidationDomain: DomainNameString,
  }).annotate({ identifier: "DomainValidationOption" }),
);

export type DomainValidationOption = {
  readonly DomainName: DomainNameString;
  readonly ValidationDomain: DomainNameString;
};

export const EmailValidationChallenge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValidationEmails: optionalKey(Schema_Array(Schema_String)),
    ValidationDomain: optionalKey(DomainNameString),
  }).annotate({ identifier: "EmailValidationChallenge" }),
);

export type EmailValidationChallenge = {
  readonly ValidationEmails?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ValidationDomain?: DomainNameString;
};

export const DomainValidationMethodUpdateSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      From: optionalKey(ValidationMethod),
      To: optionalKey(ValidationMethod),
    }).annotate({ identifier: "DomainValidationMethodUpdateSummary" }),
  );

export type DomainValidationMethodUpdateSummary = {
  readonly From?: ValidationMethod;
  readonly To?: ValidationMethod;
};

export const RevokeCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: Arn,
    RevocationReason: RevocationReason,
  }),
);

export type RevokeCertificateRequest = {
  readonly CertificateArn: Arn;
  readonly RevocationReason: RevocationReason;
};

export const RevokeMemberCertificateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CertificateArn: MemberCertificateArn,
      RevocationReason: AcmRevocationReason,
    }),
);

export type RevokeMemberCertificateInput = {
  readonly CertificateArn: MemberCertificateArn;
  readonly RevocationReason: AcmRevocationReason;
};

export const RevokeMemberIssuedCertificateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: MemberCertificateAuthorityArn,
      CertificateSerial: CertificateSerialNumber,
      RevocationReason: PrivateCaRevocationReason,
    }),
  );

export type RevokeMemberIssuedCertificateInput = {
  readonly CertificateAuthorityArn: MemberCertificateAuthorityArn;
  readonly CertificateSerial: CertificateSerialNumber;
  readonly RevocationReason: PrivateCaRevocationReason;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: Arn;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value?: TagValue;
};

export const Expiration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Type: TimeType,
  }).annotate({ identifier: "Expiration" }),
);

export type Expiration = {
  readonly Value: typeof Schema_Number.Type;
  readonly Type: TimeType;
};

export const AcmeAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountUrl: optionalKey(Schema_String),
    PublicKeyThumbprint: optionalKey(Schema_String),
    Status: optionalKey(AcmeAccountStatus),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AcmeExternalAccountBindingArn: optionalKey(AcmeExternalAccountBindingArn),
    Contacts: optionalKey(
      Schema_Array(Schema_String).annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "AcmeAccount" }),
);

export type AcmeAccount = {
  readonly AccountUrl?: typeof Schema_String.Type;
  readonly PublicKeyThumbprint?: typeof Schema_String.Type;
  readonly Status?: AcmeAccountStatus;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly AcmeExternalAccountBindingArn?: AcmeExternalAccountBindingArn;
  readonly Contacts?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AcmeAccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountUrl: optionalKey(Schema_String),
    PublicKeyThumbprint: optionalKey(Schema_String),
    Status: optionalKey(AcmeAccountStatus),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AcmeExternalAccountBindingArn: optionalKey(AcmeExternalAccountBindingArn),
    Contacts: optionalKey(
      Schema_Array(Schema_String).annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "AcmeAccountSummary" }),
);

export type AcmeAccountSummary = {
  readonly AccountUrl?: typeof Schema_String.Type;
  readonly PublicKeyThumbprint?: typeof Schema_String.Type;
  readonly Status?: AcmeAccountStatus;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly AcmeExternalAccountBindingArn?: AcmeExternalAccountBindingArn;
  readonly Contacts?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ExtendedKeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(ExtendedKeyUsageName),
    OID: optionalKey(Schema_String),
  }).annotate({ identifier: "ExtendedKeyUsage" }),
);

export type ExtendedKeyUsage = {
  readonly Name?: ExtendedKeyUsageName;
  readonly OID?: typeof Schema_String.Type;
};

export const KeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(KeyUsageName),
  }).annotate({ identifier: "KeyUsage" }),
);

export type KeyUsage = {
  readonly Name?: KeyUsageName;
};

export const Filters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    extendedKeyUsage: optionalKey(Schema_Array(ExtendedKeyUsageName)),
    keyUsage: optionalKey(Schema_Array(KeyUsageName)),
    keyTypes: optionalKey(Schema_Array(KeyAlgorithm)),
    exportOption: optionalKey(CertificateExport),
    managedBy: optionalKey(CertificateManagedBy),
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
  Struct({
    CertificateArn: optionalKey(Arn),
    DomainName: optionalKey(DomainNameString),
    SubjectAlternativeNameSummaries: optionalKey(
      Schema_Array(DomainNameString).check(isMinLength(1), isMaxLength(100)),
    ),
    HasAdditionalSubjectAlternativeNames: optionalKey(Schema_Boolean),
    Status: optionalKey(CertificateStatus),
    Type: optionalKey(CertificateType),
    KeyAlgorithm: optionalKey(Schema_String),
    KeyUsages: optionalKey(Schema_Array(KeyUsageName)),
    ExtendedKeyUsages: optionalKey(Schema_Array(ExtendedKeyUsageName)),
    ExportOption: optionalKey(CertificateExport),
    InUse: optionalKey(Schema_Boolean),
    Exported: optionalKey(Schema_Boolean),
    RenewalEligibility: optionalKey(RenewalEligibility),
    NotBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NotAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IssuedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImportedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RevokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ManagedBy: optionalKey(CertificateManagedBy),
    CertificateKeyPairOrigin: optionalKey(CertificateKeyPairOrigin),
    CertificateUsage: optionalKey(CertificateUsage),
    RootHierarchyType: optionalKey(RootHierarchyType),
  }).annotate({ identifier: "CertificateSummary" }),
);

export type CertificateSummary = {
  readonly CertificateArn?: Arn;
  readonly DomainName?: DomainNameString;
  readonly SubjectAlternativeNameSummaries?: ReadonlyArray<DomainNameString>;
  readonly HasAdditionalSubjectAlternativeNames?: typeof Schema_Boolean.Type;
  readonly Status?: CertificateStatus;
  readonly Type?: CertificateType;
  readonly KeyAlgorithm?: typeof Schema_String.Type;
  readonly KeyUsages?: ReadonlyArray<KeyUsageName>;
  readonly ExtendedKeyUsages?: ReadonlyArray<ExtendedKeyUsageName>;
  readonly ExportOption?: CertificateExport;
  readonly InUse?: typeof Schema_Boolean.Type;
  readonly Exported?: typeof Schema_Boolean.Type;
  readonly RenewalEligibility?: RenewalEligibility;
  readonly NotBefore?: typeof Schema_Number.Type;
  readonly NotAfter?: typeof Schema_Number.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly IssuedAt?: typeof Schema_Number.Type;
  readonly ImportedAt?: typeof Schema_Number.Type;
  readonly RevokedAt?: typeof Schema_Number.Type;
  readonly ManagedBy?: CertificateManagedBy;
  readonly CertificateKeyPairOrigin?: CertificateKeyPairOrigin;
  readonly CertificateUsage?: CertificateUsage;
  readonly RootHierarchyType?: RootHierarchyType;
};

export const SeriesFindingContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: MemberCertificateArn,
    AccountId: AccountId,
    Region: Region,
  }).annotate({ identifier: "SeriesFindingContext" }),
);

export type SeriesFindingContext = {
  readonly CertificateArn: MemberCertificateArn;
  readonly AccountId: AccountId;
  readonly Region: Region;
};

export const RegionalScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: RegionalScopeMode,
    Regions: optionalKey(
      Schema_Array(Region).check(
        isMinLength(1),
        isMaxLength(100),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "RegionalScope" }),
);

export type RegionalScope = {
  readonly Mode: RegionalScopeMode;
  readonly Regions?: ReadonlyArray<Region>;
};

export const AccountScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: AccountScopeMode,
    OrganizationalUnitIds: optionalKey(
      Schema_Array(OrganizationalUnitId).check(
        isMaxLength(100),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    AccountIds: optionalKey(
      Schema_Array(AccountId).check(
        isMaxLength(500),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "AccountScope" }),
);

export type AccountScope = {
  readonly Mode: AccountScopeMode;
  readonly OrganizationalUnitIds?: ReadonlyArray<OrganizationalUnitId>;
  readonly AccountIds?: ReadonlyArray<AccountId>;
};

export const LifecycleManagement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: LifecycleManagementStatus,
  }).annotate({ identifier: "LifecycleManagement" }),
);

export type LifecycleManagement = {
  readonly Status: LifecycleManagementStatus;
};

export const InventoryExpiryNotification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(Schema_Boolean),
      Channel: optionalKey(InventoryNotificationChannel),
      TopicArn: optionalKey(InventoryNotificationTopicArn),
      LeadTimeDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      Frequency: optionalKey(InventoryNotificationFrequency),
    }).annotate({ identifier: "InventoryExpiryNotification" }),
);

export type InventoryExpiryNotification = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly Channel?: InventoryNotificationChannel;
  readonly TopicArn?: InventoryNotificationTopicArn;
  readonly LeadTimeDays?: typeof Schema_Number.Type;
  readonly Frequency?: InventoryNotificationFrequency;
};

export const CertificateOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateTransparencyLoggingPreference: optionalKey(
      CertificateTransparencyLoggingPreference,
    ),
    Export: optionalKey(CertificateExport),
    ValidationMethod: optionalKey(ValidationMethod),
  }).annotate({ identifier: "CertificateOptions" }),
);

export type CertificateOptions = {
  readonly CertificateTransparencyLoggingPreference?: CertificateTransparencyLoggingPreference;
  readonly Export?: CertificateExport;
  readonly ValidationMethod?: ValidationMethod;
};

export const AcmCertificateOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Export: optionalKey(AcmCertificateExport),
    ValidationMethod: optionalKey(AcmValidationMethod),
  }).annotate({ identifier: "AcmCertificateOptions" }),
);

export type AcmCertificateOptions = {
  readonly Export?: AcmCertificateExport;
  readonly ValidationMethod?: AcmValidationMethod;
};

export const PublicCertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowedKeyAlgorithms: optionalKey(Schema_Array(PublicKeyAlgorithm)),
  }).annotate({ identifier: "PublicCertificateAuthority" }),
);

export type PublicCertificateAuthority = {
  readonly AllowedKeyAlgorithms?: ReadonlyArray<PublicKeyAlgorithm>;
};

export const FailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Reason: optionalKey(AcmeDomainValidationFailureReason),
    Message: optionalKey(Schema_String),
  }).annotate({ identifier: "FailureDetails" }),
);

export type FailureDetails = {
  readonly Reason?: AcmeDomainValidationFailureReason;
  readonly Message?: typeof Schema_String.Type;
};

export const AcmCertificateMetadataFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          Status: CertificateStatus,
        }).annotate({ title: "Status" }),
        Struct({
          RenewalStatus: RenewalStatus,
        }).annotate({ title: "RenewalStatus" }),
        Struct({
          Type: CertificateType,
        }).annotate({ title: "Type" }),
        Struct({
          InUse: Schema_Boolean,
        }).annotate({ title: "InUse" }),
        Struct({
          Exported: Schema_Boolean,
        }).annotate({ title: "Exported" }),
        Struct({
          ExportOption: CertificateExport,
        }).annotate({ title: "ExportOption" }),
        Struct({
          ManagedBy: CertificateManagedBy,
        }).annotate({ title: "ManagedBy" }),
        Struct({
          ValidationMethod: ValidationMethod,
        }).annotate({ title: "ValidationMethod" }),
        Struct({
          CertificateKeyPairOrigin: CertificateKeyPairOrigin,
        }).annotate({ title: "CertificateKeyPairOrigin" }),
        Struct({
          AcmeEndpointArn: Arn,
        }).annotate({ title: "AcmeEndpointArn" }),
        Struct({
          AcmeAccountId: AcmeAccountId,
        }).annotate({ title: "AcmeAccountId" }),
        Struct({
          RootHierarchyType: RootHierarchyType,
        }).annotate({ title: "RootHierarchyType" }),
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
      readonly InUse: typeof Schema_Boolean.Type;
    }
  | {
      readonly Exported: typeof Schema_Boolean.Type;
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
    }
  | {
      readonly RootHierarchyType: RootHierarchyType;
    };

export const AcmCertificateMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Exported: optionalKey(Schema_Boolean),
    ImportedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InUse: optionalKey(Schema_Boolean),
    IssuedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RenewalEligibility: optionalKey(RenewalEligibility),
    RevokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(CertificateStatus),
    RenewalStatus: optionalKey(RenewalStatus),
    Type: optionalKey(CertificateType),
    ExportOption: optionalKey(CertificateExport),
    ManagedBy: optionalKey(CertificateManagedBy),
    ValidationMethod: optionalKey(ValidationMethod),
    CertificateKeyPairOrigin: optionalKey(CertificateKeyPairOrigin),
    AcmeEndpointArn: optionalKey(Arn),
    AcmeAccountId: optionalKey(AcmeAccountId),
    CertificateUsage: optionalKey(CertificateUsage),
    RootHierarchyType: optionalKey(RootHierarchyType),
  }).annotate({ identifier: "AcmCertificateMetadata" }),
);

export type AcmCertificateMetadata = {
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly Exported?: typeof Schema_Boolean.Type;
  readonly ImportedAt?: typeof Schema_Number.Type;
  readonly InUse?: typeof Schema_Boolean.Type;
  readonly IssuedAt?: typeof Schema_Number.Type;
  readonly RenewalEligibility?: RenewalEligibility;
  readonly RevokedAt?: typeof Schema_Number.Type;
  readonly Status?: CertificateStatus;
  readonly RenewalStatus?: RenewalStatus;
  readonly Type?: CertificateType;
  readonly ExportOption?: CertificateExport;
  readonly ManagedBy?: CertificateManagedBy;
  readonly ValidationMethod?: ValidationMethod;
  readonly CertificateKeyPairOrigin?: CertificateKeyPairOrigin;
  readonly AcmeEndpointArn?: Arn;
  readonly AcmeAccountId?: AcmeAccountId;
  readonly CertificateUsage?: CertificateUsage;
  readonly RootHierarchyType?: RootHierarchyType;
};

export const ProvisioningStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: ProvisioningStatusReasonCode,
    Message: optionalKey(Schema_String),
  }).annotate({ identifier: "ProvisioningStatusReason" }),
);

export type ProvisioningStatusReason = {
  readonly Code: ProvisioningStatusReasonCode;
  readonly Message?: typeof Schema_String.Type;
};

export const InventoryNotificationDeliveryStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: InventoryNotificationDeliveryStatusCode,
      UpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Message: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    }).annotate({ identifier: "InventoryNotificationDeliveryStatus" }),
  );

export type InventoryNotificationDeliveryStatus = {
  readonly Status: InventoryNotificationDeliveryStatusCode;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const InventoryHighestFindingSeverityOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupBy: optionalKey(InventoryHighestFindingSeverityGroupBy),
    }).annotate({ identifier: "InventoryHighestFindingSeverityOptions" }),
  );

export type InventoryHighestFindingSeverityOptions = {
  readonly GroupBy?: InventoryHighestFindingSeverityGroupBy;
};

export const InventoryCertificateTypeGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CertificateType: InventoryCertificateType,
      CertificateCount: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
      ),
      Groups: Schema_Array(InventoryAggregateGroup).check(isMaxLength(100)),
    }).annotate({ identifier: "InventoryCertificateTypeGroup" }),
);

export type InventoryCertificateTypeGroup = {
  readonly CertificateType: InventoryCertificateType;
  readonly CertificateCount: typeof Schema_Number.Type;
  readonly Groups: ReadonlyArray<InventoryAggregateGroup>;
};

export const InventoryX509Details = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Issuer: Schema_String,
    SerialNumber: Schema_String,
    NotBefore: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    NotAfter: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    SubjectAlternativeNames: Schema_Array(Schema_String).check(
      isMaxLength(1000),
    ),
    KeyAlgorithm: InventoryKeyAlgorithm,
    IssuanceType: IssuanceType,
    SignatureAlgorithm: optionalKey(Schema_String),
    KeySizeBits: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "InventoryX509Details" }),
);

export type InventoryX509Details = {
  readonly Issuer: typeof Schema_String.Type;
  readonly SerialNumber: typeof Schema_String.Type;
  readonly NotBefore: typeof Schema_Number.Type;
  readonly NotAfter: typeof Schema_Number.Type;
  readonly SubjectAlternativeNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly KeyAlgorithm: InventoryKeyAlgorithm;
  readonly IssuanceType: IssuanceType;
  readonly SignatureAlgorithm?: typeof Schema_String.Type;
  readonly KeySizeBits?: typeof Schema_Number.Type;
};

export const PrivateCaCrlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    ExpirationInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    CustomCname: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(253),
        schemaPattern_23,
      ),
    ),
    S3ObjectAcl: optionalKey(PrivateCaS3ObjectAcl),
    CrlDistributionPointExtensionConfiguration: optionalKey(
      PrivateCaCrlDistributionPointExtensionConfiguration,
    ),
    CrlType: optionalKey(PrivateCaCrlType),
    CustomPath: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(253),
        schemaPattern_24,
      ),
    ),
  }).annotate({ identifier: "PrivateCaCrlConfiguration" }),
);

export type PrivateCaCrlConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly ExpirationInDays?: typeof Schema_Number.Type;
  readonly CustomCname?: typeof Schema_String.Type;
  readonly S3ObjectAcl?: PrivateCaS3ObjectAcl;
  readonly CrlDistributionPointExtensionConfiguration?: PrivateCaCrlDistributionPointExtensionConfiguration;
  readonly CrlType?: PrivateCaCrlType;
  readonly CustomPath?: typeof Schema_String.Type;
};

export const DomainScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExactDomain: optionalKey(DomainScopeOption),
    Subdomains: optionalKey(DomainScopeOption),
    Wildcards: optionalKey(DomainScopeOption),
  }).annotate({ identifier: "DomainScope" }),
);

export type DomainScope = {
  readonly ExactDomain?: DomainScopeOption;
  readonly Subdomains?: DomainScopeOption;
  readonly Wildcards?: DomainScopeOption;
};

export const ResourceRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Type: RecordType,
    Value: Schema_String,
  }).annotate({ identifier: "ResourceRecord" }),
);

export type ResourceRecord = {
  readonly Name: typeof Schema_String.Type;
  readonly Type: RecordType;
  readonly Value: typeof Schema_String.Type;
};

export const PrivateCaMetadataCertificateAuthority =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Status: optionalKey(PrivateCaMetadataCertificateAuthorityStatus),
      Type: optionalKey(PrivateCaCertificateAuthorityType),
      UsageMode: optionalKey(PrivateCaCertificateAuthorityUsageMode),
      KeyStorageSecurityStandard: optionalKey(
        PrivateCaKeyStorageSecurityStandard,
      ),
      Serial: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
      NotBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NotAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastStateChangeAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RestorableUntil: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "PrivateCaMetadataCertificateAuthority" }),
  );

export type PrivateCaMetadataCertificateAuthority = {
  readonly UpdatedAt: typeof Schema_Number.Type;
  readonly Status?: PrivateCaMetadataCertificateAuthorityStatus;
  readonly Type?: PrivateCaCertificateAuthorityType;
  readonly UsageMode?: PrivateCaCertificateAuthorityUsageMode;
  readonly KeyStorageSecurityStandard?: PrivateCaKeyStorageSecurityStandard;
  readonly Serial?: typeof Schema_String.Type;
  readonly NotBefore?: typeof Schema_Number.Type;
  readonly NotAfter?: typeof Schema_Number.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastStateChangeAt?: typeof Schema_Number.Type;
  readonly RestorableUntil?: typeof Schema_Number.Type;
};

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: UsageTargetResourceType,
    Value: Schema_String,
  }).annotate({ identifier: "ResourceIdentifier" }),
);

export type ResourceIdentifier = {
  readonly ResourceType: UsageTargetResourceType;
  readonly Value: typeof Schema_String.Type;
};

export const AgentAutomationDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: InventoryAcmCertificateArn,
  }).annotate({ identifier: "AgentAutomationDetail" }),
);

export type AgentAutomationDetail = {
  readonly CertificateArn: InventoryAcmCertificateArn;
};

export const DistinguishedName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CommonName: optionalKey(Schema_String),
    DomainComponents: optionalKey(Schema_Array(Schema_String)),
    Country: optionalKey(Schema_String),
    CustomAttributes: optionalKey(Schema_Array(CustomAttribute)),
    DistinguishedNameQualifier: optionalKey(Schema_String),
    GenerationQualifier: optionalKey(Schema_String),
    GivenName: optionalKey(Schema_String),
    Initials: optionalKey(Schema_String),
    Locality: optionalKey(Schema_String),
    Organization: optionalKey(Schema_String),
    OrganizationalUnit: optionalKey(Schema_String),
    Pseudonym: optionalKey(Schema_String),
    SerialNumber: optionalKey(Schema_String),
    State: optionalKey(Schema_String),
    Surname: optionalKey(Schema_String),
    Title: optionalKey(Schema_String),
  }).annotate({ identifier: "DistinguishedName" }),
);

export type DistinguishedName = {
  readonly CommonName?: typeof Schema_String.Type;
  readonly DomainComponents?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Country?: typeof Schema_String.Type;
  readonly CustomAttributes?: ReadonlyArray<CustomAttribute>;
  readonly DistinguishedNameQualifier?: typeof Schema_String.Type;
  readonly GenerationQualifier?: typeof Schema_String.Type;
  readonly GivenName?: typeof Schema_String.Type;
  readonly Initials?: typeof Schema_String.Type;
  readonly Locality?: typeof Schema_String.Type;
  readonly Organization?: typeof Schema_String.Type;
  readonly OrganizationalUnit?: typeof Schema_String.Type;
  readonly Pseudonym?: typeof Schema_String.Type;
  readonly SerialNumber?: typeof Schema_String.Type;
  readonly State?: typeof Schema_String.Type;
  readonly Surname?: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
};

export const DomainPredicate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: InventoryDomainName,
    Match: DomainMatch,
  }).annotate({ identifier: "DomainPredicate" }),
);

export type DomainPredicate = {
  readonly Value: InventoryDomainName;
  readonly Match: DomainMatch;
};

export const AcmCertificateArnPredicate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: MemberCertificateArn,
    Match: AcmCertificateArnMatch,
  }).annotate({ identifier: "AcmCertificateArnPredicate" }),
);

export type AcmCertificateArnPredicate = {
  readonly Value: MemberCertificateArn;
  readonly Match: AcmCertificateArnMatch;
};

export const PrivateCaCertificateAuthorityArnPredicate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: InventoryCertificateAuthorityArn,
      Relationship: PrivateCaCertificateAuthorityRelationship,
    }).annotate({ identifier: "PrivateCaCertificateAuthorityArnPredicate" }),
  );

export type PrivateCaCertificateAuthorityArnPredicate = {
  readonly Value: InventoryCertificateAuthorityArn;
  readonly Relationship: PrivateCaCertificateAuthorityRelationship;
};

export const AcmRenewalSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RenewalStatus: AcmRenewalStatus,
    RenewalStatusReason: optionalKey(AcmFailureReason),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AcmRenewalSummary" }),
);

export type AcmRenewalSummary = {
  readonly RenewalStatus: AcmRenewalStatus;
  readonly RenewalStatusReason?: AcmFailureReason;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const AcmMetadataCertificateOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Export: optionalKey(AcmMetadataCertificateExport),
      ValidationMethod: optionalKey(AcmMetadataValidationMethod),
    }).annotate({ identifier: "AcmMetadataCertificateOptions" }),
);

export type AcmMetadataCertificateOptions = {
  readonly Export?: AcmMetadataCertificateExport;
  readonly ValidationMethod?: AcmMetadataValidationMethod;
};

export const AcmUpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(AcmUpdateStatus),
    Type: optionalKey(AcmUpdateType),
    RequestedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AcmUpdateSummary" }),
);

export type AcmUpdateSummary = {
  readonly Status?: AcmUpdateStatus;
  readonly Type?: AcmUpdateType;
  readonly RequestedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const CommonNameFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: FilterString,
    ComparisonOperator: ComparisonOperator,
  }).annotate({ identifier: "CommonNameFilter" }),
);

export type CommonNameFilter = {
  readonly Value: FilterString;
  readonly ComparisonOperator: ComparisonOperator;
};

export const DnsNameFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      ExternalAccountBinding: optionalKey(AcmeExternalAccountBinding),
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
    Struct({
      ExternalAccountBindings: optionalKey(
        Schema_Array(AcmeExternalAccountBindingSummary),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListAcmeExternalAccountBindingsResponse = {
  readonly ExternalAccountBindings?: ReadonlyArray<AcmeExternalAccountBindingSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const InventoryTierConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tier: InventoryTier,
    Status: InventoryTierStatus,
    ScheduledChange: optionalKey(InventoryTierScheduledChange),
  }).annotate({ identifier: "InventoryTierConfiguration" }),
);

export type InventoryTierConfiguration = {
  readonly Tier: InventoryTier;
  readonly Status: InventoryTierStatus;
  readonly ScheduledChange?: InventoryTierScheduledChange;
};

export const UpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(UpdateStatus),
    Type: optionalKey(UpdateType),
    DomainValidationMethodUpdateSummary: optionalKey(
      DomainValidationMethodUpdateSummary,
    ),
    RequestedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "UpdateSummary" }),
);

export type UpdateSummary = {
  readonly Status?: UpdateStatus;
  readonly Type?: UpdateType;
  readonly DomainValidationMethodUpdateSummary?: DomainValidationMethodUpdateSummary;
  readonly RequestedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const AddTagsToCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CertificateArn: Arn,
      Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    }),
);

export type AddTagsToCertificateRequest = {
  readonly CertificateArn: Arn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const ImportCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: optionalKey(Arn),
    Certificate: CertificateBodyBlob,
    PrivateKey: PrivateKeyBlob,
    CertificateChain: optionalKey(CertificateChainBlob),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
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
    Struct({
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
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
  Struct({
    ResourceArn: Arn,
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: Arn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateAcmeExternalAccountBindingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IdempotencyToken: optionalKey(Schema_String),
      AcmeEndpointArn: AcmeEndpointArn,
      RoleArn: RoleArn,
      Expiration: optionalKey(Expiration),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }),
  );

export type CreateAcmeExternalAccountBindingRequest = {
  readonly IdempotencyToken?: typeof Schema_String.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly RoleArn: RoleArn;
  readonly Expiration?: Expiration;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const DescribeAcmeAccountResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcmeAccount: optionalKey(AcmeAccount),
    }),
);

export type DescribeAcmeAccountResponse = {
  readonly AcmeAccount?: AcmeAccount;
};

export const ListAcmeAccountsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcmeAccounts: optionalKey(Schema_Array(AcmeAccountSummary)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListAcmeAccountsResponse = {
  readonly AcmeAccounts?: ReadonlyArray<AcmeAccountSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListCertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateStatuses: optionalKey(Schema_Array(CertificateStatus)),
    CertificateKeyPairOrigins: optionalKey(
      Schema_Array(CertificateKeyPairOrigin).check(
        isMinLength(1),
        isMaxLength(3),
      ),
    ),
    RootHierarchyTypes: optionalKey(
      Schema_Array(RootHierarchyType).check(isMinLength(1), isMaxLength(5)),
    ),
    Includes: optionalKey(Filters),
    NextToken: optionalKey(NextToken),
    MaxItems: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    SortBy: optionalKey(SortBy),
    SortOrder: optionalKey(SortOrder),
  }),
);

export type ListCertificatesRequest = {
  readonly CertificateStatuses?: ReadonlyArray<CertificateStatus>;
  readonly CertificateKeyPairOrigins?: ReadonlyArray<CertificateKeyPairOrigin>;
  readonly RootHierarchyTypes?: ReadonlyArray<RootHierarchyType>;
  readonly Includes?: Filters;
  readonly NextToken?: NextToken;
  readonly MaxItems?: typeof Schema_Number.Type;
  readonly SortBy?: SortBy;
  readonly SortOrder?: SortOrder;
};

export const ListCertificatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    CertificateSummaryList: optionalKey(Schema_Array(CertificateSummary)),
  }),
);

export type ListCertificatesResponse = {
  readonly NextToken?: NextToken;
  readonly CertificateSummaryList?: ReadonlyArray<CertificateSummary>;
};

export const FindingScope = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Series: SeriesFindingContext,
      }).annotate({ title: "Series" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FindingScope" }),
);

export type FindingScope = {
  readonly Series: SeriesFindingContext;
};

export const PutInventoryConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegionalScope: RegionalScope,
      AccountScope: AccountScope,
      DataRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(90).annotate({
            expected: "a value greater than or equal to 90",
          }),
          isLessThanOrEqualTo(365).annotate({
            expected: "a value less than or equal to 365",
          }),
        ),
      ),
      Status: InventoryStatus,
      LifecycleManagement: optionalKey(LifecycleManagement),
      ExpiryNotification: optionalKey(InventoryExpiryNotification),
      InventoryTier: optionalKey(InventoryTier),
    }),
);

export type PutInventoryConfigurationInput = {
  readonly RegionalScope: RegionalScope;
  readonly AccountScope: AccountScope;
  readonly DataRetentionDays?: typeof Schema_Number.Type;
  readonly Status: InventoryStatus;
  readonly LifecycleManagement?: LifecycleManagement;
  readonly ExpiryNotification?: InventoryExpiryNotification;
  readonly InventoryTier?: InventoryTier;
};

export const RequestCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainNameString,
    ValidationMethod: optionalKey(ValidationMethod),
    SubjectAlternativeNames: optionalKey(
      Schema_Array(DomainNameString).check(isMinLength(1), isMaxLength(100)),
    ),
    IdempotencyToken: optionalKey(IdempotencyToken),
    DomainValidationOptions: optionalKey(
      Schema_Array(DomainValidationOption).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    Options: optionalKey(CertificateOptions),
    CertificateAuthorityArn: optionalKey(PcaArn),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    KeyAlgorithm: optionalKey(KeyAlgorithm),
    ManagedBy: optionalKey(CertificateManagedBy),
    CertificateUsage: optionalKey(CertificateUsage),
    RootHierarchyType: optionalKey(RootHierarchyType),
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
  readonly CertificateUsage?: CertificateUsage;
  readonly RootHierarchyType?: RootHierarchyType;
};

export const UpdateCertificateOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CertificateArn: Arn,
      Options: CertificateOptions,
    }),
);

export type UpdateCertificateOptionsRequest = {
  readonly CertificateArn: Arn;
  readonly Options: CertificateOptions;
};

export const UpdateMemberCertificateOptionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateArn: MemberCertificateArn,
      Options: AcmCertificateOptions,
    }),
  );

export type UpdateMemberCertificateOptionsInput = {
  readonly CertificateArn: MemberCertificateArn;
  readonly Options: AcmCertificateOptions;
};

export const CertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Union(
    [
      Struct({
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

export const LifecycleManagementConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: LifecycleManagementStatus,
      ProvisioningStatus: ProvisioningStatus,
      ProvisioningStatusReason: optionalKey(ProvisioningStatusReason),
    }).annotate({ identifier: "LifecycleManagementConfiguration" }),
  );

export type LifecycleManagementConfiguration = {
  readonly Status: LifecycleManagementStatus;
  readonly ProvisioningStatus: ProvisioningStatus;
  readonly ProvisioningStatusReason?: ProvisioningStatusReason;
};

export const InventoryAggregateRequest = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ExpiryWindow: InventoryExpiryWindowOptions,
      }).annotate({ title: "ExpiryWindow" }),
      Struct({
        IssuanceType: InventoryIssuanceTypeOptions,
      }).annotate({ title: "IssuanceType" }),
      Struct({
        Region: InventoryRegionOptions,
      }).annotate({ title: "Region" }),
      Struct({
        InUse: InventoryInUseOptions,
      }).annotate({ title: "InUse" }),
      Struct({
        KeyAlgorithm: InventoryKeyAlgorithmOptions,
      }).annotate({ title: "KeyAlgorithm" }),
      Struct({
        HighestFindingSeverity: InventoryHighestFindingSeverityOptions,
      }).annotate({ title: "HighestFindingSeverity" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InventoryAggregateRequest" }),
);

export type InventoryAggregateRequest =
  | {
      readonly ExpiryWindow: InventoryExpiryWindowOptions;
    }
  | {
      readonly IssuanceType: InventoryIssuanceTypeOptions;
    }
  | {
      readonly Region: InventoryRegionOptions;
    }
  | {
      readonly InUse: InventoryInUseOptions;
    }
  | {
      readonly KeyAlgorithm: InventoryKeyAlgorithmOptions;
    }
  | {
      readonly HighestFindingSeverity: InventoryHighestFindingSeverityOptions;
    };

export const InventoryAggregateResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Aggregate: InventoryAggregate,
    Status: InventoryAggregateStatus,
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Groups: optionalKey(
      Schema_Array(InventoryAggregateGroup).check(isMaxLength(100)),
    ),
    OtherCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    CertificateTypeGroups: optionalKey(
      Schema_Array(InventoryCertificateTypeGroup).check(isMaxLength(100)),
    ),
  }).annotate({ identifier: "InventoryAggregateResult" }),
);

export type InventoryAggregateResult = {
  readonly Aggregate: InventoryAggregate;
  readonly Status: InventoryAggregateStatus;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Groups?: ReadonlyArray<InventoryAggregateGroup>;
  readonly OtherCount?: typeof Schema_Number.Type;
  readonly CertificateTypeGroups?: ReadonlyArray<InventoryCertificateTypeGroup>;
};

export const InventoryCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: ContentHashIdentifier,
    MaterialType: MaterialType,
    Validity: ValidityWindow,
    Identity: InventoryCertificateIdentity,
    UsageCount: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    FindingCounts: optionalKey(FindingCounts),
    X509Details: optionalKey(InventoryX509Details),
    HighestFindingSeverity: optionalKey(CertificateHealthSeverity),
    RelatedResourceCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "InventoryCertificate" }),
);

export type InventoryCertificate = {
  readonly Identifier: ContentHashIdentifier;
  readonly MaterialType: MaterialType;
  readonly Validity: ValidityWindow;
  readonly Identity: InventoryCertificateIdentity;
  readonly UsageCount: typeof Schema_Number.Type;
  readonly FindingCounts?: FindingCounts;
  readonly X509Details?: InventoryX509Details;
  readonly HighestFindingSeverity?: CertificateHealthSeverity;
  readonly RelatedResourceCount?: typeof Schema_Number.Type;
};

export const PrivateCaRevocationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CrlConfiguration: optionalKey(PrivateCaCrlConfiguration),
      OcspConfiguration: optionalKey(PrivateCaOcspConfiguration),
    }).annotate({ identifier: "PrivateCaRevocationConfiguration" }),
  );

export type PrivateCaRevocationConfiguration = {
  readonly CrlConfiguration?: PrivateCaCrlConfiguration;
  readonly OcspConfiguration?: PrivateCaOcspConfiguration;
};

export const DnsPrevalidationOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainScope: optionalKey(DomainScope),
    HostedZoneId: optionalKey(HostedZoneId),
  }).annotate({ identifier: "DnsPrevalidationOptions" }),
);

export type DnsPrevalidationOptions = {
  readonly DomainScope?: DomainScope;
  readonly HostedZoneId?: HostedZoneId;
};

export const DomainValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainNameString,
    ValidationEmails: optionalKey(Schema_Array(Schema_String)),
    ValidationDomain: optionalKey(DomainNameString),
    ValidationStatus: optionalKey(DomainStatus),
    ResourceRecord: optionalKey(ResourceRecord),
    HttpRedirect: optionalKey(HttpRedirect),
    ValidationMethod: optionalKey(ValidationMethod),
  }).annotate({ identifier: "DomainValidation" }),
);

export type DomainValidation = {
  readonly DomainName: DomainNameString;
  readonly ValidationEmails?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ValidationDomain?: DomainNameString;
  readonly ValidationStatus?: DomainStatus;
  readonly ResourceRecord?: ResourceRecord;
  readonly HttpRedirect?: HttpRedirect;
  readonly ValidationMethod?: ValidationMethod;
};

export const DnsPrevalidationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainScope: optionalKey(DomainScope),
    HostedZoneId: optionalKey(HostedZoneId),
    ResourceRecord: optionalKey(ResourceRecord),
  }).annotate({ identifier: "DnsPrevalidationDetails" }),
);

export type DnsPrevalidationDetails = {
  readonly DomainScope?: DomainScope;
  readonly HostedZoneId?: HostedZoneId;
  readonly ResourceRecord?: ResourceRecord;
};

export const DnsValidationChallenge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceRecord: optionalKey(ResourceRecord),
  }).annotate({ identifier: "DnsValidationChallenge" }),
);

export type DnsValidationChallenge = {
  readonly ResourceRecord?: ResourceRecord;
};

export const UsageTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Arn: ResourceArn,
      }).annotate({ title: "Arn" }),
      Struct({
        ResourceIdentifier: ResourceIdentifier,
      }).annotate({ title: "ResourceIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UsageTarget" }),
);

export type UsageTarget =
  | {
      readonly Arn: ResourceArn;
    }
  | {
      readonly ResourceIdentifier: ResourceIdentifier;
    };

export const AgentUsageDetail = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Discovery: AgentDiscoveryDetail,
      }).annotate({ title: "Discovery" }),
      Struct({
        Automation: AgentAutomationDetail,
      }).annotate({ title: "Automation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgentUsageDetail" }),
);

export type AgentUsageDetail =
  | {
      readonly Discovery: AgentDiscoveryDetail;
    }
  | {
      readonly Automation: AgentAutomationDetail;
    };

export const GeneralName = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        DirectoryName: DistinguishedName,
      }).annotate({ title: "DirectoryName" }),
      Struct({
        DnsName: Schema_String,
      }).annotate({ title: "DnsName" }),
      Struct({
        IpAddress: Schema_String,
      }).annotate({ title: "IpAddress" }),
      Struct({
        OtherName: OtherName,
      }).annotate({ title: "OtherName" }),
      Struct({
        RegisteredId: Schema_String,
      }).annotate({ title: "RegisteredId" }),
      Struct({
        Rfc822Name: Schema_String,
      }).annotate({ title: "Rfc822Name" }),
      Struct({
        UniformResourceIdentifier: Schema_String,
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
      readonly DnsName: typeof Schema_String.Type;
    }
  | {
      readonly IpAddress: typeof Schema_String.Type;
    }
  | {
      readonly OtherName: OtherName;
    }
  | {
      readonly RegisteredId: typeof Schema_String.Type;
    }
  | {
      readonly Rfc822Name: typeof Schema_String.Type;
    }
  | {
      readonly UniformResourceIdentifier: typeof Schema_String.Type;
    };

export const InventoryFilterPredicate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Identifier: ContentHashIdentifier,
      }).annotate({ title: "Identifier" }),
      Struct({
        MaterialType: MaterialType,
      }).annotate({ title: "MaterialType" }),
      Struct({
        AccountId: InventoryAccountId,
      }).annotate({ title: "AccountId" }),
      Struct({
        Region: InventoryRegion,
      }).annotate({ title: "Region" }),
      Struct({
        IssuanceType: IssuanceType,
      }).annotate({ title: "IssuanceType" }),
      Struct({
        KeyAlgorithm: InventoryKeyAlgorithm,
      }).annotate({ title: "KeyAlgorithm" }),
      Struct({
        UsageStatus: InventoryUsageStatus,
      }).annotate({ title: "UsageStatus" }),
      Struct({
        Issuer: InventoryIssuerDn,
      }).annotate({ title: "Issuer" }),
      Struct({
        Domain: DomainPredicate,
      }).annotate({ title: "Domain" }),
      Struct({
        NotAfter: InventoryTimeRange,
      }).annotate({ title: "NotAfter" }),
      Struct({
        RelatedResourceType: RelatedResourceType,
      }).annotate({ title: "RelatedResourceType" }),
      Struct({
        HighestFindingSeverity: CertificateHealthSeverity,
      }).annotate({ title: "HighestFindingSeverity" }),
      Struct({
        AcmCertificateArn: AcmCertificateArnPredicate,
      }).annotate({ title: "AcmCertificateArn" }),
      Struct({
        PcaCertificateArn: PrivateCaCertificateArn,
      }).annotate({ title: "PcaCertificateArn" }),
      Struct({
        PcaCertificateAuthorityArn: PrivateCaCertificateAuthorityArnPredicate,
      }).annotate({ title: "PcaCertificateAuthorityArn" }),
      Struct({
        IssuerWords: InventoryIssuerDn,
      }).annotate({ title: "IssuerWords" }),
      Struct({
        SignatureAlgorithm: InventorySignatureAlgorithm,
      }).annotate({ title: "SignatureAlgorithm" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InventoryFilterPredicate" }),
);

export type InventoryFilterPredicate =
  | {
      readonly Identifier: ContentHashIdentifier;
    }
  | {
      readonly MaterialType: MaterialType;
    }
  | {
      readonly AccountId: InventoryAccountId;
    }
  | {
      readonly Region: InventoryRegion;
    }
  | {
      readonly IssuanceType: IssuanceType;
    }
  | {
      readonly KeyAlgorithm: InventoryKeyAlgorithm;
    }
  | {
      readonly UsageStatus: InventoryUsageStatus;
    }
  | {
      readonly Issuer: InventoryIssuerDn;
    }
  | {
      readonly Domain: DomainPredicate;
    }
  | {
      readonly NotAfter: InventoryTimeRange;
    }
  | {
      readonly RelatedResourceType: RelatedResourceType;
    }
  | {
      readonly HighestFindingSeverity: CertificateHealthSeverity;
    }
  | {
      readonly AcmCertificateArn: AcmCertificateArnPredicate;
    }
  | {
      readonly PcaCertificateArn: PrivateCaCertificateArn;
    }
  | {
      readonly PcaCertificateAuthorityArn: PrivateCaCertificateAuthorityArnPredicate;
    }
  | {
      readonly IssuerWords: InventoryIssuerDn;
    }
  | {
      readonly SignatureAlgorithm: InventorySignatureAlgorithm;
    };

export const AcmMetadataCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DomainName: optionalKey(InventoryDomainName),
    Serial: optionalKey(CertificateSerialNumber),
    NotAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(AcmCertificateStatus),
    Type: optionalKey(AcmCertificateType),
    InUseByCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    RenewalEligibility: optionalKey(AcmRenewalEligibility),
    RenewalSummary: optionalKey(AcmRenewalSummary),
    Options: optionalKey(AcmMetadataCertificateOptions),
    UpdateSummary: optionalKey(AcmUpdateSummary),
    CertificateKeyPairOrigin: optionalKey(AcmCertificateKeyPairOrigin),
    ManagedBy: optionalKey(AcmCertificateManagedBy),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IssuedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImportedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RevokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RevocationReason: optionalKey(AcmMetadataRevocationReason),
    CertificateAuthorityArn: optionalKey(InventoryCertificateAuthorityArn),
    AcmeEndpointArn: optionalKey(InventoryAcmeEndpointArn),
    AcmeAccountId: optionalKey(InventoryAcmeAccountId),
  }).annotate({ identifier: "AcmMetadataCertificate" }),
);

export type AcmMetadataCertificate = {
  readonly UpdatedAt: typeof Schema_Number.Type;
  readonly DomainName?: InventoryDomainName;
  readonly Serial?: CertificateSerialNumber;
  readonly NotAfter?: typeof Schema_Number.Type;
  readonly Status?: AcmCertificateStatus;
  readonly Type?: AcmCertificateType;
  readonly InUseByCount?: typeof Schema_Number.Type;
  readonly RenewalEligibility?: AcmRenewalEligibility;
  readonly RenewalSummary?: AcmRenewalSummary;
  readonly Options?: AcmMetadataCertificateOptions;
  readonly UpdateSummary?: AcmUpdateSummary;
  readonly CertificateKeyPairOrigin?: AcmCertificateKeyPairOrigin;
  readonly ManagedBy?: AcmCertificateManagedBy;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly IssuedAt?: typeof Schema_Number.Type;
  readonly ImportedAt?: typeof Schema_Number.Type;
  readonly RevokedAt?: typeof Schema_Number.Type;
  readonly RevocationReason?: AcmMetadataRevocationReason;
  readonly CertificateAuthorityArn?: InventoryCertificateAuthorityArn;
  readonly AcmeEndpointArn?: InventoryAcmeEndpointArn;
  readonly AcmeAccountId?: InventoryAcmeAccountId;
};

export const SubjectFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
    Union(
      [
        Struct({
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

export const InventoryFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FindingId: FindingId,
    CertificateIdentifier: ContentHashIdentifier,
    RuleId: FindingRuleId,
    Severity: FindingSeverity,
    Scope: FindingScope,
    Reason: optionalKey(FindingReason),
    Expected: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
    Actual: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
    Remediation: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
    EvaluatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "InventoryFinding" }),
);

export type InventoryFinding = {
  readonly FindingId: FindingId;
  readonly CertificateIdentifier: ContentHashIdentifier;
  readonly RuleId: FindingRuleId;
  readonly Severity: FindingSeverity;
  readonly Scope: FindingScope;
  readonly Reason?: FindingReason;
  readonly Expected?: typeof Schema_String.Type;
  readonly Actual?: typeof Schema_String.Type;
  readonly Remediation?: typeof Schema_String.Type;
  readonly EvaluatedAt: typeof Schema_Number.Type;
};

export const CreateAcmeEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdempotencyToken: optionalKey(Schema_String),
    AuthorizationBehavior: AcmeAuthorizationBehavior,
    Contact: optionalKey(
      suspend((): Codec<AcmeContact> => AcmeContact).annotate({
        default: "REQUIRED",
      }),
    ),
    CertificateAuthority: CertificateAuthority,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    CertificateTags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    ),
  }),
);

export type CreateAcmeEndpointRequest = {
  readonly IdempotencyToken?: typeof Schema_String.Type;
  readonly AuthorizationBehavior: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority: CertificateAuthority;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CertificateTags?: ReadonlyArray<Tag>;
};

export const UpdateAcmeEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcmeEndpointArn: AcmeEndpointArn,
    AuthorizationBehavior: optionalKey(AcmeAuthorizationBehavior),
    Contact: optionalKey(AcmeContact),
    CertificateAuthority: optionalKey(CertificateAuthority),
  }),
);

export type UpdateAcmeEndpointRequest = {
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly AuthorizationBehavior?: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority?: CertificateAuthority;
};

export const AcmeEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcmeEndpointArn: optionalKey(AcmeEndpointArn),
    EndpointUrl: optionalKey(Schema_String),
    Status: optionalKey(AcmeEndpointStatus),
    FailureReason: optionalKey(Schema_String),
    AuthorizationBehavior: optionalKey(AcmeAuthorizationBehavior),
    Contact: optionalKey(AcmeContact),
    CertificateAuthority: optionalKey(CertificateAuthority),
    CertificateTags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    ),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AcmeEndpoint" }),
);

export type AcmeEndpoint = {
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly EndpointUrl?: typeof Schema_String.Type;
  readonly Status?: AcmeEndpointStatus;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly AuthorizationBehavior?: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority?: CertificateAuthority;
  readonly CertificateTags?: ReadonlyArray<Tag>;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const AcmeEndpointSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcmeEndpointArn: optionalKey(AcmeEndpointArn),
    EndpointUrl: optionalKey(Schema_String),
    Status: optionalKey(AcmeEndpointStatus),
    FailureReason: optionalKey(Schema_String),
    AuthorizationBehavior: optionalKey(AcmeAuthorizationBehavior),
    Contact: optionalKey(AcmeContact),
    CertificateAuthority: optionalKey(CertificateAuthority),
    CertificateTags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    ),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AcmeEndpointSummary" }),
);

export type AcmeEndpointSummary = {
  readonly AcmeEndpointArn?: AcmeEndpointArn;
  readonly EndpointUrl?: typeof Schema_String.Type;
  readonly Status?: AcmeEndpointStatus;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly AuthorizationBehavior?: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority?: CertificateAuthority;
  readonly CertificateTags?: ReadonlyArray<Tag>;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const InventoryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionalScope: RegionalScope,
    AccountScope: AccountScope,
    DataRetentionDays: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    Status: InventoryStatus,
    ProvisioningStatus: ProvisioningStatus,
    ProvisioningStatusReason: optionalKey(ProvisioningStatusReason),
    HomeRegion: Region,
    LifecycleManagement: LifecycleManagementConfiguration,
    ExpiryNotification: InventoryExpiryNotification,
    LastDeliveryStatus: optionalKey(InventoryNotificationDeliveryStatus),
    InventoryTierConfiguration: optionalKey(InventoryTierConfiguration),
  }).annotate({ identifier: "InventoryConfiguration" }),
);

export type InventoryConfiguration = {
  readonly RegionalScope: RegionalScope;
  readonly AccountScope: AccountScope;
  readonly DataRetentionDays: typeof Schema_Number.Type;
  readonly Status: InventoryStatus;
  readonly ProvisioningStatus: ProvisioningStatus;
  readonly ProvisioningStatusReason?: ProvisioningStatusReason;
  readonly HomeRegion: Region;
  readonly LifecycleManagement: LifecycleManagementConfiguration;
  readonly ExpiryNotification: InventoryExpiryNotification;
  readonly LastDeliveryStatus?: InventoryNotificationDeliveryStatus;
  readonly InventoryTierConfiguration?: InventoryTierConfiguration;
};

export const GetInventoryInsightsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestedAggregates: Schema_Array(InventoryAggregateRequest).check(
      isMinLength(0),
      isMaxLength(25),
    ),
  }),
);

export type GetInventoryInsightsInput = {
  readonly RequestedAggregates: ReadonlyArray<InventoryAggregateRequest>;
};

export const GetInventoryInsightsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateCount: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Aggregates: Schema_Array(InventoryAggregateResult).check(
      isMinLength(0),
      isMaxLength(25),
    ),
  }),
);

export type GetInventoryInsightsOutput = {
  readonly CertificateCount: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Aggregates: ReadonlyArray<InventoryAggregateResult>;
};

export const SearchInventoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Certificates: Schema_Array(InventoryCertificate).check(isMaxLength(100)),
    NextToken: optionalKey(Schema_String),
    TotalCount: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    TotalCountRelation: TotalCountRelation,
  }),
);

export type SearchInventoryOutput = {
  readonly Certificates: ReadonlyArray<InventoryCertificate>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly TotalCount: typeof Schema_Number.Type;
  readonly TotalCountRelation: TotalCountRelation;
};

export const UpdateMemberCertificateAuthorityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: MemberCertificateAuthorityArn,
      Status: optionalKey(PrivateCaCertificateAuthorityStatus),
      RevocationConfiguration: optionalKey(PrivateCaRevocationConfiguration),
    }),
  );

export type UpdateMemberCertificateAuthorityInput = {
  readonly CertificateAuthorityArn: MemberCertificateAuthorityArn;
  readonly Status?: PrivateCaCertificateAuthorityStatus;
  readonly RevocationConfiguration?: PrivateCaRevocationConfiguration;
};

export const PrevalidationOptions = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    RenewalStatus: RenewalStatus,
    DomainValidationOptions: Schema_Array(DomainValidation).check(
      isMinLength(1),
      isMaxLength(1000),
    ),
    RenewalStatusReason: optionalKey(FailureReason),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RenewalSummary" }),
);

export type RenewalSummary = {
  readonly RenewalStatus: RenewalStatus;
  readonly DomainValidationOptions: ReadonlyArray<DomainValidation>;
  readonly RenewalStatusReason?: FailureReason;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const PrevalidationDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Union(
    [
      Struct({
        EmailValidationChallenge: EmailValidationChallenge,
      }).annotate({ title: "EmailValidationChallenge" }),
      Struct({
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

export const InventoryUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateIdentifier: ContentHashIdentifier,
    Target: UsageTarget,
    LastObservedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    AccountId: optionalKey(AccountId),
    Region: optionalKey(Region),
    AgentReported: optionalKey(AgentUsageDetail),
  }).annotate({ identifier: "InventoryUsage" }),
);

export type InventoryUsage = {
  readonly CertificateIdentifier: ContentHashIdentifier;
  readonly Target: UsageTarget;
  readonly LastObservedAt: typeof Schema_Number.Type;
  readonly AccountId?: AccountId;
  readonly Region?: Region;
  readonly AgentReported?: AgentUsageDetail;
};

export const X509Attributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Issuer: optionalKey(DistinguishedName),
    Subject: optionalKey(DistinguishedName),
    SubjectAlternativeNames: optionalKey(Schema_Array(GeneralName)),
    ExtendedKeyUsages: optionalKey(Schema_Array(ExtendedKeyUsageName)),
    KeyAlgorithm: optionalKey(KeyAlgorithm),
    KeyUsages: optionalKey(Schema_Array(KeyUsageName)),
    SerialNumber: optionalKey(SerialNumber),
    NotAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NotBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
  readonly NotAfter?: typeof Schema_Number.Type;
  readonly NotBefore?: typeof Schema_Number.Type;
};

export const InventoryFilterStatement: Codec<InventoryFilterStatement> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          And: Schema_Array(
            suspend(
              (): Codec<InventoryFilterStatement> => InventoryFilterStatement,
            ),
          ).check(isMinLength(1), isMaxLength(15)),
        }).annotate({ title: "And" }),
        Struct({
          Or: Schema_Array(
            suspend(
              (): Codec<InventoryFilterStatement> => InventoryFilterStatement,
            ),
          ).check(isMinLength(1), isMaxLength(15)),
        }).annotate({ title: "Or" }),
        Struct({
          Not: suspend(
            (): Codec<InventoryFilterStatement> => InventoryFilterStatement,
          ),
        }).annotate({ title: "Not" }),
        Struct({
          Filter: InventoryFilterPredicate,
        }).annotate({ title: "Filter" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "InventoryFilterStatement" }),
  );

export type InventoryFilterStatement =
  | {
      readonly And: ReadonlyArray<InventoryFilterStatement>;
    }
  | {
      readonly Or: ReadonlyArray<InventoryFilterStatement>;
    }
  | {
      readonly Not: InventoryFilterStatement;
    }
  | {
      readonly Filter: InventoryFilterPredicate;
    };

export const InventoryRelatedResourceMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          AcmCertificate: AcmMetadataCertificate,
        }).annotate({ title: "AcmCertificate" }),
        Struct({
          PcaCertificateAuthority: PrivateCaMetadataCertificateAuthority,
        }).annotate({ title: "PcaCertificateAuthority" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "InventoryRelatedResourceMetadata" }),
  );

export type InventoryRelatedResourceMetadata =
  | {
      readonly AcmCertificate: AcmMetadataCertificate;
    }
  | {
      readonly PcaCertificateAuthority: PrivateCaMetadataCertificateAuthority;
    };

export const X509AttributeFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Subject: SubjectFilter,
      }).annotate({ title: "Subject" }),
      Struct({
        SubjectAlternativeName: SubjectAlternativeNameFilter,
      }).annotate({ title: "SubjectAlternativeName" }),
      Struct({
        ExtendedKeyUsage: ExtendedKeyUsageName,
      }).annotate({ title: "ExtendedKeyUsage" }),
      Struct({
        KeyUsage: KeyUsageName,
      }).annotate({ title: "KeyUsage" }),
      Struct({
        KeyAlgorithm: KeyAlgorithm,
      }).annotate({ title: "KeyAlgorithm" }),
      Struct({
        SerialNumber: SerialNumber,
      }).annotate({ title: "SerialNumber" }),
      Struct({
        NotAfter: TimestampRange,
      }).annotate({ title: "NotAfter" }),
      Struct({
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

export const ListInventoryFindingsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Findings: Schema_Array(InventoryFinding).check(isMaxLength(100)),
      HighestFindingSeverity: CertificateHealthSeverity,
      NextToken: optionalKey(Schema_String),
      TotalCount: Schema_Number.annotate({ format: "int64" }).check(isInt()),
      TotalCountRelation: TotalCountRelation,
    }),
);

export type ListInventoryFindingsOutput = {
  readonly Findings: ReadonlyArray<InventoryFinding>;
  readonly HighestFindingSeverity: CertificateHealthSeverity;
  readonly NextToken?: typeof Schema_String.Type;
  readonly TotalCount: typeof Schema_Number.Type;
  readonly TotalCountRelation: TotalCountRelation;
};

export const DescribeAcmeEndpointResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcmeEndpoint: optionalKey(AcmeEndpoint),
    }),
);

export type DescribeAcmeEndpointResponse = {
  readonly AcmeEndpoint?: AcmeEndpoint;
};

export const ListAcmeEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcmeEndpoints: optionalKey(Schema_Array(AcmeEndpointSummary)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListAcmeEndpointsResponse = {
  readonly AcmeEndpoints?: ReadonlyArray<AcmeEndpointSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetInventoryConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Configuration: InventoryConfiguration,
    }),
);

export type GetInventoryConfigurationOutput = {
  readonly Configuration: InventoryConfiguration;
};

export const PutInventoryConfigurationOutput = GetInventoryConfigurationOutput;

export type PutInventoryConfigurationOutput = {
  readonly Configuration: InventoryConfiguration;
};

export const CreateAcmeDomainValidationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IdempotencyToken: optionalKey(Schema_String),
      AcmeEndpointArn: AcmeEndpointArn,
      DomainName: DomainName,
      PrevalidationOptions: PrevalidationOptions,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }),
  );

export type CreateAcmeDomainValidationRequest = {
  readonly IdempotencyToken?: typeof Schema_String.Type;
  readonly AcmeEndpointArn: AcmeEndpointArn;
  readonly DomainName: DomainName;
  readonly PrevalidationOptions: PrevalidationOptions;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateAcmeDomainValidationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcmeDomainValidationArn: AcmeDomainValidationArn,
      PrevalidationOptions: optionalKey(PrevalidationOptions),
    }),
  );

export type UpdateAcmeDomainValidationRequest = {
  readonly AcmeDomainValidationArn: AcmeDomainValidationArn;
  readonly PrevalidationOptions?: PrevalidationOptions;
};

export const CertificateDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: optionalKey(Arn),
    DomainName: optionalKey(DomainNameString),
    SubjectAlternativeNames: optionalKey(
      Schema_Array(DomainNameString).check(isMinLength(1), isMaxLength(100)),
    ),
    ManagedBy: optionalKey(CertificateManagedBy),
    DomainValidationOptions: optionalKey(
      Schema_Array(DomainValidation).check(isMinLength(1), isMaxLength(1000)),
    ),
    Serial: optionalKey(Schema_String),
    Subject: optionalKey(Schema_String),
    Issuer: optionalKey(Schema_String),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IssuedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImportedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(CertificateStatus),
    RevokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RevocationReason: optionalKey(RevocationReason),
    NotBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NotAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    KeyAlgorithm: optionalKey(Schema_String),
    SignatureAlgorithm: optionalKey(Schema_String),
    InUseBy: optionalKey(Schema_Array(Schema_String)),
    FailureReason: optionalKey(FailureReason),
    Type: optionalKey(CertificateType),
    RenewalSummary: optionalKey(RenewalSummary),
    KeyUsages: optionalKey(Schema_Array(KeyUsage)),
    ExtendedKeyUsages: optionalKey(Schema_Array(ExtendedKeyUsage)),
    CertificateAuthorityArn: optionalKey(Arn),
    RenewalEligibility: optionalKey(RenewalEligibility),
    Options: optionalKey(CertificateOptions),
    UpdateSummary: optionalKey(UpdateSummary),
    CertificateKeyPairOrigin: optionalKey(CertificateKeyPairOrigin),
    AcmeEndpointArn: optionalKey(Arn),
    AcmeAccountId: optionalKey(AcmeAccountId),
    CertificateUsage: optionalKey(CertificateUsage),
    RootHierarchyType: optionalKey(RootHierarchyType),
  }).annotate({ identifier: "CertificateDetail" }),
);

export type CertificateDetail = {
  readonly CertificateArn?: Arn;
  readonly DomainName?: DomainNameString;
  readonly SubjectAlternativeNames?: ReadonlyArray<DomainNameString>;
  readonly ManagedBy?: CertificateManagedBy;
  readonly DomainValidationOptions?: ReadonlyArray<DomainValidation>;
  readonly Serial?: typeof Schema_String.Type;
  readonly Subject?: typeof Schema_String.Type;
  readonly Issuer?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly IssuedAt?: typeof Schema_Number.Type;
  readonly ImportedAt?: typeof Schema_Number.Type;
  readonly Status?: CertificateStatus;
  readonly RevokedAt?: typeof Schema_Number.Type;
  readonly RevocationReason?: RevocationReason;
  readonly NotBefore?: typeof Schema_Number.Type;
  readonly NotAfter?: typeof Schema_Number.Type;
  readonly KeyAlgorithm?: typeof Schema_String.Type;
  readonly SignatureAlgorithm?: typeof Schema_String.Type;
  readonly InUseBy?: ReadonlyArray<typeof Schema_String.Type>;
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
  readonly CertificateUsage?: CertificateUsage;
  readonly RootHierarchyType?: RootHierarchyType;
};

export const AcmeDomainValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcmeDomainValidationArn: optionalKey(AcmeDomainValidationArn),
    AcmeEndpointArn: optionalKey(AcmeEndpointArn),
    DomainName: optionalKey(DomainName),
    PrevalidationType: optionalKey(PrevalidationType),
    PrevalidationDetails: optionalKey(PrevalidationDetails),
    Status: optionalKey(AcmeDomainValidationStatus),
    FailureDetails: optionalKey(FailureDetails),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const AcmeDomainValidationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AcmeDomainValidationArn: optionalKey(AcmeDomainValidationArn),
      AcmeEndpointArn: optionalKey(AcmeEndpointArn),
      DomainName: optionalKey(DomainName),
      PrevalidationType: optionalKey(PrevalidationType),
      PrevalidationDetails: optionalKey(PrevalidationDetails),
      Status: optionalKey(AcmeDomainValidationStatus),
      FailureDetails: optionalKey(FailureDetails),
      CreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const ValidationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValidationMethod: optionalKey(ValidationMethod),
    ValidationChallenge: optionalKey(ValidationChallenge),
    ValidationStatus: optionalKey(DomainStatus),
  }).annotate({ identifier: "ValidationConfiguration" }),
);

export type ValidationConfiguration = {
  readonly ValidationMethod?: ValidationMethod;
  readonly ValidationChallenge?: ValidationChallenge;
  readonly ValidationStatus?: DomainStatus;
};

export const ListInventoryUsagesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Usages: Schema_Array(InventoryUsage).check(isMaxLength(100)),
    NextToken: optionalKey(Schema_String),
    TotalCount: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    TotalCountRelation: TotalCountRelation,
  }),
);

export type ListInventoryUsagesOutput = {
  readonly Usages: ReadonlyArray<InventoryUsage>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly TotalCount: typeof Schema_Number.Type;
  readonly TotalCountRelation: TotalCountRelation;
};

export const CertificateSearchResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: optionalKey(Arn),
    X509Attributes: optionalKey(X509Attributes),
    CertificateMetadata: optionalKey(CertificateMetadata),
  }).annotate({ identifier: "CertificateSearchResult" }),
);

export type CertificateSearchResult = {
  readonly CertificateArn?: Arn;
  readonly X509Attributes?: X509Attributes;
  readonly CertificateMetadata?: CertificateMetadata;
};

export const SearchInventoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filter: optionalKey(InventoryFilterStatement),
    SortBy: optionalKey(SortField),
    SortOrder: optionalKey(InventorySortOrder),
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
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type SearchInventoryInput = {
  readonly Filter?: InventoryFilterStatement;
  readonly SortBy?: SortField;
  readonly SortOrder?: InventorySortOrder;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const InventoryRelatedResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: RelatedResourceType,
    ResourceArn: ResourceArn,
    IssuanceType: optionalKey(IssuanceType),
    AssociationStatus: optionalKey(InventoryAssociationStatus),
    Metadata: optionalKey(InventoryRelatedResourceMetadata),
  }).annotate({ identifier: "InventoryRelatedResource" }),
);

export type InventoryRelatedResource = {
  readonly ResourceType: RelatedResourceType;
  readonly ResourceArn: ResourceArn;
  readonly IssuanceType?: IssuanceType;
  readonly AssociationStatus?: InventoryAssociationStatus;
  readonly Metadata?: InventoryRelatedResourceMetadata;
};

export const CertificateFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        CertificateArn: Arn,
      }).annotate({ title: "CertificateArn" }),
      Struct({
        X509AttributeFilter: X509AttributeFilter,
      }).annotate({ title: "X509AttributeFilter" }),
      Struct({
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
    Struct({
      Certificate: optionalKey(CertificateDetail),
    }),
);

export type DescribeCertificateResponse = {
  readonly Certificate?: CertificateDetail;
};

export const DescribeAcmeDomainValidationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcmeDomainValidation: optionalKey(AcmeDomainValidation),
    }),
  );

export type DescribeAcmeDomainValidationResponse = {
  readonly AcmeDomainValidation?: AcmeDomainValidation;
};

export const ListAcmeDomainValidationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcmeDomainValidations: optionalKey(
        Schema_Array(AcmeDomainValidationSummary),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListAcmeDomainValidationsResponse = {
  readonly AcmeDomainValidations?: ReadonlyArray<AcmeDomainValidationSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DomainValidationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainNameString,
    ActiveValidationConfiguration: optionalKey(ValidationConfiguration),
    RequestedValidationConfiguration: optionalKey(ValidationConfiguration),
  }).annotate({ identifier: "DomainValidationSummary" }),
);

export type DomainValidationSummary = {
  readonly DomainName: DomainNameString;
  readonly ActiveValidationConfiguration?: ValidationConfiguration;
  readonly RequestedValidationConfiguration?: ValidationConfiguration;
};

export const SearchCertificatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Results: optionalKey(Schema_Array(CertificateSearchResult)),
    NextToken: optionalKey(NextToken),
  }),
);

export type SearchCertificatesResponse = {
  readonly Results?: ReadonlyArray<CertificateSearchResult>;
  readonly NextToken?: NextToken;
};

export const ListInventoryRelatedResourcesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RelatedResources: Schema_Array(InventoryRelatedResource).check(
        isMaxLength(100),
      ),
      NextToken: optionalKey(Schema_String),
      TotalCount: Schema_Number.annotate({ format: "int64" }).check(isInt()),
      TotalCountRelation: TotalCountRelation,
    }),
  );

export type ListInventoryRelatedResourcesOutput = {
  readonly RelatedResources: ReadonlyArray<InventoryRelatedResource>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly TotalCount: typeof Schema_Number.Type;
  readonly TotalCountRelation: TotalCountRelation;
};

export const CertificateFilterStatement: Codec<CertificateFilterStatement> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          And: Schema_Array(
            suspend(
              (): Codec<CertificateFilterStatement> =>
                CertificateFilterStatement,
            ),
          ).check(isMinLength(1), isMaxLength(15)),
        }).annotate({ title: "And" }),
        Struct({
          Or: Schema_Array(
            suspend(
              (): Codec<CertificateFilterStatement> =>
                CertificateFilterStatement,
            ),
          ).check(isMinLength(1), isMaxLength(15)),
        }).annotate({ title: "Or" }),
        Struct({
          Not: suspend(
            (): Codec<CertificateFilterStatement> => CertificateFilterStatement,
          ),
        }).annotate({ title: "Not" }),
        Struct({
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
    Struct({
      DomainValidationSummaryList: optionalKey(
        Schema_Array(DomainValidationSummary),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListCertificateDomainValidationsResponse = {
  readonly DomainValidationSummaryList?: ReadonlyArray<DomainValidationSummary>;
  readonly NextToken?: NextToken;
};

export const SearchCertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterStatement: optionalKey(CertificateFilterStatement),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
    SortBy: optionalKey(
      suspend(
        (): Codec<SearchCertificatesSortBy> => SearchCertificatesSortBy,
      ).annotate({ default: "CREATED_AT" }),
    ),
    SortOrder: optionalKey(
      suspend(
        (): Codec<SearchCertificatesSortOrder> => SearchCertificatesSortOrder,
      ).annotate({ default: "ASCENDING" }),
    ),
  }),
);

export type SearchCertificatesRequest = {
  readonly FilterStatement?: CertificateFilterStatement;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly SortBy?: SearchCertificatesSortBy;
  readonly SortOrder?: SearchCertificatesSortOrder;
};
