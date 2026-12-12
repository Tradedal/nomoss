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
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm-pca:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^*]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z]{2}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9'()+-.?:/= ]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[-a-zA-Z0-9;/?:@&=+$,%_.!~*()']*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9._/]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\/|[-a-zA-Z0-9;?:@&=+$,%_.!~*()']+(\\/[-a-zA-Z0-9;?:@&=+$,%_.!~*()']+)*)$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-2])\\.([0-9]|([0-3][0-9]))((\\.([0-9]+)){0,126})$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
      "u",
    ),
  ),
);

export const InvalidArgsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidArgsException = typeof InvalidArgsException.Type;

export const InvalidPolicyException = InvalidArgsException;

export type InvalidPolicyException = typeof InvalidPolicyException.Type;

export const InvalidTagException = InvalidArgsException;

export type InvalidTagException = typeof InvalidTagException.Type;

export const LimitExceededException = InvalidArgsException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const InvalidArnException = InvalidArgsException;

export type InvalidArnException = typeof InvalidArnException.Type;

export const InvalidStateException = InvalidArgsException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const RequestFailedException = InvalidArgsException;

export type RequestFailedException = typeof RequestFailedException.Type;

export const RequestInProgressException = InvalidArgsException;

export type RequestInProgressException = typeof RequestInProgressException.Type;

export const ResourceNotFoundException = InvalidArgsException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const PermissionAlreadyExistsException = InvalidArgsException;

export type PermissionAlreadyExistsException =
  typeof PermissionAlreadyExistsException.Type;

export const ConcurrentModificationException = InvalidArgsException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const LockoutPreventedException = InvalidArgsException;

export type LockoutPreventedException = typeof LockoutPreventedException.Type;

export const GetCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Certificate: Schema_optionalKey(Schema_String),
    CertificateChain: Schema_optionalKey(Schema_String),
  }),
);

export type GetCertificateResponse = typeof GetCertificateResponse.Type;

export const GetCertificateAuthorityCertificateResponse =
  GetCertificateResponse;

export type GetCertificateAuthorityCertificateResponse =
  typeof GetCertificateAuthorityCertificateResponse.Type;

export const GetCertificateAuthorityCsrResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Csr: Schema_optionalKey(Schema_String),
    }),
  );

export type GetCertificateAuthorityCsrResponse =
  typeof GetCertificateAuthorityCsrResponse.Type;

export const CertificateMismatchException = InvalidArgsException;

export type CertificateMismatchException =
  typeof CertificateMismatchException.Type;

export const InvalidRequestException = InvalidArgsException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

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

export const CertificateAuthorityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ROOT"),
    Schema_Literal("SUBORDINATE"),
  ]).annotate({ identifier: "CertificateAuthorityType" }),
);

export type CertificateAuthorityType = typeof CertificateAuthorityType.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36),
    schemaPattern.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const KeyStorageSecurityStandard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FIPS_140_2_LEVEL_2_OR_HIGHER"),
    Schema_Literal("FIPS_140_2_LEVEL_3_OR_HIGHER"),
    Schema_Literal("CCPC_LEVEL_1_OR_HIGHER"),
  ]).annotate({ identifier: "KeyStorageSecurityStandard" }),
);

export type KeyStorageSecurityStandard = typeof KeyStorageSecurityStandard.Type;

export const CertificateAuthorityUsageMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("GENERAL_PURPOSE"),
      Schema_Literal("SHORT_LIVED_CERTIFICATE"),
    ]).annotate({ identifier: "CertificateAuthorityUsageMode" }),
);

export type CertificateAuthorityUsageMode =
  typeof CertificateAuthorityUsageMode.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(200),
    schemaPattern_2.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63).annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof S3BucketName.Type;

export const AuditReportResponseFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("JSON"), Schema_Literal("CSV")]).annotate({
    identifier: "AuditReportResponseFormat",
  }),
);

export type AuditReportResponseFormat = typeof AuditReportResponseFormat.Type;

export const AuditReportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "AuditReportId" }),
  ),
);

