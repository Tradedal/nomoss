// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type HandshakePartyType = "ACCOUNT" | "ORGANIZATION" | "EMAIL";

export const HandshakePartyType = Schema.Literals([
  "ACCOUNT",
  "ORGANIZATION",
  "EMAIL",
]).annotate({ identifier: "HandshakePartyType" });

export type HandshakeParty = {
  readonly Id: string;
  readonly Type: HandshakePartyType;
};

export const HandshakeParty = Schema.Struct({
  Id: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  Type: HandshakePartyType,
}).annotate({ identifier: "HandshakeParty" });

export type HandshakeState =
  | "REQUESTED"
  | "OPEN"
  | "CANCELED"
  | "ACCEPTED"
  | "DECLINED"
  | "EXPIRED";

export const HandshakeState = Schema.Literals([
  "REQUESTED",
  "OPEN",
  "CANCELED",
  "ACCEPTED",
  "DECLINED",
  "EXPIRED",
]).annotate({ identifier: "HandshakeState" });

export type ActionType =
  | "INVITE"
  | "ENABLE_ALL_FEATURES"
  | "APPROVE_ALL_FEATURES"
  | "ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE"
  | "TRANSFER_RESPONSIBILITY";

export const ActionType = Schema.Literals([
  "INVITE",
  "ENABLE_ALL_FEATURES",
  "APPROVE_ALL_FEATURES",
  "ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE",
  "TRANSFER_RESPONSIBILITY",
]).annotate({ identifier: "ActionType" });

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

export const HandshakeResourceType = Schema.Literals([
  "ACCOUNT",
  "ORGANIZATION",
  "ORGANIZATION_FEATURE_SET",
  "EMAIL",
  "MASTER_EMAIL",
  "MASTER_NAME",
  "NOTES",
  "PARENT_HANDSHAKE",
  "RESPONSIBILITY_TRANSFER",
  "TRANSFER_START_TIMESTAMP",
  "TRANSFER_TYPE",
  "MANAGEMENT_ACCOUNT",
  "MANAGEMENT_EMAIL",
  "MANAGEMENT_NAME",
]).annotate({ identifier: "HandshakeResourceType" });

export type HandshakeResource = {
  readonly Value?: string;
  readonly Type?: HandshakeResourceType;
  readonly Resources?: globalThis.ReadonlyArray<HandshakeResource>;
};

export const HandshakeResource = Schema.Struct({
  Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  Type: Schema.optionalKey(HandshakeResourceType),
  Resources: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<HandshakeResource> => HandshakeResource),
    ),
  ),
}).annotate({ identifier: "HandshakeResource" });

export type Handshake = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Parties?: globalThis.ReadonlyArray<HandshakeParty>;
  readonly State?: HandshakeState;
  readonly RequestedTimestamp?: number;
  readonly ExpirationTimestamp?: number;
  readonly Action?: ActionType;
  readonly Resources?: globalThis.ReadonlyArray<HandshakeResource>;
};

export const Handshake = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(34).annotate({
          expected: "a string with at most 34 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^h-[0-9a-z]{8,32}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^h-[0-9a-z]{8,32}$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:organizations::\\d{12}:handshake\\/o-[a-z0-9]{10,32}\\/[a-z_]{1,32}\\/h-[0-9a-z]{8,32}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:organizations::\\d{12}:handshake\\/o-[a-z0-9]{10,32}\\/[a-z_]{1,32}\\/h-[0-9a-z]{8,32}$",
      }),
    ),
  ),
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
}).annotate({ identifier: "Handshake" });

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

export const InvalidInputExceptionReason = Schema.Literals([
  "INVALID_PARTY_TYPE_TARGET",
  "INVALID_SYNTAX_ORGANIZATION_ARN",
  "INVALID_SYNTAX_POLICY_ID",
  "INVALID_ENUM",
  "INVALID_ENUM_POLICY_TYPE",
  "INVALID_LIST_MEMBER",
  "MAX_LENGTH_EXCEEDED",
  "MAX_VALUE_EXCEEDED",
  "MIN_LENGTH_EXCEEDED",
  "MIN_VALUE_EXCEEDED",
  "IMMUTABLE_POLICY",
  "INVALID_PATTERN",
  "INVALID_PATTERN_TARGET_ID",
  "INPUT_REQUIRED",
  "INVALID_NEXT_TOKEN",
  "MAX_LIMIT_EXCEEDED_FILTER",
  "MOVING_ACCOUNT_BETWEEN_DIFFERENT_ROOTS",
  "INVALID_FULL_NAME_TARGET",
  "UNRECOGNIZED_SERVICE_PRINCIPAL",
  "INVALID_ROLE_NAME",
  "INVALID_SYSTEM_TAGS_PARAMETER",
  "DUPLICATE_TAG_KEY",
  "TARGET_NOT_SUPPORTED",
  "INVALID_EMAIL_ADDRESS_TARGET",
  "INVALID_RESOURCE_POLICY_JSON",
  "INVALID_PRINCIPAL",
  "UNSUPPORTED_ACTION_IN_RESOURCE_POLICY",
  "UNSUPPORTED_POLICY_TYPE_IN_RESOURCE_POLICY",
  "UNSUPPORTED_RESOURCE_IN_RESOURCE_POLICY",
  "NON_DETACHABLE_POLICY",
  "CALLER_REQUIRED_FIELD_MISSING",
  "UNSUPPORTED_ACTION_IN_RESPONSIBILITY_TRANSFER",
  "START_DATE_NOT_BEGINNING_OF_MONTH",
  "START_DATE_NOT_BEGINNING_OF_DAY",
  "START_DATE_TOO_EARLY",
  "START_DATE_TOO_LATE",
  "INVALID_START_DATE",
  "END_DATE_NOT_END_OF_MONTH",
  "END_DATE_TOO_EARLY",
  "END_DATE_TOO_LATE",
  "INVALID_END_DATE",
]).annotate({ identifier: "InvalidInputExceptionReason" });

export type AccessDeniedForDependencyExceptionReason =
  "ACCESS_DENIED_DURING_CREATE_SERVICE_LINKED_ROLE";

export const AccessDeniedForDependencyExceptionReason = Schema.Literal(
  "ACCESS_DENIED_DURING_CREATE_SERVICE_LINKED_ROLE",
).annotate({ identifier: "AccessDeniedForDependencyExceptionReason" });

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

