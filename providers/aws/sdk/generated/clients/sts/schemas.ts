// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws/rest-xml-codecs";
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
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w]*$", "u")),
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

export const IDPCommunicationErrorException = ExpiredTokenException;

export type IDPCommunicationErrorException =
  typeof IDPCommunicationErrorException.Type;

export const IDPRejectedClaimException = ExpiredTokenException;

export type IDPRejectedClaimException = typeof IDPRejectedClaimException.Type;

export const InvalidIdentityTokenException = ExpiredTokenException;

export type InvalidIdentityTokenException =
  typeof InvalidIdentityTokenException.Type;

export const GetCallerIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
);

export type GetCallerIdentityRequest = typeof GetCallerIdentityRequest.Type;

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

export const SessionPolicyDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "sessionPolicyDocumentType" }),
  ),
);

export type SessionPolicyDocumentType = typeof SessionPolicyDocumentType.Type;

export const WebIdentitySubjectType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "webIdentitySubjectType",
    }),
  ),
);

export type WebIdentitySubjectType = typeof WebIdentitySubjectType.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0),
    Schema.isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "tagValueType" }),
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

export const AccessKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(16),
    Schema.isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "accessKeyIdType" }),
  ),
);

export type AccessKeyIdType = typeof AccessKeyIdType.Type;

export const AssumedRoleIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(193),
    schemaPattern_10.annotate({ identifier: "assumedRoleIdType" }),
  ),
);

export type AssumedRoleIdType = typeof AssumedRoleIdType.Type;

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

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessKeyId: AccessKeyIdType,
    SecretAccessKey: Schema.String.annotate({ format: "password" }),
    SessionToken: Schema.String,
    Expiration: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "Credentials" }),
);

export type Credentials = typeof Credentials.Type;

export const AssumedRoleUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssumedRoleId: AssumedRoleIdType,
    Arn: ArnType,
  }).annotate({ identifier: "AssumedRoleUser" }),
);

export type AssumedRoleUser = typeof AssumedRoleUser.Type;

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
