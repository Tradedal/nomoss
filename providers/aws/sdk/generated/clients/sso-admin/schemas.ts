// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:iam::aws:policy((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/([A-Za-z0-9\\.,\\+=@_-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9&$@#\\\\\\/%?=~\\-_'\"|!:,.;*+\\[\\] \\(\\)\\{\\}]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:sso::(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}|:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:sso::((:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})|(:permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16})|(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16})|(\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}))$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(http|https):\\/\\/.*$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[^:=\\-\\.\\s][0-9a-zA-Z_:\\-\\.]+$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:kms:([a-z]{2,}(-[a-z0-9]+)+){1}:[0-9]{12}:key\\/(mrk-[a-f0-9]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^http(s)?:\\/\\/[-a-zA-Z0-9+&@#\\/%?=~_|!:,.;]*[-a-zA-Z0-9+&bb@#\\/%?=~_|]$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]+$", "u"),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/[-a-zA-Z0-9+&@\\/%=~_|!:,.;]*[-a-zA-Z0-9+&@\\/%=~_|]$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\p{L}+(?:(\\.|_)\\p{L}+){0,2}$", "u"),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\p{L}+(?:\\.\\p{L}+){0,2}$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      '^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@\\[\\]\\{\\}\\$\\\\"]*$',
      "u",
    ),
  ),
);

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
    }),
);

export type ServiceQuotaExceededException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ConflictException = ServiceQuotaExceededException;

export type ConflictException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InternalServerException = ServiceQuotaExceededException;

export type InternalServerException = {
  readonly Message?: typeof Schema.String.Type;
};

export const GetApplicationAssignmentConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssignmentRequired: Schema.Boolean.annotate({ default: true }),
    }),
  );

export type GetApplicationAssignmentConfigurationResponse = {
  readonly AssignmentRequired: typeof Schema.Boolean.Type;
};

export const InstanceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(1224).annotate({
      expected: "a string with at most 1224 code points",
    }),
    schemaPattern.annotate({ identifier: "InstanceArn" }),
  ),
);

export type InstanceArn = typeof Schema.String.Type;

export const RegionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_2.annotate({ identifier: "RegionName" }),
  ),
);

export type RegionName = typeof Schema.String.Type;

export const RegionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("ADDING"),
    Schema.Literal("REMOVING"),
  ]).annotate({ identifier: "RegionStatus" }),
);

export type RegionStatus = "ACTIVE" | "ADDING" | "REMOVING";

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("KMS_InvalidKeyUsageException"),
    Schema.Literal("KMS_InvalidStateException"),
    Schema.Literal("KMS_DisabledException"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason =
  | "KMS_InvalidKeyUsageException"
  | "KMS_InvalidStateException"
  | "KMS_DisabledException";

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("KMS_AccessDeniedException").annotate({
      identifier: "AccessDeniedExceptionReason",
    }),
);

export type AccessDeniedExceptionReason = "KMS_AccessDeniedException";

export const ThrottlingExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("KMS_ThrottlingException").annotate({
    identifier: "ThrottlingExceptionReason",
  }),
);

export type ThrottlingExceptionReason = "KMS_ThrottlingException";

export const PermissionSetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(1224).annotate({
      expected: "a string with at most 1224 code points",
    }),
    schemaPattern_3.annotate({ identifier: "PermissionSetArn" }),
  ),
);

export type PermissionSetArn = typeof Schema.String.Type;

export const ResourceNotFoundExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("KMS_NotFoundException").annotate({
      identifier: "ResourceNotFoundExceptionReason",
    }),
);

export type ResourceNotFoundExceptionReason = "KMS_NotFoundException";

export const ManagedPolicyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ManagedPolicyArn" }),
  ),
);

export type ManagedPolicyArn = typeof Schema.String.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_5.annotate({ identifier: "TargetId" }),
  ),
);

export type TargetId = typeof Schema.String.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("AWS_ACCOUNT").annotate({ identifier: "TargetType" }),
);

export type TargetType = "AWS_ACCOUNT";

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("USER"), Schema.Literal("GROUP")]).annotate({
    identifier: "PrincipalType",
  }),
);

export type PrincipalType = "USER" | "GROUP";

export const PrincipalId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(47).annotate({
      expected: "a string with at most 47 code points",
    }),
    schemaPattern_6.annotate({ identifier: "PrincipalId" }),
  ),
);

export type PrincipalId = typeof Schema.String.Type;

export const ApplicationProviderArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(1224).annotate({
      expected: "a string with at most 1224 code points",
    }),
    schemaPattern_7.annotate({ identifier: "ApplicationProviderArn" }),
  ),
);

export type ApplicationProviderArn = typeof Schema.String.Type;

export const ApplicationNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_8.annotate({ identifier: "ApplicationNameType" }),
  ),
);

export type ApplicationNameType = typeof Schema.String.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "Description",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type Description = typeof Schema.String.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = "ENABLED" | "DISABLED";

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_9.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof Schema.String.Type;

export const ApplicationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(1224).annotate({
      expected: "a string with at most 1224 code points",
    }),
    schemaPattern_10.annotate({ identifier: "ApplicationArn" }),
  ),
);

export type ApplicationArn = typeof Schema.String.Type;

export const NameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_11.annotate({ identifier: "NameType" }),
  ),
);

export type NameType = typeof Schema.String.Type;

export const PermissionSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_11.annotate({ identifier: "PermissionSetName" }),
  ),
);

export type PermissionSetName = typeof Schema.String.Type;

export const PermissionSetDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(700).annotate({
      expected: "a string with at most 700 code points",
    }),
    schemaPattern_12.annotate({ identifier: "PermissionSetDescription" }),
  ),
);

export type PermissionSetDescription = typeof Schema.String.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_13.annotate({ identifier: "Duration" }),
  ),
);

export type Duration = typeof Schema.String.Type;

export const RelayState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(240).annotate({
      expected: "a string with at most 240 code points",
    }),
    schemaPattern_14.annotate({ identifier: "RelayState" }),
  ),
);

export type RelayState = typeof Schema.String.Type;

export const TrustedTokenIssuerName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_11.annotate({ identifier: "TrustedTokenIssuerName" }),
  ),
);

export type TrustedTokenIssuerName = typeof Schema.String.Type;

export const TrustedTokenIssuerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("OIDC_JWT").annotate({ identifier: "TrustedTokenIssuerType" }),
);

export type TrustedTokenIssuerType = "OIDC_JWT";

export const TrustedTokenIssuerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(1224).annotate({
      expected: "a string with at most 1224 code points",
    }),
    schemaPattern_15.annotate({ identifier: "TrustedTokenIssuerArn" }),
  ),
);

export type TrustedTokenIssuerArn = typeof Schema.String.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_16.annotate({ identifier: "Scope" })),
);

export type Scope = typeof Schema.String.Type;

export const AuthenticationMethodType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("IAM").annotate({ identifier: "AuthenticationMethodType" }),
);

export type AuthenticationMethodType = "IAM";

export const GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("authorization_code"),
    Schema.Literal("refresh_token"),
    Schema.Literal("urn:ietf:params:oauth:grant-type:jwt-bearer"),
    Schema.Literal("urn:ietf:params:oauth:grant-type:token-exchange"),
  ]).annotate({ identifier: "GrantType" }),
);

export type GrantType =
  | "authorization_code"
  | "refresh_token"
  | "urn:ietf:params:oauth:grant-type:jwt-bearer"
  | "urn:ietf:params:oauth:grant-type:token-exchange";

export const UUId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_17.annotate({ identifier: "UUId" }),
  ),
);

export type UUId = typeof Schema.String.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_5.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema.String.Type;

export const FederationProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("SAML"), Schema.Literal("OAUTH")]).annotate({
    identifier: "FederationProtocol",
  }),
);

export type FederationProtocol = "SAML" | "OAUTH";

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_18.annotate({ identifier: "Id" }),
  ),
);

export type Id = typeof Schema.String.Type;

export const InstanceIdentityStoreArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(62).annotate({
      expected: "a string with at least 62 code points",
    }),
    Schema.isMaxCodePoints(93).annotate({
      expected: "a string with at most 93 code points",
    }),
    schemaPattern_19.annotate({ identifier: "InstanceIdentityStoreArn" }),
  ),
);

export type InstanceIdentityStoreArn = typeof Schema.String.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("ACTIVE"),
  ]).annotate({ identifier: "InstanceStatus" }),
);

export type InstanceStatus =
  | "CREATE_IN_PROGRESS"
  | "CREATE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "ACTIVE";

export const Reason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_20.annotate({ identifier: "Reason" })),
);

export type Reason = typeof Schema.String.Type;

export const InstanceAccessControlAttributeConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("CREATION_IN_PROGRESS"),
      Schema.Literal("CREATION_FAILED"),
    ]).annotate({
      identifier: "InstanceAccessControlAttributeConfigurationStatus",
    }),
  );

export type InstanceAccessControlAttributeConfigurationStatus =
  | "ENABLED"
  | "CREATION_IN_PROGRESS"
  | "CREATION_FAILED";

export const ScopeTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_21.annotate({ identifier: "ScopeTarget" }),
  ),
);

export type ScopeTarget = typeof Schema.String.Type;

export const UserBackgroundSessionApplicationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "UserBackgroundSessionApplicationStatus" }),
  );

export type UserBackgroundSessionApplicationStatus = "ENABLED" | "DISABLED";