export type AuditReportId = typeof AuditReportId.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "Principal" }),
  ),
);

export type Principal = typeof Principal.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_5.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IssueCertificate"),
    Schema_Literal("GetCertificate"),
    Schema_Literal("ListPermissions"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const AuditReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "AuditReportStatus" }),
);

export type AuditReportStatus = typeof AuditReportStatus.Type;

export const AWSPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(81920),
    schemaPattern_6.annotate({ identifier: "AWSPolicy" }),
  ),
);

export type AWSPolicy = typeof AWSPolicy.Type;

export const CertificateBodyBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32768).annotate({
      identifier: "CertificateBodyBlob",
    }),
  ),
);

export type CertificateBodyBlob = typeof CertificateBodyBlob.Type;

export const CertificateChainBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2097152).annotate({
      identifier: "CertificateChainBlob",
    }),
  ),
);

export type CertificateChainBlob = typeof CertificateChainBlob.Type;

export const CsrBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32768).annotate({ identifier: "CsrBlob" }),
  ),
);

export type CsrBlob = typeof CsrBlob.Type;

export const SigningAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SHA256WITHECDSA"),
    Schema_Literal("SHA384WITHECDSA"),
    Schema_Literal("SHA512WITHECDSA"),
    Schema_Literal("SHA256WITHRSA"),
    Schema_Literal("SHA384WITHRSA"),
    Schema_Literal("SHA512WITHRSA"),
    Schema_Literal("SHA256WITHRSA_PSS"),
    Schema_Literal("SHA384WITHRSA_PSS"),
    Schema_Literal("SHA512WITHRSA_PSS"),
    Schema_Literal("SM3WITHSM2"),
    Schema_Literal("ML_DSA_44"),
    Schema_Literal("ML_DSA_65"),
    Schema_Literal("ML_DSA_87"),
  ]).annotate({ identifier: "SigningAlgorithm" }),
);

export type SigningAlgorithm = typeof SigningAlgorithm.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(43739).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SELF"),
    Schema_Literal("OTHER_ACCOUNTS"),
  ]).annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const String128 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "String128" }),
  ),
);

export type String128 = typeof String128.Type;

export const RevocationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UNSPECIFIED"),
    Schema_Literal("KEY_COMPROMISE"),
    Schema_Literal("CERTIFICATE_AUTHORITY_COMPROMISE"),
    Schema_Literal("AFFILIATION_CHANGED"),
    Schema_Literal("SUPERSEDED"),
    Schema_Literal("CESSATION_OF_OPERATION"),
    Schema_Literal("PRIVILEGE_WITHDRAWN"),
    Schema_Literal("A_A_COMPROMISE"),
  ]).annotate({ identifier: "RevocationReason" }),
);

export type RevocationReason = typeof RevocationReason.Type;

export const CertificateAuthorityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("PENDING_CERTIFICATE"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETED"),
    Schema_Literal("DISABLED"),
    Schema_Literal("EXPIRED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "CertificateAuthorityStatus" }),
);

export type CertificateAuthorityStatus = typeof CertificateAuthorityStatus.Type;

export const KeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RSA_2048"),
    Schema_Literal("RSA_3072"),
    Schema_Literal("RSA_4096"),
    Schema_Literal("EC_prime256v1"),
    Schema_Literal("EC_secp384r1"),
    Schema_Literal("EC_secp521r1"),
    Schema_Literal("ML_DSA_44"),
    Schema_Literal("ML_DSA_65"),
    Schema_Literal("ML_DSA_87"),
    Schema_Literal("SM2"),
  ]).annotate({ identifier: "KeyAlgorithm" }),
);

export type KeyAlgorithm = typeof KeyAlgorithm.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUEST_TIMED_OUT"),
    Schema_Literal("UNSUPPORTED_ALGORITHM"),
    Schema_Literal("OTHER"),
  ]).annotate({ identifier: "FailureReason" }),
);

export type FailureReason = typeof FailureReason.Type;

