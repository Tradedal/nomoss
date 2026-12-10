// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^h-[0-9a-z]{8,32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\u0020-\\u007E]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]{1,64}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^car-[a-z0-9]{8,32}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^rt-[0-9a-z]{8,32}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^r-[0-9a-z]{4,32}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})|(^rt-[0-9a-zA-Z_]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:handshake\\/o-[a-z0-9]{10,32}\\/[a-z_]{1,32}\\/h-[0-9a-z]{8,32}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:transfer\\/o-[a-z0-9]{10,32}\\/(billing)\\/(inbound|outbound)\\/rt-[0-9a-z]{8,32}$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:organizations::\\d{12}:root\\/o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws:organizations::\\d{12}:policy\\/o-[a-z0-9]{10,32}\\/[0-9a-z_]+\\/p-[0-9a-z]{10,32})|(arn:aws:organizations::aws:policy\\/[0-9a-z_]+\\/p-[0-9a-zA-Z_]{10,128})$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws:organizations::.+:.+$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^rp-[0-9a-zA-Z_]{4,128}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:resourcepolicy\\/o-[a-z0-9]{10,32}\\/rp-[0-9a-zA-Z_]{4,128}$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AWSOrganizationsNotInUseException = AccessDeniedException;

export type AWSOrganizationsNotInUseException = {
  readonly Message?: typeof Schema.String.Type;
};

export const HandshakeNotFoundException = AccessDeniedException;

export type HandshakeNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ConcurrentModificationException = AccessDeniedException;

export type ConcurrentModificationException = {
  readonly Message?: typeof Schema.String.Type;
};

export const HandshakeAlreadyInStateException = AccessDeniedException;

export type HandshakeAlreadyInStateException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidHandshakeTransitionException = AccessDeniedException;

export type InvalidHandshakeTransitionException = {
  readonly Message?: typeof Schema.String.Type;
};

export const MasterCannotLeaveOrganizationException = AccessDeniedException;

export type MasterCannotLeaveOrganizationException = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(Schema.String),
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type TooManyRequestsException = {
  readonly Type?: typeof Schema.String.Type;
  readonly Message?: typeof Schema.String.Type;
};

export const ServiceException = AccessDeniedException;

export type ServiceException = {
  readonly Message?: typeof Schema.String.Type;
};

export const PolicyChangesInProgressException = AccessDeniedException;

export type PolicyChangesInProgressException = {
  readonly Message?: typeof Schema.String.Type;
};

export const UnsupportedAPIEndpointException = AccessDeniedException;

export type UnsupportedAPIEndpointException = {
  readonly Message?: typeof Schema.String.Type;
};

export const PolicyNotFoundException = AccessDeniedException;

export type PolicyNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const TargetNotFoundException = AccessDeniedException;

export type TargetNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const DuplicatePolicyAttachmentException = AccessDeniedException;

export type DuplicatePolicyAttachmentException = {
  readonly Message?: typeof Schema.String.Type;
};

export const PolicyTypeNotEnabledException = AccessDeniedException;

export type PolicyTypeNotEnabledException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AccountNotFoundException = AccessDeniedException;

export type AccountNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AccountAlreadyClosedException = AccessDeniedException;

export type AccountAlreadyClosedException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly Message?: typeof Schema.String.Type;
};

export const FinalizingOrganizationException = AccessDeniedException;

export type FinalizingOrganizationException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AlreadyInOrganizationException = AccessDeniedException;

export type AlreadyInOrganizationException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ParentNotFoundException = AccessDeniedException;

export type ParentNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const DuplicateOrganizationalUnitException = AccessDeniedException;

export type DuplicateOrganizationalUnitException = {
  readonly Message?: typeof Schema.String.Type;
};

export const MalformedPolicyDocumentException = AccessDeniedException;

export type MalformedPolicyDocumentException = {
  readonly Message?: typeof Schema.String.Type;
};

export const DuplicatePolicyException = AccessDeniedException;

export type DuplicatePolicyException = {
  readonly Message?: typeof Schema.String.Type;
};

export const PolicyTypeNotAvailableForOrganizationException =
  AccessDeniedException;

export type PolicyTypeNotAvailableForOrganizationException = {
  readonly Message?: typeof Schema.String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
);

export type Unit = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Never.Type>
>;

export const OrganizationNotEmptyException = AccessDeniedException;

export type OrganizationNotEmptyException = {
  readonly Message?: typeof Schema.String.Type;
};

export const OrganizationalUnitNotFoundException = AccessDeniedException;

export type OrganizationalUnitNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const OrganizationalUnitNotEmptyException = AccessDeniedException;

export type OrganizationalUnitNotEmptyException = {
  readonly Message?: typeof Schema.String.Type;
};

export const PolicyInUseException = AccessDeniedException;

export type PolicyInUseException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResourcePolicyNotFoundException = AccessDeniedException;

export type ResourcePolicyNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AccountNotRegisteredException = AccessDeniedException;

export type AccountNotRegisteredException = {
  readonly Message?: typeof Schema.String.Type;
};

export const CreateAccountStatusNotFoundException = AccessDeniedException;

export type CreateAccountStatusNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const EffectivePolicyNotFoundException = AccessDeniedException;

export type EffectivePolicyNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResponsibilityTransferNotFoundException = AccessDeniedException;

export type ResponsibilityTransferNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const PolicyNotAttachedException = AccessDeniedException;

export type PolicyNotAttachedException = {
  readonly Message?: typeof Schema.String.Type;
};

export const RootNotFoundException = AccessDeniedException;

export type RootNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const EnableAllFeaturesRequest = Unit;

export type EnableAllFeaturesRequest = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Never.Type>
>;

export const PolicyTypeAlreadyEnabledException = AccessDeniedException;

export type PolicyTypeAlreadyEnabledException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AccountOwnerNotVerifiedException = AccessDeniedException;

export type AccountOwnerNotVerifiedException = {
  readonly Message?: typeof Schema.String.Type;
};

export const DuplicateHandshakeException = AccessDeniedException;

export type DuplicateHandshakeException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ChildNotFoundException = AccessDeniedException;

export type ChildNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const DestinationParentNotFoundException = AccessDeniedException;

export type DestinationParentNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const SourceParentNotFoundException = AccessDeniedException;

export type SourceParentNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const DuplicateAccountException = AccessDeniedException;

export type DuplicateAccountException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AccountAlreadyRegisteredException = AccessDeniedException;

export type AccountAlreadyRegisteredException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidResponsibilityTransferTransitionException =
  AccessDeniedException;

export type InvalidResponsibilityTransferTransitionException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResponsibilityTransferAlreadyInStatusException =
  AccessDeniedException;

export type ResponsibilityTransferAlreadyInStatusException = {
  readonly Message?: typeof Schema.String.Type;
};

export const HandshakeId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(34).annotate({
      expected: "a string with at most 34 code points",
    }),
    schemaPattern.annotate({ identifier: "HandshakeId" }),
  ),
);

export type HandshakeId = typeof Schema.String.Type;