export const PermissionSetPolicyDocument = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(32768).annotate({
        expected: "a string with at most 32768 code points",
      }),
      schemaPattern_22.annotate({ identifier: "PermissionSetPolicyDocument" }),
    ),
);

export type PermissionSetPolicyDocument = typeof Schema.String.Type;

export const Token = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_23.annotate({ identifier: "Token" }),
  ),
);

export type Token = typeof Schema.String.Type;

export const ProvisioningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LATEST_PERMISSION_SET_PROVISIONED"),
    Schema.Literal("LATEST_PERMISSION_SET_NOT_PROVISIONED"),
  ]).annotate({ identifier: "ProvisioningStatus" }),
);

export type ProvisioningStatus =
  | "LATEST_PERMISSION_SET_PROVISIONED"
  | "LATEST_PERMISSION_SET_NOT_PROVISIONED";

export const RegionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CURRENT_REGION"),
    Schema.Literal("ALL_REGIONS"),
  ]).annotate({ identifier: "RegionScope" }),
);

export type RegionScope = "CURRENT_REGION" | "ALL_REGIONS";

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_24.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof Schema.String.Type;

export const ProvisionTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS_ACCOUNT"),
    Schema.Literal("ALL_PROVISIONED_ACCOUNTS"),
  ]).annotate({ identifier: "ProvisionTargetType" }),
);

export type ProvisionTargetType = "AWS_ACCOUNT" | "ALL_PROVISIONED_ACCOUNTS";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_25.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema.String.Type;

export const ManagedPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_11.annotate({ identifier: "ManagedPolicyName" }),
  ),
);

export type ManagedPolicyName = typeof Schema.String.Type;

export const ManagedPolicyPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_26.annotate({ identifier: "ManagedPolicyPath" }),
  ),
);

export type ManagedPolicyPath = typeof Schema.String.Type;

export const StatusValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("FAILED"),
    Schema.Literal("SUCCEEDED"),
  ]).annotate({ identifier: "StatusValues" }),
);

export type StatusValues = "IN_PROGRESS" | "FAILED" | "SUCCEEDED";

export const ApplicationVisibility: Schema.Codec<ApplicationVisibility> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "ApplicationVisibility", default: "ENABLED" }),
  );

export type ApplicationVisibility = "ENABLED" | "DISABLED";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_25.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema.String.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "Name",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type Name = typeof Schema.String.Type;

export const IconUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(768).annotate({
      expected: "a string with at most 768 code points",
    }),
    schemaPattern_27.annotate({ identifier: "IconUrl" }),
  ),
);

export type IconUrl = typeof Schema.String.Type;

export const KmsKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS_OWNED_KMS_KEY"),
    Schema.Literal("CUSTOMER_MANAGED_KEY"),
  ]).annotate({ identifier: "KmsKeyType" }),
);

export type KmsKeyType = "AWS_OWNED_KMS_KEY" | "CUSTOMER_MANAGED_KEY";

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_29.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof Schema.String.Type;

export const KmsKeyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("UPDATING"),
    Schema.Literal("ENABLED"),
    Schema.Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "KmsKeyStatus" }),
);

export type KmsKeyStatus = "UPDATING" | "ENABLED" | "UPDATE_FAILED";

export const IamAuthenticationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActorPolicy: Schema.Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "IamAuthenticationMethod" }),
);

export type IamAuthenticationMethod = {
  readonly ActorPolicy: typeof Schema.Json.Type;
};

export const AuthorizationCodeGrant = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RedirectUris: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "AuthorizationCodeGrant" }),
);

export type AuthorizationCodeGrant = {
  readonly RedirectUris?: ReadonlyArray<typeof Schema.String.Type>;
};

export const RefreshTokenGrant = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RefreshTokenGrant" }),
);

export type RefreshTokenGrant = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const TokenExchangeGrant = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "TokenExchangeGrant" }),
);

export type TokenExchangeGrant = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const SignInOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IDENTITY_CENTER"),
    Schema.Literal("APPLICATION"),
  ]).annotate({ identifier: "SignInOrigin" }),
);

export type SignInOrigin = "IDENTITY_CENTER" | "APPLICATION";

export const ApplicationUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_30.annotate({ identifier: "ApplicationUrl" }),
  ),
);

export type ApplicationUrl = typeof Schema.String.Type;

export const AccessControlAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_31.annotate({ identifier: "AccessControlAttributeKey" }),
  ),
);

export type AccessControlAttributeKey = typeof Schema.String.Type;

export const TrustedTokenIssuerUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_32.annotate({ identifier: "TrustedTokenIssuerUrl" }),
  ),
);

export type TrustedTokenIssuerUrl = typeof Schema.String.Type;

export const ClaimAttributePath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_33.annotate({ identifier: "ClaimAttributePath" }),
  ),
);

export type ClaimAttributePath = typeof Schema.String.Type;

export const JMESPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_34.annotate({ identifier: "JMESPath" }),
  ),
);

export type JMESPath = typeof Schema.String.Type;

export const JwksRetrievalOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("OPEN_ID_DISCOVERY").annotate({
    identifier: "JwksRetrievalOption",
  }),
);

export type JwksRetrievalOption = "OPEN_ID_DISCOVERY";

export const AccessControlAttributeValueSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_35.annotate({
        identifier: "AccessControlAttributeValueSource",
      }),
    ),
  );

export type AccessControlAttributeValueSource = typeof Schema.String.Type;

export const TokenIssuerAudience = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "TokenIssuerAudience",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type TokenIssuerAudience = typeof Schema.String.Type;

export const CreateInstanceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: Schema.optionalKey(InstanceArn),
  }),
);

export type CreateInstanceResponse = {
  readonly InstanceArn?: InstanceArn;
};

export const DeleteInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: InstanceArn,
  }),
);

export type DeleteInstanceRequest = {
  readonly InstanceArn: InstanceArn;
};

export const DeleteInstanceAccessControlAttributeConfigurationRequest =
  DeleteInstanceRequest;

export type DeleteInstanceAccessControlAttributeConfigurationRequest = {
  readonly InstanceArn: InstanceArn;
};

export const DescribeInstanceRequest = DeleteInstanceRequest;

export type DescribeInstanceRequest = {
  readonly InstanceArn: InstanceArn;
};

export const DescribeInstanceAccessControlAttributeConfigurationRequest =
  DeleteInstanceRequest;

export type DescribeInstanceAccessControlAttributeConfigurationRequest = {
  readonly InstanceArn: InstanceArn;
};

export const AddRegionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: InstanceArn,
    RegionName: RegionName,
  }),
);

export type AddRegionRequest = {
  readonly InstanceArn: InstanceArn;
  readonly RegionName: RegionName;
};

export const DescribeRegionRequest = AddRegionRequest;

export type DescribeRegionRequest = {
  readonly InstanceArn: InstanceArn;
  readonly RegionName: RegionName;
};

export const RemoveRegionRequest = AddRegionRequest;

export type RemoveRegionRequest = {
  readonly InstanceArn: InstanceArn;
  readonly RegionName: RegionName;
};

export const AddRegionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: Schema.optionalKey(RegionStatus),
  }),
);

export type AddRegionResponse = {
  readonly Status?: RegionStatus;
};

export const DescribeRegionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.optionalKey(RegionName),
    Status: Schema.optionalKey(RegionStatus),
    AddedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    IsPrimaryRegion: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type DescribeRegionResponse = {
  readonly RegionName?: RegionName;
  readonly Status?: RegionStatus;
  readonly AddedDate?: typeof Schema.Number.Type;
  readonly IsPrimaryRegion?: typeof Schema.Boolean.Type;
};

export const RemoveRegionResponse = AddRegionResponse;

export type RemoveRegionResponse = {
  readonly Status?: RegionStatus;
};

export const RegionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.optionalKey(RegionName),
    Status: Schema.optionalKey(RegionStatus),
    AddedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    IsPrimaryRegion: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "RegionMetadata" }),
);

export type RegionMetadata = {
  readonly RegionName?: RegionName;
  readonly Status?: RegionStatus;
  readonly AddedDate?: typeof Schema.Number.Type;
  readonly IsPrimaryRegion?: typeof Schema.Boolean.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    Reason: Schema.optionalKey(ValidationExceptionReason),
  }),
);

export type ValidationException = {
  readonly Message?: typeof Schema.String.Type;
  readonly Reason?: ValidationExceptionReason;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    Reason: Schema.optionalKey(AccessDeniedExceptionReason),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema.String.Type;
  readonly Reason?: AccessDeniedExceptionReason;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    Reason: Schema.optionalKey(ThrottlingExceptionReason),
  }),
);

export type ThrottlingException = {
  readonly Message?: typeof Schema.String.Type;
  readonly Reason?: ThrottlingExceptionReason;
};

export const DeleteInlinePolicyFromPermissionSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PermissionSetArn: PermissionSetArn,
    }),
  );

export type DeleteInlinePolicyFromPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
};

export const DeletePermissionSetRequest =
  DeleteInlinePolicyFromPermissionSetRequest;

export type DeletePermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
};

export const DeletePermissionsBoundaryFromPermissionSetRequest =
  DeleteInlinePolicyFromPermissionSetRequest;

export type DeletePermissionsBoundaryFromPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
};

export const DescribePermissionSetRequest =
  DeleteInlinePolicyFromPermissionSetRequest;

export type DescribePermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
};

export const GetInlinePolicyForPermissionSetRequest =
  DeleteInlinePolicyFromPermissionSetRequest;

export type GetInlinePolicyForPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
};

