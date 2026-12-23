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
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm-pca:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][a-z0-9-]*:[a-z0-9-]+:[a-z0-9-]*:([0-9]{0,12}|o-[a-z0-9]{10,32}):.+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-z]+-){2,3}\\d+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^*]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z][A-Z0-9_]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z]{2}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9'()+-.?:/= ]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9;/?:@&=+$,%_.!~*()']*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9._/]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\/|[-a-zA-Z0-9;?:@&=+$,%_.!~*()']+(\\/[-a-zA-Z0-9;?:@&=+$,%_.!~*()']+)*)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-2])\\.([0-9]|([0-3][0-9]))((\\.([0-9]+)){0,126})$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
      "u",
    ),
  ),
);

export const InvalidArgsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type InvalidArgsException = typeof InvalidArgsException.Type;

export const InvalidArnException = InvalidArgsException;

export type InvalidArnException = typeof InvalidArnException.Type;

export const InvalidStateException = InvalidArgsException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const ResourceNotFoundException = InvalidArgsException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InvalidPolicyException = InvalidArgsException;

export type InvalidPolicyException = typeof InvalidPolicyException.Type;

export const InvalidTagException = InvalidArgsException;

export type InvalidTagException = typeof InvalidTagException.Type;

export const LimitExceededException = InvalidArgsException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InvalidRequestException = InvalidArgsException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const RequestFailedException = InvalidArgsException;

export type RequestFailedException = typeof RequestFailedException.Type;

export const RequestInProgressException = InvalidArgsException;

export type RequestInProgressException = typeof RequestInProgressException.Type;

export const PermissionAlreadyExistsException = InvalidArgsException;

export type PermissionAlreadyExistsException =
  typeof PermissionAlreadyExistsException.Type;

export const ConcurrentModificationException = InvalidArgsException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const ResourceInUseException = InvalidArgsException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const LockoutPreventedException = InvalidArgsException;

export type LockoutPreventedException = typeof LockoutPreventedException.Type;

export const GetCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Certificate: optionalKey(Schema_String),
    CertificateChain: optionalKey(Schema_String),
  }),
);

export type GetCertificateResponse = typeof GetCertificateResponse.Type;

export const GetCertificateAuthorityCertificateResponse =
  GetCertificateResponse;

export type GetCertificateAuthorityCertificateResponse =
  typeof GetCertificateAuthorityCertificateResponse.Type;

export const GetCertificateAuthorityCsrResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Csr: optionalKey(Schema_String),
    }),
  );

export type GetCertificateAuthorityCsrResponse =
  typeof GetCertificateAuthorityCsrResponse.Type;

export const CertificateMismatchException = InvalidArgsException;

export type CertificateMismatchException =
  typeof CertificateMismatchException.Type;

export const MalformedCertificateException = InvalidArgsException;

export type MalformedCertificateException =
  typeof MalformedCertificateException.Type;

export const MalformedCSRException = InvalidArgsException;

export type MalformedCSRException = typeof MalformedCSRException.Type;

export const InvalidNextTokenException = InvalidArgsException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const RequestAlreadyProcessedException = InvalidArgsException;

export type RequestAlreadyProcessedException =
  typeof RequestAlreadyProcessedException.Type;

export const TooManyTagsException = InvalidArgsException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const CertificateAuthorityType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ROOT"), Literal("SUBORDINATE")]).annotate({
    identifier: "CertificateAuthorityType",
  }),
);

export type CertificateAuthorityType = typeof CertificateAuthorityType.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36),
    schemaPattern_2.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const KeyStorageSecurityStandard = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FIPS_140_2_LEVEL_2_OR_HIGHER"),
    Literal("FIPS_140_2_LEVEL_3_OR_HIGHER"),
    Literal("CCPC_LEVEL_1_OR_HIGHER"),
  ]).annotate({ identifier: "KeyStorageSecurityStandard" }),
);

export type KeyStorageSecurityStandard = typeof KeyStorageSecurityStandard.Type;

export const CertificateAuthorityUsageMode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("GENERAL_PURPOSE"),
      Literal("SHORT_LIVED_CERTIFICATE"),
      Literal("SERVICE_AFFILIATED"),
    ]).annotate({ identifier: "CertificateAuthorityUsageMode" }),
);

export type CertificateAuthorityUsageMode =
  typeof CertificateAuthorityUsageMode.Type;

export const AssociatedResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "AssociatedResourceArn" }),
  ),
);

