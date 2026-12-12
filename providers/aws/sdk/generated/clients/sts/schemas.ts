// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@:\\/-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\d]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@:-]*$", "u")),
);

export const ExpiredTokenException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ExpiredTokenException = typeof ExpiredTokenException.Type;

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
      Schema.Struct({
        DecodedMessage: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Account: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetAccessKeyInfoResponse = typeof GetAccessKeyInfoResponse.Type;

export const GetCallerIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
);

export type GetCallerIdentityRequest = typeof GetCallerIdentityRequest.Type;

export const GetDelegatedAccessTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TradeInToken: Schema.String.annotate({ format: "password" }),
    }),
);

export type GetDelegatedAccessTokenRequest =
  typeof GetDelegatedAccessTokenRequest.Type;

export const ExpiredTradeInTokenException = ExpiredTokenException;

export type ExpiredTradeInTokenException =
  typeof ExpiredTradeInTokenException.Type;

export const GetWebIdentityTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        WebIdentityToken: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        Expiration: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "arnType" }),
  ),
);

export type ArnType = typeof ArnType.Type;

export const RoleSessionNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "roleSessionNameType" }),
  ),
);

export type RoleSessionNameType = typeof RoleSessionNameType.Type;

export const UnrestrictedSessionPolicyDocumentType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1),
      schemaPattern_3.annotate({
        identifier: "unrestrictedSessionPolicyDocumentType",
      }),
    ),
  );

export type UnrestrictedSessionPolicyDocumentType =
  typeof UnrestrictedSessionPolicyDocumentType.Type;

export const TagKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "tagKeyType" }),
  ),
);

export type TagKeyType = typeof TagKeyType.Type;

export const ExternalIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(1224),
    schemaPattern_5.annotate({ identifier: "externalIdType" }),
  ),
);

export type ExternalIdType = typeof ExternalIdType.Type;

export const SerialNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(9),
    Schema.isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "serialNumberType" }),
  ),
);

export type SerialNumberType = typeof SerialNumberType.Type;

export const TokenCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(6),
    schemaPattern_7.annotate({ identifier: "tokenCodeType" }),
  ),
);

export type TokenCodeType = typeof TokenCodeType.Type;

export const SourceIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "sourceIdentityType" }),
  ),
);

export type SourceIdentityType = typeof SourceIdentityType.Type;

export const SAMLAssertionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(100000).annotate({
      identifier: "SAMLAssertionType",
    }),
  ),
);

export type SAMLAssertionType = typeof SAMLAssertionType.Type;

export const SessionPolicyDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "sessionPolicyDocumentType" }),
  ),
);

export type SessionPolicyDocumentType = typeof SessionPolicyDocumentType.Type;

export const ClientTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(20000).annotate({ identifier: "clientTokenType" }),
  ),
);

export type ClientTokenType = typeof ClientTokenType.Type;

export const UrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(2048).annotate({ identifier: "urlType" }),
  ),
);

export type UrlType = typeof UrlType.Type;

export const WebIdentitySubjectType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "webIdentitySubjectType",
    }),
  ),
);

export type WebIdentitySubjectType = typeof WebIdentitySubjectType.Type;

export const TargetPrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "TargetPrincipalType",
    }),
  ),
);

export type TargetPrincipalType = typeof TargetPrincipalType.Type;

export const EncodedMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(10240).annotate({
      identifier: "encodedMessageType",
    }),
  ),
);

export type EncodedMessageType = typeof EncodedMessageType.Type;

export const AccessKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(16),
    Schema.isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "accessKeyIdType" }),
  ),
);

export type AccessKeyIdType = typeof AccessKeyIdType.Type;

export const UserNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(32),
    schemaPattern_2.annotate({ identifier: "userNameType" }),
  ),
);

export type UserNameType = typeof UserNameType.Type;

export const WebIdentityTokenAudienceStringType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000).annotate({
        identifier: "webIdentityTokenAudienceStringType",
      }),
    ),
  );

export type WebIdentityTokenAudienceStringType =
  typeof WebIdentityTokenAudienceStringType.Type;

export const JwtAlgorithmType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(5).annotate({ identifier: "jwtAlgorithmType" }),
  ),
);

export type JwtAlgorithmType = typeof JwtAlgorithmType.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0),
    Schema.isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "tagValueType" }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const ContextAssertionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "contextAssertionType",
    }),
  ),
);

export type ContextAssertionType = typeof ContextAssertionType.Type;

