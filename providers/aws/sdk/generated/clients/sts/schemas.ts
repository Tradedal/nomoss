// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@:\\/-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\d]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\x21\\x23-\\x2B\\x2D-\\x5B\\x5D-\\x7E]+( [\\x21\\x23-\\x2B\\x2D-\\x5B\\x5D-\\x7E]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[^:]+:iam::(\\d{12}|o-[a-z0-9]{10,32}):workload-identity-template\\/[\\w+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@:-]*$", "u")),
);

export const ExpiredTokenException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      message: optionalKey(Schema_String),
    }),
  ),
);

export type ExpiredTokenException = typeof ExpiredTokenException.Type;

export const InvalidContextAssertionException = ExpiredTokenException;

export type InvalidContextAssertionException =
  typeof InvalidContextAssertionException.Type;

export const MalformedPolicyDocumentException = ExpiredTokenException;

export type MalformedPolicyDocumentException =
  typeof MalformedPolicyDocumentException.Type;

export const PackedPolicyTooLargeException = ExpiredTokenException;

export type PackedPolicyTooLargeException =
  typeof PackedPolicyTooLargeException.Type;

export const RegionDisabledException = ExpiredTokenException;

export type RegionDisabledException = typeof RegionDisabledException.Type;

export const IDPRejectedClaimException = ExpiredTokenException;

export type IDPRejectedClaimException = typeof IDPRejectedClaimException.Type;

export const InvalidIdentityTokenException = ExpiredTokenException;

export type InvalidIdentityTokenException =
  typeof InvalidIdentityTokenException.Type;

export const IDPCommunicationErrorException = ExpiredTokenException;

export type IDPCommunicationErrorException =
  typeof IDPCommunicationErrorException.Type;

export const DecodeAuthorizationMessageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DecodedMessage: optionalKey(Schema_String),
      }),
    ),
  );

export type DecodeAuthorizationMessageResponse =
  typeof DecodeAuthorizationMessageResponse.Type;

export const InvalidAuthorizationMessageException = ExpiredTokenException;

export type InvalidAuthorizationMessageException =
  typeof InvalidAuthorizationMessageException.Type;

export const GetAccessKeyInfoResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Account: optionalKey(Schema_String),
    }),
  ),
);

export type GetAccessKeyInfoResponse = typeof GetAccessKeyInfoResponse.Type;

export const GetCallerIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetCallerIdentityRequest = typeof GetCallerIdentityRequest.Type;

export const GetCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Certificate: optionalKey(Schema_String),
      CertificateChain: optionalKey(Schema_String),
      NotBefore: optionalKey(Schema_String.annotate({ format: "date-time" })),
      NotAfter: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Subject: optionalKey(Schema_String),
    }),
  ),
);

export type GetCertificateResponse = typeof GetCertificateResponse.Type;

export const MalformedCertificateSigningRequestException =
  ExpiredTokenException;

export type MalformedCertificateSigningRequestException =
  typeof MalformedCertificateSigningRequestException.Type;

export const RegionalSignerUnavailableException = ExpiredTokenException;

export type RegionalSignerUnavailableException =
  typeof RegionalSignerUnavailableException.Type;

export const SignerNotConfiguredException = ExpiredTokenException;

export type SignerNotConfiguredException =
  typeof SignerNotConfiguredException.Type;

export const GetDelegatedAccessTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TradeInToken: Schema_String.annotate({ format: "password" }),
    }),
);

export type GetDelegatedAccessTokenRequest =
  typeof GetDelegatedAccessTokenRequest.Type;

export const ExpiredTradeInTokenException = ExpiredTokenException;

export type ExpiredTradeInTokenException =
  typeof ExpiredTradeInTokenException.Type;

export const InsufficientSessionLifetimeException = ExpiredTokenException;

export type InsufficientSessionLifetimeException =
  typeof InsufficientSessionLifetimeException.Type;

export const InvalidSubjectCredentialsException = ExpiredTokenException;

export type InvalidSubjectCredentialsException =
  typeof InvalidSubjectCredentialsException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      message: optionalKey(Schema_String),
      ResourceId: optionalKey(Schema_String),
      ResourceType: optionalKey(Schema_String),
    }),
  ),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetWebIdentityTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        WebIdentityToken: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        Expiration: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }),
    ),
);