export const InvalidInputExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("INVALID_PARTY_TYPE_TARGET"),
      Schema.Literal("INVALID_SYNTAX_ORGANIZATION_ARN"),
      Schema.Literal("INVALID_SYNTAX_POLICY_ID"),
      Schema.Literal("INVALID_ENUM"),
      Schema.Literal("INVALID_ENUM_POLICY_TYPE"),
      Schema.Literal("INVALID_LIST_MEMBER"),
      Schema.Literal("MAX_LENGTH_EXCEEDED"),
      Schema.Literal("MAX_VALUE_EXCEEDED"),
      Schema.Literal("MIN_LENGTH_EXCEEDED"),
      Schema.Literal("MIN_VALUE_EXCEEDED"),
      Schema.Literal("IMMUTABLE_POLICY"),
      Schema.Literal("INVALID_PATTERN"),
      Schema.Literal("INVALID_PATTERN_TARGET_ID"),
      Schema.Literal("INPUT_REQUIRED"),
      Schema.Literal("INVALID_NEXT_TOKEN"),
      Schema.Literal("MAX_LIMIT_EXCEEDED_FILTER"),
      Schema.Literal("MOVING_ACCOUNT_BETWEEN_DIFFERENT_ROOTS"),
      Schema.Literal("INVALID_FULL_NAME_TARGET"),
      Schema.Literal("UNRECOGNIZED_SERVICE_PRINCIPAL"),
      Schema.Literal("INVALID_ROLE_NAME"),
      Schema.Literal("INVALID_SYSTEM_TAGS_PARAMETER"),
      Schema.Literal("DUPLICATE_TAG_KEY"),
      Schema.Literal("TARGET_NOT_SUPPORTED"),
      Schema.Literal("INVALID_EMAIL_ADDRESS_TARGET"),
      Schema.Literal("INVALID_RESOURCE_POLICY_JSON"),
      Schema.Literal("INVALID_PRINCIPAL"),
      Schema.Literal("UNSUPPORTED_ACTION_IN_RESOURCE_POLICY"),
      Schema.Literal("UNSUPPORTED_POLICY_TYPE_IN_RESOURCE_POLICY"),
      Schema.Literal("UNSUPPORTED_RESOURCE_IN_RESOURCE_POLICY"),
      Schema.Literal("NON_DETACHABLE_POLICY"),
      Schema.Literal("CALLER_REQUIRED_FIELD_MISSING"),
      Schema.Literal("UNSUPPORTED_ACTION_IN_RESPONSIBILITY_TRANSFER"),
      Schema.Literal("START_DATE_NOT_BEGINNING_OF_MONTH"),
      Schema.Literal("START_DATE_NOT_BEGINNING_OF_DAY"),
      Schema.Literal("START_DATE_TOO_EARLY"),
      Schema.Literal("START_DATE_TOO_LATE"),
      Schema.Literal("INVALID_START_DATE"),
      Schema.Literal("END_DATE_NOT_END_OF_MONTH"),
      Schema.Literal("END_DATE_TOO_EARLY"),
      Schema.Literal("END_DATE_TOO_LATE"),
      Schema.Literal("INVALID_END_DATE"),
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
    Schema.Literal("ACCESS_DENIED_DURING_CREATE_SERVICE_LINKED_ROLE").annotate({
      identifier: "AccessDeniedForDependencyExceptionReason",
    }),
  );

export type AccessDeniedForDependencyExceptionReason =
  "ACCESS_DENIED_DURING_CREATE_SERVICE_LINKED_ROLE";

export const ConstraintViolationExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ACCOUNT_NUMBER_LIMIT_EXCEEDED"),
      Schema.Literal("HANDSHAKE_RATE_LIMIT_EXCEEDED"),
      Schema.Literal("OU_NUMBER_LIMIT_EXCEEDED"),
      Schema.Literal("OU_DEPTH_LIMIT_EXCEEDED"),
      Schema.Literal("POLICY_NUMBER_LIMIT_EXCEEDED"),
      Schema.Literal("POLICY_CONTENT_LIMIT_EXCEEDED"),
      Schema.Literal("MAX_POLICY_TYPE_ATTACHMENT_LIMIT_EXCEEDED"),
      Schema.Literal("MIN_POLICY_TYPE_ATTACHMENT_LIMIT_EXCEEDED"),
      Schema.Literal("ACCOUNT_CANNOT_LEAVE_ORGANIZATION"),
      Schema.Literal("ACCOUNT_CANNOT_LEAVE_WITHOUT_EULA"),
      Schema.Literal("ACCOUNT_CANNOT_LEAVE_WITHOUT_PHONE_VERIFICATION"),
      Schema.Literal("MASTER_ACCOUNT_PAYMENT_INSTRUMENT_REQUIRED"),
      Schema.Literal("MEMBER_ACCOUNT_PAYMENT_INSTRUMENT_REQUIRED"),
      Schema.Literal("ACCOUNT_CREATION_RATE_LIMIT_EXCEEDED"),
      Schema.Literal("MASTER_ACCOUNT_ADDRESS_DOES_NOT_MATCH_MARKETPLACE"),
      Schema.Literal("MASTER_ACCOUNT_MISSING_CONTACT_INFO"),
      Schema.Literal("MASTER_ACCOUNT_NOT_GOVCLOUD_ENABLED"),
      Schema.Literal("ORGANIZATION_NOT_IN_ALL_FEATURES_MODE"),
      Schema.Literal("CREATE_ORGANIZATION_IN_BILLING_MODE_UNSUPPORTED_REGION"),
      Schema.Literal("EMAIL_VERIFICATION_CODE_EXPIRED"),
      Schema.Literal("WAIT_PERIOD_ACTIVE"),
      Schema.Literal("MAX_TAG_LIMIT_EXCEEDED"),
      Schema.Literal("TAG_POLICY_VIOLATION"),
      Schema.Literal("MAX_DELEGATED_ADMINISTRATORS_FOR_SERVICE_LIMIT_EXCEEDED"),
      Schema.Literal("CANNOT_REGISTER_MASTER_AS_DELEGATED_ADMINISTRATOR"),
      Schema.Literal("CANNOT_REMOVE_DELEGATED_ADMINISTRATOR_FROM_ORG"),
      Schema.Literal("DELEGATED_ADMINISTRATOR_EXISTS_FOR_THIS_SERVICE"),
      Schema.Literal("POLICY_TYPE_ENABLED_FOR_THIS_SERVICE"),
      Schema.Literal("MASTER_ACCOUNT_MISSING_BUSINESS_LICENSE"),
      Schema.Literal("CANNOT_CLOSE_MANAGEMENT_ACCOUNT"),
      Schema.Literal("CLOSE_ACCOUNT_QUOTA_EXCEEDED"),
      Schema.Literal("CLOSE_ACCOUNT_REQUESTS_LIMIT_EXCEEDED"),
      Schema.Literal("SERVICE_ACCESS_NOT_ENABLED"),
      Schema.Literal("INVALID_PAYMENT_INSTRUMENT"),
      Schema.Literal("ACCOUNT_CREATION_NOT_COMPLETE"),
      Schema.Literal(
        "CANNOT_REGISTER_SUSPENDED_ACCOUNT_AS_DELEGATED_ADMINISTRATOR",
      ),
      Schema.Literal("ALL_FEATURES_MIGRATION_ORGANIZATION_SIZE_LIMIT_EXCEEDED"),
      Schema.Literal("RESPONSIBILITY_TRANSFER_MAX_LEVEL_VIOLATION"),
      Schema.Literal("RESPONSIBILITY_TRANSFER_MAX_INBOUND_QUOTA_VIOLATION"),
      Schema.Literal("RESPONSIBILITY_TRANSFER_MAX_OUTBOUND_QUOTA_VIOLATION"),
      Schema.Literal("RESPONSIBILITY_TRANSFER_MAX_TRANSFERS_QUOTA_VIOLATION"),
      Schema.Literal("ACTIVE_RESPONSIBILITY_TRANSFER_PROCESS"),
      Schema.Literal("TRANSFER_RESPONSIBILITY_TARGET_DELETION_IN_PROGRESS"),
      Schema.Literal("TRANSFER_RESPONSIBILITY_SOURCE_DELETION_IN_PROGRESS"),
      Schema.Literal("UNSUPPORTED_PRICING"),
      Schema.Literal("UNMET_BILLING_PREREQUISITE"),
      Schema.Literal("ACCOUNT_NOT_ACTIVE_FOR_TRANSFER_RESPONSIBILITY"),
      Schema.Literal("TRANSFER_RESPONSIBILITY_UPDATE_NOT_ALLOWED"),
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
  | "TRANSFER_RESPONSIBILITY_UPDATE_NOT_ALLOWED";

export const HandshakeConstraintViolationExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ACCOUNT_NUMBER_LIMIT_EXCEEDED"),
      Schema.Literal("HANDSHAKE_RATE_LIMIT_EXCEEDED"),
      Schema.Literal("ALREADY_IN_AN_ORGANIZATION"),
      Schema.Literal("ORGANIZATION_ALREADY_HAS_ALL_FEATURES"),
      Schema.Literal("ORGANIZATION_IS_ALREADY_PENDING_ALL_FEATURES_MIGRATION"),
      Schema.Literal("INVITE_DISABLED_DURING_ENABLE_ALL_FEATURES"),
      Schema.Literal("PAYMENT_INSTRUMENT_REQUIRED"),
      Schema.Literal("ORGANIZATION_FROM_DIFFERENT_SELLER_OF_RECORD"),
      Schema.Literal("ORGANIZATION_MEMBERSHIP_CHANGE_RATE_LIMIT_EXCEEDED"),
      Schema.Literal("MANAGEMENT_ACCOUNT_EMAIL_NOT_VERIFIED"),
      Schema.Literal("RESPONSIBILITY_TRANSFER_ALREADY_EXISTS"),
      Schema.Literal("SOURCE_AND_TARGET_CANNOT_MATCH"),
      Schema.Literal("UNUSED_PREPAYMENT_BALANCE"),
      Schema.Literal("LEGACY_PERMISSIONS_STILL_IN_USE"),
      Schema.Literal("PAST_DUE_INVOICE"),
      Schema.Literal("TARGET_ACCOUNT_VALIDATION_FAILURE"),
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
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(130).annotate({
      expected: "a string with at most 130 code points",
    }),
    schemaPattern_2.annotate({ identifier: "PolicyId" }),
  ),
);

export type PolicyId = typeof Schema.String.Type;

export const PolicyTargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_3.annotate({ identifier: "PolicyTargetId" }),
  ),
);

export type PolicyTargetId = typeof Schema.String.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_4.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema.String.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_5.annotate({ identifier: "Email" }),
  ),
);

export type Email = typeof Schema.String.Type;

export const CreateAccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern_6.annotate({ identifier: "CreateAccountName" }),
  ),
);

export type CreateAccountName = typeof Schema.String.Type;

export const RoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_7.annotate({ identifier: "RoleName" }),
  ),
);

export type RoleName = typeof Schema.String.Type;

export const IAMUserAccessToBilling = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ALLOW"), Schema.Literal("DENY")]).annotate({
    identifier: "IAMUserAccessToBilling",
  }),
);

export type IAMUserAccessToBilling = "ALLOW" | "DENY";

export const OrganizationFeatureSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL"),
    Schema.Literal("CONSOLIDATED_BILLING"),
  ]).annotate({ identifier: "OrganizationFeatureSet" }),
);

export type OrganizationFeatureSet = "ALL" | "CONSOLIDATED_BILLING";

export const ParentId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_8.annotate({ identifier: "ParentId" }),
  ),
);

export type ParentId = typeof Schema.String.Type;

export const OrganizationalUnitName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_9.annotate({ identifier: "OrganizationalUnitName" }),
  ),
);

export type OrganizationalUnitName = typeof Schema.String.Type;

export const PolicyContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    schemaPattern_9.annotate({ identifier: "PolicyContent" }),
  ),
);

export type PolicyContent = typeof Schema.String.Type;

export const PolicyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_9.annotate({ identifier: "PolicyDescription" }),
  ),
);

export type PolicyDescription = typeof Schema.String.Type;

export const PolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_9.annotate({ identifier: "PolicyName" }),
  ),
);

export type PolicyName = typeof Schema.String.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SERVICE_CONTROL_POLICY"),
    Schema.Literal("RESOURCE_CONTROL_POLICY"),
    Schema.Literal("TAG_POLICY"),
    Schema.Literal("BACKUP_POLICY"),
    Schema.Literal("AISERVICES_OPT_OUT_POLICY"),
    Schema.Literal("CHATBOT_POLICY"),
    Schema.Literal("DECLARATIVE_POLICY_EC2"),
    Schema.Literal("SECURITYHUB_POLICY"),
    Schema.Literal("INSPECTOR_POLICY"),
    Schema.Literal("UPGRADE_ROLLOUT_POLICY"),
    Schema.Literal("BEDROCK_POLICY"),
    Schema.Literal("S3_POLICY"),
    Schema.Literal("NETWORK_SECURITY_DIRECTOR_POLICY"),
    Schema.Literal("GUARDDUTY_POLICY"),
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
  | "INSPECTOR_POLICY"
  | "UPGRADE_ROLLOUT_POLICY"
  | "BEDROCK_POLICY"
  | "S3_POLICY"
  | "NETWORK_SECURITY_DIRECTOR_POLICY"
  | "GUARDDUTY_POLICY";

export const OrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(68).annotate({
      expected: "a string with at most 68 code points",
    }),
    schemaPattern_10.annotate({ identifier: "OrganizationalUnitId" }),
  ),
);

export type OrganizationalUnitId = typeof Schema.String.Type;

export const ServicePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_11.annotate({ identifier: "ServicePrincipal" }),
  ),
);

export type ServicePrincipal = typeof Schema.String.Type;

export const CreateAccountRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_12.annotate({ identifier: "CreateAccountRequestId" }),
  ),
);

export type CreateAccountRequestId = typeof Schema.String.Type;

export const EffectivePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TAG_POLICY"),
    Schema.Literal("BACKUP_POLICY"),
    Schema.Literal("AISERVICES_OPT_OUT_POLICY"),
    Schema.Literal("CHATBOT_POLICY"),
    Schema.Literal("DECLARATIVE_POLICY_EC2"),
    Schema.Literal("SECURITYHUB_POLICY"),
    Schema.Literal("INSPECTOR_POLICY"),
    Schema.Literal("UPGRADE_ROLLOUT_POLICY"),
    Schema.Literal("BEDROCK_POLICY"),
    Schema.Literal("S3_POLICY"),
    Schema.Literal("NETWORK_SECURITY_DIRECTOR_POLICY"),
    Schema.Literal("GUARDDUTY_POLICY"),
  ]).annotate({ identifier: "EffectivePolicyType" }),
);