export type AssociatedResourceArn = typeof AssociatedResourceArn.Type;

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63).annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof S3BucketName.Type;

export const AuditReportResponseFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("JSON"), Literal("CSV")]).annotate({
    identifier: "AuditReportResponseFormat",
  }),
);

export type AuditReportResponseFormat = typeof AuditReportResponseFormat.Type;

export const AuditReportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_4.annotate({ identifier: "AuditReportId" }),
  ),
);

export type AuditReportId = typeof AuditReportId.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const AwsRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "AwsRegion" }),
  ),
);

export type AwsRegion = typeof AwsRegion.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_6.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "Principal" }),
  ),
);

export type Principal = typeof Principal.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_8.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IssueCertificate"),
    Literal("GetCertificate"),
    Literal("ListPermissions"),
    Literal("CreateCertificateAuthorityAssociation"),
    Literal("DescribeCertificateAuthority"),
    Literal("GetCertificateAuthorityCertificate"),
    Literal("DeleteCertificateAuthorityAssociation"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const AuditReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATING"), Literal("SUCCESS"), Literal("FAILED")]).annotate({
    identifier: "AuditReportStatus",
  }),
);

export type AuditReportStatus = typeof AuditReportStatus.Type;

export const AWSPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(81920),
    schemaPattern_9.annotate({ identifier: "AWSPolicy" }),
  ),
);

export type AWSPolicy = typeof AWSPolicy.Type;

export const CertificateBodyBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32768).annotate({ identifier: "CertificateBodyBlob" }),
  ),
);

export type CertificateBodyBlob = typeof CertificateBodyBlob.Type;

export const CertificateChainBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2097152).annotate({ identifier: "CertificateChainBlob" }),
  ),
);

export type CertificateChainBlob = typeof CertificateChainBlob.Type;

export const CsrBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32768).annotate({ identifier: "CsrBlob" }),
  ),
);

export type CsrBlob = typeof CsrBlob.Type;

export const SigningAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SHA256WITHECDSA"),
    Literal("SHA384WITHECDSA"),
    Literal("SHA512WITHECDSA"),
    Literal("SHA256WITHRSA"),
    Literal("SHA384WITHRSA"),
    Literal("SHA512WITHRSA"),
    Literal("SHA256WITHRSA_PSS"),
    Literal("SHA384WITHRSA_PSS"),
    Literal("SHA512WITHRSA_PSS"),
    Literal("SM3WITHSM2"),
    Literal("ML_DSA_44"),
    Literal("ML_DSA_65"),
    Literal("ML_DSA_87"),
  ]).annotate({ identifier: "SigningAlgorithm" }),
);

export type SigningAlgorithm = typeof SigningAlgorithm.Type;

export const IssueCertificateReturnValue = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ARN"), Literal("CERTIFICATE")]).annotate({
      identifier: "IssueCertificateReturnValue",
    }),
);

export type IssueCertificateReturnValue =
  typeof IssueCertificateReturnValue.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(43739).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELF"), Literal("OTHER_ACCOUNTS")]).annotate({
    identifier: "ResourceOwner",
  }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const String128 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "String128" }),
  ),
);

export type String128 = typeof String128.Type;

export const RevocationReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNSPECIFIED"),
    Literal("KEY_COMPROMISE"),
    Literal("CERTIFICATE_AUTHORITY_COMPROMISE"),
    Literal("AFFILIATION_CHANGED"),
    Literal("SUPERSEDED"),
    Literal("CESSATION_OF_OPERATION"),
    Literal("PRIVILEGE_WITHDRAWN"),
    Literal("A_A_COMPROMISE"),
  ]).annotate({ identifier: "RevocationReason" }),
);

export type RevocationReason = typeof RevocationReason.Type;

export const CertificateAuthorityStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("PENDING_CERTIFICATE"),
    Literal("ACTIVE"),
    Literal("DELETED"),
    Literal("DISABLED"),
    Literal("EXPIRED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "CertificateAuthorityStatus" }),
);

export type CertificateAuthorityStatus = typeof CertificateAuthorityStatus.Type;

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUEST_TIMED_OUT"),
    Literal("UNSUPPORTED_ALGORITHM"),
    Literal("OTHER"),
  ]).annotate({ identifier: "FailureReason" }),
);

export type FailureReason = typeof FailureReason.Type;