export type GetWebIdentityTokenResponse =
  typeof GetWebIdentityTokenResponse.Type;

export const JWTPayloadSizeExceededException = ExpiredTokenException;

export type JWTPayloadSizeExceededException =
  typeof JWTPayloadSizeExceededException.Type;

export const OutboundWebIdentityFederationDisabledException =
  ExpiredTokenException;

export type OutboundWebIdentityFederationDisabledException =
  typeof OutboundWebIdentityFederationDisabledException.Type;

export const SessionDurationEscalationException = ExpiredTokenException;

export type SessionDurationEscalationException =
  typeof SessionDurationEscalationException.Type;

export const ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "arnType" }),
  ),
);

export type ArnType = typeof ArnType.Type;

export const RoleSessionNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "roleSessionNameType" }),
  ),
);

export type RoleSessionNameType = typeof RoleSessionNameType.Type;

export const UnrestrictedSessionPolicyDocumentType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      schemaPattern_3.annotate({
        identifier: "unrestrictedSessionPolicyDocumentType",
      }),
    ),
  );

export type UnrestrictedSessionPolicyDocumentType =
  typeof UnrestrictedSessionPolicyDocumentType.Type;

export const TagKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "tagKeyType" }),
  ),
);

export type TagKeyType = typeof TagKeyType.Type;

export const ExternalIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(1224),
    schemaPattern_5.annotate({ identifier: "externalIdType" }),
  ),
);

export type ExternalIdType = typeof ExternalIdType.Type;

export const SerialNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(9),
    isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "serialNumberType" }),
  ),
);

export type SerialNumberType = typeof SerialNumberType.Type;

export const TokenCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(6),
    schemaPattern_7.annotate({ identifier: "tokenCodeType" }),
  ),
);

export type TokenCodeType = typeof TokenCodeType.Type;

export const SourceIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "sourceIdentityType" }),
  ),
);

export type SourceIdentityType = typeof SourceIdentityType.Type;

export const SAMLAssertionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(4),
    isMaxCodePoints(100000).annotate({ identifier: "SAMLAssertionType" }),
  ),
);

export type SAMLAssertionType = typeof SAMLAssertionType.Type;

export const SessionPolicyDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "sessionPolicyDocumentType" }),
  ),
);

export type SessionPolicyDocumentType = typeof SessionPolicyDocumentType.Type;

export const ClientTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(4),
    isMaxCodePoints(20000).annotate({ identifier: "clientTokenType" }),
  ),
);

export type ClientTokenType = typeof ClientTokenType.Type;

export const UrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(2048).annotate({ identifier: "urlType" }),
  ),
);

export type UrlType = typeof UrlType.Type;

export const WebIdentitySubjectType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(255).annotate({ identifier: "webIdentitySubjectType" }),
  ),
);

export type WebIdentitySubjectType = typeof WebIdentitySubjectType.Type;

export const TargetPrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(2048).annotate({ identifier: "TargetPrincipalType" }),
  ),
);

export type TargetPrincipalType = typeof TargetPrincipalType.Type;

export const EncodedMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10240).annotate({ identifier: "encodedMessageType" }),
  ),
);

export type EncodedMessageType = typeof EncodedMessageType.Type;

export const AccessKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "accessKeyIdType" }),
  ),
);

export type AccessKeyIdType = typeof AccessKeyIdType.Type;

export const CertificateSigningRequestType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32768),
      schemaPattern_3.annotate({ identifier: "certificateSigningRequestType" }),
    ),
);

export type CertificateSigningRequestType =
  typeof CertificateSigningRequestType.Type;

export const UserNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(32),
    schemaPattern_2.annotate({ identifier: "userNameType" }),
  ),
);

export type UserNameType = typeof UserNameType.Type;

export const ScopedSessionDescriptionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(256),
      schemaPattern_9.annotate({ identifier: "scopedSessionDescriptionType" }),
    ),
);

export type ScopedSessionDescriptionType =
  typeof ScopedSessionDescriptionType.Type;

export const TrustBundleEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrustDomain: Schema_String,
    Bundle: Schema_String,
  }).annotate({ identifier: "TrustBundleEntry" }),
);

export type TrustBundleEntry = typeof TrustBundleEntry.Type;

