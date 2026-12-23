// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(tkn|sso)[a-z0-9]{25}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=/]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[!$-;=@-\\[\\]_a-z~]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^_\\p{Z}][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_\\p{Z}]+$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\s+=.@-]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^Level[1-4]$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\s+=,.@-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(terms-of-use|privacy-policy)$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^cognito:(default|dutch|english|french|spanish|german|bahasa-indonesia|italian|japanese|korean|portuguese-brazil|chinese-(simplified|traditional))$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\{####\\}", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^import-[0-9a-zA-Z-]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-_+/=.]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\s]+$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\- ]+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\x21\\x23-\\x2E\\x30-\\x5B\\x5D-\\x7E]+$", "u"),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w]+$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{##[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*##\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+@[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-fA-F]+$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-eusc):secretsmanager:([\\d\\w\\-]+):(\\d{12}):secret\\/[\\w+=\\/,.@\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*(?<!\\.)$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$", "u"),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:::[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]+$", "u"),
  ),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    reasonCode: optionalKey(Schema_String),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const OperationNotEnabledException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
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
  Struct({
    UserConfirmationNecessary: optionalKey(
      Schema_Boolean.annotate({ default: false }),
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
    Struct({
      CredentialCreationOptions: Json.annotate({ expected: "JSON value" }),
    }),
  );

export type StartWebAuthnRegistrationResponse =
  typeof StartWebAuthnRegistrationResponse.Type;

export const WebAuthnConfigurationMissingException =
  OperationNotEnabledException;

export type WebAuthnConfigurationMissingException =
  typeof WebAuthnConfigurationMissingException.Type;

export const CachedCIMDURLDoesNotExistException = OperationNotEnabledException;

export type CachedCIMDURLDoesNotExistException =
  typeof CachedCIMDURLDoesNotExistException.Type;

export const ServiceQuotaExceededException = OperationNotEnabledException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const EnableSoftwareTokenMFAException = OperationNotEnabledException;

export type EnableSoftwareTokenMFAException =
  typeof EnableSoftwareTokenMFAException.Type;

export const UserPoolIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(55),
    schemaPattern_2.annotate({ identifier: "UserPoolIdType" }),
  ),
);

export type UserPoolIdType = typeof UserPoolIdType.Type;

export const ClientIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "ClientIdType" }),
  ),
);

export type ClientIdType = typeof ClientIdType.Type;

export const ClientSecretType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(24),
    isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ClientSecretType" }),
  ),
);

export type ClientSecretType = typeof ClientSecretType.Type;

export const UsernameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "UsernameType" }),
  ),
);

export type UsernameType = typeof UsernameType.Type;

export const GroupNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "GroupNameType" }),
  ),
);

export type GroupNameType = typeof GroupNameType.Type;

export const PasswordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "PasswordType" }),
  ),
);

export type PasswordType = typeof PasswordType.Type;

export const MessageActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RESEND"), Literal("SUPPRESS")]).annotate({
    identifier: "MessageActionType",
  }),
);

export type MessageActionType = typeof MessageActionType.Type;

export const DeliveryMediumType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SMS"), Literal("EMAIL")]).annotate({
    identifier: "DeliveryMediumType",
  }),
);

export type DeliveryMediumType = typeof DeliveryMediumType.Type;

export const AttributeNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_6.annotate({ identifier: "AttributeNameType" }),
  ),
);

export type AttributeNameType = typeof AttributeNameType.Type;

export const StringType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(131072).annotate({ identifier: "StringType" }),
  ),
);

export type StringType = typeof StringType.Type;

export const DeviceKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(55),
    schemaPattern_7.annotate({ identifier: "DeviceKeyType" }),
  ),
);

export type DeviceKeyType = typeof DeviceKeyType.Type;

export const UserStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNCONFIRMED"),
    Literal("CONFIRMED"),
    Literal("ARCHIVED"),
    Literal("COMPROMISED"),
    Literal("UNKNOWN"),
    Literal("RESET_REQUIRED"),
    Literal("FORCE_CHANGE_PASSWORD"),
    Literal("EXTERNAL_PROVIDER"),
  ]).annotate({ identifier: "UserStatusType" }),
);

export type UserStatusType = typeof UserStatusType.Type;

export const AuthFactorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PASSWORD"),
    Literal("EMAIL_OTP"),
    Literal("SMS_OTP"),
    Literal("WEB_AUTHN"),
    Literal("SOFTWARE_TOKEN"),
  ]).annotate({ identifier: "AuthFactorType" }),
);

export type AuthFactorType = typeof AuthFactorType.Type;

export const AuthFlowType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("USER_SRP_AUTH"),
    Literal("REFRESH_TOKEN_AUTH"),
    Literal("REFRESH_TOKEN"),
    Literal("CUSTOM_AUTH"),
    Literal("ADMIN_NO_SRP_AUTH"),
    Literal("USER_PASSWORD_AUTH"),
    Literal("ADMIN_USER_PASSWORD_AUTH"),
    Literal("USER_AUTH"),
  ]).annotate({ identifier: "AuthFlowType" }),
);

export type AuthFlowType = typeof AuthFlowType.Type;

export const SessionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(20),
    isMaxCodePoints(4096).annotate({ identifier: "SessionType" }),
  ),
);

export type SessionType = typeof SessionType.Type;

export const ChallengeNameType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SMS_MFA"),
    Literal("EMAIL_OTP"),
    Literal("SOFTWARE_TOKEN_MFA"),
    Literal("SELECT_MFA_TYPE"),
    Literal("MFA_SETUP"),
    Literal("PASSWORD_VERIFIER"),
    Literal("CUSTOM_CHALLENGE"),
    Literal("SELECT_CHALLENGE"),
    Literal("DEVICE_SRP_AUTH"),
    Literal("DEVICE_PASSWORD_VERIFIER"),
    Literal("ADMIN_NO_SRP_AUTH"),
    Literal("NEW_PASSWORD_REQUIRED"),
    Literal("SMS_OTP"),
    Literal("PASSWORD"),
    Literal("WEB_AUTHN"),
    Literal("PASSWORD_SRP"),
  ]).annotate({ identifier: "ChallengeNameType" }),
);

export type ChallengeNameType = typeof ChallengeNameType.Type;

export const SearchPaginationTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_5.annotate({ identifier: "SearchPaginationTokenType" }),
  ),
);

export type SearchPaginationTokenType = typeof SearchPaginationTokenType.Type;

export const PaginationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(131072),
    schemaPattern_5.annotate({ identifier: "PaginationKey" }),
  ),
);

export type PaginationKey = typeof PaginationKey.Type;

export const AdminResetUserPasswordMessageActionType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("SEND"), Literal("SUPPRESS")]).annotate({
      identifier: "AdminResetUserPasswordMessageActionType",
    }),
  );

export type AdminResetUserPasswordMessageActionType =
  typeof AdminResetUserPasswordMessageActionType.Type;

export const SessionIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(28),
    isMaxCodePoints(28),
    schemaPattern_8.annotate({ identifier: "SessionIdType" }),
  ),
);

export type SessionIdType = typeof SessionIdType.Type;

export const RevokeAssociatedSessionsType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("NONE"), Literal("LINKED")]).annotate({
      identifier: "RevokeAssociatedSessionsType",
    }),
);

export type RevokeAssociatedSessionsType =
  typeof RevokeAssociatedSessionsType.Type;

export const SMSMfaSettingsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    PreferredMfa: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "SMSMfaSettingsType" }),
);

export type SMSMfaSettingsType = typeof SMSMfaSettingsType.Type;

export const SoftwareTokenMfaSettingsType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
      PreferredMfa: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "SoftwareTokenMfaSettingsType" }),
);

export type SoftwareTokenMfaSettingsType =
  typeof SoftwareTokenMfaSettingsType.Type;

export const EmailMfaSettingsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    PreferredMfa: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "EmailMfaSettingsType" }),
);

export type EmailMfaSettingsType = typeof EmailMfaSettingsType.Type;

export const WebAuthnMfaSettingsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "WebAuthnMfaSettingsType" }),
);

export type WebAuthnMfaSettingsType = typeof WebAuthnMfaSettingsType.Type;

export const EventIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_9.annotate({ identifier: "EventIdType" }),
  ),
);

export type EventIdType = typeof EventIdType.Type;

export const FeedbackValueType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Valid"), Literal("Invalid")]).annotate({
    identifier: "FeedbackValueType",
  }),
);

export type FeedbackValueType = typeof FeedbackValueType.Type;

export const DeviceRememberedStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("remembered"), Literal("not_remembered")]).annotate({
    identifier: "DeviceRememberedStatusType",
  }),
);

export type DeviceRememberedStatusType = typeof DeviceRememberedStatusType.Type;

export const ManagedLoginBrandingIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_10.annotate({ identifier: "ManagedLoginBrandingIdType" }),
  ),
);

export type ManagedLoginBrandingIdType = typeof ManagedLoginBrandingIdType.Type;

export const TokenModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_11.annotate({ identifier: "TokenModelType" }),
  ),
);

export type TokenModelType = typeof TokenModelType.Type;

export const SecretCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(16),
    schemaPattern_12.annotate({ identifier: "SecretCodeType" }),
  ),
);

export type SecretCodeType = typeof SecretCodeType.Type;

export const TermsIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_10.annotate({ identifier: "TermsIdType" })),
);

export type TermsIdType = typeof TermsIdType.Type;

export const RestoreIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_13.annotate({ identifier: "RestoreIdType" }),
  ),
);

export type RestoreIdType = typeof RestoreIdType.Type;

export const DeviceNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "DeviceNameType" }),
  ),
);

export type DeviceNameType = typeof DeviceNameType.Type;

export const SecretHashType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_14.annotate({ identifier: "SecretHashType" }),
  ),
);

export type SecretHashType = typeof SecretHashType.Type;

export const ConfirmationCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "ConfirmationCodeType" }),
  ),
);

export type ConfirmationCodeType = typeof ConfirmationCodeType.Type;

export const CIMDPolicyNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_15.annotate({ identifier: "CIMDPolicyNameType" }),
  ),
);

export type CIMDPolicyNameType = typeof CIMDPolicyNameType.Type;

export const URLPatternType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(256),
    schemaPattern_16.annotate({ identifier: "URLPatternType" }),
  ),
);

export type URLPatternType = typeof URLPatternType.Type;

export const DescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "DescriptionType" }),
  ),
);

export type DescriptionType = typeof DescriptionType.Type;

export const ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_17.annotate({ identifier: "ArnType" }),
  ),
);

export type ArnType = typeof ArnType.Type;

export const ProviderNameTypeV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_18.annotate({ identifier: "ProviderNameTypeV2" }),
  ),
);

export type ProviderNameTypeV2 = typeof ProviderNameTypeV2.Type;

export const IdentityProviderTypeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SAML"),
    Literal("Facebook"),
    Literal("Google"),
    Literal("LoginWithAmazon"),
    Literal("SignInWithApple"),
    Literal("OIDC"),
  ]).annotate({ identifier: "IdentityProviderTypeType" }),
);

export type IdentityProviderTypeType = typeof IdentityProviderTypeType.Type;

export const IdpIdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(40),
    schemaPattern_19.annotate({ identifier: "IdpIdentifierType" }),
  ),
);

export type IdpIdentifierType = typeof IdpIdentifierType.Type;

export const ManagedLoginBrandingNameType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_21.annotate({ identifier: "ManagedLoginBrandingNameType" }),
    ),
);

export type ManagedLoginBrandingNameType =
  typeof ManagedLoginBrandingNameType.Type;

export const ResourceServerIdentifierType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_22.annotate({ identifier: "ResourceServerIdentifierType" }),
    ),
);

export type ResourceServerIdentifierType =
  typeof ResourceServerIdentifierType.Type;

export const ResourceServerNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_21.annotate({ identifier: "ResourceServerNameType" }),
  ),
);

export type ResourceServerNameType = typeof ResourceServerNameType.Type;

export const TermsNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_23.annotate({ identifier: "TermsNameType" }),
  ),
);

export type TermsNameType = typeof TermsNameType.Type;

export const TermsSourceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("LINK").annotate({ identifier: "TermsSourceType" }),
);

export type TermsSourceType = typeof TermsSourceType.Type;

export const TermsEnforcementType = /* @__PURE__ */ initializeSchema(() =>
  Literal("NONE").annotate({ identifier: "TermsEnforcementType" }),
);

export type TermsEnforcementType = typeof TermsEnforcementType.Type;

export const UserImportJobNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_21.annotate({ identifier: "UserImportJobNameType" }),
  ),
);

export type UserImportJobNameType = typeof UserImportJobNameType.Type;

export const PasswordHashingAlgorithmType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("BCRYPT"),
      Literal("SCRYPT"),
      Literal("ARGON2ID"),
      Literal("PBKDF2_SHA256"),
    ]).annotate({ identifier: "PasswordHashingAlgorithmType" }),
);

export type PasswordHashingAlgorithmType =
  typeof PasswordHashingAlgorithmType.Type;

export const UserPoolNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_21.annotate({ identifier: "UserPoolNameType" }),
  ),
);

export type UserPoolNameType = typeof UserPoolNameType.Type;

export const DeletionProtectionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("INACTIVE")]).annotate({
    identifier: "DeletionProtectionType",
  }),
);

export type DeletionProtectionType = typeof DeletionProtectionType.Type;

export const VerifiedAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("phone_number"), Literal("email")]).annotate({
    identifier: "VerifiedAttributeType",
  }),
);

export type VerifiedAttributeType = typeof VerifiedAttributeType.Type;

export const AliasAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("phone_number"),
    Literal("email"),
    Literal("preferred_username"),
  ]).annotate({ identifier: "AliasAttributeType" }),
);

export type AliasAttributeType = typeof AliasAttributeType.Type;

export const UsernameAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("phone_number"), Literal("email")]).annotate({
    identifier: "UsernameAttributeType",
  }),
);

export type UsernameAttributeType = typeof UsernameAttributeType.Type;

export const SmsVerificationMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(140),
    schemaPattern_25.annotate({ identifier: "SmsVerificationMessageType" }),
  ),
);

export type SmsVerificationMessageType = typeof SmsVerificationMessageType.Type;

export const EmailVerificationMessageType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(20000),
      schemaPattern_26.annotate({ identifier: "EmailVerificationMessageType" }),
    ),
);

export type EmailVerificationMessageType =
  typeof EmailVerificationMessageType.Type;

export const EmailVerificationSubjectType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_27.annotate({ identifier: "EmailVerificationSubjectType" }),
    ),
);

export type EmailVerificationSubjectType =
  typeof EmailVerificationSubjectType.Type;

export const UserPoolMfaType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OFF"), Literal("ON"), Literal("OPTIONAL")]).annotate({
    identifier: "UserPoolMfaType",
  }),
);

export type UserPoolMfaType = typeof UserPoolMfaType.Type;

export const DeviceConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChallengeRequiredOnNewDevice: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeviceOnlyRememberedOnUserPrompt: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "DeviceConfigurationType" }),
);

export type DeviceConfigurationType = typeof DeviceConfigurationType.Type;

export const UsernameConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CaseSensitive: Schema_Boolean,
  }).annotate({ identifier: "UsernameConfigurationType" }),
);

export type UsernameConfigurationType = typeof UsernameConfigurationType.Type;

export const UserPoolTierType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LITE"), Literal("ESSENTIALS"), Literal("PLUS")]).annotate({
    identifier: "UserPoolTierType",
  }),
);

export type UserPoolTierType = typeof UserPoolTierType.Type;

export const ClientNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_21.annotate({ identifier: "ClientNameType" }),
  ),
);

export type ClientNameType = typeof ClientNameType.Type;

export const ClientPermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ClientPermissionType" }),
  ),
);

export type ClientPermissionType = typeof ClientPermissionType.Type;

export const ExplicitAuthFlowsType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ADMIN_NO_SRP_AUTH"),
    Literal("CUSTOM_AUTH_FLOW_ONLY"),
    Literal("USER_PASSWORD_AUTH"),
    Literal("ALLOW_ADMIN_USER_PASSWORD_AUTH"),
    Literal("ALLOW_CUSTOM_AUTH"),
    Literal("ALLOW_USER_PASSWORD_AUTH"),
    Literal("ALLOW_USER_SRP_AUTH"),
    Literal("ALLOW_REFRESH_TOKEN_AUTH"),
    Literal("ALLOW_USER_AUTH"),
    Literal("ALLOW_TOKEN_EXCHANGE_DELEGATION"),
    Literal("ALLOW_TOKEN_EXCHANGE_IMPERSONATION"),
  ]).annotate({ identifier: "ExplicitAuthFlowsType" }),
);

export type ExplicitAuthFlowsType = typeof ExplicitAuthFlowsType.Type;

export const ProviderNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_15.annotate({ identifier: "ProviderNameType" }),
  ),
);

export type ProviderNameType = typeof ProviderNameType.Type;

export const RedirectUrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "RedirectUrlType" }),
  ),
);

export type RedirectUrlType = typeof RedirectUrlType.Type;

export const OAuthFlowType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("code"),
    Literal("implicit"),
    Literal("client_credentials"),
  ]).annotate({ identifier: "OAuthFlowType" }),
);

export type OAuthFlowType = typeof OAuthFlowType.Type;

export const ScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_22.annotate({ identifier: "ScopeType" }),
  ),
);

export type ScopeType = typeof ScopeType.Type;

export const PreventUserExistenceErrorTypes = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("LEGACY"), Literal("ENABLED")]).annotate({
      identifier: "PreventUserExistenceErrorTypes",
    }),
);

export type PreventUserExistenceErrorTypes =
  typeof PreventUserExistenceErrorTypes.Type;

export const DomainType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_29.annotate({ identifier: "DomainType" }),
  ),
);

export type DomainType = typeof DomainType.Type;

export const RegionNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(32).annotate({ identifier: "RegionNameType" }),
  ),
);

export type RegionNameType = typeof RegionNameType.Type;