export const GetPermissionsBoundaryForPermissionSetRequest =
  DeleteInlinePolicyFromPermissionSetRequest;

export type GetPermissionsBoundaryForPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    Reason: Schema.optionalKey(ResourceNotFoundExceptionReason),
  }),
);

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
  readonly Reason?: ResourceNotFoundExceptionReason;
};

export const AttachManagedPolicyToPermissionSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PermissionSetArn: PermissionSetArn,
      ManagedPolicyArn: ManagedPolicyArn,
    }),
  );

export type AttachManagedPolicyToPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly ManagedPolicyArn: ManagedPolicyArn;
};

export const DetachManagedPolicyFromPermissionSetRequest =
  AttachManagedPolicyToPermissionSetRequest;

export type DetachManagedPolicyFromPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly ManagedPolicyArn: ManagedPolicyArn;
};

export const CreateAccountAssignmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      TargetId: TargetId,
      TargetType: TargetType,
      PermissionSetArn: PermissionSetArn,
      PrincipalType: PrincipalType,
      PrincipalId: PrincipalId,
    }),
);

export type CreateAccountAssignmentRequest = {
  readonly InstanceArn: InstanceArn;
  readonly TargetId: TargetId;
  readonly TargetType: TargetType;
  readonly PermissionSetArn: PermissionSetArn;
  readonly PrincipalType: PrincipalType;
  readonly PrincipalId: PrincipalId;
};

export const DeleteAccountAssignmentRequest = CreateAccountAssignmentRequest;

export type DeleteAccountAssignmentRequest = {
  readonly InstanceArn: InstanceArn;
  readonly TargetId: TargetId;
  readonly TargetType: TargetType;
  readonly PermissionSetArn: PermissionSetArn;
  readonly PrincipalType: PrincipalType;
  readonly PrincipalId: PrincipalId;
};

export const DescribeApplicationProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationProviderArn: ApplicationProviderArn,
    }),
  );

export type DescribeApplicationProviderRequest = {
  readonly ApplicationProviderArn: ApplicationProviderArn;
};

export const ResourceServerScopeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LongDescription: Schema.optionalKey(Description),
    DetailedTitle: Schema.optionalKey(Description),
  }).annotate({ identifier: "ResourceServerScopeDetails" }),
);

export type ResourceServerScopeDetails = {
  readonly LongDescription?: Description;
  readonly DetailedTitle?: Description;
};

export const CreateApplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplicationArn: Schema.optionalKey(ApplicationArn),
    InstanceArn: Schema.optionalKey(InstanceArn),
    IdentityStoreArn: Schema.optionalKey(Schema.String),
  }),
);

export type CreateApplicationResponse = {
  readonly ApplicationArn?: ApplicationArn;
  readonly InstanceArn?: InstanceArn;
  readonly IdentityStoreArn?: typeof Schema.String.Type;
};

export const CreateApplicationAssignmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
      PrincipalId: PrincipalId,
      PrincipalType: PrincipalType,
    }),
  );

export type CreateApplicationAssignmentRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly PrincipalId: PrincipalId;
  readonly PrincipalType: PrincipalType;
};

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplicationArn: ApplicationArn,
  }),
);

export type DeleteApplicationRequest = {
  readonly ApplicationArn: ApplicationArn;
};

export const DeleteApplicationAssignmentRequest =
  CreateApplicationAssignmentRequest;

export type DeleteApplicationAssignmentRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly PrincipalId: PrincipalId;
  readonly PrincipalType: PrincipalType;
};

export const DescribeApplicationRequest = DeleteApplicationRequest;

export type DescribeApplicationRequest = {
  readonly ApplicationArn: ApplicationArn;
};

export const DescribeApplicationAssignmentRequest =
  CreateApplicationAssignmentRequest;

export type DescribeApplicationAssignmentRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly PrincipalId: PrincipalId;
  readonly PrincipalType: PrincipalType;
};

export const DescribeApplicationAssignmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PrincipalType: Schema.optionalKey(PrincipalType),
      PrincipalId: Schema.optionalKey(PrincipalId),
      ApplicationArn: Schema.optionalKey(ApplicationArn),
    }),
  );

export type DescribeApplicationAssignmentResponse = {
  readonly PrincipalType?: PrincipalType;
  readonly PrincipalId?: PrincipalId;
  readonly ApplicationArn?: ApplicationArn;
};

export const GetApplicationAssignmentConfigurationRequest =
  DeleteApplicationRequest;

export type GetApplicationAssignmentConfigurationRequest = {
  readonly ApplicationArn: ApplicationArn;
};

export const GetApplicationSessionConfigurationRequest =
  DeleteApplicationRequest;

export type GetApplicationSessionConfigurationRequest = {
  readonly ApplicationArn: ApplicationArn;
};

export const PutApplicationAssignmentConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
      AssignmentRequired: Schema.Boolean.annotate({ default: true }),
    }),
  );

export type PutApplicationAssignmentConfigurationRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly AssignmentRequired: typeof Schema.Boolean.Type;
};

export const ApplicationAssignment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplicationArn: ApplicationArn,
    PrincipalId: PrincipalId,
    PrincipalType: PrincipalType,
  }).annotate({ identifier: "ApplicationAssignment" }),
);

export type ApplicationAssignment = {
  readonly ApplicationArn: ApplicationArn;
  readonly PrincipalId: PrincipalId;
  readonly PrincipalType: PrincipalType;
};

export const ListApplicationAssignmentsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: Schema.optionalKey(ApplicationArn),
    }).annotate({ identifier: "ListApplicationAssignmentsFilter" }),
  );

export type ListApplicationAssignmentsFilter = {
  readonly ApplicationArn?: ApplicationArn;
};

export const ApplicationAssignmentForPrincipal =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: Schema.optionalKey(ApplicationArn),
      PrincipalId: Schema.optionalKey(PrincipalId),
      PrincipalType: Schema.optionalKey(PrincipalType),
    }).annotate({ identifier: "ApplicationAssignmentForPrincipal" }),
  );

export type ApplicationAssignmentForPrincipal = {
  readonly ApplicationArn?: ApplicationArn;
  readonly PrincipalId?: PrincipalId;
  readonly PrincipalType?: PrincipalType;
};

export const UpdatePermissionSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: InstanceArn,
    PermissionSetArn: PermissionSetArn,
    Description: Schema.optionalKey(PermissionSetDescription),
    SessionDuration: Schema.optionalKey(Duration),
    RelayState: Schema.optionalKey(RelayState),
  }),
);

export type UpdatePermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly Description?: PermissionSetDescription;
  readonly SessionDuration?: Duration;
  readonly RelayState?: RelayState;
};

export const PermissionSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(PermissionSetName),
    PermissionSetArn: Schema.optionalKey(PermissionSetArn),
    Description: Schema.optionalKey(PermissionSetDescription),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    SessionDuration: Schema.optionalKey(Duration),
    RelayState: Schema.optionalKey(RelayState),
  }).annotate({ identifier: "PermissionSet" }),
);

export type PermissionSet = {
  readonly Name?: PermissionSetName;
  readonly PermissionSetArn?: PermissionSetArn;
  readonly Description?: PermissionSetDescription;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly SessionDuration?: Duration;
  readonly RelayState?: RelayState;
};

export const CreateTrustedTokenIssuerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrustedTokenIssuerArn: Schema.optionalKey(TrustedTokenIssuerArn),
    }),
  );

export type CreateTrustedTokenIssuerResponse = {
  readonly TrustedTokenIssuerArn?: TrustedTokenIssuerArn;
};

export const DeleteTrustedTokenIssuerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrustedTokenIssuerArn: TrustedTokenIssuerArn,
    }),
);

export type DeleteTrustedTokenIssuerRequest = {
  readonly TrustedTokenIssuerArn: TrustedTokenIssuerArn;
};

export const DescribeTrustedTokenIssuerRequest =
  DeleteTrustedTokenIssuerRequest;

export type DescribeTrustedTokenIssuerRequest = {
  readonly TrustedTokenIssuerArn: TrustedTokenIssuerArn;
};

export const TrustedTokenIssuerMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrustedTokenIssuerArn: Schema.optionalKey(TrustedTokenIssuerArn),
    Name: Schema.optionalKey(TrustedTokenIssuerName),
    TrustedTokenIssuerType: Schema.optionalKey(TrustedTokenIssuerType),
  }).annotate({ identifier: "TrustedTokenIssuerMetadata" }),
);

export type TrustedTokenIssuerMetadata = {
  readonly TrustedTokenIssuerArn?: TrustedTokenIssuerArn;
  readonly Name?: TrustedTokenIssuerName;
  readonly TrustedTokenIssuerType?: TrustedTokenIssuerType;
};

export const DeleteApplicationAccessScopeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
      Scope: Scope,
    }),
  );

export type DeleteApplicationAccessScopeRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly Scope: Scope;
};

export const GetApplicationAccessScopeRequest =
  DeleteApplicationAccessScopeRequest;

export type GetApplicationAccessScopeRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly Scope: Scope;
};

export const DeleteApplicationAuthenticationMethodRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
      AuthenticationMethodType: AuthenticationMethodType,
    }),
  );

export type DeleteApplicationAuthenticationMethodRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly AuthenticationMethodType: AuthenticationMethodType;
};

export const GetApplicationAuthenticationMethodRequest =
  DeleteApplicationAuthenticationMethodRequest;

export type GetApplicationAuthenticationMethodRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly AuthenticationMethodType: AuthenticationMethodType;
};

