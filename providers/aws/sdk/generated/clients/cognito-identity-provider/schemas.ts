// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=/]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^_\\p{Z}][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_\\p{Z}]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\s+=.@-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^Level[1-4]$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\s+=,.@-]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(terms-of-use|privacy-policy)$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^cognito:(default|dutch|english|french|spanish|german|bahasa-indonesia|italian|japanese|korean|portuguese-brazil|chinese-(simplified|traditional))$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("\\{####\\}", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^import-[0-9a-zA-Z-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\- ]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\x21\\x23-\\x2E\\x30-\\x5B\\x5D-\\x7E]+$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{##[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*##\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+@[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-fA-F]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*(?<!\\.)$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$", "u"),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:::[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]+$", "u"),
  ),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    reasonCode: Schema.optionalKey(Schema.String),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const OperationNotEnabledException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
    }),
);

export type OperationNotEnabledException =
  typeof OperationNotEnabledException.Type;

export const UserImportInProgressException = OperationNotEnabledException;

export type UserImportInProgressException =
  typeof UserImportInProgressException.Type;

export const NotAuthorizedException = OperationNotEnabledException;

export type NotAuthorizedException = typeof NotAuthorizedException.Type;

export const ResourceNotFoundException = OperationNotEnabledException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TooManyRequestsException = OperationNotEnabledException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const InternalErrorException = OperationNotEnabledException;

export type InternalErrorException = typeof InternalErrorException.Type;

export const LimitExceededException = OperationNotEnabledException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const AccessDeniedException = OperationNotEnabledException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = OperationNotEnabledException;

export type InternalServerException = typeof InternalServerException.Type;

export const UserNotFoundException = OperationNotEnabledException;

export type UserNotFoundException = typeof UserNotFoundException.Type;

export const InvalidLambdaResponseException = OperationNotEnabledException;

export type InvalidLambdaResponseException =
  typeof InvalidLambdaResponseException.Type;

export const TooManyFailedAttemptsException = OperationNotEnabledException;

export type TooManyFailedAttemptsException =
  typeof TooManyFailedAttemptsException.Type;

export const UnexpectedLambdaException = OperationNotEnabledException;

export type UnexpectedLambdaException = typeof UnexpectedLambdaException.Type;

export const UserLambdaValidationException = OperationNotEnabledException;

export type UserLambdaValidationException =
  typeof UserLambdaValidationException.Type;

export const CodeDeliveryFailureException = OperationNotEnabledException;

export type CodeDeliveryFailureException =
  typeof CodeDeliveryFailureException.Type;

export const InvalidPasswordException = OperationNotEnabledException;

export type InvalidPasswordException = typeof InvalidPasswordException.Type;

export const InvalidSmsRoleAccessPolicyException = OperationNotEnabledException;

export type InvalidSmsRoleAccessPolicyException =
  typeof InvalidSmsRoleAccessPolicyException.Type;

export const InvalidSmsRoleTrustRelationshipException =
  OperationNotEnabledException;

export type InvalidSmsRoleTrustRelationshipException =
  typeof InvalidSmsRoleTrustRelationshipException.Type;

export const PreconditionNotMetException = OperationNotEnabledException;

export type PreconditionNotMetException =
  typeof PreconditionNotMetException.Type;

export const UnsupportedUserStateException = OperationNotEnabledException;

export type UnsupportedUserStateException =
  typeof UnsupportedUserStateException.Type;

export const UsernameExistsException = OperationNotEnabledException;

export type UsernameExistsException = typeof UsernameExistsException.Type;

export const UserNotConfirmedException = OperationNotEnabledException;

export type UserNotConfirmedException = typeof UserNotConfirmedException.Type;

export const AliasExistsException = OperationNotEnabledException;

export type AliasExistsException = typeof AliasExistsException.Type;

export const InvalidUserPoolConfigurationException =
  OperationNotEnabledException;

export type InvalidUserPoolConfigurationException =
  typeof InvalidUserPoolConfigurationException.Type;

export const InvalidEmailRoleAccessPolicyException =
  OperationNotEnabledException;

export type InvalidEmailRoleAccessPolicyException =
  typeof InvalidEmailRoleAccessPolicyException.Type;

export const MFAMethodNotFoundException = OperationNotEnabledException;

export type MFAMethodNotFoundException = typeof MFAMethodNotFoundException.Type;

export const PasswordResetRequiredException = OperationNotEnabledException;

export type PasswordResetRequiredException =
  typeof PasswordResetRequiredException.Type;

export const UnsupportedOperationException = OperationNotEnabledException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const FeatureUnavailableInTierException = OperationNotEnabledException;

export type FeatureUnavailableInTierException =
  typeof FeatureUnavailableInTierException.Type;

export const UserPoolAddOnNotEnabledException = OperationNotEnabledException;

export type UserPoolAddOnNotEnabledException =
  typeof UserPoolAddOnNotEnabledException.Type;

export const CodeMismatchException = OperationNotEnabledException;

export type CodeMismatchException = typeof CodeMismatchException.Type;

export const ExpiredCodeException = OperationNotEnabledException;

export type ExpiredCodeException = typeof ExpiredCodeException.Type;

export const PasswordHistoryPolicyViolationException =
  OperationNotEnabledException;

export type PasswordHistoryPolicyViolationException =
  typeof PasswordHistoryPolicyViolationException.Type;

export const SoftwareTokenMFANotFoundException = OperationNotEnabledException;

export type SoftwareTokenMFANotFoundException =
  typeof SoftwareTokenMFANotFoundException.Type;

export const ConcurrentModificationException = OperationNotEnabledException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const ForbiddenException = OperationNotEnabledException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const WebAuthnChallengeNotFoundException = OperationNotEnabledException;

export type WebAuthnChallengeNotFoundException =
  typeof WebAuthnChallengeNotFoundException.Type;

export const WebAuthnClientMismatchException = OperationNotEnabledException;

export type WebAuthnClientMismatchException =
  typeof WebAuthnClientMismatchException.Type;

export const WebAuthnCredentialNotSupportedException =
  OperationNotEnabledException;

export type WebAuthnCredentialNotSupportedException =
  typeof WebAuthnCredentialNotSupportedException.Type;

export const WebAuthnNotEnabledException = OperationNotEnabledException;

export type WebAuthnNotEnabledException =
  typeof WebAuthnNotEnabledException.Type;

export const WebAuthnOriginNotAllowedException = OperationNotEnabledException;

export type WebAuthnOriginNotAllowedException =
  typeof WebAuthnOriginNotAllowedException.Type;

export const WebAuthnRelyingPartyMismatchException =
  OperationNotEnabledException;

export type WebAuthnRelyingPartyMismatchException =
  typeof WebAuthnRelyingPartyMismatchException.Type;

export const ConfirmDeviceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserConfirmationNecessary: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type ConfirmDeviceResponse = typeof ConfirmDeviceResponse.Type;

export const DeviceKeyExistsException = OperationNotEnabledException;

export type DeviceKeyExistsException = typeof DeviceKeyExistsException.Type;

export const GroupExistsException = OperationNotEnabledException;

export type GroupExistsException = typeof GroupExistsException.Type;

export const DuplicateProviderException = OperationNotEnabledException;

export type DuplicateProviderException = typeof DuplicateProviderException.Type;

export const ManagedLoginBrandingExistsException = OperationNotEnabledException;

export type ManagedLoginBrandingExistsException =
  typeof ManagedLoginBrandingExistsException.Type;

export const TermsExistsException = OperationNotEnabledException;

export type TermsExistsException = typeof TermsExistsException.Type;

export const UserPoolTaggingException = OperationNotEnabledException;

export type UserPoolTaggingException = typeof UserPoolTaggingException.Type;

export const TierChangeNotAllowedException = OperationNotEnabledException;

export type TierChangeNotAllowedException =
  typeof TierChangeNotAllowedException.Type;

export const InvalidOAuthFlowException = OperationNotEnabledException;

export type InvalidOAuthFlowException = typeof InvalidOAuthFlowException.Type;

export const ScopeDoesNotExistException = OperationNotEnabledException;

export type ScopeDoesNotExistException = typeof ScopeDoesNotExistException.Type;

export const UnsupportedIdentityProviderException =
  OperationNotEnabledException;

export type UnsupportedIdentityProviderException =
  typeof UnsupportedIdentityProviderException.Type;

export const RefreshTokenReuseException = OperationNotEnabledException;

export type RefreshTokenReuseException = typeof RefreshTokenReuseException.Type;

export const UnsupportedTokenTypeException = OperationNotEnabledException;

export type UnsupportedTokenTypeException =
  typeof UnsupportedTokenTypeException.Type;

export const UnauthorizedException = OperationNotEnabledException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const StartWebAuthnRegistrationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CredentialCreationOptions: Schema.Json.annotate({
        expected: "JSON value",
      }),
    }),
  );

export type StartWebAuthnRegistrationResponse =
  typeof StartWebAuthnRegistrationResponse.Type;

export const WebAuthnConfigurationMissingException =
  OperationNotEnabledException;

export type WebAuthnConfigurationMissingException =
  typeof WebAuthnConfigurationMissingException.Type;

export const ServiceQuotaExceededException = OperationNotEnabledException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const EnableSoftwareTokenMFAException = OperationNotEnabledException;

export type EnableSoftwareTokenMFAException =
  typeof EnableSoftwareTokenMFAException.Type;

export const UserPoolIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(55).annotate({
      expected: "a string with at most 55 code points",
    }),
    schemaPattern.annotate({ identifier: "UserPoolIdType" }),
  ),
);

export type UserPoolIdType = typeof UserPoolIdType.Type;

export const ClientIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ClientIdType" }),
  ),
);

export type ClientIdType = typeof ClientIdType.Type;

export const ClientSecretType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(24).annotate({
      expected: "a string with at least 24 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ClientSecretType" }),
  ),
);

export type ClientSecretType = typeof ClientSecretType.Type;

export const UsernameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "UsernameType" }),
  ),
);

export type UsernameType = typeof UsernameType.Type;

export const GroupNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "GroupNameType" }),
  ),
);

export type GroupNameType = typeof GroupNameType.Type;

export const PasswordType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_4.annotate({ identifier: "PasswordType" }),
  ),
);

export type PasswordType = typeof PasswordType.Type;

export const MessageActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("RESEND"), Schema.Literal("SUPPRESS")]).annotate(
    { identifier: "MessageActionType" },
  ),
);

export type MessageActionType = typeof MessageActionType.Type;

export const DeliveryMediumType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("SMS"), Schema.Literal("EMAIL")]).annotate({
    identifier: "DeliveryMediumType",
  }),
);

export type DeliveryMediumType = typeof DeliveryMediumType.Type;

export const AttributeNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_5.annotate({ identifier: "AttributeNameType" }),
  ),
);

export type AttributeNameType = typeof AttributeNameType.Type;

export const StringType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(131072).annotate({
      identifier: "StringType",
      expected: "a string with at most 131072 code points",
    }),
  ),
);

export type StringType = typeof StringType.Type;

export const DeviceKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(55).annotate({
      expected: "a string with at most 55 code points",
    }),
    schemaPattern_6.annotate({ identifier: "DeviceKeyType" }),
  ),
);

export type DeviceKeyType = typeof DeviceKeyType.Type;

export const UserStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("UNCONFIRMED"),
    Schema.Literal("CONFIRMED"),
    Schema.Literal("ARCHIVED"),
    Schema.Literal("COMPROMISED"),
    Schema.Literal("UNKNOWN"),
    Schema.Literal("RESET_REQUIRED"),
    Schema.Literal("FORCE_CHANGE_PASSWORD"),
    Schema.Literal("EXTERNAL_PROVIDER"),
  ]).annotate({ identifier: "UserStatusType" }),
);

export type UserStatusType = typeof UserStatusType.Type;

export const AuthFactorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PASSWORD"),
    Schema.Literal("EMAIL_OTP"),
    Schema.Literal("SMS_OTP"),
    Schema.Literal("WEB_AUTHN"),
    Schema.Literal("SOFTWARE_TOKEN"),
  ]).annotate({ identifier: "AuthFactorType" }),
);

export type AuthFactorType = typeof AuthFactorType.Type;

export const AuthFlowType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("USER_SRP_AUTH"),
    Schema.Literal("REFRESH_TOKEN_AUTH"),
    Schema.Literal("REFRESH_TOKEN"),
    Schema.Literal("CUSTOM_AUTH"),
    Schema.Literal("ADMIN_NO_SRP_AUTH"),
    Schema.Literal("USER_PASSWORD_AUTH"),
    Schema.Literal("ADMIN_USER_PASSWORD_AUTH"),
    Schema.Literal("USER_AUTH"),
  ]).annotate({ identifier: "AuthFlowType" }),
);

export type AuthFlowType = typeof AuthFlowType.Type;

export const SessionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "SessionType",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type SessionType = typeof SessionType.Type;

export const ChallengeNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SMS_MFA"),
    Schema.Literal("EMAIL_OTP"),
    Schema.Literal("SOFTWARE_TOKEN_MFA"),
    Schema.Literal("SELECT_MFA_TYPE"),
    Schema.Literal("MFA_SETUP"),
    Schema.Literal("PASSWORD_VERIFIER"),
    Schema.Literal("CUSTOM_CHALLENGE"),
    Schema.Literal("SELECT_CHALLENGE"),
    Schema.Literal("DEVICE_SRP_AUTH"),
    Schema.Literal("DEVICE_PASSWORD_VERIFIER"),
    Schema.Literal("ADMIN_NO_SRP_AUTH"),
    Schema.Literal("NEW_PASSWORD_REQUIRED"),
    Schema.Literal("SMS_OTP"),
    Schema.Literal("PASSWORD"),
    Schema.Literal("WEB_AUTHN"),
    Schema.Literal("PASSWORD_SRP"),
  ]).annotate({ identifier: "ChallengeNameType" }),
);

export type ChallengeNameType = typeof ChallengeNameType.Type;

export const SearchPaginationTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    schemaPattern_4.annotate({ identifier: "SearchPaginationTokenType" }),
  ),
);

export type SearchPaginationTokenType = typeof SearchPaginationTokenType.Type;

export const PaginationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
    schemaPattern_4.annotate({ identifier: "PaginationKey" }),
  ),
);

export type PaginationKey = typeof PaginationKey.Type;

export const SMSMfaSettingsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    PreferredMfa: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "SMSMfaSettingsType" }),
);

export type SMSMfaSettingsType = typeof SMSMfaSettingsType.Type;

export const SoftwareTokenMfaSettingsType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
      PreferredMfa: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "SoftwareTokenMfaSettingsType" }),
);

export type SoftwareTokenMfaSettingsType =
  typeof SoftwareTokenMfaSettingsType.Type;

export const EmailMfaSettingsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    PreferredMfa: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "EmailMfaSettingsType" }),
);

export type EmailMfaSettingsType = typeof EmailMfaSettingsType.Type;

export const WebAuthnMfaSettingsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "WebAuthnMfaSettingsType" }),
);

export type WebAuthnMfaSettingsType = typeof WebAuthnMfaSettingsType.Type;

export const EventIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern_7.annotate({ identifier: "EventIdType" }),
  ),
);

export type EventIdType = typeof EventIdType.Type;

export const FeedbackValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Valid"), Schema.Literal("Invalid")]).annotate({
    identifier: "FeedbackValueType",
  }),
);

export type FeedbackValueType = typeof FeedbackValueType.Type;

export const DeviceRememberedStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("remembered"),
    Schema.Literal("not_remembered"),
  ]).annotate({ identifier: "DeviceRememberedStatusType" }),
);

export type DeviceRememberedStatusType = typeof DeviceRememberedStatusType.Type;

export const TokenModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    schemaPattern_8.annotate({ identifier: "TokenModelType" }),
  ),
);

export type TokenModelType = typeof TokenModelType.Type;

export const SecretCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(16).annotate({
      expected: "a string with at least 16 code points",
    }),
    schemaPattern_9.annotate({ identifier: "SecretCodeType" }),
  ),
);

export type SecretCodeType = typeof SecretCodeType.Type;

export const DeviceNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "DeviceNameType",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type DeviceNameType = typeof DeviceNameType.Type;

export const SecretHashType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_10.annotate({ identifier: "SecretHashType" }),
  ),
);

export type SecretHashType = typeof SecretHashType.Type;

export const ConfirmationCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ConfirmationCodeType" }),
  ),
);

export type ConfirmationCodeType = typeof ConfirmationCodeType.Type;

export const DescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "DescriptionType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type DescriptionType = typeof DescriptionType.Type;

export const ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_11.annotate({ identifier: "ArnType" }),
  ),
);

export type ArnType = typeof ArnType.Type;

export const ProviderNameTypeV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_12.annotate({ identifier: "ProviderNameTypeV2" }),
  ),
);

export type ProviderNameTypeV2 = typeof ProviderNameTypeV2.Type;

export const IdentityProviderTypeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SAML"),
    Schema.Literal("Facebook"),
    Schema.Literal("Google"),
    Schema.Literal("LoginWithAmazon"),
    Schema.Literal("SignInWithApple"),
    Schema.Literal("OIDC"),
  ]).annotate({ identifier: "IdentityProviderTypeType" }),
);

export type IdentityProviderTypeType = typeof IdentityProviderTypeType.Type;

export const IdpIdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(40).annotate({
      expected: "a string with at most 40 code points",
    }),
    schemaPattern_13.annotate({ identifier: "IdpIdentifierType" }),
  ),
);