export const ConstraintViolationExceptionReason = Schema.Literals([
  "ACCOUNT_NUMBER_LIMIT_EXCEEDED",
  "HANDSHAKE_RATE_LIMIT_EXCEEDED",
  "OU_NUMBER_LIMIT_EXCEEDED",
  "OU_DEPTH_LIMIT_EXCEEDED",
  "POLICY_NUMBER_LIMIT_EXCEEDED",
  "POLICY_CONTENT_LIMIT_EXCEEDED",
  "MAX_POLICY_TYPE_ATTACHMENT_LIMIT_EXCEEDED",
  "MIN_POLICY_TYPE_ATTACHMENT_LIMIT_EXCEEDED",
  "ACCOUNT_CANNOT_LEAVE_ORGANIZATION",
  "ACCOUNT_CANNOT_LEAVE_WITHOUT_EULA",
  "ACCOUNT_CANNOT_LEAVE_WITHOUT_PHONE_VERIFICATION",
  "MASTER_ACCOUNT_PAYMENT_INSTRUMENT_REQUIRED",
  "MEMBER_ACCOUNT_PAYMENT_INSTRUMENT_REQUIRED",
  "ACCOUNT_CREATION_RATE_LIMIT_EXCEEDED",
  "MASTER_ACCOUNT_ADDRESS_DOES_NOT_MATCH_MARKETPLACE",
  "MASTER_ACCOUNT_MISSING_CONTACT_INFO",
  "MASTER_ACCOUNT_NOT_GOVCLOUD_ENABLED",
  "ORGANIZATION_NOT_IN_ALL_FEATURES_MODE",
  "CREATE_ORGANIZATION_IN_BILLING_MODE_UNSUPPORTED_REGION",
  "EMAIL_VERIFICATION_CODE_EXPIRED",
  "WAIT_PERIOD_ACTIVE",
  "MAX_TAG_LIMIT_EXCEEDED",
  "TAG_POLICY_VIOLATION",
  "MAX_DELEGATED_ADMINISTRATORS_FOR_SERVICE_LIMIT_EXCEEDED",
  "CANNOT_REGISTER_MASTER_AS_DELEGATED_ADMINISTRATOR",
  "CANNOT_REMOVE_DELEGATED_ADMINISTRATOR_FROM_ORG",
  "DELEGATED_ADMINISTRATOR_EXISTS_FOR_THIS_SERVICE",
  "POLICY_TYPE_ENABLED_FOR_THIS_SERVICE",
  "MASTER_ACCOUNT_MISSING_BUSINESS_LICENSE",
  "CANNOT_CLOSE_MANAGEMENT_ACCOUNT",
  "CLOSE_ACCOUNT_QUOTA_EXCEEDED",
  "CLOSE_ACCOUNT_REQUESTS_LIMIT_EXCEEDED",
  "SERVICE_ACCESS_NOT_ENABLED",
  "INVALID_PAYMENT_INSTRUMENT",
  "ACCOUNT_CREATION_NOT_COMPLETE",
  "CANNOT_REGISTER_SUSPENDED_ACCOUNT_AS_DELEGATED_ADMINISTRATOR",
  "ALL_FEATURES_MIGRATION_ORGANIZATION_SIZE_LIMIT_EXCEEDED",
  "RESPONSIBILITY_TRANSFER_MAX_LEVEL_VIOLATION",
  "RESPONSIBILITY_TRANSFER_MAX_INBOUND_QUOTA_VIOLATION",
  "RESPONSIBILITY_TRANSFER_MAX_OUTBOUND_QUOTA_VIOLATION",
  "RESPONSIBILITY_TRANSFER_MAX_TRANSFERS_QUOTA_VIOLATION",
  "ACTIVE_RESPONSIBILITY_TRANSFER_PROCESS",
  "TRANSFER_RESPONSIBILITY_TARGET_DELETION_IN_PROGRESS",
  "TRANSFER_RESPONSIBILITY_SOURCE_DELETION_IN_PROGRESS",
  "UNSUPPORTED_PRICING",
  "UNMET_BILLING_PREREQUISITE",
  "ACCOUNT_NOT_ACTIVE_FOR_TRANSFER_RESPONSIBILITY",
  "TRANSFER_RESPONSIBILITY_UPDATE_NOT_ALLOWED",
]).annotate({ identifier: "ConstraintViolationExceptionReason" });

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

export const HandshakeConstraintViolationExceptionReason = Schema.Literals([
  "ACCOUNT_NUMBER_LIMIT_EXCEEDED",
  "HANDSHAKE_RATE_LIMIT_EXCEEDED",
  "ALREADY_IN_AN_ORGANIZATION",
  "ORGANIZATION_ALREADY_HAS_ALL_FEATURES",
  "ORGANIZATION_IS_ALREADY_PENDING_ALL_FEATURES_MIGRATION",
  "INVITE_DISABLED_DURING_ENABLE_ALL_FEATURES",
  "PAYMENT_INSTRUMENT_REQUIRED",
  "ORGANIZATION_FROM_DIFFERENT_SELLER_OF_RECORD",
  "ORGANIZATION_MEMBERSHIP_CHANGE_RATE_LIMIT_EXCEEDED",
  "MANAGEMENT_ACCOUNT_EMAIL_NOT_VERIFIED",
  "RESPONSIBILITY_TRANSFER_ALREADY_EXISTS",
  "SOURCE_AND_TARGET_CANNOT_MATCH",
  "UNUSED_PREPAYMENT_BALANCE",
  "LEGACY_PERMISSIONS_STILL_IN_USE",
  "PAST_DUE_INVOICE",
  "TARGET_ACCOUNT_VALIDATION_FAILURE",
]).annotate({ identifier: "HandshakeConstraintViolationExceptionReason" });

export type IAMUserAccessToBilling = "ALLOW" | "DENY";

export const IAMUserAccessToBilling = Schema.Literals([
  "ALLOW",
  "DENY",
]).annotate({ identifier: "IAMUserAccessToBilling" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({ identifier: "Tag" });

export type CreateAccountState = "IN_PROGRESS" | "SUCCEEDED" | "FAILED";

export const CreateAccountState = Schema.Literals([
  "IN_PROGRESS",
  "SUCCEEDED",
  "FAILED",
]).annotate({ identifier: "CreateAccountState" });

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

export const CreateAccountFailureReason = Schema.Literals([
  "ACCOUNT_LIMIT_EXCEEDED",
  "EMAIL_ALREADY_EXISTS",
  "INVALID_ADDRESS",
  "INVALID_EMAIL",
  "CONCURRENT_ACCOUNT_MODIFICATION",
  "INTERNAL_FAILURE",
  "GOVCLOUD_ACCOUNT_ALREADY_EXISTS",
  "MISSING_BUSINESS_VALIDATION",
  "FAILED_BUSINESS_VALIDATION",
  "PENDING_BUSINESS_VALIDATION",
  "INVALID_IDENTITY_FOR_BUSINESS_VALIDATION",
  "UNKNOWN_BUSINESS_VALIDATION",
  "MISSING_PAYMENT_INSTRUMENT",
  "INVALID_PAYMENT_INSTRUMENT",
  "UPDATE_EXISTING_RESOURCE_POLICY_WITH_TAGS_NOT_SUPPORTED",
]).annotate({ identifier: "CreateAccountFailureReason" });

export type CreateAccountStatus = {
  readonly Id?: string;
  readonly AccountName?: string;
  readonly State?: CreateAccountState;
  readonly RequestedTimestamp?: number;
  readonly CompletedTimestamp?: number;
  readonly AccountId?: string;
  readonly GovCloudAccountId?: string;
  readonly FailureReason?: CreateAccountFailureReason;
};

export const CreateAccountStatus = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^car-[a-z0-9]{8,32}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^car-[a-z0-9]{8,32}$",
        }),
      ),
  ),
  AccountName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u007E]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u007E]+$",
        }),
      ),
  ),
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
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  GovCloudAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  FailureReason: Schema.optionalKey(CreateAccountFailureReason),
}).annotate({ identifier: "CreateAccountStatus" });

export type OrganizationFeatureSet = "ALL" | "CONSOLIDATED_BILLING";

export const OrganizationFeatureSet = Schema.Literals([
  "ALL",
  "CONSOLIDATED_BILLING",
]).annotate({ identifier: "OrganizationFeatureSet" });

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

export const PolicyType = Schema.Literals([
  "SERVICE_CONTROL_POLICY",
  "RESOURCE_CONTROL_POLICY",
  "TAG_POLICY",
  "BACKUP_POLICY",
  "AISERVICES_OPT_OUT_POLICY",
  "CHATBOT_POLICY",
  "DECLARATIVE_POLICY_EC2",
  "SECURITYHUB_POLICY",
  "INSPECTOR_POLICY",
  "UPGRADE_ROLLOUT_POLICY",
  "BEDROCK_POLICY",
  "S3_POLICY",
  "NETWORK_SECURITY_DIRECTOR_POLICY",
  "GUARDDUTY_POLICY",
]).annotate({ identifier: "PolicyType" });