export const DeleteApplicationGrantRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
      GrantType: GrantType,
    }),
);

export type DeleteApplicationGrantRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly GrantType: GrantType;
};

export const GetApplicationGrantRequest = DeleteApplicationGrantRequest;

export type GetApplicationGrantRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly GrantType: GrantType;
};

export const DescribeAccountAssignmentCreationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      AccountAssignmentCreationRequestId: UUId,
    }),
  );

export type DescribeAccountAssignmentCreationStatusRequest = {
  readonly InstanceArn: InstanceArn;
  readonly AccountAssignmentCreationRequestId: UUId;
};

export const DescribeAccountAssignmentDeletionStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      AccountAssignmentDeletionRequestId: UUId,
    }),
  );

export type DescribeAccountAssignmentDeletionStatusRequest = {
  readonly InstanceArn: InstanceArn;
  readonly AccountAssignmentDeletionRequestId: UUId;
};

export const DescribePermissionSetProvisioningStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      ProvisionPermissionSetRequestId: UUId,
    }),
  );

export type DescribePermissionSetProvisioningStatusRequest = {
  readonly InstanceArn: InstanceArn;
  readonly ProvisionPermissionSetRequestId: UUId;
};

export const AccountAssignment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(AccountId),
    PermissionSetArn: Schema.optionalKey(PermissionSetArn),
    PrincipalType: Schema.optionalKey(PrincipalType),
    PrincipalId: Schema.optionalKey(PrincipalId),
  }).annotate({ identifier: "AccountAssignment" }),
);

export type AccountAssignment = {
  readonly AccountId?: AccountId;
  readonly PermissionSetArn?: PermissionSetArn;
  readonly PrincipalType?: PrincipalType;
  readonly PrincipalId?: PrincipalId;
};

export const ListAccountAssignmentsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.optionalKey(AccountId),
    }).annotate({ identifier: "ListAccountAssignmentsFilter" }),
);

export type ListAccountAssignmentsFilter = {
  readonly AccountId?: AccountId;
};

export const AccountAssignmentForPrincipal = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.optionalKey(AccountId),
      PermissionSetArn: Schema.optionalKey(PermissionSetArn),
      PrincipalId: Schema.optionalKey(PrincipalId),
      PrincipalType: Schema.optionalKey(PrincipalType),
    }).annotate({ identifier: "AccountAssignmentForPrincipal" }),
);

export type AccountAssignmentForPrincipal = {
  readonly AccountId?: AccountId;
  readonly PermissionSetArn?: PermissionSetArn;
  readonly PrincipalId?: PrincipalId;
  readonly PrincipalType?: PrincipalType;
};

export const ListApplicationsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplicationAccount: Schema.optionalKey(AccountId),
    ApplicationProvider: Schema.optionalKey(ApplicationProviderArn),
  }).annotate({ identifier: "ListApplicationsFilter" }),
);

export type ListApplicationsFilter = {
  readonly ApplicationAccount?: AccountId;
  readonly ApplicationProvider?: ApplicationProviderArn;
};

export const GetApplicationAccessScopeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Scope: Scope,
      AuthorizedTargets: Schema.optionalKey(
        Schema.Array(ScopeTarget).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
    }),
  );

export type GetApplicationAccessScopeResponse = {
  readonly Scope: Scope;
  readonly AuthorizedTargets?: ReadonlyArray<ScopeTarget>;
};

export const PutApplicationAccessScopeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Scope: Scope,
      AuthorizedTargets: Schema.optionalKey(
        Schema.Array(ScopeTarget).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      ApplicationArn: ApplicationArn,
    }),
  );

export type PutApplicationAccessScopeRequest = {
  readonly Scope: Scope;
  readonly AuthorizedTargets?: ReadonlyArray<ScopeTarget>;
  readonly ApplicationArn: ApplicationArn;
};

export const ScopeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Scope: Scope,
    AuthorizedTargets: Schema.optionalKey(
      Schema.Array(ScopeTarget).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "ScopeDetails" }),
);

export type ScopeDetails = {
  readonly Scope: Scope;
  readonly AuthorizedTargets?: ReadonlyArray<ScopeTarget>;
};

export const GetApplicationSessionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserBackgroundSessionApplicationStatus: Schema.optionalKey(
        UserBackgroundSessionApplicationStatus,
      ),
    }),
  );

export type GetApplicationSessionConfigurationResponse = {
  readonly UserBackgroundSessionApplicationStatus?: UserBackgroundSessionApplicationStatus;
};

export const PutApplicationSessionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
      UserBackgroundSessionApplicationStatus: Schema.optionalKey(
        UserBackgroundSessionApplicationStatus,
      ),
    }),
  );

export type PutApplicationSessionConfigurationRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly UserBackgroundSessionApplicationStatus?: UserBackgroundSessionApplicationStatus;
};

export const GetInlinePolicyForPermissionSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InlinePolicy: Schema.optionalKey(PermissionSetPolicyDocument),
    }),
  );

export type GetInlinePolicyForPermissionSetResponse = {
  readonly InlinePolicy?: PermissionSetPolicyDocument;
};

export const PutInlinePolicyToPermissionSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PermissionSetArn: PermissionSetArn,
      InlinePolicy: PermissionSetPolicyDocument,
    }),
  );

export type PutInlinePolicyToPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly InlinePolicy: PermissionSetPolicyDocument;
};

export const ListAccountAssignmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      AccountId: TargetId,
      PermissionSetArn: PermissionSetArn,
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
      NextToken: Schema.optionalKey(Token),
    }),
);

export type ListAccountAssignmentsRequest = {
  readonly InstanceArn: InstanceArn;
  readonly AccountId: TargetId;
  readonly PermissionSetArn: PermissionSetArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListAccountsForProvisionedPermissionSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountIds: Schema.optionalKey(Schema.Array(AccountId)),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListAccountsForProvisionedPermissionSetResponse = {
  readonly AccountIds?: ReadonlyArray<AccountId>;
  readonly NextToken?: Token;
};

export const ListApplicationAccessScopesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 10 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListApplicationAccessScopesRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListApplicationAssignmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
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
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListApplicationAssignmentsRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListApplicationAuthenticationMethodsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListApplicationAuthenticationMethodsRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly NextToken?: Token;
};

export const ListApplicationGrantsRequest =
  ListApplicationAuthenticationMethodsRequest;

export type ListApplicationGrantsRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly NextToken?: Token;
};

export const ListApplicationProvidersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
      NextToken: Schema.optionalKey(Token),
    }),
);

export type ListApplicationProvidersRequest = {
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListCustomerManagedPolicyReferencesInPermissionSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PermissionSetArn: PermissionSetArn,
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
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListCustomerManagedPolicyReferencesInPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListManagedPoliciesInPermissionSetRequest =
  ListCustomerManagedPolicyReferencesInPermissionSetRequest;

export type ListManagedPoliciesInPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListPermissionSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: InstanceArn,
    NextToken: Schema.optionalKey(Token),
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

export type ListPermissionSetsRequest = {
  readonly InstanceArn: InstanceArn;
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListPermissionSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PermissionSets: Schema.optionalKey(Schema.Array(PermissionSetArn)),
    NextToken: Schema.optionalKey(Token),
  }),
);

export type ListPermissionSetsResponse = {
  readonly PermissionSets?: ReadonlyArray<PermissionSetArn>;
  readonly NextToken?: Token;
};

export const ListPermissionSetsProvisionedToAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Token),
      PermissionSets: Schema.optionalKey(Schema.Array(PermissionSetArn)),
    }),
  );

export type ListPermissionSetsProvisionedToAccountResponse = {
  readonly NextToken?: Token;
  readonly PermissionSets?: ReadonlyArray<PermissionSetArn>;
};

export const ListRegionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: InstanceArn,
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
    NextToken: Schema.optionalKey(Token),
  }),
);

export type ListRegionsRequest = {
  readonly InstanceArn: InstanceArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListTrustedTokenIssuersRequest = ListRegionsRequest;

export type ListTrustedTokenIssuersRequest = {
  readonly InstanceArn: InstanceArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListAccountsForProvisionedPermissionSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PermissionSetArn: PermissionSetArn,
      ProvisioningStatus: Schema.optionalKey(ProvisioningStatus),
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
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListAccountsForProvisionedPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly ProvisioningStatus?: ProvisioningStatus;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListPermissionSetsProvisionedToAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      AccountId: AccountId,
      ProvisioningStatus: Schema.optionalKey(ProvisioningStatus),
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
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListPermissionSetsProvisionedToAccountRequest = {
  readonly InstanceArn: InstanceArn;
  readonly AccountId: AccountId;
  readonly ProvisioningStatus?: ProvisioningStatus;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
};

export const ListInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    NextToken: Schema.optionalKey(Token),
    RegionScope: Schema.optionalKey(RegionScope),
  }),
);

export type ListInstancesRequest = {
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
  readonly RegionScope?: RegionScope;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: Schema.optionalKey(InstanceArn),
    ResourceArn: TaggableResourceArn,
    NextToken: Schema.optionalKey(Token),
  }),
);

export type ListTagsForResourceRequest = {
  readonly InstanceArn?: InstanceArn;
  readonly ResourceArn: TaggableResourceArn;
  readonly NextToken?: Token;
};

export const ProvisionPermissionSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PermissionSetArn: PermissionSetArn,
      TargetId: Schema.optionalKey(TargetId),
      TargetType: ProvisionTargetType,
    }),
);