export const ReplicaFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUEST_TIMED_OUT"),
    Literal("LIMIT_EXCEEDED"),
    Literal("INVALID_TAG"),
    Literal("CONFLICT"),
    Literal("REQUEST_IN_PROGRESS"),
    Literal("OTHER"),
  ]).annotate({ identifier: "ReplicaFailureReason" }),
);

export type ReplicaFailureReason = typeof ReplicaFailureReason.Type;

export const KeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSA_2048"),
    Literal("RSA_3072"),
    Literal("RSA_4096"),
    Literal("EC_prime256v1"),
    Literal("EC_secp384r1"),
    Literal("EC_secp521r1"),
    Literal("ML_DSA_44"),
    Literal("ML_DSA_65"),
    Literal("ML_DSA_87"),
    Literal("SM2"),
  ]).annotate({ identifier: "KeyAlgorithm" }),
);

export type KeyAlgorithm = typeof KeyAlgorithm.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ServiceAffiliationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "ServiceAffiliationCode" }),
  ),
);

export type ServiceAffiliationCode = typeof ServiceAffiliationCode.Type;

export const ValidityPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("END_DATE"),
    Literal("ABSOLUTE"),
    Literal("DAYS"),
    Literal("MONTHS"),
    Literal("YEARS"),
  ]).annotate({ identifier: "ValidityPeriodType" }),
);

export type ValidityPeriodType = typeof ValidityPeriodType.Type;

export const CountryCodeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(2),
    schemaPattern_12.annotate({ identifier: "CountryCodeString" }),
  ),
);

export type CountryCodeString = typeof CountryCodeString.Type;

export const String64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64).annotate({ identifier: "String64" }),
  ),
);

export type String64 = typeof String64.Type;

export const ASN1PrintableString64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern_13.annotate({ identifier: "ASN1PrintableString64" }),
  ),
);

export type ASN1PrintableString64 = typeof ASN1PrintableString64.Type;

export const String40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(40).annotate({ identifier: "String40" }),
  ),
);

export type String40 = typeof String40.Type;

export const String16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(16).annotate({ identifier: "String16" }),
  ),
);

export type String16 = typeof String16.Type;

export const String5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(5).annotate({ identifier: "String5" }),
  ),
);

export type String5 = typeof String5.Type;

export const String3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(3).annotate({ identifier: "String3" }),
  ),
);

export type String3 = typeof String3.Type;

export const KeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DigitalSignature: optionalKey(Schema_Boolean.annotate({ default: false })),
    NonRepudiation: optionalKey(Schema_Boolean.annotate({ default: false })),
    KeyEncipherment: optionalKey(Schema_Boolean.annotate({ default: false })),
    DataEncipherment: optionalKey(Schema_Boolean.annotate({ default: false })),
    KeyAgreement: optionalKey(Schema_Boolean.annotate({ default: false })),
    KeyCertSign: optionalKey(Schema_Boolean.annotate({ default: false })),
    CRLSign: optionalKey(Schema_Boolean.annotate({ default: false })),
    EncipherOnly: optionalKey(Schema_Boolean.annotate({ default: false })),
    DecipherOnly: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "KeyUsage" }),
);

export type KeyUsage = typeof KeyUsage.Type;

export const CnameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(253),
    schemaPattern_14.annotate({ identifier: "CnameString" }),
  ),
);

export type CnameString = typeof CnameString.Type;

export const S3BucketName3To255 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(255),
    schemaPattern_15.annotate({ identifier: "S3BucketName3To255" }),
  ),
);

export type S3BucketName3To255 = typeof S3BucketName3To255.Type;

export const S3ObjectAcl = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PUBLIC_READ"),
    Literal("BUCKET_OWNER_FULL_CONTROL"),
  ]).annotate({ identifier: "S3ObjectAcl" }),
);

export type S3ObjectAcl = typeof S3ObjectAcl.Type;

export const CrlDistributionPointExtensionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OmitExtension: Schema_Boolean,
    }).annotate({ identifier: "CrlDistributionPointExtensionConfiguration" }),
  );

export type CrlDistributionPointExtensionConfiguration =
  typeof CrlDistributionPointExtensionConfiguration.Type;

export const CrlType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLETE"), Literal("PARTITIONED")]).annotate({
    identifier: "CrlType",
  }),
);

export type CrlType = typeof CrlType.Type;

export const CrlPathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(253),
    schemaPattern_16.annotate({ identifier: "CrlPathString" }),
  ),
);

export type CrlPathString = typeof CrlPathString.Type;

export const MultiRegionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PRIMARY"), Literal("REPLICA")]).annotate({
    identifier: "MultiRegionType",
  }),
);