export type IdpIdentifierType = typeof IdpIdentifierType.Type;

export const ResourceServerIdentifierType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_15.annotate({ identifier: "ResourceServerIdentifierType" }),
    ),
);

export type ResourceServerIdentifierType =
  typeof ResourceServerIdentifierType.Type;

export const ResourceServerNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_16.annotate({ identifier: "ResourceServerNameType" }),
  ),
);

export type ResourceServerNameType = typeof ResourceServerNameType.Type;

export const TermsNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_17.annotate({ identifier: "TermsNameType" }),
  ),
);

export type TermsNameType = typeof TermsNameType.Type;

export const TermsSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("LINK").annotate({ identifier: "TermsSourceType" }),
);

export type TermsSourceType = typeof TermsSourceType.Type;

export const TermsEnforcementType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("NONE").annotate({ identifier: "TermsEnforcementType" }),
);

export type TermsEnforcementType = typeof TermsEnforcementType.Type;

export const UserImportJobNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_16.annotate({ identifier: "UserImportJobNameType" }),
  ),
);

export type UserImportJobNameType = typeof UserImportJobNameType.Type;

export const PasswordHashingAlgorithmType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("BCRYPT"),
      Schema.Literal("SCRYPT"),
      Schema.Literal("ARGON2ID"),
      Schema.Literal("PBKDF2_SHA256"),
    ]).annotate({ identifier: "PasswordHashingAlgorithmType" }),
);

export type PasswordHashingAlgorithmType =
  typeof PasswordHashingAlgorithmType.Type;

export const UserPoolNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_16.annotate({ identifier: "UserPoolNameType" }),
  ),
);

export type UserPoolNameType = typeof UserPoolNameType.Type;

export const DeletionProtectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("INACTIVE")]).annotate(
    { identifier: "DeletionProtectionType" },
  ),
);

export type DeletionProtectionType = typeof DeletionProtectionType.Type;

export const VerifiedAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("phone_number"),
    Schema.Literal("email"),
  ]).annotate({ identifier: "VerifiedAttributeType" }),
);

export type VerifiedAttributeType = typeof VerifiedAttributeType.Type;

export const AliasAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("phone_number"),
    Schema.Literal("email"),
    Schema.Literal("preferred_username"),
  ]).annotate({ identifier: "AliasAttributeType" }),
);

export type AliasAttributeType = typeof AliasAttributeType.Type;

export const UsernameAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("phone_number"),
    Schema.Literal("email"),
  ]).annotate({ identifier: "UsernameAttributeType" }),
);

export type UsernameAttributeType = typeof UsernameAttributeType.Type;

export const SmsVerificationMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(140).annotate({
      expected: "a string with at most 140 code points",
    }),
    schemaPattern_19.annotate({ identifier: "SmsVerificationMessageType" }),
  ),
);

export type SmsVerificationMessageType = typeof SmsVerificationMessageType.Type;

export const EmailVerificationMessageType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
      Schema.isMaxCodePoints(20000).annotate({
        expected: "a string with at most 20000 code points",
      }),
      schemaPattern_20.annotate({ identifier: "EmailVerificationMessageType" }),
    ),
);

export type EmailVerificationMessageType =
  typeof EmailVerificationMessageType.Type;

export const EmailVerificationSubjectType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
      schemaPattern_21.annotate({ identifier: "EmailVerificationSubjectType" }),
    ),
);

export type EmailVerificationSubjectType =
  typeof EmailVerificationSubjectType.Type;

export const UserPoolMfaType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OFF"),
    Schema.Literal("ON"),
    Schema.Literal("OPTIONAL"),
  ]).annotate({ identifier: "UserPoolMfaType" }),
);

export type UserPoolMfaType = typeof UserPoolMfaType.Type;

export const DeviceConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChallengeRequiredOnNewDevice: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    DeviceOnlyRememberedOnUserPrompt: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "DeviceConfigurationType" }),
);

export type DeviceConfigurationType = typeof DeviceConfigurationType.Type;

export const UsernameConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CaseSensitive: Schema.Boolean,
  }).annotate({ identifier: "UsernameConfigurationType" }),
);

export type UsernameConfigurationType = typeof UsernameConfigurationType.Type;

export const UserPoolTierType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LITE"),
    Schema.Literal("ESSENTIALS"),
    Schema.Literal("PLUS"),
  ]).annotate({ identifier: "UserPoolTierType" }),
);

export type UserPoolTierType = typeof UserPoolTierType.Type;

export const ClientNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_16.annotate({ identifier: "ClientNameType" }),
  ),
);

export type ClientNameType = typeof ClientNameType.Type;

export const ClientPermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ClientPermissionType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ClientPermissionType = typeof ClientPermissionType.Type;

export const ExplicitAuthFlowsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ADMIN_NO_SRP_AUTH"),
    Schema.Literal("CUSTOM_AUTH_FLOW_ONLY"),
    Schema.Literal("USER_PASSWORD_AUTH"),
    Schema.Literal("ALLOW_ADMIN_USER_PASSWORD_AUTH"),
    Schema.Literal("ALLOW_CUSTOM_AUTH"),
    Schema.Literal("ALLOW_USER_PASSWORD_AUTH"),
    Schema.Literal("ALLOW_USER_SRP_AUTH"),
    Schema.Literal("ALLOW_REFRESH_TOKEN_AUTH"),
    Schema.Literal("ALLOW_USER_AUTH"),
  ]).annotate({ identifier: "ExplicitAuthFlowsType" }),
);

export type ExplicitAuthFlowsType = typeof ExplicitAuthFlowsType.Type;

export const ProviderNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_23.annotate({ identifier: "ProviderNameType" }),
  ),
);

export type ProviderNameType = typeof ProviderNameType.Type;

export const RedirectUrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_3.annotate({ identifier: "RedirectUrlType" }),
  ),
);

export type RedirectUrlType = typeof RedirectUrlType.Type;

export const OAuthFlowType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("code"),
    Schema.Literal("implicit"),
    Schema.Literal("client_credentials"),
  ]).annotate({ identifier: "OAuthFlowType" }),
);

export type OAuthFlowType = typeof OAuthFlowType.Type;

export const ScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_15.annotate({ identifier: "ScopeType" }),
  ),
);

export type ScopeType = typeof ScopeType.Type;

export const PreventUserExistenceErrorTypes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("LEGACY"),
      Schema.Literal("ENABLED"),
    ]).annotate({ identifier: "PreventUserExistenceErrorTypes" }),
);

export type PreventUserExistenceErrorTypes =
  typeof PreventUserExistenceErrorTypes.Type;

export const DomainType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_24.annotate({ identifier: "DomainType" }),
  ),
);

export type DomainType = typeof DomainType.Type;

export const RegionNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(32).annotate({
      identifier: "RegionNameType",
      expected: "a string with at most 32 code points",
    }),
  ),
);

export type RegionNameType = typeof RegionNameType.Type;

export const ManagedLoginBrandingIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_25.annotate({ identifier: "ManagedLoginBrandingIdType" }),
  ),
);

export type ManagedLoginBrandingIdType = typeof ManagedLoginBrandingIdType.Type;

export const TermsIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_25.annotate({ identifier: "TermsIdType" })),
);

export type TermsIdType = typeof TermsIdType.Type;

export const ClientSecretIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ClientSecretIdType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ClientSecretIdType = typeof ClientSecretIdType.Type;

export const UserImportJobIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(55).annotate({
      expected: "a string with at most 55 code points",
    }),
    schemaPattern_26.annotate({ identifier: "UserImportJobIdType" }),
  ),
);

export type UserImportJobIdType = typeof UserImportJobIdType.Type;

export const SoftwareTokenMfaConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "SoftwareTokenMfaConfigType" }),
);

export type SoftwareTokenMfaConfigType = typeof SoftwareTokenMfaConfigType.Type;

export const PaginationKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    schemaPattern_4.annotate({ identifier: "PaginationKeyType" }),
  ),
);

export type PaginationKeyType = typeof PaginationKeyType.Type;

export const UserFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "UserFilterType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type UserFilterType = typeof UserFilterType.Type;

export const CSSType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(131072).annotate({
      identifier: "CSSType",
      expected: "a string with at most 131072 code points",
    }),
  ),
);

export type CSSType = typeof CSSType.Type;

export const ImageFileType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(131072).annotate({
      identifier: "ImageFileType",
      expected: "a string with at most 131072 code points",
    }),
  ),
);

export type ImageFileType = typeof ImageFileType.Type;

export const TagKeysType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKeysType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKeysType = typeof TagKeysType.Type;

export const UpdateReplicaStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("INACTIVE")]).annotate(
    { identifier: "UpdateReplicaStatusType" },
  ),
);

export type UpdateReplicaStatusType = typeof UpdateReplicaStatusType.Type;

export const SoftwareTokenMFAUserCodeType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
      Schema.isMaxCodePoints(6).annotate({
        expected: "a string with at most 6 code points",
      }),
      schemaPattern_27.annotate({ identifier: "SoftwareTokenMFAUserCodeType" }),
    ),
);

export type SoftwareTokenMFAUserCodeType =
  typeof SoftwareTokenMFAUserCodeType.Type;

export const VerifySoftwareTokenResponseType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("SUCCESS"), Schema.Literal("ERROR")]).annotate(
      { identifier: "VerifySoftwareTokenResponseType" },
    ),
);

export type VerifySoftwareTokenResponseType =
  typeof VerifySoftwareTokenResponseType.Type;

export const CustomAttributeNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(27).annotate({
      expected: "a string with at most 27 code points",
    }),
    schemaPattern_3.annotate({ identifier: "CustomAttributeNameType" }),
  ),
);

export type CustomAttributeNameType = typeof CustomAttributeNameType.Type;

export const AttributeDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("String"),
    Schema.Literal("Number"),
    Schema.Literal("DateTime"),
    Schema.Literal("Boolean"),
  ]).annotate({ identifier: "AttributeDataType" }),
);

export type AttributeDataType = typeof AttributeDataType.Type;

export const AttributeValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "AttributeValueType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type AttributeValueType = typeof AttributeValueType.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SignIn"),
    Schema.Literal("SignUp"),
    Schema.Literal("ForgotPassword"),
    Schema.Literal("PasswordChange"),
    Schema.Literal("ResendCode"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const EventResponseType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pass"),
    Schema.Literal("Fail"),
    Schema.Literal("InProgress"),
  ]).annotate({ identifier: "EventResponseType" }),
);

export type EventResponseType = typeof EventResponseType.Type;

export const AcrValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_15.annotate({ identifier: "AcrValueType" }),
  ),
);

export type AcrValueType = typeof AcrValueType.Type;

export const AssetCategoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FAVICON_ICO"),
    Schema.Literal("FAVICON_SVG"),
    Schema.Literal("EMAIL_GRAPHIC"),
    Schema.Literal("SMS_GRAPHIC"),
    Schema.Literal("AUTH_APP_GRAPHIC"),
    Schema.Literal("PASSWORD_GRAPHIC"),
    Schema.Literal("PASSKEY_GRAPHIC"),
    Schema.Literal("PAGE_HEADER_LOGO"),
    Schema.Literal("PAGE_HEADER_BACKGROUND"),
    Schema.Literal("PAGE_FOOTER_LOGO"),
    Schema.Literal("PAGE_FOOTER_BACKGROUND"),
    Schema.Literal("PAGE_BACKGROUND"),
    Schema.Literal("FORM_BACKGROUND"),
    Schema.Literal("FORM_LOGO"),
    Schema.Literal("IDP_BUTTON_ICON"),
  ]).annotate({ identifier: "AssetCategoryType" }),
);

export type AssetCategoryType = typeof AssetCategoryType.Type;

export const ColorSchemeModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LIGHT"),
    Schema.Literal("DARK"),
    Schema.Literal("DYNAMIC"),
  ]).annotate({ identifier: "ColorSchemeModeType" }),
);

export type ColorSchemeModeType = typeof ColorSchemeModeType.Type;

export const AssetExtensionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ICO"),
    Schema.Literal("JPEG"),
    Schema.Literal("PNG"),
    Schema.Literal("SVG"),
    Schema.Literal("WEBP"),
  ]).annotate({ identifier: "AssetExtensionType" }),
);

export type AssetExtensionType = typeof AssetExtensionType.Type;

export const AssetBytesType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1000000).annotate({
      identifier: "AssetBytesType",
      expected: "a string with at most 1000000 code points",
    }),
  ),
);

export type AssetBytesType = typeof AssetBytesType.Type;

export const ResourceIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(40).annotate({
      expected: "a string with at most 40 code points",
    }),
    schemaPattern_28.annotate({ identifier: "ResourceIdType" }),
  ),
);

export type ResourceIdType = typeof ResourceIdType.Type;

export const ResourceServerScopeNameType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_29.annotate({ identifier: "ResourceServerScopeNameType" }),
    ),
);

export type ResourceServerScopeNameType =
  typeof ResourceServerScopeNameType.Type;

export const ResourceServerScopeDescriptionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        identifier: "ResourceServerScopeDescriptionType",
        expected: "a string with at most 256 code points",
      }),
    ),
  );

export type ResourceServerScopeDescriptionType =
  typeof ResourceServerScopeDescriptionType.Type;

export const LinkUrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_3.annotate({ identifier: "LinkUrlType" }),
  ),
);

export type LinkUrlType = typeof LinkUrlType.Type;

export const PreSignedUrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "PreSignedUrlType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type PreSignedUrlType = typeof PreSignedUrlType.Type;

export const UserImportJobStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Created"),
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Stopping"),
    Schema.Literal("Expired"),
    Schema.Literal("Stopped"),
    Schema.Literal("Failed"),
    Schema.Literal("Succeeded"),
  ]).annotate({ identifier: "UserImportJobStatusType" }),
);

export type UserImportJobStatusType = typeof UserImportJobStatusType.Type;

export const CompletionMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_30.annotate({ identifier: "CompletionMessageType" }),
  ),
);

export type CompletionMessageType = typeof CompletionMessageType.Type;

export const PasswordPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MinimumLength: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(6).annotate({
          expected: "a value greater than or equal to 6",
        }),
        Schema.isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
    ),
    RequireUppercase: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RequireLowercase: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RequireNumbers: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RequireSymbols: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    PasswordHistorySize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TemporaryPasswordValidityDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
  }).annotate({ identifier: "PasswordPolicyType" }),
);

export type PasswordPolicyType = typeof PasswordPolicyType.Type;

export const EmailVerificationMessageByLinkType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
      Schema.isMaxCodePoints(20000).annotate({
        expected: "a string with at most 20000 code points",
      }),
      schemaPattern_31.annotate({
        identifier: "EmailVerificationMessageByLinkType",
      }),
    ),
  );

export type EmailVerificationMessageByLinkType =
  typeof EmailVerificationMessageByLinkType.Type;

export const EmailVerificationSubjectByLinkType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
      schemaPattern_21.annotate({
        identifier: "EmailVerificationSubjectByLinkType",
      }),
    ),
  );

export type EmailVerificationSubjectByLinkType =
  typeof EmailVerificationSubjectByLinkType.Type;

export const DefaultEmailOptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CONFIRM_WITH_LINK"),
    Schema.Literal("CONFIRM_WITH_CODE"),
  ]).annotate({ identifier: "DefaultEmailOptionType" }),
);

export type DefaultEmailOptionType = typeof DefaultEmailOptionType.Type;

export const EmailAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_32.annotate({ identifier: "EmailAddressType" }),
  ),
);

export type EmailAddressType = typeof EmailAddressType.Type;

export const EmailSendingAccountType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COGNITO_DEFAULT"),
    Schema.Literal("DEVELOPER"),
  ]).annotate({ identifier: "EmailSendingAccountType" }),
);

export type EmailSendingAccountType = typeof EmailSendingAccountType.Type;

export const SESConfigurationSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_33.annotate({ identifier: "SESConfigurationSet" }),
  ),
);

export type SESConfigurationSet = typeof SESConfigurationSet.Type;

export const RegionCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(32).annotate({
      identifier: "RegionCodeType",
      expected: "a string with at most 32 code points",
    }),
  ),
);

export type RegionCodeType = typeof RegionCodeType.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValueType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const AdvancedSecurityModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OFF"),
    Schema.Literal("AUDIT"),
    Schema.Literal("ENFORCED"),
  ]).annotate({ identifier: "AdvancedSecurityModeType" }),
);

export type AdvancedSecurityModeType = typeof AdvancedSecurityModeType.Type;

export const EncryptionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS_OWNED_KEY"),
    Schema.Literal("CUSTOMER_MANAGED_KEY"),
  ]).annotate({ identifier: "EncryptionKeyType" }),
);

export type EncryptionKeyType = typeof EncryptionKeyType.Type;

export const EncryptionKeyArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_11.annotate({ identifier: "EncryptionKeyArnType" }),
  ),
);

export type EncryptionKeyArnType = typeof EncryptionKeyArnType.Type;

export const IssuerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ORIGINAL"),
    Schema.Literal("UPDATED"),
  ]).annotate({ identifier: "IssuerType" }),
);

export type IssuerType = typeof IssuerType.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "StatusType" }),
);

export type StatusType = typeof StatusType.Type;

export const TimeUnitsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("seconds"),
    Schema.Literal("minutes"),
    Schema.Literal("hours"),
    Schema.Literal("days"),
  ]).annotate({ identifier: "TimeUnitsType" }),
);