export type ProvisionPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly TargetId?: TargetId;
  readonly TargetType: ProvisionTargetType;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: Schema.optionalKey(InstanceArn),
    ResourceArn: TaggableResourceArn,
    TagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(75).annotate({
        expected: "a value with a length of at most 75",
      }),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly InstanceArn?: InstanceArn;
  readonly ResourceArn: TaggableResourceArn;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const CustomerManagedPolicyReference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: ManagedPolicyName,
      Path: Schema.optionalKey(ManagedPolicyPath),
    }).annotate({ identifier: "CustomerManagedPolicyReference" }),
);

export type CustomerManagedPolicyReference = {
  readonly Name: ManagedPolicyName;
  readonly Path?: ManagedPolicyPath;
};

export const AccountAssignmentOperationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: Schema.optionalKey(StatusValues),
      RequestId: Schema.optionalKey(UUId),
      FailureReason: Schema.optionalKey(Reason),
      TargetId: Schema.optionalKey(TargetId),
      TargetType: Schema.optionalKey(TargetType),
      PermissionSetArn: Schema.optionalKey(PermissionSetArn),
      PrincipalType: Schema.optionalKey(PrincipalType),
      PrincipalId: Schema.optionalKey(PrincipalId),
      CreatedDate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "AccountAssignmentOperationStatus" }),
  );

export type AccountAssignmentOperationStatus = {
  readonly Status?: StatusValues;
  readonly RequestId?: UUId;
  readonly FailureReason?: Reason;
  readonly TargetId?: TargetId;
  readonly TargetType?: TargetType;
  readonly PermissionSetArn?: PermissionSetArn;
  readonly PrincipalType?: PrincipalType;
  readonly PrincipalId?: PrincipalId;
  readonly CreatedDate?: typeof Schema.Number.Type;
};

export const PermissionSetProvisioningStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Status: Schema.optionalKey(StatusValues),
      RequestId: Schema.optionalKey(UUId),
      AccountId: Schema.optionalKey(AccountId),
      PermissionSetArn: Schema.optionalKey(PermissionSetArn),
      FailureReason: Schema.optionalKey(Reason),
      CreatedDate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "PermissionSetProvisioningStatus" }),
);

export type PermissionSetProvisioningStatus = {
  readonly Status?: StatusValues;
  readonly RequestId?: UUId;
  readonly AccountId?: AccountId;
  readonly PermissionSetArn?: PermissionSetArn;
  readonly FailureReason?: Reason;
  readonly CreatedDate?: typeof Schema.Number.Type;
};

export const OperationStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: Schema.optionalKey(StatusValues),
  }).annotate({ identifier: "OperationStatusFilter" }),
);

export type OperationStatusFilter = {
  readonly Status?: StatusValues;
};

export const AccountAssignmentOperationStatusMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: Schema.optionalKey(StatusValues),
      RequestId: Schema.optionalKey(UUId),
      CreatedDate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "AccountAssignmentOperationStatusMetadata" }),
  );

export type AccountAssignmentOperationStatusMetadata = {
  readonly Status?: StatusValues;
  readonly RequestId?: UUId;
  readonly CreatedDate?: typeof Schema.Number.Type;
};

export const PermissionSetProvisioningStatusMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: Schema.optionalKey(StatusValues),
      RequestId: Schema.optionalKey(UUId),
      CreatedDate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "PermissionSetProvisioningStatusMetadata" }),
  );

export type PermissionSetProvisioningStatusMetadata = {
  readonly Status?: StatusValues;
  readonly RequestId?: UUId;
  readonly CreatedDate?: typeof Schema.Number.Type;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const AttachedManagedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Name),
    Arn: Schema.optionalKey(ManagedPolicyArn),
  }).annotate({ identifier: "AttachedManagedPolicy" }),
);

export type AttachedManagedPolicy = {
  readonly Name?: Name;
  readonly Arn?: ManagedPolicyArn;
};

export const DisplayData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DisplayName: Schema.optionalKey(Name),
    IconUrl: Schema.optionalKey(IconUrl),
    Description: Schema.optionalKey(Description),
  }).annotate({ identifier: "DisplayData" }),
);

export type DisplayData = {
  readonly DisplayName?: Name;
  readonly IconUrl?: IconUrl;
  readonly Description?: Description;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyType: KmsKeyType,
    KmsKeyArn: Schema.optionalKey(KmsKeyArn),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly KeyType: KmsKeyType;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const EncryptionConfigurationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      KeyType: Schema.optionalKey(KmsKeyType),
      KmsKeyArn: Schema.optionalKey(KmsKeyArn),
      EncryptionStatus: Schema.optionalKey(KmsKeyStatus),
      EncryptionStatusReason: Schema.optionalKey(Reason),
    }).annotate({ identifier: "EncryptionConfigurationDetails" }),
);

export type EncryptionConfigurationDetails = {
  readonly KeyType?: KmsKeyType;
  readonly KmsKeyArn?: KmsKeyArn;
  readonly EncryptionStatus?: KmsKeyStatus;
  readonly EncryptionStatusReason?: Reason;
};

export const AuthenticationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        Iam: IamAuthenticationMethod,
      }).annotate({ title: "Iam" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AuthenticationMethod" }),
);

export type AuthenticationMethod = {
  readonly Iam: IamAuthenticationMethod;
};

export const SignInOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Origin: SignInOrigin,
    ApplicationUrl: Schema.optionalKey(ApplicationUrl),
  }).annotate({ identifier: "SignInOptions" }),
);

export type SignInOptions = {
  readonly Origin: SignInOrigin;
  readonly ApplicationUrl?: ApplicationUrl;
};

export const OidcJwtConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IssuerUrl: TrustedTokenIssuerUrl,
    ClaimAttributePath: ClaimAttributePath,
    IdentityStoreAttributePath: JMESPath,
    JwksRetrievalOption: JwksRetrievalOption,
  }).annotate({ identifier: "OidcJwtConfiguration" }),
);

export type OidcJwtConfiguration = {
  readonly IssuerUrl: TrustedTokenIssuerUrl;
  readonly ClaimAttributePath: ClaimAttributePath;
  readonly IdentityStoreAttributePath: JMESPath;
  readonly JwksRetrievalOption: JwksRetrievalOption;
};

export const OidcJwtUpdateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClaimAttributePath: Schema.optionalKey(ClaimAttributePath),
    IdentityStoreAttributePath: Schema.optionalKey(JMESPath),
    JwksRetrievalOption: Schema.optionalKey(JwksRetrievalOption),
  }).annotate({ identifier: "OidcJwtUpdateConfiguration" }),
);

export type OidcJwtUpdateConfiguration = {
  readonly ClaimAttributePath?: ClaimAttributePath;
  readonly IdentityStoreAttributePath?: JMESPath;
  readonly JwksRetrievalOption?: JwksRetrievalOption;
};

export const AccessControlAttributeValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Source: Schema.Array(AccessControlAttributeValueSource).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    }).annotate({ identifier: "AccessControlAttributeValue" }),
);

export type AccessControlAttributeValue = {
  readonly Source: ReadonlyArray<AccessControlAttributeValueSource>;
};

export const AuthorizedTokenIssuer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrustedTokenIssuerArn: Schema.optionalKey(TrustedTokenIssuerArn),
    AuthorizedAudiences: Schema.optionalKey(
      Schema.Array(TokenIssuerAudience).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "AuthorizedTokenIssuer" }),
);

export type AuthorizedTokenIssuer = {
  readonly TrustedTokenIssuerArn?: TrustedTokenIssuerArn;
  readonly AuthorizedAudiences?: ReadonlyArray<TokenIssuerAudience>;
};

export const ListRegionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Regions: Schema.optionalKey(Schema.Array(RegionMetadata)),
    NextToken: Schema.optionalKey(Token),
  }),
);

export type ListRegionsResponse = {
  readonly Regions?: ReadonlyArray<RegionMetadata>;
  readonly NextToken?: Token;
};

export const InstanceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: Schema.optionalKey(InstanceArn),
    IdentityStoreId: Schema.optionalKey(Id),
    IdentityStoreArn: Schema.optionalKey(InstanceIdentityStoreArn),
    OwnerAccountId: Schema.optionalKey(AccountId),
    Name: Schema.optionalKey(NameType),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(InstanceStatus),
    StatusReason: Schema.optionalKey(Reason),
    PrimaryRegion: Schema.optionalKey(RegionName),
    Regions: Schema.optionalKey(Schema.Array(RegionMetadata)),
  }).annotate({ identifier: "InstanceMetadata" }),
);

export type InstanceMetadata = {
  readonly InstanceArn?: InstanceArn;
  readonly IdentityStoreId?: Id;
  readonly IdentityStoreArn?: InstanceIdentityStoreArn;
  readonly OwnerAccountId?: AccountId;
  readonly Name?: NameType;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly Status?: InstanceStatus;
  readonly StatusReason?: Reason;
  readonly PrimaryRegion?: RegionName;
  readonly Regions?: ReadonlyArray<RegionMetadata>;
};