export type PolicyTypeStatus = "ENABLED" | "PENDING_ENABLE" | "PENDING_DISABLE";

export const PolicyTypeStatus = Schema.Literals([
  "ENABLED",
  "PENDING_ENABLE",
  "PENDING_DISABLE",
]).annotate({ identifier: "PolicyTypeStatus" });

export type PolicyTypeSummary = {
  readonly Type?: PolicyType;
  readonly Status?: PolicyTypeStatus;
};

export const PolicyTypeSummary = Schema.Struct({
  Type: Schema.optionalKey(PolicyType),
  Status: Schema.optionalKey(PolicyTypeStatus),
}).annotate({ identifier: "PolicyTypeSummary" });

export type Organization = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly FeatureSet?: OrganizationFeatureSet;
  readonly MasterAccountArn?: string;
  readonly MasterAccountId?: string;
  readonly MasterAccountEmail?: string;
  readonly AvailablePolicyTypes?: globalThis.ReadonlyArray<PolicyTypeSummary>;
};

export const Organization = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
      }),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}$",
      }),
    ),
  ),
  FeatureSet: Schema.optionalKey(OrganizationFeatureSet),
  MasterAccountArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}$",
      }),
    ),
  ),
  MasterAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  MasterAccountEmail: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        }),
      ),
  ),
  AvailablePolicyTypes: Schema.optionalKey(Schema.Array(PolicyTypeSummary)),
}).annotate({ identifier: "Organization" });

export type OrganizationalUnit = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly Path?: string;
};

export const OrganizationalUnit = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(68).annotate({
          expected: "a string with at most 68 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  Path: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/$",
      }),
    ),
  ),
}).annotate({ identifier: "OrganizationalUnit" });

export type PolicySummary = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly Type?: PolicyType;
  readonly AwsManaged?: boolean;
};

export const PolicySummary = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(130).annotate({
          expected: "a string with at most 130 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^p-[0-9a-zA-Z_]{8,128}$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws:organizations::\\d{12}:policy\\/o-[a-z0-9]{10,32}\\/[0-9a-z_]+\\/p-[0-9a-z]{10,32})|(arn:aws:organizations::aws:policy\\/[0-9a-z_]+\\/p-[0-9a-zA-Z_]{10,128})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws:organizations::\\d{12}:policy\\/o-[a-z0-9]{10,32}\\/[0-9a-z_]+\\/p-[0-9a-z]{10,32})|(arn:aws:organizations::aws:policy\\/[0-9a-z_]+\\/p-[0-9a-zA-Z_]{10,128})$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  Type: Schema.optionalKey(PolicyType),
  AwsManaged: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "PolicySummary" });

export type Policy = {
  readonly PolicySummary?: PolicySummary;
  readonly Content?: string;
};

export const Policy = Schema.Struct({
  PolicySummary: Schema.optionalKey(PolicySummary),
  Content: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  ),
}).annotate({ identifier: "Policy" });

export type AccountStatus = "ACTIVE" | "SUSPENDED" | "PENDING_CLOSURE";

export const AccountStatus = Schema.Literals([
  "ACTIVE",
  "SUSPENDED",
  "PENDING_CLOSURE",
]).annotate({ identifier: "AccountStatus" });

export type AccountState =
  | "PENDING_ACTIVATION"
  | "ACTIVE"
  | "SUSPENDED"
  | "PENDING_CLOSURE"
  | "CLOSED";

export const AccountState = Schema.Literals([
  "PENDING_ACTIVATION",
  "ACTIVE",
  "SUSPENDED",
  "PENDING_CLOSURE",
  "CLOSED",
]).annotate({ identifier: "AccountState" });

export type AccountJoinedMethod = "INVITED" | "CREATED";

export const AccountJoinedMethod = Schema.Literals([
  "INVITED",
  "CREATED",
]).annotate({ identifier: "AccountJoinedMethod" });

export type Account = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Email?: string;
  readonly Name?: string;
  readonly Status?: AccountStatus;
  readonly State?: AccountState;
  readonly Paths?: globalThis.ReadonlyArray<string>;
  readonly JoinedMethod?: AccountJoinedMethod;
  readonly JoinedTimestamp?: number;
};

export const Account = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}$",
      }),
    ),
  ),
  Email: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  Status: Schema.optionalKey(AccountStatus),
  State: Schema.optionalKey(AccountState),
  Paths: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/$",
        }),
      ),
    ),
  ),
  JoinedMethod: Schema.optionalKey(AccountJoinedMethod),
  JoinedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Account" });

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

export const EffectivePolicyType = Schema.Literals([
  "TAG_POLICY",
  "BACKUP_POLICY",
  "AISERVICES_OPT_OUT_POLICY",
  "CHATBOT_POLICY",
  "DECLARATIVE_POLICY_EC2",
  "SECURITYHUB_POLICY",
  "INSPECTOR_POLICY",
  "UPGRADE_ROLLOUT_POLICY",
  "BEDROCK_POLICY",
  "S3_POLICY",
  "NETWORK_SECURITY_DIRECTOR_POLICY",
  "GUARDDUTY_POLICY",
]).annotate({ identifier: "EffectivePolicyType" });

export type EffectivePolicy = {
  readonly PolicyContent?: string;
  readonly LastUpdatedTimestamp?: number;
  readonly TargetId?: string;
  readonly PolicyType?: EffectivePolicyType;
};

export const EffectivePolicy = Schema.Struct({
  PolicyContent: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  ),
  LastUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  TargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
        }),
      ),
  ),
  PolicyType: Schema.optionalKey(EffectivePolicyType),
}).annotate({ identifier: "EffectivePolicy" });

export type ResourcePolicySummary = {
  readonly Id?: string;
  readonly Arn?: string;
};

export const ResourcePolicySummary = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131).annotate({
          expected: "a string with at most 131 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^rp-[0-9a-zA-Z_]{4,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^rp-[0-9a-zA-Z_]{4,128}$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:resourcepolicy\\/o-[a-z0-9]{10,32}\\/rp-[0-9a-zA-Z_]{4,128}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:resourcepolicy\\/o-[a-z0-9]{10,32}\\/rp-[0-9a-zA-Z_]{4,128}$",
      }),
    ),
  ),
}).annotate({ identifier: "ResourcePolicySummary" });

export type ResourcePolicy = {
  readonly ResourcePolicySummary?: ResourcePolicySummary;
  readonly Content?: string;
};

export const ResourcePolicy = Schema.Struct({
  ResourcePolicySummary: Schema.optionalKey(ResourcePolicySummary),
  Content: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(40000).annotate({
          expected: "a string with at most 40000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
}).annotate({ identifier: "ResourcePolicy" });

export type ResponsibilityTransferType = "BILLING";

export const ResponsibilityTransferType = Schema.Literal("BILLING").annotate({
  identifier: "ResponsibilityTransferType",
});

export type ResponsibilityTransferStatus =
  | "REQUESTED"
  | "DECLINED"
  | "CANCELED"
  | "EXPIRED"
  | "ACCEPTED"
  | "WITHDRAWN";

export const ResponsibilityTransferStatus = Schema.Literals([
  "REQUESTED",
  "DECLINED",
  "CANCELED",
  "EXPIRED",
  "ACCEPTED",
  "WITHDRAWN",
]).annotate({ identifier: "ResponsibilityTransferStatus" });

export type TransferParticipant = {
  readonly ManagementAccountId?: string;
  readonly ManagementAccountEmail?: string;
};

export const TransferParticipant = Schema.Struct({
  ManagementAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  ManagementAccountEmail: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        }),
      ),
  ),
}).annotate({ identifier: "TransferParticipant" });