export const CIMDPolicyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_30.annotate({ identifier: "CIMDPolicyIdType" }),
  ),
);

export type CIMDPolicyIdType = typeof CIMDPolicyIdType.Type;

export const ClientSecretIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ClientSecretIdType" }),
  ),
);

export type ClientSecretIdType = typeof ClientSecretIdType.Type;

export const UserImportJobIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(55),
    schemaPattern_31.annotate({ identifier: "UserImportJobIdType" }),
  ),
);

export type UserImportJobIdType = typeof UserImportJobIdType.Type;

export const GetDerivedTokenTokenModelType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(131072),
      schemaPattern_32.annotate({
        identifier: "GetDerivedTokenTokenModelType",
      }),
    ),
);

export type GetDerivedTokenTokenModelType =
  typeof GetDerivedTokenTokenModelType.Type;

export const TokenTypeIdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCESS_TOKEN"),
    Literal("ID_TOKEN"),
    Literal("SAML2"),
  ]).annotate({ identifier: "TokenTypeIdentifierType" }),
);

export type TokenTypeIdentifierType = typeof TokenTypeIdentifierType.Type;

export const AudienceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_22.annotate({ identifier: "AudienceType" }),
  ),
);

export type AudienceType = typeof AudienceType.Type;

export const IssuedTokenTypeIdentifierType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ACCESS_TOKEN"), Literal("ID_TOKEN")]).annotate({
      identifier: "IssuedTokenTypeIdentifierType",
    }),
);

export type IssuedTokenTypeIdentifierType =
  typeof IssuedTokenTypeIdentifierType.Type;

export const OAuthTokenTypeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Bearer"), Literal("N_A")]).annotate({
    identifier: "OAuthTokenTypeType",
  }),
);

export type OAuthTokenTypeType = typeof OAuthTokenTypeType.Type;

export const ClientSSOSessionConfigType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxValidityMinutes: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(129600).annotate({
        expected: "a value less than or equal to 129600",
      }),
    ),
  }).annotate({ identifier: "ClientSSOSessionConfigType" }),
);

export type ClientSSOSessionConfigType = typeof ClientSSOSessionConfigType.Type;

export const SoftwareTokenMfaConfigType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "SoftwareTokenMfaConfigType" }),
);

export type SoftwareTokenMfaConfigType = typeof SoftwareTokenMfaConfigType.Type;

export const UserSessionTrackingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "UserSessionTrackingType",
  }),
);

export type UserSessionTrackingType = typeof UserSessionTrackingType.Type;

export const UserPoolTokenSessionConfigType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxPerUser: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "UserPoolTokenSessionConfigType" }),
);

export type UserPoolTokenSessionConfigType =
  typeof UserPoolTokenSessionConfigType.Type;

export const PaginationKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_5.annotate({ identifier: "PaginationKeyType" }),
  ),
);

export type PaginationKeyType = typeof PaginationKeyType.Type;

export const ClientTypeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REGULAR"), Literal("DCR")]).annotate({
    identifier: "ClientTypeType",
  }),
);

export type ClientTypeType = typeof ClientTypeType.Type;

export const UserFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "UserFilterType" }),
  ),
);

export type UserFilterType = typeof UserFilterType.Type;

export const CSSType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(131072).annotate({ identifier: "CSSType" }),
  ),
);

export type CSSType = typeof CSSType.Type;

export const ImageFileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(131072).annotate({ identifier: "ImageFileType" }),
  ),
);

export type ImageFileType = typeof ImageFileType.Type;

export const TagKeysType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKeysType" }),
  ),
);

export type TagKeysType = typeof TagKeysType.Type;

export const MetadataURLType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(256),
    schemaPattern_33.annotate({ identifier: "MetadataURLType" }),
  ),
);

export type MetadataURLType = typeof MetadataURLType.Type;

export const CIMDCacheActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REFRESH"), Literal("INVALIDATE")]).annotate({
    identifier: "CIMDCacheActionType",
  }),
);

export type CIMDCacheActionType = typeof CIMDCacheActionType.Type;

export const UpdateReplicaStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("INACTIVE")]).annotate({
    identifier: "UpdateReplicaStatusType",
  }),
);

export type UpdateReplicaStatusType = typeof UpdateReplicaStatusType.Type;

export const SoftwareTokenMFAUserCodeType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(6),
      isMaxCodePoints(6),
      schemaPattern_34.annotate({ identifier: "SoftwareTokenMFAUserCodeType" }),
    ),
);

export type SoftwareTokenMFAUserCodeType =
  typeof SoftwareTokenMFAUserCodeType.Type;

export const VerifySoftwareTokenResponseType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("SUCCESS"), Literal("ERROR")]).annotate({
      identifier: "VerifySoftwareTokenResponseType",
    }),
);

export type VerifySoftwareTokenResponseType =
  typeof VerifySoftwareTokenResponseType.Type;

export const CustomAttributeNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(27),
    schemaPattern_4.annotate({ identifier: "CustomAttributeNameType" }),
  ),
);

export type CustomAttributeNameType = typeof CustomAttributeNameType.Type;

export const AttributeDataType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("String"),
    Literal("Number"),
    Literal("DateTime"),
    Literal("Boolean"),
  ]).annotate({ identifier: "AttributeDataType" }),
);

export type AttributeDataType = typeof AttributeDataType.Type;

export const AttributeValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "AttributeValueType" }),
  ),
);

export type AttributeValueType = typeof AttributeValueType.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SignIn"),
    Literal("SignUp"),
    Literal("ForgotPassword"),
    Literal("PasswordChange"),
    Literal("ResendCode"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const EventResponseType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Pass"), Literal("Fail"), Literal("InProgress")]).annotate({
    identifier: "EventResponseType",
  }),
);

export type EventResponseType = typeof EventResponseType.Type;

export const SessionTypeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TOKEN"), Literal("SSO")]).annotate({
    identifier: "SessionTypeType",
  }),
);

export type SessionTypeType = typeof SessionTypeType.Type;

export const SessionDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "SessionDeviceType" }),
  ),
);

export type SessionDeviceType = typeof SessionDeviceType.Type;

export const SessionIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "SessionIpAddressType" }),
  ),
);

export type SessionIpAddressType = typeof SessionIpAddressType.Type;

export const RestoreStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PREVIEW_GENERATING"),
    Literal("PREVIEW_GENERATED"),
    Literal("PREVIEW_CANCELLED"),
    Literal("PREVIEW_GENERATION_FAILED"),
    Literal("PREVIEW_EXPIRED"),
    Literal("RESTORING"),
    Literal("RESTORE_COMPLETED"),
    Literal("TEMPORARY_INTERNAL_ERROR_SEE_SUPPORT_CASE"),
    Literal("AWS_ABORTED"),
  ]).annotate({ identifier: "RestoreStatusType" }),
);

export type RestoreStatusType = typeof RestoreStatusType.Type;

export const AcrValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_22.annotate({ identifier: "AcrValueType" }),
  ),
);

export type AcrValueType = typeof AcrValueType.Type;

export const AssetCategoryType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FAVICON_ICO"),
    Literal("FAVICON_SVG"),
    Literal("EMAIL_GRAPHIC"),
    Literal("SMS_GRAPHIC"),
    Literal("AUTH_APP_GRAPHIC"),
    Literal("PASSWORD_GRAPHIC"),
    Literal("PASSKEY_GRAPHIC"),
    Literal("PAGE_HEADER_LOGO"),
    Literal("PAGE_HEADER_BACKGROUND"),
    Literal("PAGE_FOOTER_LOGO"),
    Literal("PAGE_FOOTER_BACKGROUND"),
    Literal("PAGE_BACKGROUND"),
    Literal("FORM_BACKGROUND"),
    Literal("FORM_LOGO"),
    Literal("IDP_BUTTON_ICON"),
  ]).annotate({ identifier: "AssetCategoryType" }),
);

export type AssetCategoryType = typeof AssetCategoryType.Type;

export const ColorSchemeModeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LIGHT"), Literal("DARK"), Literal("DYNAMIC")]).annotate({
    identifier: "ColorSchemeModeType",
  }),
);

export type ColorSchemeModeType = typeof ColorSchemeModeType.Type;

export const AssetExtensionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ICO"),
    Literal("JPEG"),
    Literal("PNG"),
    Literal("SVG"),
    Literal("WEBP"),
  ]).annotate({ identifier: "AssetExtensionType" }),
);

export type AssetExtensionType = typeof AssetExtensionType.Type;

export const AssetBytesType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000000).annotate({ identifier: "AssetBytesType" }),
  ),
);

export type AssetBytesType = typeof AssetBytesType.Type;

export const ResourceIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(40),
    schemaPattern_35.annotate({ identifier: "ResourceIdType" }),
  ),
);

export type ResourceIdType = typeof ResourceIdType.Type;

export const ResourceServerScopeNameType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_36.annotate({ identifier: "ResourceServerScopeNameType" }),
    ),
);

export type ResourceServerScopeNameType =
  typeof ResourceServerScopeNameType.Type;

export const ResourceServerScopeDescriptionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "ResourceServerScopeDescriptionType",
      }),
    ),
  );

export type ResourceServerScopeDescriptionType =
  typeof ResourceServerScopeDescriptionType.Type;

export const ResourceServerManagedByType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("COGNITO").annotate({ identifier: "ResourceServerManagedByType" }),
);

export type ResourceServerManagedByType =
  typeof ResourceServerManagedByType.Type;

export const LinkUrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "LinkUrlType" }),
  ),
);

export type LinkUrlType = typeof LinkUrlType.Type;

export const PreSignedUrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "PreSignedUrlType" }),
  ),
);

export type PreSignedUrlType = typeof PreSignedUrlType.Type;

export const UserImportJobStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Created"),
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Stopping"),
    Literal("Expired"),
    Literal("Stopped"),
    Literal("Failed"),
    Literal("Succeeded"),
  ]).annotate({ identifier: "UserImportJobStatusType" }),
);

export type UserImportJobStatusType = typeof UserImportJobStatusType.Type;

export const CompletionMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_37.annotate({ identifier: "CompletionMessageType" }),
  ),
);

export type CompletionMessageType = typeof CompletionMessageType.Type;

export const PasswordPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimumLength: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(6).annotate({
          expected: "a value greater than or equal to 6",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
    ),
    RequireUppercase: optionalKey(Schema_Boolean.annotate({ default: false })),
    RequireLowercase: optionalKey(Schema_Boolean.annotate({ default: false })),
    RequireNumbers: optionalKey(Schema_Boolean.annotate({ default: false })),
    RequireSymbols: optionalKey(Schema_Boolean.annotate({ default: false })),
    PasswordHistorySize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TemporaryPasswordValidityDays: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
  }).annotate({ identifier: "PasswordPolicyType" }),
);

export type PasswordPolicyType = typeof PasswordPolicyType.Type;

export const EmailVerificationMessageByLinkType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(20000),
      schemaPattern_38.annotate({
        identifier: "EmailVerificationMessageByLinkType",
      }),
    ),
  );

export type EmailVerificationMessageByLinkType =
  typeof EmailVerificationMessageByLinkType.Type;

export const EmailVerificationSubjectByLinkType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_27.annotate({
        identifier: "EmailVerificationSubjectByLinkType",
      }),
    ),
  );

export type EmailVerificationSubjectByLinkType =
  typeof EmailVerificationSubjectByLinkType.Type;

export const DefaultEmailOptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONFIRM_WITH_LINK"), Literal("CONFIRM_WITH_CODE")]).annotate({
    identifier: "DefaultEmailOptionType",
  }),
);

export type DefaultEmailOptionType = typeof DefaultEmailOptionType.Type;

export const EmailAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_39.annotate({ identifier: "EmailAddressType" }),
  ),
);

export type EmailAddressType = typeof EmailAddressType.Type;

export const EmailSendingAccountType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COGNITO_DEFAULT"), Literal("DEVELOPER")]).annotate({
    identifier: "EmailSendingAccountType",
  }),
);

export type EmailSendingAccountType = typeof EmailSendingAccountType.Type;

export const SESConfigurationSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_40.annotate({ identifier: "SESConfigurationSet" }),
  ),
);

export type SESConfigurationSet = typeof SESConfigurationSet.Type;

export const RegionCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(32).annotate({ identifier: "RegionCodeType" }),
  ),
);

export type RegionCodeType = typeof RegionCodeType.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValueType" }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const AdvancedSecurityModeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OFF"), Literal("AUDIT"), Literal("ENFORCED")]).annotate({
    identifier: "AdvancedSecurityModeType",
  }),
);

export type AdvancedSecurityModeType = typeof AdvancedSecurityModeType.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "StatusType",
  }),
);

export type StatusType = typeof StatusType.Type;

export const EncryptionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS_OWNED_KEY"), Literal("CUSTOMER_MANAGED_KEY")]).annotate({
    identifier: "EncryptionKeyType",
  }),
);

export type EncryptionKeyType = typeof EncryptionKeyType.Type;

export const EncryptionKeyArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_17.annotate({ identifier: "EncryptionKeyArnType" }),
  ),
);

export type EncryptionKeyArnType = typeof EncryptionKeyArnType.Type;

export const IssuerType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ORIGINAL"), Literal("UPDATED")]).annotate({
    identifier: "IssuerType",
  }),
);

export type IssuerType = typeof IssuerType.Type;

export const TimeUnitsType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("seconds"),
    Literal("minutes"),
    Literal("hours"),
    Literal("days"),
  ]).annotate({ identifier: "TimeUnitsType" }),
);

export type TimeUnitsType = typeof TimeUnitsType.Type;

export const HexStringType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_41.annotate({ identifier: "HexStringType" }),
  ),
);

export type HexStringType = typeof HexStringType.Type;

export const FeatureType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "FeatureType",
  }),
);

export type FeatureType = typeof FeatureType.Type;

export const ClientSecretArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_42.annotate({ identifier: "ClientSecretArnType" }),
  ),
);

export type ClientSecretArnType = typeof ClientSecretArnType.Type;

export const SecurityPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TLS_V1"),
    Literal("TLS_V1_2_2021"),
    Literal("TLS_V1_3_2025"),
  ]).annotate({ identifier: "SecurityPolicyType" }),
);

export type SecurityPolicyType = typeof SecurityPolicyType.Type;

export const ReplicaStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("INACTIVE"),
    Literal("DELETING"),
  ]).annotate({ identifier: "ReplicaStatusType" }),
);

export type ReplicaStatusType = typeof ReplicaStatusType.Type;

export const ReplicaRoleType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PRIMARY"), Literal("SECONDARY")]).annotate({
    identifier: "ReplicaRoleType",
  }),
);

export type ReplicaRoleType = typeof ReplicaRoleType.Type;

export const AWSAccountIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(12),
    schemaPattern_34.annotate({ identifier: "AWSAccountIdType" }),
  ),
);

export type AWSAccountIdType = typeof AWSAccountIdType.Type;

export const S3BucketType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(1024),
    schemaPattern_43.annotate({ identifier: "S3BucketType" }),
  ),
);

export type S3BucketType = typeof S3BucketType.Type;

export const DomainVersionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20).annotate({ identifier: "DomainVersionType" }),
  ),
);

export type DomainVersionType = typeof DomainVersionType.Type;

export const DomainStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("UPDATING"),
    Literal("ACTIVE"),
    Literal("FAILED"),
  ]).annotate({ identifier: "DomainStatusType" }),
);

export type DomainStatusType = typeof DomainStatusType.Type;

export const LimitClass = /* @__PURE__ */ initializeSchema(() =>
  Literal("API_CATEGORY").annotate({ identifier: "LimitClass" }),
);

export type LimitClass = typeof LimitClass.Type;

export const EmailMfaMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(20000),
    schemaPattern_26.annotate({ identifier: "EmailMfaMessageType" }),
  ),
);

export type EmailMfaMessageType = typeof EmailMfaMessageType.Type;

export const EmailMfaSubjectType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_27.annotate({ identifier: "EmailMfaSubjectType" }),
  ),
);

export type EmailMfaSubjectType = typeof EmailMfaSubjectType.Type;

export const RelyingPartyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(127).annotate({ identifier: "RelyingPartyIdType" }),
  ),
);

export type RelyingPartyIdType = typeof RelyingPartyIdType.Type;

export const UserVerificationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("required"), Literal("preferred")]).annotate({
    identifier: "UserVerificationType",
  }),
);

export type UserVerificationType = typeof UserVerificationType.Type;

export const WebAuthnFactorConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("SINGLE_FACTOR"),
      Literal("MULTI_FACTOR_WITH_USER_VERIFICATION"),
    ]).annotate({ identifier: "WebAuthnFactorConfigurationType" }),
);

export type WebAuthnFactorConfigurationType =
  typeof WebAuthnFactorConfigurationType.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ERROR"), Literal("INFO")]).annotate({
    identifier: "LogLevel",
  }),
);

export type LogLevel = typeof LogLevel.Type;

export const EventSourceName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("userNotification"), Literal("userAuthEvents")]).annotate({
    identifier: "EventSourceName",
  }),
);

export type EventSourceName = typeof EventSourceName.Type;

export const EventFilterType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SIGN_IN"),
    Literal("PASSWORD_CHANGE"),
    Literal("SIGN_UP"),
  ]).annotate({ identifier: "EventFilterType" }),
);

export type EventFilterType = typeof EventFilterType.Type;

export const RiskDecisionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NoRisk"),
    Literal("AccountTakeover"),
    Literal("Block"),
  ]).annotate({ identifier: "RiskDecisionType" }),
);

export type RiskDecisionType = typeof RiskDecisionType.Type;

export const RiskLevelType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Low"), Literal("Medium"), Literal("High")]).annotate({
    identifier: "RiskLevelType",
  }),
);

export type RiskLevelType = typeof RiskLevelType.Type;

export const ChallengeName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Password"), Literal("Mfa")]).annotate({
    identifier: "ChallengeName",
  }),
);

export type ChallengeName = typeof ChallengeName.Type;