export const WebIdentityTokenAudienceStringType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000).annotate({
        identifier: "webIdentityTokenAudienceStringType",
      }),
    ),
  );

export type WebIdentityTokenAudienceStringType =
  typeof WebIdentityTokenAudienceStringType.Type;

export const JwtAlgorithmType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(5).annotate({ identifier: "jwtAlgorithmType" }),
  ),
);

export type JwtAlgorithmType = typeof JwtAlgorithmType.Type;

export const WebIdentityTokenScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "webIdentityTokenScopeType" }),
  ),
);

export type WebIdentityTokenScopeType = typeof WebIdentityTokenScopeType.Type;

export const WebIdentityTokenSubjectModeType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("AWSIdentity"), Literal("OriginIdentity")]).annotate({
      identifier: "webIdentityTokenSubjectModeType",
    }),
);

export type WebIdentityTokenSubjectModeType =
  typeof WebIdentityTokenSubjectModeType.Type;

export const WebIdentityTokenTypeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWSIdentity"), Literal("JWT_SVID")]).annotate({
    identifier: "webIdentityTokenTypeType",
  }),
);

export type WebIdentityTokenTypeType = typeof WebIdentityTokenTypeType.Type;

export const WorkloadIdentityTemplateArnType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_11.annotate({
        identifier: "workloadIdentityTemplateArnType",
      }),
    ),
);

export type WorkloadIdentityTemplateArnType =
  typeof WorkloadIdentityTemplateArnType.Type;

export const AttestationDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "attestationDocumentType" }),
  ),
);

export type AttestationDocumentType = typeof AttestationDocumentType.Type;

export const AssertionAudienceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "assertionAudienceType" }),
  ),
);

export type AssertionAudienceType = typeof AssertionAudienceType.Type;

export const InvalidAttestationDocumentReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("providerNotFound"),
      Literal("cannotParse"),
      Literal("duplicateKey"),
      Literal("invalidKey"),
      Literal("invalidValue"),
      Literal("tooLarge"),
      Literal("unexpectedAttestation"),
      Literal("unresolvedTemplateVariable"),
    ]).annotate({ identifier: "invalidAttestationDocumentReason" }),
  );

export type InvalidAttestationDocumentReason =
  typeof InvalidAttestationDocumentReason.Type;

export const InvalidWorkloadIdentityConfigurationReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("unrenderableTemplate"),
      Literal("identifierTooLarge"),
      Literal("caseOnlyDuplicateTagKeys"),
      Literal("unsupportedTagKeyCharacters"),
    ]).annotate({ identifier: "invalidWorkloadIdentityConfigurationReason" }),
  );

export type InvalidWorkloadIdentityConfigurationReason =
  typeof InvalidWorkloadIdentityConfigurationReason.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "tagValueType" }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const ContextAssertionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(3072).annotate({ identifier: "contextAssertionType" }),
  ),
);

export type ContextAssertionType = typeof ContextAssertionType.Type;

export const AssumedRoleIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(193),
    schemaPattern_13.annotate({ identifier: "assumedRoleIdType" }),
  ),
);

export type AssumedRoleIdType = typeof AssumedRoleIdType.Type;

export const FederatedIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(193),
    schemaPattern_13.annotate({ identifier: "federatedIdType" }),
  ),
);

export type FederatedIdType = typeof FederatedIdType.Type;

export const ScopedSessionIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(193),
    schemaPattern_13.annotate({ identifier: "scopedSessionIdType" }),
  ),
);

export type ScopedSessionIdType = typeof ScopedSessionIdType.Type;

export const TransactionContextValueType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(128).annotate({
        identifier: "transactionContextValueType",
      }),
    ),
);

export type TransactionContextValueType =
  typeof TransactionContextValueType.Type;

export const GetCallerIdentityResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserId: optionalKey(Schema_String),
      Account: optionalKey(Schema_String),
      Arn: optionalKey(ArnType),
    }),
  ),
);

export type GetCallerIdentityResponse = typeof GetCallerIdentityResponse.Type;

export const GetTrustBundlesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProviderArn: ArnType,
  }),
);

export type GetTrustBundlesRequest = typeof GetTrustBundlesRequest.Type;

export const PolicyDescriptorType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      arn: optionalKey(ArnType),
    }).annotate({ identifier: "PolicyDescriptorType" }),
  ),
);