export const ResourceServerScopes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ResourceServerScopeDetails).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(80).annotate({
          expected: "a string with at most 80 code points",
        }),
        schemaPattern_28,
      ),
    ).annotate({
      identifier: "ResourceServerScopes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceServerScopes = Readonly<
  Record<typeof Schema.String.Type, ResourceServerScopeDetails>
>;

export const ListApplicationAssignmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationAssignments: Schema.optionalKey(
        Schema.Array(ApplicationAssignment),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListApplicationAssignmentsResponse = {
  readonly ApplicationAssignments?: ReadonlyArray<ApplicationAssignment>;
  readonly NextToken?: Token;
};

export const ListApplicationAssignmentsForPrincipalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PrincipalId: PrincipalId,
      PrincipalType: PrincipalType,
      Filter: Schema.optionalKey(ListApplicationAssignmentsFilter),
      NextToken: Schema.optionalKey(Token),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 100 }).check(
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

export type ListApplicationAssignmentsForPrincipalRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PrincipalId: PrincipalId;
  readonly PrincipalType: PrincipalType;
  readonly Filter?: ListApplicationAssignmentsFilter;
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListApplicationAssignmentsForPrincipalResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationAssignments: Schema.optionalKey(
        Schema.Array(ApplicationAssignmentForPrincipal),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListApplicationAssignmentsForPrincipalResponse = {
  readonly ApplicationAssignments?: ReadonlyArray<ApplicationAssignmentForPrincipal>;
  readonly NextToken?: Token;
};

export const CreatePermissionSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PermissionSet: Schema.optionalKey(PermissionSet),
    }),
);

export type CreatePermissionSetResponse = {
  readonly PermissionSet?: PermissionSet;
};

export const DescribePermissionSetResponse = CreatePermissionSetResponse;

export type DescribePermissionSetResponse = {
  readonly PermissionSet?: PermissionSet;
};

export const ListTrustedTokenIssuersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrustedTokenIssuers: Schema.optionalKey(
        Schema.Array(TrustedTokenIssuerMetadata),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
);

export type ListTrustedTokenIssuersResponse = {
  readonly TrustedTokenIssuers?: ReadonlyArray<TrustedTokenIssuerMetadata>;
  readonly NextToken?: Token;
};

export const ListAccountAssignmentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountAssignments: Schema.optionalKey(Schema.Array(AccountAssignment)),
      NextToken: Schema.optionalKey(Token),
    }),
);

export type ListAccountAssignmentsResponse = {
  readonly AccountAssignments?: ReadonlyArray<AccountAssignment>;
  readonly NextToken?: Token;
};

export const ListAccountAssignmentsForPrincipalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PrincipalId: PrincipalId,
      PrincipalType: PrincipalType,
      Filter: Schema.optionalKey(ListAccountAssignmentsFilter),
      NextToken: Schema.optionalKey(Token),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 100 }).check(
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

export type ListAccountAssignmentsForPrincipalRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PrincipalId: PrincipalId;
  readonly PrincipalType: PrincipalType;
  readonly Filter?: ListAccountAssignmentsFilter;
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListAccountAssignmentsForPrincipalResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountAssignments: Schema.optionalKey(
        Schema.Array(AccountAssignmentForPrincipal),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListAccountAssignmentsForPrincipalResponse = {
  readonly AccountAssignments?: ReadonlyArray<AccountAssignmentForPrincipal>;
  readonly NextToken?: Token;
};

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: InstanceArn,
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
    NextToken: Schema.optionalKey(Token),
    Filter: Schema.optionalKey(ListApplicationsFilter),
  }),
);

export type ListApplicationsRequest = {
  readonly InstanceArn: InstanceArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
  readonly Filter?: ListApplicationsFilter;
};

export const ListApplicationAccessScopesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Scopes: Schema.Array(ScopeDetails).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListApplicationAccessScopesResponse = {
  readonly Scopes: ReadonlyArray<ScopeDetails>;
  readonly NextToken?: Token;
};

export const AttachCustomerManagedPolicyReferenceToPermissionSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PermissionSetArn: PermissionSetArn,
      CustomerManagedPolicyReference: CustomerManagedPolicyReference,
    }),
  );

export type AttachCustomerManagedPolicyReferenceToPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly CustomerManagedPolicyReference: CustomerManagedPolicyReference;
};

export const DetachCustomerManagedPolicyReferenceFromPermissionSetRequest =
  AttachCustomerManagedPolicyReferenceToPermissionSetRequest;

export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly CustomerManagedPolicyReference: CustomerManagedPolicyReference;
};

export const ListCustomerManagedPolicyReferencesInPermissionSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CustomerManagedPolicyReferences: Schema.optionalKey(
        Schema.Array(CustomerManagedPolicyReference),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListCustomerManagedPolicyReferencesInPermissionSetResponse = {
  readonly CustomerManagedPolicyReferences?: ReadonlyArray<CustomerManagedPolicyReference>;
  readonly NextToken?: Token;
};

export const PermissionsBoundary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CustomerManagedPolicyReference: Schema.optionalKey(
      CustomerManagedPolicyReference,
    ),
    ManagedPolicyArn: Schema.optionalKey(ManagedPolicyArn),
  }).annotate({ identifier: "PermissionsBoundary" }),
);

export type PermissionsBoundary = {
  readonly CustomerManagedPolicyReference?: CustomerManagedPolicyReference;
  readonly ManagedPolicyArn?: ManagedPolicyArn;
};

export const CreateAccountAssignmentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountAssignmentCreationStatus: Schema.optionalKey(
        AccountAssignmentOperationStatus,
      ),
    }),
);

export type CreateAccountAssignmentResponse = {
  readonly AccountAssignmentCreationStatus?: AccountAssignmentOperationStatus;
};

export const DeleteAccountAssignmentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountAssignmentDeletionStatus: Schema.optionalKey(
        AccountAssignmentOperationStatus,
      ),
    }),
);

export type DeleteAccountAssignmentResponse = {
  readonly AccountAssignmentDeletionStatus?: AccountAssignmentOperationStatus;
};

export const DescribeAccountAssignmentCreationStatusResponse =
  CreateAccountAssignmentResponse;

export type DescribeAccountAssignmentCreationStatusResponse = {
  readonly AccountAssignmentCreationStatus?: AccountAssignmentOperationStatus;
};

export const DescribeAccountAssignmentDeletionStatusResponse =
  DeleteAccountAssignmentResponse;

export type DescribeAccountAssignmentDeletionStatusResponse = {
  readonly AccountAssignmentDeletionStatus?: AccountAssignmentOperationStatus;
};

export const DescribePermissionSetProvisioningStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PermissionSetProvisioningStatus: Schema.optionalKey(
        PermissionSetProvisioningStatus,
      ),
    }),
  );

export type DescribePermissionSetProvisioningStatusResponse = {
  readonly PermissionSetProvisioningStatus?: PermissionSetProvisioningStatus;
};

export const ProvisionPermissionSetResponse =
  DescribePermissionSetProvisioningStatusResponse;

export type ProvisionPermissionSetResponse = {
  readonly PermissionSetProvisioningStatus?: PermissionSetProvisioningStatus;
};

export const ListAccountAssignmentCreationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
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
      NextToken: Schema.optionalKey(Token),
      Filter: Schema.optionalKey(OperationStatusFilter),
    }),
  );

export type ListAccountAssignmentCreationStatusRequest = {
  readonly InstanceArn: InstanceArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
  readonly Filter?: OperationStatusFilter;
};

export const ListAccountAssignmentDeletionStatusRequest =
  ListAccountAssignmentCreationStatusRequest;

export type ListAccountAssignmentDeletionStatusRequest = {
  readonly InstanceArn: InstanceArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
  readonly Filter?: OperationStatusFilter;
};

export const ListPermissionSetProvisioningStatusRequest =
  ListAccountAssignmentCreationStatusRequest;

export type ListPermissionSetProvisioningStatusRequest = {
  readonly InstanceArn: InstanceArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: Token;
  readonly Filter?: OperationStatusFilter;
};

export const ListAccountAssignmentCreationStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountAssignmentsCreationStatus: Schema.optionalKey(
        Schema.Array(AccountAssignmentOperationStatusMetadata),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListAccountAssignmentCreationStatusResponse = {
  readonly AccountAssignmentsCreationStatus?: ReadonlyArray<AccountAssignmentOperationStatusMetadata>;
  readonly NextToken?: Token;
};

export const ListAccountAssignmentDeletionStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountAssignmentsDeletionStatus: Schema.optionalKey(
        Schema.Array(AccountAssignmentOperationStatusMetadata),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListAccountAssignmentDeletionStatusResponse = {
  readonly AccountAssignmentsDeletionStatus?: ReadonlyArray<AccountAssignmentOperationStatusMetadata>;
  readonly NextToken?: Token;
};

export const ListPermissionSetProvisioningStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PermissionSetsProvisioningStatus: Schema.optionalKey(
        Schema.Array(PermissionSetProvisioningStatusMetadata),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListPermissionSetProvisioningStatusResponse = {
  readonly PermissionSetsProvisioningStatus?: ReadonlyArray<PermissionSetProvisioningStatusMetadata>;
  readonly NextToken?: Token;
};

export const CreateInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(NameType),
    ClientToken: Schema.optionalKey(ClientToken),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(75).annotate({
          expected: "a value with a length of at most 75",
        }),
      ),
    ),
  }),
);

export type CreateInstanceRequest = {
  readonly Name?: NameType;
  readonly ClientToken?: ClientToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreatePermissionSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: PermissionSetName,
    Description: Schema.optionalKey(PermissionSetDescription),
    InstanceArn: InstanceArn,
    SessionDuration: Schema.optionalKey(Duration),
    RelayState: Schema.optionalKey(RelayState),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(75).annotate({
          expected: "a value with a length of at most 75",
        }),
      ),
    ),
  }),
);

