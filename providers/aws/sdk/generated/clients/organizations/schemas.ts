// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMinCodePoints,
  isMinLength,
  isPattern,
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
  isPattern(new globalThis.RegExp("^h-[0-9a-z]{8,32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\u0020-\\u007E]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]{1,64}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^car-[a-z0-9]{8,32}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rt-[0-9a-z]{8,32}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^r-[0-9a-z]{4,32}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})|(^rt-[0-9a-zA-Z_]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(h-[0-9a-z]{8,32})$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:handshake\\/o-[a-z0-9]{10,32}\\/[a-z_]{1,32}\\/h-[0-9a-z]{8,32}$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:transfer\\/o-[a-z0-9]{10,32}\\/(billing)\\/(inbound|outbound)\\/rt-[0-9a-z]{8,32}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:root\\/o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws:organizations::\\d{12}:policy\\/o-[a-z0-9]{10,32}\\/[0-9a-z_]+\\/p-[0-9a-zA-Z_]{8,128}|arn:aws:organizations::aws:policy\\/[0-9a-z_]+\\/p-[0-9a-zA-Z_]{8,128})$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws:organizations::.+:.+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rp-[0-9a-zA-Z_]{4,128}$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:resourcepolicy\\/o-[a-z0-9]{10,32}\\/rp-[0-9a-zA-Z_]{4,128}$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AWSOrganizationsNotInUseException = AccessDeniedException;

export type AWSOrganizationsNotInUseException = {
  readonly Message?: typeof Schema_String.Type;
};

export const HandshakeNotFoundException = AccessDeniedException;

export type HandshakeNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ConcurrentModificationException = AccessDeniedException;

export type ConcurrentModificationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const HandshakeAlreadyInStateException = AccessDeniedException;

export type HandshakeAlreadyInStateException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidHandshakeTransitionException = AccessDeniedException;

export type InvalidHandshakeTransitionException = {
  readonly Message?: typeof Schema_String.Type;
};

export const MasterCannotLeaveOrganizationException = AccessDeniedException;

export type MasterCannotLeaveOrganizationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(Schema_String),
    Message: optionalKey(Schema_String),
  }),
);

export type TooManyRequestsException = {
  readonly Type?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const ServiceException = AccessDeniedException;

export type ServiceException = {
  readonly Message?: typeof Schema_String.Type;
};

export const PolicyChangesInProgressException = AccessDeniedException;

export type PolicyChangesInProgressException = {
  readonly Message?: typeof Schema_String.Type;
};

export const UnsupportedAPIEndpointException = AccessDeniedException;

export type UnsupportedAPIEndpointException = {
  readonly Message?: typeof Schema_String.Type;
};

export const PolicyNotFoundException = AccessDeniedException;

export type PolicyNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const TargetNotFoundException = AccessDeniedException;

export type TargetNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DuplicatePolicyAttachmentException = AccessDeniedException;

export type DuplicatePolicyAttachmentException = {
  readonly Message?: typeof Schema_String.Type;
};

export const PolicyTypeNotEnabledException = AccessDeniedException;

export type PolicyTypeNotEnabledException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccountNotFoundException = AccessDeniedException;

export type AccountNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccountAlreadyClosedException = AccessDeniedException;

export type AccountAlreadyClosedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const FinalizingOrganizationException = AccessDeniedException;

export type FinalizingOrganizationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AlreadyInOrganizationException = AccessDeniedException;

export type AlreadyInOrganizationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ParentNotFoundException = AccessDeniedException;

export type ParentNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DuplicateOrganizationalUnitException = AccessDeniedException;

export type DuplicateOrganizationalUnitException = {
  readonly Message?: typeof Schema_String.Type;
};

export const MalformedPolicyDocumentException = AccessDeniedException;

export type MalformedPolicyDocumentException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DuplicatePolicyException = AccessDeniedException;

export type DuplicatePolicyException = {
  readonly Message?: typeof Schema_String.Type;
};

export const PolicyTypeNotAvailableForOrganizationException =
  AccessDeniedException;

export type PolicyTypeNotAvailableForOrganizationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const OrganizationNotEmptyException = AccessDeniedException;

export type OrganizationNotEmptyException = {
  readonly Message?: typeof Schema_String.Type;
};

export const OrganizationalUnitNotFoundException = AccessDeniedException;

export type OrganizationalUnitNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const OrganizationalUnitNotEmptyException = AccessDeniedException;

export type OrganizationalUnitNotEmptyException = {
  readonly Message?: typeof Schema_String.Type;
};

export const PolicyInUseException = AccessDeniedException;

export type PolicyInUseException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourcePolicyNotFoundException = AccessDeniedException;

export type ResourcePolicyNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccountNotRegisteredException = AccessDeniedException;

export type AccountNotRegisteredException = {
  readonly Message?: typeof Schema_String.Type;
};

export const CreateAccountStatusNotFoundException = AccessDeniedException;

export type CreateAccountStatusNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const EffectivePolicyNotFoundException = AccessDeniedException;

export type EffectivePolicyNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResponsibilityTransferNotFoundException = AccessDeniedException;

export type ResponsibilityTransferNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const PolicyNotAttachedException = AccessDeniedException;

export type PolicyNotAttachedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const RootNotFoundException = AccessDeniedException;

export type RootNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const EnableAllFeaturesRequest = Unit;

export type EnableAllFeaturesRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const PolicyTypeAlreadyEnabledException = AccessDeniedException;

export type PolicyTypeAlreadyEnabledException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccountOwnerNotVerifiedException = AccessDeniedException;

export type AccountOwnerNotVerifiedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DuplicateHandshakeException = AccessDeniedException;

export type DuplicateHandshakeException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ChildNotFoundException = AccessDeniedException;

export type ChildNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DestinationParentNotFoundException = AccessDeniedException;

export type DestinationParentNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const SourceParentNotFoundException = AccessDeniedException;

export type SourceParentNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DuplicateAccountException = AccessDeniedException;

export type DuplicateAccountException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccountAlreadyRegisteredException = AccessDeniedException;

export type AccountAlreadyRegisteredException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResendOneTimePasscodeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PasscodesRemaining: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type ResendOneTimePasscodeResponse = {
  readonly PasscodesRemaining?: typeof Schema_Number.Type;
};

export const OneTimePasscodeResendCooldownException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
      NextPasscodeAvailableAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type OneTimePasscodeResendCooldownException = {
  readonly Message?: typeof Schema_String.Type;
  readonly NextPasscodeAvailableAt?: typeof Schema_Number.Type;
};

export const InvalidResponsibilityTransferTransitionException =
  AccessDeniedException;

export type InvalidResponsibilityTransferTransitionException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResponsibilityTransferAlreadyInStatusException =
  AccessDeniedException;

export type ResponsibilityTransferAlreadyInStatusException = {
  readonly Message?: typeof Schema_String.Type;
};

export const HandshakeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(34),
    schemaPattern.annotate({ identifier: "HandshakeId" }),
  ),
);

export type HandshakeId = typeof Schema_String.Type;

export const OneTimePasscode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(20),
    schemaPattern_2.annotate({ identifier: "OneTimePasscode" }),
  ),
);

export type OneTimePasscode = typeof Schema_String.Type;

export const InvalidInputExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INVALID_PARTY_TYPE_TARGET"),
      Literal("INVALID_SYNTAX_ORGANIZATION_ARN"),
      Literal("INVALID_SYNTAX_POLICY_ID"),
      Literal("INVALID_ENUM"),
      Literal("INVALID_ENUM_POLICY_TYPE"),
      Literal("INVALID_LIST_MEMBER"),
      Literal("MAX_LENGTH_EXCEEDED"),
      Literal("MAX_VALUE_EXCEEDED"),
      Literal("MIN_LENGTH_EXCEEDED"),
      Literal("MIN_VALUE_EXCEEDED"),
      Literal("IMMUTABLE_POLICY"),
      Literal("INVALID_PATTERN"),
      Literal("INVALID_PATTERN_TARGET_ID"),
      Literal("INPUT_REQUIRED"),
      Literal("INVALID_NEXT_TOKEN"),
      Literal("MAX_LIMIT_EXCEEDED_FILTER"),
      Literal("MOVING_ACCOUNT_BETWEEN_DIFFERENT_ROOTS"),
      Literal("INVALID_FULL_NAME_TARGET"),
      Literal("UNRECOGNIZED_SERVICE_PRINCIPAL"),
      Literal("INVALID_ROLE_NAME"),
      Literal("INVALID_SYSTEM_TAGS_PARAMETER"),
      Literal("DUPLICATE_TAG_KEY"),
      Literal("TARGET_NOT_SUPPORTED"),
      Literal("INVALID_EMAIL_ADDRESS_TARGET"),
      Literal("INVALID_RESOURCE_POLICY_JSON"),
      Literal("INVALID_PRINCIPAL"),
      Literal("UNSUPPORTED_ACTION_IN_RESOURCE_POLICY"),
      Literal("UNSUPPORTED_POLICY_TYPE_IN_RESOURCE_POLICY"),
      Literal("UNSUPPORTED_RESOURCE_IN_RESOURCE_POLICY"),
      Literal("NON_DETACHABLE_POLICY"),
      Literal("CALLER_REQUIRED_FIELD_MISSING"),
      Literal("UNSUPPORTED_ACTION_IN_RESPONSIBILITY_TRANSFER"),
      Literal("START_DATE_NOT_BEGINNING_OF_MONTH"),
      Literal("START_DATE_NOT_BEGINNING_OF_DAY"),
      Literal("START_DATE_TOO_EARLY"),
      Literal("START_DATE_TOO_LATE"),
      Literal("INVALID_START_DATE"),
      Literal("END_DATE_NOT_END_OF_MONTH"),
      Literal("END_DATE_TOO_EARLY"),
      Literal("END_DATE_TOO_LATE"),
      Literal("INVALID_END_DATE"),
    ]).annotate({ identifier: "InvalidInputExceptionReason" }),
);