export type TimeUnitsType = typeof TimeUnitsType.Type;

export const HexStringType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_34.annotate({ identifier: "HexStringType" }),
  ),
);

export type HexStringType = typeof HexStringType.Type;

export const FeatureType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "FeatureType" }),
);

export type FeatureType = typeof FeatureType.Type;

export const SecurityPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TLS_V1"),
    Schema.Literal("TLS_V1_2_2021"),
    Schema.Literal("TLS_V1_3_2025"),
  ]).annotate({ identifier: "SecurityPolicyType" }),
);

export type SecurityPolicyType = typeof SecurityPolicyType.Type;

export const ReplicaStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("INACTIVE"),
    Schema.Literal("DELETING"),
  ]).annotate({ identifier: "ReplicaStatusType" }),
);

export type ReplicaStatusType = typeof ReplicaStatusType.Type;

export const ReplicaRoleType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PRIMARY"),
    Schema.Literal("SECONDARY"),
  ]).annotate({ identifier: "ReplicaRoleType" }),
);

export type ReplicaRoleType = typeof ReplicaRoleType.Type;

export const AWSAccountIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_27.annotate({ identifier: "AWSAccountIdType" }),
  ),
);

export type AWSAccountIdType = typeof AWSAccountIdType.Type;

export const S3BucketType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_35.annotate({ identifier: "S3BucketType" }),
  ),
);

export type S3BucketType = typeof S3BucketType.Type;

export const DomainVersionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(20).annotate({
      identifier: "DomainVersionType",
      expected: "a string with at most 20 code points",
    }),
  ),
);

export type DomainVersionType = typeof DomainVersionType.Type;

export const DomainStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("UPDATING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "DomainStatusType" }),
);

export type DomainStatusType = typeof DomainStatusType.Type;

export const LimitClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("API_CATEGORY").annotate({ identifier: "LimitClass" }),
);

export type LimitClass = typeof LimitClass.Type;

export const EmailMfaMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(20000).annotate({
      expected: "a string with at most 20000 code points",
    }),
    schemaPattern_20.annotate({ identifier: "EmailMfaMessageType" }),
  ),
);

export type EmailMfaMessageType = typeof EmailMfaMessageType.Type;

export const EmailMfaSubjectType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_21.annotate({ identifier: "EmailMfaSubjectType" }),
  ),
);

export type EmailMfaSubjectType = typeof EmailMfaSubjectType.Type;

export const RelyingPartyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(127).annotate({
      identifier: "RelyingPartyIdType",
      expected: "a string with at most 127 code points",
    }),
  ),
);

export type RelyingPartyIdType = typeof RelyingPartyIdType.Type;

export const UserVerificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("required"),
    Schema.Literal("preferred"),
  ]).annotate({ identifier: "UserVerificationType" }),
);

export type UserVerificationType = typeof UserVerificationType.Type;

export const WebAuthnFactorConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("SINGLE_FACTOR"),
      Schema.Literal("MULTI_FACTOR_WITH_USER_VERIFICATION"),
    ]).annotate({ identifier: "WebAuthnFactorConfigurationType" }),
);

export type WebAuthnFactorConfigurationType =
  typeof WebAuthnFactorConfigurationType.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ERROR"), Schema.Literal("INFO")]).annotate({
    identifier: "LogLevel",
  }),
);

export type LogLevel = typeof LogLevel.Type;

export const EventSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("userNotification"),
    Schema.Literal("userAuthEvents"),
  ]).annotate({ identifier: "EventSourceName" }),
);

export type EventSourceName = typeof EventSourceName.Type;

export const EventFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SIGN_IN"),
    Schema.Literal("PASSWORD_CHANGE"),
    Schema.Literal("SIGN_UP"),
  ]).annotate({ identifier: "EventFilterType" }),
);

export type EventFilterType = typeof EventFilterType.Type;

export const RiskDecisionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NoRisk"),
    Schema.Literal("AccountTakeover"),
    Schema.Literal("Block"),
  ]).annotate({ identifier: "RiskDecisionType" }),
);

export type RiskDecisionType = typeof RiskDecisionType.Type;

export const RiskLevelType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Low"),
    Schema.Literal("Medium"),
    Schema.Literal("High"),
  ]).annotate({ identifier: "RiskLevelType" }),
);

export type RiskLevelType = typeof RiskLevelType.Type;

export const ChallengeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Password"), Schema.Literal("Mfa")]).annotate({
    identifier: "ChallengeName",
  }),
);

export type ChallengeName = typeof ChallengeName.Type;

export const ChallengeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Success"), Schema.Literal("Failure")]).annotate(
    { identifier: "ChallengeResponse" },
  ),
);

export type ChallengeResponse = typeof ChallengeResponse.Type;

export const PreTokenGenerationLambdaVersionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("V1_0"),
      Schema.Literal("V2_0"),
      Schema.Literal("V3_0"),
    ]).annotate({ identifier: "PreTokenGenerationLambdaVersionType" }),
  );

export type PreTokenGenerationLambdaVersionType =
  typeof PreTokenGenerationLambdaVersionType.Type;

export const CustomSMSSenderLambdaVersionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("V1_0").annotate({
      identifier: "CustomSMSSenderLambdaVersionType",
    }),
  );

export type CustomSMSSenderLambdaVersionType =
  typeof CustomSMSSenderLambdaVersionType.Type;

export const CustomEmailSenderLambdaVersionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("V1_0").annotate({
      identifier: "CustomEmailSenderLambdaVersionType",
    }),
  );

export type CustomEmailSenderLambdaVersionType =
  typeof CustomEmailSenderLambdaVersionType.Type;

export const InboundFederationLambdaVersionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("V1_0").annotate({
      identifier: "InboundFederationLambdaVersionType",
    }),
  );

export type InboundFederationLambdaVersionType =
  typeof InboundFederationLambdaVersionType.Type;

export const SmsInviteMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(140).annotate({
      expected: "a string with at most 140 code points",
    }),
    schemaPattern_36.annotate({ identifier: "SmsInviteMessageType" }),
  ),
);

export type SmsInviteMessageType = typeof SmsInviteMessageType.Type;

export const EmailInviteMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(20000).annotate({
      expected: "a string with at most 20000 code points",
    }),
    schemaPattern_37.annotate({ identifier: "EmailInviteMessageType" }),
  ),
);

export type EmailInviteMessageType = typeof EmailInviteMessageType.Type;

export const AdvancedSecurityEnabledModeType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("AUDIT"),
      Schema.Literal("ENFORCED"),
    ]).annotate({ identifier: "AdvancedSecurityEnabledModeType" }),
);

export type AdvancedSecurityEnabledModeType =
  typeof AdvancedSecurityEnabledModeType.Type;

export const RecoveryOptionNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("verified_email"),
    Schema.Literal("verified_phone_number"),
    Schema.Literal("admin_only"),
  ]).annotate({ identifier: "RecoveryOptionNameType" }),
);

export type RecoveryOptionNameType = typeof RecoveryOptionNameType.Type;

export const HealthCheckIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "HealthCheckIdType",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type HealthCheckIdType = typeof HealthCheckIdType.Type;

export const S3ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_38.annotate({ identifier: "S3ArnType" }),
  ),
);

export type S3ArnType = typeof S3ArnType.Type;

export const CompromisedCredentialsEventActionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("BLOCK"),
      Schema.Literal("NO_ACTION"),
    ]).annotate({ identifier: "CompromisedCredentialsEventActionType" }),
  );

export type CompromisedCredentialsEventActionType =
  typeof CompromisedCredentialsEventActionType.Type;

export const EmailNotificationSubjectType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
      schemaPattern_21.annotate({ identifier: "EmailNotificationSubjectType" }),
    ),
);

export type EmailNotificationSubjectType =
  typeof EmailNotificationSubjectType.Type;

export const EmailNotificationBodyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(20000).annotate({
      expected: "a string with at most 20000 code points",
    }),
    schemaPattern_39.annotate({ identifier: "EmailNotificationBodyType" }),
  ),
);

export type EmailNotificationBodyType = typeof EmailNotificationBodyType.Type;

export const AccountTakeoverEventActionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("BLOCK"),
      Schema.Literal("MFA_IF_CONFIGURED"),
      Schema.Literal("MFA_REQUIRED"),
      Schema.Literal("NO_ACTION"),
    ]).annotate({ identifier: "AccountTakeoverEventActionType" }),
);

export type AccountTakeoverEventActionType =
  typeof AccountTakeoverEventActionType.Type;

export const DeleteUserPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
  }),
);

export type DeleteUserPoolRequest = typeof DeleteUserPoolRequest.Type;

export const DescribeUserPoolRequest = DeleteUserPoolRequest;

export type DescribeUserPoolRequest = typeof DescribeUserPoolRequest.Type;

export const GetCSVHeaderRequest = DeleteUserPoolRequest;

export type GetCSVHeaderRequest = typeof GetCSVHeaderRequest.Type;

export const GetLogDeliveryConfigurationRequest = DeleteUserPoolRequest;

export type GetLogDeliveryConfigurationRequest =
  typeof GetLogDeliveryConfigurationRequest.Type;

export const GetSigningCertificateRequest = DeleteUserPoolRequest;

export type GetSigningCertificateRequest =
  typeof GetSigningCertificateRequest.Type;

export const GetUserPoolMfaConfigRequest = DeleteUserPoolRequest;

export type GetUserPoolMfaConfigRequest =
  typeof GetUserPoolMfaConfigRequest.Type;

export const DeleteUserPoolClientRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
    }),
);

export type DeleteUserPoolClientRequest =
  typeof DeleteUserPoolClientRequest.Type;

export const DescribeManagedLoginBrandingByClientRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ReturnMergedResources: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
  );

export type DescribeManagedLoginBrandingByClientRequest =
  typeof DescribeManagedLoginBrandingByClientRequest.Type;

export const DescribeRiskConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: Schema.optionalKey(ClientIdType),
    }),
  );

export type DescribeRiskConfigurationRequest =
  typeof DescribeRiskConfigurationRequest.Type;

export const DescribeUserPoolClientRequest = DeleteUserPoolClientRequest;

export type DescribeUserPoolClientRequest =
  typeof DescribeUserPoolClientRequest.Type;

export const GetUICustomizationRequest = DescribeRiskConfigurationRequest;

export type GetUICustomizationRequest = typeof GetUICustomizationRequest.Type;

export const AddUserPoolClientSecretRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ClientSecret: Schema.optionalKey(ClientSecretType),
    }),
);

export type AddUserPoolClientSecretRequest =
  typeof AddUserPoolClientSecretRequest.Type;

export const AdminDeleteSoftwareTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
    }),
);

export type AdminDeleteSoftwareTokenRequest =
  typeof AdminDeleteSoftwareTokenRequest.Type;

export const AdminDeleteUserRequest = AdminDeleteSoftwareTokenRequest;

export type AdminDeleteUserRequest = typeof AdminDeleteUserRequest.Type;

export const AdminDisableUserRequest = AdminDeleteSoftwareTokenRequest;

export type AdminDisableUserRequest = typeof AdminDisableUserRequest.Type;

export const AdminEnableUserRequest = AdminDeleteSoftwareTokenRequest;

export type AdminEnableUserRequest = typeof AdminEnableUserRequest.Type;

export const AdminGetUserRequest = AdminDeleteSoftwareTokenRequest;

export type AdminGetUserRequest = typeof AdminGetUserRequest.Type;

export const AdminGetUserAuthFactorsRequest = AdminDeleteSoftwareTokenRequest;

export type AdminGetUserAuthFactorsRequest =
  typeof AdminGetUserAuthFactorsRequest.Type;

export const AdminUserGlobalSignOutRequest = AdminDeleteSoftwareTokenRequest;

export type AdminUserGlobalSignOutRequest =
  typeof AdminUserGlobalSignOutRequest.Type;

export const AdminAddUserToGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
    GroupName: GroupNameType,
  }),
);

export type AdminAddUserToGroupRequest = typeof AdminAddUserToGroupRequest.Type;

export const AdminRemoveUserFromGroupRequest = AdminAddUserToGroupRequest;

export type AdminRemoveUserFromGroupRequest =
  typeof AdminRemoveUserFromGroupRequest.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: GroupNameType,
    UserPoolId: UserPoolIdType,
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const GetGroupRequest = DeleteGroupRequest;

export type GetGroupRequest = typeof GetGroupRequest.Type;

export const AdminSetUserPasswordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      Password: PasswordType,
      Permanent: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
);

export type AdminSetUserPasswordRequest =
  typeof AdminSetUserPasswordRequest.Type;

export const AdminDeleteUserAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      UserAttributeNames: Schema.Array(AttributeNameType),
    }),
  );

export type AdminDeleteUserAttributesRequest =
  typeof AdminDeleteUserAttributesRequest.Type;

export const MFAOptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeliveryMedium: Schema.optionalKey(DeliveryMediumType),
    AttributeName: Schema.optionalKey(AttributeNameType),
  }).annotate({ identifier: "MFAOptionType" }),
);

export type MFAOptionType = typeof MFAOptionType.Type;

export const GetCSVHeaderResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    CSVHeader: Schema.optionalKey(Schema.Array(StringType)),
  }),
);

export type GetCSVHeaderResponse = typeof GetCSVHeaderResponse.Type;

export const GetSigningCertificateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Certificate: Schema.optionalKey(StringType),
    }),
);

export type GetSigningCertificateResponse =
  typeof GetSigningCertificateResponse.Type;

export const ListTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(StringType),
  }),
);

export type ListTermsRequest = typeof ListTermsRequest.Type;

export const ClientMetadataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, StringType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ).annotate({
      identifier: "ClientMetadataType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ClientMetadataType = typeof ClientMetadataType.Type;

export const AuthParametersType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, StringType)
    .annotate({ format: "password" })
    .check(
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        ),
      ).annotate({
        identifier: "AuthParametersType",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AuthParametersType = typeof AuthParametersType.Type;

export const AnalyticsMetadataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AnalyticsEndpointId: Schema.optionalKey(StringType),
  }).annotate({ identifier: "AnalyticsMetadataType" }),
);

export type AnalyticsMetadataType = typeof AnalyticsMetadataType.Type;

export const ChallengeParametersType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, StringType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ).annotate({
      identifier: "ChallengeParametersType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ChallengeParametersType = typeof ChallengeParametersType.Type;

export const ChallengeResponsesType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, StringType)
    .annotate({ format: "password" })
    .check(
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        ),
      ).annotate({
        identifier: "ChallengeResponsesType",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ChallengeResponsesType = typeof ChallengeResponsesType.Type;

export const DeviceSecretVerifierConfigType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PasswordVerifier: Schema.optionalKey(StringType),
      Salt: Schema.optionalKey(StringType),
    }).annotate({ identifier: "DeviceSecretVerifierConfigType" }),
);

export type DeviceSecretVerifierConfigType =
  typeof DeviceSecretVerifierConfigType.Type;

export const UserContextDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IpAddress: Schema.optionalKey(StringType),
    EncodedData: Schema.optionalKey(StringType),
  }).annotate({ identifier: "UserContextDataType", format: "password" }),
);

export type UserContextDataType = typeof UserContextDataType.Type;

export const ProviderDetailsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, StringType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ).annotate({
      identifier: "ProviderDetailsType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProviderDetailsType = typeof ProviderDetailsType.Type;

export const AttributeMappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, StringType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
    ).annotate({
      identifier: "AttributeMappingType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeMappingType = typeof AttributeMappingType.Type;

export const CodeDeliveryDetailsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Destination: Schema.optionalKey(StringType),
    DeliveryMedium: Schema.optionalKey(DeliveryMediumType),
    AttributeName: Schema.optionalKey(AttributeNameType),
  }).annotate({ identifier: "CodeDeliveryDetailsType" }),
);

export type CodeDeliveryDetailsType = typeof CodeDeliveryDetailsType.Type;

export const WebAuthnCredentialDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CredentialId: StringType,
      FriendlyCredentialName: StringType,
      RelyingPartyId: StringType,
      AuthenticatorAttachment: Schema.optionalKey(Schema.String),
      AuthenticatorTransports: Schema.Array(Schema.String),
      CreatedAt: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }).annotate({ identifier: "WebAuthnCredentialDescription" }),
);

export type WebAuthnCredentialDescription =
  typeof WebAuthnCredentialDescription.Type;

export const RiskExceptionConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BlockedIPRangeList: Schema.optionalKey(
        Schema.Array(StringType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
      SkippedIPRangeList: Schema.optionalKey(
        Schema.Array(StringType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
    }).annotate({ identifier: "RiskExceptionConfigurationType" }),
);

export type RiskExceptionConfigurationType =
  typeof RiskExceptionConfigurationType.Type;

export const NumberAttributeConstraintsType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MinValue: Schema.optionalKey(StringType),
      MaxValue: Schema.optionalKey(StringType),
    }).annotate({ identifier: "NumberAttributeConstraintsType" }),
);

export type NumberAttributeConstraintsType =
  typeof NumberAttributeConstraintsType.Type;

export const StringAttributeConstraintsType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MinLength: Schema.optionalKey(StringType),
      MaxLength: Schema.optionalKey(StringType),
    }).annotate({ identifier: "StringAttributeConstraintsType" }),
);

export type StringAttributeConstraintsType =
  typeof StringAttributeConstraintsType.Type;