export const ValidityPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("END_DATE"),
    Schema_Literal("ABSOLUTE"),
    Schema_Literal("DAYS"),
    Schema_Literal("MONTHS"),
    Schema_Literal("YEARS"),
  ]).annotate({ identifier: "ValidityPeriodType" }),
);

export type ValidityPeriodType = typeof ValidityPeriodType.Type;

export const CountryCodeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(2),
    schemaPattern_8.annotate({ identifier: "CountryCodeString" }),
  ),
);

export type CountryCodeString = typeof CountryCodeString.Type;

export const String64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64).annotate({ identifier: "String64" }),
  ),
);

export type String64 = typeof String64.Type;

export const ASN1PrintableString64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "ASN1PrintableString64" }),
  ),
);

export type ASN1PrintableString64 = typeof ASN1PrintableString64.Type;

export const String40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(40).annotate({ identifier: "String40" }),
  ),
);

export type String40 = typeof String40.Type;

export const String16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(16).annotate({ identifier: "String16" }),
  ),
);

export type String16 = typeof String16.Type;

export const String5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(5).annotate({ identifier: "String5" }),
  ),
);

export type String5 = typeof String5.Type;

export const String3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(3).annotate({ identifier: "String3" }),
  ),
);

export type String3 = typeof String3.Type;

export const KeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DigitalSignature: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    NonRepudiation: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    KeyEncipherment: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DataEncipherment: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    KeyAgreement: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    KeyCertSign: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CRLSign: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    EncipherOnly: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DecipherOnly: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "KeyUsage" }),
);

export type KeyUsage = typeof KeyUsage.Type;

export const CnameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(253),
    schemaPattern_10.annotate({ identifier: "CnameString" }),
  ),
);

export type CnameString = typeof CnameString.Type;

export const S3BucketName3To255 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(255),
    schemaPattern_11.annotate({ identifier: "S3BucketName3To255" }),
  ),
);

export type S3BucketName3To255 = typeof S3BucketName3To255.Type;

export const S3ObjectAcl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PUBLIC_READ"),
    Schema_Literal("BUCKET_OWNER_FULL_CONTROL"),
  ]).annotate({ identifier: "S3ObjectAcl" }),
);

export type S3ObjectAcl = typeof S3ObjectAcl.Type;

export const CrlDistributionPointExtensionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OmitExtension: Schema_Boolean,
    }).annotate({ identifier: "CrlDistributionPointExtensionConfiguration" }),
  );

export type CrlDistributionPointExtensionConfiguration =
  typeof CrlDistributionPointExtensionConfiguration.Type;

export const CrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMPLETE"),
    Schema_Literal("PARTITIONED"),
  ]).annotate({ identifier: "CrlType" }),
);

export type CrlType = typeof CrlType.Type;

export const CrlPathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(253),
    schemaPattern_12.annotate({ identifier: "CrlPathString" }),
  ),
);

export type CrlPathString = typeof CrlPathString.Type;

export const CustomObjectIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern_13.annotate({ identifier: "CustomObjectIdentifier" }),
  ),
);

export type CustomObjectIdentifier = typeof CustomObjectIdentifier.Type;

export const String1To256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "String1To256" }),
  ),
);

export type String1To256 = typeof String1To256.Type;

export const ExtendedKeyUsageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVER_AUTH"),
    Schema_Literal("CLIENT_AUTH"),
    Schema_Literal("CODE_SIGNING"),
    Schema_Literal("EMAIL_PROTECTION"),
    Schema_Literal("TIME_STAMPING"),
    Schema_Literal("OCSP_SIGNING"),
    Schema_Literal("SMART_CARD_LOGIN"),
    Schema_Literal("DOCUMENT_SIGNING"),
    Schema_Literal("CERTIFICATE_TRANSPARENCY"),
  ]).annotate({ identifier: "ExtendedKeyUsageType" }),
);

export type ExtendedKeyUsageType = typeof ExtendedKeyUsageType.Type;

export const String256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "String256" }),
  ),
);

export type String256 = typeof String256.Type;