export type InvalidInputExceptionReason =
  | "INVALID_PARTY_TYPE_TARGET"
  | "INVALID_SYNTAX_ORGANIZATION_ARN"
  | "INVALID_SYNTAX_POLICY_ID"
  | "INVALID_ENUM"
  | "INVALID_ENUM_POLICY_TYPE"
  | "INVALID_LIST_MEMBER"
  | "MAX_LENGTH_EXCEEDED"
  | "MAX_VALUE_EXCEEDED"
  | "MIN_LENGTH_EXCEEDED"
  | "MIN_VALUE_EXCEEDED"
  | "IMMUTABLE_POLICY"
  | "INVALID_PATTERN"
  | "INVALID_PATTERN_TARGET_ID"
  | "INPUT_REQUIRED"
  | "INVALID_NEXT_TOKEN"
  | "MAX_LIMIT_EXCEEDED_FILTER"
  | "MOVING_ACCOUNT_BETWEEN_DIFFERENT_ROOTS"
  | "INVALID_FULL_NAME_TARGET"
  | "UNRECOGNIZED_SERVICE_PRINCIPAL"
  | "INVALID_ROLE_NAME"
  | "INVALID_SYSTEM_TAGS_PARAMETER"
  | "DUPLICATE_TAG_KEY"
  | "TARGET_NOT_SUPPORTED"
  | "INVALID_EMAIL_ADDRESS_TARGET"
  | "INVALID_RESOURCE_POLICY_JSON"
  | "INVALID_PRINCIPAL"
  | "UNSUPPORTED_ACTION_IN_RESOURCE_POLICY"
  | "UNSUPPORTED_POLICY_TYPE_IN_RESOURCE_POLICY"
  | "UNSUPPORTED_RESOURCE_IN_RESOURCE_POLICY"
  | "NON_DETACHABLE_POLICY"
  | "CALLER_REQUIRED_FIELD_MISSING"
  | "UNSUPPORTED_ACTION_IN_RESPONSIBILITY_TRANSFER"
  | "START_DATE_NOT_BEGINNING_OF_MONTH"
  | "START_DATE_NOT_BEGINNING_OF_DAY"
  | "START_DATE_TOO_EARLY"
  | "START_DATE_TOO_LATE"
  | "INVALID_START_DATE"
  | "END_DATE_NOT_END_OF_MONTH"
  | "END_DATE_TOO_EARLY"
  | "END_DATE_TOO_LATE"
  | "INVALID_END_DATE";

export const AccessDeniedForDependencyExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("ACCESS_DENIED_DURING_CREATE_SERVICE_LINKED_ROLE").annotate({
      identifier: "AccessDeniedForDependencyExceptionReason",
    }),
  );

export type AccessDeniedForDependencyExceptionReason =
  "ACCESS_DENIED_DURING_CREATE_SERVICE_LINKED_ROLE";

export const ConstraintViolationExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ACCOUNT_NUMBER_LIMIT_EXCEEDED"),
      Literal("HANDSHAKE_RATE_LIMIT_EXCEEDED"),
      Literal("OU_NUMBER_LIMIT_EXCEEDED"),
      Literal("OU_DEPTH_LIMIT_EXCEEDED"),
      Literal("POLICY_NUMBER_LIMIT_EXCEEDED"),
      Literal("POLICY_CONTENT_LIMIT_EXCEEDED"),
      Literal("MAX_POLICY_TYPE_ATTACHMENT_LIMIT_EXCEEDED"),
      Literal("MIN_POLICY_TYPE_ATTACHMENT_LIMIT_EXCEEDED"),
      Literal("ACCOUNT_CANNOT_LEAVE_ORGANIZATION"),
      Literal("ACCOUNT_CANNOT_LEAVE_WITHOUT_EULA"),
      Literal("ACCOUNT_CANNOT_LEAVE_WITHOUT_PHONE_VERIFICATION"),
      Literal("MASTER_ACCOUNT_PAYMENT_INSTRUMENT_REQUIRED"),
      Literal("MEMBER_ACCOUNT_PAYMENT_INSTRUMENT_REQUIRED"),
      Literal("ACCOUNT_CREATION_RATE_LIMIT_EXCEEDED"),
      Literal("MASTER_ACCOUNT_ADDRESS_DOES_NOT_MATCH_MARKETPLACE"),
      Literal("MASTER_ACCOUNT_MISSING_CONTACT_INFO"),
      Literal("MASTER_ACCOUNT_NOT_GOVCLOUD_ENABLED"),
      Literal("ORGANIZATION_NOT_IN_ALL_FEATURES_MODE"),
      Literal("CREATE_ORGANIZATION_IN_BILLING_MODE_UNSUPPORTED_REGION"),
      Literal("EMAIL_VERIFICATION_CODE_EXPIRED"),
      Literal("WAIT_PERIOD_ACTIVE"),
      Literal("MAX_TAG_LIMIT_EXCEEDED"),
      Literal("TAG_POLICY_VIOLATION"),
      Literal("MAX_DELEGATED_ADMINISTRATORS_FOR_SERVICE_LIMIT_EXCEEDED"),
      Literal("CANNOT_REGISTER_MASTER_AS_DELEGATED_ADMINISTRATOR"),
      Literal("CANNOT_REMOVE_DELEGATED_ADMINISTRATOR_FROM_ORG"),
      Literal("DELEGATED_ADMINISTRATOR_EXISTS_FOR_THIS_SERVICE"),
      Literal("POLICY_TYPE_ENABLED_FOR_THIS_SERVICE"),
      Literal("MASTER_ACCOUNT_MISSING_BUSINESS_LICENSE"),
      Literal("CANNOT_CLOSE_MANAGEMENT_ACCOUNT"),
      Literal("CLOSE_ACCOUNT_QUOTA_EXCEEDED"),
      Literal("CLOSE_ACCOUNT_REQUESTS_LIMIT_EXCEEDED"),
      Literal("SERVICE_ACCESS_NOT_ENABLED"),
      Literal("INVALID_PAYMENT_INSTRUMENT"),
      Literal("ACCOUNT_CREATION_NOT_COMPLETE"),
      Literal("CANNOT_REGISTER_SUSPENDED_ACCOUNT_AS_DELEGATED_ADMINISTRATOR"),
      Literal("ALL_FEATURES_MIGRATION_ORGANIZATION_SIZE_LIMIT_EXCEEDED"),
      Literal("RESPONSIBILITY_TRANSFER_MAX_LEVEL_VIOLATION"),
      Literal("RESPONSIBILITY_TRANSFER_MAX_INBOUND_QUOTA_VIOLATION"),
      Literal("RESPONSIBILITY_TRANSFER_MAX_OUTBOUND_QUOTA_VIOLATION"),
      Literal("RESPONSIBILITY_TRANSFER_MAX_TRANSFERS_QUOTA_VIOLATION"),
      Literal("ACTIVE_RESPONSIBILITY_TRANSFER_PROCESS"),
      Literal("TRANSFER_RESPONSIBILITY_TARGET_DELETION_IN_PROGRESS"),
      Literal("TRANSFER_RESPONSIBILITY_SOURCE_DELETION_IN_PROGRESS"),
      Literal("UNSUPPORTED_PRICING"),
      Literal("UNMET_BILLING_PREREQUISITE"),
      Literal("ACCOUNT_NOT_ACTIVE_FOR_TRANSFER_RESPONSIBILITY"),
      Literal("TRANSFER_RESPONSIBILITY_UPDATE_NOT_ALLOWED"),
      Literal("ONE_TIME_PASSCODE_NOT_APPLICABLE"),
      Literal("ONE_TIME_PASSCODE_RESEND_LIMIT_EXCEEDED"),
      Literal("INVALID_RESOURCE_STATE"),
      Literal("ONE_TIME_PASSCODE_REQUIRED"),
      Literal("ONE_TIME_PASSCODE_INVALID"),
      Literal("ONE_TIME_PASSCODE_EXPIRED"),
      Literal("ONE_TIME_PASSCODE_ATTEMPTS_EXCEEDED"),
    ]).annotate({ identifier: "ConstraintViolationExceptionReason" }),
  );