export const HttpHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    headerName: Schema.optionalKey(StringType),
    headerValue: Schema.optionalKey(StringType),
  }).annotate({ identifier: "HttpHeader" }),
);

export type HttpHeader = typeof HttpHeader.Type;

export const EventContextDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IpAddress: Schema.optionalKey(StringType),
    DeviceName: Schema.optionalKey(StringType),
    Timezone: Schema.optionalKey(StringType),
    City: Schema.optionalKey(StringType),
    Country: Schema.optionalKey(StringType),
  }).annotate({ identifier: "EventContextDataType" }),
);

export type EventContextDataType = typeof EventContextDataType.Type;

export const StringToStringMapType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, StringType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ).annotate({
      identifier: "StringToStringMapType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringToStringMapType = typeof StringToStringMapType.Type;

export const AdminForgetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
    DeviceKey: DeviceKeyType,
  }),
);

export type AdminForgetDeviceRequest = typeof AdminForgetDeviceRequest.Type;

export const AdminGetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeviceKey: DeviceKeyType,
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
  }),
);

export type AdminGetDeviceRequest = typeof AdminGetDeviceRequest.Type;

export const NewDeviceMetadataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeviceKey: Schema.optionalKey(DeviceKeyType),
    DeviceGroupKey: Schema.optionalKey(StringType),
  }).annotate({ identifier: "NewDeviceMetadataType" }),
);

export type NewDeviceMetadataType = typeof NewDeviceMetadataType.Type;

export const AdminGetUserAuthFactorsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Username: UsernameType,
      PreferredMfaSetting: Schema.optionalKey(StringType),
      UserMFASettingList: Schema.optionalKey(Schema.Array(StringType)),
      ConfiguredUserAuthFactors: Schema.optionalKey(
        Schema.Array(AuthFactorType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(8).annotate({
            expected: "a value with a length of at most 8",
          }),
        ),
      ),
    }),
);

export type AdminGetUserAuthFactorsResponse =
  typeof AdminGetUserAuthFactorsResponse.Type;

export const GetUserAuthFactorsResponse = AdminGetUserAuthFactorsResponse;

export type GetUserAuthFactorsResponse = typeof GetUserAuthFactorsResponse.Type;

export const SignInPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AllowedFirstAuthFactors: Schema.optionalKey(
      Schema.Array(AuthFactorType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }).annotate({ identifier: "SignInPolicyType" }),
);

export type SignInPolicyType = typeof SignInPolicyType.Type;

export const ConfirmSignUpResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Session: Schema.optionalKey(SessionType),
  }),
);

export type ConfirmSignUpResponse = typeof ConfirmSignUpResponse.Type;

export const AdminListDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    PaginationToken: Schema.optionalKey(SearchPaginationTokenType),
  }),
);

export type AdminListDevicesRequest = typeof AdminListDevicesRequest.Type;

export const AdminListGroupsForUserRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Username: UsernameType,
      UserPoolId: UserPoolIdType,
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(PaginationKey),
    }),
);

export type AdminListGroupsForUserRequest =
  typeof AdminListGroupsForUserRequest.Type;

export const AdminListUserAuthEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(PaginationKey),
    }),
);

export type AdminListUserAuthEventsRequest =
  typeof AdminListUserAuthEventsRequest.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(PaginationKey),
  }),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListUserPoolClientSecretsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      NextToken: Schema.optionalKey(PaginationKey),
    }),
  );

export type ListUserPoolClientSecretsRequest =
  typeof ListUserPoolClientSecretsRequest.Type;

export const ListUserPoolClientsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(PaginationKey),
  }),
);

export type ListUserPoolClientsRequest = typeof ListUserPoolClientsRequest.Type;

export const ListUsersInGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    GroupName: GroupNameType,
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(PaginationKey),
  }),
);

export type ListUsersInGroupRequest = typeof ListUsersInGroupRequest.Type;

export const AdminSetUserMFAPreferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SMSMfaSettings: Schema.optionalKey(SMSMfaSettingsType),
      SoftwareTokenMfaSettings: Schema.optionalKey(
        SoftwareTokenMfaSettingsType,
      ),
      EmailMfaSettings: Schema.optionalKey(EmailMfaSettingsType),
      WebAuthnMfaSettings: Schema.optionalKey(WebAuthnMfaSettingsType),
      Username: UsernameType,
      UserPoolId: UserPoolIdType,
    }),
  );

export type AdminSetUserMFAPreferenceRequest =
  typeof AdminSetUserMFAPreferenceRequest.Type;

export const AdminUpdateAuthEventFeedbackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      EventId: EventIdType,
      FeedbackValue: FeedbackValueType,
    }),
  );

export type AdminUpdateAuthEventFeedbackRequest =
  typeof AdminUpdateAuthEventFeedbackRequest.Type;

export const EventFeedbackType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FeedbackValue: FeedbackValueType,
    Provider: StringType,
    FeedbackDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "EventFeedbackType" }),
);

export type EventFeedbackType = typeof EventFeedbackType.Type;

export const AdminUpdateDeviceStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      DeviceKey: DeviceKeyType,
      DeviceRememberedStatus: Schema.optionalKey(DeviceRememberedStatusType),
    }),
);

export type AdminUpdateDeviceStatusRequest =
  typeof AdminUpdateDeviceStatusRequest.Type;

export const AssociateSoftwareTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccessToken: Schema.optionalKey(TokenModelType),
      Session: Schema.optionalKey(SessionType),
    }),
);

export type AssociateSoftwareTokenRequest =
  typeof AssociateSoftwareTokenRequest.Type;

export const ChangePasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PreviousPassword: Schema.optionalKey(PasswordType),
    ProposedPassword: PasswordType,
    AccessToken: TokenModelType,
  }),
);

export type ChangePasswordRequest = typeof ChangePasswordRequest.Type;

export const CompleteWebAuthnRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccessToken: TokenModelType,
      Credential: Schema.Json.annotate({ expected: "JSON value" }),
    }),
  );

export type CompleteWebAuthnRegistrationRequest =
  typeof CompleteWebAuthnRegistrationRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: TokenModelType,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DeleteUserAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserAttributeNames: Schema.Array(AttributeNameType),
      AccessToken: TokenModelType,
    }),
);

export type DeleteUserAttributesRequest =
  typeof DeleteUserAttributesRequest.Type;

export const DeleteWebAuthnCredentialRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccessToken: TokenModelType,
      CredentialId: StringType,
    }),
);

export type DeleteWebAuthnCredentialRequest =
  typeof DeleteWebAuthnCredentialRequest.Type;

export const ForgetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: Schema.optionalKey(TokenModelType),
    DeviceKey: DeviceKeyType,
  }),
);

export type ForgetDeviceRequest = typeof ForgetDeviceRequest.Type;

export const GetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeviceKey: DeviceKeyType,
    AccessToken: Schema.optionalKey(TokenModelType),
  }),
);

export type GetDeviceRequest = typeof GetDeviceRequest.Type;

export const GetUserRequest = DeleteUserRequest;

export type GetUserRequest = typeof GetUserRequest.Type;

export const GetUserAuthFactorsRequest = DeleteUserRequest;

export type GetUserAuthFactorsRequest = typeof GetUserAuthFactorsRequest.Type;

export const GlobalSignOutRequest = DeleteUserRequest;

export type GlobalSignOutRequest = typeof GlobalSignOutRequest.Type;

export const ListDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: TokenModelType,
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    PaginationToken: Schema.optionalKey(SearchPaginationTokenType),
  }),
);

export type ListDevicesRequest = typeof ListDevicesRequest.Type;

export const ListWebAuthnCredentialsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccessToken: TokenModelType,
      NextToken: Schema.optionalKey(PaginationKey),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListWebAuthnCredentialsRequest =
  typeof ListWebAuthnCredentialsRequest.Type;

export const RevokeTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Token: TokenModelType,
    ClientId: ClientIdType,
    ClientSecret: Schema.optionalKey(ClientSecretType),
  }),
);

export type RevokeTokenRequest = typeof RevokeTokenRequest.Type;

export const SetUserMFAPreferenceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SMSMfaSettings: Schema.optionalKey(SMSMfaSettingsType),
      SoftwareTokenMfaSettings: Schema.optionalKey(
        SoftwareTokenMfaSettingsType,
      ),
      EmailMfaSettings: Schema.optionalKey(EmailMfaSettingsType),
      WebAuthnMfaSettings: Schema.optionalKey(WebAuthnMfaSettingsType),
      AccessToken: TokenModelType,
    }),
);

export type SetUserMFAPreferenceRequest =
  typeof SetUserMFAPreferenceRequest.Type;

export const StartWebAuthnRegistrationRequest = DeleteUserRequest;

export type StartWebAuthnRegistrationRequest =
  typeof StartWebAuthnRegistrationRequest.Type;

export const UpdateAuthEventFeedbackRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      EventId: EventIdType,
      FeedbackToken: TokenModelType,
      FeedbackValue: FeedbackValueType,
    }),
);

export type UpdateAuthEventFeedbackRequest =
  typeof UpdateAuthEventFeedbackRequest.Type;

export const UpdateDeviceStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: TokenModelType,
    DeviceKey: DeviceKeyType,
    DeviceRememberedStatus: Schema.optionalKey(DeviceRememberedStatusType),
  }),
);

export type UpdateDeviceStatusRequest = typeof UpdateDeviceStatusRequest.Type;

export const ClientAuthenticationResultType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccessToken: Schema.optionalKey(TokenModelType),
      ExpiresIn: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      TokenType: Schema.optionalKey(StringType),
    }).annotate({ identifier: "ClientAuthenticationResultType" }),
);

export type ClientAuthenticationResultType =
  typeof ClientAuthenticationResultType.Type;

export const AssociateSoftwareTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SecretCode: Schema.optionalKey(SecretCodeType),
      Session: Schema.optionalKey(SessionType),
    }),
);

export type AssociateSoftwareTokenResponse =
  typeof AssociateSoftwareTokenResponse.Type;

export const VerifyUserAttributeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: TokenModelType,
    AttributeName: AttributeNameType,
    Code: ConfirmationCodeType,
  }),
);

export type VerifyUserAttributeRequest = typeof VerifyUserAttributeRequest.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: GroupNameType,
    UserPoolId: UserPoolIdType,
    Description: Schema.optionalKey(DescriptionType),
    RoleArn: Schema.optionalKey(ArnType),
    Precedence: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ArnType,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UpdateGroupRequest = CreateGroupRequest;

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const GroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: Schema.optionalKey(GroupNameType),
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    Description: Schema.optionalKey(DescriptionType),
    RoleArn: Schema.optionalKey(ArnType),
    Precedence: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "GroupType" }),
);

export type GroupType = typeof GroupType.Type;

export const CloudWatchLogsConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LogGroupArn: Schema.optionalKey(ArnType),
    }).annotate({ identifier: "CloudWatchLogsConfigurationType" }),
);

export type CloudWatchLogsConfigurationType =
  typeof CloudWatchLogsConfigurationType.Type;

export const FirehoseConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamArn: Schema.optionalKey(ArnType),
  }).annotate({ identifier: "FirehoseConfigurationType" }),
);

export type FirehoseConfigurationType = typeof FirehoseConfigurationType.Type;

export const GetIdentityProviderByIdentifierRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      IdpIdentifier: IdpIdentifierType,
    }),
  );

export type GetIdentityProviderByIdentifierRequest =
  typeof GetIdentityProviderByIdentifierRequest.Type;

export const DeleteResourceServerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Identifier: ResourceServerIdentifierType,
    }),
);

export type DeleteResourceServerRequest =
  typeof DeleteResourceServerRequest.Type;

export const DescribeResourceServerRequest = DeleteResourceServerRequest;

export type DescribeResourceServerRequest =
  typeof DescribeResourceServerRequest.Type;

export const DescribeTermsByClientRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientId: ClientIdType,
      UserPoolId: UserPoolIdType,
      TermsName: TermsNameType,
    }),
);

export type DescribeTermsByClientRequest =
  typeof DescribeTermsByClientRequest.Type;

export const CreateUserImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    JobName: UserImportJobNameType,
    UserPoolId: UserPoolIdType,
    CloudWatchLogsRoleArn: ArnType,
    PasswordHashingAlgorithm: Schema.optionalKey(PasswordHashingAlgorithmType),
  }),
);

export type CreateUserImportJobRequest = typeof CreateUserImportJobRequest.Type;

export const UserAttributeUpdateSettingsType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AttributesRequireVerificationBeforeUpdate: Schema.optionalKey(
        Schema.Array(VerifiedAttributeType),
      ),
    }).annotate({ identifier: "UserAttributeUpdateSettingsType" }),
);

export type UserAttributeUpdateSettingsType =
  typeof UserAttributeUpdateSettingsType.Type;

export const UserPoolClientDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientId: Schema.optionalKey(ClientIdType),
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    ClientName: Schema.optionalKey(ClientNameType),
  }).annotate({ identifier: "UserPoolClientDescription" }),
);

export type UserPoolClientDescription = typeof UserPoolClientDescription.Type;

export const DeleteIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ProviderName: ProviderNameType,
    }),
);

export type DeleteIdentityProviderRequest =
  typeof DeleteIdentityProviderRequest.Type;

export const DescribeIdentityProviderRequest = DeleteIdentityProviderRequest;

export type DescribeIdentityProviderRequest =
  typeof DescribeIdentityProviderRequest.Type;

export const ProviderUserIdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProviderName: Schema.optionalKey(ProviderNameType),
    ProviderAttributeName: Schema.optionalKey(StringType),
    ProviderAttributeValue: Schema.optionalKey(StringType),
  }).annotate({ identifier: "ProviderUserIdentifierType" }),
);

export type ProviderUserIdentifierType = typeof ProviderUserIdentifierType.Type;

export const ProviderDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProviderName: Schema.optionalKey(ProviderNameType),
    ProviderType: Schema.optionalKey(IdentityProviderTypeType),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ProviderDescription" }),
);

export type ProviderDescription = typeof ProviderDescription.Type;

export const DeleteUserPoolDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Domain: DomainType,
      UserPoolId: UserPoolIdType,
    }),
);

export type DeleteUserPoolDomainRequest =
  typeof DeleteUserPoolDomainRequest.Type;

export const DescribeUserPoolDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Domain: DomainType,
    }),
);

export type DescribeUserPoolDomainRequest =
  typeof DescribeUserPoolDomainRequest.Type;

export const DeleteUserPoolReplicaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      RegionName: RegionNameType,
    }),
);

export type DeleteUserPoolReplicaRequest =
  typeof DeleteUserPoolReplicaRequest.Type;

export const DeleteManagedLoginBrandingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ManagedLoginBrandingId: ManagedLoginBrandingIdType,
      UserPoolId: UserPoolIdType,
    }),
  );

export type DeleteManagedLoginBrandingRequest =
  typeof DeleteManagedLoginBrandingRequest.Type;

export const DescribeManagedLoginBrandingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ManagedLoginBrandingId: ManagedLoginBrandingIdType,
      ReturnMergedResources: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
  );

export type DescribeManagedLoginBrandingRequest =
  typeof DescribeManagedLoginBrandingRequest.Type;

export const DeleteTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TermsId: TermsIdType,
    UserPoolId: UserPoolIdType,
  }),
);

export type DeleteTermsRequest = typeof DeleteTermsRequest.Type;

export const DescribeTermsRequest = DeleteTermsRequest;

export type DescribeTermsRequest = typeof DescribeTermsRequest.Type;

export const TermsDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TermsId: TermsIdType,
    TermsName: TermsNameType,
    Enforcement: TermsEnforcementType,
    CreationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    LastModifiedDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "TermsDescriptionType" }),
);

export type TermsDescriptionType = typeof TermsDescriptionType.Type;

export const DeleteUserPoolClientSecretRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ClientSecretId: ClientSecretIdType,
    }),
  );

export type DeleteUserPoolClientSecretRequest =
  typeof DeleteUserPoolClientSecretRequest.Type;

export const ClientSecretDescriptorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientSecretId: Schema.optionalKey(ClientSecretIdType),
    ClientSecretValue: Schema.optionalKey(ClientSecretType),
    ClientSecretCreateDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ClientSecretDescriptorType" }),
);

export type ClientSecretDescriptorType = typeof ClientSecretDescriptorType.Type;

export const DescribeUserImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      JobId: UserImportJobIdType,
    }),
);

export type DescribeUserImportJobRequest =
  typeof DescribeUserImportJobRequest.Type;

export const StartUserImportJobRequest = DescribeUserImportJobRequest;

export type StartUserImportJobRequest = typeof StartUserImportJobRequest.Type;

export const StopUserImportJobRequest = DescribeUserImportJobRequest;

export type StopUserImportJobRequest = typeof StopUserImportJobRequest.Type;

export const ListIdentityProvidersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(PaginationKeyType),
    }),
);

export type ListIdentityProvidersRequest =
  typeof ListIdentityProvidersRequest.Type;

export const ListResourceServersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(PaginationKeyType),
  }),
);

export type ListResourceServersRequest = typeof ListResourceServersRequest.Type;

export const ListUserImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    MaxResults: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
    PaginationToken: Schema.optionalKey(PaginationKeyType),
  }),
);

export type ListUserImportJobsRequest = typeof ListUserImportJobsRequest.Type;

export const ListUserPoolReplicasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      NextToken: Schema.optionalKey(PaginationKeyType),
    }),
);