export type ResponsibilityTransfer = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly Id?: string;
  readonly Type?: ResponsibilityTransferType;
  readonly Status?: ResponsibilityTransferStatus;
  readonly Source?: TransferParticipant;
  readonly Target?: TransferParticipant;
  readonly StartTimestamp?: number;
  readonly EndTimestamp?: number;
  readonly ActiveHandshakeId?: string;
};

export const ResponsibilityTransfer = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:transfer\\/o-[a-z0-9]{10,32}\\/(billing)\\/(inbound|outbound)\\/rt-[0-9a-z]{8,32}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:transfer\\/o-[a-z0-9]{10,32}\\/(billing)\\/(inbound|outbound)\\/rt-[0-9a-z]{8,32}$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[ -~]+$",
        }),
      ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^rt-[0-9a-z]{8,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^rt-[0-9a-z]{8,32}$",
      }),
    ),
  ),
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
  ActiveHandshakeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(34).annotate({
          expected: "a string with at most 34 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^h-[0-9a-z]{8,32}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^h-[0-9a-z]{8,32}$",
        }),
      ),
  ),
}).annotate({ identifier: "ResponsibilityTransfer" });

export type Root = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly PolicyTypes?: globalThis.ReadonlyArray<PolicyTypeSummary>;
};

export const Root = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(34).annotate({
          expected: "a string with at most 34 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^r-[0-9a-z]{4,32}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^r-[0-9a-z]{4,32}$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:organizations::\\d{12}:root\\/o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:organizations::\\d{12}:root\\/o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  PolicyTypes: Schema.optionalKey(Schema.Array(PolicyTypeSummary)),
}).annotate({ identifier: "Root" });

export type EnabledServicePrincipal = {
  readonly ServicePrincipal?: string;
  readonly DateEnabled?: number;
};

export const EnabledServicePrincipal = Schema.Struct({
  ServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]*$" },
        ),
      ),
  ),
  DateEnabled: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "EnabledServicePrincipal" });

export type ChildType = "ACCOUNT" | "ORGANIZATIONAL_UNIT";

export const ChildType = Schema.Literals([
  "ACCOUNT",
  "ORGANIZATIONAL_UNIT",
]).annotate({ identifier: "ChildType" });

export type Child = { readonly Id?: string; readonly Type?: ChildType };

export const Child = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
        }),
      ),
  ),
  Type: Schema.optionalKey(ChildType),
}).annotate({ identifier: "Child" });

export type DelegatedAdministrator = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Email?: string;
  readonly Name?: string;
  readonly Status?: AccountStatus;
  readonly State?: AccountState;
  readonly JoinedMethod?: AccountJoinedMethod;
  readonly JoinedTimestamp?: number;
  readonly DelegationEnabledDate?: number;
};

export const DelegatedAdministrator = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}$",
      }),
    ),
  ),
  Email: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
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
}).annotate({ identifier: "DelegatedAdministrator" });

export type DelegatedService = {
  readonly ServicePrincipal?: string;
  readonly DelegationEnabledDate?: number;
};

export const DelegatedService = Schema.Struct({
  ServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]*$" },
        ),
      ),
  ),
  DelegationEnabledDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "DelegatedService" });

export type EffectivePolicyValidationError = {
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
  readonly PathToError?: string;
  readonly ContributingPolicies?: globalThis.ReadonlyArray<string>;
};

export const EffectivePolicyValidationError = Schema.Struct({
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
  PathToError: Schema.optionalKey(Schema.String),
  ContributingPolicies: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(130).annotate({
            expected: "a string with at most 130 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^p-[0-9a-zA-Z_]{8,128}$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "EffectivePolicyValidationError" });

export type HandshakeFilter = {
  readonly ActionType?: ActionType;
  readonly ParentHandshakeId?: string;
};

export const HandshakeFilter = Schema.Struct({
  ActionType: Schema.optionalKey(ActionType),
  ParentHandshakeId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(34).annotate({
          expected: "a string with at most 34 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^h-[0-9a-z]{8,32}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^h-[0-9a-z]{8,32}$",
        }),
      ),
  ),
}).annotate({ identifier: "HandshakeFilter" });

export type ParentType = "ROOT" | "ORGANIZATIONAL_UNIT";

export const ParentType = Schema.Literals([
  "ROOT",
  "ORGANIZATIONAL_UNIT",
]).annotate({ identifier: "ParentType" });

export type Parent = { readonly Id?: string; readonly Type?: ParentType };

export const Parent = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
        }),
      ),
  ),
  Type: Schema.optionalKey(ParentType),
}).annotate({ identifier: "Parent" });

export type TargetType = "ACCOUNT" | "ORGANIZATIONAL_UNIT" | "ROOT";

export const TargetType = Schema.Literals([
  "ACCOUNT",
  "ORGANIZATIONAL_UNIT",
  "ROOT",
]).annotate({ identifier: "TargetType" });

export type PolicyTargetSummary = {
  readonly TargetId?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly Type?: TargetType;
};

export const PolicyTargetSummary = Schema.Struct({
  TargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:aws:organizations::.+:.+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^arn:aws:organizations::.+:.+$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Type: Schema.optionalKey(TargetType),
}).annotate({ identifier: "PolicyTargetSummary" });

export type AcceptHandshakeRequest = { readonly HandshakeId: string };

export const AcceptHandshakeRequest = Schema.Struct({
  HandshakeId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(34).annotate({
        expected: "a string with at most 34 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^h-[0-9a-z]{8,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^h-[0-9a-z]{8,32}$",
      }),
    ),
});

export type AcceptHandshakeResponse = { readonly Handshake?: Handshake };

export const AcceptHandshakeResponse = Schema.Struct({
  Handshake: Schema.optionalKey(Handshake),
});

export type InvalidInputException = {
  readonly Message?: string;
  readonly Reason?: InvalidInputExceptionReason;
};

export const InvalidInputException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  Reason: Schema.optionalKey(InvalidInputExceptionReason),
});

export type AccessDeniedException = { readonly Message?: string };

export const AccessDeniedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AccessDeniedForDependencyException = {
  readonly Message?: string;
  readonly Reason?: AccessDeniedForDependencyExceptionReason;
};

export const AccessDeniedForDependencyException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  Reason: Schema.optionalKey(AccessDeniedForDependencyExceptionReason),
});

export type AWSOrganizationsNotInUseException = { readonly Message?: string };

export const AWSOrganizationsNotInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type HandshakeNotFoundException = { readonly Message?: string };

export const HandshakeNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ConcurrentModificationException = { readonly Message?: string };

export const ConcurrentModificationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ConstraintViolationException = {
  readonly Message?: string;
  readonly Reason?: ConstraintViolationExceptionReason;
};

export const ConstraintViolationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  Reason: Schema.optionalKey(ConstraintViolationExceptionReason),
});

export type HandshakeAlreadyInStateException = { readonly Message?: string };

export const HandshakeAlreadyInStateException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type HandshakeConstraintViolationException = {
  readonly Message?: string;
  readonly Reason?: HandshakeConstraintViolationExceptionReason;
};

export const HandshakeConstraintViolationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  Reason: Schema.optionalKey(HandshakeConstraintViolationExceptionReason),
});

export type InvalidHandshakeTransitionException = { readonly Message?: string };

export const InvalidHandshakeTransitionException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type MasterCannotLeaveOrganizationException = {
  readonly Message?: string;
};

export const MasterCannotLeaveOrganizationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyRequestsException = {
  readonly Type?: string;
  readonly Message?: string;
};

export const TooManyRequestsException = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
});

export type ServiceException = { readonly Message?: string };

export const ServiceException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AttachPolicyRequest = {
  readonly PolicyId: string;
  readonly TargetId: string;
};

export const AttachPolicyRequest = Schema.Struct({
  PolicyId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(130).annotate({
        expected: "a string with at most 130 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^p-[0-9a-zA-Z_]{8,128}$",
      }),
    ),
  TargetId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
});

export type PolicyChangesInProgressException = { readonly Message?: string };

export const PolicyChangesInProgressException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UnsupportedAPIEndpointException = { readonly Message?: string };

export const UnsupportedAPIEndpointException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PolicyNotFoundException = { readonly Message?: string };

export const PolicyNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TargetNotFoundException = { readonly Message?: string };

export const TargetNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicatePolicyAttachmentException = { readonly Message?: string };

export const DuplicatePolicyAttachmentException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PolicyTypeNotEnabledException = { readonly Message?: string };

export const PolicyTypeNotEnabledException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CancelHandshakeRequest = { readonly HandshakeId: string };

export const CancelHandshakeRequest = Schema.Struct({
  HandshakeId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(34).annotate({
        expected: "a string with at most 34 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^h-[0-9a-z]{8,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^h-[0-9a-z]{8,32}$",
      }),
    ),
});

export type CancelHandshakeResponse = { readonly Handshake?: Handshake };

export const CancelHandshakeResponse = Schema.Struct({
  Handshake: Schema.optionalKey(Handshake),
});

export type CloseAccountRequest = { readonly AccountId: string };

export const CloseAccountRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type AccountNotFoundException = { readonly Message?: string };

export const AccountNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AccountAlreadyClosedException = { readonly Message?: string };

export const AccountAlreadyClosedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ConflictException = { readonly Message?: string };

export const ConflictException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateAccountRequest = {
  readonly Email: string;
  readonly AccountName: string;
  readonly RoleName?: string;
  readonly IamUserAccessToBilling?: IAMUserAccessToBilling;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateAccountRequest = Schema.Struct({
  Email: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
      }),
    ),
  AccountName: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\u0020-\\u007E]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\u0020-\\u007E]+$",
      }),
    ),
  RoleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@-]{1,64}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@-]{1,64}$",
        }),
      ),
  ),
  IamUserAccessToBilling: Schema.optionalKey(IAMUserAccessToBilling),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateAccountResponse = {
  readonly CreateAccountStatus?: CreateAccountStatus;
};

export const CreateAccountResponse = Schema.Struct({
  CreateAccountStatus: Schema.optionalKey(CreateAccountStatus),
});

export type FinalizingOrganizationException = { readonly Message?: string };

export const FinalizingOrganizationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateGovCloudAccountRequest = {
  readonly Email: string;
  readonly AccountName: string;
  readonly RoleName?: string;
  readonly IamUserAccessToBilling?: IAMUserAccessToBilling;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateGovCloudAccountRequest = Schema.Struct({
  Email: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
      }),
    ),
  AccountName: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\u0020-\\u007E]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\u0020-\\u007E]+$",
      }),
    ),
  RoleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@-]{1,64}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@-]{1,64}$",
        }),
      ),
  ),
  IamUserAccessToBilling: Schema.optionalKey(IAMUserAccessToBilling),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateGovCloudAccountResponse = {
  readonly CreateAccountStatus?: CreateAccountStatus;
};

export const CreateGovCloudAccountResponse = Schema.Struct({
  CreateAccountStatus: Schema.optionalKey(CreateAccountStatus),
});

export type CreateOrganizationRequest = {
  readonly FeatureSet?: OrganizationFeatureSet;
};

export const CreateOrganizationRequest = Schema.Struct({
  FeatureSet: Schema.optionalKey(OrganizationFeatureSet),
});

export type CreateOrganizationResponse = {
  readonly Organization?: Organization;
};

export const CreateOrganizationResponse = Schema.Struct({
  Organization: Schema.optionalKey(Organization),
});

export type AlreadyInOrganizationException = { readonly Message?: string };

export const AlreadyInOrganizationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateOrganizationalUnitRequest = {
  readonly ParentId: string;
  readonly Name: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateOrganizationalUnitRequest = Schema.Struct({
  ParentId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateOrganizationalUnitResponse = {
  readonly OrganizationalUnit?: OrganizationalUnit;
};

export const CreateOrganizationalUnitResponse = Schema.Struct({
  OrganizationalUnit: Schema.optionalKey(OrganizationalUnit),
});

export type ParentNotFoundException = { readonly Message?: string };

export const ParentNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicateOrganizationalUnitException = {
  readonly Message?: string;
};

export const DuplicateOrganizationalUnitException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreatePolicyRequest = {
  readonly Content: string;
  readonly Description: string;
  readonly Name: string;
  readonly Type: PolicyType;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreatePolicyRequest = Schema.Struct({
  Content: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[\\s\\S]*$",
    }),
  ),
  Description: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  Type: PolicyType,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreatePolicyResponse = { readonly Policy?: Policy };

export const CreatePolicyResponse = Schema.Struct({
  Policy: Schema.optionalKey(Policy),
});

export type MalformedPolicyDocumentException = { readonly Message?: string };

export const MalformedPolicyDocumentException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicatePolicyException = { readonly Message?: string };

export const DuplicatePolicyException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PolicyTypeNotAvailableForOrganizationException = {
  readonly Message?: string;
};

export const PolicyTypeNotAvailableForOrganizationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeclineHandshakeRequest = { readonly HandshakeId: string };

export const DeclineHandshakeRequest = Schema.Struct({
  HandshakeId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(34).annotate({
        expected: "a string with at most 34 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^h-[0-9a-z]{8,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^h-[0-9a-z]{8,32}$",
      }),
    ),
});

export type DeclineHandshakeResponse = { readonly Handshake?: Handshake };

export const DeclineHandshakeResponse = Schema.Struct({
  Handshake: Schema.optionalKey(Handshake),
});

export type Unit = { readonly [x: string]: never };

export const Unit = Schema.Record(Schema.String, Schema.Never);

export type OrganizationNotEmptyException = { readonly Message?: string };

export const OrganizationNotEmptyException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteOrganizationalUnitRequest = {
  readonly OrganizationalUnitId: string;
};

export const DeleteOrganizationalUnitRequest = Schema.Struct({
  OrganizationalUnitId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(68).annotate({
        expected: "a string with at most 68 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$",
      }),
    ),
});

export type OrganizationalUnitNotFoundException = { readonly Message?: string };

export const OrganizationalUnitNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type OrganizationalUnitNotEmptyException = { readonly Message?: string };

export const OrganizationalUnitNotEmptyException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeletePolicyRequest = { readonly PolicyId: string };

export const DeletePolicyRequest = Schema.Struct({
  PolicyId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(130).annotate({
        expected: "a string with at most 130 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^p-[0-9a-zA-Z_]{8,128}$",
      }),
    ),
});

export type PolicyInUseException = { readonly Message?: string };

export const PolicyInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResourcePolicyNotFoundException = { readonly Message?: string };

export const ResourcePolicyNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeregisterDelegatedAdministratorRequest = {
  readonly AccountId: string;
  readonly ServicePrincipal: string;
};

export const DeregisterDelegatedAdministratorRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ServicePrincipal: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]*$",
      }),
    ),
});

export type AccountNotRegisteredException = { readonly Message?: string };

export const AccountNotRegisteredException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeAccountRequest = { readonly AccountId: string };