export type ConstraintViolationExceptionReason =
  | "ACCOUNT_NUMBER_LIMIT_EXCEEDED"
  | "HANDSHAKE_RATE_LIMIT_EXCEEDED"
  | "OU_NUMBER_LIMIT_EXCEEDED"
  | "OU_DEPTH_LIMIT_EXCEEDED"
  | "POLICY_NUMBER_LIMIT_EXCEEDED"
  | "POLICY_CONTENT_LIMIT_EXCEEDED"
  | "MAX_POLICY_TYPE_ATTACHMENT_LIMIT_EXCEEDED"
  | "MIN_POLICY_TYPE_ATTACHMENT_LIMIT_EXCEEDED"
  | "ACCOUNT_CANNOT_LEAVE_ORGANIZATION"
  | "ACCOUNT_CANNOT_LEAVE_WITHOUT_EULA"
  | "ACCOUNT_CANNOT_LEAVE_WITHOUT_PHONE_VERIFICATION"
  | "MASTER_ACCOUNT_PAYMENT_INSTRUMENT_REQUIRED"
  | "MEMBER_ACCOUNT_PAYMENT_INSTRUMENT_REQUIRED"
  | "ACCOUNT_CREATION_RATE_LIMIT_EXCEEDED"
  | "MASTER_ACCOUNT_ADDRESS_DOES_NOT_MATCH_MARKETPLACE"
  | "MASTER_ACCOUNT_MISSING_CONTACT_INFO"
  | "MASTER_ACCOUNT_NOT_GOVCLOUD_ENABLED"
  | "ORGANIZATION_NOT_IN_ALL_FEATURES_MODE"
  | "CREATE_ORGANIZATION_IN_BILLING_MODE_UNSUPPORTED_REGION"
  | "EMAIL_VERIFICATION_CODE_EXPIRED"
  | "WAIT_PERIOD_ACTIVE"
  | "MAX_TAG_LIMIT_EXCEEDED"
  | "TAG_POLICY_VIOLATION"
  | "MAX_DELEGATED_ADMINISTRATORS_FOR_SERVICE_LIMIT_EXCEEDED"
  | "CANNOT_REGISTER_MASTER_AS_DELEGATED_ADMINISTRATOR"
  | "CANNOT_REMOVE_DELEGATED_ADMINISTRATOR_FROM_ORG"
  | "DELEGATED_ADMINISTRATOR_EXISTS_FOR_THIS_SERVICE"
  | "POLICY_TYPE_ENABLED_FOR_THIS_SERVICE"
  | "MASTER_ACCOUNT_MISSING_BUSINESS_LICENSE"
  | "CANNOT_CLOSE_MANAGEMENT_ACCOUNT"
  | "CLOSE_ACCOUNT_QUOTA_EXCEEDED"
  | "CLOSE_ACCOUNT_REQUESTS_LIMIT_EXCEEDED"
  | "SERVICE_ACCESS_NOT_ENABLED"
  | "INVALID_PAYMENT_INSTRUMENT"
  | "ACCOUNT_CREATION_NOT_COMPLETE"
  | "CANNOT_REGISTER_SUSPENDED_ACCOUNT_AS_DELEGATED_ADMINISTRATOR"
  | "ALL_FEATURES_MIGRATION_ORGANIZATION_SIZE_LIMIT_EXCEEDED"
  | "RESPONSIBILITY_TRANSFER_MAX_LEVEL_VIOLATION"
  | "RESPONSIBILITY_TRANSFER_MAX_INBOUND_QUOTA_VIOLATION"
  | "RESPONSIBILITY_TRANSFER_MAX_OUTBOUND_QUOTA_VIOLATION"
  | "RESPONSIBILITY_TRANSFER_MAX_TRANSFERS_QUOTA_VIOLATION"
  | "ACTIVE_RESPONSIBILITY_TRANSFER_PROCESS"
  | "TRANSFER_RESPONSIBILITY_TARGET_DELETION_IN_PROGRESS"
  | "TRANSFER_RESPONSIBILITY_SOURCE_DELETION_IN_PROGRESS"
  | "UNSUPPORTED_PRICING"
  | "UNMET_BILLING_PREREQUISITE"
  | "ACCOUNT_NOT_ACTIVE_FOR_TRANSFER_RESPONSIBILITY"
  | "TRANSFER_RESPONSIBILITY_UPDATE_NOT_ALLOWED"
  | "ONE_TIME_PASSCODE_NOT_APPLICABLE"
  | "ONE_TIME_PASSCODE_RESEND_LIMIT_EXCEEDED"
  | "INVALID_RESOURCE_STATE"
  | "ONE_TIME_PASSCODE_REQUIRED"
  | "ONE_TIME_PASSCODE_INVALID"
  | "ONE_TIME_PASSCODE_EXPIRED"
  | "ONE_TIME_PASSCODE_ATTEMPTS_EXCEEDED";

export const HandshakeConstraintViolationExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ACCOUNT_NUMBER_LIMIT_EXCEEDED"),
      Literal("HANDSHAKE_RATE_LIMIT_EXCEEDED"),
      Literal("ALREADY_IN_AN_ORGANIZATION"),
      Literal("ORGANIZATION_ALREADY_HAS_ALL_FEATURES"),
      Literal("ORGANIZATION_IS_ALREADY_PENDING_ALL_FEATURES_MIGRATION"),
      Literal("INVITE_DISABLED_DURING_ENABLE_ALL_FEATURES"),
      Literal("PAYMENT_INSTRUMENT_REQUIRED"),
      Literal("ORGANIZATION_FROM_DIFFERENT_SELLER_OF_RECORD"),
      Literal("ORGANIZATION_MEMBERSHIP_CHANGE_RATE_LIMIT_EXCEEDED"),
      Literal("MANAGEMENT_ACCOUNT_EMAIL_NOT_VERIFIED"),
      Literal("RESPONSIBILITY_TRANSFER_ALREADY_EXISTS"),
      Literal("SOURCE_AND_TARGET_CANNOT_MATCH"),
      Literal("UNUSED_PREPAYMENT_BALANCE"),
      Literal("LEGACY_PERMISSIONS_STILL_IN_USE"),
      Literal("PAST_DUE_INVOICE"),
      Literal("TARGET_ACCOUNT_VALIDATION_FAILURE"),
    ]).annotate({ identifier: "HandshakeConstraintViolationExceptionReason" }),
  );

export type HandshakeConstraintViolationExceptionReason =
  | "ACCOUNT_NUMBER_LIMIT_EXCEEDED"
  | "HANDSHAKE_RATE_LIMIT_EXCEEDED"
  | "ALREADY_IN_AN_ORGANIZATION"
  | "ORGANIZATION_ALREADY_HAS_ALL_FEATURES"
  | "ORGANIZATION_IS_ALREADY_PENDING_ALL_FEATURES_MIGRATION"
  | "INVITE_DISABLED_DURING_ENABLE_ALL_FEATURES"
  | "PAYMENT_INSTRUMENT_REQUIRED"
  | "ORGANIZATION_FROM_DIFFERENT_SELLER_OF_RECORD"
  | "ORGANIZATION_MEMBERSHIP_CHANGE_RATE_LIMIT_EXCEEDED"
  | "MANAGEMENT_ACCOUNT_EMAIL_NOT_VERIFIED"
  | "RESPONSIBILITY_TRANSFER_ALREADY_EXISTS"
  | "SOURCE_AND_TARGET_CANNOT_MATCH"
  | "UNUSED_PREPAYMENT_BALANCE"
  | "LEGACY_PERMISSIONS_STILL_IN_USE"
  | "PAST_DUE_INVOICE"
  | "TARGET_ACCOUNT_VALIDATION_FAILURE";

export const PolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(130),
    schemaPattern_3.annotate({ identifier: "PolicyId" }),
  ),
);

export type PolicyId = typeof Schema_String.Type;

export const PolicyTargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100),
    schemaPattern_4.annotate({ identifier: "PolicyTargetId" }),
  ),
);

export type PolicyTargetId = typeof Schema_String.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(12),
    schemaPattern_5.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema_String.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(6),
    isMaxCodePoints(64),
    schemaPattern_6.annotate({ identifier: "Email" }),
  ),
);

export type Email = typeof Schema_String.Type;

export const CreateAccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_7.annotate({ identifier: "CreateAccountName" }),
  ),
);

export type CreateAccountName = typeof Schema_String.Type;

export const RoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "RoleName" }),
  ),
);

export type RoleName = typeof Schema_String.Type;

export const IAMUserAccessToBilling = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALLOW"), Literal("DENY")]).annotate({
    identifier: "IAMUserAccessToBilling",
  }),
);

export type IAMUserAccessToBilling = "ALLOW" | "DENY";

export const OrganizationFeatureSet = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL"), Literal("CONSOLIDATED_BILLING")]).annotate({
    identifier: "OrganizationFeatureSet",
  }),
);

export type OrganizationFeatureSet = "ALL" | "CONSOLIDATED_BILLING";

export const ParentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100),
    schemaPattern_9.annotate({ identifier: "ParentId" }),
  ),
);

export type ParentId = typeof Schema_String.Type;

export const OrganizationalUnitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "OrganizationalUnitName" }),
  ),
);

export type OrganizationalUnitName = typeof Schema_String.Type;

export const PolicyContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_10.annotate({ identifier: "PolicyContent" }),
  ),
);

export type PolicyContent = typeof Schema_String.Type;

export const PolicyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_10.annotate({ identifier: "PolicyDescription" }),
  ),
);

export type PolicyDescription = typeof Schema_String.Type;

export const PolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "PolicyName" }),
  ),
);

export type PolicyName = typeof Schema_String.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SERVICE_CONTROL_POLICY"),
    Literal("RESOURCE_CONTROL_POLICY"),
    Literal("TAG_POLICY"),
    Literal("BACKUP_POLICY"),
    Literal("AISERVICES_OPT_OUT_POLICY"),
    Literal("CHATBOT_POLICY"),
    Literal("DECLARATIVE_POLICY_EC2"),
    Literal("SECURITYHUB_POLICY"),
    Literal("SECURITYHUB_CSPM_POLICY"),
    Literal("INSPECTOR_POLICY"),
    Literal("UPGRADE_ROLLOUT_POLICY"),
    Literal("BEDROCK_POLICY"),
    Literal("S3_POLICY"),
    Literal("NETWORK_SECURITY_DIRECTOR_POLICY"),
    Literal("GUARDDUTY_POLICY"),
  ]).annotate({ identifier: "PolicyType" }),
);

export type PolicyType =
  | "SERVICE_CONTROL_POLICY"
  | "RESOURCE_CONTROL_POLICY"
  | "TAG_POLICY"
  | "BACKUP_POLICY"
  | "AISERVICES_OPT_OUT_POLICY"
  | "CHATBOT_POLICY"
  | "DECLARATIVE_POLICY_EC2"
  | "SECURITYHUB_POLICY"
  | "SECURITYHUB_CSPM_POLICY"
  | "INSPECTOR_POLICY"
  | "UPGRADE_ROLLOUT_POLICY"
  | "BEDROCK_POLICY"
  | "S3_POLICY"
  | "NETWORK_SECURITY_DIRECTOR_POLICY"
  | "GUARDDUTY_POLICY";