export type ListUserPoolReplicasRequest =
  typeof ListUserPoolReplicasRequest.Type;

export const ListUserPoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(PaginationKeyType),
    MaxResults: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
  }),
);

export type ListUserPoolsRequest = typeof ListUserPoolsRequest.Type;

export const ListUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    AttributesToGet: Schema.optionalKey(Schema.Array(AttributeNameType)),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    PaginationToken: Schema.optionalKey(SearchPaginationTokenType),
    Filter: Schema.optionalKey(UserFilterType),
  }),
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const UICustomizationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    ClientId: Schema.optionalKey(ClientIdType),
    ImageUrl: Schema.optionalKey(Schema.String),
    CSS: Schema.optionalKey(CSSType),
    CSSVersion: Schema.optionalKey(Schema.String),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "UICustomizationType" }),
);

export type UICustomizationType = typeof UICustomizationType.Type;

export const SetUICustomizationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    ClientId: Schema.optionalKey(ClientIdType),
    CSS: Schema.optionalKey(CSSType),
    ImageFile: Schema.optionalKey(ImageFileType),
  }),
);

export type SetUICustomizationRequest = typeof SetUICustomizationRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ArnType,
    TagKeys: Schema.Array(TagKeysType),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateUserPoolReplicaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      RegionName: RegionNameType,
      Status: UpdateReplicaStatusType,
    }),
);

export type UpdateUserPoolReplicaRequest =
  typeof UpdateUserPoolReplicaRequest.Type;

export const VerifySoftwareTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: Schema.optionalKey(TokenModelType),
    Session: Schema.optionalKey(SessionType),
    UserCode: SoftwareTokenMFAUserCodeType,
    FriendlyDeviceName: Schema.optionalKey(StringType),
  }),
);

export type VerifySoftwareTokenRequest = typeof VerifySoftwareTokenRequest.Type;

export const VerifySoftwareTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Status: Schema.optionalKey(VerifySoftwareTokenResponseType),
      Session: Schema.optionalKey(SessionType),
    }),
);

export type VerifySoftwareTokenResponse =
  typeof VerifySoftwareTokenResponse.Type;

export const AttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: AttributeNameType,
    Value: Schema.optionalKey(AttributeValueType),
  }).annotate({ identifier: "AttributeType" }),
);

export type AttributeType = typeof AttributeType.Type;

export const AcrMappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AcrValueType).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
    Schema.isPropertyNames(Schema.String.check(schemaPattern_14)).annotate({
      identifier: "AcrMappingType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AcrMappingType = typeof AcrMappingType.Type;

export const AcrLevelConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AcrValue: AcrValueType,
  }).annotate({ identifier: "AcrLevelConfigType" }),
);

export type AcrLevelConfigType = typeof AcrLevelConfigType.Type;

export const AssetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Category: AssetCategoryType,
    ColorMode: ColorSchemeModeType,
    Extension: AssetExtensionType,
    Bytes: Schema.optionalKey(AssetBytesType),
    ResourceId: Schema.optionalKey(ResourceIdType),
  }).annotate({ identifier: "AssetType" }),
);

export type AssetType = typeof AssetType.Type;

export const ResourceServerScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ScopeName: ResourceServerScopeNameType,
    ScopeDescription: ResourceServerScopeDescriptionType,
  }).annotate({ identifier: "ResourceServerScopeType" }),
);

export type ResourceServerScopeType = typeof ResourceServerScopeType.Type;

export const LinksType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, LinkUrlType).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(13).annotate({
      expected: "a value with at most 13 entries",
    }),
    Schema.isPropertyNames(Schema.String.check(schemaPattern_18)).annotate({
      identifier: "LinksType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LinksType = typeof LinksType.Type;

export const UserImportJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    JobName: Schema.optionalKey(UserImportJobNameType),
    JobId: Schema.optionalKey(UserImportJobIdType),
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    PreSignedUrl: Schema.optionalKey(PreSignedUrlType),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StartDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CompletionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(UserImportJobStatusType),
    CloudWatchLogsRoleArn: Schema.optionalKey(ArnType),
    ImportedUsers: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    SkippedUsers: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FailedUsers: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CompletionMessage: Schema.optionalKey(CompletionMessageType),
    PasswordHashingAlgorithm: Schema.optionalKey(PasswordHashingAlgorithmType),
  }).annotate({ identifier: "UserImportJobType" }),
);

export type UserImportJobType = typeof UserImportJobType.Type;

export const VerificationMessageTemplateType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SmsMessage: Schema.optionalKey(SmsVerificationMessageType),
      EmailMessage: Schema.optionalKey(EmailVerificationMessageType),
      EmailSubject: Schema.optionalKey(EmailVerificationSubjectType),
      EmailMessageByLink: Schema.optionalKey(
        EmailVerificationMessageByLinkType,
      ),
      EmailSubjectByLink: Schema.optionalKey(
        EmailVerificationSubjectByLinkType,
      ),
      DefaultEmailOption: Schema.optionalKey(DefaultEmailOptionType),
    }).annotate({ identifier: "VerificationMessageTemplateType" }),
);

export type VerificationMessageTemplateType =
  typeof VerificationMessageTemplateType.Type;

export const EmailConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceArn: Schema.optionalKey(ArnType),
    ReplyToEmailAddress: Schema.optionalKey(EmailAddressType),
    EmailSendingAccount: Schema.optionalKey(EmailSendingAccountType),
    From: Schema.optionalKey(StringType),
    ConfigurationSet: Schema.optionalKey(SESConfigurationSet),
  }).annotate({ identifier: "EmailConfigurationType" }),
);

export type EmailConfigurationType = typeof EmailConfigurationType.Type;

export const EumsSmsConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CallerArn: ArnType,
    ExternalId: Schema.optionalKey(StringType),
    OriginationIdentity: Schema.optionalKey(StringType),
    ConfigurationSetName: Schema.optionalKey(StringType),
    InEntityId: Schema.optionalKey(StringType),
    InTemplateId: Schema.optionalKey(StringType),
    Region: Schema.optionalKey(RegionCodeType),
  }).annotate({ identifier: "EumsSmsConfigurationType" }),
);

export type EumsSmsConfigurationType = typeof EumsSmsConfigurationType.Type;

export const UserPoolTagsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, TagValueType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "UserPoolTagsType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UserPoolTagsType = typeof UserPoolTagsType.Type;

export const KeyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyType: Schema.optionalKey(EncryptionKeyType),
    KmsKeyArn: Schema.optionalKey(EncryptionKeyArnType),
  }).annotate({ identifier: "KeyConfigurationType" }),
);

export type KeyConfigurationType = typeof KeyConfigurationType.Type;

export const IssuerConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(IssuerType),
  }).annotate({ identifier: "IssuerConfigurationType" }),
);

export type IssuerConfigurationType = typeof IssuerConfigurationType.Type;

export const TokenValidityUnitsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: Schema.optionalKey(TimeUnitsType),
    IdToken: Schema.optionalKey(TimeUnitsType),
    RefreshToken: Schema.optionalKey(TimeUnitsType),
  }).annotate({ identifier: "TokenValidityUnitsType" }),
);

export type TokenValidityUnitsType = typeof TokenValidityUnitsType.Type;

export const AnalyticsConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplicationId: Schema.optionalKey(HexStringType),
    ApplicationArn: Schema.optionalKey(ArnType),
    RoleArn: Schema.optionalKey(ArnType),
    ExternalId: Schema.optionalKey(StringType),
    UserDataShared: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "AnalyticsConfigurationType" }),
);

export type AnalyticsConfigurationType = typeof AnalyticsConfigurationType.Type;

export const RefreshTokenRotationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Feature: FeatureType,
    RetryGracePeriodSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
  }).annotate({ identifier: "RefreshTokenRotationType" }),
);

export type RefreshTokenRotationType = typeof RefreshTokenRotationType.Type;

export const CustomDomainConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CertificateArn: ArnType,
    SecurityPolicy: Schema.optionalKey(SecurityPolicyType),
  }).annotate({ identifier: "CustomDomainConfigType" }),
);

export type CustomDomainConfigType = typeof CustomDomainConfigType.Type;

export const UserPoolReplicaType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.optionalKey(RegionNameType),
    Status: Schema.optionalKey(ReplicaStatusType),
    Role: Schema.optionalKey(ReplicaRoleType),
    UserPoolArn: Schema.optionalKey(ArnType),
  }).annotate({ identifier: "UserPoolReplicaType" }),
);

export type UserPoolReplicaType = typeof UserPoolReplicaType.Type;

export const EmailMfaConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(EmailMfaMessageType),
    Subject: Schema.optionalKey(EmailMfaSubjectType),
  }).annotate({ identifier: "EmailMfaConfigType" }),
);

export type EmailMfaConfigType = typeof EmailMfaConfigType.Type;

export const WebAuthnConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RelyingPartyId: Schema.optionalKey(RelyingPartyIdType),
    UserVerification: Schema.optionalKey(UserVerificationType),
    FactorConfiguration: Schema.optionalKey(WebAuthnFactorConfigurationType),
  }).annotate({ identifier: "WebAuthnConfigurationType" }),
);

export type WebAuthnConfigurationType = typeof WebAuthnConfigurationType.Type;

export const EventRiskType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RiskDecision: Schema.optionalKey(RiskDecisionType),
    RiskLevel: Schema.optionalKey(RiskLevelType),
    CompromisedCredentialsDetected: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "EventRiskType" }),
);

export type EventRiskType = typeof EventRiskType.Type;

export const ChallengeResponseType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChallengeName: Schema.optionalKey(ChallengeName),
    ChallengeResponse: Schema.optionalKey(ChallengeResponse),
  }).annotate({ identifier: "ChallengeResponseType" }),
);

export type ChallengeResponseType = typeof ChallengeResponseType.Type;

export const PreTokenGenerationVersionConfigType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LambdaVersion: PreTokenGenerationLambdaVersionType,
      LambdaArn: ArnType,
    }).annotate({ identifier: "PreTokenGenerationVersionConfigType" }),
  );

export type PreTokenGenerationVersionConfigType =
  typeof PreTokenGenerationVersionConfigType.Type;

export const CustomSMSLambdaVersionConfigType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LambdaVersion: CustomSMSSenderLambdaVersionType,
      LambdaArn: ArnType,
    }).annotate({ identifier: "CustomSMSLambdaVersionConfigType" }),
  );

export type CustomSMSLambdaVersionConfigType =
  typeof CustomSMSLambdaVersionConfigType.Type;

export const CustomEmailLambdaVersionConfigType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LambdaVersion: CustomEmailSenderLambdaVersionType,
      LambdaArn: ArnType,
    }).annotate({ identifier: "CustomEmailLambdaVersionConfigType" }),
  );

export type CustomEmailLambdaVersionConfigType =
  typeof CustomEmailLambdaVersionConfigType.Type;

export const InboundFederationLambdaType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LambdaVersion: InboundFederationLambdaVersionType,
      LambdaArn: ArnType,
    }).annotate({ identifier: "InboundFederationLambdaType" }),
);

export type InboundFederationLambdaType =
  typeof InboundFederationLambdaType.Type;

export const MessageTemplateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SMSMessage: Schema.optionalKey(SmsInviteMessageType),
    EmailMessage: Schema.optionalKey(EmailInviteMessageType),
    EmailSubject: Schema.optionalKey(EmailVerificationSubjectType),
  }).annotate({ identifier: "MessageTemplateType" }),
);

export type MessageTemplateType = typeof MessageTemplateType.Type;

export const AdvancedSecurityAdditionalFlowsType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CustomAuthMode: Schema.optionalKey(AdvancedSecurityEnabledModeType),
    }).annotate({ identifier: "AdvancedSecurityAdditionalFlowsType" }),
  );

export type AdvancedSecurityAdditionalFlowsType =
  typeof AdvancedSecurityAdditionalFlowsType.Type;

export const RecoveryOptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Priority: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
    Name: RecoveryOptionNameType,
  }).annotate({ identifier: "RecoveryOptionType" }),
);

export type RecoveryOptionType = typeof RecoveryOptionType.Type;

export const FailoverType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecondaryRegion: RegionNameType,
    PrimaryRoute53HealthCheckId: HealthCheckIdType,
  }).annotate({ identifier: "FailoverType" }),
);

export type FailoverType = typeof FailoverType.Type;

export const S3ConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BucketArn: Schema.optionalKey(S3ArnType),
  }).annotate({ identifier: "S3ConfigurationType" }),
);

export type S3ConfigurationType = typeof S3ConfigurationType.Type;

export const CompromisedCredentialsActionsType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EventAction: CompromisedCredentialsEventActionType,
    }).annotate({ identifier: "CompromisedCredentialsActionsType" }),
  );

export type CompromisedCredentialsActionsType =
  typeof CompromisedCredentialsActionsType.Type;

export const NotifyEmailType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subject: EmailNotificationSubjectType,
    HtmlBody: Schema.optionalKey(EmailNotificationBodyType),
    TextBody: Schema.optionalKey(EmailNotificationBodyType),
  }).annotate({ identifier: "NotifyEmailType" }),
);

export type NotifyEmailType = typeof NotifyEmailType.Type;

export const AccountTakeoverActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Notify: Schema.Boolean.annotate({ default: false }),
    EventAction: AccountTakeoverEventActionType,
  }).annotate({ identifier: "AccountTakeoverActionType" }),
);

export type AccountTakeoverActionType = typeof AccountTakeoverActionType.Type;

export const AdminSetUserSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      MFAOptions: Schema.Array(MFAOptionType),
    }),
);

export type AdminSetUserSettingsRequest =
  typeof AdminSetUserSettingsRequest.Type;

export const SetUserSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: TokenModelType,
    MFAOptions: Schema.Array(MFAOptionType),
  }),
);

export type SetUserSettingsRequest = typeof SetUserSettingsRequest.Type;

export const AdminConfirmSignUpRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
    ClientMetadata: Schema.optionalKey(ClientMetadataType),
  }),
);

export type AdminConfirmSignUpRequest = typeof AdminConfirmSignUpRequest.Type;

export const AdminResetUserPasswordRequest = AdminConfirmSignUpRequest;

export type AdminResetUserPasswordRequest =
  typeof AdminResetUserPasswordRequest.Type;

export const GetClientTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientId: ClientIdType,
    Secret: ClientSecretType,
    Scopes: Schema.optionalKey(
      Schema.Array(ScopeType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    ClientMetadata: Schema.optionalKey(ClientMetadataType),
  }),
);

export type GetClientTokenRequest = typeof GetClientTokenRequest.Type;

export const GetTokensFromRefreshTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RefreshToken: TokenModelType,
      ClientId: ClientIdType,
      ClientSecret: Schema.optionalKey(ClientSecretType),
      DeviceKey: Schema.optionalKey(DeviceKeyType),
      ClientMetadata: Schema.optionalKey(ClientMetadataType),
    }),
  );

export type GetTokensFromRefreshTokenRequest =
  typeof GetTokensFromRefreshTokenRequest.Type;

export const GetUserAttributeVerificationCodeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccessToken: TokenModelType,
      AttributeName: AttributeNameType,
      ClientMetadata: Schema.optionalKey(ClientMetadataType),
    }),
  );

export type GetUserAttributeVerificationCodeRequest =
  typeof GetUserAttributeVerificationCodeRequest.Type;

export const ConfirmDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: TokenModelType,
    DeviceKey: DeviceKeyType,
    DeviceSecretVerifierConfig: Schema.optionalKey(
      DeviceSecretVerifierConfigType,
    ),
    DeviceName: Schema.optionalKey(DeviceNameType),
  }),
);

export type ConfirmDeviceRequest = typeof ConfirmDeviceRequest.Type;

export const ConfirmForgotPasswordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientId: ClientIdType,
      SecretHash: Schema.optionalKey(SecretHashType),
      Username: UsernameType,
      ConfirmationCode: ConfirmationCodeType,
      Password: PasswordType,
      AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
      UserContextData: Schema.optionalKey(UserContextDataType),
      ClientMetadata: Schema.optionalKey(ClientMetadataType),
    }),
);

export type ConfirmForgotPasswordRequest =
  typeof ConfirmForgotPasswordRequest.Type;

export const ConfirmSignUpRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientId: ClientIdType,
    SecretHash: Schema.optionalKey(SecretHashType),
    Username: UsernameType,
    ConfirmationCode: ConfirmationCodeType,
    ForceAliasCreation: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
    UserContextData: Schema.optionalKey(UserContextDataType),
    ClientMetadata: Schema.optionalKey(ClientMetadataType),
    Session: Schema.optionalKey(SessionType),
  }),
);

export type ConfirmSignUpRequest = typeof ConfirmSignUpRequest.Type;

export const ForgotPasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientId: ClientIdType,
    SecretHash: Schema.optionalKey(SecretHashType),
    UserContextData: Schema.optionalKey(UserContextDataType),
    Username: UsernameType,
    AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
    ClientMetadata: Schema.optionalKey(ClientMetadataType),
  }),
);

export type ForgotPasswordRequest = typeof ForgotPasswordRequest.Type;

export const InitiateAuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AuthFlow: AuthFlowType,
    AuthParameters: Schema.optionalKey(AuthParametersType),
    ClientMetadata: Schema.optionalKey(ClientMetadataType),
    ClientId: ClientIdType,
    AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
    UserContextData: Schema.optionalKey(UserContextDataType),
    Session: Schema.optionalKey(SessionType),
  }),
);