export type MultiRegionType = typeof MultiRegionType.Type;

export const CustomObjectIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern_17.annotate({ identifier: "CustomObjectIdentifier" }),
  ),
);

export type CustomObjectIdentifier = typeof CustomObjectIdentifier.Type;

export const String1To256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "String1To256" }),
  ),
);

export type String1To256 = typeof String1To256.Type;

export const ExtendedKeyUsageType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SERVER_AUTH"),
    Literal("CLIENT_AUTH"),
    Literal("CODE_SIGNING"),
    Literal("EMAIL_PROTECTION"),
    Literal("TIME_STAMPING"),
    Literal("OCSP_SIGNING"),
    Literal("SMART_CARD_LOGIN"),
    Literal("DOCUMENT_SIGNING"),
    Literal("CERTIFICATE_TRANSPARENCY"),
  ]).annotate({ identifier: "ExtendedKeyUsageType" }),
);

export type ExtendedKeyUsageType = typeof ExtendedKeyUsageType.Type;

export const String256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "String256" }),
  ),
);

export type String256 = typeof String256.Type;

export const String253 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(253).annotate({ identifier: "String253" }),
  ),
);

export type String253 = typeof String253.Type;

export const String39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(39).annotate({ identifier: "String39" }),
  ),
);

export type String39 = typeof String39.Type;

export const Base64String1To4096 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_18.annotate({ identifier: "Base64String1To4096" }),
  ),
);

export type Base64String1To4096 = typeof Base64String1To4096.Type;

export const AccessMethodType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CA_REPOSITORY"),
    Literal("RESOURCE_PKI_MANIFEST"),
    Literal("RESOURCE_PKI_NOTIFY"),
  ]).annotate({ identifier: "AccessMethodType" }),
);

export type AccessMethodType = typeof AccessMethodType.Type;

export const PolicyQualifierId = /* @__PURE__ */ initializeSchema(() =>
  Literal("CPS").annotate({ identifier: "PolicyQualifierId" }),
);

export type PolicyQualifierId = typeof PolicyQualifierId.Type;

export const CreateCertificateAuthorityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: optionalKey(Arn),
    }),
  );

export type CreateCertificateAuthorityResponse =
  typeof CreateCertificateAuthorityResponse.Type;

export const DeleteCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: Arn,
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

export type DeleteCertificateAuthorityRequest =
  typeof DeleteCertificateAuthorityRequest.Type;

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
  }),
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const DescribeCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: Arn,
    }),
  );

export type DescribeCertificateAuthorityRequest =
  typeof DescribeCertificateAuthorityRequest.Type;

export const GetCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityArn: Arn,
    CertificateArn: Arn,
  }),
);

export type GetCertificateRequest = typeof GetCertificateRequest.Type;

export const GetCertificateAuthorityCertificateRequest =
  DescribeCertificateAuthorityRequest;

export type GetCertificateAuthorityCertificateRequest =
  typeof GetCertificateAuthorityCertificateRequest.Type;

export const GetCertificateAuthorityCsrRequest =
  DescribeCertificateAuthorityRequest;

export type GetCertificateAuthorityCsrRequest =
  typeof GetCertificateAuthorityCsrRequest.Type;

export const GetPolicyRequest = DeletePolicyRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const IssueCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: optionalKey(Arn),
    Certificate: optionalKey(Schema_String),
    CertificateChain: optionalKey(Schema_String),
  }),
);

export type IssueCertificateResponse = typeof IssueCertificateResponse.Type;

export const RestoreCertificateAuthorityRequest =
  DescribeCertificateAuthorityRequest;

export type RestoreCertificateAuthorityRequest =
  typeof RestoreCertificateAuthorityRequest.Type;

export const CreateCertificateAuthorityAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: Arn,
      AssociatedResourceArn: AssociatedResourceArn,
    }),
  );

export type CreateCertificateAuthorityAssociationRequest =
  typeof CreateCertificateAuthorityAssociationRequest.Type;

export const DeleteCertificateAuthorityAssociationRequest =
  CreateCertificateAuthorityAssociationRequest;

export type DeleteCertificateAuthorityAssociationRequest =
  typeof DeleteCertificateAuthorityAssociationRequest.Type;

export const Association = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityArn: optionalKey(Arn),
    AssociatedResourceArn: optionalKey(AssociatedResourceArn),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Association" }),
);

export type Association = typeof Association.Type;

export const CreateCertificateAuthorityAuditReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: Arn,
      S3BucketName: S3BucketName,
      AuditReportResponseFormat: AuditReportResponseFormat,
    }),
  );

export type CreateCertificateAuthorityAuditReportRequest =
  typeof CreateCertificateAuthorityAuditReportRequest.Type;

export const DescribeCertificateAuthorityAuditReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: Arn,
      AuditReportId: AuditReportId,
    }),
  );

export type DescribeCertificateAuthorityAuditReportRequest =
  typeof DescribeCertificateAuthorityAuditReportRequest.Type;

export const CreateCertificateAuthorityAuditReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuditReportId: optionalKey(AuditReportId),
      S3Key: optionalKey(S3Key),
    }),
  );

export type CreateCertificateAuthorityAuditReportResponse =
  typeof CreateCertificateAuthorityAuditReportResponse.Type;

export const DeletePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityArn: Arn,
    Principal: Principal,
    SourceAccount: optionalKey(AccountId),
  }),
);

export type DeletePermissionRequest = typeof DeletePermissionRequest.Type;

export const CreatePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityArn: Arn,
    Principal: Principal,
    SourceAccount: optionalKey(AccountId),
    Actions: Schema_Array(ActionType).check(isMinLength(1), isMaxLength(4)),
  }),
);

export type CreatePermissionRequest = typeof CreatePermissionRequest.Type;

export const DescribeCertificateAuthorityAuditReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuditReportStatus: optionalKey(AuditReportStatus),
      S3BucketName: optionalKey(S3BucketName),
      S3Key: optionalKey(S3Key),
      CreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeCertificateAuthorityAuditReportResponse =
  typeof DescribeCertificateAuthorityAuditReportResponse.Type;

export const GetPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Policy: optionalKey(AWSPolicy),
  }),
);

export type GetPolicyResponse = typeof GetPolicyResponse.Type;

export const PutPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    Policy: AWSPolicy,
  }),
);

export type PutPolicyRequest = typeof PutPolicyRequest.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityArn: optionalKey(Arn),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Principal: optionalKey(Principal),
    SourceAccount: optionalKey(AccountId),
    Actions: optionalKey(
      Schema_Array(ActionType).check(isMinLength(1), isMaxLength(4)),
    ),
    Policy: optionalKey(AWSPolicy),
  }).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const ImportCertificateAuthorityCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: Arn,
      Certificate: CertificateBodyBlob,
      CertificateChain: optionalKey(CertificateChainBlob),
    }),
  );

export type ImportCertificateAuthorityCertificateRequest =
  typeof ImportCertificateAuthorityCertificateRequest.Type;

export const ListCertificateAuthorityAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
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
      NextToken: optionalKey(NextToken),
      CertificateAuthorityArn: Arn,
    }),
  );

export type ListCertificateAuthorityAssociationsRequest =
  typeof ListCertificateAuthorityAssociationsRequest.Type;

export const ListCertificateAuthorityReplicasRequest =
  ListCertificateAuthorityAssociationsRequest;

export type ListCertificateAuthorityReplicasRequest =
  typeof ListCertificateAuthorityReplicasRequest.Type;

export const ListPermissionsRequest =
  ListCertificateAuthorityAssociationsRequest;

export type ListPermissionsRequest = typeof ListPermissionsRequest.Type;

export const ListTagsRequest = ListCertificateAuthorityAssociationsRequest;

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const ListCertificateAuthoritiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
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
      NextToken: optionalKey(NextToken),
      ResourceOwner: optionalKey(ResourceOwner),
    }),
  );

export type ListCertificateAuthoritiesRequest =
  typeof ListCertificateAuthoritiesRequest.Type;

export const RevokeCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityArn: Arn,
    CertificateSerial: String128,
    RevocationReason: RevocationReason,
  }),
);

export type RevokeCertificateRequest = typeof RevokeCertificateRequest.Type;

export const Replica = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(Arn),
    Region: optionalKey(AwsRegion),
    Status: optionalKey(CertificateAuthorityStatus),
    FailureReason: optionalKey(FailureReason),
  }).annotate({ identifier: "Replica" }),
);

export type Replica = typeof Replica.Type;

export const FailedReplica = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: AwsRegion,
    FailureReason: ReplicaFailureReason,
    Message: Schema_String,
  }).annotate({ identifier: "FailedReplica" }),
);