export const OrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(68),
    schemaPattern_11.annotate({ identifier: "OrganizationalUnitId" }),
  ),
);

export type OrganizationalUnitId = typeof Schema_String.Type;

export const ServicePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "ServicePrincipal" }),
  ),
);

export type ServicePrincipal = typeof Schema_String.Type;

export const CreateAccountRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(36),
    schemaPattern_13.annotate({ identifier: "CreateAccountRequestId" }),
  ),
);

export type CreateAccountRequestId = typeof Schema_String.Type;

export const EffectivePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TAG_POLICY"),
    Literal("BACKUP_POLICY"),
    Literal("AISERVICES_OPT_OUT_POLICY"),
    Literal("CHATBOT_POLICY"),
    Literal("DECLARATIVE_POLICY_EC2"),
    Literal("SECURITYHUB_POLICY"),
    Literal("SECURITYHUB_CSPM_POLICY"),
    Literal("INSPECTOR_POLICY"),
    Literal("UPGRADE_ROLLOUT_POLICY"),
    Literal("BEDROCK_POLICY"),
    Literal("S3_POLICY"),
    Literal("NETWORK_SECURITY_DIRECTOR_POLICY"),
    Literal("GUARDDUTY_POLICY"),
  ]).annotate({ identifier: "EffectivePolicyType" }),
);

export type EffectivePolicyType =
  | "TAG_POLICY"
  | "BACKUP_POLICY"
  | "AISERVICES_OPT_OUT_POLICY"
  | "CHATBOT_POLICY"
  | "DECLARATIVE_POLICY_EC2"
  | "SECURITYHUB_POLICY"
  | "SECURITYHUB_CSPM_POLICY"
  | "INSPECTOR_POLICY"
  | "UPGRADE_ROLLOUT_POLICY"
  | "BEDROCK_POLICY"
  | "S3_POLICY"
  | "NETWORK_SECURITY_DIRECTOR_POLICY"
  | "GUARDDUTY_POLICY";

export const ResponsibilityTransferId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_14.annotate({ identifier: "ResponsibilityTransferId" }),
  ),
);

export type ResponsibilityTransferId = typeof Schema_String.Type;

export const RootId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(34),
    schemaPattern_15.annotate({ identifier: "RootId" }),
  ),
);

export type RootId = typeof Schema_String.Type;

export const HandshakeNotes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "HandshakeNotes" }),
  ),
);

export type HandshakeNotes = typeof Schema_String.Type;

export const ResponsibilityTransferType = /* @__PURE__ */ initializeSchema(() =>
  Literal("BILLING").annotate({ identifier: "ResponsibilityTransferType" }),
);

export type ResponsibilityTransferType = "BILLING";

export const ResponsibilityTransferName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "ResponsibilityTransferName" }),
  ),
);

export type ResponsibilityTransferName = typeof Schema_String.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100000),
    schemaPattern_10.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const ChildType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCOUNT"), Literal("ORGANIZATIONAL_UNIT")]).annotate({
    identifier: "ChildType",
  }),
);

export type ChildType = "ACCOUNT" | "ORGANIZATIONAL_UNIT";

export const CreateAccountState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "CreateAccountState" }),
);

export type CreateAccountState = "IN_PROGRESS" | "SUCCEEDED" | "FAILED";

export const Path = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_17.annotate({ identifier: "Path" })),
);

export type Path = typeof Schema_String.Type;

export const ChildId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100),
    schemaPattern_18.annotate({ identifier: "ChildId" }),
  ),
);

export type ChildId = typeof Schema_String.Type;

export const TaggableResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(130),
    schemaPattern_19.annotate({ identifier: "TaggableResourceId" }),
  ),
);

export type TaggableResourceId = typeof Schema_String.Type;

export const ResourcePolicyContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(40000),
    schemaPattern_10.annotate({ identifier: "ResourcePolicyContent" }),
  ),
);

export type ResourcePolicyContent = typeof Schema_String.Type;

export const OneTimePasscodeResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(34),
    schemaPattern_20.annotate({ identifier: "OneTimePasscodeResourceId" }),
  ),
);

export type OneTimePasscodeResourceId = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_21.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const HandshakeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_22.annotate({ identifier: "HandshakeArn" }),
  ),
);

export type HandshakeArn = typeof Schema_String.Type;

export const HandshakeState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUESTED"),
    Literal("OPEN"),
    Literal("CANCELED"),
    Literal("ACCEPTED"),
    Literal("DECLINED"),
    Literal("EXPIRED"),
  ]).annotate({ identifier: "HandshakeState" }),
);

export type HandshakeState =
  | "REQUESTED"
  | "OPEN"
  | "CANCELED"
  | "ACCEPTED"
  | "DECLINED"
  | "EXPIRED";

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INVITE"),
    Literal("ENABLE_ALL_FEATURES"),
    Literal("APPROVE_ALL_FEATURES"),
    Literal("ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE"),
    Literal("TRANSFER_RESPONSIBILITY"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType =
  | "INVITE"
  | "ENABLE_ALL_FEATURES"
  | "APPROVE_ALL_FEATURES"
  | "ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE"
  | "TRANSFER_RESPONSIBILITY";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_21.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const CreateAccountFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCOUNT_LIMIT_EXCEEDED"),
    Literal("EMAIL_ALREADY_EXISTS"),
    Literal("INVALID_ADDRESS"),
    Literal("INVALID_EMAIL"),
    Literal("CONCURRENT_ACCOUNT_MODIFICATION"),
    Literal("INTERNAL_FAILURE"),
    Literal("GOVCLOUD_ACCOUNT_ALREADY_EXISTS"),
    Literal("MISSING_BUSINESS_VALIDATION"),
    Literal("FAILED_BUSINESS_VALIDATION"),
    Literal("PENDING_BUSINESS_VALIDATION"),
    Literal("INVALID_IDENTITY_FOR_BUSINESS_VALIDATION"),
    Literal("UNKNOWN_BUSINESS_VALIDATION"),
    Literal("MISSING_PAYMENT_INSTRUMENT"),
    Literal("INVALID_PAYMENT_INSTRUMENT"),
    Literal("UPDATE_EXISTING_RESOURCE_POLICY_WITH_TAGS_NOT_SUPPORTED"),
  ]).annotate({ identifier: "CreateAccountFailureReason" }),
);

export type CreateAccountFailureReason =
  | "ACCOUNT_LIMIT_EXCEEDED"
  | "EMAIL_ALREADY_EXISTS"
  | "INVALID_ADDRESS"
  | "INVALID_EMAIL"
  | "CONCURRENT_ACCOUNT_MODIFICATION"
  | "INTERNAL_FAILURE"
  | "GOVCLOUD_ACCOUNT_ALREADY_EXISTS"
  | "MISSING_BUSINESS_VALIDATION"
  | "FAILED_BUSINESS_VALIDATION"
  | "PENDING_BUSINESS_VALIDATION"
  | "INVALID_IDENTITY_FOR_BUSINESS_VALIDATION"
  | "UNKNOWN_BUSINESS_VALIDATION"
  | "MISSING_PAYMENT_INSTRUMENT"
  | "INVALID_PAYMENT_INSTRUMENT"
  | "UPDATE_EXISTING_RESOURCE_POLICY_WITH_TAGS_NOT_SUPPORTED";

export const OrganizationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_23.annotate({ identifier: "OrganizationId" }),
  ),
);

export type OrganizationId = typeof Schema_String.Type;

export const OrganizationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_24.annotate({ identifier: "OrganizationArn" }),
  ),
);

export type OrganizationArn = typeof Schema_String.Type;

export const AccountArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_25.annotate({ identifier: "AccountArn" })),
);

export type AccountArn = typeof Schema_String.Type;

export const OrganizationalUnitArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_26.annotate({ identifier: "OrganizationalUnitArn" }),
  ),
);

export type OrganizationalUnitArn = typeof Schema_String.Type;

export const AccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "AccountName" }),
  ),
);

export type AccountName = typeof Schema_String.Type;

export const AccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("SUSPENDED"),
    Literal("PENDING_CLOSURE"),
  ]).annotate({ identifier: "AccountStatus" }),
);

export type AccountStatus = "ACTIVE" | "SUSPENDED" | "PENDING_CLOSURE";

export const AccountState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_ACTIVATION"),
    Literal("ACTIVE"),
    Literal("SUSPENDED"),
    Literal("PENDING_CLOSURE"),
    Literal("CLOSED"),
  ]).annotate({ identifier: "AccountState" }),
);

export type AccountState =
  | "PENDING_ACTIVATION"
  | "ACTIVE"
  | "SUSPENDED"
  | "PENDING_CLOSURE"
  | "CLOSED";

export const AccountJoinedMethod = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INVITED"), Literal("CREATED")]).annotate({
    identifier: "AccountJoinedMethod",
  }),
);

export type AccountJoinedMethod = "INVITED" | "CREATED";

export const ResponsibilityTransferArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_27.annotate({ identifier: "ResponsibilityTransferArn" }),
  ),
);

export type ResponsibilityTransferArn = typeof Schema_String.Type;

export const ResponsibilityTransferStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("REQUESTED"),
      Literal("DECLINED"),
      Literal("CANCELED"),
      Literal("EXPIRED"),
      Literal("ACCEPTED"),
      Literal("WITHDRAWN"),
    ]).annotate({ identifier: "ResponsibilityTransferStatus" }),
);

export type ResponsibilityTransferStatus =
  | "REQUESTED"
  | "DECLINED"
  | "CANCELED"
  | "EXPIRED"
  | "ACCEPTED"
  | "WITHDRAWN";