export const String253 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(253).annotate({ identifier: "String253" }),
  ),
);

export type String253 = typeof String253.Type;

export const String39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(39).annotate({ identifier: "String39" }),
  ),
);

export type String39 = typeof String39.Type;

export const Base64String1To4096 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_14.annotate({ identifier: "Base64String1To4096" }),
  ),
);

export type Base64String1To4096 = typeof Base64String1To4096.Type;

export const AccessMethodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CA_REPOSITORY"),
    Schema_Literal("RESOURCE_PKI_MANIFEST"),
    Schema_Literal("RESOURCE_PKI_NOTIFY"),
  ]).annotate({ identifier: "AccessMethodType" }),
);

export type AccessMethodType = typeof AccessMethodType.Type;

export const PolicyQualifierId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CPS").annotate({ identifier: "PolicyQualifierId" }),
);

export type PolicyQualifierId = typeof PolicyQualifierId.Type;

export const CreateCertificateAuthorityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityArn: Schema_optionalKey(Arn),
    }),
  );

export type CreateCertificateAuthorityResponse =
  typeof CreateCertificateAuthorityResponse.Type;

export const DeleteCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityArn: Arn,
      PermanentDeletionTimeInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema_isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    }),
  );

export type DeleteCertificateAuthorityRequest =
  typeof DeleteCertificateAuthorityRequest.Type;

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
  }),
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const DescribeCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityArn: Arn,
    }),
  );

export type DescribeCertificateAuthorityRequest =
  typeof DescribeCertificateAuthorityRequest.Type;

export const GetCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    CertificateArn: Schema_optionalKey(Arn),
  }),
);

export type IssueCertificateResponse = typeof IssueCertificateResponse.Type;

export const RestoreCertificateAuthorityRequest =
  DescribeCertificateAuthorityRequest;

export type RestoreCertificateAuthorityRequest =
  typeof RestoreCertificateAuthorityRequest.Type;

export const CreateCertificateAuthorityAuditReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityArn: Arn,
      S3BucketName: S3BucketName,
      AuditReportResponseFormat: AuditReportResponseFormat,
    }),
  );

export type CreateCertificateAuthorityAuditReportRequest =
  typeof CreateCertificateAuthorityAuditReportRequest.Type;

export const DescribeCertificateAuthorityAuditReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityArn: Arn,
      AuditReportId: AuditReportId,
    }),
  );

export type DescribeCertificateAuthorityAuditReportRequest =
  typeof DescribeCertificateAuthorityAuditReportRequest.Type;

export const CreateCertificateAuthorityAuditReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuditReportId: Schema_optionalKey(AuditReportId),
      S3Key: Schema_optionalKey(S3Key),
    }),
  );

export type CreateCertificateAuthorityAuditReportResponse =
  typeof CreateCertificateAuthorityAuditReportResponse.Type;

export const DeletePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateAuthorityArn: Arn,
    Principal: Principal,
    SourceAccount: Schema_optionalKey(AccountId),
  }),
);

export type DeletePermissionRequest = typeof DeletePermissionRequest.Type;

export const CreatePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateAuthorityArn: Arn,
    Principal: Principal,
    SourceAccount: Schema_optionalKey(AccountId),
    Actions: Schema_Array(ActionType).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(3),
    ),
  }),
);

export type CreatePermissionRequest = typeof CreatePermissionRequest.Type;

export const DescribeCertificateAuthorityAuditReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuditReportStatus: Schema_optionalKey(AuditReportStatus),
      S3BucketName: Schema_optionalKey(S3BucketName),
      S3Key: Schema_optionalKey(S3Key),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeCertificateAuthorityAuditReportResponse =
  typeof DescribeCertificateAuthorityAuditReportResponse.Type;

export const GetPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Policy: Schema_optionalKey(AWSPolicy),
  }),
);

export type GetPolicyResponse = typeof GetPolicyResponse.Type;

export const PutPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
    Policy: AWSPolicy,
  }),
);