export type PolicyDescriptorType = typeof PolicyDescriptorType.Type;

export const OriginIdentity = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Subject: optionalKey(Schema_String.annotate({ format: "password" })),
      SubjectType: optionalKey(Schema_String.annotate({ format: "password" })),
      Issuer: optionalKey(Schema_String.annotate({ format: "password" })),
      FederatedProviderArn: optionalKey(ArnType),
    }).annotate({ identifier: "OriginIdentity" }),
  ),
);

export type OriginIdentity = typeof OriginIdentity.Type;

export const GetSessionTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DurationSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          isLessThanOrEqualTo(129600).annotate({
            expected: "a value less than or equal to 129600",
          }),
        ),
      ),
      SerialNumber: optionalKey(SerialNumberType),
      TokenCode: optionalKey(TokenCodeType),
      MinimumSessionTokenSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
    }),
  ),
);

export type GetSessionTokenRequest = typeof GetSessionTokenRequest.Type;

export const DecodeAuthorizationMessageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EncodedMessage: EncodedMessageType,
    }),
  );

export type DecodeAuthorizationMessageRequest =
  typeof DecodeAuthorizationMessageRequest.Type;

export const GetAccessKeyInfoRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessKeyId: AccessKeyIdType,
  }),
);

export type GetAccessKeyInfoRequest = typeof GetAccessKeyInfoRequest.Type;

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessKeyId: AccessKeyIdType,
    SecretAccessKey: Schema_String.annotate({ format: "password" }),
    SessionToken: Schema_String,
    Expiration: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "Credentials" }),
);

export type Credentials = typeof Credentials.Type;

export const GetCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateSigningRequest: CertificateSigningRequestType,
    MaxDurationSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
  }),
);

export type GetCertificateRequest = typeof GetCertificateRequest.Type;

export const GetScopedCredentialsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Policy: optionalKey(SessionPolicyDocumentType),
        DurationSeconds: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(129600).annotate({
              expected: "a value less than or equal to 129600",
            }),
          ),
        ),
        MinimumSessionTokenSize: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
        ScopedSessionDescription: optionalKey(ScopedSessionDescriptionType),
      }),
    ),
);

export type GetScopedCredentialsRequest =
  typeof GetScopedCredentialsRequest.Type;

export const GetTrustBundlesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TrustBundles: optionalKey(
        awsXmlList(Schema_Array(TrustBundleEntry), "member", true),
      ),
    }),
  ),
);

export type GetTrustBundlesResponse = typeof GetTrustBundlesResponse.Type;

export const IssueWorkloadIdentityContextRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityTemplateArn: optionalKey(WorkloadIdentityTemplateArnType),
      AttestationDocument: AttestationDocumentType,
      TargetRoleArn: optionalKey(ArnType),
      DurationSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      SessionDurationSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    }),
  );

export type IssueWorkloadIdentityContextRequest =
  typeof IssueWorkloadIdentityContextRequest.Type;

export const InvalidAttestationDocumentException =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        message: Schema_String,
        reason: InvalidAttestationDocumentReason,
      }),
      {
        message: "Message",
      },
    ),
  );

export type InvalidAttestationDocumentException =
  typeof InvalidAttestationDocumentException.Type;

export const InvalidWorkloadIdentityConfigurationException =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        message: Schema_String,
        reason: InvalidWorkloadIdentityConfigurationReason,
      }),
      {
        message: "Message",
      },
    ),
  );

export type InvalidWorkloadIdentityConfigurationException =
  typeof InvalidWorkloadIdentityConfigurationException.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKeyType,
    Value: TagValueType,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ProvidedContext = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ProviderArn: optionalKey(ArnType),
      ContextAssertion: optionalKey(ContextAssertionType),
    }).annotate({ identifier: "ProvidedContext" }),
  ),
);

export type ProvidedContext = typeof ProvidedContext.Type;

export const AssumedRoleUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssumedRoleId: AssumedRoleIdType,
    Arn: ArnType,
  }).annotate({ identifier: "AssumedRoleUser" }),
);

export type AssumedRoleUser = typeof AssumedRoleUser.Type;

export const FederatedUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FederatedUserId: FederatedIdType,
    Arn: ArnType,
  }).annotate({ identifier: "FederatedUser" }),
);