export type FailedReplica = typeof FailedReplica.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ServiceAffiliation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServiceAffiliationCode: ServiceAffiliationCode,
  }).annotate({ identifier: "ServiceAffiliation" }),
);

export type ServiceAffiliation = typeof ServiceAffiliation.Type;

export const Validity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Type: ValidityPeriodType,
  }).annotate({ identifier: "Validity" }),
);

export type Validity = typeof Validity.Type;

export const OcspConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    OcspCustomCname: optionalKey(CnameString),
  }).annotate({ identifier: "OcspConfiguration" }),
);

export type OcspConfiguration = typeof OcspConfiguration.Type;

export const CrlConfiguration = /* @__PURE__ */ initializeSchema(() =>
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
    CustomCname: optionalKey(CnameString),
    S3BucketName: optionalKey(S3BucketName3To255),
    S3ObjectAcl: optionalKey(S3ObjectAcl),
    CrlDistributionPointExtensionConfiguration: optionalKey(
      CrlDistributionPointExtensionConfiguration,
    ),
    CrlType: optionalKey(CrlType),
    CustomPath: optionalKey(CrlPathString),
  }).annotate({ identifier: "CrlConfiguration" }),
);

export type CrlConfiguration = typeof CrlConfiguration.Type;

export const MultiRegionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MultiRegionType: optionalKey(MultiRegionType),
  }).annotate({ identifier: "MultiRegionConfiguration" }),
);

export type MultiRegionConfiguration = typeof MultiRegionConfiguration.Type;

export const CustomAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectIdentifier: CustomObjectIdentifier,
    Value: String1To256,
  }).annotate({ identifier: "CustomAttribute" }),
);

export type CustomAttribute = typeof CustomAttribute.Type;

export const ExtendedKeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExtendedKeyUsageType: optionalKey(ExtendedKeyUsageType),
    ExtendedKeyUsageObjectIdentifier: optionalKey(CustomObjectIdentifier),
  }).annotate({ identifier: "ExtendedKeyUsage" }),
);

export type ExtendedKeyUsage = typeof ExtendedKeyUsage.Type;

export const OtherName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeId: CustomObjectIdentifier,
    Value: String256,
  }).annotate({ identifier: "OtherName" }),
);

export type OtherName = typeof OtherName.Type;

export const EdiPartyName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PartyName: String256,
    NameAssigner: optionalKey(String256),
  }).annotate({ identifier: "EdiPartyName" }),
);

export type EdiPartyName = typeof EdiPartyName.Type;

export const Qualifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CpsUri: String256,
  }).annotate({ identifier: "Qualifier" }),
);

export type Qualifier = typeof Qualifier.Type;

export const CustomExtension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectIdentifier: CustomObjectIdentifier,
    Value: Base64String1To4096,
    Critical: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "CustomExtension" }),
);

export type CustomExtension = typeof CustomExtension.Type;

export const AccessMethod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomObjectIdentifier: optionalKey(CustomObjectIdentifier),
    AccessMethodType: optionalKey(AccessMethodType),
  }).annotate({ identifier: "AccessMethod" }),
);

export type AccessMethod = typeof AccessMethod.Type;

export const ListPermissionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    Permissions: optionalKey(Schema_Array(Permission).check(isMinLength(0))),
  }),
);

export type ListPermissionsResponse = typeof ListPermissionsResponse.Type;

export const CreateCertificateAuthorityReplicaResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Replica: optionalKey(Replica),
    }),
  );

export type CreateCertificateAuthorityReplicaResponse =
  typeof CreateCertificateAuthorityReplicaResponse.Type;

export const ListCertificateAuthorityReplicasResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
      Replicas: optionalKey(Schema_Array(Replica)),
    }),
  );

export type ListCertificateAuthorityReplicasResponse =
  typeof ListCertificateAuthorityReplicasResponse.Type;

export const BatchCreateCertificateAuthorityReplicaResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: optionalKey(Schema_Array(Replica)),
      Failed: optionalKey(Schema_Array(FailedReplica)),
    }),
  );

export type BatchCreateCertificateAuthorityReplicaResponse =
  typeof BatchCreateCertificateAuthorityReplicaResponse.Type;

export const CreateCertificateAuthorityReplicaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: Arn,
      ReplicaRegion: AwsRegion,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      IdempotencyToken: optionalKey(ClientToken),
    }),
  );

export type CreateCertificateAuthorityReplicaRequest =
  typeof CreateCertificateAuthorityReplicaRequest.Type;

export const ListTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
  }),
);