export const RootArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_28.annotate({ identifier: "RootArn" })),
);

export type RootArn = typeof Schema_String.Type;

export const RootName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "RootName" }),
  ),
);

export type RootName = typeof Schema_String.Type;

export const HandshakePartyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_10.annotate({ identifier: "HandshakePartyId" }),
  ),
);

export type HandshakePartyId = typeof Schema_String.Type;

export const HandshakePartyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCOUNT"),
    Literal("ORGANIZATION"),
    Literal("EMAIL"),
  ]).annotate({ identifier: "HandshakePartyType" }),
);

export type HandshakePartyType = "ACCOUNT" | "ORGANIZATION" | "EMAIL";

export const ParentType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ROOT"), Literal("ORGANIZATIONAL_UNIT")]).annotate({
    identifier: "ParentType",
  }),
);

export type ParentType = "ROOT" | "ORGANIZATIONAL_UNIT";

export const PolicyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_29.annotate({ identifier: "PolicyArn" })),
);

export type PolicyArn = typeof Schema_String.Type;

export const GenericArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_30.annotate({ identifier: "GenericArn" })),
);

export type GenericArn = typeof Schema_String.Type;

export const TargetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TargetName" }),
  ),
);

export type TargetName = typeof Schema_String.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCOUNT"),
    Literal("ORGANIZATIONAL_UNIT"),
    Literal("ROOT"),
  ]).annotate({ identifier: "TargetType" }),
);

export type TargetType = "ACCOUNT" | "ORGANIZATIONAL_UNIT" | "ROOT";

export const HandshakeResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCOUNT"),
    Literal("ORGANIZATION"),
    Literal("ORGANIZATION_FEATURE_SET"),
    Literal("EMAIL"),
    Literal("MASTER_EMAIL"),
    Literal("MASTER_NAME"),
    Literal("NOTES"),
    Literal("PARENT_HANDSHAKE"),
    Literal("RESPONSIBILITY_TRANSFER"),
    Literal("TRANSFER_START_TIMESTAMP"),
    Literal("TRANSFER_TYPE"),
    Literal("MANAGEMENT_ACCOUNT"),
    Literal("MANAGEMENT_EMAIL"),
    Literal("MANAGEMENT_NAME"),
    Literal("VERIFICATION_METHOD"),
  ]).annotate({ identifier: "HandshakeResourceType" }),
);

export type HandshakeResourceType =
  | "ACCOUNT"
  | "ORGANIZATION"
  | "ORGANIZATION_FEATURE_SET"
  | "EMAIL"
  | "MASTER_EMAIL"
  | "MASTER_NAME"
  | "NOTES"
  | "PARENT_HANDSHAKE"
  | "RESPONSIBILITY_TRANSFER"
  | "TRANSFER_START_TIMESTAMP"
  | "TRANSFER_TYPE"
  | "MANAGEMENT_ACCOUNT"
  | "MANAGEMENT_EMAIL"
  | "MANAGEMENT_NAME"
  | "VERIFICATION_METHOD";

export const PolicyTypeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLED"),
    Literal("PENDING_ENABLE"),
    Literal("PENDING_DISABLE"),
  ]).annotate({ identifier: "PolicyTypeStatus" }),
);

export type PolicyTypeStatus = "ENABLED" | "PENDING_ENABLE" | "PENDING_DISABLE";

export const ResourcePolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(131),
    schemaPattern_31.annotate({ identifier: "ResourcePolicyId" }),
  ),
);

export type ResourcePolicyId = typeof Schema_String.Type;

export const ResourcePolicyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_32.annotate({ identifier: "ResourcePolicyArn" }),
  ),
);

export type ResourcePolicyArn = typeof Schema_String.Type;

export const CancelHandshakeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HandshakeId: HandshakeId,
  }),
);

export type CancelHandshakeRequest = {
  readonly HandshakeId: HandshakeId;
};

export const DeclineHandshakeRequest = CancelHandshakeRequest;

export type DeclineHandshakeRequest = {
  readonly HandshakeId: HandshakeId;
};

export const DescribeHandshakeRequest = CancelHandshakeRequest;

export type DescribeHandshakeRequest = {
  readonly HandshakeId: HandshakeId;
};

export const AcceptHandshakeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HandshakeId: HandshakeId,
    OneTimePasscode: optionalKey(OneTimePasscode),
  }),
);

export type AcceptHandshakeRequest = {
  readonly HandshakeId: HandshakeId;
  readonly OneTimePasscode?: OneTimePasscode;
};

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    Reason: optionalKey(InvalidInputExceptionReason),
  }),
);

export type InvalidInputException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: InvalidInputExceptionReason;
};

export const AccessDeniedForDependencyException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
      Reason: optionalKey(AccessDeniedForDependencyExceptionReason),
    }),
  );

export type AccessDeniedForDependencyException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: AccessDeniedForDependencyExceptionReason;
};

export const ConstraintViolationException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
      Reason: optionalKey(ConstraintViolationExceptionReason),
    }),
);

export type ConstraintViolationException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: ConstraintViolationExceptionReason;
};

export const HandshakeConstraintViolationException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
      Reason: optionalKey(HandshakeConstraintViolationExceptionReason),
    }),
  );

export type HandshakeConstraintViolationException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: HandshakeConstraintViolationExceptionReason;
};

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyId: PolicyId,
  }),
);

export type DeletePolicyRequest = {
  readonly PolicyId: PolicyId;
};

export const DescribePolicyRequest = DeletePolicyRequest;

export type DescribePolicyRequest = {
  readonly PolicyId: PolicyId;
};

export const EffectivePolicyValidationError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ErrorCode: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
      PathToError: optionalKey(Schema_String),
      ContributingPolicies: optionalKey(Schema_Array(PolicyId)),
    }).annotate({ identifier: "EffectivePolicyValidationError" }),
);

export type EffectivePolicyValidationError = {
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly PathToError?: typeof Schema_String.Type;
  readonly ContributingPolicies?: ReadonlyArray<PolicyId>;
};

export const AttachPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyId: PolicyId,
    TargetId: PolicyTargetId,
  }),
);

export type AttachPolicyRequest = {
  readonly PolicyId: PolicyId;
  readonly TargetId: PolicyTargetId;
};

export const DetachPolicyRequest = AttachPolicyRequest;

export type DetachPolicyRequest = {
  readonly PolicyId: PolicyId;
  readonly TargetId: PolicyTargetId;
};

export const CloseAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
  }),
);

export type CloseAccountRequest = {
  readonly AccountId: AccountId;
};

export const DescribeAccountRequest = CloseAccountRequest;

export type DescribeAccountRequest = {
  readonly AccountId: AccountId;
};

export const RemoveAccountFromOrganizationRequest = CloseAccountRequest;

export type RemoveAccountFromOrganizationRequest = {
  readonly AccountId: AccountId;
};

export const TransferParticipant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManagementAccountId: optionalKey(AccountId),
    ManagementAccountEmail: optionalKey(Email),
  }).annotate({ identifier: "TransferParticipant" }),
);

export type TransferParticipant = {
  readonly ManagementAccountId?: AccountId;
  readonly ManagementAccountEmail?: Email;
};

export const CreateOrganizationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FeatureSet: optionalKey(OrganizationFeatureSet),
  }),
);

export type CreateOrganizationRequest = {
  readonly FeatureSet?: OrganizationFeatureSet;
};

export const MoveAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
    SourceParentId: ParentId,
    DestinationParentId: ParentId,
  }),
);

export type MoveAccountRequest = {
  readonly AccountId: AccountId;
  readonly SourceParentId: ParentId;
  readonly DestinationParentId: ParentId;
};

export const UpdatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyId: PolicyId,
    Name: optionalKey(PolicyName),
    Description: optionalKey(PolicyDescription),
    Content: optionalKey(PolicyContent),
  }),
);

export type UpdatePolicyRequest = {
  readonly PolicyId: PolicyId;
  readonly Name?: PolicyName;
  readonly Description?: PolicyDescription;
  readonly Content?: PolicyContent;
};

export const DeleteOrganizationalUnitRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OrganizationalUnitId: OrganizationalUnitId,
    }),
);

export type DeleteOrganizationalUnitRequest = {
  readonly OrganizationalUnitId: OrganizationalUnitId;
};

export const DescribeOrganizationalUnitRequest =
  DeleteOrganizationalUnitRequest;

export type DescribeOrganizationalUnitRequest = {
  readonly OrganizationalUnitId: OrganizationalUnitId;
};

export const UpdateOrganizationalUnitRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OrganizationalUnitId: OrganizationalUnitId,
      Name: optionalKey(OrganizationalUnitName),
    }),
);

export type UpdateOrganizationalUnitRequest = {
  readonly OrganizationalUnitId: OrganizationalUnitId;
  readonly Name?: OrganizationalUnitName;
};

export const DeregisterDelegatedAdministratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
      ServicePrincipal: ServicePrincipal,
    }),
  );

export type DeregisterDelegatedAdministratorRequest = {
  readonly AccountId: AccountId;
  readonly ServicePrincipal: ServicePrincipal;
};

export const DisableAWSServiceAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServicePrincipal: ServicePrincipal,
    }),
);

export type DisableAWSServiceAccessRequest = {
  readonly ServicePrincipal: ServicePrincipal;
};

export const EnableAWSServiceAccessRequest = DisableAWSServiceAccessRequest;

export type EnableAWSServiceAccessRequest = {
  readonly ServicePrincipal: ServicePrincipal;
};

export const RegisterDelegatedAdministratorRequest =
  DeregisterDelegatedAdministratorRequest;

export type RegisterDelegatedAdministratorRequest = {
  readonly AccountId: AccountId;
  readonly ServicePrincipal: ServicePrincipal;
};