export type EffectivePolicyType =
  | "TAG_POLICY"
  | "BACKUP_POLICY"
  | "AISERVICES_OPT_OUT_POLICY"
  | "CHATBOT_POLICY"
  | "DECLARATIVE_POLICY_EC2"
  | "SECURITYHUB_POLICY"
  | "INSPECTOR_POLICY"
  | "UPGRADE_ROLLOUT_POLICY"
  | "BEDROCK_POLICY"
  | "S3_POLICY"
  | "NETWORK_SECURITY_DIRECTOR_POLICY"
  | "GUARDDUTY_POLICY";

export const ResponsibilityTransferId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_13.annotate({ identifier: "ResponsibilityTransferId" }),
  ),
);

export type ResponsibilityTransferId = typeof Schema.String.Type;

export const RootId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(34).annotate({
      expected: "a string with at most 34 code points",
    }),
    schemaPattern_14.annotate({ identifier: "RootId" }),
  ),
);

export type RootId = typeof Schema.String.Type;

export const HandshakeNotes = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_9.annotate({ identifier: "HandshakeNotes" }),
  ),
);

export type HandshakeNotes = typeof Schema.String.Type;

export const ResponsibilityTransferType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("BILLING").annotate({
    identifier: "ResponsibilityTransferType",
  }),
);

export type ResponsibilityTransferType = "BILLING";

export const ResponsibilityTransferName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_15.annotate({ identifier: "ResponsibilityTransferName" }),
  ),
);

export type ResponsibilityTransferName = typeof Schema.String.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100000).annotate({
      expected: "a string with at most 100000 code points",
    }),
    schemaPattern_9.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema.String.Type;

export const ChildType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCOUNT"),
    Schema.Literal("ORGANIZATIONAL_UNIT"),
  ]).annotate({ identifier: "ChildType" }),
);

export type ChildType = "ACCOUNT" | "ORGANIZATIONAL_UNIT";

export const CreateAccountState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "CreateAccountState" }),
);

export type CreateAccountState = "IN_PROGRESS" | "SUCCEEDED" | "FAILED";

export const Path = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_16.annotate({ identifier: "Path" })),
);

export type Path = typeof Schema.String.Type;

export const ChildId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_17.annotate({ identifier: "ChildId" }),
  ),
);

export type ChildId = typeof Schema.String.Type;

export const TaggableResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(130).annotate({
      expected: "a string with at most 130 code points",
    }),
    schemaPattern_18.annotate({ identifier: "TaggableResourceId" }),
  ),
);

export type TaggableResourceId = typeof Schema.String.Type;

export const ResourcePolicyContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(40000).annotate({
      expected: "a string with at most 40000 code points",
    }),
    schemaPattern_9.annotate({ identifier: "ResourcePolicyContent" }),
  ),
);

export type ResourcePolicyContent = typeof Schema.String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_19.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema.String.Type;

export const HandshakeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_20.annotate({ identifier: "HandshakeArn" }),
  ),
);

export type HandshakeArn = typeof Schema.String.Type;

export const HandshakeState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("REQUESTED"),
    Schema.Literal("OPEN"),
    Schema.Literal("CANCELED"),
    Schema.Literal("ACCEPTED"),
    Schema.Literal("DECLINED"),
    Schema.Literal("EXPIRED"),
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
  Schema.Union([
    Schema.Literal("INVITE"),
    Schema.Literal("ENABLE_ALL_FEATURES"),
    Schema.Literal("APPROVE_ALL_FEATURES"),
    Schema.Literal("ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE"),
    Schema.Literal("TRANSFER_RESPONSIBILITY"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType =
  | "INVITE"
  | "ENABLE_ALL_FEATURES"
  | "APPROVE_ALL_FEATURES"
  | "ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE"
  | "TRANSFER_RESPONSIBILITY";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_19.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema.String.Type;

export const CreateAccountFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCOUNT_LIMIT_EXCEEDED"),
    Schema.Literal("EMAIL_ALREADY_EXISTS"),
    Schema.Literal("INVALID_ADDRESS"),
    Schema.Literal("INVALID_EMAIL"),
    Schema.Literal("CONCURRENT_ACCOUNT_MODIFICATION"),
    Schema.Literal("INTERNAL_FAILURE"),
    Schema.Literal("GOVCLOUD_ACCOUNT_ALREADY_EXISTS"),
    Schema.Literal("MISSING_BUSINESS_VALIDATION"),
    Schema.Literal("FAILED_BUSINESS_VALIDATION"),
    Schema.Literal("PENDING_BUSINESS_VALIDATION"),
    Schema.Literal("INVALID_IDENTITY_FOR_BUSINESS_VALIDATION"),
    Schema.Literal("UNKNOWN_BUSINESS_VALIDATION"),
    Schema.Literal("MISSING_PAYMENT_INSTRUMENT"),
    Schema.Literal("INVALID_PAYMENT_INSTRUMENT"),
    Schema.Literal("UPDATE_EXISTING_RESOURCE_POLICY_WITH_TAGS_NOT_SUPPORTED"),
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
  Schema.String.check(
    schemaPattern_21.annotate({ identifier: "OrganizationId" }),
  ),
);

export type OrganizationId = typeof Schema.String.Type;

export const OrganizationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_22.annotate({ identifier: "OrganizationArn" }),
  ),
);

export type OrganizationArn = typeof Schema.String.Type;

export const AccountArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_23.annotate({ identifier: "AccountArn" })),
);

export type AccountArn = typeof Schema.String.Type;

export const OrganizationalUnitArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_24.annotate({ identifier: "OrganizationalUnitArn" }),
  ),
);

export type OrganizationalUnitArn = typeof Schema.String.Type;

export const AccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_9.annotate({ identifier: "AccountName" }),
  ),
);

export type AccountName = typeof Schema.String.Type;

export const AccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("SUSPENDED"),
    Schema.Literal("PENDING_CLOSURE"),
  ]).annotate({ identifier: "AccountStatus" }),
);

export type AccountStatus = "ACTIVE" | "SUSPENDED" | "PENDING_CLOSURE";

export const AccountState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING_ACTIVATION"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("SUSPENDED"),
    Schema.Literal("PENDING_CLOSURE"),
    Schema.Literal("CLOSED"),
  ]).annotate({ identifier: "AccountState" }),
);

export type AccountState =
  | "PENDING_ACTIVATION"
  | "ACTIVE"
  | "SUSPENDED"
  | "PENDING_CLOSURE"
  | "CLOSED";

export const AccountJoinedMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("INVITED"), Schema.Literal("CREATED")]).annotate(
    { identifier: "AccountJoinedMethod" },
  ),
);

export type AccountJoinedMethod = "INVITED" | "CREATED";

export const ResponsibilityTransferArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_25.annotate({ identifier: "ResponsibilityTransferArn" }),
  ),
);

export type ResponsibilityTransferArn = typeof Schema.String.Type;

export const ResponsibilityTransferStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("REQUESTED"),
      Schema.Literal("DECLINED"),
      Schema.Literal("CANCELED"),
      Schema.Literal("EXPIRED"),
      Schema.Literal("ACCEPTED"),
      Schema.Literal("WITHDRAWN"),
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
  Schema.String.check(schemaPattern_26.annotate({ identifier: "RootArn" })),
);