export type ListTagsResponse = typeof ListTagsResponse.Type;

export const TagCertificateAuthorityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CertificateAuthorityArn: Arn,
      Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    }),
);

export type TagCertificateAuthorityRequest =
  typeof TagCertificateAuthorityRequest.Type;

export const UntagCertificateAuthorityRequest = TagCertificateAuthorityRequest;

export type UntagCertificateAuthorityRequest =
  typeof UntagCertificateAuthorityRequest.Type;

export const BatchCreateCertificateAuthorityReplicaRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReplicaRegion: AwsRegion,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      IdempotencyToken: ClientToken,
    }).annotate({
      identifier: "BatchCreateCertificateAuthorityReplicaRequestEntry",
    }),
  );

export type BatchCreateCertificateAuthorityReplicaRequestEntry =
  typeof BatchCreateCertificateAuthorityReplicaRequestEntry.Type;

export const ListCertificateAuthorityAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
      Associations: optionalKey(Schema_Array(Association)),
      ServiceAffiliation: optionalKey(ServiceAffiliation),
    }),
  );

export type ListCertificateAuthorityAssociationsResponse =
  typeof ListCertificateAuthorityAssociationsResponse.Type;

export const RevocationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CrlConfiguration: optionalKey(CrlConfiguration),
    OcspConfiguration: optionalKey(OcspConfiguration),
  }).annotate({ identifier: "RevocationConfiguration" }),
);

export type RevocationConfiguration = typeof RevocationConfiguration.Type;

export const ASN1Subject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Country: optionalKey(CountryCodeString),
    Organization: optionalKey(String64),
    OrganizationalUnit: optionalKey(String64),
    DistinguishedNameQualifier: optionalKey(ASN1PrintableString64),
    State: optionalKey(String128),
    CommonName: optionalKey(String64),
    SerialNumber: optionalKey(ASN1PrintableString64),
    Locality: optionalKey(String128),
    Title: optionalKey(String64),
    Surname: optionalKey(String40),
    GivenName: optionalKey(String16),
    Initials: optionalKey(String5),
    Pseudonym: optionalKey(String128),
    GenerationQualifier: optionalKey(String3),
    CustomAttributes: optionalKey(
      Schema_Array(CustomAttribute).check(isMinLength(1), isMaxLength(150)),
    ),
  }).annotate({ identifier: "ASN1Subject" }),
);

export type ASN1Subject = typeof ASN1Subject.Type;

export const PolicyQualifierInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyQualifierId: PolicyQualifierId,
    Qualifier: Qualifier,
  }).annotate({ identifier: "PolicyQualifierInfo" }),
);

export type PolicyQualifierInfo = typeof PolicyQualifierInfo.Type;

export const BatchCreateCertificateAuthorityReplicaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: Arn,
      Replicas: Schema_Array(
        BatchCreateCertificateAuthorityReplicaRequestEntry,
      ).check(isMinLength(1), isMaxLength(20)),
    }),
  );

export type BatchCreateCertificateAuthorityReplicaRequest =
  typeof BatchCreateCertificateAuthorityReplicaRequest.Type;

export const UpdateCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityArn: Arn,
      RevocationConfiguration: optionalKey(RevocationConfiguration),
      Status: optionalKey(CertificateAuthorityStatus),
    }),
  );

export type UpdateCertificateAuthorityRequest =
  typeof UpdateCertificateAuthorityRequest.Type;

export const GeneralName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OtherName: optionalKey(OtherName),
    Rfc822Name: optionalKey(String256),
    DnsName: optionalKey(String253),
    DirectoryName: optionalKey(ASN1Subject),
    EdiPartyName: optionalKey(EdiPartyName),
    UniformResourceIdentifier: optionalKey(String253),
    IpAddress: optionalKey(String39),
    RegisteredId: optionalKey(CustomObjectIdentifier),
  }).annotate({ identifier: "GeneralName" }),
);

export type GeneralName = typeof GeneralName.Type;

export const PolicyInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertPolicyId: CustomObjectIdentifier,
    PolicyQualifiers: optionalKey(
      Schema_Array(PolicyQualifierInfo).check(isMinLength(1), isMaxLength(20)),
    ),
  }).annotate({ identifier: "PolicyInformation" }),
);

export type PolicyInformation = typeof PolicyInformation.Type;

export const AccessDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessMethod: AccessMethod,
    AccessLocation: GeneralName,
  }).annotate({ identifier: "AccessDescription" }),
);