export type PutPolicyRequest = typeof PutPolicyRequest.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateAuthorityArn: Schema_optionalKey(Arn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Principal: Schema_optionalKey(Principal),
    SourceAccount: Schema_optionalKey(AccountId),
    Actions: Schema_optionalKey(
      Schema_Array(ActionType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
    Policy: Schema_optionalKey(AWSPolicy),
  }).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const ImportCertificateAuthorityCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityArn: Arn,
      Certificate: CertificateBodyBlob,
      CertificateChain: Schema_optionalKey(CertificateChainBlob),
    }),
  );

export type ImportCertificateAuthorityCertificateRequest =
  typeof ImportCertificateAuthorityCertificateRequest.Type;

export const ListPermissionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
    CertificateAuthorityArn: Arn,
  }),
);

export type ListPermissionsRequest = typeof ListPermissionsRequest.Type;

export const ListTagsRequest = ListPermissionsRequest;

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const ListCertificateAuthoritiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      ResourceOwner: Schema_optionalKey(ResourceOwner),
    }),
  );

export type ListCertificateAuthoritiesRequest =
  typeof ListCertificateAuthoritiesRequest.Type;

export const RevokeCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateAuthorityArn: Arn,
    CertificateSerial: String128,
    RevocationReason: RevocationReason,
  }),
);

export type RevokeCertificateRequest = typeof RevokeCertificateRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Validity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Type: ValidityPeriodType,
  }).annotate({ identifier: "Validity" }),
);

export type Validity = typeof Validity.Type;

export const OcspConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
    OcspCustomCname: Schema_optionalKey(CnameString),
  }).annotate({ identifier: "OcspConfiguration" }),
);

export type OcspConfiguration = typeof OcspConfiguration.Type;

export const CrlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
    ExpirationInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    CustomCname: Schema_optionalKey(CnameString),
    S3BucketName: Schema_optionalKey(S3BucketName3To255),
    S3ObjectAcl: Schema_optionalKey(S3ObjectAcl),
    CrlDistributionPointExtensionConfiguration: Schema_optionalKey(
      CrlDistributionPointExtensionConfiguration,
    ),
    CrlType: Schema_optionalKey(CrlType),
    CustomPath: Schema_optionalKey(CrlPathString),
  }).annotate({ identifier: "CrlConfiguration" }),
);

export type CrlConfiguration = typeof CrlConfiguration.Type;

export const CustomAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectIdentifier: CustomObjectIdentifier,
    Value: String1To256,
  }).annotate({ identifier: "CustomAttribute" }),
);

export type CustomAttribute = typeof CustomAttribute.Type;

export const ExtendedKeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExtendedKeyUsageType: Schema_optionalKey(ExtendedKeyUsageType),
    ExtendedKeyUsageObjectIdentifier: Schema_optionalKey(
      CustomObjectIdentifier,
    ),
  }).annotate({ identifier: "ExtendedKeyUsage" }),
);

export type ExtendedKeyUsage = typeof ExtendedKeyUsage.Type;

export const OtherName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TypeId: CustomObjectIdentifier,
    Value: String256,
  }).annotate({ identifier: "OtherName" }),
);

export type OtherName = typeof OtherName.Type;

export const EdiPartyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PartyName: String256,
    NameAssigner: Schema_optionalKey(String256),
  }).annotate({ identifier: "EdiPartyName" }),
);

export type EdiPartyName = typeof EdiPartyName.Type;

export const Qualifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CpsUri: String256,
  }).annotate({ identifier: "Qualifier" }),
);

export type Qualifier = typeof Qualifier.Type;

export const CustomExtension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectIdentifier: CustomObjectIdentifier,
    Value: Base64String1To4096,
    Critical: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "CustomExtension" }),
);

export type CustomExtension = typeof CustomExtension.Type;

export const AccessMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomObjectIdentifier: Schema_optionalKey(CustomObjectIdentifier),
    AccessMethodType: Schema_optionalKey(AccessMethodType),
  }).annotate({ identifier: "AccessMethod" }),
);

export type AccessMethod = typeof AccessMethod.Type;