export const ChallengeResponse = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Success"), Literal("Failure")]).annotate({
    identifier: "ChallengeResponse",
  }),
);

export type ChallengeResponse = typeof ChallengeResponse.Type;

export const SessionLocationCityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "SessionLocationCityType" }),
  ),
);

export type SessionLocationCityType = typeof SessionLocationCityType.Type;

export const SessionLocationCountryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "SessionLocationCountryType" }),
  ),
);

export type SessionLocationCountryType = typeof SessionLocationCountryType.Type;

export const PreTokenGenerationLambdaVersionType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("V1_0"), Literal("V2_0"), Literal("V3_0")]).annotate({
      identifier: "PreTokenGenerationLambdaVersionType",
    }),
  );

export type PreTokenGenerationLambdaVersionType =
  typeof PreTokenGenerationLambdaVersionType.Type;

export const CustomSMSSenderLambdaVersionType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("V1_0").annotate({
      identifier: "CustomSMSSenderLambdaVersionType",
    }),
  );

export type CustomSMSSenderLambdaVersionType =
  typeof CustomSMSSenderLambdaVersionType.Type;

export const CustomEmailSenderLambdaVersionType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("V1_0").annotate({
      identifier: "CustomEmailSenderLambdaVersionType",
    }),
  );

export type CustomEmailSenderLambdaVersionType =
  typeof CustomEmailSenderLambdaVersionType.Type;

export const InboundFederationLambdaVersionType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("V1_0").annotate({
      identifier: "InboundFederationLambdaVersionType",
    }),
  );

export type InboundFederationLambdaVersionType =
  typeof InboundFederationLambdaVersionType.Type;

export const SmsInviteMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(140),
    schemaPattern_44.annotate({ identifier: "SmsInviteMessageType" }),
  ),
);

export type SmsInviteMessageType = typeof SmsInviteMessageType.Type;

export const EmailInviteMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(20000),
    schemaPattern_45.annotate({ identifier: "EmailInviteMessageType" }),
  ),
);

export type EmailInviteMessageType = typeof EmailInviteMessageType.Type;

export const AdvancedSecurityEnabledModeType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("AUDIT"), Literal("ENFORCED")]).annotate({
      identifier: "AdvancedSecurityEnabledModeType",
    }),
);

export type AdvancedSecurityEnabledModeType =
  typeof AdvancedSecurityEnabledModeType.Type;

export const RecoveryOptionNameType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("verified_email"),
    Literal("verified_phone_number"),
    Literal("admin_only"),
  ]).annotate({ identifier: "RecoveryOptionNameType" }),
);

export type RecoveryOptionNameType = typeof RecoveryOptionNameType.Type;

export const HealthCheckIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64).annotate({ identifier: "HealthCheckIdType" }),
  ),
);

export type HealthCheckIdType = typeof HealthCheckIdType.Type;

export const S3ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(1024),
    schemaPattern_46.annotate({ identifier: "S3ArnType" }),
  ),
);

export type S3ArnType = typeof S3ArnType.Type;

export const CompromisedCredentialsEventActionType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("BLOCK"), Literal("NO_ACTION")]).annotate({
      identifier: "CompromisedCredentialsEventActionType",
    }),
  );

export type CompromisedCredentialsEventActionType =
  typeof CompromisedCredentialsEventActionType.Type;

export const EmailNotificationSubjectType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_27.annotate({ identifier: "EmailNotificationSubjectType" }),
    ),
);

export type EmailNotificationSubjectType =
  typeof EmailNotificationSubjectType.Type;

export const EmailNotificationBodyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(20000),
    schemaPattern_47.annotate({ identifier: "EmailNotificationBodyType" }),
  ),
);

export type EmailNotificationBodyType = typeof EmailNotificationBodyType.Type;

export const AccountTakeoverEventActionType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("BLOCK"),
      Literal("MFA_IF_CONFIGURED"),
      Literal("MFA_REQUIRED"),
      Literal("NO_ACTION"),
    ]).annotate({ identifier: "AccountTakeoverEventActionType" }),
);

export type AccountTakeoverEventActionType =
  typeof AccountTakeoverEventActionType.Type;

export const DeleteUserPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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

export const GetUserPoolSessionConfigurationRequest = DeleteUserPoolRequest;

export type GetUserPoolSessionConfigurationRequest =
  typeof GetUserPoolSessionConfigurationRequest.Type;

export const InitiatePointInTimeRecoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      RestoreTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type InitiatePointInTimeRecoveryRequest =
  typeof InitiatePointInTimeRecoveryRequest.Type;

export const DeleteUserPoolClientRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
    }),
);

export type DeleteUserPoolClientRequest =
  typeof DeleteUserPoolClientRequest.Type;

export const DescribeManagedLoginBrandingByClientRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ReturnMergedResources: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type DescribeManagedLoginBrandingByClientRequest =
  typeof DescribeManagedLoginBrandingByClientRequest.Type;

export const DescribeRiskConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: optionalKey(ClientIdType),
    }),
  );

export type DescribeRiskConfigurationRequest =
  typeof DescribeRiskConfigurationRequest.Type;

export const DescribeUserPoolClientRequest = DeleteUserPoolClientRequest;

export type DescribeUserPoolClientRequest =
  typeof DescribeUserPoolClientRequest.Type;

export const GetUICustomizationRequest = DescribeRiskConfigurationRequest;

export type GetUICustomizationRequest = typeof GetUICustomizationRequest.Type;

export const GetUserPoolClientSessionConfigurationRequest =
  DeleteUserPoolClientRequest;

export type GetUserPoolClientSessionConfigurationRequest =
  typeof GetUserPoolClientSessionConfigurationRequest.Type;

export const AddUserPoolClientSecretRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ClientSecret: optionalKey(ClientSecretType),
    }),
);

export type AddUserPoolClientSecretRequest =
  typeof AddUserPoolClientSecretRequest.Type;

export const AdminDeleteSoftwareTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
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
  Struct({
    GroupName: GroupNameType,
    UserPoolId: UserPoolIdType,
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const GetGroupRequest = DeleteGroupRequest;

export type GetGroupRequest = typeof GetGroupRequest.Type;

export const AdminSetUserPasswordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      Password: PasswordType,
      Permanent: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type AdminSetUserPasswordRequest =
  typeof AdminSetUserPasswordRequest.Type;

export const AdminDeleteUserAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      UserAttributeNames: Schema_Array(AttributeNameType),
    }),
  );

export type AdminDeleteUserAttributesRequest =
  typeof AdminDeleteUserAttributesRequest.Type;

export const MFAOptionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryMedium: optionalKey(DeliveryMediumType),
    AttributeName: optionalKey(AttributeNameType),
  }).annotate({ identifier: "MFAOptionType" }),
);

export type MFAOptionType = typeof MFAOptionType.Type;

export const GetCSVHeaderResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: optionalKey(UserPoolIdType),
    CSVHeader: optionalKey(Schema_Array(StringType)),
  }),
);

export type GetCSVHeaderResponse = typeof GetCSVHeaderResponse.Type;

export const GetSigningCertificateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Certificate: optionalKey(StringType),
    }),
);

export type GetSigningCertificateResponse =
  typeof GetSigningCertificateResponse.Type;

export const ListManagedLoginBrandingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: optionalKey(StringType),
    }),
  );

export type ListManagedLoginBrandingsRequest =
  typeof ListManagedLoginBrandingsRequest.Type;

export const ListTermsRequest = ListManagedLoginBrandingsRequest;

export type ListTermsRequest = typeof ListTermsRequest.Type;

export const ClientMetadataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StringType).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(131072)),
    ).annotate({
      identifier: "ClientMetadataType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ClientMetadataType = typeof ClientMetadataType.Type;

export const AuthParametersType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StringType)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(131072)),
      ).annotate({
        identifier: "AuthParametersType",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AuthParametersType = typeof AuthParametersType.Type;

export const AnalyticsMetadataType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnalyticsEndpointId: optionalKey(StringType),
  }).annotate({ identifier: "AnalyticsMetadataType" }),
);

export type AnalyticsMetadataType = typeof AnalyticsMetadataType.Type;

export const ChallengeParametersType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StringType).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(131072)),
    ).annotate({
      identifier: "ChallengeParametersType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ChallengeParametersType = typeof ChallengeParametersType.Type;

export const ChallengeResponsesType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StringType)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(131072)),
      ).annotate({
        identifier: "ChallengeResponsesType",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ChallengeResponsesType = typeof ChallengeResponsesType.Type;

export const DeviceSecretVerifierConfigType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PasswordVerifier: optionalKey(StringType),
      Salt: optionalKey(StringType),
    }).annotate({ identifier: "DeviceSecretVerifierConfigType" }),
);

export type DeviceSecretVerifierConfigType =
  typeof DeviceSecretVerifierConfigType.Type;

export const UserContextDataType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddress: optionalKey(StringType),
    EncodedData: optionalKey(StringType),
  }).annotate({ identifier: "UserContextDataType", format: "password" }),
);

export type UserContextDataType = typeof UserContextDataType.Type;

export const ProviderDetailsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StringType).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(131072)),
    ).annotate({
      identifier: "ProviderDetailsType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProviderDetailsType = typeof ProviderDetailsType.Type;

export const AttributeMappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StringType).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
    ).annotate({
      identifier: "AttributeMappingType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeMappingType = typeof AttributeMappingType.Type;

export const CodeDeliveryDetailsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Destination: optionalKey(StringType),
    DeliveryMedium: optionalKey(DeliveryMediumType),
    AttributeName: optionalKey(AttributeNameType),
  }).annotate({ identifier: "CodeDeliveryDetailsType" }),
);

export type CodeDeliveryDetailsType = typeof CodeDeliveryDetailsType.Type;

export const WebAuthnCredentialDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CredentialId: StringType,
      FriendlyCredentialName: StringType,
      RelyingPartyId: StringType,
      AuthenticatorAttachment: optionalKey(Schema_String),
      AuthenticatorTransports: Schema_Array(Schema_String),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "WebAuthnCredentialDescription" }),
);

export type WebAuthnCredentialDescription =
  typeof WebAuthnCredentialDescription.Type;

export const RiskExceptionConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BlockedIPRangeList: optionalKey(
        Schema_Array(StringType).check(isMinLength(0), isMaxLength(200)),
      ),
      SkippedIPRangeList: optionalKey(
        Schema_Array(StringType).check(isMinLength(0), isMaxLength(200)),
      ),
    }).annotate({ identifier: "RiskExceptionConfigurationType" }),
);

export type RiskExceptionConfigurationType =
  typeof RiskExceptionConfigurationType.Type;

export const NumberAttributeConstraintsType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MinValue: optionalKey(StringType),
      MaxValue: optionalKey(StringType),
    }).annotate({ identifier: "NumberAttributeConstraintsType" }),
);

export type NumberAttributeConstraintsType =
  typeof NumberAttributeConstraintsType.Type;

export const StringAttributeConstraintsType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MinLength: optionalKey(StringType),
      MaxLength: optionalKey(StringType),
    }).annotate({ identifier: "StringAttributeConstraintsType" }),
);

export type StringAttributeConstraintsType =
  typeof StringAttributeConstraintsType.Type;

export const HttpHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    headerName: optionalKey(StringType),
    headerValue: optionalKey(StringType),
  }).annotate({ identifier: "HttpHeader" }),
);

export type HttpHeader = typeof HttpHeader.Type;

export const EventContextDataType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddress: optionalKey(StringType),
    DeviceName: optionalKey(StringType),
    Timezone: optionalKey(StringType),
    City: optionalKey(StringType),
    Country: optionalKey(StringType),
  }).annotate({ identifier: "EventContextDataType" }),
);

export type EventContextDataType = typeof EventContextDataType.Type;

export const RestorePreviewType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entity: optionalKey(StringType),
    CreateCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    UpdateCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    DeleteCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "RestorePreviewType" }),
);

export type RestorePreviewType = typeof RestorePreviewType.Type;

export const StringToStringMapType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StringType).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(131072)),
    ).annotate({
      identifier: "StringToStringMapType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringToStringMapType = typeof StringToStringMapType.Type;

export const AdminForgetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
    DeviceKey: DeviceKeyType,
  }),
);

export type AdminForgetDeviceRequest = typeof AdminForgetDeviceRequest.Type;

export const AdminGetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceKey: DeviceKeyType,
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
  }),
);

export type AdminGetDeviceRequest = typeof AdminGetDeviceRequest.Type;

export const NewDeviceMetadataType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceKey: optionalKey(DeviceKeyType),
    DeviceGroupKey: optionalKey(StringType),
  }).annotate({ identifier: "NewDeviceMetadataType" }),
);

export type NewDeviceMetadataType = typeof NewDeviceMetadataType.Type;

export const AdminGetUserAuthFactorsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Username: UsernameType,
      PreferredMfaSetting: optionalKey(StringType),
      UserMFASettingList: optionalKey(Schema_Array(StringType)),
      ConfiguredUserAuthFactors: optionalKey(
        Schema_Array(AuthFactorType).check(isMinLength(0), isMaxLength(8)),
      ),
    }),
);

export type AdminGetUserAuthFactorsResponse =
  typeof AdminGetUserAuthFactorsResponse.Type;

export const GetUserAuthFactorsResponse = AdminGetUserAuthFactorsResponse;

export type GetUserAuthFactorsResponse = typeof GetUserAuthFactorsResponse.Type;

export const SignInPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowedFirstAuthFactors: optionalKey(
      Schema_Array(AuthFactorType).check(isMinLength(1), isMaxLength(5)),
    ),
  }).annotate({ identifier: "SignInPolicyType" }),
);

export type SignInPolicyType = typeof SignInPolicyType.Type;

export const ConfirmSignUpResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Session: optionalKey(SessionType),
  }),
);

export type ConfirmSignUpResponse = typeof ConfirmSignUpResponse.Type;

export const AdminListDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    PaginationToken: optionalKey(SearchPaginationTokenType),
  }),
);

export type AdminListDevicesRequest = typeof AdminListDevicesRequest.Type;

export const AdminListGroupsForUserRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Username: UsernameType,
      UserPoolId: UserPoolIdType,
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: optionalKey(PaginationKey),
    }),
);

export type AdminListGroupsForUserRequest =
  typeof AdminListGroupsForUserRequest.Type;

export const AdminListUserAuthEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: optionalKey(PaginationKey),
    }),
);

export type AdminListUserAuthEventsRequest =
  typeof AdminListUserAuthEventsRequest.Type;

export const AdminListUserSessionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      NextToken: optionalKey(PaginationKey),
    }),
);

export type AdminListUserSessionsRequest =
  typeof AdminListUserSessionsRequest.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    NextToken: optionalKey(PaginationKey),
  }),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListUserPoolClientSecretsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      NextToken: optionalKey(PaginationKey),
    }),
  );

export type ListUserPoolClientSecretsRequest =
  typeof ListUserPoolClientSecretsRequest.Type;

export const ListUsersInGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    GroupName: GroupNameType,
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    NextToken: optionalKey(PaginationKey),
  }),
);

export type ListUsersInGroupRequest = typeof ListUsersInGroupRequest.Type;

export const AdminRevokeUserSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      SessionId: SessionIdType,
      RevokeAssociatedSessions: optionalKey(RevokeAssociatedSessionsType),
    }),
);

export type AdminRevokeUserSessionRequest =
  typeof AdminRevokeUserSessionRequest.Type;

export const AdminSetUserMFAPreferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SMSMfaSettings: optionalKey(SMSMfaSettingsType),
      SoftwareTokenMfaSettings: optionalKey(SoftwareTokenMfaSettingsType),
      EmailMfaSettings: optionalKey(EmailMfaSettingsType),
      WebAuthnMfaSettings: optionalKey(WebAuthnMfaSettingsType),
      Username: UsernameType,
      UserPoolId: UserPoolIdType,
    }),
  );

export type AdminSetUserMFAPreferenceRequest =
  typeof AdminSetUserMFAPreferenceRequest.Type;

export const AdminUpdateAuthEventFeedbackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      EventId: EventIdType,
      FeedbackValue: FeedbackValueType,
    }),
  );

export type AdminUpdateAuthEventFeedbackRequest =
  typeof AdminUpdateAuthEventFeedbackRequest.Type;

export const EventFeedbackType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FeedbackValue: FeedbackValueType,
    Provider: StringType,
    FeedbackDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EventFeedbackType" }),
);

export type EventFeedbackType = typeof EventFeedbackType.Type;

export const AdminUpdateDeviceStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      DeviceKey: DeviceKeyType,
      DeviceRememberedStatus: optionalKey(DeviceRememberedStatusType),
    }),
);

export type AdminUpdateDeviceStatusRequest =
  typeof AdminUpdateDeviceStatusRequest.Type;

export const AssociateManagedLoginBrandingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ManagedLoginBrandingId: ManagedLoginBrandingIdType,
      ClientId: ClientIdType,
    }),
  );

export type AssociateManagedLoginBrandingRequest =
  typeof AssociateManagedLoginBrandingRequest.Type;

export const DeleteManagedLoginBrandingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManagedLoginBrandingId: ManagedLoginBrandingIdType,
      UserPoolId: UserPoolIdType,
    }),
  );

export type DeleteManagedLoginBrandingRequest =
  typeof DeleteManagedLoginBrandingRequest.Type;

export const DescribeManagedLoginBrandingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ManagedLoginBrandingId: ManagedLoginBrandingIdType,
      ReturnMergedResources: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type DescribeManagedLoginBrandingRequest =
  typeof DescribeManagedLoginBrandingRequest.Type;

export const DisassociateManagedLoginBrandingRequest =
  AssociateManagedLoginBrandingRequest;

export type DisassociateManagedLoginBrandingRequest =
  typeof DisassociateManagedLoginBrandingRequest.Type;

export const ListManagedLoginBrandingAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ManagedLoginBrandingId: ManagedLoginBrandingIdType,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: optionalKey(StringType),
    }),
  );

export type ListManagedLoginBrandingAssociationsRequest =
  typeof ListManagedLoginBrandingAssociationsRequest.Type;