export type AccessDescription = typeof AccessDescription.Type;

export const Extensions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificatePolicies: optionalKey(
      Schema_Array(PolicyInformation).check(isMinLength(1), isMaxLength(20)),
    ),
    ExtendedKeyUsage: optionalKey(
      Schema_Array(ExtendedKeyUsage).check(isMinLength(1), isMaxLength(20)),
    ),
    KeyUsage: optionalKey(KeyUsage),
    SubjectAlternativeNames: optionalKey(
      Schema_Array(GeneralName).check(isMinLength(1), isMaxLength(150)),
    ),
    CustomExtensions: optionalKey(
      Schema_Array(CustomExtension).check(isMinLength(1), isMaxLength(150)),
    ),
  }).annotate({ identifier: "Extensions" }),
);

export type Extensions = typeof Extensions.Type;

export const CsrExtensions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyUsage: optionalKey(KeyUsage),
    SubjectInformationAccess: optionalKey(Schema_Array(AccessDescription)),
  }).annotate({ identifier: "CsrExtensions" }),
);

export type CsrExtensions = typeof CsrExtensions.Type;

export const ApiPassthrough = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Extensions: optionalKey(Extensions),
    Subject: optionalKey(ASN1Subject),
  }).annotate({ identifier: "ApiPassthrough" }),
);

export type ApiPassthrough = typeof ApiPassthrough.Type;

export const CertificateAuthorityConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyAlgorithm: KeyAlgorithm,
      SigningAlgorithm: SigningAlgorithm,
      Subject: ASN1Subject,
      CsrExtensions: optionalKey(CsrExtensions),
    }).annotate({ identifier: "CertificateAuthorityConfiguration" }),
  );

export type CertificateAuthorityConfiguration =
  typeof CertificateAuthorityConfiguration.Type;

export const IssueCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApiPassthrough: optionalKey(ApiPassthrough),
    CertificateAuthorityArn: Arn,
    Csr: CsrBlob,
    SigningAlgorithm: SigningAlgorithm,
    TemplateArn: optionalKey(Arn),
    Validity: Validity,
    ValidityNotBefore: optionalKey(Validity),
    IdempotencyToken: optionalKey(IdempotencyToken),
    ReturnValues: optionalKey(IssueCertificateReturnValue),
  }),
);

export type IssueCertificateRequest = typeof IssueCertificateRequest.Type;

export const CreateCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthorityConfiguration: CertificateAuthorityConfiguration,
      RevocationConfiguration: optionalKey(RevocationConfiguration),
      CertificateAuthorityType: CertificateAuthorityType,
      IdempotencyToken: optionalKey(IdempotencyToken),
      KeyStorageSecurityStandard: optionalKey(KeyStorageSecurityStandard),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      UsageMode: optionalKey(CertificateAuthorityUsageMode),
      ServiceAffiliation: optionalKey(ServiceAffiliation),
    }),
  );

export type CreateCertificateAuthorityRequest =
  typeof CreateCertificateAuthorityRequest.Type;

export const CertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(Arn),
    OwnerAccount: optionalKey(AccountId),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastStateChangeAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Type: optionalKey(CertificateAuthorityType),
    Serial: optionalKey(Schema_String),
    Status: optionalKey(CertificateAuthorityStatus),
    NotBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NotAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: optionalKey(FailureReason),
    CertificateAuthorityConfiguration: optionalKey(
      CertificateAuthorityConfiguration,
    ),
    RevocationConfiguration: optionalKey(RevocationConfiguration),
    RestorableUntil: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    KeyStorageSecurityStandard: optionalKey(KeyStorageSecurityStandard),
    UsageMode: optionalKey(CertificateAuthorityUsageMode),
    ServiceAffiliation: optionalKey(ServiceAffiliation),
    MultiRegionConfiguration: optionalKey(MultiRegionConfiguration),
  }).annotate({ identifier: "CertificateAuthority" }),
);

export type CertificateAuthority = typeof CertificateAuthority.Type;

export const DescribeCertificateAuthorityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateAuthority: optionalKey(CertificateAuthority),
    }),
  );

export type DescribeCertificateAuthorityResponse =
  typeof DescribeCertificateAuthorityResponse.Type;

export const ListCertificateAuthoritiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
      CertificateAuthorities: optionalKey(Schema_Array(CertificateAuthority)),
    }),
  );

export type ListCertificateAuthoritiesResponse =
  typeof ListCertificateAuthoritiesResponse.Type;