export type CreatePermissionSetRequest = {
  readonly Name: PermissionSetName;
  readonly Description?: PermissionSetDescription;
  readonly InstanceArn: InstanceArn;
  readonly SessionDuration?: Duration;
  readonly RelayState?: RelayState;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(75).annotate({
            expected: "a value with a length of at most 75",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NextToken?: Token;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: Schema.optionalKey(InstanceArn),
    ResourceArn: TaggableResourceArn,
    Tags: Schema.Array(Tag).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(75).annotate({
        expected: "a value with a length of at most 75",
      }),
    ),
  }),
);

export type TagResourceRequest = {
  readonly InstanceArn?: InstanceArn;
  readonly ResourceArn: TaggableResourceArn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const ListManagedPoliciesInPermissionSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AttachedManagedPolicies: Schema.optionalKey(
        Schema.Array(AttachedManagedPolicy),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListManagedPoliciesInPermissionSetResponse = {
  readonly AttachedManagedPolicies?: ReadonlyArray<AttachedManagedPolicy>;
  readonly NextToken?: Token;
};

export const UpdateInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(NameType),
    InstanceArn: InstanceArn,
    EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
    PermissionSetsEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateInstanceRequest = {
  readonly Name?: NameType;
  readonly InstanceArn: InstanceArn;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
  readonly PermissionSetsEnabled?: typeof Schema.Boolean.Type;
};

export const DescribeInstanceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: Schema.optionalKey(InstanceArn),
    IdentityStoreId: Schema.optionalKey(Id),
    IdentityStoreArn: Schema.optionalKey(InstanceIdentityStoreArn),
    OwnerAccountId: Schema.optionalKey(AccountId),
    Name: Schema.optionalKey(NameType),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(InstanceStatus),
    StatusReason: Schema.optionalKey(Reason),
    PrimaryRegion: Schema.optionalKey(RegionName),
    Regions: Schema.optionalKey(Schema.Array(RegionMetadata)),
    EncryptionConfigurationDetails: Schema.optionalKey(
      EncryptionConfigurationDetails,
    ),
    PermissionSetsEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DescribeInstanceResponse = {
  readonly InstanceArn?: InstanceArn;
  readonly IdentityStoreId?: Id;
  readonly IdentityStoreArn?: InstanceIdentityStoreArn;
  readonly OwnerAccountId?: AccountId;
  readonly Name?: NameType;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly Status?: InstanceStatus;
  readonly StatusReason?: Reason;
  readonly PrimaryRegion?: RegionName;
  readonly Regions?: ReadonlyArray<RegionMetadata>;
  readonly EncryptionConfigurationDetails?: EncryptionConfigurationDetails;
  readonly PermissionSetsEnabled?: typeof Schema.Boolean.Type;
};

export const GetApplicationAuthenticationMethodResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AuthenticationMethod: Schema.optionalKey(AuthenticationMethod),
    }),
  );

export type GetApplicationAuthenticationMethodResponse = {
  readonly AuthenticationMethod?: AuthenticationMethod;
};

export const PutApplicationAuthenticationMethodRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationArn: ApplicationArn,
      AuthenticationMethodType: AuthenticationMethodType,
      AuthenticationMethod: AuthenticationMethod,
    }),
  );

export type PutApplicationAuthenticationMethodRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly AuthenticationMethodType: AuthenticationMethodType;
  readonly AuthenticationMethod: AuthenticationMethod;
};

export const AuthenticationMethodItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AuthenticationMethodType: Schema.optionalKey(AuthenticationMethodType),
    AuthenticationMethod: Schema.optionalKey(AuthenticationMethod),
  }).annotate({ identifier: "AuthenticationMethodItem" }),
);

export type AuthenticationMethodItem = {
  readonly AuthenticationMethodType?: AuthenticationMethodType;
  readonly AuthenticationMethod?: AuthenticationMethod;
};

export const PortalOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SignInOptions: Schema.optionalKey(SignInOptions),
    Visibility: Schema.optionalKey(
      Schema.suspend(
        (): Schema.Codec<ApplicationVisibility> => ApplicationVisibility,
      ).annotate({ default: "ENABLED" }),
    ),
  }).annotate({ identifier: "PortalOptions" }),
);

export type PortalOptions = {
  readonly SignInOptions?: SignInOptions;
  readonly Visibility?: ApplicationVisibility;
};

export const UpdateApplicationPortalOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SignInOptions: Schema.optionalKey(SignInOptions),
    }).annotate({ identifier: "UpdateApplicationPortalOptions" }),
);

export type UpdateApplicationPortalOptions = {
  readonly SignInOptions?: SignInOptions;
};

export const TrustedTokenIssuerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Schema.Struct({
          OidcJwtConfiguration: OidcJwtConfiguration,
        }).annotate({ title: "OidcJwtConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TrustedTokenIssuerConfiguration" }),
);

export type TrustedTokenIssuerConfiguration = {
  readonly OidcJwtConfiguration: OidcJwtConfiguration;
};

export const TrustedTokenIssuerUpdateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Schema.Struct({
          OidcJwtConfiguration: OidcJwtUpdateConfiguration,
        }).annotate({ title: "OidcJwtConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TrustedTokenIssuerUpdateConfiguration" }),
  );

export type TrustedTokenIssuerUpdateConfiguration = {
  readonly OidcJwtConfiguration: OidcJwtUpdateConfiguration;
};

export const AccessControlAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: AccessControlAttributeKey,
    Value: AccessControlAttributeValue,
  }).annotate({ identifier: "AccessControlAttribute" }),
);

export type AccessControlAttribute = {
  readonly Key: AccessControlAttributeKey;
  readonly Value: AccessControlAttributeValue;
};

export const JwtBearerGrant = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AuthorizedTokenIssuers: Schema.optionalKey(
      Schema.Array(AuthorizedTokenIssuer).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "JwtBearerGrant" }),
);

export type JwtBearerGrant = {
  readonly AuthorizedTokenIssuers?: ReadonlyArray<AuthorizedTokenIssuer>;
};

export const ListInstancesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Instances: Schema.optionalKey(
      Schema.Array(InstanceMetadata).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Token),
  }),
);

export type ListInstancesResponse = {
  readonly Instances?: ReadonlyArray<InstanceMetadata>;
  readonly NextToken?: Token;
};

export const ResourceServerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Scopes: Schema.optionalKey(ResourceServerScopes),
  }).annotate({ identifier: "ResourceServerConfig" }),
);

export type ResourceServerConfig = {
  readonly Scopes?: ResourceServerScopes;
};

export const GetPermissionsBoundaryForPermissionSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PermissionsBoundary: Schema.optionalKey(PermissionsBoundary),
    }),
  );

export type GetPermissionsBoundaryForPermissionSetResponse = {
  readonly PermissionsBoundary?: PermissionsBoundary;
};

export const PutPermissionsBoundaryToPermissionSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      PermissionSetArn: PermissionSetArn,
      PermissionsBoundary: PermissionsBoundary,
    }),
  );

export type PutPermissionsBoundaryToPermissionSetRequest = {
  readonly InstanceArn: InstanceArn;
  readonly PermissionSetArn: PermissionSetArn;
  readonly PermissionsBoundary: PermissionsBoundary;
};

export const ListApplicationAuthenticationMethodsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AuthenticationMethods: Schema.optionalKey(
        Schema.Array(AuthenticationMethodItem),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListApplicationAuthenticationMethodsResponse = {
  readonly AuthenticationMethods?: ReadonlyArray<AuthenticationMethodItem>;
  readonly NextToken?: Token;
};

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceArn: InstanceArn,
    ApplicationProviderArn: ApplicationProviderArn,
    Name: ApplicationNameType,
    Description: Schema.optionalKey(Description),
    PortalOptions: Schema.optionalKey(PortalOptions),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(75).annotate({
          expected: "a value with a length of at most 75",
        }),
      ),
    ),
    Status: Schema.optionalKey(ApplicationStatus),
    ClientToken: Schema.optionalKey(ClientToken),
  }),
);

export type CreateApplicationRequest = {
  readonly InstanceArn: InstanceArn;
  readonly ApplicationProviderArn: ApplicationProviderArn;
  readonly Name: ApplicationNameType;
  readonly Description?: Description;
  readonly PortalOptions?: PortalOptions;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Status?: ApplicationStatus;
  readonly ClientToken?: ClientToken;
};

export const DescribeApplicationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ApplicationArn: Schema.optionalKey(ApplicationArn),
      ApplicationProviderArn: Schema.optionalKey(ApplicationProviderArn),
      Name: Schema.optionalKey(ApplicationNameType),
      ApplicationAccount: Schema.optionalKey(AccountId),
      InstanceArn: Schema.optionalKey(InstanceArn),
      IdentityStoreArn: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(ApplicationStatus),
      PortalOptions: Schema.optionalKey(PortalOptions),
      Description: Schema.optionalKey(Description),
      CreatedDate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      CreatedFrom: Schema.optionalKey(RegionName),
    }),
);