export const ManagedLoginBrandingAssociationType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ManagedLoginBrandingId: ManagedLoginBrandingIdType,
      ClientId: ClientIdType,
      CreationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ManagedLoginBrandingAssociationType" }),
  );

export type ManagedLoginBrandingAssociationType =
  typeof ManagedLoginBrandingAssociationType.Type;

export const AssociateSoftwareTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessToken: optionalKey(TokenModelType),
      Session: optionalKey(SessionType),
    }),
);

export type AssociateSoftwareTokenRequest =
  typeof AssociateSoftwareTokenRequest.Type;

export const ChangePasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PreviousPassword: optionalKey(PasswordType),
    ProposedPassword: PasswordType,
    AccessToken: TokenModelType,
  }),
);

export type ChangePasswordRequest = typeof ChangePasswordRequest.Type;

export const CompleteWebAuthnRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessToken: TokenModelType,
      Credential: Json.annotate({ expected: "JSON value" }),
    }),
  );

export type CompleteWebAuthnRegistrationRequest =
  typeof CompleteWebAuthnRegistrationRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: TokenModelType,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DeleteUserAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserAttributeNames: Schema_Array(AttributeNameType),
      AccessToken: TokenModelType,
    }),
);

export type DeleteUserAttributesRequest =
  typeof DeleteUserAttributesRequest.Type;

export const DeleteWebAuthnCredentialRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessToken: TokenModelType,
      CredentialId: StringType,
    }),
);

export type DeleteWebAuthnCredentialRequest =
  typeof DeleteWebAuthnCredentialRequest.Type;

export const ForgetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: optionalKey(TokenModelType),
    DeviceKey: DeviceKeyType,
  }),
);

export type ForgetDeviceRequest = typeof ForgetDeviceRequest.Type;

export const GetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceKey: DeviceKeyType,
    AccessToken: optionalKey(TokenModelType),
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
  Struct({
    AccessToken: TokenModelType,
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    PaginationToken: optionalKey(SearchPaginationTokenType),
  }),
);

export type ListDevicesRequest = typeof ListDevicesRequest.Type;

export const ListUserSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: TokenModelType,
    NextToken: optionalKey(PaginationKey),
  }),
);

export type ListUserSessionsRequest = typeof ListUserSessionsRequest.Type;

export const ListWebAuthnCredentialsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessToken: TokenModelType,
      NextToken: optionalKey(PaginationKey),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListWebAuthnCredentialsRequest =
  typeof ListWebAuthnCredentialsRequest.Type;

export const RevokeTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Token: TokenModelType,
    ClientId: ClientIdType,
    ClientSecret: optionalKey(ClientSecretType),
    RevokeAssociatedSessions: optionalKey(RevokeAssociatedSessionsType),
  }),
);

export type RevokeTokenRequest = typeof RevokeTokenRequest.Type;

export const RevokeUserSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: TokenModelType,
    SessionId: SessionIdType,
    RevokeAssociatedSessions: optionalKey(RevokeAssociatedSessionsType),
  }),
);

export type RevokeUserSessionRequest = typeof RevokeUserSessionRequest.Type;

export const SetUserMFAPreferenceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SMSMfaSettings: optionalKey(SMSMfaSettingsType),
      SoftwareTokenMfaSettings: optionalKey(SoftwareTokenMfaSettingsType),
      EmailMfaSettings: optionalKey(EmailMfaSettingsType),
      WebAuthnMfaSettings: optionalKey(WebAuthnMfaSettingsType),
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
    Struct({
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
  Struct({
    AccessToken: TokenModelType,
    DeviceKey: DeviceKeyType,
    DeviceRememberedStatus: optionalKey(DeviceRememberedStatusType),
  }),
);

export type UpdateDeviceStatusRequest = typeof UpdateDeviceStatusRequest.Type;

export const ClientAuthenticationResultType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessToken: optionalKey(TokenModelType),
      ExpiresIn: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      TokenType: optionalKey(StringType),
    }).annotate({ identifier: "ClientAuthenticationResultType" }),
);

export type ClientAuthenticationResultType =
  typeof ClientAuthenticationResultType.Type;

export const AssociateSoftwareTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecretCode: optionalKey(SecretCodeType),
      Session: optionalKey(SessionType),
    }),
);

export type AssociateSoftwareTokenResponse =
  typeof AssociateSoftwareTokenResponse.Type;

export const AssociateTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    TermsId: TermsIdType,
    ClientId: ClientIdType,
  }),
);

export type AssociateTermsRequest = typeof AssociateTermsRequest.Type;

export const DeleteTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TermsId: TermsIdType,
    UserPoolId: UserPoolIdType,
  }),
);

export type DeleteTermsRequest = typeof DeleteTermsRequest.Type;

export const DescribeTermsRequest = DeleteTermsRequest;

export type DescribeTermsRequest = typeof DescribeTermsRequest.Type;

export const DisassociateTermsRequest = AssociateTermsRequest;

export type DisassociateTermsRequest = typeof DisassociateTermsRequest.Type;

export const ListTermsAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      TermsId: TermsIdType,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: optionalKey(StringType),
    }),
);

export type ListTermsAssociationsRequest =
  typeof ListTermsAssociationsRequest.Type;

export const TermsAssociationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    TermsId: TermsIdType,
    ClientId: ClientIdType,
    CreationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TermsAssociationType" }),
);

export type TermsAssociationType = typeof TermsAssociationType.Type;

export const CancelPointInTimeRecoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      RestoreId: RestoreIdType,
    }),
  );

export type CancelPointInTimeRecoveryRequest =
  typeof CancelPointInTimeRecoveryRequest.Type;

export const DescribePointInTimeRecoveryRequest =
  CancelPointInTimeRecoveryRequest;

export type DescribePointInTimeRecoveryRequest =
  typeof DescribePointInTimeRecoveryRequest.Type;

export const StartPointInTimeRecoveryRequest = CancelPointInTimeRecoveryRequest;

export type StartPointInTimeRecoveryRequest =
  typeof StartPointInTimeRecoveryRequest.Type;

export const VerifyUserAttributeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: TokenModelType,
    AttributeName: AttributeNameType,
    Code: ConfirmationCodeType,
  }),
);

export type VerifyUserAttributeRequest = typeof VerifyUserAttributeRequest.Type;

export const CreateCIMDPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    ClientId: ClientIdType,
    PolicyName: CIMDPolicyNameType,
    CacheDuration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(86400).annotate({
          expected: "a value greater than or equal to 86400",
        }),
        isLessThanOrEqualTo(31556952).annotate({
          expected: "a value less than or equal to 31556952",
        }),
      ),
    ),
    URLPatterns: Schema_Array(URLPatternType).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }),
);

export type CreateCIMDPolicyRequest = typeof CreateCIMDPolicyRequest.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: GroupNameType,
    UserPoolId: UserPoolIdType,
    Description: optionalKey(DescriptionType),
    RoleArn: optionalKey(ArnType),
    Precedence: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ArnType,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UpdateGroupRequest = CreateGroupRequest;

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const GroupType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: optionalKey(GroupNameType),
    UserPoolId: optionalKey(UserPoolIdType),
    Description: optionalKey(DescriptionType),
    RoleArn: optionalKey(ArnType),
    Precedence: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "GroupType" }),
);

export type GroupType = typeof GroupType.Type;

export const CloudWatchLogsConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LogGroupArn: optionalKey(ArnType),
    }).annotate({ identifier: "CloudWatchLogsConfigurationType" }),
);

export type CloudWatchLogsConfigurationType =
  typeof CloudWatchLogsConfigurationType.Type;

export const FirehoseConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamArn: optionalKey(ArnType),
  }).annotate({ identifier: "FirehoseConfigurationType" }),
);

export type FirehoseConfigurationType = typeof FirehoseConfigurationType.Type;

export const GetIdentityProviderByIdentifierRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      IdpIdentifier: IdpIdentifierType,
    }),
  );

export type GetIdentityProviderByIdentifierRequest =
  typeof GetIdentityProviderByIdentifierRequest.Type;

export const ManagedLoginBrandingsDescriptionType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManagedLoginBrandingId: optionalKey(ManagedLoginBrandingIdType),
      ManagedLoginBrandingName: optionalKey(ManagedLoginBrandingNameType),
      UserPoolId: optionalKey(UserPoolIdType),
      UseCognitoProvidedValues: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CreationDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ManagedLoginBrandingsDescriptionType" }),
  );

export type ManagedLoginBrandingsDescriptionType =
  typeof ManagedLoginBrandingsDescriptionType.Type;

export const DeleteResourceServerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      ClientId: ClientIdType,
      UserPoolId: UserPoolIdType,
      TermsName: TermsNameType,
    }),
);

export type DescribeTermsByClientRequest =
  typeof DescribeTermsByClientRequest.Type;

export const TermsDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TermsId: TermsIdType,
    TermsName: TermsNameType,
    Enforcement: TermsEnforcementType,
    CreationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TermsDescriptionType" }),
);

export type TermsDescriptionType = typeof TermsDescriptionType.Type;

export const CreateUserImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: UserImportJobNameType,
    UserPoolId: UserPoolIdType,
    CloudWatchLogsRoleArn: ArnType,
    PasswordHashingAlgorithm: optionalKey(PasswordHashingAlgorithmType),
  }),
);

export type CreateUserImportJobRequest = typeof CreateUserImportJobRequest.Type;

export const UserAttributeUpdateSettingsType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AttributesRequireVerificationBeforeUpdate: optionalKey(
        Schema_Array(VerifiedAttributeType),
      ),
    }).annotate({ identifier: "UserAttributeUpdateSettingsType" }),
);

export type UserAttributeUpdateSettingsType =
  typeof UserAttributeUpdateSettingsType.Type;

export const UserPoolClientDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientId: optionalKey(ClientIdType),
    UserPoolId: optionalKey(UserPoolIdType),
    ClientName: optionalKey(ClientNameType),
  }).annotate({ identifier: "UserPoolClientDescription" }),
);

export type UserPoolClientDescription = typeof UserPoolClientDescription.Type;

export const DeleteIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    ProviderName: optionalKey(ProviderNameType),
    ProviderAttributeName: optionalKey(StringType),
    ProviderAttributeValue: optionalKey(StringType),
  }).annotate({ identifier: "ProviderUserIdentifierType" }),
);

export type ProviderUserIdentifierType = typeof ProviderUserIdentifierType.Type;

export const ProviderDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProviderName: optionalKey(ProviderNameType),
    ProviderType: optionalKey(IdentityProviderTypeType),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ProviderDescription" }),
);

export type ProviderDescription = typeof ProviderDescription.Type;

export const DeleteUserPoolDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Domain: DomainType,
      UserPoolId: UserPoolIdType,
    }),
);

export type DeleteUserPoolDomainRequest =
  typeof DeleteUserPoolDomainRequest.Type;

export const DescribeUserPoolDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Domain: DomainType,
    }),
);

export type DescribeUserPoolDomainRequest =
  typeof DescribeUserPoolDomainRequest.Type;

export const DeleteUserPoolReplicaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      RegionName: RegionNameType,
    }),
);

export type DeleteUserPoolReplicaRequest =
  typeof DeleteUserPoolReplicaRequest.Type;

export const DeleteCIMDPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    CIMDPolicyId: CIMDPolicyIdType,
  }),
);

export type DeleteCIMDPolicyRequest = typeof DeleteCIMDPolicyRequest.Type;

export const DescribeCIMDPolicyRequest = DeleteCIMDPolicyRequest;

export type DescribeCIMDPolicyRequest = typeof DescribeCIMDPolicyRequest.Type;

export const UpdateCIMDPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    CIMDPolicyId: CIMDPolicyIdType,
    ClientId: ClientIdType,
    PolicyName: optionalKey(CIMDPolicyNameType),
    CacheDuration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(86400).annotate({
          expected: "a value greater than or equal to 86400",
        }),
        isLessThanOrEqualTo(31556952).annotate({
          expected: "a value less than or equal to 31556952",
        }),
      ),
    ),
    URLPatterns: Schema_Array(URLPatternType).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }),
);

export type UpdateCIMDPolicyRequest = typeof UpdateCIMDPolicyRequest.Type;

export const CIMDPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    CIMDPolicyId: CIMDPolicyIdType,
    ClientId: optionalKey(ClientIdType),
    PolicyName: CIMDPolicyNameType,
    CacheDuration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(86400).annotate({
          expected: "a value greater than or equal to 86400",
        }),
        isLessThanOrEqualTo(31556952).annotate({
          expected: "a value less than or equal to 31556952",
        }),
      ),
    ),
    URLPatterns: optionalKey(
      Schema_Array(URLPatternType).check(isMinLength(1), isMaxLength(5)),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CIMDPolicyType" }),
);

export type CIMDPolicyType = typeof CIMDPolicyType.Type;

export const CIMDPolicySummaryType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CIMDPolicyId: CIMDPolicyIdType,
    ClientId: optionalKey(ClientIdType),
    PolicyName: CIMDPolicyNameType,
    CacheDuration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(86400).annotate({
          expected: "a value greater than or equal to 86400",
        }),
        isLessThanOrEqualTo(31556952).annotate({
          expected: "a value less than or equal to 31556952",
        }),
      ),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CIMDPolicySummaryType" }),
);

export type CIMDPolicySummaryType = typeof CIMDPolicySummaryType.Type;

export const DeleteUserPoolClientSecretRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ClientSecretId: ClientSecretIdType,
    }),
  );

export type DeleteUserPoolClientSecretRequest =
  typeof DeleteUserPoolClientSecretRequest.Type;

export const ClientSecretDescriptorType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientSecretId: optionalKey(ClientSecretIdType),
    ClientSecretValue: optionalKey(ClientSecretType),
    ClientSecretCreateDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ClientSecretDescriptorType" }),
);

export type ClientSecretDescriptorType = typeof ClientSecretDescriptorType.Type;

export const DescribeUserImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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

export const GetDerivedTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientId: ClientIdType,
    ClientSecret: optionalKey(ClientSecretType),
    SubjectToken: GetDerivedTokenTokenModelType,
    SubjectTokenType: TokenTypeIdentifierType,
    SubjectTokenProviderName: optionalKey(ProviderNameType),
    ActorToken: optionalKey(GetDerivedTokenTokenModelType),
    ActorTokenType: optionalKey(TokenTypeIdentifierType),
    ActorTokenProviderName: optionalKey(ProviderNameType),
    Scopes: optionalKey(
      Schema_Array(ScopeType).check(isMinLength(0), isMaxLength(50)),
    ),
    Audiences: optionalKey(
      Schema_Array(AudienceType).check(isMinLength(0), isMaxLength(1)),
    ),
    Resources: optionalKey(
      Schema_Array(ResourceServerIdentifierType).check(
        isMinLength(0),
        isMaxLength(1),
      ),
    ),
    RequestedTokenType: optionalKey(IssuedTokenTypeIdentifierType),
  }),
);

export type GetDerivedTokenRequest = typeof GetDerivedTokenRequest.Type;

export const GetDerivedTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IssuedToken: TokenModelType,
    IssuedTokenType: IssuedTokenTypeIdentifierType,
    TokenType: OAuthTokenTypeType,
    ExpiresIn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    Scopes: optionalKey(
      Schema_Array(ScopeType).check(isMinLength(0), isMaxLength(50)),
    ),
  }),
);

export type GetDerivedTokenResponse = typeof GetDerivedTokenResponse.Type;

export const GetUserPoolClientSessionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: optionalKey(UserPoolIdType),
      ClientId: optionalKey(ClientIdType),
      SSOSession: optionalKey(ClientSSOSessionConfigType),
    }),
  );

export type GetUserPoolClientSessionConfigurationResponse =
  typeof GetUserPoolClientSessionConfigurationResponse.Type;

export const SetUserPoolClientSessionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      SSOSession: ClientSSOSessionConfigType,
    }),
  );

export type SetUserPoolClientSessionConfigurationRequest =
  typeof SetUserPoolClientSessionConfigurationRequest.Type;

export const SetUserPoolClientSessionConfigurationResponse =
  GetUserPoolClientSessionConfigurationResponse;

export type SetUserPoolClientSessionConfigurationResponse =
  typeof SetUserPoolClientSessionConfigurationResponse.Type;

export const GetUserPoolSessionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: optionalKey(UserPoolIdType),
      UserSessionTracking: optionalKey(UserSessionTrackingType),
      TokenSession: optionalKey(UserPoolTokenSessionConfigType),
    }),
  );

export type GetUserPoolSessionConfigurationResponse =
  typeof GetUserPoolSessionConfigurationResponse.Type;

export const SetUserPoolSessionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      UserSessionTracking: UserSessionTrackingType,
      TokenSession: UserPoolTokenSessionConfigType,
    }),
  );

export type SetUserPoolSessionConfigurationRequest =
  typeof SetUserPoolSessionConfigurationRequest.Type;

export const SetUserPoolSessionConfigurationResponse =
  GetUserPoolSessionConfigurationResponse;

export type SetUserPoolSessionConfigurationResponse =
  typeof SetUserPoolSessionConfigurationResponse.Type;

export const ListCIMDPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    NextToken: optionalKey(PaginationKeyType),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
  }),
);

export type ListCIMDPoliciesRequest = typeof ListCIMDPoliciesRequest.Type;

export const ListClientMetadataURLsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      CIMDPolicyId: CIMDPolicyIdType,
      NextToken: optionalKey(PaginationKeyType),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    }),
);

export type ListClientMetadataURLsRequest =
  typeof ListClientMetadataURLsRequest.Type;

export const ListIdentityProvidersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: optionalKey(PaginationKeyType),
    }),
);

export type ListIdentityProvidersRequest =
  typeof ListIdentityProvidersRequest.Type;

export const ListPointInTimeRecoveriesRequest = ListCIMDPoliciesRequest;

export type ListPointInTimeRecoveriesRequest =
  typeof ListPointInTimeRecoveriesRequest.Type;