export type FederatedUser = typeof FederatedUser.Type;

export const ScopedSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScopedSessionId: ScopedSessionIdType,
    Arn: ArnType,
  }).annotate({ identifier: "ScopedSession" }),
);

export type ScopedSession = typeof ScopedSession.Type;

export const TransactionContextIdentityProviderMapType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, TransactionContextValueType).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "transactionContextIdentityProviderMapType",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type TransactionContextIdentityProviderMapType =
  typeof TransactionContextIdentityProviderMapType.Type;

export const AssumeRoleWithSAMLRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: ArnType,
    PrincipalArn: ArnType,
    SAMLAssertion: SAMLAssertionType,
    PolicyArns: optionalKey(
      awsXmlList(Schema_Array(PolicyDescriptorType), "member", true),
    ),
    Policy: optionalKey(SessionPolicyDocumentType),
    DurationSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(900).annotate({
          expected: "a value greater than or equal to 900",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    MinimumSessionTokenSize: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
  }),
);

export type AssumeRoleWithSAMLRequest = typeof AssumeRoleWithSAMLRequest.Type;

export const AssumeRoleWithWebIdentityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoleArn: ArnType,
      RoleSessionName: optionalKey(RoleSessionNameType),
      WebIdentityToken: ClientTokenType,
      ProviderId: optionalKey(UrlType),
      PolicyArns: optionalKey(
        awsXmlList(Schema_Array(PolicyDescriptorType), "member", true),
      ),
      Policy: optionalKey(SessionPolicyDocumentType),
      DurationSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      MinimumSessionTokenSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
    }),
  );

export type AssumeRoleWithWebIdentityRequest =
  typeof AssumeRoleWithWebIdentityRequest.Type;

export const AssumeRootRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetPrincipal: TargetPrincipalType,
    TaskPolicyArn: PolicyDescriptorType,
    DurationSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
    ),
    MinimumSessionTokenSize: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
  }),
);

export type AssumeRootRequest = typeof AssumeRootRequest.Type;

export const AssumeRootResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Credentials: optionalKey(Credentials),
      SourceIdentity: optionalKey(SourceIdentityType),
      SessionTokenUtilization: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  ),
);

export type AssumeRootResponse = typeof AssumeRootResponse.Type;

export const GetDelegatedAccessTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Credentials: optionalKey(Credentials),
        PackedPolicySize: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AssumedPrincipal: optionalKey(ArnType),
      }),
    ),
);

export type GetDelegatedAccessTokenResponse =
  typeof GetDelegatedAccessTokenResponse.Type;

export const GetSessionTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Credentials: optionalKey(Credentials),
      SessionTokenUtilization: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  ),
);

export type GetSessionTokenResponse = typeof GetSessionTokenResponse.Type;

export const GetFederationTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: UserNameType,
    Policy: optionalKey(SessionPolicyDocumentType),
    PolicyArns: optionalKey(
      awsXmlList(Schema_Array(PolicyDescriptorType), "member", true),
    ),
    DurationSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(900).annotate({
          expected: "a value greater than or equal to 900",
        }),
        isLessThanOrEqualTo(129600).annotate({
          expected: "a value less than or equal to 129600",
        }),
      ),
    ),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    MinimumSessionTokenSize: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
  }),
);

export type GetFederationTokenRequest = typeof GetFederationTokenRequest.Type;

export const GetWebIdentityTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Audience: awsXmlList(
      Schema_Array(WebIdentityTokenAudienceStringType).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      "member",
      true,
    ),
    DurationSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
    SigningAlgorithm: JwtAlgorithmType,
    Scope: optionalKey(WebIdentityTokenScopeType),
    SubjectMode: optionalKey(WebIdentityTokenSubjectModeType),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    TokenType: optionalKey(WebIdentityTokenTypeType),
  }),
);

export type GetWebIdentityTokenRequest = typeof GetWebIdentityTokenRequest.Type;