export const AssumedRoleIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(193),
    schemaPattern_10.annotate({ identifier: "assumedRoleIdType" }),
  ),
);

export type AssumedRoleIdType = typeof AssumedRoleIdType.Type;

export const FederatedIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(193),
    schemaPattern_10.annotate({ identifier: "federatedIdType" }),
  ),
);

export type FederatedIdType = typeof FederatedIdType.Type;

export const GetCallerIdentityResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      UserId: Schema.optionalKey(Schema.String),
      Account: Schema.optionalKey(Schema.String),
      Arn: Schema.optionalKey(ArnType),
    }),
  ),
);

export type GetCallerIdentityResponse = typeof GetCallerIdentityResponse.Type;

export const PolicyDescriptorType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      arn: Schema.optionalKey(ArnType),
    }).annotate({ identifier: "PolicyDescriptorType" }),
  ),
);

export type PolicyDescriptorType = typeof PolicyDescriptorType.Type;

export const GetSessionTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DurationSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          Schema.isLessThanOrEqualTo(129600).annotate({
            expected: "a value less than or equal to 129600",
          }),
        ),
      ),
      SerialNumber: Schema.optionalKey(SerialNumberType),
      TokenCode: Schema.optionalKey(TokenCodeType),
      MinimumSessionTokenSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(4096).annotate({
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
    Schema.Struct({
      EncodedMessage: EncodedMessageType,
    }),
  );

export type DecodeAuthorizationMessageRequest =
  typeof DecodeAuthorizationMessageRequest.Type;

export const GetAccessKeyInfoRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessKeyId: AccessKeyIdType,
  }),
);

export type GetAccessKeyInfoRequest = typeof GetAccessKeyInfoRequest.Type;

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessKeyId: AccessKeyIdType,
    SecretAccessKey: Schema.String.annotate({ format: "password" }),
    SessionToken: Schema.String,
    Expiration: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "Credentials" }),
);

export type Credentials = typeof Credentials.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKeyType,
    Value: TagValueType,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ProvidedContext = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ProviderArn: Schema.optionalKey(ArnType),
      ContextAssertion: Schema.optionalKey(ContextAssertionType),
    }).annotate({ identifier: "ProvidedContext" }),
  ),
);

export type ProvidedContext = typeof ProvidedContext.Type;

export const AssumedRoleUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssumedRoleId: AssumedRoleIdType,
    Arn: ArnType,
  }).annotate({ identifier: "AssumedRoleUser" }),
);

export type AssumedRoleUser = typeof AssumedRoleUser.Type;

export const FederatedUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FederatedUserId: FederatedIdType,
    Arn: ArnType,
  }).annotate({ identifier: "FederatedUser" }),
);

export type FederatedUser = typeof FederatedUser.Type;

export const AssumeRoleWithSAMLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleArn: ArnType,
    PrincipalArn: ArnType,
    SAMLAssertion: SAMLAssertionType,
    PolicyArns: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyDescriptorType), "member", true),
    ),
    Policy: Schema.optionalKey(SessionPolicyDocumentType),
    DurationSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(900).annotate({
          expected: "a value greater than or equal to 900",
        }),
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    MinimumSessionTokenSize: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
  }),
);

export type AssumeRoleWithSAMLRequest = typeof AssumeRoleWithSAMLRequest.Type;

export const AssumeRoleWithWebIdentityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RoleArn: ArnType,
      RoleSessionName: RoleSessionNameType,
      WebIdentityToken: ClientTokenType,
      ProviderId: Schema.optionalKey(UrlType),
      PolicyArns: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyDescriptorType), "member", true),
      ),
      Policy: Schema.optionalKey(SessionPolicyDocumentType),
      DurationSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          Schema.isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      MinimumSessionTokenSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
    }),
  );

export type AssumeRoleWithWebIdentityRequest =
  typeof AssumeRoleWithWebIdentityRequest.Type;

export const AssumeRootRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetPrincipal: TargetPrincipalType,
    TaskPolicyArn: PolicyDescriptorType,
    DurationSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
    ),
    MinimumSessionTokenSize: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
  }),
);

export type AssumeRootRequest = typeof AssumeRootRequest.Type;

export const AssumeRootResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Credentials: Schema.optionalKey(Credentials),
      SourceIdentity: Schema.optionalKey(SourceIdentityType),
      SessionTokenUtilization: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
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
      Schema.Struct({
        Credentials: Schema.optionalKey(Credentials),
        PackedPolicySize: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        AssumedPrincipal: Schema.optionalKey(ArnType),
      }),
    ),
);