export const DescribeAccountRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type DescribeAccountResponse = { readonly Account?: Account };

export const DescribeAccountResponse = Schema.Struct({
  Account: Schema.optionalKey(Account),
});

export type DescribeCreateAccountStatusRequest = {
  readonly CreateAccountRequestId: string;
};

export const DescribeCreateAccountStatusRequest = Schema.Struct({
  CreateAccountRequestId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^car-[a-z0-9]{8,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^car-[a-z0-9]{8,32}$",
      }),
    ),
});

export type DescribeCreateAccountStatusResponse = {
  readonly CreateAccountStatus?: CreateAccountStatus;
};

export const DescribeCreateAccountStatusResponse = Schema.Struct({
  CreateAccountStatus: Schema.optionalKey(CreateAccountStatus),
});

export type CreateAccountStatusNotFoundException = {
  readonly Message?: string;
};

export const CreateAccountStatusNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeEffectivePolicyRequest = {
  readonly PolicyType: EffectivePolicyType;
  readonly TargetId?: string;
};

export const DescribeEffectivePolicyRequest = Schema.Struct({
  PolicyType: EffectivePolicyType,
  TargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
        }),
      ),
  ),
});

export type DescribeEffectivePolicyResponse = {
  readonly EffectivePolicy?: EffectivePolicy;
};

export const DescribeEffectivePolicyResponse = Schema.Struct({
  EffectivePolicy: Schema.optionalKey(EffectivePolicy),
});

export type EffectivePolicyNotFoundException = { readonly Message?: string };

export const EffectivePolicyNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeHandshakeRequest = { readonly HandshakeId: string };

export const DescribeHandshakeRequest = Schema.Struct({
  HandshakeId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(34).annotate({
        expected: "a string with at most 34 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^h-[0-9a-z]{8,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^h-[0-9a-z]{8,32}$",
      }),
    ),
});

export type DescribeHandshakeResponse = { readonly Handshake?: Handshake };

export const DescribeHandshakeResponse = Schema.Struct({
  Handshake: Schema.optionalKey(Handshake),
});

export type DescribeOrganizationResponse = {
  readonly Organization?: Organization;
};

export const DescribeOrganizationResponse = Schema.Struct({
  Organization: Schema.optionalKey(Organization),
});

export type DescribeOrganizationalUnitRequest = {
  readonly OrganizationalUnitId: string;
};

export const DescribeOrganizationalUnitRequest = Schema.Struct({
  OrganizationalUnitId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(68).annotate({
        expected: "a string with at most 68 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$",
      }),
    ),
});

export type DescribeOrganizationalUnitResponse = {
  readonly OrganizationalUnit?: OrganizationalUnit;
};

export const DescribeOrganizationalUnitResponse = Schema.Struct({
  OrganizationalUnit: Schema.optionalKey(OrganizationalUnit),
});

export type DescribePolicyRequest = { readonly PolicyId: string };

export const DescribePolicyRequest = Schema.Struct({
  PolicyId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(130).annotate({
        expected: "a string with at most 130 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^p-[0-9a-zA-Z_]{8,128}$",
      }),
    ),
});

export type DescribePolicyResponse = { readonly Policy?: Policy };

export const DescribePolicyResponse = Schema.Struct({
  Policy: Schema.optionalKey(Policy),
});

export type DescribeResourcePolicyResponse = {
  readonly ResourcePolicy?: ResourcePolicy;
};

export const DescribeResourcePolicyResponse = Schema.Struct({
  ResourcePolicy: Schema.optionalKey(ResourcePolicy),
});

export type DescribeResponsibilityTransferRequest = { readonly Id: string };

export const DescribeResponsibilityTransferRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^rt-[0-9a-z]{8,32}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^rt-[0-9a-z]{8,32}$",
    }),
  ),
});

export type DescribeResponsibilityTransferResponse = {
  readonly ResponsibilityTransfer?: ResponsibilityTransfer;
};

export const DescribeResponsibilityTransferResponse = Schema.Struct({
  ResponsibilityTransfer: Schema.optionalKey(ResponsibilityTransfer),
});

export type ResponsibilityTransferNotFoundException = {
  readonly Message?: string;
};

export const ResponsibilityTransferNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DetachPolicyRequest = {
  readonly PolicyId: string;
  readonly TargetId: string;
};

export const DetachPolicyRequest = Schema.Struct({
  PolicyId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(130).annotate({
        expected: "a string with at most 130 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^p-[0-9a-zA-Z_]{8,128}$",
      }),
    ),
  TargetId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
});

export type PolicyNotAttachedException = { readonly Message?: string };

export const PolicyNotAttachedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DisableAWSServiceAccessRequest = {
  readonly ServicePrincipal: string;
};

export const DisableAWSServiceAccessRequest = Schema.Struct({
  ServicePrincipal: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]*$",
      }),
    ),
});

export type DisablePolicyTypeRequest = {
  readonly RootId: string;
  readonly PolicyType: PolicyType;
};

export const DisablePolicyTypeRequest = Schema.Struct({
  RootId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(34).annotate({
        expected: "a string with at most 34 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^r-[0-9a-z]{4,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^r-[0-9a-z]{4,32}$",
      }),
    ),
  PolicyType: PolicyType,
});

export type DisablePolicyTypeResponse = { readonly Root?: Root };

export const DisablePolicyTypeResponse = Schema.Struct({
  Root: Schema.optionalKey(Root),
});

export type RootNotFoundException = { readonly Message?: string };

export const RootNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type EnableAWSServiceAccessRequest = {
  readonly ServicePrincipal: string;
};

export const EnableAWSServiceAccessRequest = Schema.Struct({
  ServicePrincipal: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]*$",
      }),
    ),
});

export type EnableAllFeaturesRequest = { readonly [x: string]: never };

export const EnableAllFeaturesRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type EnableAllFeaturesResponse = { readonly Handshake?: Handshake };

export const EnableAllFeaturesResponse = Schema.Struct({
  Handshake: Schema.optionalKey(Handshake),
});

export type EnablePolicyTypeRequest = {
  readonly RootId: string;
  readonly PolicyType: PolicyType;
};

export const EnablePolicyTypeRequest = Schema.Struct({
  RootId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(34).annotate({
        expected: "a string with at most 34 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^r-[0-9a-z]{4,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^r-[0-9a-z]{4,32}$",
      }),
    ),
  PolicyType: PolicyType,
});

export type EnablePolicyTypeResponse = { readonly Root?: Root };

export const EnablePolicyTypeResponse = Schema.Struct({
  Root: Schema.optionalKey(Root),
});

export type PolicyTypeAlreadyEnabledException = { readonly Message?: string };