export const ListPermissionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Permissions: Schema_optionalKey(
      Schema_Array(Permission).check(Schema_isMinLength(0)),
    ),
  }),
);

export type ListPermissionsResponse = typeof ListPermissionsResponse.Type;

export const ListTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
  }),
);

export type ListTagsResponse = typeof ListTagsResponse.Type;

export const TagCertificateAuthorityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CertificateAuthorityArn: Arn,
      Tags: Schema_Array(Tag).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
);

export type TagCertificateAuthorityRequest =
  typeof TagCertificateAuthorityRequest.Type;

export const UntagCertificateAuthorityRequest = TagCertificateAuthorityRequest;

export type UntagCertificateAuthorityRequest =
  typeof UntagCertificateAuthorityRequest.Type;

export const RevocationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CrlConfiguration: Schema_optionalKey(CrlConfiguration),
    OcspConfiguration: Schema_optionalKey(OcspConfiguration),
  }).annotate({ identifier: "RevocationConfiguration" }),
);

export type RevocationConfiguration = typeof RevocationConfiguration.Type;

export const ASN1Subject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: Schema_optionalKey(CountryCodeString),
    Organization: Schema_optionalKey(String64),
    OrganizationalUnit: Schema_optionalKey(String64),
    DistinguishedNameQualifier: Schema_optionalKey(ASN1PrintableString64),
    State: Schema_optionalKey(String128),
    CommonName: Schema_optionalKey(String64),
    SerialNumber: Schema_optionalKey(ASN1PrintableString64),
    Locality: Schema_optionalKey(String128),
    Title: Schema_optionalKey(String64),
    Surname: Schema_optionalKey(String40),
    GivenName: Schema_optionalKey(String16),
    Initials: Schema_optionalKey(String5),
    Pseudonym: Schema_optionalKey(String128),
    GenerationQualifier: Schema_optionalKey(String3),
    CustomAttributes: Schema_optionalKey(
      Schema_Array(CustomAttribute).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(150),
      ),
    ),
  }).annotate({ identifier: "ASN1Subject" }),
);

export type ASN1Subject = typeof ASN1Subject.Type;

export const PolicyQualifierInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyQualifierId: PolicyQualifierId,
    Qualifier: Qualifier,
  }).annotate({ identifier: "PolicyQualifierInfo" }),
);

export type PolicyQualifierInfo = typeof PolicyQualifierInfo.Type;

export const UpdateCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityArn: Arn,
      RevocationConfiguration: Schema_optionalKey(RevocationConfiguration),
      Status: Schema_optionalKey(CertificateAuthorityStatus),
    }),
  );

export type UpdateCertificateAuthorityRequest =
  typeof UpdateCertificateAuthorityRequest.Type;

export const GeneralName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OtherName: Schema_optionalKey(OtherName),
    Rfc822Name: Schema_optionalKey(String256),
    DnsName: Schema_optionalKey(String253),
    DirectoryName: Schema_optionalKey(ASN1Subject),
    EdiPartyName: Schema_optionalKey(EdiPartyName),
    UniformResourceIdentifier: Schema_optionalKey(String253),
    IpAddress: Schema_optionalKey(String39),
    RegisteredId: Schema_optionalKey(CustomObjectIdentifier),
  }).annotate({ identifier: "GeneralName" }),
);

export type GeneralName = typeof GeneralName.Type;

export const PolicyInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertPolicyId: CustomObjectIdentifier,
    PolicyQualifiers: Schema_optionalKey(
      Schema_Array(PolicyQualifierInfo).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "PolicyInformation" }),
);

export type PolicyInformation = typeof PolicyInformation.Type;

export const AccessDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessMethod: AccessMethod,
    AccessLocation: GeneralName,
  }).annotate({ identifier: "AccessDescription" }),
);

export type AccessDescription = typeof AccessDescription.Type;