export type RootArn = typeof Schema.String.Type;

export const RootName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "RootName",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type RootName = typeof Schema.String.Type;

export const HandshakePartyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_9.annotate({ identifier: "HandshakePartyId" }),
  ),
);

export type HandshakePartyId = typeof Schema.String.Type;

export const HandshakePartyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCOUNT"),
    Schema.Literal("ORGANIZATION"),
    Schema.Literal("EMAIL"),
  ]).annotate({ identifier: "HandshakePartyType" }),
);

export type HandshakePartyType = "ACCOUNT" | "ORGANIZATION" | "EMAIL";

export const ParentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ROOT"),
    Schema.Literal("ORGANIZATIONAL_UNIT"),
  ]).annotate({ identifier: "ParentType" }),
);

export type ParentType = "ROOT" | "ORGANIZATIONAL_UNIT";

export const PolicyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_27.annotate({ identifier: "PolicyArn" })),
);

export type PolicyArn = typeof Schema.String.Type;

export const GenericArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_28.annotate({ identifier: "GenericArn" })),
);

export type GenericArn = typeof Schema.String.Type;

export const TargetName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TargetName",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TargetName = typeof Schema.String.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCOUNT"),
    Schema.Literal("ORGANIZATIONAL_UNIT"),
    Schema.Literal("ROOT"),
  ]).annotate({ identifier: "TargetType" }),
);

export type TargetType = "ACCOUNT" | "ORGANIZATIONAL_UNIT" | "ROOT";

export const HandshakeResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCOUNT"),
    Schema.Literal("ORGANIZATION"),
    Schema.Literal("ORGANIZATION_FEATURE_SET"),
    Schema.Literal("EMAIL"),
    Schema.Literal("MASTER_EMAIL"),
    Schema.Literal("MASTER_NAME"),
    Schema.Literal("NOTES"),
    Schema.Literal("PARENT_HANDSHAKE"),
    Schema.Literal("RESPONSIBILITY_TRANSFER"),
    Schema.Literal("TRANSFER_START_TIMESTAMP"),
    Schema.Literal("TRANSFER_TYPE"),
    Schema.Literal("MANAGEMENT_ACCOUNT"),
    Schema.Literal("MANAGEMENT_EMAIL"),
    Schema.Literal("MANAGEMENT_NAME"),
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
  | "MANAGEMENT_NAME";

export const PolicyTypeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("PENDING_ENABLE"),
    Schema.Literal("PENDING_DISABLE"),
  ]).annotate({ identifier: "PolicyTypeStatus" }),
);

export type PolicyTypeStatus = "ENABLED" | "PENDING_ENABLE" | "PENDING_DISABLE";

export const ResourcePolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(131).annotate({
      expected: "a string with at most 131 code points",
    }),
    schemaPattern_29.annotate({ identifier: "ResourcePolicyId" }),
  ),
);

export type ResourcePolicyId = typeof Schema.String.Type;

export const ResourcePolicyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_30.annotate({ identifier: "ResourcePolicyArn" }),
  ),
);

export type ResourcePolicyArn = typeof Schema.String.Type;

export const AcceptHandshakeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HandshakeId: HandshakeId,
  }),
);

export type AcceptHandshakeRequest = {
  readonly HandshakeId: HandshakeId;
};

export const CancelHandshakeRequest = AcceptHandshakeRequest;

export type CancelHandshakeRequest = {
  readonly HandshakeId: HandshakeId;
};

export const DeclineHandshakeRequest = AcceptHandshakeRequest;

export type DeclineHandshakeRequest = {
  readonly HandshakeId: HandshakeId;
};

export const DescribeHandshakeRequest = AcceptHandshakeRequest;

export type DescribeHandshakeRequest = {
  readonly HandshakeId: HandshakeId;
};

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    Reason: Schema.optionalKey(InvalidInputExceptionReason),
  }),
);

export type InvalidInputException = {
  readonly Message?: typeof Schema.String.Type;
  readonly Reason?: InvalidInputExceptionReason;
};

export const AccessDeniedForDependencyException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
      Reason: Schema.optionalKey(AccessDeniedForDependencyExceptionReason),
    }),
  );

export type AccessDeniedForDependencyException = {
  readonly Message?: typeof Schema.String.Type;
  readonly Reason?: AccessDeniedForDependencyExceptionReason;
};

export const ConstraintViolationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
      Reason: Schema.optionalKey(ConstraintViolationExceptionReason),
    }),
);

export type ConstraintViolationException = {
  readonly Message?: typeof Schema.String.Type;
  readonly Reason?: ConstraintViolationExceptionReason;
};

export const HandshakeConstraintViolationException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
      Reason: Schema.optionalKey(HandshakeConstraintViolationExceptionReason),
    }),
  );

export type HandshakeConstraintViolationException = {
  readonly Message?: typeof Schema.String.Type;
  readonly Reason?: HandshakeConstraintViolationExceptionReason;
};

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
      ErrorCode: Schema.optionalKey(Schema.String),
      ErrorMessage: Schema.optionalKey(Schema.String),
      PathToError: Schema.optionalKey(Schema.String),
      ContributingPolicies: Schema.optionalKey(Schema.Array(PolicyId)),
    }).annotate({ identifier: "EffectivePolicyValidationError" }),
);

export type EffectivePolicyValidationError = {
  readonly ErrorCode?: typeof Schema.String.Type;
  readonly ErrorMessage?: typeof Schema.String.Type;
  readonly PathToError?: typeof Schema.String.Type;
  readonly ContributingPolicies?: ReadonlyArray<PolicyId>;
};

export const AttachPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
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
  Schema.Struct({
    ManagementAccountId: Schema.optionalKey(AccountId),
    ManagementAccountEmail: Schema.optionalKey(Email),
  }).annotate({ identifier: "TransferParticipant" }),
);

export type TransferParticipant = {
  readonly ManagementAccountId?: AccountId;
  readonly ManagementAccountEmail?: Email;
};

export const CreateOrganizationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FeatureSet: Schema.optionalKey(OrganizationFeatureSet),
  }),
);

export type CreateOrganizationRequest = {
  readonly FeatureSet?: OrganizationFeatureSet;
};

export const MoveAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    PolicyId: PolicyId,
    Name: Schema.optionalKey(PolicyName),
    Description: Schema.optionalKey(PolicyDescription),
    Content: Schema.optionalKey(PolicyContent),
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
    Schema.Struct({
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
    Schema.Struct({
      OrganizationalUnitId: OrganizationalUnitId,
      Name: Schema.optionalKey(OrganizationalUnitName),
    }),
);

export type UpdateOrganizationalUnitRequest = {
  readonly OrganizationalUnitId: OrganizationalUnitId;
  readonly Name?: OrganizationalUnitName;
};

export const DeregisterDelegatedAdministratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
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
  Schema.Struct({
    ServicePrincipal: Schema.optionalKey(ServicePrincipal),
    DateEnabled: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "EnabledServicePrincipal" }),
);

export type EnabledServicePrincipal = {
  readonly ServicePrincipal?: ServicePrincipal;
  readonly DateEnabled?: typeof Schema.Number.Type;
};

export const DelegatedService = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ServicePrincipal: Schema.optionalKey(ServicePrincipal),
    DelegationEnabledDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "DelegatedService" }),
);