export type InitiateAuthRequest = typeof InitiateAuthRequest.Type;

export const ResendConfirmationCodeRequest = ForgotPasswordRequest;

export type ResendConfirmationCodeRequest =
  typeof ResendConfirmationCodeRequest.Type;

export const RespondToAuthChallengeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientId: ClientIdType,
      ChallengeName: ChallengeNameType,
      Session: Schema.optionalKey(SessionType),
      ChallengeResponses: Schema.optionalKey(ChallengeResponsesType),
      AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
      UserContextData: Schema.optionalKey(UserContextDataType),
      ClientMetadata: Schema.optionalKey(ClientMetadataType),
    }),
);

export type RespondToAuthChallengeRequest =
  typeof RespondToAuthChallengeRequest.Type;

export const ForgotPasswordResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CodeDeliveryDetails: Schema.optionalKey(CodeDeliveryDetailsType),
  }),
);

export type ForgotPasswordResponse = typeof ForgotPasswordResponse.Type;

export const GetUserAttributeVerificationCodeResponse = ForgotPasswordResponse;

export type GetUserAttributeVerificationCodeResponse =
  typeof GetUserAttributeVerificationCodeResponse.Type;

export const ResendConfirmationCodeResponse = ForgotPasswordResponse;

export type ResendConfirmationCodeResponse =
  typeof ResendConfirmationCodeResponse.Type;

export const SignUpResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserConfirmed: Schema.Boolean.annotate({ default: false }),
    CodeDeliveryDetails: Schema.optionalKey(CodeDeliveryDetailsType),
    UserSub: StringType,
    Session: Schema.optionalKey(SessionType),
  }),
);

export type SignUpResponse = typeof SignUpResponse.Type;

export const UpdateUserAttributesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CodeDeliveryDetailsList: Schema.optionalKey(
        Schema.Array(CodeDeliveryDetailsType),
      ),
    }),
);

export type UpdateUserAttributesResponse =
  typeof UpdateUserAttributesResponse.Type;

export const ListWebAuthnCredentialsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Credentials: Schema.Array(WebAuthnCredentialDescription),
      NextToken: Schema.optionalKey(PaginationKey),
    }),
);

export type ListWebAuthnCredentialsResponse =
  typeof ListWebAuthnCredentialsResponse.Type;

export const SchemaAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(CustomAttributeNameType),
    AttributeDataType: Schema.optionalKey(AttributeDataType),
    DeveloperOnlyAttribute: Schema.optionalKey(Schema.Boolean),
    Mutable: Schema.optionalKey(Schema.Boolean),
    Required: Schema.optionalKey(Schema.Boolean),
    NumberAttributeConstraints: Schema.optionalKey(
      NumberAttributeConstraintsType,
    ),
    StringAttributeConstraints: Schema.optionalKey(
      StringAttributeConstraintsType,
    ),
  }).annotate({ identifier: "SchemaAttributeType" }),
);

export type SchemaAttributeType = typeof SchemaAttributeType.Type;

export const ContextDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IpAddress: StringType,
    ServerName: StringType,
    ServerPath: StringType,
    HttpHeaders: Schema.Array(HttpHeader),
    EncodedData: Schema.optionalKey(StringType),
  }).annotate({ identifier: "ContextDataType" }),
);

export type ContextDataType = typeof ContextDataType.Type;

export const LimitDefinitionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LimitClass: LimitClass,
    Attributes: StringToStringMapType,
  }).annotate({ identifier: "LimitDefinitionType" }),
);

export type LimitDefinitionType = typeof LimitDefinitionType.Type;

export const AuthenticationResultType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessToken: Schema.optionalKey(TokenModelType),
    ExpiresIn: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TokenType: Schema.optionalKey(StringType),
    RefreshToken: Schema.optionalKey(TokenModelType),
    IdToken: Schema.optionalKey(TokenModelType),
    NewDeviceMetadata: Schema.optionalKey(NewDeviceMetadataType),
  }).annotate({ identifier: "AuthenticationResultType" }),
);

export type AuthenticationResultType = typeof AuthenticationResultType.Type;

export const UserPoolPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PasswordPolicy: Schema.optionalKey(PasswordPolicyType),
    SignInPolicy: Schema.optionalKey(SignInPolicyType),
  }).annotate({ identifier: "UserPoolPolicyType" }),
);

export type UserPoolPolicyType = typeof UserPoolPolicyType.Type;

export const GetClientTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientAuthenticationResult: Schema.optionalKey(
      ClientAuthenticationResultType,
    ),
  }),
);

export type GetClientTokenResponse = typeof GetClientTokenResponse.Type;

export const AdminListGroupsForUserResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Groups: Schema.optionalKey(Schema.Array(GroupType)),
      NextToken: Schema.optionalKey(PaginationKey),
    }),
);

export type AdminListGroupsForUserResponse =
  typeof AdminListGroupsForUserResponse.Type;

export const CreateGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Group: Schema.optionalKey(GroupType),
  }),
);

export type CreateGroupResponse = typeof CreateGroupResponse.Type;

export const GetGroupResponse = CreateGroupResponse;

export type GetGroupResponse = typeof GetGroupResponse.Type;

export const ListGroupsResponse = AdminListGroupsForUserResponse;

export type ListGroupsResponse = typeof ListGroupsResponse.Type;

export const UpdateGroupResponse = CreateGroupResponse;

export type UpdateGroupResponse = typeof UpdateGroupResponse.Type;

export const ListUserPoolClientsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolClients: Schema.optionalKey(
        Schema.Array(UserPoolClientDescription),
      ),
      NextToken: Schema.optionalKey(PaginationKey),
    }),
);

export type ListUserPoolClientsResponse =
  typeof ListUserPoolClientsResponse.Type;

export const AdminDisableProviderForUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: StringType,
      User: ProviderUserIdentifierType,
    }),
  );

export type AdminDisableProviderForUserRequest =
  typeof AdminDisableProviderForUserRequest.Type;

export const AdminLinkProviderForUserRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: StringType,
      DestinationUser: ProviderUserIdentifierType,
      SourceUser: ProviderUserIdentifierType,
    }),
);

export type AdminLinkProviderForUserRequest =
  typeof AdminLinkProviderForUserRequest.Type;

export const ListIdentityProvidersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Providers: Schema.Array(ProviderDescription).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      NextToken: Schema.optionalKey(PaginationKeyType),
    }),
);

export type ListIdentityProvidersResponse =
  typeof ListIdentityProvidersResponse.Type;

export const ListTermsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Terms: Schema.Array(TermsDescriptionType),
    NextToken: Schema.optionalKey(StringType),
  }),
);

export type ListTermsResponse = typeof ListTermsResponse.Type;

export const AddUserPoolClientSecretResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientSecretDescriptor: Schema.optionalKey(ClientSecretDescriptorType),
    }),
);

export type AddUserPoolClientSecretResponse =
  typeof AddUserPoolClientSecretResponse.Type;

export const ListUserPoolClientSecretsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientSecrets: Schema.optionalKey(
        Schema.Array(ClientSecretDescriptorType),
      ),
      NextToken: Schema.optionalKey(PaginationKey),
    }),
  );

export type ListUserPoolClientSecretsResponse =
  typeof ListUserPoolClientSecretsResponse.Type;

export const GetUICustomizationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UICustomization: UICustomizationType,
  }),
);

export type GetUICustomizationResponse = typeof GetUICustomizationResponse.Type;

export const SetUICustomizationResponse = GetUICustomizationResponse;

export type SetUICustomizationResponse = typeof SetUICustomizationResponse.Type;

export const AdminCreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
    UserAttributes: Schema.optionalKey(Schema.Array(AttributeType)),
    ValidationData: Schema.optionalKey(Schema.Array(AttributeType)),
    TemporaryPassword: Schema.optionalKey(PasswordType),
    ForceAliasCreation: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    MessageAction: Schema.optionalKey(MessageActionType),
    DesiredDeliveryMediums: Schema.optionalKey(
      Schema.Array(DeliveryMediumType),
    ),
    ClientMetadata: Schema.optionalKey(ClientMetadataType),
  }),
);

export type AdminCreateUserRequest = typeof AdminCreateUserRequest.Type;

export const AdminGetUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Username: UsernameType,
    UserAttributes: Schema.optionalKey(Schema.Array(AttributeType)),
    UserCreateDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UserLastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    UserStatus: Schema.optionalKey(UserStatusType),
    MFAOptions: Schema.optionalKey(Schema.Array(MFAOptionType)),
    PreferredMfaSetting: Schema.optionalKey(StringType),
    UserMFASettingList: Schema.optionalKey(Schema.Array(StringType)),
  }),
);

export type AdminGetUserResponse = typeof AdminGetUserResponse.Type;

export const AdminUpdateUserAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      UserAttributes: Schema.Array(AttributeType),
      ClientMetadata: Schema.optionalKey(ClientMetadataType),
    }),
  );

export type AdminUpdateUserAttributesRequest =
  typeof AdminUpdateUserAttributesRequest.Type;

export const GetUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Username: UsernameType,
    UserAttributes: Schema.Array(AttributeType),
    MFAOptions: Schema.optionalKey(Schema.Array(MFAOptionType)),
    PreferredMfaSetting: Schema.optionalKey(StringType),
    UserMFASettingList: Schema.optionalKey(Schema.Array(StringType)),
  }),
);

export type GetUserResponse = typeof GetUserResponse.Type;

export const SignUpRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientId: ClientIdType,
    SecretHash: Schema.optionalKey(SecretHashType),
    Username: UsernameType,
    Password: Schema.optionalKey(PasswordType),
    UserAttributes: Schema.optionalKey(Schema.Array(AttributeType)),
    ValidationData: Schema.optionalKey(Schema.Array(AttributeType)),
    AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
    UserContextData: Schema.optionalKey(UserContextDataType),
    ClientMetadata: Schema.optionalKey(ClientMetadataType),
  }),
);

export type SignUpRequest = typeof SignUpRequest.Type;

export const UpdateUserAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserAttributes: Schema.Array(AttributeType),
      AccessToken: TokenModelType,
      ClientMetadata: Schema.optionalKey(ClientMetadataType),
    }),
);

export type UpdateUserAttributesRequest =
  typeof UpdateUserAttributesRequest.Type;

export const UserType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Username: Schema.optionalKey(UsernameType),
    Attributes: Schema.optionalKey(Schema.Array(AttributeType)),
    UserCreateDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UserLastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    UserStatus: Schema.optionalKey(UserStatusType),
    MFAOptions: Schema.optionalKey(Schema.Array(MFAOptionType)),
  }).annotate({ identifier: "UserType" }),
);

export type UserType = typeof UserType.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeviceKey: Schema.optionalKey(DeviceKeyType),
    DeviceAttributes: Schema.optionalKey(Schema.Array(AttributeType)),
    DeviceCreateDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DeviceLastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DeviceLastAuthenticatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "DeviceType" }),
);

export type DeviceType = typeof DeviceType.Type;

export const CreateIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ProviderName: ProviderNameTypeV2,
      ProviderType: IdentityProviderTypeType,
      ProviderDetails: ProviderDetailsType,
      AttributeMapping: Schema.optionalKey(AttributeMappingType),
      IdpIdentifiers: Schema.optionalKey(
        Schema.Array(IdpIdentifierType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      AcrMapping: Schema.optionalKey(AcrMappingType),
    }),
);

export type CreateIdentityProviderRequest =
  typeof CreateIdentityProviderRequest.Type;

export const UpdateIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ProviderName: ProviderNameType,
      ProviderDetails: Schema.optionalKey(ProviderDetailsType),
      AttributeMapping: Schema.optionalKey(AttributeMappingType),
      IdpIdentifiers: Schema.optionalKey(
        Schema.Array(IdpIdentifierType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      AcrMapping: Schema.optionalKey(AcrMappingType),
    }),
);

export type UpdateIdentityProviderRequest =
  typeof UpdateIdentityProviderRequest.Type;

export const IdentityProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    ProviderName: Schema.optionalKey(ProviderNameType),
    ProviderType: Schema.optionalKey(IdentityProviderTypeType),
    ProviderDetails: Schema.optionalKey(ProviderDetailsType),
    AttributeMapping: Schema.optionalKey(AttributeMappingType),
    IdpIdentifiers: Schema.optionalKey(
      Schema.Array(IdpIdentifierType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    AcrMapping: Schema.optionalKey(AcrMappingType),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "IdentityProviderType" }),
);

export type IdentityProviderType = typeof IdentityProviderType.Type;

export const AcrConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AcrLevelConfigType).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
    Schema.isPropertyNames(Schema.String.check(schemaPattern_14)).annotate({
      identifier: "AcrConfigurationType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AcrConfigurationType = typeof AcrConfigurationType.Type;

export const CreateManagedLoginBrandingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      UseCognitoProvidedValues: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Settings: Schema.optionalKey(
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Assets: Schema.optionalKey(
        Schema.Array(AssetType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(40).annotate({
            expected: "a value with a length of at most 40",
          }),
        ),
      ),
    }),
  );

export type CreateManagedLoginBrandingRequest =
  typeof CreateManagedLoginBrandingRequest.Type;

export const UpdateManagedLoginBrandingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: Schema.optionalKey(UserPoolIdType),
      ManagedLoginBrandingId: Schema.optionalKey(ManagedLoginBrandingIdType),
      UseCognitoProvidedValues: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Settings: Schema.optionalKey(
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Assets: Schema.optionalKey(
        Schema.Array(AssetType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(40).annotate({
            expected: "a value with a length of at most 40",
          }),
        ),
      ),
    }),
  );

export type UpdateManagedLoginBrandingRequest =
  typeof UpdateManagedLoginBrandingRequest.Type;

export const ManagedLoginBrandingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ManagedLoginBrandingId: Schema.optionalKey(ManagedLoginBrandingIdType),
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    UseCognitoProvidedValues: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Settings: Schema.optionalKey(
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Assets: Schema.optionalKey(
      Schema.Array(AssetType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(40).annotate({
          expected: "a value with a length of at most 40",
        }),
      ),
    ),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ManagedLoginBrandingType" }),
);

export type ManagedLoginBrandingType = typeof ManagedLoginBrandingType.Type;

export const CreateResourceServerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      Identifier: ResourceServerIdentifierType,
      Name: ResourceServerNameType,
      Scopes: Schema.optionalKey(
        Schema.Array(ResourceServerScopeType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    }),
);

export type CreateResourceServerRequest =
  typeof CreateResourceServerRequest.Type;

export const UpdateResourceServerRequest = CreateResourceServerRequest;

export type UpdateResourceServerRequest =
  typeof UpdateResourceServerRequest.Type;

export const ResourceServerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    Identifier: Schema.optionalKey(ResourceServerIdentifierType),
    Name: Schema.optionalKey(ResourceServerNameType),
    Scopes: Schema.optionalKey(
      Schema.Array(ResourceServerScopeType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ResourceServerType" }),
);

export type ResourceServerType = typeof ResourceServerType.Type;

export const CreateTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    ClientId: ClientIdType,
    TermsName: TermsNameType,
    TermsSource: TermsSourceType,
    Enforcement: TermsEnforcementType,
    Links: Schema.optionalKey(LinksType),
  }),
);

export type CreateTermsRequest = typeof CreateTermsRequest.Type;

export const UpdateTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TermsId: TermsIdType,
    UserPoolId: UserPoolIdType,
    TermsName: Schema.optionalKey(TermsNameType),
    TermsSource: Schema.optionalKey(TermsSourceType),
    Enforcement: Schema.optionalKey(TermsEnforcementType),
    Links: Schema.optionalKey(LinksType),
  }),
);

export type UpdateTermsRequest = typeof UpdateTermsRequest.Type;

export const TermsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TermsId: TermsIdType,
    UserPoolId: UserPoolIdType,
    ClientId: ClientIdType,
    TermsName: TermsNameType,
    TermsSource: TermsSourceType,
    Enforcement: TermsEnforcementType,
    Links: LinksType,
    CreationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    LastModifiedDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "TermsType" }),
);

export type TermsType = typeof TermsType.Type;

export const CreateUserImportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserImportJob: Schema.optionalKey(UserImportJobType),
    }),
);

export type CreateUserImportJobResponse =
  typeof CreateUserImportJobResponse.Type;

export const DescribeUserImportJobResponse = CreateUserImportJobResponse;

export type DescribeUserImportJobResponse =
  typeof DescribeUserImportJobResponse.Type;

export const ListUserImportJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserImportJobs: Schema.optionalKey(
      Schema.Array(UserImportJobType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    PaginationToken: Schema.optionalKey(PaginationKeyType),
  }),
);

export type ListUserImportJobsResponse = typeof ListUserImportJobsResponse.Type;

export const StartUserImportJobResponse = CreateUserImportJobResponse;

export type StartUserImportJobResponse = typeof StartUserImportJobResponse.Type;

export const StopUserImportJobResponse = CreateUserImportJobResponse;

export type StopUserImportJobResponse = typeof StopUserImportJobResponse.Type;

export const SmsConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SnsCallerArn: Schema.optionalKey(
      Schema.String.annotate({ default: "" }).check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_22,
      ),
    ),
    ExternalId: Schema.optionalKey(StringType),
    SnsRegion: Schema.optionalKey(RegionCodeType),
    EumsSms: Schema.optionalKey(EumsSmsConfigurationType),
  }).annotate({ identifier: "SmsConfigurationType" }),
);