export const ListResourceServersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: optionalKey(PaginationKeyType),
  }),
);

export type ListResourceServersRequest = typeof ListResourceServersRequest.Type;

export const ListUserImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    MaxResults: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
    PaginationToken: optionalKey(PaginationKeyType),
  }),
);

export type ListUserImportJobsRequest = typeof ListUserImportJobsRequest.Type;

export const ListUserPoolReplicasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      NextToken: optionalKey(PaginationKeyType),
    }),
);

export type ListUserPoolReplicasRequest =
  typeof ListUserPoolReplicasRequest.Type;

export const ListUserPoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationKeyType),
    MaxResults: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
  }),
);

export type ListUserPoolsRequest = typeof ListUserPoolsRequest.Type;

export const ListUserPoolClientsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    NextToken: optionalKey(PaginationKey),
    ClientType: optionalKey(ClientTypeType),
  }),
);

export type ListUserPoolClientsRequest = typeof ListUserPoolClientsRequest.Type;

export const ListUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    AttributesToGet: optionalKey(Schema_Array(AttributeNameType)),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    PaginationToken: optionalKey(SearchPaginationTokenType),
    Filter: optionalKey(UserFilterType),
  }),
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const UICustomizationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: optionalKey(UserPoolIdType),
    ClientId: optionalKey(ClientIdType),
    ImageUrl: optionalKey(Schema_String),
    CSS: optionalKey(CSSType),
    CSSVersion: optionalKey(Schema_String),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "UICustomizationType" }),
);

export type UICustomizationType = typeof UICustomizationType.Type;

export const SetUICustomizationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    ClientId: optionalKey(ClientIdType),
    CSS: optionalKey(CSSType),
    ImageFile: optionalKey(ImageFileType),
  }),
);

export type SetUICustomizationRequest = typeof SetUICustomizationRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ArnType,
    TagKeys: Schema_Array(TagKeysType),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ClientMetadataURLType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    URL: MetadataURLType,
    CachedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpirationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ClientMetadataURLType" }),
);

export type ClientMetadataURLType = typeof ClientMetadataURLType.Type;

export const UpdateClientMetadataURLStateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      CIMDPolicyId: CIMDPolicyIdType,
      URL: MetadataURLType,
      Action: CIMDCacheActionType,
    }),
  );

export type UpdateClientMetadataURLStateRequest =
  typeof UpdateClientMetadataURLStateRequest.Type;

export const UpdateUserPoolReplicaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      RegionName: RegionNameType,
      Status: UpdateReplicaStatusType,
    }),
);

export type UpdateUserPoolReplicaRequest =
  typeof UpdateUserPoolReplicaRequest.Type;

export const VerifySoftwareTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: optionalKey(TokenModelType),
    Session: optionalKey(SessionType),
    UserCode: SoftwareTokenMFAUserCodeType,
    FriendlyDeviceName: optionalKey(StringType),
  }),
);

export type VerifySoftwareTokenRequest = typeof VerifySoftwareTokenRequest.Type;

export const VerifySoftwareTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(VerifySoftwareTokenResponseType),
      Session: optionalKey(SessionType),
    }),
);

export type VerifySoftwareTokenResponse =
  typeof VerifySoftwareTokenResponse.Type;

export const AttributeType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: AttributeNameType,
    Value: optionalKey(AttributeValueType),
  }).annotate({ identifier: "AttributeType" }),
);

export type AttributeType = typeof AttributeType.Type;

export const RestorationDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RestoreId: optionalKey(RestoreIdType),
    RestoreStatus: optionalKey(RestoreStatusType),
    RestoreTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RestorationDescriptionType" }),
);

export type RestorationDescriptionType = typeof RestorationDescriptionType.Type;

export const AcrMappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AcrValueType).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(4).annotate({ expected: "a value with at most 4 entries" }),
    isPropertyNames(Schema_String.check(schemaPattern_20)).annotate({
      identifier: "AcrMappingType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AcrMappingType = typeof AcrMappingType.Type;

export const AcrLevelConfigType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcrValue: AcrValueType,
  }).annotate({ identifier: "AcrLevelConfigType" }),
);

export type AcrLevelConfigType = typeof AcrLevelConfigType.Type;

export const AssetType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Category: AssetCategoryType,
    ColorMode: ColorSchemeModeType,
    Extension: AssetExtensionType,
    Bytes: optionalKey(AssetBytesType),
    ResourceId: optionalKey(ResourceIdType),
  }).annotate({ identifier: "AssetType" }),
);

export type AssetType = typeof AssetType.Type;

export const ResourceServerScopeType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScopeName: ResourceServerScopeNameType,
    ScopeDescription: ResourceServerScopeDescriptionType,
  }).annotate({ identifier: "ResourceServerScopeType" }),
);

export type ResourceServerScopeType = typeof ResourceServerScopeType.Type;

export const LinksType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LinkUrlType).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(13).annotate({
      expected: "a value with at most 13 entries",
    }),
    isPropertyNames(Schema_String.check(schemaPattern_24)).annotate({
      identifier: "LinksType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LinksType = typeof LinksType.Type;

export const UserImportJobType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: optionalKey(UserImportJobNameType),
    JobId: optionalKey(UserImportJobIdType),
    UserPoolId: optionalKey(UserPoolIdType),
    PreSignedUrl: optionalKey(PreSignedUrlType),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(UserImportJobStatusType),
    CloudWatchLogsRoleArn: optionalKey(ArnType),
    ImportedUsers: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    SkippedUsers: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    FailedUsers: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    CompletionMessage: optionalKey(CompletionMessageType),
    PasswordHashingAlgorithm: optionalKey(PasswordHashingAlgorithmType),
  }).annotate({ identifier: "UserImportJobType" }),
);

export type UserImportJobType = typeof UserImportJobType.Type;

export const VerificationMessageTemplateType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SmsMessage: optionalKey(SmsVerificationMessageType),
      EmailMessage: optionalKey(EmailVerificationMessageType),
      EmailSubject: optionalKey(EmailVerificationSubjectType),
      EmailMessageByLink: optionalKey(EmailVerificationMessageByLinkType),
      EmailSubjectByLink: optionalKey(EmailVerificationSubjectByLinkType),
      DefaultEmailOption: optionalKey(DefaultEmailOptionType),
    }).annotate({ identifier: "VerificationMessageTemplateType" }),
);

export type VerificationMessageTemplateType =
  typeof VerificationMessageTemplateType.Type;

export const EmailConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceArn: optionalKey(ArnType),
    ReplyToEmailAddress: optionalKey(EmailAddressType),
    EmailSendingAccount: optionalKey(EmailSendingAccountType),
    From: optionalKey(StringType),
    ConfigurationSet: optionalKey(SESConfigurationSet),
  }).annotate({ identifier: "EmailConfigurationType" }),
);

export type EmailConfigurationType = typeof EmailConfigurationType.Type;

export const EumsSmsConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CallerArn: ArnType,
    ExternalId: optionalKey(StringType),
    OriginationIdentity: optionalKey(StringType),
    ConfigurationSetName: optionalKey(StringType),
    InEntityId: optionalKey(StringType),
    InTemplateId: optionalKey(StringType),
    Region: optionalKey(RegionCodeType),
  }).annotate({ identifier: "EumsSmsConfigurationType" }),
);

export type EumsSmsConfigurationType = typeof EumsSmsConfigurationType.Type;

export const UserPoolTagsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValueType).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "UserPoolTagsType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UserPoolTagsType = typeof UserPoolTagsType.Type;

export const DcrConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnableStatus: optionalKey(StatusType),
    OpenDcrEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    AuthenticatedGrantTypes: optionalKey(
      Schema_Array(OAuthFlowType).check(isMinLength(0), isMaxLength(3)),
    ),
    OpenDcrGrantTypes: optionalKey(
      Schema_Array(OAuthFlowType).check(isMinLength(0), isMaxLength(3)),
    ),
    AllowedScopes: optionalKey(
      Schema_Array(ScopeType).check(isMinLength(0), isMaxLength(50)),
    ),
  }).annotate({ identifier: "DcrConfigurationType" }),
);

export type DcrConfigurationType = typeof DcrConfigurationType.Type;

export const KeyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyType: optionalKey(EncryptionKeyType),
    KmsKeyArn: optionalKey(EncryptionKeyArnType),
  }).annotate({ identifier: "KeyConfigurationType" }),
);

export type KeyConfigurationType = typeof KeyConfigurationType.Type;

export const IssuerConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(IssuerType),
  }).annotate({ identifier: "IssuerConfigurationType" }),
);

export type IssuerConfigurationType = typeof IssuerConfigurationType.Type;

export const TokenValidityUnitsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: optionalKey(TimeUnitsType),
    IdToken: optionalKey(TimeUnitsType),
    RefreshToken: optionalKey(TimeUnitsType),
  }).annotate({ identifier: "TokenValidityUnitsType" }),
);

export type TokenValidityUnitsType = typeof TokenValidityUnitsType.Type;

export const AnalyticsConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationId: optionalKey(HexStringType),
    ApplicationArn: optionalKey(ArnType),
    RoleArn: optionalKey(ArnType),
    ExternalId: optionalKey(StringType),
    UserDataShared: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AnalyticsConfigurationType" }),
);

export type AnalyticsConfigurationType = typeof AnalyticsConfigurationType.Type;

export const RefreshTokenRotationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Feature: FeatureType,
    RetryGracePeriodSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
  }).annotate({ identifier: "RefreshTokenRotationType" }),
);

export type RefreshTokenRotationType = typeof RefreshTokenRotationType.Type;

export const CustomDomainConfigType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: ArnType,
    SecurityPolicy: optionalKey(SecurityPolicyType),
  }).annotate({ identifier: "CustomDomainConfigType" }),
);

export type CustomDomainConfigType = typeof CustomDomainConfigType.Type;

export const UserPoolReplicaType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: optionalKey(RegionNameType),
    Status: optionalKey(ReplicaStatusType),
    Role: optionalKey(ReplicaRoleType),
    UserPoolArn: optionalKey(ArnType),
  }).annotate({ identifier: "UserPoolReplicaType" }),
);

export type UserPoolReplicaType = typeof UserPoolReplicaType.Type;

export const EmailMfaConfigType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(EmailMfaMessageType),
    Subject: optionalKey(EmailMfaSubjectType),
  }).annotate({ identifier: "EmailMfaConfigType" }),
);

export type EmailMfaConfigType = typeof EmailMfaConfigType.Type;

export const WebAuthnConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RelyingPartyId: optionalKey(RelyingPartyIdType),
    UserVerification: optionalKey(UserVerificationType),
    FactorConfiguration: optionalKey(WebAuthnFactorConfigurationType),
  }).annotate({ identifier: "WebAuthnConfigurationType" }),
);

export type WebAuthnConfigurationType = typeof WebAuthnConfigurationType.Type;

export const EventRiskType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RiskDecision: optionalKey(RiskDecisionType),
    RiskLevel: optionalKey(RiskLevelType),
    CompromisedCredentialsDetected: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EventRiskType" }),
);

export type EventRiskType = typeof EventRiskType.Type;

export const ChallengeResponseType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChallengeName: optionalKey(ChallengeName),
    ChallengeResponse: optionalKey(ChallengeResponse),
  }).annotate({ identifier: "ChallengeResponseType" }),
);

export type ChallengeResponseType = typeof ChallengeResponseType.Type;

export const SessionLocationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    City: optionalKey(SessionLocationCityType),
    Country: optionalKey(SessionLocationCountryType),
  }).annotate({ identifier: "SessionLocationType" }),
);

export type SessionLocationType = typeof SessionLocationType.Type;

export const PreTokenGenerationVersionConfigType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LambdaVersion: PreTokenGenerationLambdaVersionType,
      LambdaArn: ArnType,
    }).annotate({ identifier: "PreTokenGenerationVersionConfigType" }),
  );

export type PreTokenGenerationVersionConfigType =
  typeof PreTokenGenerationVersionConfigType.Type;

export const CustomSMSLambdaVersionConfigType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LambdaVersion: CustomSMSSenderLambdaVersionType,
      LambdaArn: ArnType,
    }).annotate({ identifier: "CustomSMSLambdaVersionConfigType" }),
  );

export type CustomSMSLambdaVersionConfigType =
  typeof CustomSMSLambdaVersionConfigType.Type;

export const CustomEmailLambdaVersionConfigType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LambdaVersion: CustomEmailSenderLambdaVersionType,
      LambdaArn: ArnType,
    }).annotate({ identifier: "CustomEmailLambdaVersionConfigType" }),
  );

export type CustomEmailLambdaVersionConfigType =
  typeof CustomEmailLambdaVersionConfigType.Type;

export const InboundFederationLambdaType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LambdaVersion: InboundFederationLambdaVersionType,
      LambdaArn: ArnType,
    }).annotate({ identifier: "InboundFederationLambdaType" }),
);

export type InboundFederationLambdaType =
  typeof InboundFederationLambdaType.Type;

export const MessageTemplateType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SMSMessage: optionalKey(SmsInviteMessageType),
    EmailMessage: optionalKey(EmailInviteMessageType),
    EmailSubject: optionalKey(EmailVerificationSubjectType),
  }).annotate({ identifier: "MessageTemplateType" }),
);

export type MessageTemplateType = typeof MessageTemplateType.Type;

export const AdvancedSecurityAdditionalFlowsType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomAuthMode: optionalKey(AdvancedSecurityEnabledModeType),
    }).annotate({ identifier: "AdvancedSecurityAdditionalFlowsType" }),
  );

export type AdvancedSecurityAdditionalFlowsType =
  typeof AdvancedSecurityAdditionalFlowsType.Type;

export const RecoveryOptionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Priority: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
    Name: RecoveryOptionNameType,
  }).annotate({ identifier: "RecoveryOptionType" }),
);

export type RecoveryOptionType = typeof RecoveryOptionType.Type;

export const FailoverType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecondaryRegion: RegionNameType,
    PrimaryRoute53HealthCheckId: HealthCheckIdType,
  }).annotate({ identifier: "FailoverType" }),
);

export type FailoverType = typeof FailoverType.Type;

export const S3ConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketArn: optionalKey(S3ArnType),
  }).annotate({ identifier: "S3ConfigurationType" }),
);

export type S3ConfigurationType = typeof S3ConfigurationType.Type;

export const CompromisedCredentialsActionsType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventAction: CompromisedCredentialsEventActionType,
    }).annotate({ identifier: "CompromisedCredentialsActionsType" }),
  );

export type CompromisedCredentialsActionsType =
  typeof CompromisedCredentialsActionsType.Type;

export const NotifyEmailType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subject: EmailNotificationSubjectType,
    HtmlBody: optionalKey(EmailNotificationBodyType),
    TextBody: optionalKey(EmailNotificationBodyType),
  }).annotate({ identifier: "NotifyEmailType" }),
);

export type NotifyEmailType = typeof NotifyEmailType.Type;

export const AccountTakeoverActionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Notify: Schema_Boolean.annotate({ default: false }),
    EventAction: AccountTakeoverEventActionType,
  }).annotate({ identifier: "AccountTakeoverActionType" }),
);

export type AccountTakeoverActionType = typeof AccountTakeoverActionType.Type;

export const AdminSetUserSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      MFAOptions: Schema_Array(MFAOptionType),
    }),
);

export type AdminSetUserSettingsRequest =
  typeof AdminSetUserSettingsRequest.Type;

export const SetUserSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: TokenModelType,
    MFAOptions: Schema_Array(MFAOptionType),
  }),
);

export type SetUserSettingsRequest = typeof SetUserSettingsRequest.Type;

export const AdminConfirmSignUpRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
    ClientMetadata: optionalKey(ClientMetadataType),
  }),
);

export type AdminConfirmSignUpRequest = typeof AdminConfirmSignUpRequest.Type;

export const AdminResetUserPasswordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      ClientMetadata: optionalKey(ClientMetadataType),
      MessageAction: optionalKey(AdminResetUserPasswordMessageActionType),
    }),
);

export type AdminResetUserPasswordRequest =
  typeof AdminResetUserPasswordRequest.Type;

export const GetClientTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientId: ClientIdType,
    Secret: ClientSecretType,
    Scopes: optionalKey(
      Schema_Array(ScopeType).check(isMinLength(0), isMaxLength(50)),
    ),
    ClientMetadata: optionalKey(ClientMetadataType),
  }),
);

export type GetClientTokenRequest = typeof GetClientTokenRequest.Type;

export const GetTokensFromRefreshTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RefreshToken: TokenModelType,
      ClientId: ClientIdType,
      ClientSecret: optionalKey(ClientSecretType),
      DeviceKey: optionalKey(DeviceKeyType),
      ClientMetadata: optionalKey(ClientMetadataType),
    }),
  );

export type GetTokensFromRefreshTokenRequest =
  typeof GetTokensFromRefreshTokenRequest.Type;

export const GetUserAttributeVerificationCodeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessToken: TokenModelType,
      AttributeName: AttributeNameType,
      ClientMetadata: optionalKey(ClientMetadataType),
    }),
  );

export type GetUserAttributeVerificationCodeRequest =
  typeof GetUserAttributeVerificationCodeRequest.Type;

export const ConfirmDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: TokenModelType,
    DeviceKey: DeviceKeyType,
    DeviceSecretVerifierConfig: optionalKey(DeviceSecretVerifierConfigType),
    DeviceName: optionalKey(DeviceNameType),
  }),
);

export type ConfirmDeviceRequest = typeof ConfirmDeviceRequest.Type;

export const ConfirmForgotPasswordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientId: ClientIdType,
      SecretHash: optionalKey(SecretHashType),
      Username: UsernameType,
      ConfirmationCode: ConfirmationCodeType,
      Password: PasswordType,
      AnalyticsMetadata: optionalKey(AnalyticsMetadataType),
      UserContextData: optionalKey(UserContextDataType),
      ClientMetadata: optionalKey(ClientMetadataType),
    }),
);