export type DescribeApplicationResponse = {
  readonly ApplicationArn?: ApplicationArn;
  readonly ApplicationProviderArn?: ApplicationProviderArn;
  readonly Name?: ApplicationNameType;
  readonly ApplicationAccount?: AccountId;
  readonly InstanceArn?: InstanceArn;
  readonly IdentityStoreArn?: typeof Schema.String.Type;
  readonly Status?: ApplicationStatus;
  readonly PortalOptions?: PortalOptions;
  readonly Description?: Description;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly CreatedFrom?: RegionName;
};

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplicationArn: Schema.optionalKey(ApplicationArn),
    ApplicationProviderArn: Schema.optionalKey(ApplicationProviderArn),
    Name: Schema.optionalKey(ApplicationNameType),
    ApplicationAccount: Schema.optionalKey(AccountId),
    InstanceArn: Schema.optionalKey(InstanceArn),
    IdentityStoreArn: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(ApplicationStatus),
    PortalOptions: Schema.optionalKey(PortalOptions),
    Description: Schema.optionalKey(Description),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedFrom: Schema.optionalKey(RegionName),
  }).annotate({ identifier: "Application" }),
);

export type Application = {
  readonly ApplicationArn?: ApplicationArn;
  readonly ApplicationProviderArn?: ApplicationProviderArn;
  readonly Name?: ApplicationNameType;
  readonly ApplicationAccount?: AccountId;
  readonly InstanceArn?: InstanceArn;
  readonly IdentityStoreArn?: typeof Schema.String.Type;
  readonly Status?: ApplicationStatus;
  readonly PortalOptions?: PortalOptions;
  readonly Description?: Description;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly CreatedFrom?: RegionName;
};

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplicationArn: ApplicationArn,
    Name: Schema.optionalKey(ApplicationNameType),
    Description: Schema.optionalKey(Description),
    Status: Schema.optionalKey(ApplicationStatus),
    PortalOptions: Schema.optionalKey(UpdateApplicationPortalOptions),
  }),
);

export type UpdateApplicationRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly Name?: ApplicationNameType;
  readonly Description?: Description;
  readonly Status?: ApplicationStatus;
  readonly PortalOptions?: UpdateApplicationPortalOptions;
};

export const CreateTrustedTokenIssuerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      Name: TrustedTokenIssuerName,
      TrustedTokenIssuerType: TrustedTokenIssuerType,
      TrustedTokenIssuerConfiguration: TrustedTokenIssuerConfiguration,
      ClientToken: Schema.optionalKey(ClientToken),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(75).annotate({
            expected: "a value with a length of at most 75",
          }),
        ),
      ),
    }),
);

export type CreateTrustedTokenIssuerRequest = {
  readonly InstanceArn: InstanceArn;
  readonly Name: TrustedTokenIssuerName;
  readonly TrustedTokenIssuerType: TrustedTokenIssuerType;
  readonly TrustedTokenIssuerConfiguration: TrustedTokenIssuerConfiguration;
  readonly ClientToken?: ClientToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const DescribeTrustedTokenIssuerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrustedTokenIssuerArn: Schema.optionalKey(TrustedTokenIssuerArn),
      Name: Schema.optionalKey(TrustedTokenIssuerName),
      TrustedTokenIssuerType: Schema.optionalKey(TrustedTokenIssuerType),
      TrustedTokenIssuerConfiguration: Schema.optionalKey(
        TrustedTokenIssuerConfiguration,
      ),
    }),
  );

export type DescribeTrustedTokenIssuerResponse = {
  readonly TrustedTokenIssuerArn?: TrustedTokenIssuerArn;
  readonly Name?: TrustedTokenIssuerName;
  readonly TrustedTokenIssuerType?: TrustedTokenIssuerType;
  readonly TrustedTokenIssuerConfiguration?: TrustedTokenIssuerConfiguration;
};

export const UpdateTrustedTokenIssuerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrustedTokenIssuerArn: TrustedTokenIssuerArn,
      Name: Schema.optionalKey(TrustedTokenIssuerName),
      TrustedTokenIssuerConfiguration: Schema.optionalKey(
        TrustedTokenIssuerUpdateConfiguration,
      ),
    }),
);

export type UpdateTrustedTokenIssuerRequest = {
  readonly TrustedTokenIssuerArn: TrustedTokenIssuerArn;
  readonly Name?: TrustedTokenIssuerName;
  readonly TrustedTokenIssuerConfiguration?: TrustedTokenIssuerUpdateConfiguration;
};

export const InstanceAccessControlAttributeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccessControlAttributes: Schema.Array(AccessControlAttribute).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    }).annotate({ identifier: "InstanceAccessControlAttributeConfiguration" }),
  );

export type InstanceAccessControlAttributeConfiguration = {
  readonly AccessControlAttributes: ReadonlyArray<AccessControlAttribute>;
};

export const Grant = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        AuthorizationCode: AuthorizationCodeGrant,
      }).annotate({ title: "AuthorizationCode" }),
      Schema.Struct({
        JwtBearer: JwtBearerGrant,
      }).annotate({ title: "JwtBearer" }),
      Schema.Struct({
        RefreshToken: RefreshTokenGrant,
      }).annotate({ title: "RefreshToken" }),
      Schema.Struct({
        TokenExchange: TokenExchangeGrant,
      }).annotate({ title: "TokenExchange" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Grant" }),
);

export type Grant =
  | {
      readonly AuthorizationCode: AuthorizationCodeGrant;
    }
  | {
      readonly JwtBearer: JwtBearerGrant;
    }
  | {
      readonly RefreshToken: RefreshTokenGrant;
    }
  | {
      readonly TokenExchange: TokenExchangeGrant;
    };

export const DescribeApplicationProviderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationProviderArn: ApplicationProviderArn,
      FederationProtocol: Schema.optionalKey(FederationProtocol),
      DisplayData: Schema.optionalKey(DisplayData),
      ResourceServerConfig: Schema.optionalKey(ResourceServerConfig),
    }),
  );

export type DescribeApplicationProviderResponse = {
  readonly ApplicationProviderArn: ApplicationProviderArn;
  readonly FederationProtocol?: FederationProtocol;
  readonly DisplayData?: DisplayData;
  readonly ResourceServerConfig?: ResourceServerConfig;
};

export const ApplicationProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplicationProviderArn: ApplicationProviderArn,
    FederationProtocol: Schema.optionalKey(FederationProtocol),
    DisplayData: Schema.optionalKey(DisplayData),
    ResourceServerConfig: Schema.optionalKey(ResourceServerConfig),
  }).annotate({ identifier: "ApplicationProvider" }),
);

export type ApplicationProvider = {
  readonly ApplicationProviderArn: ApplicationProviderArn;
  readonly FederationProtocol?: FederationProtocol;
  readonly DisplayData?: DisplayData;
  readonly ResourceServerConfig?: ResourceServerConfig;
};

export const ListApplicationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Applications: Schema.optionalKey(
      Schema.Array(Application).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Token),
  }),
);

export type ListApplicationsResponse = {
  readonly Applications?: ReadonlyArray<Application>;
  readonly NextToken?: Token;
};

export const CreateInstanceAccessControlAttributeConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceArn: InstanceArn,
      InstanceAccessControlAttributeConfiguration:
        InstanceAccessControlAttributeConfiguration,
    }),
  );

export type CreateInstanceAccessControlAttributeConfigurationRequest = {
  readonly InstanceArn: InstanceArn;
  readonly InstanceAccessControlAttributeConfiguration: InstanceAccessControlAttributeConfiguration;
};

export const DescribeInstanceAccessControlAttributeConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: Schema.optionalKey(
        InstanceAccessControlAttributeConfigurationStatus,
      ),
      StatusReason: Schema.optionalKey(Schema.String),
      InstanceAccessControlAttributeConfiguration: Schema.optionalKey(
        InstanceAccessControlAttributeConfiguration,
      ),
    }),
  );

export type DescribeInstanceAccessControlAttributeConfigurationResponse = {
  readonly Status?: InstanceAccessControlAttributeConfigurationStatus;
  readonly StatusReason?: typeof Schema.String.Type;
  readonly InstanceAccessControlAttributeConfiguration?: InstanceAccessControlAttributeConfiguration;
};

export const UpdateInstanceAccessControlAttributeConfigurationRequest =
  CreateInstanceAccessControlAttributeConfigurationRequest;

export type UpdateInstanceAccessControlAttributeConfigurationRequest = {
  readonly InstanceArn: InstanceArn;
  readonly InstanceAccessControlAttributeConfiguration: InstanceAccessControlAttributeConfiguration;
};

export const GetApplicationGrantResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Grant: Grant,
    }),
);

export type GetApplicationGrantResponse = {
  readonly Grant: Grant;
};

export const PutApplicationGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplicationArn: ApplicationArn,
    GrantType: GrantType,
    Grant: Grant,
  }),
);

export type PutApplicationGrantRequest = {
  readonly ApplicationArn: ApplicationArn;
  readonly GrantType: GrantType;
  readonly Grant: Grant;
};

export const GrantItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GrantType: GrantType,
    Grant: Grant,
  }).annotate({ identifier: "GrantItem" }),
);

export type GrantItem = {
  readonly GrantType: GrantType;
  readonly Grant: Grant;
};

export const ListApplicationProvidersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationProviders: Schema.optionalKey(
        Schema.Array(ApplicationProvider),
      ),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListApplicationProvidersResponse = {
  readonly ApplicationProviders?: ReadonlyArray<ApplicationProvider>;
  readonly NextToken?: Token;
};

export const ListApplicationGrantsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Grants: Schema.Array(GrantItem),
      NextToken: Schema.optionalKey(Token),
    }),
);

export type ListApplicationGrantsResponse = {
  readonly Grants: ReadonlyArray<GrantItem>;
  readonly NextToken?: Token;
};