export type DelegatedService = {
  readonly ServicePrincipal?: ServicePrincipal;
  readonly DelegationEnabledDate?: typeof Schema.Number.Type;
};

export const DescribeCreateAccountStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CreateAccountRequestId: CreateAccountRequestId,
    }),
  );

export type DescribeCreateAccountStatusRequest = {
  readonly CreateAccountRequestId: CreateAccountRequestId;
};

export const DescribeEffectivePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PolicyType: EffectivePolicyType,
      TargetId: Schema.optionalKey(PolicyTargetId),
    }),
);

export type DescribeEffectivePolicyRequest = {
  readonly PolicyType: EffectivePolicyType;
  readonly TargetId?: PolicyTargetId;
};

export const EffectivePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyContent: Schema.optionalKey(PolicyContent),
    LastUpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TargetId: Schema.optionalKey(PolicyTargetId),
    PolicyType: Schema.optionalKey(EffectivePolicyType),
  }).annotate({ identifier: "EffectivePolicy" }),
);

export type EffectivePolicy = {
  readonly PolicyContent?: PolicyContent;
  readonly LastUpdatedTimestamp?: typeof Schema.Number.Type;
  readonly TargetId?: PolicyTargetId;
  readonly PolicyType?: EffectivePolicyType;
};

export const DescribeResponsibilityTransferRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: ResponsibilityTransferId,
    }),
  );

export type DescribeResponsibilityTransferRequest = {
  readonly Id: ResponsibilityTransferId;
};

export const TerminateResponsibilityTransferRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: ResponsibilityTransferId,
      EndTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type TerminateResponsibilityTransferRequest = {
  readonly Id: ResponsibilityTransferId;
  readonly EndTimestamp?: typeof Schema.Number.Type;
};

export const DisablePolicyTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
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
    Schema.Struct({
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListAWSServiceAccessForOrganizationRequest = {
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListAccountsRequest = ListAWSServiceAccessForOrganizationRequest;

export type ListAccountsRequest = {
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListAccountsForParentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ParentId: ParentId,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListAccountsForParentRequest = {
  readonly ParentId: ParentId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListAccountsWithInvalidEffectivePolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PolicyType: EffectivePolicyType,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListAccountsWithInvalidEffectivePolicyRequest = {
  readonly PolicyType: EffectivePolicyType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListDelegatedAdministratorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ServicePrincipal: Schema.optionalKey(ServicePrincipal),
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListDelegatedAdministratorsRequest = {
  readonly ServicePrincipal?: ServicePrincipal;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListDelegatedServicesForAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: AccountId,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListDelegatedServicesForAccountRequest = {
  readonly AccountId: AccountId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListEffectivePolicyValidationErrorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: AccountId,
      PolicyType: EffectivePolicyType,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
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
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListInboundResponsibilityTransfersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Type: ResponsibilityTransferType,
      Id: Schema.optionalKey(ResponsibilityTransferId),
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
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
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListOrganizationalUnitsForParentRequest =
  ListAccountsForParentRequest;

export type ListOrganizationalUnitsForParentRequest = {
  readonly ParentId: ParentId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListOutboundResponsibilityTransfersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Type: ResponsibilityTransferType,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
  );

export type ListOutboundResponsibilityTransfersRequest = {
  readonly Type: ResponsibilityTransferType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filter: PolicyType,
    NextToken: Schema.optionalKey(NextToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type ListPoliciesRequest = {
  readonly Filter: PolicyType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListPoliciesForTargetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TargetId: PolicyTargetId,
      Filter: PolicyType,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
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
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListRootsRequest = ListAWSServiceAccessForOrganizationRequest;

export type ListRootsRequest = {
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListTargetsForPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PolicyId: PolicyId,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListTargetsForPolicyRequest = {
  readonly PolicyId: PolicyId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListChildrenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ParentId: ParentId,
    ChildType: ChildType,
    NextToken: Schema.optionalKey(NextToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(20).annotate({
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
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListCreateAccountStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      States: Schema.optionalKey(Schema.Array(CreateAccountState)),
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListCreateAccountStatusRequest = {
  readonly States?: ReadonlyArray<CreateAccountState>;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListParentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChildId: ChildId,
    NextToken: Schema.optionalKey(NextToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type ListParentsRequest = {
  readonly ChildId: ChildId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const Child = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ChildId),
    Type: Schema.optionalKey(ChildType),
  }).annotate({ identifier: "Child" }),
);

export type Child = {
  readonly Id?: ChildId;
  readonly Type?: ChildType;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: TaggableResourceId,
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceId: TaggableResourceId;
  readonly NextToken?: NextToken;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: TaggableResourceId,
    TagKeys: Schema.Array(TagKey),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceId: TaggableResourceId;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const HandshakeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActionType: Schema.optionalKey(ActionType),
    ParentHandshakeId: Schema.optionalKey(HandshakeId),
  }).annotate({ identifier: "HandshakeFilter" }),
);

export type HandshakeFilter = {
  readonly ActionType?: ActionType;
  readonly ParentHandshakeId?: HandshakeId;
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

export const CreateAccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(CreateAccountRequestId),
    AccountName: Schema.optionalKey(CreateAccountName),
    State: Schema.optionalKey(CreateAccountState),
    RequestedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CompletedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AccountId: Schema.optionalKey(AccountId),
    GovCloudAccountId: Schema.optionalKey(AccountId),
    FailureReason: Schema.optionalKey(CreateAccountFailureReason),
  }).annotate({ identifier: "CreateAccountStatus" }),
);

export type CreateAccountStatus = {
  readonly Id?: CreateAccountRequestId;
  readonly AccountName?: CreateAccountName;
  readonly State?: CreateAccountState;
  readonly RequestedTimestamp?: typeof Schema.Number.Type;
  readonly CompletedTimestamp?: typeof Schema.Number.Type;
  readonly AccountId?: AccountId;
  readonly GovCloudAccountId?: AccountId;
  readonly FailureReason?: CreateAccountFailureReason;
};

export const OrganizationalUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(OrganizationalUnitId),
    Arn: Schema.optionalKey(OrganizationalUnitArn),
    Name: Schema.optionalKey(OrganizationalUnitName),
    Path: Schema.optionalKey(Path),
  }).annotate({ identifier: "OrganizationalUnit" }),
);

export type OrganizationalUnit = {
  readonly Id?: OrganizationalUnitId;
  readonly Arn?: OrganizationalUnitArn;
  readonly Name?: OrganizationalUnitName;
  readonly Path?: Path;
};

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(AccountId),
    Arn: Schema.optionalKey(AccountArn),
    Email: Schema.optionalKey(Email),
    Name: Schema.optionalKey(AccountName),
    Status: Schema.optionalKey(AccountStatus),
    State: Schema.optionalKey(AccountState),
    Paths: Schema.optionalKey(Schema.Array(Path)),
    JoinedMethod: Schema.optionalKey(AccountJoinedMethod),
    JoinedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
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
  readonly JoinedTimestamp?: typeof Schema.Number.Type;
};

export const DelegatedAdministrator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(AccountId),
    Arn: Schema.optionalKey(AccountArn),
    Email: Schema.optionalKey(Email),
    Name: Schema.optionalKey(AccountName),
    Status: Schema.optionalKey(AccountStatus),
    State: Schema.optionalKey(AccountState),
    JoinedMethod: Schema.optionalKey(AccountJoinedMethod),
    JoinedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DelegationEnabledDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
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
  readonly JoinedTimestamp?: typeof Schema.Number.Type;
  readonly DelegationEnabledDate?: typeof Schema.Number.Type;
};

export const HandshakeParty = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: HandshakePartyId,
    Type: HandshakePartyType,
  }).annotate({ identifier: "HandshakeParty" }),
);

export type HandshakeParty = {
  readonly Id: HandshakePartyId;
  readonly Type: HandshakePartyType;
};

export const Parent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ParentId),
    Type: Schema.optionalKey(ParentType),
  }).annotate({ identifier: "Parent" }),
);