export const EnabledServicePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServicePrincipal: optionalKey(ServicePrincipal),
    DateEnabled: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EnabledServicePrincipal" }),
);

export type EnabledServicePrincipal = {
  readonly ServicePrincipal?: ServicePrincipal;
  readonly DateEnabled?: typeof Schema_Number.Type;
};

export const DelegatedService = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServicePrincipal: optionalKey(ServicePrincipal),
    DelegationEnabledDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DelegatedService" }),
);

export type DelegatedService = {
  readonly ServicePrincipal?: ServicePrincipal;
  readonly DelegationEnabledDate?: typeof Schema_Number.Type;
};

export const DescribeCreateAccountStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreateAccountRequestId: CreateAccountRequestId,
    }),
  );

export type DescribeCreateAccountStatusRequest = {
  readonly CreateAccountRequestId: CreateAccountRequestId;
};

export const DescribeEffectivePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyType: EffectivePolicyType,
      TargetId: optionalKey(PolicyTargetId),
    }),
);

export type DescribeEffectivePolicyRequest = {
  readonly PolicyType: EffectivePolicyType;
  readonly TargetId?: PolicyTargetId;
};

export const EffectivePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyContent: optionalKey(PolicyContent),
    LastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TargetId: optionalKey(PolicyTargetId),
    PolicyType: optionalKey(EffectivePolicyType),
  }).annotate({ identifier: "EffectivePolicy" }),
);

export type EffectivePolicy = {
  readonly PolicyContent?: PolicyContent;
  readonly LastUpdatedTimestamp?: typeof Schema_Number.Type;
  readonly TargetId?: PolicyTargetId;
  readonly PolicyType?: EffectivePolicyType;
};

export const DescribeResponsibilityTransferRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: ResponsibilityTransferId,
    }),
  );

export type DescribeResponsibilityTransferRequest = {
  readonly Id: ResponsibilityTransferId;
};

export const TerminateResponsibilityTransferRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: ResponsibilityTransferId,
      EndTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type TerminateResponsibilityTransferRequest = {
  readonly Id: ResponsibilityTransferId;
  readonly EndTimestamp?: typeof Schema_Number.Type;
};

export const DisablePolicyTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RootId: RootId,
    PolicyType: PolicyType,
  }),
);

export type DisablePolicyTypeRequest = {
  readonly RootId: RootId;
  readonly PolicyType: PolicyType;
};

export const EnablePolicyTypeRequest = DisablePolicyTypeRequest;

export type EnablePolicyTypeRequest = {
  readonly RootId: RootId;
  readonly PolicyType: PolicyType;
};

export const UpdateResponsibilityTransferRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: ResponsibilityTransferId,
      Name: ResponsibilityTransferName,
    }),
  );

export type UpdateResponsibilityTransferRequest = {
  readonly Id: ResponsibilityTransferId;
  readonly Name: ResponsibilityTransferName;
};

export const ListAWSServiceAccessForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListAWSServiceAccessForOrganizationRequest = {
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListAccountsRequest = ListAWSServiceAccessForOrganizationRequest;

export type ListAccountsRequest = {
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListAccountsForParentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParentId: ParentId,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListAccountsForParentRequest = {
  readonly ParentId: ParentId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListAccountsWithInvalidEffectivePolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyType: EffectivePolicyType,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListAccountsWithInvalidEffectivePolicyRequest = {
  readonly PolicyType: EffectivePolicyType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListDelegatedAdministratorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServicePrincipal: optionalKey(ServicePrincipal),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListDelegatedAdministratorsRequest = {
  readonly ServicePrincipal?: ServicePrincipal;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListDelegatedServicesForAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListDelegatedServicesForAccountRequest = {
  readonly AccountId: AccountId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListEffectivePolicyValidationErrorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
      PolicyType: EffectivePolicyType,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListEffectivePolicyValidationErrorsRequest = {
  readonly AccountId: AccountId;
  readonly PolicyType: EffectivePolicyType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListInboundResponsibilityTransfersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: ResponsibilityTransferType,
      Id: optionalKey(ResponsibilityTransferId),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListInboundResponsibilityTransfersRequest = {
  readonly Type: ResponsibilityTransferType;
  readonly Id?: ResponsibilityTransferId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListOrganizationalUnitsForParentRequest =
  ListAccountsForParentRequest;

export type ListOrganizationalUnitsForParentRequest = {
  readonly ParentId: ParentId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListOutboundResponsibilityTransfersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: ResponsibilityTransferType,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListOutboundResponsibilityTransfersRequest = {
  readonly Type: ResponsibilityTransferType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filter: PolicyType,
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type ListPoliciesRequest = {
  readonly Filter: PolicyType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListPoliciesForTargetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TargetId: PolicyTargetId,
      Filter: PolicyType,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListPoliciesForTargetRequest = {
  readonly TargetId: PolicyTargetId;
  readonly Filter: PolicyType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListRootsRequest = ListAWSServiceAccessForOrganizationRequest;

export type ListRootsRequest = {
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListTargetsForPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyId: PolicyId,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListTargetsForPolicyRequest = {
  readonly PolicyId: PolicyId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListChildrenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParentId: ParentId,
    ChildType: ChildType,
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type ListChildrenRequest = {
  readonly ParentId: ParentId;
  readonly ChildType: ChildType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListCreateAccountStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      States: optionalKey(Schema_Array(CreateAccountState)),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListCreateAccountStatusRequest = {
  readonly States?: ReadonlyArray<CreateAccountState>;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListParentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChildId: ChildId,
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type ListParentsRequest = {
  readonly ChildId: ChildId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const Child = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ChildId),
    Type: optionalKey(ChildType),
  }).annotate({ identifier: "Child" }),
);

export type Child = {
  readonly Id?: ChildId;
  readonly Type?: ChildType;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: TaggableResourceId,
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceId: TaggableResourceId;
  readonly NextToken?: NextToken;
};

export const ResendOneTimePasscodeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceId: OneTimePasscodeResourceId,
    }),
);

export type ResendOneTimePasscodeRequest = {
  readonly ResourceId: OneTimePasscodeResourceId;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: TaggableResourceId,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceId: TaggableResourceId;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const HandshakeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionType: optionalKey(ActionType),
    ParentHandshakeId: optionalKey(HandshakeId),
  }).annotate({ identifier: "HandshakeFilter" }),
);

export type HandshakeFilter = {
  readonly ActionType?: ActionType;
  readonly ParentHandshakeId?: HandshakeId;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const CreateAccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(CreateAccountRequestId),
    AccountName: optionalKey(CreateAccountName),
    State: optionalKey(CreateAccountState),
    RequestedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AccountId: optionalKey(AccountId),
    GovCloudAccountId: optionalKey(AccountId),
    FailureReason: optionalKey(CreateAccountFailureReason),
  }).annotate({ identifier: "CreateAccountStatus" }),
);

export type CreateAccountStatus = {
  readonly Id?: CreateAccountRequestId;
  readonly AccountName?: CreateAccountName;
  readonly State?: CreateAccountState;
  readonly RequestedTimestamp?: typeof Schema_Number.Type;
  readonly CompletedTimestamp?: typeof Schema_Number.Type;
  readonly AccountId?: AccountId;
  readonly GovCloudAccountId?: AccountId;
  readonly FailureReason?: CreateAccountFailureReason;
};

export const OrganizationalUnit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(OrganizationalUnitId),
    Arn: optionalKey(OrganizationalUnitArn),
    Name: optionalKey(OrganizationalUnitName),
    Path: optionalKey(Path),
  }).annotate({ identifier: "OrganizationalUnit" }),
);

export type OrganizationalUnit = {
  readonly Id?: OrganizationalUnitId;
  readonly Arn?: OrganizationalUnitArn;
  readonly Name?: OrganizationalUnitName;
  readonly Path?: Path;
};

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(AccountId),
    Arn: optionalKey(AccountArn),
    Email: optionalKey(Email),
    Name: optionalKey(AccountName),
    Status: optionalKey(AccountStatus),
    State: optionalKey(AccountState),
    Paths: optionalKey(Schema_Array(Path)),
    JoinedMethod: optionalKey(AccountJoinedMethod),
    JoinedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Account" }),
);

export type Account = {
  readonly Id?: AccountId;
  readonly Arn?: AccountArn;
  readonly Email?: Email;
  readonly Name?: AccountName;
  readonly Status?: AccountStatus;
  readonly State?: AccountState;
  readonly Paths?: ReadonlyArray<Path>;
  readonly JoinedMethod?: AccountJoinedMethod;
  readonly JoinedTimestamp?: typeof Schema_Number.Type;
};

export const DelegatedAdministrator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(AccountId),
    Arn: optionalKey(AccountArn),
    Email: optionalKey(Email),
    Name: optionalKey(AccountName),
    Status: optionalKey(AccountStatus),
    State: optionalKey(AccountState),
    JoinedMethod: optionalKey(AccountJoinedMethod),
    JoinedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DelegationEnabledDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DelegatedAdministrator" }),
);

export type DelegatedAdministrator = {
  readonly Id?: AccountId;
  readonly Arn?: AccountArn;
  readonly Email?: Email;
  readonly Name?: AccountName;
  readonly Status?: AccountStatus;
  readonly State?: AccountState;
  readonly JoinedMethod?: AccountJoinedMethod;
  readonly JoinedTimestamp?: typeof Schema_Number.Type;
  readonly DelegationEnabledDate?: typeof Schema_Number.Type;
};

export const HandshakeParty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: HandshakePartyId,
    Type: HandshakePartyType,
  }).annotate({ identifier: "HandshakeParty" }),
);

export type HandshakeParty = {
  readonly Id: HandshakePartyId;
  readonly Type: HandshakePartyType;
};