export const Extensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificatePolicies: Schema_optionalKey(
      Schema_Array(PolicyInformation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    ExtendedKeyUsage: Schema_optionalKey(
      Schema_Array(ExtendedKeyUsage).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    KeyUsage: Schema_optionalKey(KeyUsage),
    SubjectAlternativeNames: Schema_optionalKey(
      Schema_Array(GeneralName).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(150),
      ),
    ),
    CustomExtensions: Schema_optionalKey(
      Schema_Array(CustomExtension).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(150),
      ),
    ),
  }).annotate({ identifier: "Extensions" }),
);

export type Extensions = typeof Extensions.Type;

export const CsrExtensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyUsage: Schema_optionalKey(KeyUsage),
    SubjectInformationAccess: Schema_optionalKey(
      Schema_Array(AccessDescription),
    ),
  }).annotate({ identifier: "CsrExtensions" }),
);

export type CsrExtensions = typeof CsrExtensions.Type;

export const ApiPassthrough = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Extensions: Schema_optionalKey(Extensions),
    Subject: Schema_optionalKey(ASN1Subject),
  }).annotate({ identifier: "ApiPassthrough" }),
);

export type ApiPassthrough = typeof ApiPassthrough.Type;

export const CertificateAuthorityConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyAlgorithm: KeyAlgorithm,
      SigningAlgorithm: SigningAlgorithm,
      Subject: ASN1Subject,
      CsrExtensions: Schema_optionalKey(CsrExtensions),
    }).annotate({ identifier: "CertificateAuthorityConfiguration" }),
  );

export type CertificateAuthorityConfiguration =
  typeof CertificateAuthorityConfiguration.Type;

export const IssueCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApiPassthrough: Schema_optionalKey(ApiPassthrough),
    CertificateAuthorityArn: Arn,
    Csr: CsrBlob,
    SigningAlgorithm: SigningAlgorithm,
    TemplateArn: Schema_optionalKey(Arn),
    Validity: Validity,
    ValidityNotBefore: Schema_optionalKey(Validity),
    IdempotencyToken: Schema_optionalKey(IdempotencyToken),
  }),
);

export type IssueCertificateRequest = typeof IssueCertificateRequest.Type;

export const CreateCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityConfiguration: CertificateAuthorityConfiguration,
      RevocationConfiguration: Schema_optionalKey(RevocationConfiguration),
      CertificateAuthorityType: CertificateAuthorityType,
      IdempotencyToken: Schema_optionalKey(IdempotencyToken),
      KeyStorageSecurityStandard: Schema_optionalKey(
        KeyStorageSecurityStandard,
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
      UsageMode: Schema_optionalKey(CertificateAuthorityUsageMode),
    }),
  );

export type CreateCertificateAuthorityRequest =
  typeof CreateCertificateAuthorityRequest.Type;

export const CertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Arn),
    OwnerAccount: Schema_optionalKey(AccountId),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastStateChangeAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Type: Schema_optionalKey(CertificateAuthorityType),
    Serial: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(CertificateAuthorityStatus),
    NotBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NotAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: Schema_optionalKey(FailureReason),
    CertificateAuthorityConfiguration: Schema_optionalKey(
      CertificateAuthorityConfiguration,
    ),
    RevocationConfiguration: Schema_optionalKey(RevocationConfiguration),
    RestorableUntil: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    KeyStorageSecurityStandard: Schema_optionalKey(KeyStorageSecurityStandard),
    UsageMode: Schema_optionalKey(CertificateAuthorityUsageMode),
  }).annotate({ identifier: "CertificateAuthority" }),
);

export type CertificateAuthority = typeof CertificateAuthority.Type;

export const DescribeCertificateAuthorityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthority: Schema_optionalKey(CertificateAuthority),
    }),
  );

export type DescribeCertificateAuthorityResponse =
  typeof DescribeCertificateAuthorityResponse.Type;

export const ListCertificateAuthoritiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      CertificateAuthorities: Schema_optionalKey(
        Schema_Array(CertificateAuthority),
      ),
    }),
  );

export type ListCertificateAuthoritiesResponse =
  typeof ListCertificateAuthoritiesResponse.Type;