export type Parent = {
  readonly Id?: ParentId;
  readonly Type?: ParentType;
};

export const PolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(PolicyId),
    Arn: Schema.optionalKey(PolicyArn),
    Name: Schema.optionalKey(PolicyName),
    Description: Schema.optionalKey(PolicyDescription),
    Type: Schema.optionalKey(PolicyType),
    AwsManaged: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "PolicySummary" }),
);

export type PolicySummary = {
  readonly Id?: PolicyId;
  readonly Arn?: PolicyArn;
  readonly Name?: PolicyName;
  readonly Description?: PolicyDescription;
  readonly Type?: PolicyType;
  readonly AwsManaged?: typeof Schema.Boolean.Type;
};

export const PolicyTargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetId: Schema.optionalKey(PolicyTargetId),
    Arn: Schema.optionalKey(GenericArn),
    Name: Schema.optionalKey(TargetName),
    Type: Schema.optionalKey(TargetType),
  }).annotate({ identifier: "PolicyTargetSummary" }),
);

export type PolicyTargetSummary = {
  readonly TargetId?: PolicyTargetId;
  readonly Arn?: GenericArn;
  readonly Name?: TargetName;
  readonly Type?: TargetType;
};

export const HandshakeResource: Schema.Codec<HandshakeResource> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
      Type: Schema.optionalKey(HandshakeResourceType),
      Resources: Schema.optionalKey(
        Schema.Array(
          Schema.suspend(
            (): Schema.Codec<HandshakeResource> => HandshakeResource,
          ),
        ),
      ),
    }).annotate({ identifier: "HandshakeResource" }),
  );

export type HandshakeResource = {
  readonly Value?: typeof Schema.String.Type;
  readonly Type?: HandshakeResourceType;
  readonly Resources?: ReadonlyArray<HandshakeResource>;
};

export const PolicyTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(PolicyType),
    Status: Schema.optionalKey(PolicyTypeStatus),
  }).annotate({ identifier: "PolicyTypeSummary" }),
);

export type PolicyTypeSummary = {
  readonly Type?: PolicyType;
  readonly Status?: PolicyTypeStatus;
};

export const ResourcePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourcePolicyId),
    Arn: Schema.optionalKey(ResourcePolicyArn),
  }).annotate({ identifier: "ResourcePolicySummary" }),
);

export type ResourcePolicySummary = {
  readonly Id?: ResourcePolicyId;
  readonly Arn?: ResourcePolicyArn;
};

export const ListEffectivePolicyValidationErrorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.optionalKey(AccountId),
      PolicyType: Schema.optionalKey(EffectivePolicyType),
      Path: Schema.optionalKey(Path),
      EvaluationTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
      EffectivePolicyValidationErrors: Schema.optionalKey(
        Schema.Array(EffectivePolicyValidationError),
      ),
    }),
  );

export type ListEffectivePolicyValidationErrorsResponse = {
  readonly AccountId?: AccountId;
  readonly PolicyType?: EffectivePolicyType;
  readonly Path?: Path;
  readonly EvaluationTimestamp?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
  readonly EffectivePolicyValidationErrors?: ReadonlyArray<EffectivePolicyValidationError>;
};

export const ResponsibilityTransfer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(ResponsibilityTransferArn),
    Name: Schema.optionalKey(ResponsibilityTransferName),
    Id: Schema.optionalKey(ResponsibilityTransferId),
    Type: Schema.optionalKey(ResponsibilityTransferType),
    Status: Schema.optionalKey(ResponsibilityTransferStatus),
    Source: Schema.optionalKey(TransferParticipant),
    Target: Schema.optionalKey(TransferParticipant),
    StartTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ActiveHandshakeId: Schema.optionalKey(HandshakeId),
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
  readonly StartTimestamp?: typeof Schema.Number.Type;
  readonly EndTimestamp?: typeof Schema.Number.Type;
  readonly ActiveHandshakeId?: HandshakeId;
};

export const ListAWSServiceAccessForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EnabledServicePrincipals: Schema.optionalKey(
        Schema.Array(EnabledServicePrincipal),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListAWSServiceAccessForOrganizationResponse = {
  readonly EnabledServicePrincipals?: ReadonlyArray<EnabledServicePrincipal>;
  readonly NextToken?: NextToken;
};

export const ListDelegatedServicesForAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DelegatedServices: Schema.optionalKey(Schema.Array(DelegatedService)),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListDelegatedServicesForAccountResponse = {
  readonly DelegatedServices?: ReadonlyArray<DelegatedService>;
  readonly NextToken?: NextToken;
};

export const DescribeEffectivePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EffectivePolicy: Schema.optionalKey(EffectivePolicy),
    }),
);

export type DescribeEffectivePolicyResponse = {
  readonly EffectivePolicy?: EffectivePolicy;
};