export type ConfirmForgotPasswordRequest =
  typeof ConfirmForgotPasswordRequest.Type;

export const ConfirmSignUpRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientId: ClientIdType,
    SecretHash: optionalKey(SecretHashType),
    Username: UsernameType,
    ConfirmationCode: ConfirmationCodeType,
    ForceAliasCreation: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    AnalyticsMetadata: optionalKey(AnalyticsMetadataType),
    UserContextData: optionalKey(UserContextDataType),
    ClientMetadata: optionalKey(ClientMetadataType),
    Session: optionalKey(SessionType),
  }),
);

export type ConfirmSignUpRequest = typeof ConfirmSignUpRequest.Type;

export const ForgotPasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientId: ClientIdType,
    SecretHash: optionalKey(SecretHashType),
    UserContextData: optionalKey(UserContextDataType),
    Username: UsernameType,
    AnalyticsMetadata: optionalKey(AnalyticsMetadataType),
    ClientMetadata: optionalKey(ClientMetadataType),
  }),
);

export type ForgotPasswordRequest = typeof ForgotPasswordRequest.Type;

export const InitiateAuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AuthFlow: AuthFlowType,
    AuthParameters: optionalKey(AuthParametersType),
    ClientMetadata: optionalKey(ClientMetadataType),
    ClientId: ClientIdType,
    AnalyticsMetadata: optionalKey(AnalyticsMetadataType),
    UserContextData: optionalKey(UserContextDataType),
    Session: optionalKey(SessionType),
  }),
);

export type InitiateAuthRequest = typeof InitiateAuthRequest.Type;

export const ResendConfirmationCodeRequest = ForgotPasswordRequest;

export type ResendConfirmationCodeRequest =
  typeof ResendConfirmationCodeRequest.Type;

export const RespondToAuthChallengeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientId: ClientIdType,
      ChallengeName: ChallengeNameType,
      Session: optionalKey(SessionType),
      ChallengeResponses: optionalKey(ChallengeResponsesType),
      AnalyticsMetadata: optionalKey(AnalyticsMetadataType),
      UserContextData: optionalKey(UserContextDataType),
      ClientMetadata: optionalKey(ClientMetadataType),
    }),
);

export type RespondToAuthChallengeRequest =
  typeof RespondToAuthChallengeRequest.Type;

export const ForgotPasswordResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CodeDeliveryDetails: optionalKey(CodeDeliveryDetailsType),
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
  Struct({
    UserConfirmed: Schema_Boolean.annotate({ default: false }),
    CodeDeliveryDetails: optionalKey(CodeDeliveryDetailsType),
    UserSub: StringType,
    Session: optionalKey(SessionType),
  }),
);

export type SignUpResponse = typeof SignUpResponse.Type;

export const UpdateUserAttributesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CodeDeliveryDetailsList: optionalKey(
        Schema_Array(CodeDeliveryDetailsType),
      ),
    }),
);

export type UpdateUserAttributesResponse =
  typeof UpdateUserAttributesResponse.Type;

export const ListWebAuthnCredentialsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Credentials: Schema_Array(WebAuthnCredentialDescription),
      NextToken: optionalKey(PaginationKey),
    }),
);

export type ListWebAuthnCredentialsResponse =
  typeof ListWebAuthnCredentialsResponse.Type;

export const SchemaAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(CustomAttributeNameType),
    AttributeDataType: optionalKey(AttributeDataType),
    DeveloperOnlyAttribute: optionalKey(Schema_Boolean),
    Mutable: optionalKey(Schema_Boolean),
    Required: optionalKey(Schema_Boolean),
    NumberAttributeConstraints: optionalKey(NumberAttributeConstraintsType),
    StringAttributeConstraints: optionalKey(StringAttributeConstraintsType),
  }).annotate({ identifier: "SchemaAttributeType" }),
);

export type SchemaAttributeType = typeof SchemaAttributeType.Type;

export const ContextDataType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddress: StringType,
    ServerName: StringType,
    ServerPath: StringType,
    HttpHeaders: Schema_Array(HttpHeader),
    EncodedData: optionalKey(StringType),
  }).annotate({ identifier: "ContextDataType" }),
);

export type ContextDataType = typeof ContextDataType.Type;

export const RestorationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RestoreId: optionalKey(RestoreIdType),
    RestoreStatus: optionalKey(RestoreStatusType),
    RestoreTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TriggerTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RestorePreview: optionalKey(Schema_Array(RestorePreviewType)),
  }).annotate({ identifier: "RestorationType" }),
);

export type RestorationType = typeof RestorationType.Type;

export const LimitDefinitionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LimitClass: LimitClass,
    Attributes: StringToStringMapType,
  }).annotate({ identifier: "LimitDefinitionType" }),
);

export type LimitDefinitionType = typeof LimitDefinitionType.Type;

export const AuthenticationResultType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: optionalKey(TokenModelType),
    ExpiresIn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    TokenType: optionalKey(StringType),
    RefreshToken: optionalKey(TokenModelType),
    IdToken: optionalKey(TokenModelType),
    NewDeviceMetadata: optionalKey(NewDeviceMetadataType),
  }).annotate({ identifier: "AuthenticationResultType" }),
);

export type AuthenticationResultType = typeof AuthenticationResultType.Type;

export const UserPoolPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PasswordPolicy: optionalKey(PasswordPolicyType),
    SignInPolicy: optionalKey(SignInPolicyType),
  }).annotate({ identifier: "UserPoolPolicyType" }),
);

export type UserPoolPolicyType = typeof UserPoolPolicyType.Type;

export const AssociateManagedLoginBrandingResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManagedLoginBrandingAssociation: ManagedLoginBrandingAssociationType,
    }),
  );

export type AssociateManagedLoginBrandingResponse =
  typeof AssociateManagedLoginBrandingResponse.Type;

export const ListManagedLoginBrandingAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManagedLoginBrandingAssociations: Schema_Array(
        ManagedLoginBrandingAssociationType,
      ).check(isMinLength(0), isMaxLength(60)),
      NextToken: optionalKey(StringType),
    }),
  );

export type ListManagedLoginBrandingAssociationsResponse =
  typeof ListManagedLoginBrandingAssociationsResponse.Type;

export const GetClientTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientAuthenticationResult: optionalKey(ClientAuthenticationResultType),
  }),
);

export type GetClientTokenResponse = typeof GetClientTokenResponse.Type;

export const AssociateTermsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TermsAssociation: TermsAssociationType,
  }),
);

export type AssociateTermsResponse = typeof AssociateTermsResponse.Type;

export const ListTermsAssociationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TermsAssociations: Schema_Array(TermsAssociationType).check(
        isMinLength(0),
        isMaxLength(60),
      ),
      NextToken: optionalKey(StringType),
    }),
);

export type ListTermsAssociationsResponse =
  typeof ListTermsAssociationsResponse.Type;

export const AdminListGroupsForUserResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Groups: optionalKey(Schema_Array(GroupType)),
      NextToken: optionalKey(PaginationKey),
    }),
);

export type AdminListGroupsForUserResponse =
  typeof AdminListGroupsForUserResponse.Type;

export const CreateGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Group: optionalKey(GroupType),
  }),
);

export type CreateGroupResponse = typeof CreateGroupResponse.Type;

export const GetGroupResponse = CreateGroupResponse;

export type GetGroupResponse = typeof GetGroupResponse.Type;

export const ListGroupsResponse = AdminListGroupsForUserResponse;

export type ListGroupsResponse = typeof ListGroupsResponse.Type;

export const UpdateGroupResponse = CreateGroupResponse;

export type UpdateGroupResponse = typeof UpdateGroupResponse.Type;

export const ListManagedLoginBrandingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManagedLoginBrandings: Schema_Array(ManagedLoginBrandingsDescriptionType),
      NextToken: optionalKey(StringType),
    }),
  );

export type ListManagedLoginBrandingsResponse =
  typeof ListManagedLoginBrandingsResponse.Type;

export const ListTermsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Terms: Schema_Array(TermsDescriptionType),
    NextToken: optionalKey(StringType),
  }),
);

export type ListTermsResponse = typeof ListTermsResponse.Type;

export const ListUserPoolClientsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolClients: optionalKey(Schema_Array(UserPoolClientDescription)),
      NextToken: optionalKey(PaginationKey),
    }),
);

export type ListUserPoolClientsResponse =
  typeof ListUserPoolClientsResponse.Type;

export const AdminDisableProviderForUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: StringType,
      User: ProviderUserIdentifierType,
    }),
  );

export type AdminDisableProviderForUserRequest =
  typeof AdminDisableProviderForUserRequest.Type;

export const AdminLinkProviderForUserRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: StringType,
      DestinationUser: ProviderUserIdentifierType,
      SourceUser: ProviderUserIdentifierType,
    }),
);

export type AdminLinkProviderForUserRequest =
  typeof AdminLinkProviderForUserRequest.Type;

export const ListIdentityProvidersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Providers: Schema_Array(ProviderDescription).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      NextToken: optionalKey(PaginationKeyType),
    }),
);

export type ListIdentityProvidersResponse =
  typeof ListIdentityProvidersResponse.Type;

export const CreateCIMDPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CIMDPolicy: CIMDPolicyType,
  }),
);

export type CreateCIMDPolicyResponse = typeof CreateCIMDPolicyResponse.Type;

export const DescribeCIMDPolicyResponse = CreateCIMDPolicyResponse;

export type DescribeCIMDPolicyResponse = typeof DescribeCIMDPolicyResponse.Type;

export const UpdateCIMDPolicyResponse = CreateCIMDPolicyResponse;

export type UpdateCIMDPolicyResponse = typeof UpdateCIMDPolicyResponse.Type;

export const ListCIMDPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationKeyType),
    CIMDPolicies: Schema_Array(CIMDPolicySummaryType),
  }),
);

export type ListCIMDPoliciesResponse = typeof ListCIMDPoliciesResponse.Type;

export const AddUserPoolClientSecretResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientSecretDescriptor: optionalKey(ClientSecretDescriptorType),
    }),
);

export type AddUserPoolClientSecretResponse =
  typeof AddUserPoolClientSecretResponse.Type;

export const ListUserPoolClientSecretsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientSecrets: optionalKey(Schema_Array(ClientSecretDescriptorType)),
      NextToken: optionalKey(PaginationKey),
    }),
  );

export type ListUserPoolClientSecretsResponse =
  typeof ListUserPoolClientSecretsResponse.Type;

export const GetUICustomizationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UICustomization: UICustomizationType,
  }),
);

export type GetUICustomizationResponse = typeof GetUICustomizationResponse.Type;

export const SetUICustomizationResponse = GetUICustomizationResponse;

export type SetUICustomizationResponse = typeof SetUICustomizationResponse.Type;

export const ListClientMetadataURLsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(PaginationKeyType),
      ClientMetadataURLs: Schema_Array(ClientMetadataURLType).check(
        isMinLength(0),
        isMaxLength(60),
      ),
    }),
);

export type ListClientMetadataURLsResponse =
  typeof ListClientMetadataURLsResponse.Type;

export const AdminCreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    Username: UsernameType,
    UserAttributes: optionalKey(Schema_Array(AttributeType)),
    ValidationData: optionalKey(Schema_Array(AttributeType)),
    TemporaryPassword: optionalKey(PasswordType),
    ForceAliasCreation: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    MessageAction: optionalKey(MessageActionType),
    DesiredDeliveryMediums: optionalKey(Schema_Array(DeliveryMediumType)),
    ClientMetadata: optionalKey(ClientMetadataType),
  }),
);

export type AdminCreateUserRequest = typeof AdminCreateUserRequest.Type;

export const AdminGetUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Username: UsernameType,
    UserAttributes: optionalKey(Schema_Array(AttributeType)),
    UserCreateDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UserLastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    UserStatus: optionalKey(UserStatusType),
    MFAOptions: optionalKey(Schema_Array(MFAOptionType)),
    PreferredMfaSetting: optionalKey(StringType),
    UserMFASettingList: optionalKey(Schema_Array(StringType)),
  }),
);

export type AdminGetUserResponse = typeof AdminGetUserResponse.Type;

export const AdminUpdateUserAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      Username: UsernameType,
      UserAttributes: Schema_Array(AttributeType),
      ClientMetadata: optionalKey(ClientMetadataType),
    }),
  );

export type AdminUpdateUserAttributesRequest =
  typeof AdminUpdateUserAttributesRequest.Type;

export const GetUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Username: UsernameType,
    UserAttributes: Schema_Array(AttributeType),
    MFAOptions: optionalKey(Schema_Array(MFAOptionType)),
    PreferredMfaSetting: optionalKey(StringType),
    UserMFASettingList: optionalKey(Schema_Array(StringType)),
  }),
);

export type GetUserResponse = typeof GetUserResponse.Type;

export const SignUpRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientId: ClientIdType,
    SecretHash: optionalKey(SecretHashType),
    Username: UsernameType,
    Password: optionalKey(PasswordType),
    UserAttributes: optionalKey(Schema_Array(AttributeType)),
    ValidationData: optionalKey(Schema_Array(AttributeType)),
    AnalyticsMetadata: optionalKey(AnalyticsMetadataType),
    UserContextData: optionalKey(UserContextDataType),
    ClientMetadata: optionalKey(ClientMetadataType),
  }),
);

export type SignUpRequest = typeof SignUpRequest.Type;

export const UpdateUserAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserAttributes: Schema_Array(AttributeType),
      AccessToken: TokenModelType,
      ClientMetadata: optionalKey(ClientMetadataType),
    }),
);

export type UpdateUserAttributesRequest =
  typeof UpdateUserAttributesRequest.Type;

export const UserType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Username: optionalKey(UsernameType),
    Attributes: optionalKey(Schema_Array(AttributeType)),
    UserCreateDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UserLastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    UserStatus: optionalKey(UserStatusType),
    MFAOptions: optionalKey(Schema_Array(MFAOptionType)),
  }).annotate({ identifier: "UserType" }),
);

export type UserType = typeof UserType.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceKey: optionalKey(DeviceKeyType),
    DeviceAttributes: optionalKey(Schema_Array(AttributeType)),
    DeviceCreateDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeviceLastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeviceLastAuthenticatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DeviceType" }),
);

export type DeviceType = typeof DeviceType.Type;

export const ListPointInTimeRecoveriesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Restorations: optionalKey(Schema_Array(RestorationDescriptionType)),
      NextToken: optionalKey(PaginationKeyType),
    }),
  );

export type ListPointInTimeRecoveriesResponse =
  typeof ListPointInTimeRecoveriesResponse.Type;

export const CreateIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      ProviderName: ProviderNameTypeV2,
      ProviderType: IdentityProviderTypeType,
      ProviderDetails: ProviderDetailsType,
      AttributeMapping: optionalKey(AttributeMappingType),
      IdpIdentifiers: optionalKey(
        Schema_Array(IdpIdentifierType).check(isMinLength(0), isMaxLength(50)),
      ),
      AcrMapping: optionalKey(AcrMappingType),
    }),
);

export type CreateIdentityProviderRequest =
  typeof CreateIdentityProviderRequest.Type;

export const UpdateIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      ProviderName: ProviderNameType,
      ProviderDetails: optionalKey(ProviderDetailsType),
      AttributeMapping: optionalKey(AttributeMappingType),
      IdpIdentifiers: optionalKey(
        Schema_Array(IdpIdentifierType).check(isMinLength(0), isMaxLength(50)),
      ),
      AcrMapping: optionalKey(AcrMappingType),
    }),
);

export type UpdateIdentityProviderRequest =
  typeof UpdateIdentityProviderRequest.Type;

export const IdentityProviderType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: optionalKey(UserPoolIdType),
    ProviderName: optionalKey(ProviderNameType),
    ProviderType: optionalKey(IdentityProviderTypeType),
    ProviderDetails: optionalKey(ProviderDetailsType),
    AttributeMapping: optionalKey(AttributeMappingType),
    IdpIdentifiers: optionalKey(
      Schema_Array(IdpIdentifierType).check(isMinLength(0), isMaxLength(50)),
    ),
    AcrMapping: optionalKey(AcrMappingType),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "IdentityProviderType" }),
);

export type IdentityProviderType = typeof IdentityProviderType.Type;

export const AcrConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AcrLevelConfigType).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(4).annotate({ expected: "a value with at most 4 entries" }),
    isPropertyNames(Schema_String.check(schemaPattern_20)).annotate({
      identifier: "AcrConfigurationType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AcrConfigurationType = typeof AcrConfigurationType.Type;

export const CreateManagedLoginBrandingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: optionalKey(
        Schema_String.annotate({ default: "" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
      ManagedLoginBrandingName: optionalKey(ManagedLoginBrandingNameType),
      UseCognitoProvidedValues: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      Settings: optionalKey(Json.annotate({ expected: "JSON value" })),
      Assets: optionalKey(
        Schema_Array(AssetType).check(isMinLength(0), isMaxLength(40)),
      ),
    }),
  );

export type CreateManagedLoginBrandingRequest =
  typeof CreateManagedLoginBrandingRequest.Type;

export const UpdateManagedLoginBrandingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: optionalKey(UserPoolIdType),
      ManagedLoginBrandingId: optionalKey(ManagedLoginBrandingIdType),
      ManagedLoginBrandingName: optionalKey(ManagedLoginBrandingNameType),
      UseCognitoProvidedValues: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      Settings: optionalKey(Json.annotate({ expected: "JSON value" })),
      Assets: optionalKey(
        Schema_Array(AssetType).check(isMinLength(0), isMaxLength(40)),
      ),
    }),
  );

export type UpdateManagedLoginBrandingRequest =
  typeof UpdateManagedLoginBrandingRequest.Type;

export const ManagedLoginBrandingType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManagedLoginBrandingId: optionalKey(ManagedLoginBrandingIdType),
    ManagedLoginBrandingName: optionalKey(ManagedLoginBrandingNameType),
    UserPoolId: optionalKey(UserPoolIdType),
    UseCognitoProvidedValues: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Settings: optionalKey(Json.annotate({ expected: "JSON value" })),
    Assets: optionalKey(
      Schema_Array(AssetType).check(isMinLength(0), isMaxLength(40)),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ManagedLoginBrandingType" }),
);