export type SmsConfigurationType = typeof SmsConfigurationType.Type;

export const CreateUserPoolReplicaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      RegionName: RegionNameType,
      UserPoolTags: Schema.optionalKey(UserPoolTagsType),
    }),
);

export type CreateUserPoolReplicaRequest =
  typeof CreateUserPoolReplicaRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(UserPoolTagsType),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ArnType,
    Tags: UserPoolTagsType,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateUserPoolClientRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientName: ClientNameType,
      GenerateSecret: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      ClientSecret: Schema.optionalKey(ClientSecretType),
      RefreshTokenValidity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(315360000).annotate({
            expected: "a value less than or equal to 315360000",
          }),
        ),
      ),
      AccessTokenValidity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
      IdTokenValidity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
      TokenValidityUnits: Schema.optionalKey(TokenValidityUnitsType),
      ReadAttributes: Schema.optionalKey(Schema.Array(ClientPermissionType)),
      WriteAttributes: Schema.optionalKey(Schema.Array(ClientPermissionType)),
      ExplicitAuthFlows: Schema.optionalKey(
        Schema.Array(ExplicitAuthFlowsType),
      ),
      SupportedIdentityProviders: Schema.optionalKey(
        Schema.Array(ProviderNameType),
      ),
      CallbackURLs: Schema.optionalKey(
        Schema.Array(RedirectUrlType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      LogoutURLs: Schema.optionalKey(
        Schema.Array(RedirectUrlType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      DefaultRedirectURI: Schema.optionalKey(RedirectUrlType),
      AllowedOAuthFlows: Schema.optionalKey(
        Schema.Array(OAuthFlowType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      ),
      AllowedOAuthScopes: Schema.optionalKey(
        Schema.Array(ScopeType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfigurationType),
      PreventUserExistenceErrors: Schema.optionalKey(
        PreventUserExistenceErrorTypes,
      ),
      EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
      EnablePropagateAdditionalUserContextData: Schema.optionalKey(
        Schema.Boolean,
      ),
      AuthSessionValidity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          Schema.isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
      RefreshTokenRotation: Schema.optionalKey(RefreshTokenRotationType),
    }),
);

export type CreateUserPoolClientRequest =
  typeof CreateUserPoolClientRequest.Type;

export const UpdateUserPoolClientRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ClientName: Schema.optionalKey(ClientNameType),
      RefreshTokenValidity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(315360000).annotate({
            expected: "a value less than or equal to 315360000",
          }),
        ),
      ),
      AccessTokenValidity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
      IdTokenValidity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
      TokenValidityUnits: Schema.optionalKey(TokenValidityUnitsType),
      ReadAttributes: Schema.optionalKey(Schema.Array(ClientPermissionType)),
      WriteAttributes: Schema.optionalKey(Schema.Array(ClientPermissionType)),
      ExplicitAuthFlows: Schema.optionalKey(
        Schema.Array(ExplicitAuthFlowsType),
      ),
      SupportedIdentityProviders: Schema.optionalKey(
        Schema.Array(ProviderNameType),
      ),
      CallbackURLs: Schema.optionalKey(
        Schema.Array(RedirectUrlType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      LogoutURLs: Schema.optionalKey(
        Schema.Array(RedirectUrlType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      DefaultRedirectURI: Schema.optionalKey(RedirectUrlType),
      AllowedOAuthFlows: Schema.optionalKey(
        Schema.Array(OAuthFlowType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      ),
      AllowedOAuthScopes: Schema.optionalKey(
        Schema.Array(ScopeType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfigurationType),
      PreventUserExistenceErrors: Schema.optionalKey(
        PreventUserExistenceErrorTypes,
      ),
      EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
      EnablePropagateAdditionalUserContextData: Schema.optionalKey(
        Schema.Boolean,
      ),
      AuthSessionValidity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          Schema.isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
      RefreshTokenRotation: Schema.optionalKey(RefreshTokenRotationType),
    }),
);

export type UpdateUserPoolClientRequest =
  typeof UpdateUserPoolClientRequest.Type;

export const UserPoolClientType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    ClientName: Schema.optionalKey(ClientNameType),
    ClientId: Schema.optionalKey(ClientIdType),
    ClientSecret: Schema.optionalKey(ClientSecretType),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RefreshTokenValidity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(315360000).annotate({
          expected: "a value less than or equal to 315360000",
        }),
      ),
    ),
    AccessTokenValidity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    IdTokenValidity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    TokenValidityUnits: Schema.optionalKey(TokenValidityUnitsType),
    ReadAttributes: Schema.optionalKey(Schema.Array(ClientPermissionType)),
    WriteAttributes: Schema.optionalKey(Schema.Array(ClientPermissionType)),
    ExplicitAuthFlows: Schema.optionalKey(Schema.Array(ExplicitAuthFlowsType)),
    SupportedIdentityProviders: Schema.optionalKey(
      Schema.Array(ProviderNameType),
    ),
    CallbackURLs: Schema.optionalKey(
      Schema.Array(RedirectUrlType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    LogoutURLs: Schema.optionalKey(
      Schema.Array(RedirectUrlType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    DefaultRedirectURI: Schema.optionalKey(RedirectUrlType),
    AllowedOAuthFlows: Schema.optionalKey(
      Schema.Array(OAuthFlowType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
    AllowedOAuthScopes: Schema.optionalKey(
      Schema.Array(ScopeType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(Schema.Boolean),
    AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfigurationType),
    PreventUserExistenceErrors: Schema.optionalKey(
      PreventUserExistenceErrorTypes,
    ),
    EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
    EnablePropagateAdditionalUserContextData: Schema.optionalKey(
      Schema.Boolean,
    ),
    AuthSessionValidity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(3).annotate({
          expected: "a value greater than or equal to 3",
        }),
        Schema.isLessThanOrEqualTo(15).annotate({
          expected: "a value less than or equal to 15",
        }),
      ),
    ),
    RefreshTokenRotation: Schema.optionalKey(RefreshTokenRotationType),
  }).annotate({ identifier: "UserPoolClientType" }),
);

export type UserPoolClientType = typeof UserPoolClientType.Type;

export const CreateUserPoolReplicaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolReplica: Schema.optionalKey(UserPoolReplicaType),
    }),
);

export type CreateUserPoolReplicaResponse =
  typeof CreateUserPoolReplicaResponse.Type;

export const DeleteUserPoolReplicaResponse = CreateUserPoolReplicaResponse;

export type DeleteUserPoolReplicaResponse =
  typeof DeleteUserPoolReplicaResponse.Type;

export const ListUserPoolReplicasResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolReplicas: Schema.optionalKey(Schema.Array(UserPoolReplicaType)),
      NextToken: Schema.optionalKey(PaginationKeyType),
    }),
);

export type ListUserPoolReplicasResponse =
  typeof ListUserPoolReplicasResponse.Type;

export const UpdateUserPoolReplicaResponse = CreateUserPoolReplicaResponse;

export type UpdateUserPoolReplicaResponse =
  typeof UpdateUserPoolReplicaResponse.Type;

export const AuthEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventId: Schema.optionalKey(StringType),
    EventType: Schema.optionalKey(EventType),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EventResponse: Schema.optionalKey(EventResponseType),
    EventRisk: Schema.optionalKey(EventRiskType),
    ChallengeResponses: Schema.optionalKey(Schema.Array(ChallengeResponseType)),
    EventContextData: Schema.optionalKey(EventContextDataType),
    EventFeedback: Schema.optionalKey(EventFeedbackType),
  }).annotate({ identifier: "AuthEventType" }),
);

export type AuthEventType = typeof AuthEventType.Type;

export const LambdaConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PreSignUp: Schema.optionalKey(ArnType),
    CustomMessage: Schema.optionalKey(ArnType),
    PostConfirmation: Schema.optionalKey(ArnType),
    PreAuthentication: Schema.optionalKey(ArnType),
    PostAuthentication: Schema.optionalKey(ArnType),
    DefineAuthChallenge: Schema.optionalKey(ArnType),
    CreateAuthChallenge: Schema.optionalKey(ArnType),
    VerifyAuthChallengeResponse: Schema.optionalKey(ArnType),
    PreTokenGeneration: Schema.optionalKey(ArnType),
    UserMigration: Schema.optionalKey(ArnType),
    PreTokenGenerationConfig: Schema.optionalKey(
      PreTokenGenerationVersionConfigType,
    ),
    CustomSMSSender: Schema.optionalKey(CustomSMSLambdaVersionConfigType),
    CustomEmailSender: Schema.optionalKey(CustomEmailLambdaVersionConfigType),
    KMSKeyID: Schema.optionalKey(ArnType),
    InboundFederation: Schema.optionalKey(InboundFederationLambdaType),
  }).annotate({ identifier: "LambdaConfigType" }),
);

export type LambdaConfigType = typeof LambdaConfigType.Type;

export const AdminCreateUserConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AllowAdminCreateUserOnly: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    UnusedAccountValidityDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
    InviteMessageTemplate: Schema.optionalKey(MessageTemplateType),
  }).annotate({ identifier: "AdminCreateUserConfigType" }),
);

export type AdminCreateUserConfigType = typeof AdminCreateUserConfigType.Type;

export const UserPoolAddOnsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AdvancedSecurityMode: AdvancedSecurityModeType,
    AdvancedSecurityAdditionalFlows: Schema.optionalKey(
      AdvancedSecurityAdditionalFlowsType,
    ),
  }).annotate({ identifier: "UserPoolAddOnsType" }),
);

export type UserPoolAddOnsType = typeof UserPoolAddOnsType.Type;

export const AccountRecoverySettingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RecoveryMechanisms: Schema.optionalKey(
      Schema.Array(RecoveryOptionType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
  }).annotate({ identifier: "AccountRecoverySettingType" }),
);

export type AccountRecoverySettingType = typeof AccountRecoverySettingType.Type;

export const RoutingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Failover: Schema.optionalKey(FailoverType),
  }).annotate({ identifier: "RoutingType" }),
);

export type RoutingType = typeof RoutingType.Type;

export const LogConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LogLevel: LogLevel,
    EventSource: EventSourceName,
    CloudWatchLogsConfiguration: Schema.optionalKey(
      CloudWatchLogsConfigurationType,
    ),
    S3Configuration: Schema.optionalKey(S3ConfigurationType),
    FirehoseConfiguration: Schema.optionalKey(FirehoseConfigurationType),
  }).annotate({ identifier: "LogConfigurationType" }),
);

export type LogConfigurationType = typeof LogConfigurationType.Type;

export const CompromisedCredentialsRiskConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EventFilter: Schema.optionalKey(Schema.Array(EventFilterType)),
      Actions: CompromisedCredentialsActionsType,
    }).annotate({ identifier: "CompromisedCredentialsRiskConfigurationType" }),
  );

export type CompromisedCredentialsRiskConfigurationType =
  typeof CompromisedCredentialsRiskConfigurationType.Type;

export const NotifyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    From: Schema.optionalKey(StringType),
    ReplyTo: Schema.optionalKey(StringType),
    SourceArn: ArnType,
    BlockEmail: Schema.optionalKey(NotifyEmailType),
    NoActionEmail: Schema.optionalKey(NotifyEmailType),
    MfaEmail: Schema.optionalKey(NotifyEmailType),
  }).annotate({ identifier: "NotifyConfigurationType" }),
);

export type NotifyConfigurationType = typeof NotifyConfigurationType.Type;

export const AccountTakeoverActionsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LowAction: Schema.optionalKey(AccountTakeoverActionType),
    MediumAction: Schema.optionalKey(AccountTakeoverActionType),
    HighAction: Schema.optionalKey(AccountTakeoverActionType),
  }).annotate({ identifier: "AccountTakeoverActionsType" }),
);

export type AccountTakeoverActionsType = typeof AccountTakeoverActionsType.Type;

export const AddCustomAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    CustomAttributes: Schema.Array(SchemaAttributeType).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
  }),
);

export type AddCustomAttributesRequest = typeof AddCustomAttributesRequest.Type;

export const AdminInitiateAuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    ClientId: ClientIdType,
    AuthFlow: AuthFlowType,
    AuthParameters: Schema.optionalKey(AuthParametersType),
    ClientMetadata: Schema.optionalKey(ClientMetadataType),
    AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
    ContextData: Schema.optionalKey(ContextDataType),
    Session: Schema.optionalKey(SessionType),
  }),
);

export type AdminInitiateAuthRequest = typeof AdminInitiateAuthRequest.Type;

export const AdminRespondToAuthChallengeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ChallengeName: ChallengeNameType,
      ChallengeResponses: Schema.optionalKey(ChallengeResponsesType),
      Session: Schema.optionalKey(SessionType),
      AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
      ContextData: Schema.optionalKey(ContextDataType),
      ClientMetadata: Schema.optionalKey(ClientMetadataType),
    }),
  );

export type AdminRespondToAuthChallengeRequest =
  typeof AdminRespondToAuthChallengeRequest.Type;

export const GetProvisionedLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LimitDefinition: LimitDefinitionType,
  }),
);

export type GetProvisionedLimitRequest = typeof GetProvisionedLimitRequest.Type;

export const UpdateProvisionedLimitRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LimitDefinition: LimitDefinitionType,
      RequestedLimitValue: Schema.Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    }),
);

export type UpdateProvisionedLimitRequest =
  typeof UpdateProvisionedLimitRequest.Type;

export const LimitType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LimitDefinition: LimitDefinitionType,
    ProvisionedLimitValue: Schema.Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    FreeLimitValue: Schema.Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }).annotate({ identifier: "LimitType" }),
);

export type LimitType = typeof LimitType.Type;

export const AdminInitiateAuthResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChallengeName: Schema.optionalKey(ChallengeNameType),
    Session: Schema.optionalKey(SessionType),
    ChallengeParameters: Schema.optionalKey(ChallengeParametersType),
    AuthenticationResult: Schema.optionalKey(AuthenticationResultType),
    AvailableChallenges: Schema.optionalKey(Schema.Array(ChallengeNameType)),
  }),
);

export type AdminInitiateAuthResponse = typeof AdminInitiateAuthResponse.Type;

export const AdminRespondToAuthChallengeResponse = AdminInitiateAuthResponse;

export type AdminRespondToAuthChallengeResponse =
  typeof AdminRespondToAuthChallengeResponse.Type;

export const GetTokensFromRefreshTokenResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AuthenticationResult: Schema.optionalKey(AuthenticationResultType),
    }),
  );

export type GetTokensFromRefreshTokenResponse =
  typeof GetTokensFromRefreshTokenResponse.Type;

export const InitiateAuthResponse = AdminInitiateAuthResponse;

export type InitiateAuthResponse = typeof InitiateAuthResponse.Type;

export const RespondToAuthChallengeResponse = AdminInitiateAuthResponse;

export type RespondToAuthChallengeResponse =
  typeof RespondToAuthChallengeResponse.Type;

export const AdminCreateUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    User: Schema.optionalKey(UserType),
  }),
);

export type AdminCreateUserResponse = typeof AdminCreateUserResponse.Type;

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Users: Schema.optionalKey(Schema.Array(UserType)),
    PaginationToken: Schema.optionalKey(SearchPaginationTokenType),
  }),
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const ListUsersInGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Users: Schema.optionalKey(Schema.Array(UserType)),
    NextToken: Schema.optionalKey(PaginationKey),
  }),
);

export type ListUsersInGroupResponse = typeof ListUsersInGroupResponse.Type;

export const AdminGetDeviceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Device: DeviceType,
  }),
);

export type AdminGetDeviceResponse = typeof AdminGetDeviceResponse.Type;

export const AdminListDevicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Devices: Schema.optionalKey(Schema.Array(DeviceType)),
    PaginationToken: Schema.optionalKey(SearchPaginationTokenType),
  }),
);

export type AdminListDevicesResponse = typeof AdminListDevicesResponse.Type;

export const GetDeviceResponse = AdminGetDeviceResponse;

export type GetDeviceResponse = typeof GetDeviceResponse.Type;

export const ListDevicesResponse = AdminListDevicesResponse;

export type ListDevicesResponse = typeof ListDevicesResponse.Type;

export const CreateIdentityProviderResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityProvider: IdentityProviderType,
    }),
);

export type CreateIdentityProviderResponse =
  typeof CreateIdentityProviderResponse.Type;

export const DescribeIdentityProviderResponse = CreateIdentityProviderResponse;

export type DescribeIdentityProviderResponse =
  typeof DescribeIdentityProviderResponse.Type;

export const GetIdentityProviderByIdentifierResponse =
  CreateIdentityProviderResponse;

export type GetIdentityProviderByIdentifierResponse =
  typeof GetIdentityProviderByIdentifierResponse.Type;

export const UpdateIdentityProviderResponse = CreateIdentityProviderResponse;

export type UpdateIdentityProviderResponse =
  typeof UpdateIdentityProviderResponse.Type;

export const CreateManagedLoginBrandingResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ManagedLoginBranding: Schema.optionalKey(ManagedLoginBrandingType),
    }),
  );

export type CreateManagedLoginBrandingResponse =
  typeof CreateManagedLoginBrandingResponse.Type;

export const DescribeManagedLoginBrandingResponse =
  CreateManagedLoginBrandingResponse;

export type DescribeManagedLoginBrandingResponse =
  typeof DescribeManagedLoginBrandingResponse.Type;

export const DescribeManagedLoginBrandingByClientResponse =
  CreateManagedLoginBrandingResponse;