export const ListChildrenResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Children: Schema.optionalKey(Schema.Array(Child)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListChildrenResponse = {
  readonly Children?: ReadonlyArray<Child>;
  readonly NextToken?: NextToken;
};

export const ListHandshakesForAccountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Filter: Schema.optionalKey(HandshakeFilter),
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type ListHandshakesForAccountRequest = {
  readonly Filter?: HandshakeFilter;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListHandshakesForOrganizationRequest =
  ListHandshakesForAccountRequest;

export type ListHandshakesForOrganizationRequest = {
  readonly Filter?: HandshakeFilter;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const CreateAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Email: Email,
    AccountName: CreateAccountName,
    RoleName: Schema.optionalKey(RoleName),
    IamUserAccessToBilling: Schema.optionalKey(IAMUserAccessToBilling),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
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
    Schema.Struct({
      ParentId: ParentId,
      Name: OrganizationalUnitName,
      Tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
);

export type CreateOrganizationalUnitRequest = {
  readonly ParentId: ParentId;
  readonly Name: OrganizationalUnitName;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Content: PolicyContent,
    Description: PolicyDescription,
    Name: PolicyName,
    Type: PolicyType,
    Tags: Schema.optionalKey(Schema.Array(Tag)),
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
    Schema.Struct({
      Tags: Schema.optionalKey(Schema.Array(Tag)),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NextToken?: NextToken;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Content: ResourcePolicyContent,
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type PutResourcePolicyRequest = {
  readonly Content: ResourcePolicyContent;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: TaggableResourceId,
    Tags: Schema.Array(Tag),
  }),
);

export type TagResourceRequest = {
  readonly ResourceId: TaggableResourceId;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateAccountResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreateAccountStatus: Schema.optionalKey(CreateAccountStatus),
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
    Schema.Struct({
      CreateAccountStatuses: Schema.optionalKey(
        Schema.Array(CreateAccountStatus),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListCreateAccountStatusResponse = {
  readonly CreateAccountStatuses?: ReadonlyArray<CreateAccountStatus>;
  readonly NextToken?: NextToken;
};

export const CreateOrganizationalUnitResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationalUnit: Schema.optionalKey(OrganizationalUnit),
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
    Schema.Struct({
      OrganizationalUnits: Schema.optionalKey(Schema.Array(OrganizationalUnit)),
      NextToken: Schema.optionalKey(NextToken),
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
  Schema.Struct({
    Account: Schema.optionalKey(Account),
  }),
);

export type DescribeAccountResponse = {
  readonly Account?: Account;
};

export const ListAccountsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Accounts: Schema.optionalKey(Schema.Array(Account)),
    NextToken: Schema.optionalKey(NextToken),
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
    Schema.Struct({
      Accounts: Schema.optionalKey(Schema.Array(Account)),
      PolicyType: Schema.optionalKey(EffectivePolicyType),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListAccountsWithInvalidEffectivePolicyResponse = {
  readonly Accounts?: ReadonlyArray<Account>;
  readonly PolicyType?: EffectivePolicyType;
  readonly NextToken?: NextToken;
};

export const ListDelegatedAdministratorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DelegatedAdministrators: Schema.optionalKey(
        Schema.Array(DelegatedAdministrator),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListDelegatedAdministratorsResponse = {
  readonly DelegatedAdministrators?: ReadonlyArray<DelegatedAdministrator>;
  readonly NextToken?: NextToken;
};

export const InviteAccountToOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Target: HandshakeParty,
      Notes: Schema.optionalKey(HandshakeNotes),
      Tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
  );

export type InviteAccountToOrganizationRequest = {
  readonly Target: HandshakeParty;
  readonly Notes?: HandshakeNotes;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const InviteOrganizationToTransferResponsibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Type: ResponsibilityTransferType,
      Target: HandshakeParty,
      Notes: Schema.optionalKey(HandshakeNotes),
      StartTimestamp: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      SourceName: ResponsibilityTransferName,
      Tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
  );

export type InviteOrganizationToTransferResponsibilityRequest = {
  readonly Type: ResponsibilityTransferType;
  readonly Target: HandshakeParty;
  readonly Notes?: HandshakeNotes;
  readonly StartTimestamp: typeof Schema.Number.Type;
  readonly SourceName: ResponsibilityTransferName;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListParentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Parents: Schema.optionalKey(Schema.Array(Parent)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListParentsResponse = {
  readonly Parents?: ReadonlyArray<Parent>;
  readonly NextToken?: NextToken;
};

export const ListPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Policies: Schema.optionalKey(Schema.Array(PolicySummary)),
    NextToken: Schema.optionalKey(NextToken),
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
  Schema.Struct({
    PolicySummary: Schema.optionalKey(PolicySummary),
    Content: Schema.optionalKey(PolicyContent),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = {
  readonly PolicySummary?: PolicySummary;
  readonly Content?: PolicyContent;
};

export const ListTargetsForPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Targets: Schema.optionalKey(Schema.Array(PolicyTargetSummary)),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListTargetsForPolicyResponse = {
  readonly Targets?: ReadonlyArray<PolicyTargetSummary>;
  readonly NextToken?: NextToken;
};

export const Handshake = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(HandshakeId),
    Arn: Schema.optionalKey(HandshakeArn),
    Parties: Schema.optionalKey(Schema.Array(HandshakeParty)),
    State: Schema.optionalKey(HandshakeState),
    RequestedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExpirationTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Action: Schema.optionalKey(ActionType),
    Resources: Schema.optionalKey(Schema.Array(HandshakeResource)),
  }).annotate({ identifier: "Handshake" }),
);

export type Handshake = {
  readonly Id?: HandshakeId;
  readonly Arn?: HandshakeArn;
  readonly Parties?: ReadonlyArray<HandshakeParty>;
  readonly State?: HandshakeState;
  readonly RequestedTimestamp?: typeof Schema.Number.Type;
  readonly ExpirationTimestamp?: typeof Schema.Number.Type;
  readonly Action?: ActionType;
  readonly Resources?: ReadonlyArray<HandshakeResource>;
};

export const Organization = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(OrganizationId),
    Arn: Schema.optionalKey(OrganizationArn),
    FeatureSet: Schema.optionalKey(OrganizationFeatureSet),
    MasterAccountArn: Schema.optionalKey(AccountArn),
    MasterAccountId: Schema.optionalKey(AccountId),
    MasterAccountEmail: Schema.optionalKey(Email),
    AvailablePolicyTypes: Schema.optionalKey(Schema.Array(PolicyTypeSummary)),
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
  Schema.Struct({
    Id: Schema.optionalKey(RootId),
    Arn: Schema.optionalKey(RootArn),
    Name: Schema.optionalKey(RootName),
    PolicyTypes: Schema.optionalKey(Schema.Array(PolicyTypeSummary)),
  }).annotate({ identifier: "Root" }),
);

export type Root = {
  readonly Id?: RootId;
  readonly Arn?: RootArn;
  readonly Name?: RootName;
  readonly PolicyTypes?: ReadonlyArray<PolicyTypeSummary>;
};

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourcePolicySummary: Schema.optionalKey(ResourcePolicySummary),
    Content: Schema.optionalKey(ResourcePolicyContent),
  }).annotate({ identifier: "ResourcePolicy" }),
);

export type ResourcePolicy = {
  readonly ResourcePolicySummary?: ResourcePolicySummary;
  readonly Content?: ResourcePolicyContent;
};

export const DescribeResponsibilityTransferResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResponsibilityTransfer: Schema.optionalKey(ResponsibilityTransfer),
    }),
  );

export type DescribeResponsibilityTransferResponse = {
  readonly ResponsibilityTransfer?: ResponsibilityTransfer;
};

export const ListInboundResponsibilityTransfersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResponsibilityTransfers: Schema.optionalKey(
        Schema.Array(ResponsibilityTransfer),
      ),
      NextToken: Schema.optionalKey(NextToken),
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
  Schema.Struct({
    Policy: Schema.optionalKey(Policy),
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
  Schema.Struct({
    Handshake: Schema.optionalKey(Handshake),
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
    Schema.Struct({
      Handshakes: Schema.optionalKey(Schema.Array(Handshake)),
      NextToken: Schema.optionalKey(NextToken),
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
  Schema.Struct({
    Organization: Schema.optionalKey(Organization),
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
  Schema.Struct({
    Root: Schema.optionalKey(Root),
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
  Schema.Struct({
    Roots: Schema.optionalKey(Schema.Array(Root)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListRootsResponse = {
  readonly Roots?: ReadonlyArray<Root>;
  readonly NextToken?: NextToken;
};

export const DescribeResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourcePolicy: Schema.optionalKey(ResourcePolicy),
    }),
);

export type DescribeResourcePolicyResponse = {
  readonly ResourcePolicy?: ResourcePolicy;
};

export const PutResourcePolicyResponse = DescribeResourcePolicyResponse;

export type PutResourcePolicyResponse = {
  readonly ResourcePolicy?: ResourcePolicy;
};