export const Parent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ParentId),
    Type: optionalKey(ParentType),
  }).annotate({ identifier: "Parent" }),
);

export type Parent = {
  readonly Id?: ParentId;
  readonly Type?: ParentType;
};

export const PolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(PolicyId),
    Arn: optionalKey(PolicyArn),
    Name: optionalKey(PolicyName),
    Description: optionalKey(PolicyDescription),
    Type: optionalKey(PolicyType),
    AwsManaged: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "PolicySummary" }),
);

export type PolicySummary = {
  readonly Id?: PolicyId;
  readonly Arn?: PolicyArn;
  readonly Name?: PolicyName;
  readonly Description?: PolicyDescription;
  readonly Type?: PolicyType;
  readonly AwsManaged?: typeof Schema_Boolean.Type;
};

export const PolicyTargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetId: optionalKey(PolicyTargetId),
    Arn: optionalKey(GenericArn),
    Name: optionalKey(TargetName),
    Type: optionalKey(TargetType),
  }).annotate({ identifier: "PolicyTargetSummary" }),
);

export type PolicyTargetSummary = {
  readonly TargetId?: PolicyTargetId;
  readonly Arn?: GenericArn;
  readonly Name?: TargetName;
  readonly Type?: TargetType;
};

export const HandshakeResource: Codec<HandshakeResource> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: optionalKey(Schema_String.annotate({ format: "password" })),
      Type: optionalKey(HandshakeResourceType),
      Resources: optionalKey(
        Schema_Array(
          suspend((): Codec<HandshakeResource> => HandshakeResource),
        ),
      ),
    }).annotate({ identifier: "HandshakeResource" }),
  );

export type HandshakeResource = {
  readonly Value?: typeof Schema_String.Type;
  readonly Type?: HandshakeResourceType;
  readonly Resources?: ReadonlyArray<HandshakeResource>;
};

export const PolicyTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(PolicyType),
    Status: optionalKey(PolicyTypeStatus),
  }).annotate({ identifier: "PolicyTypeSummary" }),
);

export type PolicyTypeSummary = {
  readonly Type?: PolicyType;
  readonly Status?: PolicyTypeStatus;
};

export const ResourcePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourcePolicyId),
    Arn: optionalKey(ResourcePolicyArn),
  }).annotate({ identifier: "ResourcePolicySummary" }),
);

export type ResourcePolicySummary = {
  readonly Id?: ResourcePolicyId;
  readonly Arn?: ResourcePolicyArn;
};

export const ListEffectivePolicyValidationErrorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: optionalKey(AccountId),
      PolicyType: optionalKey(EffectivePolicyType),
      Path: optionalKey(Path),
      EvaluationTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NextToken: optionalKey(NextToken),
      EffectivePolicyValidationErrors: optionalKey(
        Schema_Array(EffectivePolicyValidationError),
      ),
    }),
  );

export type ListEffectivePolicyValidationErrorsResponse = {
  readonly AccountId?: AccountId;
  readonly PolicyType?: EffectivePolicyType;
  readonly Path?: Path;
  readonly EvaluationTimestamp?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly EffectivePolicyValidationErrors?: ReadonlyArray<EffectivePolicyValidationError>;
};

export const ResponsibilityTransfer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(ResponsibilityTransferArn),
    Name: optionalKey(ResponsibilityTransferName),
    Id: optionalKey(ResponsibilityTransferId),
    Type: optionalKey(ResponsibilityTransferType),
    Status: optionalKey(ResponsibilityTransferStatus),
    Source: optionalKey(TransferParticipant),
    Target: optionalKey(TransferParticipant),
    StartTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActiveHandshakeId: optionalKey(HandshakeId),
  }).annotate({ identifier: "ResponsibilityTransfer" }),
);

export type ResponsibilityTransfer = {
  readonly Arn?: ResponsibilityTransferArn;
  readonly Name?: ResponsibilityTransferName;
  readonly Id?: ResponsibilityTransferId;
  readonly Type?: ResponsibilityTransferType;
  readonly Status?: ResponsibilityTransferStatus;
  readonly Source?: TransferParticipant;
  readonly Target?: TransferParticipant;
  readonly StartTimestamp?: typeof Schema_Number.Type;
  readonly EndTimestamp?: typeof Schema_Number.Type;
  readonly ActiveHandshakeId?: HandshakeId;
};

export const ListAWSServiceAccessForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnabledServicePrincipals: optionalKey(
        Schema_Array(EnabledServicePrincipal),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListAWSServiceAccessForOrganizationResponse = {
  readonly EnabledServicePrincipals?: ReadonlyArray<EnabledServicePrincipal>;
  readonly NextToken?: NextToken;
};

export const ListDelegatedServicesForAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DelegatedServices: optionalKey(Schema_Array(DelegatedService)),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListDelegatedServicesForAccountResponse = {
  readonly DelegatedServices?: ReadonlyArray<DelegatedService>;
  readonly NextToken?: NextToken;
};

export const DescribeEffectivePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EffectivePolicy: optionalKey(EffectivePolicy),
    }),
);

export type DescribeEffectivePolicyResponse = {
  readonly EffectivePolicy?: EffectivePolicy;
};

export const ListChildrenResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Children: optionalKey(Schema_Array(Child)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListChildrenResponse = {
  readonly Children?: ReadonlyArray<Child>;
  readonly NextToken?: NextToken;
};

export const ListHandshakesForAccountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filter: optionalKey(HandshakeFilter),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListHandshakesForAccountRequest = {
  readonly Filter?: HandshakeFilter;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListHandshakesForOrganizationRequest =
  ListHandshakesForAccountRequest;

export type ListHandshakesForOrganizationRequest = {
  readonly Filter?: HandshakeFilter;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const CreateAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Email: Email,
    AccountName: CreateAccountName,
    RoleName: optionalKey(RoleName),
    IamUserAccessToBilling: optionalKey(IAMUserAccessToBilling),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateAccountRequest = {
  readonly Email: Email;
  readonly AccountName: CreateAccountName;
  readonly RoleName?: RoleName;
  readonly IamUserAccessToBilling?: IAMUserAccessToBilling;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateGovCloudAccountRequest = CreateAccountRequest;

export type CreateGovCloudAccountRequest = {
  readonly Email: Email;
  readonly AccountName: CreateAccountName;
  readonly RoleName?: RoleName;
  readonly IamUserAccessToBilling?: IAMUserAccessToBilling;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateOrganizationalUnitRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParentId: ParentId,
      Name: OrganizationalUnitName,
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateOrganizationalUnitRequest = {
  readonly ParentId: ParentId;
  readonly Name: OrganizationalUnitName;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Content: PolicyContent,
    Description: PolicyDescription,
    Name: PolicyName,
    Type: PolicyType,
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreatePolicyRequest = {
  readonly Content: PolicyContent;
  readonly Description: PolicyDescription;
  readonly Name: PolicyName;
  readonly Type: PolicyType;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(Schema_Array(Tag)),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NextToken?: NextToken;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Content: ResourcePolicyContent,
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type PutResourcePolicyRequest = {
  readonly Content: ResourcePolicyContent;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: TaggableResourceId,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = {
  readonly ResourceId: TaggableResourceId;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateAccountResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreateAccountStatus: optionalKey(CreateAccountStatus),
  }),
);

export type CreateAccountResponse = {
  readonly CreateAccountStatus?: CreateAccountStatus;
};

export const CreateGovCloudAccountResponse = CreateAccountResponse;

export type CreateGovCloudAccountResponse = {
  readonly CreateAccountStatus?: CreateAccountStatus;
};

export const DescribeCreateAccountStatusResponse = CreateAccountResponse;

export type DescribeCreateAccountStatusResponse = {
  readonly CreateAccountStatus?: CreateAccountStatus;
};

export const ListCreateAccountStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreateAccountStatuses: optionalKey(Schema_Array(CreateAccountStatus)),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListCreateAccountStatusResponse = {
  readonly CreateAccountStatuses?: ReadonlyArray<CreateAccountStatus>;
  readonly NextToken?: NextToken;
};

export const CreateOrganizationalUnitResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationalUnit: optionalKey(OrganizationalUnit),
    }),
  );

export type CreateOrganizationalUnitResponse = {
  readonly OrganizationalUnit?: OrganizationalUnit;
};

export const DescribeOrganizationalUnitResponse =
  CreateOrganizationalUnitResponse;

export type DescribeOrganizationalUnitResponse = {
  readonly OrganizationalUnit?: OrganizationalUnit;
};

export const ListOrganizationalUnitsForParentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationalUnits: optionalKey(Schema_Array(OrganizationalUnit)),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListOrganizationalUnitsForParentResponse = {
  readonly OrganizationalUnits?: ReadonlyArray<OrganizationalUnit>;
  readonly NextToken?: NextToken;
};

export const UpdateOrganizationalUnitResponse =
  CreateOrganizationalUnitResponse;

export type UpdateOrganizationalUnitResponse = {
  readonly OrganizationalUnit?: OrganizationalUnit;
};

export const DescribeAccountResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Account: optionalKey(Account),
  }),
);

export type DescribeAccountResponse = {
  readonly Account?: Account;
};