export const PolicyTypeAlreadyEnabledException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InviteAccountToOrganizationRequest = {
  readonly Target: HandshakeParty;
  readonly Notes?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const InviteAccountToOrganizationRequest = Schema.Struct({
  Target: HandshakeParty,
  Notes: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type InviteAccountToOrganizationResponse = {
  readonly Handshake?: Handshake;
};

export const InviteAccountToOrganizationResponse = Schema.Struct({
  Handshake: Schema.optionalKey(Handshake),
});

export type AccountOwnerNotVerifiedException = { readonly Message?: string };

export const AccountOwnerNotVerifiedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicateHandshakeException = { readonly Message?: string };

export const DuplicateHandshakeException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InviteOrganizationToTransferResponsibilityRequest = {
  readonly Type: ResponsibilityTransferType;
  readonly Target: HandshakeParty;
  readonly Notes?: string;
  readonly StartTimestamp: number;
  readonly SourceName: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const InviteOrganizationToTransferResponsibilityRequest = Schema.Struct({
  Type: ResponsibilityTransferType,
  Target: HandshakeParty,
  Notes: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  StartTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  SourceName: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]+$",
      }),
    ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type InviteOrganizationToTransferResponsibilityResponse = {
  readonly Handshake?: Handshake;
};

export const InviteOrganizationToTransferResponsibilityResponse = Schema.Struct(
  { Handshake: Schema.optionalKey(Handshake) },
);

export type ListAWSServiceAccessForOrganizationRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAWSServiceAccessForOrganizationRequest = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListAWSServiceAccessForOrganizationResponse = {
  readonly EnabledServicePrincipals?: globalThis.ReadonlyArray<EnabledServicePrincipal>;
  readonly NextToken?: string;
};

export const ListAWSServiceAccessForOrganizationResponse = Schema.Struct({
  EnabledServicePrincipals: Schema.optionalKey(
    Schema.Array(EnabledServicePrincipal),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListAccountsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAccountsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListAccountsResponse = {
  readonly Accounts?: globalThis.ReadonlyArray<Account>;
  readonly NextToken?: string;
};

export const ListAccountsResponse = Schema.Struct({
  Accounts: Schema.optionalKey(Schema.Array(Account)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListAccountsForParentRequest = {
  readonly ParentId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAccountsForParentRequest = Schema.Struct({
  ParentId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListAccountsForParentResponse = {
  readonly Accounts?: globalThis.ReadonlyArray<Account>;
  readonly NextToken?: string;
};

export const ListAccountsForParentResponse = Schema.Struct({
  Accounts: Schema.optionalKey(Schema.Array(Account)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListAccountsWithInvalidEffectivePolicyRequest = {
  readonly PolicyType: EffectivePolicyType;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAccountsWithInvalidEffectivePolicyRequest = Schema.Struct({
  PolicyType: EffectivePolicyType,
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListAccountsWithInvalidEffectivePolicyResponse = {
  readonly Accounts?: globalThis.ReadonlyArray<Account>;
  readonly PolicyType?: EffectivePolicyType;
  readonly NextToken?: string;
};

export const ListAccountsWithInvalidEffectivePolicyResponse = Schema.Struct({
  Accounts: Schema.optionalKey(Schema.Array(Account)),
  PolicyType: Schema.optionalKey(EffectivePolicyType),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListChildrenRequest = {
  readonly ParentId: string;
  readonly ChildType: ChildType;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListChildrenRequest = Schema.Struct({
  ParentId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
  ChildType: ChildType,
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListChildrenResponse = {
  readonly Children?: globalThis.ReadonlyArray<Child>;
  readonly NextToken?: string;
};

export const ListChildrenResponse = Schema.Struct({
  Children: Schema.optionalKey(Schema.Array(Child)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListCreateAccountStatusRequest = {
  readonly States?: globalThis.ReadonlyArray<CreateAccountState>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListCreateAccountStatusRequest = Schema.Struct({
  States: Schema.optionalKey(Schema.Array(CreateAccountState)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListCreateAccountStatusResponse = {
  readonly CreateAccountStatuses?: globalThis.ReadonlyArray<CreateAccountStatus>;
  readonly NextToken?: string;
};

export const ListCreateAccountStatusResponse = Schema.Struct({
  CreateAccountStatuses: Schema.optionalKey(Schema.Array(CreateAccountStatus)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListDelegatedAdministratorsRequest = {
  readonly ServicePrincipal?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListDelegatedAdministratorsRequest = Schema.Struct({
  ServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]*$" },
        ),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListDelegatedAdministratorsResponse = {
  readonly DelegatedAdministrators?: globalThis.ReadonlyArray<DelegatedAdministrator>;
  readonly NextToken?: string;
};

export const ListDelegatedAdministratorsResponse = Schema.Struct({
  DelegatedAdministrators: Schema.optionalKey(
    Schema.Array(DelegatedAdministrator),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListDelegatedServicesForAccountRequest = {
  readonly AccountId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListDelegatedServicesForAccountRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListDelegatedServicesForAccountResponse = {
  readonly DelegatedServices?: globalThis.ReadonlyArray<DelegatedService>;
  readonly NextToken?: string;
};

export const ListDelegatedServicesForAccountResponse = Schema.Struct({
  DelegatedServices: Schema.optionalKey(Schema.Array(DelegatedService)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListEffectivePolicyValidationErrorsRequest = {
  readonly AccountId: string;
  readonly PolicyType: EffectivePolicyType;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListEffectivePolicyValidationErrorsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  PolicyType: EffectivePolicyType,
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListEffectivePolicyValidationErrorsResponse = {
  readonly AccountId?: string;
  readonly PolicyType?: EffectivePolicyType;
  readonly Path?: string;
  readonly EvaluationTimestamp?: number;
  readonly NextToken?: string;
  readonly EffectivePolicyValidationErrors?: globalThis.ReadonlyArray<EffectivePolicyValidationError>;
};

export const ListEffectivePolicyValidationErrorsResponse = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  PolicyType: Schema.optionalKey(EffectivePolicyType),
  Path: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/$",
      }),
    ),
  ),
  EvaluationTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  EffectivePolicyValidationErrors: Schema.optionalKey(
    Schema.Array(EffectivePolicyValidationError),
  ),
});

export type ListHandshakesForAccountRequest = {
  readonly Filter?: HandshakeFilter;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListHandshakesForAccountRequest = Schema.Struct({
  Filter: Schema.optionalKey(HandshakeFilter),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListHandshakesForAccountResponse = {
  readonly Handshakes?: globalThis.ReadonlyArray<Handshake>;
  readonly NextToken?: string;
};

export const ListHandshakesForAccountResponse = Schema.Struct({
  Handshakes: Schema.optionalKey(Schema.Array(Handshake)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListHandshakesForOrganizationRequest = {
  readonly Filter?: HandshakeFilter;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListHandshakesForOrganizationRequest = Schema.Struct({
  Filter: Schema.optionalKey(HandshakeFilter),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListHandshakesForOrganizationResponse = {
  readonly Handshakes?: globalThis.ReadonlyArray<Handshake>;
  readonly NextToken?: string;
};

export const ListHandshakesForOrganizationResponse = Schema.Struct({
  Handshakes: Schema.optionalKey(Schema.Array(Handshake)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListInboundResponsibilityTransfersRequest = {
  readonly Type: ResponsibilityTransferType;
  readonly Id?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListInboundResponsibilityTransfersRequest = Schema.Struct({
  Type: ResponsibilityTransferType,
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^rt-[0-9a-z]{8,32}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^rt-[0-9a-z]{8,32}$",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListInboundResponsibilityTransfersResponse = {
  readonly ResponsibilityTransfers?: globalThis.ReadonlyArray<ResponsibilityTransfer>;
  readonly NextToken?: string;
};

export const ListInboundResponsibilityTransfersResponse = Schema.Struct({
  ResponsibilityTransfers: Schema.optionalKey(
    Schema.Array(ResponsibilityTransfer),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListOrganizationalUnitsForParentRequest = {
  readonly ParentId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListOrganizationalUnitsForParentRequest = Schema.Struct({
  ParentId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListOrganizationalUnitsForParentResponse = {
  readonly OrganizationalUnits?: globalThis.ReadonlyArray<OrganizationalUnit>;
  readonly NextToken?: string;
};

export const ListOrganizationalUnitsForParentResponse = Schema.Struct({
  OrganizationalUnits: Schema.optionalKey(Schema.Array(OrganizationalUnit)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListOutboundResponsibilityTransfersRequest = {
  readonly Type: ResponsibilityTransferType;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListOutboundResponsibilityTransfersRequest = Schema.Struct({
  Type: ResponsibilityTransferType,
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListOutboundResponsibilityTransfersResponse = {
  readonly ResponsibilityTransfers?: globalThis.ReadonlyArray<ResponsibilityTransfer>;
  readonly NextToken?: string;
};

export const ListOutboundResponsibilityTransfersResponse = Schema.Struct({
  ResponsibilityTransfers: Schema.optionalKey(
    Schema.Array(ResponsibilityTransfer),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListParentsRequest = {
  readonly ChildId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListParentsRequest = Schema.Struct({
  ChildId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListParentsResponse = {
  readonly Parents?: globalThis.ReadonlyArray<Parent>;
  readonly NextToken?: string;
};

export const ListParentsResponse = Schema.Struct({
  Parents: Schema.optionalKey(Schema.Array(Parent)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ChildNotFoundException = { readonly Message?: string };

export const ChildNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ListPoliciesRequest = {
  readonly Filter: PolicyType;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListPoliciesRequest = Schema.Struct({
  Filter: PolicyType,
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListPoliciesResponse = {
  readonly Policies?: globalThis.ReadonlyArray<PolicySummary>;
  readonly NextToken?: string;
};

export const ListPoliciesResponse = Schema.Struct({
  Policies: Schema.optionalKey(Schema.Array(PolicySummary)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListPoliciesForTargetRequest = {
  readonly TargetId: string;
  readonly Filter: PolicyType;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListPoliciesForTargetRequest = Schema.Struct({
  TargetId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
  Filter: PolicyType,
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListPoliciesForTargetResponse = {
  readonly Policies?: globalThis.ReadonlyArray<PolicySummary>;
  readonly NextToken?: string;
};

export const ListPoliciesForTargetResponse = Schema.Struct({
  Policies: Schema.optionalKey(Schema.Array(PolicySummary)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListRootsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListRootsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListRootsResponse = {
  readonly Roots?: globalThis.ReadonlyArray<Root>;
  readonly NextToken?: string;
};

export const ListRootsResponse = Schema.Struct({
  Roots: Schema.optionalKey(Schema.Array(Root)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListTagsForResourceRequest = {
  readonly ResourceId: string;
  readonly NextToken?: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(130).annotate({
        expected: "a string with at most 130 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})|(^rt-[0-9a-zA-Z_]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})|(^rt-[0-9a-zA-Z_]{8,32})$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly NextToken?: string;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListTargetsForPolicyRequest = {
  readonly PolicyId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListTargetsForPolicyRequest = Schema.Struct({
  PolicyId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(130).annotate({
        expected: "a string with at most 130 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^p-[0-9a-zA-Z_]{8,128}$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListTargetsForPolicyResponse = {
  readonly Targets?: globalThis.ReadonlyArray<PolicyTargetSummary>;
  readonly NextToken?: string;
};

export const ListTargetsForPolicyResponse = Schema.Struct({
  Targets: Schema.optionalKey(Schema.Array(PolicyTargetSummary)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type MoveAccountRequest = {
  readonly AccountId: string;
  readonly SourceParentId: string;
  readonly DestinationParentId: string;
};

export const MoveAccountRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  SourceParentId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
  DestinationParentId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      }),
    ),
});

export type DestinationParentNotFoundException = { readonly Message?: string };

export const DestinationParentNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type SourceParentNotFoundException = { readonly Message?: string };

export const SourceParentNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicateAccountException = { readonly Message?: string };

export const DuplicateAccountException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PutResourcePolicyRequest = {
  readonly Content: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutResourcePolicyRequest = Schema.Struct({
  Content: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(40000).annotate({
        expected: "a string with at most 40000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type PutResourcePolicyResponse = {
  readonly ResourcePolicy?: ResourcePolicy;
};

export const PutResourcePolicyResponse = Schema.Struct({
  ResourcePolicy: Schema.optionalKey(ResourcePolicy),
});

export type RegisterDelegatedAdministratorRequest = {
  readonly AccountId: string;
  readonly ServicePrincipal: string;
};

export const RegisterDelegatedAdministratorRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ServicePrincipal: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]*$",
      }),
    ),
});

export type AccountAlreadyRegisteredException = { readonly Message?: string };

export const AccountAlreadyRegisteredException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type RemoveAccountFromOrganizationRequest = {
  readonly AccountId: string;
};

export const RemoveAccountFromOrganizationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type TagResourceRequest = {
  readonly ResourceId: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(130).annotate({
        expected: "a string with at most 130 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})|(^rt-[0-9a-zA-Z_]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})|(^rt-[0-9a-zA-Z_]{8,32})$",
      }),
    ),
  Tags: Schema.Array(Tag),
});

export type TerminateResponsibilityTransferRequest = {
  readonly Id: string;
  readonly EndTimestamp?: number;
};

export const TerminateResponsibilityTransferRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^rt-[0-9a-z]{8,32}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^rt-[0-9a-z]{8,32}$",
    }),
  ),
  EndTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type TerminateResponsibilityTransferResponse = {
  readonly ResponsibilityTransfer?: ResponsibilityTransfer;
};

export const TerminateResponsibilityTransferResponse = Schema.Struct({
  ResponsibilityTransfer: Schema.optionalKey(ResponsibilityTransfer),
});

export type InvalidResponsibilityTransferTransitionException = {
  readonly Message?: string;
};

export const InvalidResponsibilityTransferTransitionException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResponsibilityTransferAlreadyInStatusException = {
  readonly Message?: string;
};

export const ResponsibilityTransferAlreadyInStatusException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UntagResourceRequest = {
  readonly ResourceId: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(130).annotate({
        expected: "a string with at most 130 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})|(^rt-[0-9a-zA-Z_]{8,32})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})|(^rt-[0-9a-zA-Z_]{8,32})$",
      }),
    ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
});

export type UpdateOrganizationalUnitRequest = {
  readonly OrganizationalUnitId: string;
  readonly Name?: string;
};

export const UpdateOrganizationalUnitRequest = Schema.Struct({
  OrganizationalUnitId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(68).annotate({
        expected: "a string with at most 68 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$",
      }),
    ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type UpdateOrganizationalUnitResponse = {
  readonly OrganizationalUnit?: OrganizationalUnit;
};

export const UpdateOrganizationalUnitResponse = Schema.Struct({
  OrganizationalUnit: Schema.optionalKey(OrganizationalUnit),
});

export type UpdatePolicyRequest = {
  readonly PolicyId: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly Content?: string;
};

export const UpdatePolicyRequest = Schema.Struct({
  PolicyId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(130).annotate({
        expected: "a string with at most 130 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^p-[0-9a-zA-Z_]{8,128}$",
      }),
    ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  Content: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  ),
});

export type UpdatePolicyResponse = { readonly Policy?: Policy };

export const UpdatePolicyResponse = Schema.Struct({
  Policy: Schema.optionalKey(Policy),
});

export type UpdateResponsibilityTransferRequest = {
  readonly Id: string;
  readonly Name: string;
};

export const UpdateResponsibilityTransferRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^rt-[0-9a-z]{8,32}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^rt-[0-9a-z]{8,32}$",
    }),
  ),
  Name: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]+$",
      }),
    ),
});

export type UpdateResponsibilityTransferResponse = {
  readonly ResponsibilityTransfer?: ResponsibilityTransfer;
};

export const UpdateResponsibilityTransferResponse = Schema.Struct({
  ResponsibilityTransfer: Schema.optionalKey(ResponsibilityTransfer),
});