export type GetDelegatedAccessTokenResponse =
  typeof GetDelegatedAccessTokenResponse.Type;

export const GetSessionTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Credentials: Schema.optionalKey(Credentials),
      SessionTokenUtilization: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  ),
);

export type GetSessionTokenResponse = typeof GetSessionTokenResponse.Type;

export const GetFederationTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: UserNameType,
    Policy: Schema.optionalKey(SessionPolicyDocumentType),
    PolicyArns: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyDescriptorType), "member", true),
    ),
    DurationSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(900).annotate({
          expected: "a value greater than or equal to 900",
        }),
        Schema.isLessThanOrEqualTo(129600).annotate({
          expected: "a value less than or equal to 129600",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
        "member",
        true,
      ),
    ),
    MinimumSessionTokenSize: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
  }),
);

export type GetFederationTokenRequest = typeof GetFederationTokenRequest.Type;

export const GetWebIdentityTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Audience: awsXmlList(
      Schema.Array(WebIdentityTokenAudienceStringType).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(10),
      ),
      "member",
      true,
    ),
    DurationSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
    SigningAlgorithm: JwtAlgorithmType,
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
        "member",
        true,
      ),
    ),
  }),
);

export type GetWebIdentityTokenRequest = typeof GetWebIdentityTokenRequest.Type;

export const AssumeRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleArn: ArnType,
    RoleSessionName: RoleSessionNameType,
    PolicyArns: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyDescriptorType), "member", true),
    ),
    Policy: Schema.optionalKey(UnrestrictedSessionPolicyDocumentType),
    DurationSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(900).annotate({
          expected: "a value greater than or equal to 900",
        }),
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
        "member",
        true,
      ),
    ),
    TransitiveTagKeys: Schema.optionalKey(
      awsXmlList(
        Schema.Array(TagKeyType).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(50),
        ),
        "member",
        true,
      ),
    ),
    ExternalId: Schema.optionalKey(ExternalIdType),
    SerialNumber: Schema.optionalKey(SerialNumberType),
    TokenCode: Schema.optionalKey(TokenCodeType),
    SourceIdentity: Schema.optionalKey(SourceIdentityType),
    ProvidedContexts: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ProvidedContext).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(5),
        ),
        "member",
        true,
      ),
    ),
    MinimumSessionTokenSize: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
  }),
);

export type AssumeRoleRequest = typeof AssumeRoleRequest.Type;

export const AssumeRoleResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Credentials: Schema.optionalKey(Credentials),
      AssumedRoleUser: Schema.optionalKey(AssumedRoleUser),
      PackedPolicySize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SourceIdentity: Schema.optionalKey(SourceIdentityType),
      SessionTokenUtilization: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  ),
);

export type AssumeRoleResponse = typeof AssumeRoleResponse.Type;

export const AssumeRoleWithSAMLResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Credentials: Schema.optionalKey(Credentials),
      AssumedRoleUser: Schema.optionalKey(AssumedRoleUser),
      PackedPolicySize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Subject: Schema.optionalKey(Schema.String),
      SubjectType: Schema.optionalKey(Schema.String),
      Issuer: Schema.optionalKey(Schema.String),
      Audience: Schema.optionalKey(Schema.String),
      NameQualifier: Schema.optionalKey(Schema.String),
      SourceIdentity: Schema.optionalKey(SourceIdentityType),
      SessionTokenUtilization: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  ),
);

export type AssumeRoleWithSAMLResponse = typeof AssumeRoleWithSAMLResponse.Type;

export const AssumeRoleWithWebIdentityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Credentials: Schema.optionalKey(Credentials),
        SubjectFromWebIdentityToken: Schema.optionalKey(WebIdentitySubjectType),
        AssumedRoleUser: Schema.optionalKey(AssumedRoleUser),
        PackedPolicySize: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Provider: Schema.optionalKey(Schema.String),
        Audience: Schema.optionalKey(Schema.String),
        SourceIdentity: Schema.optionalKey(SourceIdentityType),
        SessionTokenUtilization: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        SessionTokenSize: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }),
    ),
  );

export type AssumeRoleWithWebIdentityResponse =
  typeof AssumeRoleWithWebIdentityResponse.Type;

export const GetFederationTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Credentials: Schema.optionalKey(Credentials),
      FederatedUser: Schema.optionalKey(FederatedUser),
      PackedPolicySize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenUtilization: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SessionTokenSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  ),
);

export type GetFederationTokenResponse = typeof GetFederationTokenResponse.Type;