export type ManagedLoginBrandingType = typeof ManagedLoginBrandingType.Type;

export const CreateResourceServerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      Identifier: ResourceServerIdentifierType,
      Name: ResourceServerNameType,
      Scopes: optionalKey(
        Schema_Array(ResourceServerScopeType).check(
          isMinLength(0),
          isMaxLength(100),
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
  Struct({
    UserPoolId: optionalKey(UserPoolIdType),
    Identifier: optionalKey(ResourceServerIdentifierType),
    Name: optionalKey(ResourceServerNameType),
    Scopes: optionalKey(
      Schema_Array(ResourceServerScopeType).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    ManagedBy: optionalKey(ResourceServerManagedByType),
  }).annotate({ identifier: "ResourceServerType" }),
);

export type ResourceServerType = typeof ResourceServerType.Type;

export const CreateTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    ClientId: optionalKey(
      Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern,
      ),
    ),
    TermsName: TermsNameType,
    TermsSource: TermsSourceType,
    Enforcement: TermsEnforcementType,
    Links: optionalKey(LinksType),
  }),
);

export type CreateTermsRequest = typeof CreateTermsRequest.Type;

export const UpdateTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TermsId: TermsIdType,
    UserPoolId: UserPoolIdType,
    TermsName: optionalKey(TermsNameType),
    TermsSource: optionalKey(TermsSourceType),
    Enforcement: optionalKey(TermsEnforcementType),
    Links: optionalKey(LinksType),
  }),
);

export type UpdateTermsRequest = typeof UpdateTermsRequest.Type;

export const TermsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TermsId: TermsIdType,
    UserPoolId: UserPoolIdType,
    ClientId: optionalKey(
      Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern,
      ),
    ),
    TermsName: TermsNameType,
    TermsSource: TermsSourceType,
    Enforcement: TermsEnforcementType,
    Links: LinksType,
    CreationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TermsType" }),
);

export type TermsType = typeof TermsType.Type;

export const CreateUserImportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserImportJob: optionalKey(UserImportJobType),
    }),
);

export type CreateUserImportJobResponse =
  typeof CreateUserImportJobResponse.Type;

export const DescribeUserImportJobResponse = CreateUserImportJobResponse;

export type DescribeUserImportJobResponse =
  typeof DescribeUserImportJobResponse.Type;

export const ListUserImportJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserImportJobs: optionalKey(
      Schema_Array(UserImportJobType).check(isMinLength(1), isMaxLength(50)),
    ),
    PaginationToken: optionalKey(PaginationKeyType),
  }),
);

export type ListUserImportJobsResponse = typeof ListUserImportJobsResponse.Type;

export const StartUserImportJobResponse = CreateUserImportJobResponse;

export type StartUserImportJobResponse = typeof StartUserImportJobResponse.Type;

export const StopUserImportJobResponse = CreateUserImportJobResponse;

export type StopUserImportJobResponse = typeof StopUserImportJobResponse.Type;

export const SmsConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnsCallerArn: optionalKey(
      Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
        schemaPattern_28,
      ),
    ),
    ExternalId: optionalKey(StringType),
    SnsRegion: optionalKey(RegionCodeType),
    EumsSms: optionalKey(EumsSmsConfigurationType),
  }).annotate({ identifier: "SmsConfigurationType" }),
);

export type SmsConfigurationType = typeof SmsConfigurationType.Type;

export const CreateUserPoolReplicaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      RegionName: RegionNameType,
      UserPoolTags: optionalKey(UserPoolTagsType),
    }),
);

export type CreateUserPoolReplicaRequest =
  typeof CreateUserPoolReplicaRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(UserPoolTagsType),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ArnType,
    Tags: UserPoolTagsType,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateUserPoolClientRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientName: ClientNameType,
      GenerateSecret: optionalKey(Schema_Boolean.annotate({ default: false })),
      ClientSecret: optionalKey(ClientSecretType),
      RefreshTokenValidity: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(315360000).annotate({
            expected: "a value less than or equal to 315360000",
          }),
        ),
      ),
      AccessTokenValidity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
      IdTokenValidity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
      TokenValidityUnits: optionalKey(TokenValidityUnitsType),
      ReadAttributes: optionalKey(Schema_Array(ClientPermissionType)),
      WriteAttributes: optionalKey(Schema_Array(ClientPermissionType)),
      ExplicitAuthFlows: optionalKey(Schema_Array(ExplicitAuthFlowsType)),
      SupportedIdentityProviders: optionalKey(Schema_Array(ProviderNameType)),
      CallbackURLs: optionalKey(
        Schema_Array(RedirectUrlType).check(isMinLength(0), isMaxLength(100)),
      ),
      LogoutURLs: optionalKey(
        Schema_Array(RedirectUrlType).check(isMinLength(0), isMaxLength(100)),
      ),
      DefaultRedirectURI: optionalKey(RedirectUrlType),
      AllowedOAuthFlows: optionalKey(
        Schema_Array(OAuthFlowType).check(isMinLength(0), isMaxLength(3)),
      ),
      AllowedOAuthScopes: optionalKey(
        Schema_Array(ScopeType).check(isMinLength(0), isMaxLength(50)),
      ),
      AllowedOAuthFlowsUserPoolClient: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      AnalyticsConfiguration: optionalKey(AnalyticsConfigurationType),
      PreventUserExistenceErrors: optionalKey(PreventUserExistenceErrorTypes),
      EnableTokenRevocation: optionalKey(Schema_Boolean),
      EnablePropagateAdditionalUserContextData: optionalKey(Schema_Boolean),
      AuthSessionValidity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
      RefreshTokenRotation: optionalKey(RefreshTokenRotationType),
      PublishSecretsInAWSSecretsManager: optionalKey(Schema_Boolean),
    }),
);

export type CreateUserPoolClientRequest =
  typeof CreateUserPoolClientRequest.Type;

export const UpdateUserPoolClientRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ClientName: optionalKey(ClientNameType),
      RefreshTokenValidity: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(315360000).annotate({
            expected: "a value less than or equal to 315360000",
          }),
        ),
      ),
      AccessTokenValidity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
      IdTokenValidity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
      TokenValidityUnits: optionalKey(TokenValidityUnitsType),
      ReadAttributes: optionalKey(Schema_Array(ClientPermissionType)),
      WriteAttributes: optionalKey(Schema_Array(ClientPermissionType)),
      ExplicitAuthFlows: optionalKey(Schema_Array(ExplicitAuthFlowsType)),
      SupportedIdentityProviders: optionalKey(Schema_Array(ProviderNameType)),
      CallbackURLs: optionalKey(
        Schema_Array(RedirectUrlType).check(isMinLength(0), isMaxLength(100)),
      ),
      LogoutURLs: optionalKey(
        Schema_Array(RedirectUrlType).check(isMinLength(0), isMaxLength(100)),
      ),
      DefaultRedirectURI: optionalKey(RedirectUrlType),
      AllowedOAuthFlows: optionalKey(
        Schema_Array(OAuthFlowType).check(isMinLength(0), isMaxLength(3)),
      ),
      AllowedOAuthScopes: optionalKey(
        Schema_Array(ScopeType).check(isMinLength(0), isMaxLength(50)),
      ),
      AllowedOAuthFlowsUserPoolClient: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      AnalyticsConfiguration: optionalKey(AnalyticsConfigurationType),
      PreventUserExistenceErrors: optionalKey(PreventUserExistenceErrorTypes),
      EnableTokenRevocation: optionalKey(Schema_Boolean),
      EnablePropagateAdditionalUserContextData: optionalKey(Schema_Boolean),
      AuthSessionValidity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
      RefreshTokenRotation: optionalKey(RefreshTokenRotationType),
      PublishSecretsInAWSSecretsManager: optionalKey(Schema_Boolean),
    }),
);

export type UpdateUserPoolClientRequest =
  typeof UpdateUserPoolClientRequest.Type;

export const UserPoolClientType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: optionalKey(UserPoolIdType),
    ClientName: optionalKey(ClientNameType),
    ClientId: optionalKey(ClientIdType),
    ClientSecret: optionalKey(ClientSecretType),
    ClientSecretArn: optionalKey(ClientSecretArnType),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RefreshTokenValidity: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(315360000).annotate({
          expected: "a value less than or equal to 315360000",
        }),
      ),
    ),
    AccessTokenValidity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    IdTokenValidity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    TokenValidityUnits: optionalKey(TokenValidityUnitsType),
    ReadAttributes: optionalKey(Schema_Array(ClientPermissionType)),
    WriteAttributes: optionalKey(Schema_Array(ClientPermissionType)),
    ExplicitAuthFlows: optionalKey(Schema_Array(ExplicitAuthFlowsType)),
    SupportedIdentityProviders: optionalKey(Schema_Array(ProviderNameType)),
    CallbackURLs: optionalKey(
      Schema_Array(RedirectUrlType).check(isMinLength(0), isMaxLength(100)),
    ),
    LogoutURLs: optionalKey(
      Schema_Array(RedirectUrlType).check(isMinLength(0), isMaxLength(100)),
    ),
    DefaultRedirectURI: optionalKey(RedirectUrlType),
    AllowedOAuthFlows: optionalKey(
      Schema_Array(OAuthFlowType).check(isMinLength(0), isMaxLength(3)),
    ),
    AllowedOAuthScopes: optionalKey(
      Schema_Array(ScopeType).check(isMinLength(0), isMaxLength(50)),
    ),
    AllowedOAuthFlowsUserPoolClient: optionalKey(Schema_Boolean),
    AnalyticsConfiguration: optionalKey(AnalyticsConfigurationType),
    PreventUserExistenceErrors: optionalKey(PreventUserExistenceErrorTypes),
    EnableTokenRevocation: optionalKey(Schema_Boolean),
    EnablePropagateAdditionalUserContextData: optionalKey(Schema_Boolean),
    AuthSessionValidity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(3).annotate({
          expected: "a value greater than or equal to 3",
        }),
        isLessThanOrEqualTo(15).annotate({
          expected: "a value less than or equal to 15",
        }),
      ),
    ),
    RefreshTokenRotation: optionalKey(RefreshTokenRotationType),
    ClientType: optionalKey(ClientTypeType),
  }).annotate({ identifier: "UserPoolClientType" }),
);

export type UserPoolClientType = typeof UserPoolClientType.Type;

export const CreateUserPoolReplicaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolReplica: optionalKey(UserPoolReplicaType),
    }),
);

export type CreateUserPoolReplicaResponse =
  typeof CreateUserPoolReplicaResponse.Type;

export const DeleteUserPoolReplicaResponse = CreateUserPoolReplicaResponse;

export type DeleteUserPoolReplicaResponse =
  typeof DeleteUserPoolReplicaResponse.Type;

export const ListUserPoolReplicasResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolReplicas: optionalKey(Schema_Array(UserPoolReplicaType)),
      NextToken: optionalKey(PaginationKeyType),
    }),
);

export type ListUserPoolReplicasResponse =
  typeof ListUserPoolReplicasResponse.Type;

export const UpdateUserPoolReplicaResponse = CreateUserPoolReplicaResponse;

export type UpdateUserPoolReplicaResponse =
  typeof UpdateUserPoolReplicaResponse.Type;

export const AuthEventType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventId: optionalKey(StringType),
    EventType: optionalKey(EventType),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventResponse: optionalKey(EventResponseType),
    EventRisk: optionalKey(EventRiskType),
    ChallengeResponses: optionalKey(Schema_Array(ChallengeResponseType)),
    EventContextData: optionalKey(EventContextDataType),
    EventFeedback: optionalKey(EventFeedbackType),
  }).annotate({ identifier: "AuthEventType" }),
);

export type AuthEventType = typeof AuthEventType.Type;

export const SessionDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: optionalKey(SessionIdType),
    SessionType: optionalKey(SessionTypeType),
    ClientId: optionalKey(ClientIdType),
    CreateDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastActiveDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeviceType: optionalKey(SessionDeviceType),
    LastIPAddress: optionalKey(SessionIpAddressType),
    LastLocation: optionalKey(SessionLocationType),
    OriginSessionId: optionalKey(SessionIdType),
    IsCurrentSession: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SessionDescriptionType" }),
);

export type SessionDescriptionType = typeof SessionDescriptionType.Type;

export const LambdaConfigType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PreSignUp: optionalKey(ArnType),
    CustomMessage: optionalKey(ArnType),
    PostConfirmation: optionalKey(ArnType),
    PreAuthentication: optionalKey(ArnType),
    PostAuthentication: optionalKey(ArnType),
    DefineAuthChallenge: optionalKey(ArnType),
    CreateAuthChallenge: optionalKey(ArnType),
    VerifyAuthChallengeResponse: optionalKey(ArnType),
    PreTokenGeneration: optionalKey(ArnType),
    UserMigration: optionalKey(ArnType),
    PreTokenGenerationConfig: optionalKey(PreTokenGenerationVersionConfigType),
    CustomSMSSender: optionalKey(CustomSMSLambdaVersionConfigType),
    CustomEmailSender: optionalKey(CustomEmailLambdaVersionConfigType),
    KMSKeyID: optionalKey(ArnType),
    InboundFederation: optionalKey(InboundFederationLambdaType),
  }).annotate({ identifier: "LambdaConfigType" }),
);

export type LambdaConfigType = typeof LambdaConfigType.Type;

export const AdminCreateUserConfigType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowAdminCreateUserOnly: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    UnusedAccountValidityDays: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
    InviteMessageTemplate: optionalKey(MessageTemplateType),
  }).annotate({ identifier: "AdminCreateUserConfigType" }),
);

export type AdminCreateUserConfigType = typeof AdminCreateUserConfigType.Type;

export const UserPoolAddOnsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdvancedSecurityMode: AdvancedSecurityModeType,
    AdvancedSecurityAdditionalFlows: optionalKey(
      AdvancedSecurityAdditionalFlowsType,
    ),
  }).annotate({ identifier: "UserPoolAddOnsType" }),
);

export type UserPoolAddOnsType = typeof UserPoolAddOnsType.Type;

export const AccountRecoverySettingType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecoveryMechanisms: optionalKey(
      Schema_Array(RecoveryOptionType).check(isMinLength(1), isMaxLength(2)),
    ),
  }).annotate({ identifier: "AccountRecoverySettingType" }),
);

export type AccountRecoverySettingType = typeof AccountRecoverySettingType.Type;

export const RoutingType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Failover: optionalKey(FailoverType),
  }).annotate({ identifier: "RoutingType" }),
);

export type RoutingType = typeof RoutingType.Type;

export const LogConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogLevel: LogLevel,
    EventSource: EventSourceName,
    CloudWatchLogsConfiguration: optionalKey(CloudWatchLogsConfigurationType),
    S3Configuration: optionalKey(S3ConfigurationType),
    FirehoseConfiguration: optionalKey(FirehoseConfigurationType),
  }).annotate({ identifier: "LogConfigurationType" }),
);

export type LogConfigurationType = typeof LogConfigurationType.Type;

export const CompromisedCredentialsRiskConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventFilter: optionalKey(Schema_Array(EventFilterType)),
      Actions: CompromisedCredentialsActionsType,
    }).annotate({ identifier: "CompromisedCredentialsRiskConfigurationType" }),
  );

export type CompromisedCredentialsRiskConfigurationType =
  typeof CompromisedCredentialsRiskConfigurationType.Type;

export const NotifyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    From: optionalKey(StringType),
    ReplyTo: optionalKey(StringType),
    SourceArn: ArnType,
    BlockEmail: optionalKey(NotifyEmailType),
    NoActionEmail: optionalKey(NotifyEmailType),
    MfaEmail: optionalKey(NotifyEmailType),
  }).annotate({ identifier: "NotifyConfigurationType" }),
);

export type NotifyConfigurationType = typeof NotifyConfigurationType.Type;

export const AccountTakeoverActionsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LowAction: optionalKey(AccountTakeoverActionType),
    MediumAction: optionalKey(AccountTakeoverActionType),
    HighAction: optionalKey(AccountTakeoverActionType),
  }).annotate({ identifier: "AccountTakeoverActionsType" }),
);

export type AccountTakeoverActionsType = typeof AccountTakeoverActionsType.Type;

export const AddCustomAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    CustomAttributes: Schema_Array(SchemaAttributeType).check(
      isMinLength(1),
      isMaxLength(25),
    ),
  }),
);

export type AddCustomAttributesRequest = typeof AddCustomAttributesRequest.Type;

export const AdminInitiateAuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    ClientId: ClientIdType,
    AuthFlow: AuthFlowType,
    AuthParameters: optionalKey(AuthParametersType),
    ClientMetadata: optionalKey(ClientMetadataType),
    AnalyticsMetadata: optionalKey(AnalyticsMetadataType),
    ContextData: optionalKey(ContextDataType),
    Session: optionalKey(SessionType),
  }),
);

export type AdminInitiateAuthRequest = typeof AdminInitiateAuthRequest.Type;

export const AdminRespondToAuthChallengeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: ClientIdType,
      ChallengeName: ChallengeNameType,
      ChallengeResponses: optionalKey(ChallengeResponsesType),
      Session: optionalKey(SessionType),
      AnalyticsMetadata: optionalKey(AnalyticsMetadataType),
      ContextData: optionalKey(ContextDataType),
      ClientMetadata: optionalKey(ClientMetadataType),
    }),
  );

export type AdminRespondToAuthChallengeRequest =
  typeof AdminRespondToAuthChallengeRequest.Type;

export const CancelPointInTimeRecoveryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Restoration: optionalKey(RestorationType),
    }),
  );

export type CancelPointInTimeRecoveryResponse =
  typeof CancelPointInTimeRecoveryResponse.Type;

export const DescribePointInTimeRecoveryResponse =
  CancelPointInTimeRecoveryResponse;