export const ListAccountsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Accounts: optionalKey(Schema_Array(Account)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListAccountsResponse = {
  readonly Accounts?: ReadonlyArray<Account>;
  readonly NextToken?: NextToken;
};

export const ListAccountsForParentResponse = ListAccountsResponse;

export type ListAccountsForParentResponse = {
  readonly Accounts?: ReadonlyArray<Account>;
  readonly NextToken?: NextToken;
};

export const ListAccountsWithInvalidEffectivePolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Accounts: optionalKey(Schema_Array(Account)),
      PolicyType: optionalKey(EffectivePolicyType),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListAccountsWithInvalidEffectivePolicyResponse = {
  readonly Accounts?: ReadonlyArray<Account>;
  readonly PolicyType?: EffectivePolicyType;
  readonly NextToken?: NextToken;
};

export const ListDelegatedAdministratorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DelegatedAdministrators: optionalKey(
        Schema_Array(DelegatedAdministrator),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListDelegatedAdministratorsResponse = {
  readonly DelegatedAdministrators?: ReadonlyArray<DelegatedAdministrator>;
  readonly NextToken?: NextToken;
};

export const InviteAccountToOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Target: HandshakeParty,
      Notes: optionalKey(HandshakeNotes),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type InviteAccountToOrganizationRequest = {
  readonly Target: HandshakeParty;
  readonly Notes?: HandshakeNotes;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const InviteOrganizationToTransferResponsibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: ResponsibilityTransferType,
      Target: HandshakeParty,
      Notes: optionalKey(HandshakeNotes),
      StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SourceName: ResponsibilityTransferName,
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type InviteOrganizationToTransferResponsibilityRequest = {
  readonly Type: ResponsibilityTransferType;
  readonly Target: HandshakeParty;
  readonly Notes?: HandshakeNotes;
  readonly StartTimestamp: typeof Schema_Number.Type;
  readonly SourceName: ResponsibilityTransferName;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListParentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Parents: optionalKey(Schema_Array(Parent)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListParentsResponse = {
  readonly Parents?: ReadonlyArray<Parent>;
  readonly NextToken?: NextToken;
};

export const ListPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Policies: optionalKey(Schema_Array(PolicySummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListPoliciesResponse = {
  readonly Policies?: ReadonlyArray<PolicySummary>;
  readonly NextToken?: NextToken;
};

export const ListPoliciesForTargetResponse = ListPoliciesResponse;

export type ListPoliciesForTargetResponse = {
  readonly Policies?: ReadonlyArray<PolicySummary>;
  readonly NextToken?: NextToken;
};

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicySummary: optionalKey(PolicySummary),
    Content: optionalKey(PolicyContent),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = {
  readonly PolicySummary?: PolicySummary;
  readonly Content?: PolicyContent;
};

export const ListTargetsForPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Targets: optionalKey(Schema_Array(PolicyTargetSummary)),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListTargetsForPolicyResponse = {
  readonly Targets?: ReadonlyArray<PolicyTargetSummary>;
  readonly NextToken?: NextToken;
};

export const Handshake = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(HandshakeId),
    Arn: optionalKey(HandshakeArn),
    Parties: optionalKey(Schema_Array(HandshakeParty)),
    State: optionalKey(HandshakeState),
    RequestedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpirationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Action: optionalKey(ActionType),
    Resources: optionalKey(Schema_Array(HandshakeResource)),
  }).annotate({ identifier: "Handshake" }),
);

export type Handshake = {
  readonly Id?: HandshakeId;
  readonly Arn?: HandshakeArn;
  readonly Parties?: ReadonlyArray<HandshakeParty>;
  readonly State?: HandshakeState;
  readonly RequestedTimestamp?: typeof Schema_Number.Type;
  readonly ExpirationTimestamp?: typeof Schema_Number.Type;
  readonly Action?: ActionType;
  readonly Resources?: ReadonlyArray<HandshakeResource>;
};

export const Organization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(OrganizationId),
    Arn: optionalKey(OrganizationArn),
    FeatureSet: optionalKey(OrganizationFeatureSet),
    MasterAccountArn: optionalKey(AccountArn),
    MasterAccountId: optionalKey(AccountId),
    MasterAccountEmail: optionalKey(Email),
    AvailablePolicyTypes: optionalKey(Schema_Array(PolicyTypeSummary)),
  }).annotate({ identifier: "Organization" }),
);

export type Organization = {
  readonly Id?: OrganizationId;
  readonly Arn?: OrganizationArn;
  readonly FeatureSet?: OrganizationFeatureSet;
  readonly MasterAccountArn?: AccountArn;
  readonly MasterAccountId?: AccountId;
  readonly MasterAccountEmail?: Email;
  readonly AvailablePolicyTypes?: ReadonlyArray<PolicyTypeSummary>;
};

export const Root = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(RootId),
    Arn: optionalKey(RootArn),
    Name: optionalKey(RootName),
    PolicyTypes: optionalKey(Schema_Array(PolicyTypeSummary)),
  }).annotate({ identifier: "Root" }),
);

export type Root = {
  readonly Id?: RootId;
  readonly Arn?: RootArn;
  readonly Name?: RootName;
  readonly PolicyTypes?: ReadonlyArray<PolicyTypeSummary>;
};

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourcePolicySummary: optionalKey(ResourcePolicySummary),
    Content: optionalKey(ResourcePolicyContent),
  }).annotate({ identifier: "ResourcePolicy" }),
);

export type ResourcePolicy = {
  readonly ResourcePolicySummary?: ResourcePolicySummary;
  readonly Content?: ResourcePolicyContent;
};

export const DescribeResponsibilityTransferResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResponsibilityTransfer: optionalKey(ResponsibilityTransfer),
    }),
  );

export type DescribeResponsibilityTransferResponse = {
  readonly ResponsibilityTransfer?: ResponsibilityTransfer;
};

export const ListInboundResponsibilityTransfersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResponsibilityTransfers: optionalKey(
        Schema_Array(ResponsibilityTransfer),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListInboundResponsibilityTransfersResponse = {
  readonly ResponsibilityTransfers?: ReadonlyArray<ResponsibilityTransfer>;
  readonly NextToken?: NextToken;
};

export const ListOutboundResponsibilityTransfersResponse =
  ListInboundResponsibilityTransfersResponse;

export type ListOutboundResponsibilityTransfersResponse = {
  readonly ResponsibilityTransfers?: ReadonlyArray<ResponsibilityTransfer>;
  readonly NextToken?: NextToken;
};

export const TerminateResponsibilityTransferResponse =
  DescribeResponsibilityTransferResponse;

export type TerminateResponsibilityTransferResponse = {
  readonly ResponsibilityTransfer?: ResponsibilityTransfer;
};

export const UpdateResponsibilityTransferResponse =
  DescribeResponsibilityTransferResponse;

export type UpdateResponsibilityTransferResponse = {
  readonly ResponsibilityTransfer?: ResponsibilityTransfer;
};

export const CreatePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Policy: optionalKey(Policy),
  }),
);

export type CreatePolicyResponse = {
  readonly Policy?: Policy;
};

export const DescribePolicyResponse = CreatePolicyResponse;

export type DescribePolicyResponse = {
  readonly Policy?: Policy;
};

export const UpdatePolicyResponse = CreatePolicyResponse;

export type UpdatePolicyResponse = {
  readonly Policy?: Policy;
};

export const AcceptHandshakeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Handshake: optionalKey(Handshake),
  }),
);

export type AcceptHandshakeResponse = {
  readonly Handshake?: Handshake;
};

export const CancelHandshakeResponse = AcceptHandshakeResponse;

export type CancelHandshakeResponse = {
  readonly Handshake?: Handshake;
};

export const DeclineHandshakeResponse = AcceptHandshakeResponse;

export type DeclineHandshakeResponse = {
  readonly Handshake?: Handshake;
};

export const DescribeHandshakeResponse = AcceptHandshakeResponse;

export type DescribeHandshakeResponse = {
  readonly Handshake?: Handshake;
};

export const EnableAllFeaturesResponse = AcceptHandshakeResponse;

export type EnableAllFeaturesResponse = {
  readonly Handshake?: Handshake;
};

export const InviteAccountToOrganizationResponse = AcceptHandshakeResponse;

export type InviteAccountToOrganizationResponse = {
  readonly Handshake?: Handshake;
};

export const InviteOrganizationToTransferResponsibilityResponse =
  AcceptHandshakeResponse;

export type InviteOrganizationToTransferResponsibilityResponse = {
  readonly Handshake?: Handshake;
};

export const ListHandshakesForAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Handshakes: optionalKey(Schema_Array(Handshake)),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListHandshakesForAccountResponse = {
  readonly Handshakes?: ReadonlyArray<Handshake>;
  readonly NextToken?: NextToken;
};

export const ListHandshakesForOrganizationResponse =
  ListHandshakesForAccountResponse;

export type ListHandshakesForOrganizationResponse = {
  readonly Handshakes?: ReadonlyArray<Handshake>;
  readonly NextToken?: NextToken;
};

export const CreateOrganizationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Organization: optionalKey(Organization),
  }),
);

export type CreateOrganizationResponse = {
  readonly Organization?: Organization;
};

export const DescribeOrganizationResponse = CreateOrganizationResponse;

export type DescribeOrganizationResponse = {
  readonly Organization?: Organization;
};

export const DisablePolicyTypeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Root: optionalKey(Root),
  }),
);

export type DisablePolicyTypeResponse = {
  readonly Root?: Root;
};

export const EnablePolicyTypeResponse = DisablePolicyTypeResponse;

export type EnablePolicyTypeResponse = {
  readonly Root?: Root;
};

export const ListRootsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Roots: optionalKey(Schema_Array(Root)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListRootsResponse = {
  readonly Roots?: ReadonlyArray<Root>;
  readonly NextToken?: NextToken;
};

export const DescribeResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourcePolicy: optionalKey(ResourcePolicy),
    }),
);

export type DescribeResourcePolicyResponse = {
  readonly ResourcePolicy?: ResourcePolicy;
};

export const PutResourcePolicyResponse = DescribeResourcePolicyResponse;

export type PutResourcePolicyResponse = {
  readonly ResourcePolicy?: ResourcePolicy;
};