export type DescribeManagedLoginBrandingByClientResponse =
  typeof DescribeManagedLoginBrandingByClientResponse.Type;

export const UpdateManagedLoginBrandingResponse =
  CreateManagedLoginBrandingResponse;

export type UpdateManagedLoginBrandingResponse =
  typeof UpdateManagedLoginBrandingResponse.Type;

export const CreateResourceServerResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceServer: ResourceServerType,
    }),
);

export type CreateResourceServerResponse =
  typeof CreateResourceServerResponse.Type;

export const DescribeResourceServerResponse = CreateResourceServerResponse;

export type DescribeResourceServerResponse =
  typeof DescribeResourceServerResponse.Type;

export const ListResourceServersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceServers: Schema.Array(ResourceServerType),
      NextToken: Schema.optionalKey(PaginationKeyType),
    }),
);

export type ListResourceServersResponse =
  typeof ListResourceServersResponse.Type;

export const UpdateResourceServerResponse = CreateResourceServerResponse;

export type UpdateResourceServerResponse =
  typeof UpdateResourceServerResponse.Type;

export const CreateTermsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Terms: Schema.optionalKey(TermsType),
  }),
);

export type CreateTermsResponse = typeof CreateTermsResponse.Type;

export const DescribeTermsResponse = CreateTermsResponse;

export type DescribeTermsResponse = typeof DescribeTermsResponse.Type;

export const DescribeTermsByClientResponse = CreateTermsResponse;

export type DescribeTermsByClientResponse =
  typeof DescribeTermsByClientResponse.Type;

export const UpdateTermsResponse = CreateTermsResponse;

export type UpdateTermsResponse = typeof UpdateTermsResponse.Type;

export const SmsMfaConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SmsAuthenticationMessage: Schema.optionalKey(SmsVerificationMessageType),
    SmsConfiguration: Schema.optionalKey(SmsConfigurationType),
  }).annotate({ identifier: "SmsMfaConfigType" }),
);

export type SmsMfaConfigType = typeof SmsMfaConfigType.Type;

export const CreateUserPoolClientResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolClient: Schema.optionalKey(UserPoolClientType),
    }),
);

export type CreateUserPoolClientResponse =
  typeof CreateUserPoolClientResponse.Type;

export const DescribeUserPoolClientResponse = CreateUserPoolClientResponse;

export type DescribeUserPoolClientResponse =
  typeof DescribeUserPoolClientResponse.Type;

export const UpdateUserPoolClientResponse = CreateUserPoolClientResponse;

export type UpdateUserPoolClientResponse =
  typeof UpdateUserPoolClientResponse.Type;

export const AdminListUserAuthEventsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AuthEvents: Schema.optionalKey(Schema.Array(AuthEventType)),
      NextToken: Schema.optionalKey(PaginationKey),
    }),
);

export type AdminListUserAuthEventsResponse =
  typeof AdminListUserAuthEventsResponse.Type;

export const UserPoolDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(UserPoolIdType),
    Name: Schema.optionalKey(UserPoolNameType),
    LambdaConfig: Schema.optionalKey(LambdaConfigType),
    Status: Schema.optionalKey(StatusType),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReplicaRegions: Schema.optionalKey(Schema.Array(StringType)),
  }).annotate({ identifier: "UserPoolDescriptionType" }),
);

export type UserPoolDescriptionType = typeof UserPoolDescriptionType.Type;

export const CreateUserPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolName: UserPoolNameType,
    Policies: Schema.optionalKey(UserPoolPolicyType),
    DeletionProtection: Schema.optionalKey(DeletionProtectionType),
    LambdaConfig: Schema.optionalKey(LambdaConfigType),
    AutoVerifiedAttributes: Schema.optionalKey(
      Schema.Array(VerifiedAttributeType),
    ),
    AliasAttributes: Schema.optionalKey(Schema.Array(AliasAttributeType)),
    UsernameAttributes: Schema.optionalKey(Schema.Array(UsernameAttributeType)),
    SmsVerificationMessage: Schema.optionalKey(SmsVerificationMessageType),
    EmailVerificationMessage: Schema.optionalKey(EmailVerificationMessageType),
    EmailVerificationSubject: Schema.optionalKey(EmailVerificationSubjectType),
    VerificationMessageTemplate: Schema.optionalKey(
      VerificationMessageTemplateType,
    ),
    SmsAuthenticationMessage: Schema.optionalKey(SmsVerificationMessageType),
    MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
    UserAttributeUpdateSettings: Schema.optionalKey(
      UserAttributeUpdateSettingsType,
    ),
    DeviceConfiguration: Schema.optionalKey(DeviceConfigurationType),
    EmailConfiguration: Schema.optionalKey(EmailConfigurationType),
    SmsConfiguration: Schema.optionalKey(SmsConfigurationType),
    UserPoolTags: Schema.optionalKey(UserPoolTagsType),
    AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfigType),
    Schema: Schema.optionalKey(
      Schema.Array(SchemaAttributeType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    UserPoolAddOns: Schema.optionalKey(UserPoolAddOnsType),
    UsernameConfiguration: Schema.optionalKey(UsernameConfigurationType),
    AccountRecoverySetting: Schema.optionalKey(AccountRecoverySettingType),
    UserPoolTier: Schema.optionalKey(UserPoolTierType),
    KeyConfiguration: Schema.optionalKey(KeyConfigurationType),
    IssuerConfiguration: Schema.optionalKey(IssuerConfigurationType),
    AcrConfiguration: Schema.optionalKey(AcrConfigurationType),
  }),
);

export type CreateUserPoolRequest = typeof CreateUserPoolRequest.Type;

export const UpdateUserPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: UserPoolIdType,
    Policies: Schema.optionalKey(UserPoolPolicyType),
    DeletionProtection: Schema.optionalKey(DeletionProtectionType),
    LambdaConfig: Schema.optionalKey(LambdaConfigType),
    AutoVerifiedAttributes: Schema.optionalKey(
      Schema.Array(VerifiedAttributeType),
    ),
    SmsVerificationMessage: Schema.optionalKey(SmsVerificationMessageType),
    EmailVerificationMessage: Schema.optionalKey(EmailVerificationMessageType),
    EmailVerificationSubject: Schema.optionalKey(EmailVerificationSubjectType),
    VerificationMessageTemplate: Schema.optionalKey(
      VerificationMessageTemplateType,
    ),
    SmsAuthenticationMessage: Schema.optionalKey(SmsVerificationMessageType),
    UserAttributeUpdateSettings: Schema.optionalKey(
      UserAttributeUpdateSettingsType,
    ),
    MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
    DeviceConfiguration: Schema.optionalKey(DeviceConfigurationType),
    EmailConfiguration: Schema.optionalKey(EmailConfigurationType),
    SmsConfiguration: Schema.optionalKey(SmsConfigurationType),
    UserPoolTags: Schema.optionalKey(UserPoolTagsType),
    AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfigType),
    UserPoolAddOns: Schema.optionalKey(UserPoolAddOnsType),
    AccountRecoverySetting: Schema.optionalKey(AccountRecoverySettingType),
    PoolName: Schema.optionalKey(UserPoolNameType),
    UserPoolTier: Schema.optionalKey(UserPoolTierType),
    KeyConfiguration: Schema.optionalKey(KeyConfigurationType),
    IssuerConfiguration: Schema.optionalKey(IssuerConfigurationType),
    AcrConfiguration: Schema.optionalKey(AcrConfigurationType),
  }),
);

export type UpdateUserPoolRequest = typeof UpdateUserPoolRequest.Type;

export const UserPoolType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(UserPoolIdType),
    Name: Schema.optionalKey(UserPoolNameType),
    Policies: Schema.optionalKey(UserPoolPolicyType),
    DeletionProtection: Schema.optionalKey(DeletionProtectionType),
    LambdaConfig: Schema.optionalKey(LambdaConfigType),
    Status: Schema.optionalKey(StatusType),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    SchemaAttributes: Schema.optionalKey(
      Schema.Array(SchemaAttributeType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    AutoVerifiedAttributes: Schema.optionalKey(
      Schema.Array(VerifiedAttributeType),
    ),
    AliasAttributes: Schema.optionalKey(Schema.Array(AliasAttributeType)),
    UsernameAttributes: Schema.optionalKey(Schema.Array(UsernameAttributeType)),
    SmsVerificationMessage: Schema.optionalKey(SmsVerificationMessageType),
    EmailVerificationMessage: Schema.optionalKey(EmailVerificationMessageType),
    EmailVerificationSubject: Schema.optionalKey(EmailVerificationSubjectType),
    VerificationMessageTemplate: Schema.optionalKey(
      VerificationMessageTemplateType,
    ),
    SmsAuthenticationMessage: Schema.optionalKey(SmsVerificationMessageType),
    UserAttributeUpdateSettings: Schema.optionalKey(
      UserAttributeUpdateSettingsType,
    ),
    MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
    DeviceConfiguration: Schema.optionalKey(DeviceConfigurationType),
    EstimatedNumberOfUsers: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    EmailConfiguration: Schema.optionalKey(EmailConfigurationType),
    SmsConfiguration: Schema.optionalKey(SmsConfigurationType),
    UserPoolTags: Schema.optionalKey(UserPoolTagsType),
    SmsConfigurationFailure: Schema.optionalKey(StringType),
    EmailConfigurationFailure: Schema.optionalKey(StringType),
    Domain: Schema.optionalKey(DomainType),
    CustomDomain: Schema.optionalKey(DomainType),
    AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfigType),
    UserPoolAddOns: Schema.optionalKey(UserPoolAddOnsType),
    UsernameConfiguration: Schema.optionalKey(UsernameConfigurationType),
    Arn: Schema.optionalKey(ArnType),
    AccountRecoverySetting: Schema.optionalKey(AccountRecoverySettingType),
    UserPoolTier: Schema.optionalKey(UserPoolTierType),
    KeyConfiguration: Schema.optionalKey(KeyConfigurationType),
    IssuerConfiguration: Schema.optionalKey(IssuerConfigurationType),
    AcrConfiguration: Schema.optionalKey(AcrConfigurationType),
  }).annotate({ identifier: "UserPoolType" }),
);

export type UserPoolType = typeof UserPoolType.Type;

export const CreateUserPoolDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Domain: DomainType,
      UserPoolId: UserPoolIdType,
      ManagedLoginVersion: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      CustomDomainConfig: Schema.optionalKey(CustomDomainConfigType),
      Routing: Schema.optionalKey(RoutingType),
    }),
);

export type CreateUserPoolDomainRequest =
  typeof CreateUserPoolDomainRequest.Type;

export const CreateUserPoolDomainResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ManagedLoginVersion: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      CloudFrontDomain: Schema.optionalKey(DomainType),
      Routing: Schema.optionalKey(RoutingType),
    }),
);

export type CreateUserPoolDomainResponse =
  typeof CreateUserPoolDomainResponse.Type;

export const UpdateUserPoolDomainRequest = CreateUserPoolDomainRequest;

export type UpdateUserPoolDomainRequest =
  typeof UpdateUserPoolDomainRequest.Type;

export const UpdateUserPoolDomainResponse = CreateUserPoolDomainResponse;

export type UpdateUserPoolDomainResponse =
  typeof UpdateUserPoolDomainResponse.Type;

export const DomainDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    AWSAccountId: Schema.optionalKey(AWSAccountIdType),
    Domain: Schema.optionalKey(DomainType),
    S3Bucket: Schema.optionalKey(S3BucketType),
    CloudFrontDistribution: Schema.optionalKey(StringType),
    Version: Schema.optionalKey(DomainVersionType),
    Status: Schema.optionalKey(DomainStatusType),
    CustomDomainConfig: Schema.optionalKey(CustomDomainConfigType),
    ManagedLoginVersion: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Routing: Schema.optionalKey(RoutingType),
  }).annotate({ identifier: "DomainDescriptionType" }),
);

export type DomainDescriptionType = typeof DomainDescriptionType.Type;

export const SetLogDeliveryConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      LogConfigurations: Schema.Array(LogConfigurationType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    }),
  );

export type SetLogDeliveryConfigurationRequest =
  typeof SetLogDeliveryConfigurationRequest.Type;

export const LogDeliveryConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      LogConfigurations: Schema.Array(LogConfigurationType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    }).annotate({ identifier: "LogDeliveryConfigurationType" }),
);

export type LogDeliveryConfigurationType =
  typeof LogDeliveryConfigurationType.Type;

export const AccountTakeoverRiskConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NotifyConfiguration: Schema.optionalKey(NotifyConfigurationType),
      Actions: AccountTakeoverActionsType,
    }).annotate({ identifier: "AccountTakeoverRiskConfigurationType" }),
  );

export type AccountTakeoverRiskConfigurationType =
  typeof AccountTakeoverRiskConfigurationType.Type;

export const GetProvisionedLimitResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Limit: LimitType,
    }),
);

export type GetProvisionedLimitResponse =
  typeof GetProvisionedLimitResponse.Type;

export const UpdateProvisionedLimitResponse = GetProvisionedLimitResponse;

export type UpdateProvisionedLimitResponse =
  typeof UpdateProvisionedLimitResponse.Type;

export const GetUserPoolMfaConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SmsMfaConfiguration: Schema.optionalKey(SmsMfaConfigType),
      SoftwareTokenMfaConfiguration: Schema.optionalKey(
        SoftwareTokenMfaConfigType,
      ),
      EmailMfaConfiguration: Schema.optionalKey(EmailMfaConfigType),
      MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
      WebAuthnConfiguration: Schema.optionalKey(WebAuthnConfigurationType),
    }),
);

export type GetUserPoolMfaConfigResponse =
  typeof GetUserPoolMfaConfigResponse.Type;

export const SetUserPoolMfaConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      SmsMfaConfiguration: Schema.optionalKey(SmsMfaConfigType),
      SoftwareTokenMfaConfiguration: Schema.optionalKey(
        SoftwareTokenMfaConfigType,
      ),
      EmailMfaConfiguration: Schema.optionalKey(EmailMfaConfigType),
      MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
      WebAuthnConfiguration: Schema.optionalKey(WebAuthnConfigurationType),
    }),
);

export type SetUserPoolMfaConfigRequest =
  typeof SetUserPoolMfaConfigRequest.Type;

export const SetUserPoolMfaConfigResponse = GetUserPoolMfaConfigResponse;

export type SetUserPoolMfaConfigResponse =
  typeof SetUserPoolMfaConfigResponse.Type;

export const ListUserPoolsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPools: Schema.optionalKey(Schema.Array(UserPoolDescriptionType)),
    NextToken: Schema.optionalKey(PaginationKeyType),
  }),
);

export type ListUserPoolsResponse = typeof ListUserPoolsResponse.Type;

export const CreateUserPoolResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPool: Schema.optionalKey(UserPoolType),
  }),
);

export type CreateUserPoolResponse = typeof CreateUserPoolResponse.Type;

export const DescribeUserPoolResponse = CreateUserPoolResponse;

export type DescribeUserPoolResponse = typeof DescribeUserPoolResponse.Type;

export const DescribeUserPoolDomainResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DomainDescription: Schema.optionalKey(DomainDescriptionType),
    }),
);

export type DescribeUserPoolDomainResponse =
  typeof DescribeUserPoolDomainResponse.Type;

export const GetLogDeliveryConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LogDeliveryConfiguration: Schema.optionalKey(
        LogDeliveryConfigurationType,
      ),
    }),
  );

export type GetLogDeliveryConfigurationResponse =
  typeof GetLogDeliveryConfigurationResponse.Type;

export const SetLogDeliveryConfigurationResponse =
  GetLogDeliveryConfigurationResponse;

export type SetLogDeliveryConfigurationResponse =
  typeof SetLogDeliveryConfigurationResponse.Type;

export const SetRiskConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolId: UserPoolIdType,
      ClientId: Schema.optionalKey(ClientIdType),
      CompromisedCredentialsRiskConfiguration: Schema.optionalKey(
        CompromisedCredentialsRiskConfigurationType,
      ),
      AccountTakeoverRiskConfiguration: Schema.optionalKey(
        AccountTakeoverRiskConfigurationType,
      ),
      RiskExceptionConfiguration: Schema.optionalKey(
        RiskExceptionConfigurationType,
      ),
    }),
);

export type SetRiskConfigurationRequest =
  typeof SetRiskConfigurationRequest.Type;

export const RiskConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserPoolId: Schema.optionalKey(UserPoolIdType),
    ClientId: Schema.optionalKey(ClientIdType),
    CompromisedCredentialsRiskConfiguration: Schema.optionalKey(
      CompromisedCredentialsRiskConfigurationType,
    ),
    AccountTakeoverRiskConfiguration: Schema.optionalKey(
      AccountTakeoverRiskConfigurationType,
    ),
    RiskExceptionConfiguration: Schema.optionalKey(
      RiskExceptionConfigurationType,
    ),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "RiskConfigurationType" }),
);

export type RiskConfigurationType = typeof RiskConfigurationType.Type;

export const DescribeRiskConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RiskConfiguration: RiskConfigurationType,
    }),
  );

export type DescribeRiskConfigurationResponse =
  typeof DescribeRiskConfigurationResponse.Type;

export const SetRiskConfigurationResponse = DescribeRiskConfigurationResponse;

export type SetRiskConfigurationResponse =
  typeof SetRiskConfigurationResponse.Type;