export type DescribePointInTimeRecoveryResponse =
  typeof DescribePointInTimeRecoveryResponse.Type;

export const InitiatePointInTimeRecoveryResponse =
  CancelPointInTimeRecoveryResponse;

export type InitiatePointInTimeRecoveryResponse =
  typeof InitiatePointInTimeRecoveryResponse.Type;

export const StartPointInTimeRecoveryResponse =
  CancelPointInTimeRecoveryResponse;

export type StartPointInTimeRecoveryResponse =
  typeof StartPointInTimeRecoveryResponse.Type;

export const GetProvisionedLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LimitDefinition: LimitDefinitionType,
  }),
);

export type GetProvisionedLimitRequest = typeof GetProvisionedLimitRequest.Type;

export const UpdateProvisionedLimitRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LimitDefinition: LimitDefinitionType,
      RequestedLimitValue: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(isInt()),
    }),
);

export type UpdateProvisionedLimitRequest =
  typeof UpdateProvisionedLimitRequest.Type;

export const LimitType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LimitDefinition: LimitDefinitionType,
    ProvisionedLimitValue: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(isInt()),
    FreeLimitValue: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(isInt()),
  }).annotate({ identifier: "LimitType" }),
);

export type LimitType = typeof LimitType.Type;

export const AdminInitiateAuthResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChallengeName: optionalKey(ChallengeNameType),
    Session: optionalKey(SessionType),
    ChallengeParameters: optionalKey(ChallengeParametersType),
    AuthenticationResult: optionalKey(AuthenticationResultType),
    AvailableChallenges: optionalKey(Schema_Array(ChallengeNameType)),
  }),
);

export type AdminInitiateAuthResponse = typeof AdminInitiateAuthResponse.Type;

export const AdminRespondToAuthChallengeResponse = AdminInitiateAuthResponse;

export type AdminRespondToAuthChallengeResponse =
  typeof AdminRespondToAuthChallengeResponse.Type;

export const GetTokensFromRefreshTokenResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthenticationResult: optionalKey(AuthenticationResultType),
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
  Struct({
    User: optionalKey(UserType),
  }),
);

export type AdminCreateUserResponse = typeof AdminCreateUserResponse.Type;

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Users: optionalKey(Schema_Array(UserType)),
    PaginationToken: optionalKey(SearchPaginationTokenType),
  }),
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const ListUsersInGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Users: optionalKey(Schema_Array(UserType)),
    NextToken: optionalKey(PaginationKey),
  }),
);

export type ListUsersInGroupResponse = typeof ListUsersInGroupResponse.Type;

export const AdminGetDeviceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Device: DeviceType,
  }),
);

export type AdminGetDeviceResponse = typeof AdminGetDeviceResponse.Type;

export const AdminListDevicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Devices: optionalKey(Schema_Array(DeviceType)),
    PaginationToken: optionalKey(SearchPaginationTokenType),
  }),
);

export type AdminListDevicesResponse = typeof AdminListDevicesResponse.Type;

export const GetDeviceResponse = AdminGetDeviceResponse;

export type GetDeviceResponse = typeof GetDeviceResponse.Type;

export const ListDevicesResponse = AdminListDevicesResponse;

export type ListDevicesResponse = typeof ListDevicesResponse.Type;

export const CreateIdentityProviderResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      ManagedLoginBranding: optionalKey(ManagedLoginBrandingType),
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
    Struct({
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
    Struct({
      ResourceServers: Schema_Array(ResourceServerType),
      NextToken: optionalKey(PaginationKeyType),
    }),
);

export type ListResourceServersResponse =
  typeof ListResourceServersResponse.Type;

export const UpdateResourceServerResponse = CreateResourceServerResponse;

export type UpdateResourceServerResponse =
  typeof UpdateResourceServerResponse.Type;

export const CreateTermsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Terms: optionalKey(TermsType),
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
  Struct({
    SmsAuthenticationMessage: optionalKey(SmsVerificationMessageType),
    SmsConfiguration: optionalKey(SmsConfigurationType),
  }).annotate({ identifier: "SmsMfaConfigType" }),
);

export type SmsMfaConfigType = typeof SmsMfaConfigType.Type;

export const CreateUserPoolClientResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolClient: optionalKey(UserPoolClientType),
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
    Struct({
      AuthEvents: optionalKey(Schema_Array(AuthEventType)),
      NextToken: optionalKey(PaginationKey),
    }),
);

export type AdminListUserAuthEventsResponse =
  typeof AdminListUserAuthEventsResponse.Type;

export const AdminListUserSessionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Sessions: optionalKey(
        Schema_Array(SessionDescriptionType).check(
          isMinLength(0),
          isMaxLength(125),
        ),
      ),
      NextToken: optionalKey(PaginationKey),
    }),
);

export type AdminListUserSessionsResponse =
  typeof AdminListUserSessionsResponse.Type;

export const ListUserSessionsResponse = AdminListUserSessionsResponse;

export type ListUserSessionsResponse = typeof ListUserSessionsResponse.Type;

export const UserPoolDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(UserPoolIdType),
    Name: optionalKey(UserPoolNameType),
    LambdaConfig: optionalKey(LambdaConfigType),
    Status: optionalKey(StatusType),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplicaRegions: optionalKey(Schema_Array(StringType)),
  }).annotate({ identifier: "UserPoolDescriptionType" }),
);

export type UserPoolDescriptionType = typeof UserPoolDescriptionType.Type;

export const CreateUserPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolName: UserPoolNameType,
    Policies: optionalKey(UserPoolPolicyType),
    DeletionProtection: optionalKey(DeletionProtectionType),
    LambdaConfig: optionalKey(LambdaConfigType),
    AutoVerifiedAttributes: optionalKey(Schema_Array(VerifiedAttributeType)),
    AliasAttributes: optionalKey(Schema_Array(AliasAttributeType)),
    UsernameAttributes: optionalKey(Schema_Array(UsernameAttributeType)),
    SmsVerificationMessage: optionalKey(SmsVerificationMessageType),
    EmailVerificationMessage: optionalKey(EmailVerificationMessageType),
    EmailVerificationSubject: optionalKey(EmailVerificationSubjectType),
    VerificationMessageTemplate: optionalKey(VerificationMessageTemplateType),
    SmsAuthenticationMessage: optionalKey(SmsVerificationMessageType),
    MfaConfiguration: optionalKey(UserPoolMfaType),
    UserAttributeUpdateSettings: optionalKey(UserAttributeUpdateSettingsType),
    DeviceConfiguration: optionalKey(DeviceConfigurationType),
    EmailConfiguration: optionalKey(EmailConfigurationType),
    SmsConfiguration: optionalKey(SmsConfigurationType),
    UserPoolTags: optionalKey(UserPoolTagsType),
    AdminCreateUserConfig: optionalKey(AdminCreateUserConfigType),
    Schema: optionalKey(
      Schema_Array(SchemaAttributeType).check(isMinLength(1), isMaxLength(50)),
    ),
    UserPoolAddOns: optionalKey(UserPoolAddOnsType),
    DcrConfiguration: optionalKey(DcrConfigurationType),
    UsernameConfiguration: optionalKey(UsernameConfigurationType),
    AccountRecoverySetting: optionalKey(AccountRecoverySettingType),
    UserPoolTier: optionalKey(UserPoolTierType),
    KeyConfiguration: optionalKey(KeyConfigurationType),
    IssuerConfiguration: optionalKey(IssuerConfigurationType),
    AcrConfiguration: optionalKey(AcrConfigurationType),
  }),
);

export type CreateUserPoolRequest = typeof CreateUserPoolRequest.Type;

export const UpdateUserPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: UserPoolIdType,
    Policies: optionalKey(UserPoolPolicyType),
    DeletionProtection: optionalKey(DeletionProtectionType),
    LambdaConfig: optionalKey(LambdaConfigType),
    AutoVerifiedAttributes: optionalKey(Schema_Array(VerifiedAttributeType)),
    SmsVerificationMessage: optionalKey(SmsVerificationMessageType),
    EmailVerificationMessage: optionalKey(EmailVerificationMessageType),
    EmailVerificationSubject: optionalKey(EmailVerificationSubjectType),
    VerificationMessageTemplate: optionalKey(VerificationMessageTemplateType),
    SmsAuthenticationMessage: optionalKey(SmsVerificationMessageType),
    UserAttributeUpdateSettings: optionalKey(UserAttributeUpdateSettingsType),
    MfaConfiguration: optionalKey(UserPoolMfaType),
    DeviceConfiguration: optionalKey(DeviceConfigurationType),
    EmailConfiguration: optionalKey(EmailConfigurationType),
    SmsConfiguration: optionalKey(SmsConfigurationType),
    UserPoolTags: optionalKey(UserPoolTagsType),
    AdminCreateUserConfig: optionalKey(AdminCreateUserConfigType),
    UserPoolAddOns: optionalKey(UserPoolAddOnsType),
    DcrConfiguration: optionalKey(DcrConfigurationType),
    AccountRecoverySetting: optionalKey(AccountRecoverySettingType),
    PoolName: optionalKey(UserPoolNameType),
    UserPoolTier: optionalKey(UserPoolTierType),
    KeyConfiguration: optionalKey(KeyConfigurationType),
    IssuerConfiguration: optionalKey(IssuerConfigurationType),
    AcrConfiguration: optionalKey(AcrConfigurationType),
  }),
);

export type UpdateUserPoolRequest = typeof UpdateUserPoolRequest.Type;

export const UserPoolType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(UserPoolIdType),
    Name: optionalKey(UserPoolNameType),
    Policies: optionalKey(UserPoolPolicyType),
    DeletionProtection: optionalKey(DeletionProtectionType),
    LambdaConfig: optionalKey(LambdaConfigType),
    Status: optionalKey(StatusType),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SchemaAttributes: optionalKey(
      Schema_Array(SchemaAttributeType).check(isMinLength(1), isMaxLength(50)),
    ),
    AutoVerifiedAttributes: optionalKey(Schema_Array(VerifiedAttributeType)),
    AliasAttributes: optionalKey(Schema_Array(AliasAttributeType)),
    UsernameAttributes: optionalKey(Schema_Array(UsernameAttributeType)),
    SmsVerificationMessage: optionalKey(SmsVerificationMessageType),
    EmailVerificationMessage: optionalKey(EmailVerificationMessageType),
    EmailVerificationSubject: optionalKey(EmailVerificationSubjectType),
    VerificationMessageTemplate: optionalKey(VerificationMessageTemplateType),
    SmsAuthenticationMessage: optionalKey(SmsVerificationMessageType),
    UserAttributeUpdateSettings: optionalKey(UserAttributeUpdateSettingsType),
    MfaConfiguration: optionalKey(UserPoolMfaType),
    DeviceConfiguration: optionalKey(DeviceConfigurationType),
    EstimatedNumberOfUsers: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    EmailConfiguration: optionalKey(EmailConfigurationType),
    SmsConfiguration: optionalKey(SmsConfigurationType),
    UserPoolTags: optionalKey(UserPoolTagsType),
    SmsConfigurationFailure: optionalKey(StringType),
    EmailConfigurationFailure: optionalKey(StringType),
    Domain: optionalKey(DomainType),
    CustomDomain: optionalKey(DomainType),
    AdminCreateUserConfig: optionalKey(AdminCreateUserConfigType),
    UserPoolAddOns: optionalKey(UserPoolAddOnsType),
    DcrConfiguration: optionalKey(DcrConfigurationType),
    UsernameConfiguration: optionalKey(UsernameConfigurationType),
    Arn: optionalKey(ArnType),
    AccountRecoverySetting: optionalKey(AccountRecoverySettingType),
    UserPoolTier: optionalKey(UserPoolTierType),
    KeyConfiguration: optionalKey(KeyConfigurationType),
    IssuerConfiguration: optionalKey(IssuerConfigurationType),
    AcrConfiguration: optionalKey(AcrConfigurationType),
  }).annotate({ identifier: "UserPoolType" }),
);

export type UserPoolType = typeof UserPoolType.Type;

export const CreateUserPoolDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Domain: DomainType,
      UserPoolId: UserPoolIdType,
      ManagedLoginVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      CustomDomainConfig: optionalKey(CustomDomainConfigType),
      Routing: optionalKey(RoutingType),
    }),
);

export type CreateUserPoolDomainRequest =
  typeof CreateUserPoolDomainRequest.Type;

export const CreateUserPoolDomainResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManagedLoginVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      CloudFrontDomain: optionalKey(DomainType),
      Routing: optionalKey(RoutingType),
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
  Struct({
    UserPoolId: optionalKey(UserPoolIdType),
    AWSAccountId: optionalKey(AWSAccountIdType),
    Domain: optionalKey(DomainType),
    S3Bucket: optionalKey(S3BucketType),
    CloudFrontDistribution: optionalKey(StringType),
    Version: optionalKey(DomainVersionType),
    Status: optionalKey(DomainStatusType),
    CustomDomainConfig: optionalKey(CustomDomainConfigType),
    ManagedLoginVersion: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Routing: optionalKey(RoutingType),
  }).annotate({ identifier: "DomainDescriptionType" }),
);

export type DomainDescriptionType = typeof DomainDescriptionType.Type;

export const SetLogDeliveryConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserPoolId: UserPoolIdType,
      LogConfigurations: Schema_Array(LogConfigurationType).check(
        isMinLength(0),
        isMaxLength(2),
      ),
    }),
  );

export type SetLogDeliveryConfigurationRequest =
  typeof SetLogDeliveryConfigurationRequest.Type;

export const LogDeliveryConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      LogConfigurations: Schema_Array(LogConfigurationType).check(
        isMinLength(0),
        isMaxLength(2),
      ),
    }).annotate({ identifier: "LogDeliveryConfigurationType" }),
);

export type LogDeliveryConfigurationType =
  typeof LogDeliveryConfigurationType.Type;

export const AccountTakeoverRiskConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotifyConfiguration: optionalKey(NotifyConfigurationType),
      Actions: AccountTakeoverActionsType,
    }).annotate({ identifier: "AccountTakeoverRiskConfigurationType" }),
  );

export type AccountTakeoverRiskConfigurationType =
  typeof AccountTakeoverRiskConfigurationType.Type;

export const GetProvisionedLimitResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      SmsMfaConfiguration: optionalKey(SmsMfaConfigType),
      SoftwareTokenMfaConfiguration: optionalKey(SoftwareTokenMfaConfigType),
      EmailMfaConfiguration: optionalKey(EmailMfaConfigType),
      MfaConfiguration: optionalKey(UserPoolMfaType),
      WebAuthnConfiguration: optionalKey(WebAuthnConfigurationType),
    }),
);

export type GetUserPoolMfaConfigResponse =
  typeof GetUserPoolMfaConfigResponse.Type;

export const SetUserPoolMfaConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolId: UserPoolIdType,
      SmsMfaConfiguration: optionalKey(SmsMfaConfigType),
      SoftwareTokenMfaConfiguration: optionalKey(SoftwareTokenMfaConfigType),
      EmailMfaConfiguration: optionalKey(EmailMfaConfigType),
      MfaConfiguration: optionalKey(UserPoolMfaType),
      WebAuthnConfiguration: optionalKey(WebAuthnConfigurationType),
    }),
);

export type SetUserPoolMfaConfigRequest =
  typeof SetUserPoolMfaConfigRequest.Type;

export const SetUserPoolMfaConfigResponse = GetUserPoolMfaConfigResponse;

export type SetUserPoolMfaConfigResponse =
  typeof SetUserPoolMfaConfigResponse.Type;

export const ListUserPoolsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPools: optionalKey(Schema_Array(UserPoolDescriptionType)),
    NextToken: optionalKey(PaginationKeyType),
  }),
);

export type ListUserPoolsResponse = typeof ListUserPoolsResponse.Type;

export const CreateUserPoolResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPool: optionalKey(UserPoolType),
  }),
);

export type CreateUserPoolResponse = typeof CreateUserPoolResponse.Type;

export const DescribeUserPoolResponse = CreateUserPoolResponse;

export type DescribeUserPoolResponse = typeof DescribeUserPoolResponse.Type;

export const DescribeUserPoolDomainResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainDescription: optionalKey(DomainDescriptionType),
    }),
);

export type DescribeUserPoolDomainResponse =
  typeof DescribeUserPoolDomainResponse.Type;

export const GetLogDeliveryConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LogDeliveryConfiguration: optionalKey(LogDeliveryConfigurationType),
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
    Struct({
      UserPoolId: UserPoolIdType,
      ClientId: optionalKey(ClientIdType),
      CompromisedCredentialsRiskConfiguration: optionalKey(
        CompromisedCredentialsRiskConfigurationType,
      ),
      AccountTakeoverRiskConfiguration: optionalKey(
        AccountTakeoverRiskConfigurationType,
      ),
      RiskExceptionConfiguration: optionalKey(RiskExceptionConfigurationType),
    }),
);

export type SetRiskConfigurationRequest =
  typeof SetRiskConfigurationRequest.Type;

export const RiskConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserPoolId: optionalKey(UserPoolIdType),
    ClientId: optionalKey(ClientIdType),
    CompromisedCredentialsRiskConfiguration: optionalKey(
      CompromisedCredentialsRiskConfigurationType,
    ),
    AccountTakeoverRiskConfiguration: optionalKey(
      AccountTakeoverRiskConfigurationType,
    ),
    RiskExceptionConfiguration: optionalKey(RiskExceptionConfigurationType),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RiskConfigurationType" }),
);

export type RiskConfigurationType = typeof RiskConfigurationType.Type;

export const DescribeRiskConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RiskConfiguration: RiskConfigurationType,
    }),
  );

export type DescribeRiskConfigurationResponse =
  typeof DescribeRiskConfigurationResponse.Type;

export const SetRiskConfigurationResponse = DescribeRiskConfigurationResponse;

export type SetRiskConfigurationResponse =
  typeof SetRiskConfigurationResponse.Type;