export const AssumeRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: ArnType,
    RoleSessionName: RoleSessionNameType,
    PolicyArns: optionalKey(
      awsXmlList(Schema_Array(PolicyDescriptorType), "member", true),
    ),
    Policy: optionalKey(UnrestrictedSessionPolicyDocumentType),
    DurationSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(900).annotate({
          expected: "a value greater than or equal to 900",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    TransitiveTagKeys: optionalKey(
      awsXmlList(
        Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    ExternalId: optionalKey(ExternalIdType),
    SerialNumber: optionalKey(SerialNumberType),
    TokenCode: optionalKey(TokenCodeType),
    SourceIdentity: optionalKey(SourceIdentityType),
    ProvidedContexts: optionalKey(
      awsXmlList(
        Schema_Array(ProvidedContext).check(isMinLength(1), isMaxLength(5)),
        "member",
        true,
      ),
    ),
    MinimumSessionTokenSize: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
  }),
);

export type AssumeRoleRequest = typeof AssumeRoleRequest.Type;

export const IssueWorkloadIdentityContextResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvidedContext: ProvidedContext,
      Subject: Schema_String,
      Audience: optionalKey(AssertionAudienceType),
      Expiration: optionalKey(Schema_String.annotate({ format: "date-time" })),
      SessionExpiration: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  );

export type IssueWorkloadIdentityContextResponse =
  typeof IssueWorkloadIdentityContextResponse.Type;

export const AssumeRoleResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Credentials: optionalKey(Credentials),
      AssumedRoleUser: optionalKey(AssumedRoleUser),
      PackedPolicySize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SourceIdentity: optionalKey(SourceIdentityType),
      SessionTokenUtilization: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  ),
);

export type AssumeRoleResponse = typeof AssumeRoleResponse.Type;

export const GetFederationTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Credentials: optionalKey(Credentials),
      FederatedUser: optionalKey(FederatedUser),
      PackedPolicySize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenUtilization: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  ),
);

export type GetFederationTokenResponse = typeof GetFederationTokenResponse.Type;

export const GetScopedCredentialsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Credentials: optionalKey(Credentials),
        SessionInfo: optionalKey(ScopedSession),
        SessionTokenUtilization: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        SessionTokenSize: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        ScopedPoliciesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        SourceIdentity: optionalKey(SourceIdentityType),
      }),
    ),
);

export type GetScopedCredentialsResponse =
  typeof GetScopedCredentialsResponse.Type;

export const TransactionContext = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IdentityProvider: optionalKey(
        awsXmlMap(
          TransactionContextIdentityProviderMapType,
          "key",
          "value",
          false,
          true,
        ),
      ),
    }).annotate({ identifier: "TransactionContext" }),
  ),
);

export type TransactionContext = typeof TransactionContext.Type;

export const TrustedIdentityPropagationContext =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        OriginIdentity: optionalKey(OriginIdentity),
        TransactionContext: optionalKey(TransactionContext),
      }).annotate({
        identifier: "TrustedIdentityPropagationContext",
        format: "password",
      }),
    ),
  );

export type TrustedIdentityPropagationContext =
  typeof TrustedIdentityPropagationContext.Type;

export const AssumeRoleWithSAMLResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Credentials: optionalKey(Credentials),
      AssumedRoleUser: optionalKey(AssumedRoleUser),
      PackedPolicySize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Subject: optionalKey(Schema_String),
      SubjectType: optionalKey(Schema_String),
      Issuer: optionalKey(Schema_String),
      Audience: optionalKey(Schema_String),
      NameQualifier: optionalKey(Schema_String),
      SourceIdentity: optionalKey(SourceIdentityType),
      SessionTokenUtilization: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TrustedIdentityPropagationContext: optionalKey(
        TrustedIdentityPropagationContext,
      ),
    }),
  ),
);

export type AssumeRoleWithSAMLResponse = typeof AssumeRoleWithSAMLResponse.Type;

export const AssumeRoleWithWebIdentityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Credentials: optionalKey(Credentials),
        SubjectFromWebIdentityToken: optionalKey(WebIdentitySubjectType),
        AssumedRoleUser: optionalKey(AssumedRoleUser),
        PackedPolicySize: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Provider: optionalKey(Schema_String),
        Audience: optionalKey(Schema_String),
        SourceIdentity: optionalKey(SourceIdentityType),
        SessionTokenUtilization: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        SessionTokenSize: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        TrustedIdentityPropagationContext: optionalKey(
          TrustedIdentityPropagationContext,
        ),
      }),
    ),
  );

export type AssumeRoleWithWebIdentityResponse =
  typeof AssumeRoleWithWebIdentityResponse.Type;
