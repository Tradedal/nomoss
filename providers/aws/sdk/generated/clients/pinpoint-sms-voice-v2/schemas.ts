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
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:\\S+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\+[({\\s\\[]?[1-9][0-9(){}\\s\\[\\],.-]{1,38}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\+[1-9][0-9]{1,18}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\d]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_ -]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([A-Za-z0-9_-]*|UNSET_DEFAULT_TEMPLATE)$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.-]*[a-z0-9]$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\+?[1-9][0-9]{1,18}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ \\S]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!\\s*$)[\\s\\S]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\.]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[A-Za-z0-9_:/-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/\\+-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^s3:\\/\\/([a-z0-9\\.-]{3,63})\\/(.+)$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{0,2}\\.[0-9]{1,5}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9_:/-]+|UNSET_DEFAULT_POOL_FOR_NOTIFY)$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9][a-z0-9.-]*[a-z0-9]|UNSET_RCS_MEDIA_CONFIGURATION)$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(arn:\\S+|UNSET_RCS_MEDIA_CONFIGURATION)$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[/\\.:A-Za-z0-9+_-]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}(-[A-Z]{2})?$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\+?[0-9]{1,15}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!\\s)^[\\s\\S]+(?<!\\s)$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z_]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(https:\\/\\/|s3:\\/\\/).+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/\\S+$", "u")),
);

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    RequestId: optionalKey(Schema_String),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const DeleteAccountDefaultProtectConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DeleteAccountDefaultProtectConfigurationRequest =
  typeof DeleteAccountDefaultProtectConfigurationRequest.Type;

export const DeleteMediaMessageSpendLimitOverrideRequest =
  DeleteAccountDefaultProtectConfigurationRequest;

export type DeleteMediaMessageSpendLimitOverrideRequest =
  typeof DeleteMediaMessageSpendLimitOverrideRequest.Type;

export const DeleteMediaMessageSpendLimitOverrideResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MonthlyLimit: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000000).annotate({
            expected: "a value less than or equal to 1000000000",
          }),
        ),
      ),
    }),
  );

export type DeleteMediaMessageSpendLimitOverrideResult =
  typeof DeleteMediaMessageSpendLimitOverrideResult.Type;

export const DeleteNotifyMessageSpendLimitOverrideRequest =
  DeleteAccountDefaultProtectConfigurationRequest;

export type DeleteNotifyMessageSpendLimitOverrideRequest =
  typeof DeleteNotifyMessageSpendLimitOverrideRequest.Type;

export const DeleteNotifyMessageSpendLimitOverrideResult =
  DeleteMediaMessageSpendLimitOverrideResult;

export type DeleteNotifyMessageSpendLimitOverrideResult =
  typeof DeleteNotifyMessageSpendLimitOverrideResult.Type;

export const DeleteRcsMessageSpendLimitOverrideRequest =
  DeleteAccountDefaultProtectConfigurationRequest;

export type DeleteRcsMessageSpendLimitOverrideRequest =
  typeof DeleteRcsMessageSpendLimitOverrideRequest.Type;

export const DeleteRcsMessageSpendLimitOverrideResult =
  DeleteMediaMessageSpendLimitOverrideResult;

export type DeleteRcsMessageSpendLimitOverrideResult =
  typeof DeleteRcsMessageSpendLimitOverrideResult.Type;

export const DeleteTextMessageSpendLimitOverrideRequest =
  DeleteAccountDefaultProtectConfigurationRequest;

export type DeleteTextMessageSpendLimitOverrideRequest =
  typeof DeleteTextMessageSpendLimitOverrideRequest.Type;

export const DeleteTextMessageSpendLimitOverrideResult =
  DeleteMediaMessageSpendLimitOverrideResult;

export type DeleteTextMessageSpendLimitOverrideResult =
  typeof DeleteTextMessageSpendLimitOverrideResult.Type;

export const DeleteVoiceMessageSpendLimitOverrideRequest =
  DeleteAccountDefaultProtectConfigurationRequest;

export type DeleteVoiceMessageSpendLimitOverrideRequest =
  typeof DeleteVoiceMessageSpendLimitOverrideRequest.Type;

export const DeleteVoiceMessageSpendLimitOverrideResult =
  DeleteMediaMessageSpendLimitOverrideResult;

export type DeleteVoiceMessageSpendLimitOverrideResult =
  typeof DeleteVoiceMessageSpendLimitOverrideResult.Type;

export const SendDestinationNumberVerificationCodeResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MessageId: Schema_String,
    }),
  );

export type SendDestinationNumberVerificationCodeResult =
  typeof SendDestinationNumberVerificationCodeResult.Type;

export const SendMediaMessageResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MessageId: optionalKey(Schema_String),
  }),
);

export type SendMediaMessageResult = typeof SendMediaMessageResult.Type;

export const SendRcsMessageResult = SendMediaMessageResult;

export type SendRcsMessageResult = typeof SendRcsMessageResult.Type;

export const SendTextMessageResult = SendMediaMessageResult;

export type SendTextMessageResult = typeof SendTextMessageResult.Type;

export const SendVoiceMessageResult = SendMediaMessageResult;

export type SendVoiceMessageResult = typeof SendVoiceMessageResult.Type;

export const SetMediaMessageSpendLimitOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MonthlyLimit: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000000000).annotate({
          expected: "a value less than or equal to 1000000000",
        }),
      ),
    }),
  );

export type SetMediaMessageSpendLimitOverrideRequest =
  typeof SetMediaMessageSpendLimitOverrideRequest.Type;

export const SetMediaMessageSpendLimitOverrideResult =
  DeleteMediaMessageSpendLimitOverrideResult;

export type SetMediaMessageSpendLimitOverrideResult =
  typeof SetMediaMessageSpendLimitOverrideResult.Type;

export const SetNotifyMessageSpendLimitOverrideRequest =
  SetMediaMessageSpendLimitOverrideRequest;

export type SetNotifyMessageSpendLimitOverrideRequest =
  typeof SetNotifyMessageSpendLimitOverrideRequest.Type;

export const SetNotifyMessageSpendLimitOverrideResult =
  DeleteMediaMessageSpendLimitOverrideResult;

export type SetNotifyMessageSpendLimitOverrideResult =
  typeof SetNotifyMessageSpendLimitOverrideResult.Type;

export const SetRcsMessageSpendLimitOverrideRequest =
  SetMediaMessageSpendLimitOverrideRequest;

export type SetRcsMessageSpendLimitOverrideRequest =
  typeof SetRcsMessageSpendLimitOverrideRequest.Type;

export const SetRcsMessageSpendLimitOverrideResult =
  DeleteMediaMessageSpendLimitOverrideResult;

export type SetRcsMessageSpendLimitOverrideResult =
  typeof SetRcsMessageSpendLimitOverrideResult.Type;

export const SetTextMessageSpendLimitOverrideRequest =
  SetMediaMessageSpendLimitOverrideRequest;

export type SetTextMessageSpendLimitOverrideRequest =
  typeof SetTextMessageSpendLimitOverrideRequest.Type;

export const SetTextMessageSpendLimitOverrideResult =
  DeleteMediaMessageSpendLimitOverrideResult;

export type SetTextMessageSpendLimitOverrideResult =
  typeof SetTextMessageSpendLimitOverrideResult.Type;

export const SetVoiceMessageSpendLimitOverrideRequest =
  SetMediaMessageSpendLimitOverrideRequest;

export type SetVoiceMessageSpendLimitOverrideRequest =
  typeof SetVoiceMessageSpendLimitOverrideRequest.Type;

export const SetVoiceMessageSpendLimitOverrideResult =
  DeleteMediaMessageSpendLimitOverrideResult;

export type SetVoiceMessageSpendLimitOverrideResult =
  typeof SetVoiceMessageSpendLimitOverrideResult.Type;

export const PoolIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "PoolIdOrArn" }),
  ),
);

export type PoolIdOrArn = typeof PoolIdOrArn.Type;

export const PhoneOrSenderIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "PhoneOrSenderIdOrArn" }),
  ),
);

export type PhoneOrSenderIdOrArn = typeof PhoneOrSenderIdOrArn.Type;

export const IsoCountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(2),
    schemaPattern_3.annotate({ identifier: "IsoCountryCode" }),
  ),
);

export type IsoCountryCode = typeof IsoCountryCode.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INSUFFICIENT_ACCOUNT_REPUTATION"),
      Literal("ACCOUNT_DISABLED"),
    ]).annotate({ identifier: "AccessDeniedExceptionReason" }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_REGISTRATION_VERSION_NOT_ALLOWED"),
    Literal("DELETION_PROTECTION_ENABLED"),
    Literal("DESTINATION_PHONE_NUMBER_NOT_VERIFIED"),
    Literal("DESTINATION_PHONE_NUMBER_OPTED_OUT"),
    Literal("DISASSOCIATE_REGISTRATION_NOT_ALLOWED"),
    Literal("DISCARD_REGISTRATION_VERSION_NOT_ALLOWED"),
    Literal("EDIT_REGISTRATION_FIELD_VALUES_NOT_ALLOWED"),
    Literal("EVENT_DESTINATION_MISMATCH"),
    Literal("KEYWORD_MISMATCH"),
    Literal("LAST_PHONE_NUMBER"),
    Literal("NUMBER_CAPABILITIES_MISMATCH"),
    Literal("MESSAGE_TYPE_MISMATCH"),
    Literal("NO_ORIGINATION_IDENTITIES_FOUND"),
    Literal("OPT_OUT_LIST_MISMATCH"),
    Literal("PHONE_NUMBER_ASSOCIATED_TO_POOL"),
    Literal("PHONE_NUMBER_ASSOCIATED_TO_REGISTRATION"),
    Literal("PHONE_NUMBER_NOT_ASSOCIATED_TO_POOL"),
    Literal("PHONE_NUMBER_NOT_IN_REGISTRATION_REGION"),
    Literal("REGISTRATION_ALREADY_SUBMITTED"),
    Literal("REGISTRATION_NOT_COMPLETE"),
    Literal("RESOURCE_ALREADY_ASSOCIATED"),
    Literal("SENDER_ID_ASSOCIATED_TO_POOL"),
    Literal("RCS_AGENT_ASSOCIATED_TO_POOL"),
    Literal("POOL_ASSOCIATED_TO_NOTIFY_CONFIGURATION"),
    Literal("RESOURCE_ALREADY_EXISTS"),
    Literal("RESOURCE_DELETION_NOT_ALLOWED"),
    Literal("RESOURCE_MODIFICATION_NOT_ALLOWED"),
    Literal("RESOURCE_NOT_ACTIVE"),
    Literal("RESOURCE_NOT_EMPTY"),
    Literal("SELF_MANAGED_OPT_OUTS_MISMATCH"),
    Literal("SUBMIT_REGISTRATION_VERSION_NOT_ALLOWED"),
    Literal("TWO_WAY_CONFIG_MISMATCH"),
    Literal("VERIFICATION_CODE_EXPIRED"),
    Literal("VERIFICATION_ALREADY_COMPLETE"),
    Literal("PROTECT_CONFIGURATION_IS_ACCOUNT_DEFAULT"),
    Literal("PROTECT_CONFIGURATION_ASSOCIATED_WITH_CONFIGURATION_SET"),
    Literal("PROTECT_CONFIGURATION_NOT_ASSOCIATED_WITH_CONFIGURATION_SET"),
    Literal("DESTINATION_COUNTRY_BLOCKED_BY_PROTECT_CONFIGURATION"),
    Literal("DESTINATION_PHONE_NUMBER_BLOCKED_BY_PROTECT_NUMBER_OVERRIDE"),
    Literal("RCS_AGENT_ALREADY_ASSOCIATED_TO_REGISTRATION_TYPE"),
    Literal("NOTIFY_CONFIGURATION_NOT_ACTIVE"),
  ]).annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("account"),
    Literal("phone-number"),
    Literal("sender-id"),
    Literal("pool"),
    Literal("configuration-set"),
    Literal("opt-out-list"),
    Literal("event-destination"),
    Literal("keyword"),
    Literal("opted-out-number"),
    Literal("registration"),
    Literal("registration-attachment"),
    Literal("verified-destination-number"),
    Literal("protect-configuration"),
    Literal("notify-configuration"),
    Literal("notify-template"),
    Literal("message-template"),
    Literal("policy"),
    Literal("message"),
    Literal("rcs-agent"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ASSOCIATIONS_PER_REGISTRATION"),
      Literal("CONFIGURATION_SETS_PER_ACCOUNT"),
      Literal("DAILY_DESTINATION_CALL_LIMIT"),
      Literal("DAILY_NOTIFY_TIER_MESSAGE_LIMIT"),
      Literal("EVENT_DESTINATIONS_PER_CONFIGURATION_SET"),
      Literal("KEYWORDS_PER_PHONE_NUMBER"),
      Literal("KEYWORDS_PER_POOL"),
      Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_MEDIA"),
      Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_NOTIFY"),
      Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_RCS"),
      Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_TEXT"),
      Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_VOICE"),
      Literal("NOTIFY_CONFIGURATIONS_PER_ACCOUNT"),
      Literal("OPT_OUT_LISTS_PER_ACCOUNT"),
      Literal("ORIGINATION_IDENTITIES_PER_POOL"),
      Literal("PHONE_NUMBERS_PER_ACCOUNT"),
      Literal("PHONE_NUMBERS_PER_REGISTRATION"),
      Literal("POOLS_PER_ACCOUNT"),
      Literal("RCS_AGENTS_PER_ACCOUNT"),
      Literal("REGISTRATION_ATTACHMENTS_CREATED_PER_DAY"),
      Literal("REGISTRATION_ATTACHMENTS_PER_ACCOUNT"),
      Literal("REGISTRATION_VERSIONS_CREATED_PER_DAY"),
      Literal("REGISTRATIONS_PER_ACCOUNT"),
      Literal("SENDER_IDS_PER_ACCOUNT"),
      Literal("TAGS_PER_RESOURCE"),
      Literal("VERIFIED_DESTINATION_NUMBERS_PER_ACCOUNT"),
      Literal("VERIFICATION_ATTEMPTS_PER_DAY"),
      Literal("PROTECT_CONFIGURATIONS_PER_ACCOUNT"),
    ]).annotate({ identifier: "ServiceQuotaExceededExceptionReason" }),
  );

export type ServiceQuotaExceededExceptionReason =
  typeof ServiceQuotaExceededExceptionReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CANNOT_ADD_OPTED_OUT_NUMBER"),
    Literal("CANNOT_PARSE"),
    Literal("CHANNEL_NOT_ENABLED"),
    Literal("COUNTRY_CODE_MISMATCH"),
    Literal("COUNTRY_NOT_ENABLED"),
    Literal("DESTINATION_COUNTRY_BLOCKED"),
    Literal("FIELD_VALIDATION_FAILED"),
    Literal("ATTACHMENT_TYPE_NOT_SUPPORTED"),
    Literal("INTERNATIONAL_SENDING_NOT_SUPPORTED"),
    Literal("INVALID_ARN"),
    Literal("INVALID_FILTER_VALUES"),
    Literal("INVALID_IDENTITY_FOR_DESTINATION_COUNTRY"),
    Literal("INVALID_NEXT_TOKEN"),
    Literal("INVALID_PARAMETER"),
    Literal("INVALID_REQUEST"),
    Literal("INVALID_REGISTRATION_ASSOCIATION"),
    Literal("MAXIMUM_SIZE_EXCEEDED"),
    Literal("MEDIA_TYPE_NOT_SUPPORTED"),
    Literal("MISSING_PARAMETER"),
    Literal("PARAMETERS_CANNOT_BE_USED_TOGETHER"),
    Literal("PHONE_NUMBER_CANNOT_BE_OPTED_IN"),
    Literal("PHONE_NUMBER_CANNOT_BE_RELEASED"),
    Literal("PRICE_OVER_THRESHOLD"),
    Literal("RESOURCE_NOT_ACCESSIBLE"),
    Literal("REQUESTED_SPEND_LIMIT_HIGHER_THAN_SERVICE_LIMIT"),
    Literal("SENDER_ID_NOT_REGISTERED"),
    Literal("SENDER_ID_NOT_SUPPORTED"),
    Literal("SENDER_ID_REQUIRES_REGISTRATION"),
    Literal("TWO_WAY_TOPIC_NOT_PRESENT"),
    Literal("TWO_WAY_NOT_ENABLED"),
    Literal("TWO_WAY_NOT_SUPPORTED_IN_COUNTRY"),
    Literal("TWO_WAY_NOT_SUPPORTED_IN_REGION"),
    Literal("TWO_WAY_CHANNEL_NOT_PRESENT"),
    Literal("UNKNOWN_REGISTRATION_FIELD"),
    Literal("UNKNOWN_REGISTRATION_SECTION"),
    Literal("UNKNOWN_REGISTRATION_TYPE"),
    Literal("UNKNOWN_REGISTRATION_VERSION"),
    Literal("UNKNOWN_OPERATION"),
    Literal("REGISTRATION_FIELD_CANNOT_BE_DELETED"),
    Literal("VERIFICATION_CODE_MISMATCH"),
    Literal("VOICE_CAPABILITY_NOT_AVAILABLE"),
    Literal("UNSPECIFIED_PARAMETER_NOT_SUPPORTED"),
    Literal("OTHER"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ProtectConfigurationIdOrArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_2.annotate({ identifier: "ProtectConfigurationIdOrArn" }),
    ),
);

export type ProtectConfigurationIdOrArn =
  typeof ProtectConfigurationIdOrArn.Type;

export const ConfigurationSetNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "ConfigurationSetNameOrArn" }),
  ),
);

export type ConfigurationSetNameOrArn = typeof ConfigurationSetNameOrArn.Type;

export const ConfigurationSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ConfigurationSetName" }),
  ),
);

export type ConfigurationSetName = typeof ConfigurationSetName.Type;

export const ProtectConfigurationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "ProtectConfigurationArn" }),
  ),
);

export type ProtectConfigurationArn = typeof ProtectConfigurationArn.Type;

export const ProtectConfigurationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ProtectConfigurationId" }),
  ),
);

export type ProtectConfigurationId = typeof ProtectConfigurationId.Type;

export const CarrierLookupInputPhoneNumberType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(40),
      schemaPattern_7.annotate({
        identifier: "CarrierLookupInputPhoneNumberType",
      }),
    ),
  );

export type CarrierLookupInputPhoneNumberType =
  typeof CarrierLookupInputPhoneNumberType.Type;

export const E164PhoneNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20),
    schemaPattern_8.annotate({ identifier: "E164PhoneNumberType" }),
  ),
);

export type E164PhoneNumberType = typeof E164PhoneNumberType.Type;

export const DialingCountryCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(3),
    schemaPattern_9.annotate({ identifier: "DialingCountryCodeType" }),
  ),
);

export type DialingCountryCodeType = typeof DialingCountryCodeType.Type;

export const MCCType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(3),
    schemaPattern_9.annotate({ identifier: "MCCType" }),
  ),
);

export type MCCType = typeof MCCType.Type;

export const MNCType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(3),
    schemaPattern_9.annotate({ identifier: "MNCType" }),
  ),
);

export type MNCType = typeof MNCType.Type;

export const PhoneNumberType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MOBILE"),
    Literal("LANDLINE"),
    Literal("VOIP"),
    Literal("PREPAID"),
    Literal("OTHER"),
    Literal("INVALID"),
  ]).annotate({ identifier: "PhoneNumberType" }),
);

export type PhoneNumberType = typeof PhoneNumberType.Type;

export const EventDestinationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "EventDestinationName" }),
  ),
);

export type EventDestinationName = typeof EventDestinationName.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALL"),
    Literal("TEXT_ALL"),
    Literal("TEXT_SENT"),
    Literal("TEXT_PENDING"),
    Literal("TEXT_QUEUED"),
    Literal("TEXT_SUCCESSFUL"),
    Literal("TEXT_DELIVERED"),
    Literal("TEXT_INVALID"),
    Literal("TEXT_INVALID_MESSAGE"),
    Literal("TEXT_UNREACHABLE"),
    Literal("TEXT_CARRIER_UNREACHABLE"),
    Literal("TEXT_BLOCKED"),
    Literal("TEXT_CARRIER_BLOCKED"),
    Literal("TEXT_SPAM"),
    Literal("TEXT_UNKNOWN"),
    Literal("TEXT_TTL_EXPIRED"),
    Literal("TEXT_PROTECT_BLOCKED"),
    Literal("VOICE_ALL"),
    Literal("VOICE_INITIATED"),
    Literal("VOICE_RINGING"),
    Literal("VOICE_ANSWERED"),
    Literal("VOICE_COMPLETED"),
    Literal("VOICE_BUSY"),
    Literal("VOICE_NO_ANSWER"),
    Literal("VOICE_FAILED"),
    Literal("VOICE_TTL_EXPIRED"),
    Literal("MEDIA_ALL"),
    Literal("MEDIA_PENDING"),
    Literal("MEDIA_QUEUED"),
    Literal("MEDIA_SUCCESSFUL"),
    Literal("MEDIA_DELIVERED"),
    Literal("MEDIA_INVALID"),
    Literal("MEDIA_INVALID_MESSAGE"),
    Literal("MEDIA_UNREACHABLE"),
    Literal("MEDIA_CARRIER_UNREACHABLE"),
    Literal("MEDIA_BLOCKED"),
    Literal("MEDIA_CARRIER_BLOCKED"),
    Literal("MEDIA_SPAM"),
    Literal("MEDIA_UNKNOWN"),
    Literal("MEDIA_TTL_EXPIRED"),
    Literal("MEDIA_FILE_INACCESSIBLE"),
    Literal("MEDIA_FILE_TYPE_UNSUPPORTED"),
    Literal("MEDIA_FILE_SIZE_EXCEEDED"),
    Literal("RCS_ALL"),
    Literal("RCS_QUEUED"),
    Literal("RCS_SENT"),
    Literal("RCS_DELIVERED"),
    Literal("RCS_READ"),
    Literal("RCS_FAILED"),
    Literal("RCS_TTL_EXPIRED"),
    Literal("RCS_PROTECT_BLOCKED"),
    Literal("RCS_FALLEN_BACK_TO_SMS"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const NotifyConfigurationDisplayName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(15),
      schemaPattern_10.annotate({
        identifier: "NotifyConfigurationDisplayName",
      }),
    ),
);

export type NotifyConfigurationDisplayName =
  typeof NotifyConfigurationDisplayName.Type;

export const NotifyConfigurationUseCase = /* @__PURE__ */ initializeSchema(() =>
  Literal("CODE_VERIFICATION").annotate({
    identifier: "NotifyConfigurationUseCase",
  }),
);

export type NotifyConfigurationUseCase = typeof NotifyConfigurationUseCase.Type;

export const NotifyTemplateId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "NotifyTemplateId" }),
  ),
);

export type NotifyTemplateId = typeof NotifyTemplateId.Type;

export const NumberCapability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SMS"),
    Literal("VOICE"),
    Literal("MMS"),
    Literal("RCS"),
  ]).annotate({ identifier: "NumberCapability" }),
);

export type NumberCapability = typeof NumberCapability.Type;

export const NotifyConfigurationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "NotifyConfigurationArn" }),
  ),
);

export type NotifyConfigurationArn = typeof NotifyConfigurationArn.Type;

export const NotifyConfigurationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "NotifyConfigurationId" }),
  ),
);

export type NotifyConfigurationId = typeof NotifyConfigurationId.Type;

export const NotifyConfigurationTier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BASIC"), Literal("ADVANCED")]).annotate({
    identifier: "NotifyConfigurationTier",
  }),
);

export type NotifyConfigurationTier = typeof NotifyConfigurationTier.Type;

export const TierUpgradeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BASIC"),
    Literal("PENDING_UPGRADE"),
    Literal("ADVANCED"),
    Literal("REJECTED"),
  ]).annotate({ identifier: "TierUpgradeStatus" }),
);

export type TierUpgradeStatus = typeof TierUpgradeStatus.Type;

export const NotifyConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("ACTIVE"),
    Literal("REJECTED"),
    Literal("REQUIRES_VERIFICATION"),
  ]).annotate({ identifier: "NotifyConfigurationStatus" }),
);

export type NotifyConfigurationStatus = typeof NotifyConfigurationStatus.Type;

export const OptOutListName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "OptOutListName" }),
  ),
);

export type OptOutListName = typeof OptOutListName.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TRANSACTIONAL"), Literal("PROMOTIONAL")]).annotate({
    identifier: "MessageType",
  }),
);

export type MessageType = typeof MessageType.Type;

export const PoolStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATING"), Literal("ACTIVE"), Literal("DELETING")]).annotate(
    { identifier: "PoolStatus" },
  ),
);

export type PoolStatus = typeof PoolStatus.Type;

export const TwoWayChannelArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_12.annotate({ identifier: "TwoWayChannelArn" }),
  ),
);

export type TwoWayChannelArn = typeof TwoWayChannelArn.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const OptOutListNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "OptOutListNameOrArn" }),
  ),
);

export type OptOutListNameOrArn = typeof OptOutListNameOrArn.Type;

export const RcsAgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATED"),
    Literal("PENDING"),
    Literal("TESTING"),
    Literal("PARTIAL"),
    Literal("ACTIVE"),
    Literal("DELETED"),
  ]).annotate({ identifier: "RcsAgentStatus" }),
);

export type RcsAgentStatus = typeof RcsAgentStatus.Type;

export const TwoWayMediaS3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_13.annotate({ identifier: "TwoWayMediaS3BucketName" }),
  ),
);

export type TwoWayMediaS3BucketName = typeof TwoWayMediaS3BucketName.Type;

export const TwoWayMediaS3KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_14.annotate({ identifier: "TwoWayMediaS3KeyPrefix" }),
  ),
);

export type TwoWayMediaS3KeyPrefix = typeof TwoWayMediaS3KeyPrefix.Type;

export const RcsEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "RcsEventType" }),
  ),
);

export type RcsEventType = typeof RcsEventType.Type;

export const RegistrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "RegistrationType" }),
  ),
);

export type RegistrationType = typeof RegistrationType.Type;

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATED"),
    Literal("SUBMITTED"),
    Literal("AWS_REVIEWING"),
    Literal("REVIEWING"),
    Literal("REQUIRES_AUTHENTICATION"),
    Literal("PROVISIONING"),
    Literal("COMPLETE"),
    Literal("REQUIRES_UPDATES"),
    Literal("ARCHIVED"),
    Literal("CLOSED"),
    Literal("DELETED"),
  ]).annotate({ identifier: "RegistrationStatus" }),
);

export type RegistrationStatus = typeof RegistrationStatus.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const RegistrationIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "RegistrationIdOrArn" }),
  ),
);

export type RegistrationIdOrArn = typeof RegistrationIdOrArn.Type;

export const ResourceIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "ResourceIdOrArn" }),
  ),
);

export type ResourceIdOrArn = typeof ResourceIdOrArn.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20),
    schemaPattern_16.annotate({ identifier: "PhoneNumber" }),
  ),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const AttachmentBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(6990508).annotate({ identifier: "AttachmentBody" }),
  ),
);

export type AttachmentBody = typeof AttachmentBody.Type;

export const AttachmentUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_12.annotate({ identifier: "AttachmentUrl" }),
  ),
);

export type AttachmentUrl = typeof AttachmentUrl.Type;

export const AttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UPLOAD_IN_PROGRESS"),
    Literal("UPLOAD_COMPLETE"),
    Literal("UPLOAD_FAILED"),
    Literal("DELETED"),
  ]).annotate({ identifier: "AttachmentStatus" }),
);

export type AttachmentStatus = typeof AttachmentStatus.Type;

export const RegistrationVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DRAFT"),
    Literal("SUBMITTED"),
    Literal("AWS_REVIEWING"),
    Literal("REVIEWING"),
    Literal("REQUIRES_AUTHENTICATION"),
    Literal("APPROVED"),
    Literal("DISCARDED"),
    Literal("DENIED"),
    Literal("REVOKED"),
    Literal("ARCHIVED"),
    Literal("REQUIRES_OFFLINE_REVIEW"),
    Literal("PARTIALLY_APPROVED"),
  ]).annotate({ identifier: "RegistrationVersionStatus" }),
);

export type RegistrationVersionStatus = typeof RegistrationVersionStatus.Type;

export const RegistrationVersionStatusHistory =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DraftTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SubmittedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AwsReviewingTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ReviewingTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RequiresAuthenticationTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ApprovedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DiscardedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DeniedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RevokedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ArchivedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "RegistrationVersionStatusHistory" }),
  );

export type RegistrationVersionStatusHistory =
  typeof RegistrationVersionStatusHistory.Type;

export const RcsAgentIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "RcsAgentIdOrArn" }),
  ),
);

export type RcsAgentIdOrArn = typeof RcsAgentIdOrArn.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("VERIFIED"),
    Literal("UNSUPPORTED"),
  ]).annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof VerificationStatus.Type;

export const SenderId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(11),
    schemaPattern_5.annotate({ identifier: "SenderId" }),
  ),
);

export type SenderId = typeof SenderId.Type;

export const PhoneOrPoolIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "PhoneOrPoolIdOrArn" }),
  ),
);

export type PhoneOrPoolIdOrArn = typeof PhoneOrPoolIdOrArn.Type;

export const Keyword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(30),
    schemaPattern_17.annotate({ identifier: "Keyword" }),
  ),
);

export type Keyword = typeof Keyword.Type;

export const KeywordMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600),
    schemaPattern_18.annotate({ identifier: "KeywordMessage" }),
  ),
);

export type KeywordMessage = typeof KeywordMessage.Type;

export const KeywordAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AUTOMATIC_RESPONSE"),
    Literal("OPT_OUT"),
    Literal("OPT_IN"),
  ]).annotate({ identifier: "KeywordAction" }),
);

export type KeywordAction = typeof KeywordAction.Type;

export const NotifyConfigurationIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "NotifyConfigurationIdOrArn" }),
  ),
);

export type NotifyConfigurationIdOrArn = typeof NotifyConfigurationIdOrArn.Type;

export const ProtectConfigurationRuleOverrideAction =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ALLOW"), Literal("BLOCK")]).annotate({
      identifier: "ProtectConfigurationRuleOverrideAction",
    }),
  );

export type ProtectConfigurationRuleOverrideAction =
  typeof ProtectConfigurationRuleOverrideAction.Type;

export const RegistrationAttachmentIdOrArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_2.annotate({ identifier: "RegistrationAttachmentIdOrArn" }),
    ),
);

export type RegistrationAttachmentIdOrArn =
  typeof RegistrationAttachmentIdOrArn.Type;

export const AttachmentUploadErrorReason = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("INTERNAL_ERROR").annotate({
      identifier: "AttachmentUploadErrorReason",
    }),
);

export type AttachmentUploadErrorReason =
  typeof AttachmentUploadErrorReason.Type;

export const FieldPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_19.annotate({ identifier: "FieldPath" }),
  ),
);

export type FieldPath = typeof FieldPath.Type;

export const SelectChoice = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "SelectChoice" }),
  ),
);

export type SelectChoice = typeof SelectChoice.Type;

export const TextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "TextValue" }),
  ),
);

export type TextValue = typeof TextValue.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(256),
    schemaPattern_20.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10000).annotate({ identifier: "ResourcePolicy" }),
  ),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const VerifiedDestinationNumberIdOrArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_2.annotate({
        identifier: "VerifiedDestinationNumberIdOrArn",
      }),
    ),
  );

export type VerifiedDestinationNumberIdOrArn =
  typeof VerifiedDestinationNumberIdOrArn.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_21.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELF"), Literal("SHARED")]).annotate({ identifier: "Owner" }),
);

export type Owner = typeof Owner.Type;

export const PhoneNumberIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "PhoneNumberIdOrArn" }),
  ),
);

export type PhoneNumberIdOrArn = typeof PhoneNumberIdOrArn.Type;

export const SectionPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_15.annotate({ identifier: "SectionPath" }),
  ),
);

export type SectionPath = typeof SectionPath.Type;

export const SearchableNumberType = /* @__PURE__ */ initializeSchema(() =>
  Literal("TEN_DLC").annotate({ identifier: "SearchableNumberType" }),
);

export type SearchableNumberType = typeof SearchableNumberType.Type;

export const MessageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "MessageId" }),
  ),
);

export type MessageId = typeof MessageId.Type;

export const MessageFeedbackStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RECEIVED"), Literal("FAILED")]).annotate({
    identifier: "MessageFeedbackStatus",
  }),
);

export type MessageFeedbackStatus = typeof MessageFeedbackStatus.Type;

export const NumberStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("ACTIVE"),
    Literal("ASSOCIATING"),
    Literal("DISASSOCIATING"),
    Literal("DELETED"),
  ]).annotate({ identifier: "NumberStatus" }),
);

export type NumberStatus = typeof NumberStatus.Type;

export const NumberType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SHORT_CODE"),
    Literal("LONG_CODE"),
    Literal("TOLL_FREE"),
    Literal("TEN_DLC"),
    Literal("SIMULATOR"),
  ]).annotate({ identifier: "NumberType" }),
);

export type NumberType = typeof NumberType.Type;

export const SenderIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "SenderIdOrArn" }),
  ),
);

export type SenderIdOrArn = typeof SenderIdOrArn.Type;

export const RequestableNumberType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LONG_CODE"),
    Literal("TOLL_FREE"),
    Literal("TEN_DLC"),
    Literal("SIMULATOR"),
  ]).annotate({ identifier: "RequestableNumberType" }),
);

export type RequestableNumberType = typeof RequestableNumberType.Type;

export const VerificationChannel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TEXT"), Literal("VOICE")]).annotate({
    identifier: "VerificationChannel",
  }),
);

export type VerificationChannel = typeof VerificationChannel.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DE_DE"),
    Literal("EN_GB"),
    Literal("EN_US"),
    Literal("ES_419"),
    Literal("ES_ES"),
    Literal("FR_CA"),
    Literal("FR_FR"),
    Literal("IT_IT"),
    Literal("JA_JP"),
    Literal("KO_KR"),
    Literal("PT_BR"),
    Literal("ZH_CN"),
    Literal("ZH_TW"),
  ]).annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const VerificationMessageOriginationIdentity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_22.annotate({
        identifier: "VerificationMessageOriginationIdentity",
      }),
    ),
  );

export type VerificationMessageOriginationIdentity =
  typeof VerificationMessageOriginationIdentity.Type;

export const MediaMessageOriginationIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_22.annotate({
        identifier: "MediaMessageOriginationIdentity",
      }),
    ),
);

export type MediaMessageOriginationIdentity =
  typeof MediaMessageOriginationIdentity.Type;

export const TextMessageBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600),
    schemaPattern_18.annotate({ identifier: "TextMessageBody" }),
  ),
);

export type TextMessageBody = typeof TextMessageBody.Type;

export const MediaUrlValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_23.annotate({ identifier: "MediaUrlValue" }),
  ),
);

export type MediaUrlValue = typeof MediaUrlValue.Type;

export const MaxPrice = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(8),
    schemaPattern_24.annotate({ identifier: "MaxPrice" }),
  ),
);

export type MaxPrice = typeof MaxPrice.Type;

export const VoiceId = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AMY"),
    Literal("ASTRID"),
    Literal("BIANCA"),
    Literal("BRIAN"),
    Literal("CAMILA"),
    Literal("CARLA"),
    Literal("CARMEN"),
    Literal("CELINE"),
    Literal("CHANTAL"),
    Literal("CONCHITA"),
    Literal("CRISTIANO"),
    Literal("DORA"),
    Literal("EMMA"),
    Literal("ENRIQUE"),
    Literal("EWA"),
    Literal("FILIZ"),
    Literal("GERAINT"),
    Literal("GIORGIO"),
    Literal("GWYNETH"),
    Literal("HANS"),
    Literal("INES"),
    Literal("IVY"),
    Literal("JACEK"),
    Literal("JAN"),
    Literal("JOANNA"),
    Literal("JOEY"),
    Literal("JUSTIN"),
    Literal("KARL"),
    Literal("KENDRA"),
    Literal("KIMBERLY"),
    Literal("LEA"),
    Literal("LIV"),
    Literal("LOTTE"),
    Literal("LUCIA"),
    Literal("LUPE"),
    Literal("MADS"),
    Literal("MAJA"),
    Literal("MARLENE"),
    Literal("MATHIEU"),
    Literal("MATTHEW"),
    Literal("MAXIM"),
    Literal("MIA"),
    Literal("MIGUEL"),
    Literal("MIZUKI"),
    Literal("NAJA"),
    Literal("NICOLE"),
    Literal("PENELOPE"),
    Literal("RAVEENA"),
    Literal("RICARDO"),
    Literal("RUBEN"),
    Literal("RUSSELL"),
    Literal("SALLI"),
    Literal("SEOYEON"),
    Literal("TAKUMI"),
    Literal("TATYANA"),
    Literal("VICKI"),
    Literal("VITORIA"),
    Literal("ZEINA"),
    Literal("ZHIYU"),
  ]).annotate({ identifier: "VoiceId" }),
);

export type VoiceId = typeof VoiceId.Type;

export const RcsMessageOriginationIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_22.annotate({
        identifier: "RcsMessageOriginationIdentity",
      }),
    ),
);

export type RcsMessageOriginationIdentity =
  typeof RcsMessageOriginationIdentity.Type;

export const RcsMessageTrafficType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "RcsMessageTrafficType" }),
  ),
);

export type RcsMessageTrafficType = typeof RcsMessageTrafficType.Type;

export const TextMessageOriginationIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_22.annotate({
        identifier: "TextMessageOriginationIdentity",
      }),
    ),
);

export type TextMessageOriginationIdentity =
  typeof TextMessageOriginationIdentity.Type;

export const VoiceMessageOriginationIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_22.annotate({
        identifier: "VoiceMessageOriginationIdentity",
      }),
    ),
);

export type VoiceMessageOriginationIdentity =
  typeof VoiceMessageOriginationIdentity.Type;

export const VoiceMessageBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(6000),
    schemaPattern_18.annotate({ identifier: "VoiceMessageBody" }),
  ),
);

export type VoiceMessageBody = typeof VoiceMessageBody.Type;

export const VoiceMessageBodyTextType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TEXT"), Literal("SSML")]).annotate({
    identifier: "VoiceMessageBodyTextType",
  }),
);

export type VoiceMessageBodyTextType = typeof VoiceMessageBodyTextType.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_21.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const NotifyPoolIdOrUnset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_25.annotate({ identifier: "NotifyPoolIdOrUnset" }),
  ),
);

export type NotifyPoolIdOrUnset = typeof NotifyPoolIdOrUnset.Type;

export const TwoWayMediaS3BucketNameOrUnset = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_26.annotate({
        identifier: "TwoWayMediaS3BucketNameOrUnset",
      }),
    ),
);

export type TwoWayMediaS3BucketNameOrUnset =
  typeof TwoWayMediaS3BucketNameOrUnset.Type;

export const IamRoleArnOrUnset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_27.annotate({ identifier: "IamRoleArnOrUnset" }),
  ),
);

export type IamRoleArnOrUnset = typeof IamRoleArnOrUnset.Type;

export const VerificationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20),
    schemaPattern_28.annotate({ identifier: "VerificationCode" }),
  ),
);

export type VerificationCode = typeof VerificationCode.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(256),
    schemaPattern_29.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const LogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "LogGroupArn" }),
  ),
);

export type LogGroupArn = typeof LogGroupArn.Type;

export const DeliveryStreamArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "DeliveryStreamArn" }),
  ),
);

export type DeliveryStreamArn = typeof DeliveryStreamArn.Type;

export const SnsTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "SnsTopicArn" }),
  ),
);

export type SnsTopicArn = typeof SnsTopicArn.Type;

export const AccountAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCOUNT_TIER"),
    Literal("DEFAULT_PROTECT_CONFIGURATION_ID"),
  ]).annotate({ identifier: "AccountAttributeName" }),
);

export type AccountAttributeName = typeof AccountAttributeName.Type;

export const AccountLimitName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PHONE_NUMBERS"),
    Literal("POOLS"),
    Literal("CONFIGURATION_SETS"),
    Literal("OPT_OUT_LISTS"),
    Literal("SENDER_IDS"),
    Literal("REGISTRATIONS"),
    Literal("REGISTRATION_ATTACHMENTS"),
    Literal("VERIFIED_DESTINATION_NUMBERS"),
  ]).annotate({ identifier: "AccountLimitName" }),
);

export type AccountLimitName = typeof AccountLimitName.Type;

export const ConfigurationSetFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("event-destination-name"),
    Literal("matching-event-types"),
    Literal("default-message-type"),
    Literal("default-sender-id"),
    Literal("default-message-feedback-enabled"),
    Literal("protect-configuration-id"),
  ]).annotate({ identifier: "ConfigurationSetFilterName" }),
);

export type ConfigurationSetFilterName = typeof ConfigurationSetFilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_30.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const KeywordFilterName = /* @__PURE__ */ initializeSchema(() =>
  Literal("keyword-action").annotate({ identifier: "KeywordFilterName" }),
);

export type KeywordFilterName = typeof KeywordFilterName.Type;

export const NotifyConfigurationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("display-name"),
      Literal("enabled-countries"),
      Literal("enabled-channels"),
      Literal("default-template"),
      Literal("default-pool"),
      Literal("use-case"),
      Literal("status"),
      Literal("deletion-protection-enabled"),
      Literal("tier-upgrade-status"),
    ]).annotate({ identifier: "NotifyConfigurationFilterName" }),
);

export type NotifyConfigurationFilterName =
  typeof NotifyConfigurationFilterName.Type;

export const NotifyTemplateFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("template-type"),
    Literal("channels"),
    Literal("tier-access"),
    Literal("supported-countries"),
    Literal("language-code"),
    Literal("supported-voice-ids"),
  ]).annotate({ identifier: "NotifyTemplateFilterName" }),
);

export type NotifyTemplateFilterName = typeof NotifyTemplateFilterName.Type;

export const NotifyTemplateType = /* @__PURE__ */ initializeSchema(() =>
  Literal("OTP_VERIFICATION").annotate({ identifier: "NotifyTemplateType" }),
);

export type NotifyTemplateType = typeof NotifyTemplateType.Type;

export const NotifyTemplateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("INACTIVE")]).annotate({
    identifier: "NotifyTemplateStatus",
  }),
);

export type NotifyTemplateStatus = typeof NotifyTemplateStatus.Type;

export const NotifyLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(5),
    schemaPattern_31.annotate({ identifier: "NotifyLanguageCode" }),
  ),
);

export type NotifyLanguageCode = typeof NotifyLanguageCode.Type;

export const TemplateContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "TemplateContent" }),
  ),
);

export type TemplateContent = typeof TemplateContent.Type;

export const OptedOutFilterName = /* @__PURE__ */ initializeSchema(() =>
  Literal("end-user-opted-out").annotate({ identifier: "OptedOutFilterName" }),
);

export type OptedOutFilterName = typeof OptedOutFilterName.Type;

export const PhoneNumberFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("status"),
    Literal("iso-country-code"),
    Literal("message-type"),
    Literal("number-capability"),
    Literal("number-type"),
    Literal("two-way-enabled"),
    Literal("self-managed-opt-outs-enabled"),
    Literal("opt-out-list-name"),
    Literal("deletion-protection-enabled"),
    Literal("two-way-channel-arn"),
  ]).annotate({ identifier: "PhoneNumberFilterName" }),
);

export type PhoneNumberFilterName = typeof PhoneNumberFilterName.Type;

export const PoolFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("status"),
    Literal("message-type"),
    Literal("two-way-enabled"),
    Literal("self-managed-opt-outs-enabled"),
    Literal("opt-out-list-name"),
    Literal("shared-routes-enabled"),
    Literal("deletion-protection-enabled"),
    Literal("two-way-channel-arn"),
  ]).annotate({ identifier: "PoolFilterName" }),
);

export type PoolFilterName = typeof PoolFilterName.Type;

export const ProtectConfigurationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("account-default"),
      Literal("deletion-protection-enabled"),
    ]).annotate({ identifier: "ProtectConfigurationFilterName" }),
);

export type ProtectConfigurationFilterName =
  typeof ProtectConfigurationFilterName.Type;

export const CountryLaunchStatusFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("country-launch-status").annotate({
      identifier: "CountryLaunchStatusFilterName",
    }),
);

export type CountryLaunchStatusFilterName =
  typeof CountryLaunchStatusFilterName.Type;

export const CountryLaunchStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATED"),
    Literal("PENDING"),
    Literal("PARTIAL"),
    Literal("ACTIVE"),
    Literal("REJECTED"),
  ]).annotate({ identifier: "CountryLaunchStatus" }),
);

export type CountryLaunchStatus = typeof CountryLaunchStatus.Type;

export const RcsAgentFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("status"),
    Literal("two-way-enabled"),
    Literal("self-managed-opt-outs-enabled"),
    Literal("opt-out-list-name"),
    Literal("deletion-protection-enabled"),
    Literal("two-way-channel-arn"),
  ]).annotate({ identifier: "RcsAgentFilterName" }),
);

export type RcsAgentFilterName = typeof RcsAgentFilterName.Type;

export const RegistrationAttachmentFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("attachment-status").annotate({
      identifier: "RegistrationAttachmentFilterName",
    }),
  );

export type RegistrationAttachmentFilterName =
  typeof RegistrationAttachmentFilterName.Type;

export const FieldType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELECT"), Literal("TEXT"), Literal("ATTACHMENT")]).annotate({
    identifier: "FieldType",
  }),
);

export type FieldType = typeof FieldType.Type;

export const FieldRequirement = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUIRED"),
    Literal("CONDITIONAL"),
    Literal("OPTIONAL"),
  ]).annotate({ identifier: "FieldRequirement" }),
);

export type FieldRequirement = typeof FieldRequirement.Type;

export const SelectValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinChoices: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    MaxChoices: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    Options: Schema_Array(Schema_String),
  }).annotate({ identifier: "SelectValidation" }),
);

export type SelectValidation = typeof SelectValidation.Type;

export const TextValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinLength: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    MaxLength: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    Pattern: Schema_String,
  }).annotate({ identifier: "TextValidation" }),
);

export type TextValidation = typeof TextValidation.Type;

export const RegistrationSectionDisplayHints = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Title: Schema_String,
      ShortDescription: Schema_String,
      LongDescription: optionalKey(Schema_String),
      DocumentationTitle: optionalKey(Schema_String),
      DocumentationLink: optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationSectionDisplayHints" }),
);

export type RegistrationSectionDisplayHints =
  typeof RegistrationSectionDisplayHints.Type;

export const RegistrationTypeFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("supported-association-resource-type"),
    Literal("supported-association-iso-country-code"),
  ]).annotate({ identifier: "RegistrationTypeFilterName" }),
);

export type RegistrationTypeFilterName = typeof RegistrationTypeFilterName.Type;

export const RegistrationTypeDisplayHints = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Title: Schema_String,
      ShortDescription: optionalKey(Schema_String),
      LongDescription: optionalKey(Schema_String),
      DocumentationTitle: optionalKey(Schema_String),
      DocumentationLink: optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationTypeDisplayHints" }),
);

export type RegistrationTypeDisplayHints =
  typeof RegistrationTypeDisplayHints.Type;

export const RegistrationVersionFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("registration-version-status").annotate({
      identifier: "RegistrationVersionFilterName",
    }),
);

export type RegistrationVersionFilterName =
  typeof RegistrationVersionFilterName.Type;

export const RegistrationDeniedReasonInformation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Reason: Schema_String,
      ShortDescription: Schema_String,
      LongDescription: optionalKey(Schema_String),
      DocumentationTitle: optionalKey(Schema_String),
      DocumentationLink: optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationDeniedReasonInformation" }),
  );

export type RegistrationDeniedReasonInformation =
  typeof RegistrationDeniedReasonInformation.Type;

export const RegistrationFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("registration-type"),
    Literal("registration-status"),
  ]).annotate({ identifier: "RegistrationFilterName" }),
);

export type RegistrationFilterName = typeof RegistrationFilterName.Type;

export const SenderIdFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("sender-id"),
    Literal("iso-country-code"),
    Literal("message-type"),
    Literal("deletion-protection-enabled"),
    Literal("registered"),
  ]).annotate({ identifier: "SenderIdFilterName" }),
);

export type SenderIdFilterName = typeof SenderIdFilterName.Type;

export const SpendLimitName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TEXT_MESSAGE_MONTHLY_SPEND_LIMIT"),
    Literal("VOICE_MESSAGE_MONTHLY_SPEND_LIMIT"),
    Literal("MEDIA_MESSAGE_MONTHLY_SPEND_LIMIT"),
    Literal("NOTIFY_MESSAGE_MONTHLY_SPEND_LIMIT"),
    Literal("RCS_MESSAGE_MONTHLY_SPEND_LIMIT"),
  ]).annotate({ identifier: "SpendLimitName" }),
);

export type SpendLimitName = typeof SpendLimitName.Type;

export const VerifiedDestinationNumberFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("status"), Literal("rcs-agent-id")]).annotate({
      identifier: "VerifiedDestinationNumberFilterName",
    }),
  );

export type VerifiedDestinationNumberFilterName =
  typeof VerifiedDestinationNumberFilterName.Type;

export const PreferenceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("StartsWith"),
    Literal("EndsWith"),
    Literal("Contains"),
    Literal("ExactMatch"),
  ]).annotate({ identifier: "PreferenceType" }),
);

export type PreferenceType = typeof PreferenceType.Type;

export const NumberFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(16),
    schemaPattern_32.annotate({ identifier: "NumberFilterValue" }),
  ),
);

export type NumberFilterValue = typeof NumberFilterValue.Type;

export const PoolOriginationIdentitiesFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("iso-country-code"), Literal("number-capability")]).annotate(
      { identifier: "PoolOriginationIdentitiesFilterName" },
    ),
  );

export type PoolOriginationIdentitiesFilterName =
  typeof PoolOriginationIdentitiesFilterName.Type;

export const ProtectConfigurationRuleSetNumberOverrideFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("iso-country-code"),
      Literal("destination-phone-number-begins-with"),
      Literal("action"),
      Literal("expires-before"),
      Literal("expires-after"),
      Literal("created-before"),
      Literal("created-after"),
    ]).annotate({
      identifier: "ProtectConfigurationRuleSetNumberOverrideFilterName",
    }),
  );

export type ProtectConfigurationRuleSetNumberOverrideFilterName =
  typeof ProtectConfigurationRuleSetNumberOverrideFilterName.Type;

export const RegistrationAssociationFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("resource-type"), Literal("iso-country-code")]).annotate({
      identifier: "RegistrationAssociationFilterName",
    }),
  );

export type RegistrationAssociationFilterName =
  typeof RegistrationAssociationFilterName.Type;

export const ContextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(800),
    schemaPattern_33.annotate({ identifier: "ContextValue" }),
  ),
);

export type ContextValue = typeof ContextValue.Type;

export const DestinationCountryParameterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_12.annotate({
        identifier: "DestinationCountryParameterValue",
      }),
    ),
  );

export type DestinationCountryParameterValue =
  typeof DestinationCountryParameterValue.Type;

export const TemplateVariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "TemplateVariableValue" }),
  ),
);

export type TemplateVariableValue = typeof TemplateVariableValue.Type;

export const RcsFallbackChannel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SMS"), Literal("MMS")]).annotate({
    identifier: "RcsFallbackChannel",
  }),
);

export type RcsFallbackChannel = typeof RcsFallbackChannel.Type;

export const RcsFallbackMessageBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600),
    schemaPattern_18.annotate({ identifier: "RcsFallbackMessageBody" }),
  ),
);

export type RcsFallbackMessageBody = typeof RcsFallbackMessageBody.Type;

export const RcsFallbackOriginationIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_22.annotate({
        identifier: "RcsFallbackOriginationIdentity",
      }),
    ),
);

export type RcsFallbackOriginationIdentity =
  typeof RcsFallbackOriginationIdentity.Type;

export const LongMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "LongMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LongMap = typeof LongMap.Type;

export const CarrierStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING"), Literal("ACTIVE"), Literal("REJECTED")]).annotate({
    identifier: "CarrierStatus",
  }),
);

export type CarrierStatus = typeof CarrierStatus.Type;

export const TestingAgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATED"), Literal("PENDING"), Literal("ACTIVE")]).annotate({
    identifier: "TestingAgentStatus",
  }),
);

export type TestingAgentStatus = typeof TestingAgentStatus.Type;

export const SelectOptionDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Option: Schema_String,
    Title: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
  }).annotate({ identifier: "SelectOptionDescription" }),
);

export type SelectOptionDescription = typeof SelectOptionDescription.Type;

export const ConditionalFieldBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "ConditionalFieldBehavior" }),
  ),
);

export type ConditionalFieldBehavior = typeof ConditionalFieldBehavior.Type;

export const RegistrationAssociationBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ASSOCIATE_BEFORE_SUBMIT"),
      Literal("ASSOCIATE_ON_APPROVAL"),
      Literal("ASSOCIATE_AFTER_COMPLETE"),
    ]).annotate({ identifier: "RegistrationAssociationBehavior" }),
);

export type RegistrationAssociationBehavior =
  typeof RegistrationAssociationBehavior.Type;

export const RegistrationDisassociationBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("DISASSOCIATE_ALL_CLOSES_REGISTRATION"),
      Literal("DISASSOCIATE_ALL_ALLOWS_DELETE_REGISTRATION"),
      Literal("DELETE_REGISTRATION_DISASSOCIATES"),
    ]).annotate({ identifier: "RegistrationDisassociationBehavior" }),
  );

export type RegistrationDisassociationBehavior =
  typeof RegistrationDisassociationBehavior.Type;

export const ProtectStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALLOW"),
    Literal("BLOCK"),
    Literal("MONITOR"),
    Literal("FILTER"),
  ]).annotate({ identifier: "ProtectStatus" }),
);

export type ProtectStatus = typeof ProtectStatus.Type;

export const TemplateVariableType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STRING"), Literal("INTEGER"), Literal("BOOLEAN")]).annotate({
    identifier: "TemplateVariableType",
  }),
);

export type TemplateVariableType = typeof TemplateVariableType.Type;

export const TemplateVariableSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CUSTOMER"), Literal("SYSTEM")]).annotate({
    identifier: "TemplateVariableSource",
  }),
);

export type TemplateVariableSource = typeof TemplateVariableSource.Type;

export const RcsTextBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(3072),
    schemaPattern_18.annotate({ identifier: "RcsTextBody" }),
  ),
);

export type RcsTextBody = typeof RcsTextBody.Type;

export const RcsMediaUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2000),
    schemaPattern_35.annotate({ identifier: "RcsMediaUrl" }),
  ),
);

export type RcsMediaUrl = typeof RcsMediaUrl.Type;

export const RcsSuggestedActionText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25).annotate({ identifier: "RcsSuggestedActionText" }),
  ),
);

export type RcsSuggestedActionText = typeof RcsSuggestedActionText.Type;

export const RcsPostbackData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "RcsPostbackData" }),
  ),
);

export type RcsPostbackData = typeof RcsPostbackData.Type;

export const RcsOpenUrlValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_36.annotate({ identifier: "RcsOpenUrlValue" }),
  ),
);

export type RcsOpenUrlValue = typeof RcsOpenUrlValue.Type;

export const RcsLocationLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "RcsLocationLabel" }),
  ),
);

export type RcsLocationLabel = typeof RcsLocationLabel.Type;

export const RcsCalendarEventTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "RcsCalendarEventTitle" }),
  ),
);

export type RcsCalendarEventTitle = typeof RcsCalendarEventTitle.Type;

export const RcsCalendarEventDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500).annotate({
        identifier: "RcsCalendarEventDescription",
      }),
    ),
);

export type RcsCalendarEventDescription =
  typeof RcsCalendarEventDescription.Type;

export const ConditionOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "ConditionOperator" }),
  ),
);

export type ConditionOperator = typeof ConditionOperator.Type;

export const ConditionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ConditionValue" }),
  ),
);

export type ConditionValue = typeof ConditionValue.Type;

export const RcsCardTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200).annotate({ identifier: "RcsCardTitle" }),
  ),
);

export type RcsCardTitle = typeof RcsCardTitle.Type;

export const RcsCardDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2000).annotate({ identifier: "RcsCardDescription" }),
  ),
);

export type RcsCardDescription = typeof RcsCardDescription.Type;

export const DeletePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolId: PoolIdOrArn,
  }),
);

export type DeletePoolRequest = typeof DeletePoolRequest.Type;

export const AssociateOriginationIdentityResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PoolArn: optionalKey(Schema_String),
      PoolId: optionalKey(Schema_String),
      OriginationIdentityArn: optionalKey(Schema_String),
      OriginationIdentity: optionalKey(Schema_String),
      IsoCountryCode: optionalKey(IsoCountryCode),
    }),
  );

export type AssociateOriginationIdentityResult =
  typeof AssociateOriginationIdentityResult.Type;

export const DisassociateOriginationIdentityResult =
  AssociateOriginationIdentityResult;

export type DisassociateOriginationIdentityResult =
  typeof DisassociateOriginationIdentityResult.Type;

export const AssociateOriginationIdentityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PoolId: PoolIdOrArn,
      OriginationIdentity: PhoneOrSenderIdOrArn,
      IsoCountryCode: optionalKey(IsoCountryCode),
      ClientToken: optionalKey(ClientToken),
    }),
  );

export type AssociateOriginationIdentityRequest =
  typeof AssociateOriginationIdentityRequest.Type;

export const DisassociateOriginationIdentityRequest =
  AssociateOriginationIdentityRequest;

export type DisassociateOriginationIdentityRequest =
  typeof DisassociateOriginationIdentityRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    Reason: optionalKey(AccessDeniedExceptionReason),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    Reason: optionalKey(ConflictExceptionReason),
    ResourceType: optionalKey(ResourceType),
    ResourceId: optionalKey(Schema_String),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    ResourceType: optionalKey(ResourceType),
    ResourceId: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
      Reason: optionalKey(ServiceQuotaExceededExceptionReason),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    Reason: optionalKey(ValidationExceptionReason),
    Fields: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeleteProtectConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
    }),
  );

export type DeleteProtectConfigurationRequest =
  typeof DeleteProtectConfigurationRequest.Type;

export const SetAccountDefaultProtectConfigurationRequest =
  DeleteProtectConfigurationRequest;

export type SetAccountDefaultProtectConfigurationRequest =
  typeof SetAccountDefaultProtectConfigurationRequest.Type;

export const UpdateProtectConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateProtectConfigurationRequest =
  typeof UpdateProtectConfigurationRequest.Type;

export const AssociateProtectConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      ConfigurationSetName: ConfigurationSetNameOrArn,
    }),
  );

export type AssociateProtectConfigurationRequest =
  typeof AssociateProtectConfigurationRequest.Type;

export const DeleteConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
    }),
);

export type DeleteConfigurationSetRequest =
  typeof DeleteConfigurationSetRequest.Type;

export const DeleteDefaultMessageTypeRequest = DeleteConfigurationSetRequest;

export type DeleteDefaultMessageTypeRequest =
  typeof DeleteDefaultMessageTypeRequest.Type;

export const DeleteDefaultSenderIdRequest = DeleteConfigurationSetRequest;

export type DeleteDefaultSenderIdRequest =
  typeof DeleteDefaultSenderIdRequest.Type;

export const DisassociateProtectConfigurationRequest =
  AssociateProtectConfigurationRequest;

export type DisassociateProtectConfigurationRequest =
  typeof DisassociateProtectConfigurationRequest.Type;

export const SetDefaultMessageFeedbackEnabledRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
      MessageFeedbackEnabled: Schema_Boolean,
    }),
  );

export type SetDefaultMessageFeedbackEnabledRequest =
  typeof SetDefaultMessageFeedbackEnabledRequest.Type;

export const SetDefaultMessageFeedbackEnabledResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetArn: optionalKey(Schema_String),
      ConfigurationSetName: optionalKey(ConfigurationSetName),
      MessageFeedbackEnabled: optionalKey(Schema_Boolean),
    }),
  );

export type SetDefaultMessageFeedbackEnabledResult =
  typeof SetDefaultMessageFeedbackEnabledResult.Type;

export const AssociateProtectConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetArn: Schema_String,
      ConfigurationSetName: ConfigurationSetName,
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
    }),
  );

export type AssociateProtectConfigurationResult =
  typeof AssociateProtectConfigurationResult.Type;

export const DeleteAccountDefaultProtectConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DefaultProtectConfigurationArn: ProtectConfigurationArn,
      DefaultProtectConfigurationId: ProtectConfigurationId,
    }),
  );

export type DeleteAccountDefaultProtectConfigurationResult =
  typeof DeleteAccountDefaultProtectConfigurationResult.Type;

export const DeleteProtectConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      AccountDefault: Schema_Boolean.annotate({ default: false }),
      DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    }),
  );

export type DeleteProtectConfigurationResult =
  typeof DeleteProtectConfigurationResult.Type;

export const DisassociateProtectConfigurationResult =
  AssociateProtectConfigurationResult;

export type DisassociateProtectConfigurationResult =
  typeof DisassociateProtectConfigurationResult.Type;

export const SetAccountDefaultProtectConfigurationResult =
  DeleteAccountDefaultProtectConfigurationResult;

export type SetAccountDefaultProtectConfigurationResult =
  typeof SetAccountDefaultProtectConfigurationResult.Type;

export const UpdateProtectConfigurationResult =
  DeleteProtectConfigurationResult;

export type UpdateProtectConfigurationResult =
  typeof UpdateProtectConfigurationResult.Type;

export const ProtectConfigurationInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      AccountDefault: Schema_Boolean.annotate({ default: false }),
      DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "ProtectConfigurationInformation" }),
);

export type ProtectConfigurationInformation =
  typeof ProtectConfigurationInformation.Type;

export const CarrierLookupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumber: CarrierLookupInputPhoneNumberType,
    EnableCleansing: optionalKey(Schema_Boolean),
  }),
);

export type CarrierLookupRequest = typeof CarrierLookupRequest.Type;

export const CarrierLookupResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    E164PhoneNumber: E164PhoneNumberType,
    DialingCountryCode: optionalKey(DialingCountryCodeType),
    IsoCountryCode: optionalKey(IsoCountryCode),
    Country: optionalKey(Schema_String),
    MCC: optionalKey(MCCType),
    MNC: optionalKey(MNCType),
    Carrier: optionalKey(Schema_String),
    PhoneNumberType: PhoneNumberType,
    OriginalPhoneNumber: optionalKey(CarrierLookupInputPhoneNumberType),
  }),
);

export type CarrierLookupResult = typeof CarrierLookupResult.Type;

export const DeleteEventDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
      EventDestinationName: EventDestinationName,
    }),
);

export type DeleteEventDestinationRequest =
  typeof DeleteEventDestinationRequest.Type;

export const SendNotifyTextMessageResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MessageId: optionalKey(Schema_String),
      TemplateId: optionalKey(NotifyTemplateId),
      ResolvedMessageBody: optionalKey(Schema_String),
    }),
);

export type SendNotifyTextMessageResult =
  typeof SendNotifyTextMessageResult.Type;

export const SendNotifyVoiceMessageResult = SendNotifyTextMessageResult;

export type SendNotifyVoiceMessageResult =
  typeof SendNotifyVoiceMessageResult.Type;

export const GetProtectConfigurationCountryRuleSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      NumberCapability: NumberCapability,
    }),
  );

export type GetProtectConfigurationCountryRuleSetRequest =
  typeof GetProtectConfigurationCountryRuleSetRequest.Type;

export const NotifyCountryInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IsoCountryCode: IsoCountryCode,
    CountryName: Schema_String,
    SupportedChannels: Schema_Array(NumberCapability).check(
      isMinLength(1),
      isMaxLength(4),
    ),
    SupportedUseCases: Schema_Array(NotifyConfigurationUseCase).check(
      isMinLength(1),
      isMaxLength(4),
    ),
    SupportedTiers: Schema_Array(NotifyConfigurationTier).check(
      isMinLength(1),
      isMaxLength(2),
    ),
    CustomerOwnedIdentityRequired: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "NotifyCountryInformation" }),
);

export type NotifyCountryInformation = typeof NotifyCountryInformation.Type;

export const DeleteNotifyConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotifyConfigurationArn: NotifyConfigurationArn,
      NotifyConfigurationId: NotifyConfigurationId,
      DisplayName: NotifyConfigurationDisplayName,
      UseCase: NotifyConfigurationUseCase,
      DefaultTemplateId: optionalKey(NotifyTemplateId),
      PoolId: optionalKey(Schema_String),
      EnabledCountries: optionalKey(
        Schema_Array(IsoCountryCode).check(isMinLength(0), isMaxLength(300)),
      ),
      EnabledChannels: Schema_Array(NumberCapability).check(
        isMinLength(1),
        isMaxLength(4),
      ),
      Tier: NotifyConfigurationTier,
      TierUpgradeStatus: TierUpgradeStatus,
      Status: NotifyConfigurationStatus,
      RejectionReason: optionalKey(Schema_String),
      DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DeleteNotifyConfigurationResult =
  typeof DeleteNotifyConfigurationResult.Type;

export const UpdateNotifyConfigurationResult = DeleteNotifyConfigurationResult;

export type UpdateNotifyConfigurationResult =
  typeof UpdateNotifyConfigurationResult.Type;

export const NotifyConfigurationInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotifyConfigurationArn: NotifyConfigurationArn,
      NotifyConfigurationId: NotifyConfigurationId,
      DisplayName: NotifyConfigurationDisplayName,
      UseCase: NotifyConfigurationUseCase,
      DefaultTemplateId: optionalKey(NotifyTemplateId),
      PoolId: optionalKey(Schema_String),
      EnabledCountries: optionalKey(
        Schema_Array(IsoCountryCode).check(isMinLength(0), isMaxLength(300)),
      ),
      EnabledChannels: Schema_Array(NumberCapability).check(
        isMinLength(1),
        isMaxLength(4),
      ),
      Tier: NotifyConfigurationTier,
      TierUpgradeStatus: TierUpgradeStatus,
      Status: NotifyConfigurationStatus,
      RejectionReason: optionalKey(Schema_String),
      DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "NotifyConfigurationInformation" }),
);

export type NotifyConfigurationInformation =
  typeof NotifyConfigurationInformation.Type;

export const DeleteOptOutListResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptOutListArn: optionalKey(Schema_String),
    OptOutListName: optionalKey(OptOutListName),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DeleteOptOutListResult = typeof DeleteOptOutListResult.Type;

export const OptOutListInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptOutListArn: Schema_String,
    OptOutListName: OptOutListName,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "OptOutListInformation" }),
);

export type OptOutListInformation = typeof OptOutListInformation.Type;

export const DeleteDefaultMessageTypeResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetArn: optionalKey(Schema_String),
      ConfigurationSetName: optionalKey(ConfigurationSetName),
      MessageType: optionalKey(MessageType),
    }),
);

export type DeleteDefaultMessageTypeResult =
  typeof DeleteDefaultMessageTypeResult.Type;

export const SetDefaultMessageTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
      MessageType: MessageType,
    }),
);

export type SetDefaultMessageTypeRequest =
  typeof SetDefaultMessageTypeRequest.Type;

export const SetDefaultMessageTypeResult = DeleteDefaultMessageTypeResult;

export type SetDefaultMessageTypeResult =
  typeof SetDefaultMessageTypeResult.Type;

export const DeletePoolResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolArn: optionalKey(Schema_String),
    PoolId: optionalKey(Schema_String),
    Status: optionalKey(PoolStatus),
    MessageType: optionalKey(MessageType),
    TwoWayEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: optionalKey(OptOutListName),
    SharedRoutesEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DeletePoolResult = typeof DeletePoolResult.Type;

export const UpdatePoolResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolArn: optionalKey(Schema_String),
    PoolId: optionalKey(Schema_String),
    Status: optionalKey(PoolStatus),
    MessageType: optionalKey(MessageType),
    TwoWayEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: optionalKey(OptOutListName),
    SharedRoutesEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdatePoolResult = typeof UpdatePoolResult.Type;

export const PoolInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolArn: Schema_String,
    PoolId: Schema_String,
    Status: PoolStatus,
    MessageType: MessageType,
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: OptOutListName,
    SharedRoutesEnabled: Schema_Boolean.annotate({ default: false }),
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "PoolInformation" }),
);

export type PoolInformation = typeof PoolInformation.Type;

export const DeleteOptOutListRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptOutListName: OptOutListNameOrArn,
  }),
);

export type DeleteOptOutListRequest = typeof DeleteOptOutListRequest.Type;

export const UpdatePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolId: PoolIdOrArn,
    TwoWayEnabled: optionalKey(Schema_Boolean),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: optionalKey(Schema_Boolean),
    OptOutListName: optionalKey(OptOutListNameOrArn),
    SharedRoutesEnabled: optionalKey(Schema_Boolean),
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
  }),
);

export type UpdatePoolRequest = typeof UpdatePoolRequest.Type;

export const DeleteRcsAgentResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RcsAgentArn: Schema_String,
    RcsAgentId: Schema_String,
    Status: RcsAgentStatus,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: optionalKey(OptOutListName),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayRcsEventsEnabled: optionalKey(
      Schema_Array(RcsEventType).check(isMinLength(0), isMaxLength(100)),
    ),
  }),
);

export type DeleteRcsAgentResult = typeof DeleteRcsAgentResult.Type;

export const UpdateRcsAgentResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RcsAgentArn: Schema_String,
    RcsAgentId: Schema_String,
    Status: RcsAgentStatus,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: optionalKey(OptOutListName),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayMediaS3BucketName: optionalKey(TwoWayMediaS3BucketName),
    TwoWayMediaS3KeyPrefix: optionalKey(TwoWayMediaS3KeyPrefix),
    TwoWayMediaS3Role: optionalKey(IamRoleArn),
    TwoWayRcsEventsEnabled: optionalKey(
      Schema_Array(RcsEventType).check(isMinLength(0), isMaxLength(100)),
    ),
  }),
);

export type UpdateRcsAgentResult = typeof UpdateRcsAgentResult.Type;

export const DeleteRegistrationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistrationArn: Schema_String,
    RegistrationId: Schema_String,
    RegistrationType: RegistrationType,
    RegistrationStatus: RegistrationStatus,
    CurrentVersionNumber: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
    ApprovedVersionNumber: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
    LatestDeniedVersionNumber: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
    AdditionalAttributes: optionalKey(StringMap),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type DeleteRegistrationResult = typeof DeleteRegistrationResult.Type;

export const RegistrationInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistrationArn: Schema_String,
    RegistrationId: Schema_String,
    RegistrationType: RegistrationType,
    RegistrationStatus: RegistrationStatus,
    CurrentVersionNumber: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
    ApprovedVersionNumber: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
    LatestDeniedVersionNumber: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
    AdditionalAttributes: optionalKey(StringMap),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RegistrationInformation" }),
);

export type RegistrationInformation = typeof RegistrationInformation.Type;

export const CreateRegistrationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationId: RegistrationIdOrArn,
    }),
  );

export type CreateRegistrationVersionRequest =
  typeof CreateRegistrationVersionRequest.Type;

export const DeleteRegistrationRequest = CreateRegistrationVersionRequest;

export type DeleteRegistrationRequest = typeof DeleteRegistrationRequest.Type;

export const DiscardRegistrationVersionRequest =
  CreateRegistrationVersionRequest;

export type DiscardRegistrationVersionRequest =
  typeof DiscardRegistrationVersionRequest.Type;

export const SubmitRegistrationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationId: RegistrationIdOrArn,
      AwsReview: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type SubmitRegistrationVersionRequest =
  typeof SubmitRegistrationVersionRequest.Type;

export const CreateRegistrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationId: RegistrationIdOrArn,
      ResourceId: ResourceIdOrArn,
    }),
  );

export type CreateRegistrationAssociationRequest =
  typeof CreateRegistrationAssociationRequest.Type;

export const CreateRegistrationAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      RegistrationType: RegistrationType,
      ResourceArn: Schema_String,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      IsoCountryCode: optionalKey(IsoCountryCode),
      PhoneNumber: optionalKey(PhoneNumber),
    }),
  );

export type CreateRegistrationAssociationResult =
  typeof CreateRegistrationAssociationResult.Type;

export const DeleteOptedOutNumberRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OptOutListName: OptOutListNameOrArn,
      OptedOutNumber: PhoneNumber,
    }),
);

export type DeleteOptedOutNumberRequest =
  typeof DeleteOptedOutNumberRequest.Type;

export const DeleteOptedOutNumberResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptOutListArn: optionalKey(Schema_String),
    OptOutListName: optionalKey(OptOutListName),
    OptedOutNumber: optionalKey(PhoneNumber),
    OptedOutTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndUserOptedOut: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteOptedOutNumberResult = typeof DeleteOptedOutNumberResult.Type;

export const DeleteProtectConfigurationRuleSetNumberOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      DestinationPhoneNumber: PhoneNumber,
    }),
  );

export type DeleteProtectConfigurationRuleSetNumberOverrideRequest =
  typeof DeleteProtectConfigurationRuleSetNumberOverrideRequest.Type;

export const DeleteVerifiedDestinationNumberResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedDestinationNumberArn: Schema_String,
      VerifiedDestinationNumberId: Schema_String,
      DestinationPhoneNumber: PhoneNumber,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DeleteVerifiedDestinationNumberResult =
  typeof DeleteVerifiedDestinationNumberResult.Type;

export const PutOptedOutNumberRequest = DeleteOptedOutNumberRequest;

export type PutOptedOutNumberRequest = typeof PutOptedOutNumberRequest.Type;

export const PutOptedOutNumberResult = DeleteOptedOutNumberResult;

export type PutOptedOutNumberResult = typeof PutOptedOutNumberResult.Type;

export const OptedOutNumberInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptedOutNumber: PhoneNumber,
    OptedOutTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndUserOptedOut: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "OptedOutNumberInformation" }),
);

export type OptedOutNumberInformation = typeof OptedOutNumberInformation.Type;

export const OriginationIdentityMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OriginationIdentityArn: Schema_String,
      OriginationIdentity: Schema_String,
      IsoCountryCode: IsoCountryCode,
      NumberCapabilities: Schema_Array(NumberCapability).check(
        isMinLength(1),
        isMaxLength(4),
      ),
      PhoneNumber: optionalKey(PhoneNumber),
    }).annotate({ identifier: "OriginationIdentityMetadata" }),
);

export type OriginationIdentityMetadata =
  typeof OriginationIdentityMetadata.Type;

export const RegistrationAssociationMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: Schema_String,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      IsoCountryCode: optionalKey(IsoCountryCode),
      PhoneNumber: optionalKey(PhoneNumber),
    }).annotate({ identifier: "RegistrationAssociationMetadata" }),
);

export type RegistrationAssociationMetadata =
  typeof RegistrationAssociationMetadata.Type;

export const CreateRegistrationVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
      RegistrationVersionStatus: RegistrationVersionStatus,
      RegistrationVersionStatusHistory: RegistrationVersionStatusHistory,
    }),
);

export type CreateRegistrationVersionResult =
  typeof CreateRegistrationVersionResult.Type;

export const DiscardRegistrationVersionResult = CreateRegistrationVersionResult;

export type DiscardRegistrationVersionResult =
  typeof DiscardRegistrationVersionResult.Type;

export const SubmitRegistrationVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
      RegistrationVersionStatus: RegistrationVersionStatus,
      RegistrationVersionStatusHistory: RegistrationVersionStatusHistory,
      AwsReview: Schema_Boolean.annotate({ default: false }),
    }),
);

export type SubmitRegistrationVersionResult =
  typeof SubmitRegistrationVersionResult.Type;

export const DeleteRcsAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RcsAgentId: RcsAgentIdOrArn,
  }),
);

export type DeleteRcsAgentRequest = typeof DeleteRcsAgentRequest.Type;

export const VerifyDestinationNumberResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VerifiedDestinationNumberArn: Schema_String,
      VerifiedDestinationNumberId: Schema_String,
      DestinationPhoneNumber: PhoneNumber,
      Status: VerificationStatus,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type VerifyDestinationNumberResult =
  typeof VerifyDestinationNumberResult.Type;

export const VerifiedDestinationNumberInformation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedDestinationNumberArn: Schema_String,
      VerifiedDestinationNumberId: Schema_String,
      DestinationPhoneNumber: PhoneNumber,
      Status: VerificationStatus,
      RcsAgentId: optionalKey(Schema_String),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "VerifiedDestinationNumberInformation" }),
  );

export type VerifiedDestinationNumberInformation =
  typeof VerifiedDestinationNumberInformation.Type;

export const DeleteDefaultSenderIdResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetArn: optionalKey(Schema_String),
      ConfigurationSetName: optionalKey(ConfigurationSetName),
      SenderId: optionalKey(SenderId),
    }),
);

export type DeleteDefaultSenderIdResult =
  typeof DeleteDefaultSenderIdResult.Type;

export const ReleaseSenderIdResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderIdArn: Schema_String,
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: Schema_Array(MessageType).check(isMaxLength(2)),
    MonthlyLeasingPrice: Schema_String,
    Registered: Schema_Boolean.annotate({ default: false }),
    RegistrationId: optionalKey(Schema_String),
  }),
);

export type ReleaseSenderIdResult = typeof ReleaseSenderIdResult.Type;

export const SetDefaultSenderIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigurationSetName: ConfigurationSetNameOrArn,
    SenderId: SenderId,
  }),
);

export type SetDefaultSenderIdRequest = typeof SetDefaultSenderIdRequest.Type;

export const SetDefaultSenderIdResult = DeleteDefaultSenderIdResult;

export type SetDefaultSenderIdResult = typeof SetDefaultSenderIdResult.Type;

export const UpdateSenderIdResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderIdArn: Schema_String,
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: Schema_Array(MessageType).check(isMaxLength(2)),
    MonthlyLeasingPrice: Schema_String,
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    Registered: Schema_Boolean.annotate({ default: false }),
    RegistrationId: optionalKey(Schema_String),
  }),
);

export type UpdateSenderIdResult = typeof UpdateSenderIdResult.Type;

export const DeleteKeywordRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OriginationIdentity: PhoneOrPoolIdOrArn,
    Keyword: Keyword,
  }),
);

export type DeleteKeywordRequest = typeof DeleteKeywordRequest.Type;

export const DeleteKeywordResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OriginationIdentityArn: optionalKey(Schema_String),
    OriginationIdentity: optionalKey(Schema_String),
    Keyword: optionalKey(Keyword),
    KeywordMessage: optionalKey(KeywordMessage),
    KeywordAction: optionalKey(KeywordAction),
  }),
);

export type DeleteKeywordResult = typeof DeleteKeywordResult.Type;

export const PutKeywordRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OriginationIdentity: PhoneOrPoolIdOrArn,
    Keyword: Keyword,
    KeywordMessage: KeywordMessage,
    KeywordAction: optionalKey(KeywordAction),
  }),
);

export type PutKeywordRequest = typeof PutKeywordRequest.Type;

export const PutKeywordResult = DeleteKeywordResult;

export type PutKeywordResult = typeof PutKeywordResult.Type;

export const KeywordInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Keyword: Keyword,
    KeywordMessage: KeywordMessage,
    KeywordAction: KeywordAction,
  }).annotate({ identifier: "KeywordInformation" }),
);

export type KeywordInformation = typeof KeywordInformation.Type;

export const DeleteNotifyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotifyConfigurationId: NotifyConfigurationIdOrArn,
    }),
  );

export type DeleteNotifyConfigurationRequest =
  typeof DeleteNotifyConfigurationRequest.Type;

export const DeleteProtectConfigurationRuleSetNumberOverrideResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
      DestinationPhoneNumber: PhoneNumber,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Action: ProtectConfigurationRuleOverrideAction,
      IsoCountryCode: optionalKey(IsoCountryCode),
      ExpirationTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DeleteProtectConfigurationRuleSetNumberOverrideResult =
  typeof DeleteProtectConfigurationRuleSetNumberOverrideResult.Type;

export const PutProtectConfigurationRuleSetNumberOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(ClientToken),
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      DestinationPhoneNumber: PhoneNumber,
      Action: ProtectConfigurationRuleOverrideAction,
      ExpirationTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type PutProtectConfigurationRuleSetNumberOverrideRequest =
  typeof PutProtectConfigurationRuleSetNumberOverrideRequest.Type;

export const PutProtectConfigurationRuleSetNumberOverrideResult =
  DeleteProtectConfigurationRuleSetNumberOverrideResult;

export type PutProtectConfigurationRuleSetNumberOverrideResult =
  typeof PutProtectConfigurationRuleSetNumberOverrideResult.Type;

export const ProtectConfigurationRuleSetNumberOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DestinationPhoneNumber: PhoneNumber,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Action: ProtectConfigurationRuleOverrideAction,
      IsoCountryCode: optionalKey(IsoCountryCode),
      ExpirationTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ProtectConfigurationRuleSetNumberOverride" }),
  );

export type ProtectConfigurationRuleSetNumberOverride =
  typeof ProtectConfigurationRuleSetNumberOverride.Type;

export const DeleteRegistrationAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationAttachmentId: RegistrationAttachmentIdOrArn,
    }),
  );

export type DeleteRegistrationAttachmentRequest =
  typeof DeleteRegistrationAttachmentRequest.Type;

export const DeleteRegistrationAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationAttachmentArn: Schema_String,
      RegistrationAttachmentId: Schema_String,
      AttachmentStatus: AttachmentStatus,
      AttachmentUploadErrorReason: optionalKey(AttachmentUploadErrorReason),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DeleteRegistrationAttachmentResult =
  typeof DeleteRegistrationAttachmentResult.Type;

export const RegistrationAttachmentsInformation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationAttachmentArn: Schema_String,
      RegistrationAttachmentId: Schema_String,
      AttachmentStatus: AttachmentStatus,
      AttachmentUploadErrorReason: optionalKey(AttachmentUploadErrorReason),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      AttachmentUrl: optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationAttachmentsInformation" }),
  );

export type RegistrationAttachmentsInformation =
  typeof RegistrationAttachmentsInformation.Type;

export const DeleteRegistrationFieldValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationId: RegistrationIdOrArn,
      FieldPath: FieldPath,
    }),
  );

export type DeleteRegistrationFieldValueRequest =
  typeof DeleteRegistrationFieldValueRequest.Type;

export const ConditionalValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinLength: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaxLength: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Pattern: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    AllowedValues: optionalKey(
      Schema_Array(SelectChoice).check(isMaxLength(100)),
    ),
  }).annotate({ identifier: "ConditionalValidation" }),
);

export type ConditionalValidation = typeof ConditionalValidation.Type;

export const DeleteRegistrationFieldValueResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
      FieldPath: FieldPath,
      SelectChoices: optionalKey(
        Schema_Array(SelectChoice).check(isMaxLength(100)),
      ),
      TextValue: optionalKey(TextValue),
      RegistrationAttachmentId: optionalKey(Schema_String),
    }),
  );

export type DeleteRegistrationFieldValueResult =
  typeof DeleteRegistrationFieldValueResult.Type;

export const PutRegistrationFieldValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationId: RegistrationIdOrArn,
      FieldPath: FieldPath,
      SelectChoices: optionalKey(
        Schema_Array(SelectChoice).check(isMaxLength(100)),
      ),
      TextValue: optionalKey(TextValue),
      RegistrationAttachmentId: optionalKey(RegistrationAttachmentIdOrArn),
    }),
  );

export type PutRegistrationFieldValueRequest =
  typeof PutRegistrationFieldValueRequest.Type;

export const PutRegistrationFieldValueResult =
  DeleteRegistrationFieldValueResult;

export type PutRegistrationFieldValueResult =
  typeof PutRegistrationFieldValueResult.Type;

export const RegistrationFieldValueInformation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FieldPath: FieldPath,
      SelectChoices: optionalKey(
        Schema_Array(SelectChoice).check(isMaxLength(100)),
      ),
      TextValue: optionalKey(TextValue),
      RegistrationAttachmentId: optionalKey(RegistrationAttachmentIdOrArn),
      DeniedReason: optionalKey(Schema_String),
      Feedback: optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationFieldValueInformation" }),
  );

export type RegistrationFieldValueInformation =
  typeof RegistrationFieldValueInformation.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: AmazonResourceName,
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const ListTagsForResourceRequest = DeleteResourcePolicyRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const DeleteResourcePolicyResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(AmazonResourceName),
    Policy: optionalKey(ResourcePolicy),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DeleteResourcePolicyResult = typeof DeleteResourcePolicyResult.Type;

export const GetResourcePolicyResult = DeleteResourcePolicyResult;

export type GetResourcePolicyResult = typeof GetResourcePolicyResult.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: AmazonResourceName,
    Policy: ResourcePolicy,
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResult = DeleteResourcePolicyResult;

export type PutResourcePolicyResult = typeof PutResourcePolicyResult.Type;

export const DeleteVerifiedDestinationNumberRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedDestinationNumberId: VerifiedDestinationNumberIdOrArn,
    }),
  );

export type DeleteVerifiedDestinationNumberRequest =
  typeof DeleteVerifiedDestinationNumberRequest.Type;

export const DescribeAccountAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeAccountAttributesRequest =
  typeof DescribeAccountAttributesRequest.Type;

export const DescribeAccountLimitsRequest = DescribeAccountAttributesRequest;

export type DescribeAccountLimitsRequest =
  typeof DescribeAccountLimitsRequest.Type;

export const DescribeSpendLimitsRequest = DescribeAccountAttributesRequest;

export type DescribeSpendLimitsRequest = typeof DescribeSpendLimitsRequest.Type;

export const ListAvailablePhoneNumbersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AvailablePhoneNumbers: Schema_Array(PhoneNumber).check(isMaxLength(10)),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListAvailablePhoneNumbersResult =
  typeof ListAvailablePhoneNumbersResult.Type;

export const ListNotifyCountriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Channels: optionalKey(
      Schema_Array(NumberCapability).check(isMinLength(1), isMaxLength(4)),
    ),
    UseCases: optionalKey(
      Schema_Array(NotifyConfigurationUseCase).check(
        isMinLength(1),
        isMaxLength(4),
      ),
    ),
    Tier: optionalKey(NotifyConfigurationTier),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListNotifyCountriesRequest = typeof ListNotifyCountriesRequest.Type;

export const DescribeOptOutListsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptOutListNames: optionalKey(
      Schema_Array(OptOutListNameOrArn).check(isMaxLength(5)),
    ),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Owner: optionalKey(Owner),
  }),
);

export type DescribeOptOutListsRequest = typeof DescribeOptOutListsRequest.Type;

export const ReleasePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumberId: PhoneNumberIdOrArn,
  }),
);

export type ReleasePhoneNumberRequest = typeof ReleasePhoneNumberRequest.Type;

export const UpdatePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumberId: PhoneNumberIdOrArn,
    TwoWayEnabled: optionalKey(Schema_Boolean),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: optionalKey(Schema_Boolean),
    OptOutListName: optionalKey(OptOutListNameOrArn),
    InternationalSendingEnabled: optionalKey(Schema_Boolean),
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
  }),
);

export type UpdatePhoneNumberRequest = typeof UpdatePhoneNumberRequest.Type;

export const DescribeRegistrationFieldDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationType: RegistrationType,
      SectionPath: optionalKey(SectionPath),
      FieldPaths: optionalKey(Schema_Array(FieldPath).check(isMaxLength(5))),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeRegistrationFieldDefinitionsRequest =
  typeof DescribeRegistrationFieldDefinitionsRequest.Type;

export const DescribeRegistrationFieldValuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationId: RegistrationIdOrArn,
      VersionNumber: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
      SectionPath: optionalKey(SectionPath),
      FieldPaths: optionalKey(Schema_Array(FieldPath).check(isMaxLength(5))),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeRegistrationFieldValuesRequest =
  typeof DescribeRegistrationFieldValuesRequest.Type;

export const DescribeRegistrationSectionDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationType: RegistrationType,
      SectionPaths: optionalKey(
        Schema_Array(SectionPath).check(isMaxLength(5)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeRegistrationSectionDefinitionsRequest =
  typeof DescribeRegistrationSectionDefinitionsRequest.Type;

export const PutMessageFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MessageId: MessageId,
    MessageFeedbackStatus: MessageFeedbackStatus,
  }),
);

export type PutMessageFeedbackRequest = typeof PutMessageFeedbackRequest.Type;

export const PutMessageFeedbackResult = PutMessageFeedbackRequest;

export type PutMessageFeedbackResult = typeof PutMessageFeedbackResult.Type;

export const ReleasePhoneNumberResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumberArn: optionalKey(Schema_String),
    PhoneNumberId: optionalKey(Schema_String),
    PhoneNumber: optionalKey(PhoneNumber),
    Status: optionalKey(NumberStatus),
    IsoCountryCode: optionalKey(IsoCountryCode),
    MessageType: optionalKey(MessageType),
    NumberCapabilities: optionalKey(
      Schema_Array(NumberCapability).check(isMinLength(1), isMaxLength(4)),
    ),
    NumberType: optionalKey(NumberType),
    MonthlyLeasingPrice: optionalKey(Schema_String),
    TwoWayEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: optionalKey(OptOutListName),
    RegistrationId: optionalKey(Schema_String),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ReleasePhoneNumberResult = typeof ReleasePhoneNumberResult.Type;

export const UpdatePhoneNumberResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumberArn: optionalKey(Schema_String),
    PhoneNumberId: optionalKey(Schema_String),
    PhoneNumber: optionalKey(PhoneNumber),
    Status: optionalKey(NumberStatus),
    IsoCountryCode: optionalKey(IsoCountryCode),
    MessageType: optionalKey(MessageType),
    NumberCapabilities: optionalKey(
      Schema_Array(NumberCapability).check(isMinLength(1), isMaxLength(4)),
    ),
    NumberType: optionalKey(NumberType),
    MonthlyLeasingPrice: optionalKey(Schema_String),
    TwoWayEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: optionalKey(OptOutListName),
    InternationalSendingEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    RegistrationId: optionalKey(Schema_String),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdatePhoneNumberResult = typeof UpdatePhoneNumberResult.Type;

export const ReleaseSenderIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderId: SenderIdOrArn,
    IsoCountryCode: IsoCountryCode,
  }),
);

export type ReleaseSenderIdRequest = typeof ReleaseSenderIdRequest.Type;

export const UpdateSenderIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderId: SenderIdOrArn,
    IsoCountryCode: IsoCountryCode,
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
  }),
);

export type UpdateSenderIdRequest = typeof UpdateSenderIdRequest.Type;

export const SenderIdAndCountry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderId: SenderIdOrArn,
    IsoCountryCode: IsoCountryCode,
  }).annotate({ identifier: "SenderIdAndCountry" }),
);

export type SenderIdAndCountry = typeof SenderIdAndCountry.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateNotifyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotifyConfigurationId: NotifyConfigurationIdOrArn,
      DefaultTemplateId: optionalKey(NotifyTemplateId),
      PoolId: optionalKey(NotifyPoolIdOrUnset),
      EnabledCountries: optionalKey(
        Schema_Array(IsoCountryCode).check(isMinLength(0), isMaxLength(300)),
      ),
      EnabledChannels: optionalKey(
        Schema_Array(NumberCapability).check(isMinLength(1), isMaxLength(4)),
      ),
      DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateNotifyConfigurationRequest =
  typeof UpdateNotifyConfigurationRequest.Type;

export const UpdateRcsAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RcsAgentId: RcsAgentIdOrArn,
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    OptOutListName: optionalKey(OptOutListNameOrArn),
    SelfManagedOptOutsEnabled: optionalKey(Schema_Boolean),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    TwoWayEnabled: optionalKey(Schema_Boolean),
    TwoWayMediaS3BucketName: optionalKey(TwoWayMediaS3BucketNameOrUnset),
    TwoWayMediaS3KeyPrefix: optionalKey(TwoWayMediaS3KeyPrefix),
    TwoWayMediaS3Role: optionalKey(IamRoleArnOrUnset),
    TwoWayRcsEventsEnabled: optionalKey(
      Schema_Array(RcsEventType).check(isMinLength(0), isMaxLength(100)),
    ),
  }),
);

export type UpdateRcsAgentRequest = typeof UpdateRcsAgentRequest.Type;

export const VerifyDestinationNumberRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VerifiedDestinationNumberId: VerifiedDestinationNumberIdOrArn,
      VerificationCode: VerificationCode,
    }),
);

export type VerifyDestinationNumberRequest =
  typeof VerifyDestinationNumberRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CloudWatchLogsDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IamRoleArn: IamRoleArn,
    LogGroupArn: LogGroupArn,
  }).annotate({ identifier: "CloudWatchLogsDestination" }),
);

export type CloudWatchLogsDestination = typeof CloudWatchLogsDestination.Type;

export const KinesisFirehoseDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IamRoleArn: IamRoleArn,
    DeliveryStreamArn: DeliveryStreamArn,
  }).annotate({ identifier: "KinesisFirehoseDestination" }),
);

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestination.Type;

export const SnsDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicArn: SnsTopicArn,
  }).annotate({ identifier: "SnsDestination" }),
);

export type SnsDestination = typeof SnsDestination.Type;

export const AccountAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: AccountAttributeName,
    Value: Schema_String,
  }).annotate({ identifier: "AccountAttribute" }),
);

export type AccountAttribute = typeof AccountAttribute.Type;

export const AccountLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: AccountLimitName,
    Used: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
    ),
    Max: Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
  }).annotate({ identifier: "AccountLimit" }),
);

export type AccountLimit = typeof AccountLimit.Type;

export const ConfigurationSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ConfigurationSetFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "ConfigurationSetFilter" }),
);

export type ConfigurationSetFilter = typeof ConfigurationSetFilter.Type;

export const KeywordFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: KeywordFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "KeywordFilter" }),
);

export type KeywordFilter = typeof KeywordFilter.Type;

export const NotifyConfigurationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NotifyConfigurationFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "NotifyConfigurationFilter" }),
);

export type NotifyConfigurationFilter = typeof NotifyConfigurationFilter.Type;

export const NotifyTemplateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NotifyTemplateFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "NotifyTemplateFilter" }),
);

export type NotifyTemplateFilter = typeof NotifyTemplateFilter.Type;

export const OptedOutFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: OptedOutFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "OptedOutFilter" }),
);

export type OptedOutFilter = typeof OptedOutFilter.Type;

export const PhoneNumberFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: PhoneNumberFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "PhoneNumberFilter" }),
);

export type PhoneNumberFilter = typeof PhoneNumberFilter.Type;

export const PoolFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: PoolFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "PoolFilter" }),
);

export type PoolFilter = typeof PoolFilter.Type;

export const ProtectConfigurationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ProtectConfigurationFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "ProtectConfigurationFilter" }),
);

export type ProtectConfigurationFilter = typeof ProtectConfigurationFilter.Type;

export const CountryLaunchStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: CountryLaunchStatusFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "CountryLaunchStatusFilter" }),
);

export type CountryLaunchStatusFilter = typeof CountryLaunchStatusFilter.Type;

export const RcsAgentFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: RcsAgentFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "RcsAgentFilter" }),
);

export type RcsAgentFilter = typeof RcsAgentFilter.Type;

export const RegistrationAttachmentFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: RegistrationAttachmentFilterName,
      Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
    }).annotate({ identifier: "RegistrationAttachmentFilter" }),
);

export type RegistrationAttachmentFilter =
  typeof RegistrationAttachmentFilter.Type;

export const RegistrationSectionDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SectionPath: SectionPath,
      DisplayHints: RegistrationSectionDisplayHints,
    }).annotate({ identifier: "RegistrationSectionDefinition" }),
);

export type RegistrationSectionDefinition =
  typeof RegistrationSectionDefinition.Type;

export const RegistrationTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: RegistrationTypeFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "RegistrationTypeFilter" }),
);

export type RegistrationTypeFilter = typeof RegistrationTypeFilter.Type;

export const RegistrationVersionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: RegistrationVersionFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "RegistrationVersionFilter" }),
);

export type RegistrationVersionFilter = typeof RegistrationVersionFilter.Type;

export const RegistrationVersionInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
      RegistrationVersionStatus: RegistrationVersionStatus,
      RegistrationVersionStatusHistory: RegistrationVersionStatusHistory,
      DeniedReasons: optionalKey(
        Schema_Array(RegistrationDeniedReasonInformation),
      ),
      Feedback: optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationVersionInformation" }),
);

export type RegistrationVersionInformation =
  typeof RegistrationVersionInformation.Type;

export const RegistrationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: RegistrationFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "RegistrationFilter" }),
);

export type RegistrationFilter = typeof RegistrationFilter.Type;

export const SenderIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: SenderIdFilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "SenderIdFilter" }),
);

export type SenderIdFilter = typeof SenderIdFilter.Type;

export const SpendLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: SpendLimitName,
    EnforcedLimit: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(isInt()),
    MaxLimit: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
    ),
    Overridden: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SpendLimit" }),
);

export type SpendLimit = typeof SpendLimit.Type;

export const VerifiedDestinationNumberFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: VerifiedDestinationNumberFilterName,
      Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
    }).annotate({ identifier: "VerifiedDestinationNumberFilter" }),
);

export type VerifiedDestinationNumberFilter =
  typeof VerifiedDestinationNumberFilter.Type;

export const NumberPreferenceItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PreferenceType: Schema_Array(PreferenceType).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    Filter: Schema_Array(NumberFilterValue).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "NumberPreferenceItem" }),
);

export type NumberPreferenceItem = typeof NumberPreferenceItem.Type;

export const PoolOriginationIdentitiesFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: PoolOriginationIdentitiesFilterName,
      Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
    }).annotate({ identifier: "PoolOriginationIdentitiesFilter" }),
);

export type PoolOriginationIdentitiesFilter =
  typeof PoolOriginationIdentitiesFilter.Type;

export const ProtectConfigurationRuleSetNumberOverrideFilterItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: ProtectConfigurationRuleSetNumberOverrideFilterName,
      Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
    }).annotate({
      identifier: "ProtectConfigurationRuleSetNumberOverrideFilterItem",
    }),
  );

export type ProtectConfigurationRuleSetNumberOverrideFilterItem =
  typeof ProtectConfigurationRuleSetNumberOverrideFilterItem.Type;

export const RegistrationAssociationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: RegistrationAssociationFilterName,
      Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(20)),
    }).annotate({ identifier: "RegistrationAssociationFilter" }),
);

export type RegistrationAssociationFilter =
  typeof RegistrationAssociationFilter.Type;

export const ContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ContextValue).check(
    isMaxProperties(5).annotate({ expected: "a value with at most 5 entries" }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_12,
      ),
    ).annotate({
      identifier: "ContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContextMap = typeof ContextMap.Type;

export const DestinationCountryParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, DestinationCountryParameterValue).check(
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Union([Literal("IN_TEMPLATE_ID"), Literal("IN_ENTITY_ID")]),
      ).annotate({
        identifier: "DestinationCountryParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DestinationCountryParameters =
  typeof DestinationCountryParameters.Type;

export const TemplateVariableSubstitutionMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, TemplateVariableValue).check(
      isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ).annotate({
        identifier: "TemplateVariableSubstitutionMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TemplateVariableSubstitutionMap =
  typeof TemplateVariableSubstitutionMap.Type;

export const RcsFallbackConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Channel: RcsFallbackChannel,
    MessageBody: optionalKey(RcsFallbackMessageBody),
    MediaUrls: optionalKey(
      Schema_Array(MediaUrlValue).check(isMinLength(1), isMaxLength(1)),
    ),
    OriginationIdentity: optionalKey(RcsFallbackOriginationIdentity),
  }).annotate({ identifier: "RcsFallbackConfiguration" }),
);

export type RcsFallbackConfiguration = typeof RcsFallbackConfiguration.Type;

export const MessagingLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RateLimits: optionalKey(LongMap),
    DailyMessageCaps: optionalKey(LongMap),
  }).annotate({ identifier: "MessagingLimits" }),
);

export type MessagingLimits = typeof MessagingLimits.Type;

export const CarrierStatusInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CarrierName: Schema_String,
    Status: CarrierStatus,
  }).annotate({ identifier: "CarrierStatusInformation" }),
);

export type CarrierStatusInformation = typeof CarrierStatusInformation.Type;

export const TestingAgentInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: TestingAgentStatus,
    TestingAgentId: optionalKey(Schema_String),
    RegistrationId: Schema_String,
  }).annotate({ identifier: "TestingAgentInformation" }),
);

export type TestingAgentInformation = typeof TestingAgentInformation.Type;

export const RegistrationFieldDisplayHints = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Title: Schema_String,
      ShortDescription: Schema_String,
      LongDescription: optionalKey(Schema_String),
      DocumentationTitle: optionalKey(Schema_String),
      DocumentationLink: optionalKey(Schema_String),
      SelectOptionDescriptions: optionalKey(
        Schema_Array(SelectOptionDescription),
      ),
      TextValidationDescription: optionalKey(Schema_String),
      ExampleTextValue: optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationFieldDisplayHints" }),
);

export type RegistrationFieldDisplayHints =
  typeof RegistrationFieldDisplayHints.Type;

export const SupportedAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: Schema_String,
    IsoCountryCode: optionalKey(IsoCountryCode),
    AssociationBehavior: RegistrationAssociationBehavior,
    DisassociationBehavior: RegistrationDisassociationBehavior,
  }).annotate({ identifier: "SupportedAssociation" }),
);

export type SupportedAssociation = typeof SupportedAssociation.Type;

export const ProtectConfigurationCountryRuleSetInformation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectStatus: ProtectStatus,
    }).annotate({
      identifier: "ProtectConfigurationCountryRuleSetInformation",
    }),
  );

export type ProtectConfigurationCountryRuleSetInformation =
  typeof ProtectConfigurationCountryRuleSetInformation.Type;

export const TemplateVariableMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: TemplateVariableType,
    Required: Schema_Boolean.annotate({ default: false }),
    Description: optionalKey(Schema_String),
    MaxLength: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    MinValue: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    MaxValue: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DefaultValue: optionalKey(Schema_String),
    Pattern: optionalKey(Schema_String),
    Sample: optionalKey(Schema_String),
    Source: optionalKey(TemplateVariableSource),
  }).annotate({ identifier: "TemplateVariableMetadata" }),
);

export type TemplateVariableMetadata = typeof TemplateVariableMetadata.Type;

export const RcsTextMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Body: RcsTextBody,
  }).annotate({ identifier: "RcsTextMessage" }),
);

export type RcsTextMessage = typeof RcsTextMessage.Type;

export const RcsFileMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileUrl: RcsMediaUrl,
    ThumbnailUrl: optionalKey(RcsMediaUrl),
  }).annotate({ identifier: "RcsFileMessage" }),
);

export type RcsFileMessage = typeof RcsFileMessage.Type;

export const RcsCardMedia = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileUrl: RcsMediaUrl,
    ThumbnailUrl: optionalKey(RcsMediaUrl),
    Height: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
  }).annotate({ identifier: "RcsCardMedia" }),
);

export type RcsCardMedia = typeof RcsCardMedia.Type;

export const RcsCarouselCardMedia = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileUrl: RcsMediaUrl,
    ThumbnailUrl: optionalKey(RcsMediaUrl),
    Height: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
  }).annotate({ identifier: "RcsCarouselCardMedia" }),
);

export type RcsCarouselCardMedia = typeof RcsCarouselCardMedia.Type;

export const RcsReplyAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
  }).annotate({ identifier: "RcsReplyAction" }),
);

export type RcsReplyAction = typeof RcsReplyAction.Type;

export const RcsDialPhoneAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
    PhoneNumber: PhoneNumber,
  }).annotate({ identifier: "RcsDialPhoneAction" }),
);

export type RcsDialPhoneAction = typeof RcsDialPhoneAction.Type;

export const RcsRequestLocationAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
  }).annotate({ identifier: "RcsRequestLocationAction" }),
);

export type RcsRequestLocationAction = typeof RcsRequestLocationAction.Type;

export const RcsOpenUrlAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
    Url: RcsOpenUrlValue,
    Application: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
    WebviewViewMode: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
  }).annotate({ identifier: "RcsOpenUrlAction" }),
);

export type RcsOpenUrlAction = typeof RcsOpenUrlAction.Type;

export const RcsShowLocationAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
    Latitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(-90).annotate({
        expected: "a value greater than or equal to -90",
      }),
      isLessThanOrEqualTo(90).annotate({
        expected: "a value less than or equal to 90",
      }),
    ),
    Longitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(-180).annotate({
        expected: "a value greater than or equal to -180",
      }),
      isLessThanOrEqualTo(180).annotate({
        expected: "a value less than or equal to 180",
      }),
    ),
    Label: optionalKey(RcsLocationLabel),
  }).annotate({ identifier: "RcsShowLocationAction" }),
);

export type RcsShowLocationAction = typeof RcsShowLocationAction.Type;

export const RcsCreateCalendarEventAction = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Text: RcsSuggestedActionText,
      PostbackData: RcsPostbackData,
      Title: RcsCalendarEventTitle,
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Description: optionalKey(RcsCalendarEventDescription),
    }).annotate({ identifier: "RcsCreateCalendarEventAction" }),
);

export type RcsCreateCalendarEventAction =
  typeof RcsCreateCalendarEventAction.Type;

export const FieldCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DependsOnFieldPath: FieldPath,
    Operator: ConditionOperator,
    Values: optionalKey(Schema_Array(ConditionValue).check(isMaxLength(20))),
  }).annotate({ identifier: "FieldCondition" }),
);

export type FieldCondition = typeof FieldCondition.Type;

export const DescribeProtectConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurations: optionalKey(
        Schema_Array(ProtectConfigurationInformation).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeProtectConfigurationsResult =
  typeof DescribeProtectConfigurationsResult.Type;

export const ListNotifyCountriesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NotifyCountries: optionalKey(
      Schema_Array(NotifyCountryInformation).check(
        isMinLength(0),
        isMaxLength(300),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListNotifyCountriesResult = typeof ListNotifyCountriesResult.Type;

export const DescribeNotifyConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotifyConfigurations: optionalKey(
        Schema_Array(NotifyConfigurationInformation).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeNotifyConfigurationsResult =
  typeof DescribeNotifyConfigurationsResult.Type;

export const DescribeOptOutListsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptOutLists: optionalKey(Schema_Array(OptOutListInformation)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeOptOutListsResult = typeof DescribeOptOutListsResult.Type;

export const DescribePoolsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Pools: optionalKey(Schema_Array(PoolInformation)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribePoolsResult = typeof DescribePoolsResult.Type;

export const DescribeRegistrationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Registrations: Schema_Array(RegistrationInformation),
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeRegistrationsResult =
  typeof DescribeRegistrationsResult.Type;

export const DescribeOptedOutNumbersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OptOutListArn: optionalKey(Schema_String),
      OptOutListName: optionalKey(OptOutListName),
      OptedOutNumbers: optionalKey(Schema_Array(OptedOutNumberInformation)),
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeOptedOutNumbersResult =
  typeof DescribeOptedOutNumbersResult.Type;

export const ListPoolOriginationIdentitiesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PoolArn: optionalKey(Schema_String),
      PoolId: optionalKey(Schema_String),
      OriginationIdentities: optionalKey(
        Schema_Array(OriginationIdentityMetadata),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListPoolOriginationIdentitiesResult =
  typeof ListPoolOriginationIdentitiesResult.Type;

export const ListRegistrationAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      RegistrationType: RegistrationType,
      RegistrationAssociations: Schema_Array(RegistrationAssociationMetadata),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListRegistrationAssociationsResult =
  typeof ListRegistrationAssociationsResult.Type;

export const DescribeVerifiedDestinationNumbersResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedDestinationNumbers: Schema_Array(
        VerifiedDestinationNumberInformation,
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeVerifiedDestinationNumbersResult =
  typeof DescribeVerifiedDestinationNumbersResult.Type;

export const DescribeKeywordsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OriginationIdentityArn: optionalKey(Schema_String),
    OriginationIdentity: optionalKey(Schema_String),
    Keywords: optionalKey(Schema_Array(KeywordInformation)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeKeywordsResult = typeof DescribeKeywordsResult.Type;

export const ListProtectConfigurationRuleSetNumberOverridesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
      RuleSetNumberOverrides: optionalKey(
        Schema_Array(ProtectConfigurationRuleSetNumberOverride).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListProtectConfigurationRuleSetNumberOverridesResult =
  typeof ListProtectConfigurationRuleSetNumberOverridesResult.Type;

export const DescribeRegistrationAttachmentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationAttachments: Schema_Array(RegistrationAttachmentsInformation),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationAttachmentsResult =
  typeof DescribeRegistrationAttachmentsResult.Type;

export const DescribeRegistrationFieldValuesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
      RegistrationFieldValues: Schema_Array(RegistrationFieldValueInformation),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationFieldValuesResult =
  typeof DescribeRegistrationFieldValuesResult.Type;

export const CreateConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetName: ConfigurationSetName,
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
      ClientToken: optionalKey(ClientToken),
    }),
);

export type CreateConfigurationSetRequest =
  typeof CreateConfigurationSetRequest.Type;

export const CreateConfigurationSetResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetArn: optionalKey(Schema_String),
      ConfigurationSetName: optionalKey(ConfigurationSetName),
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
      CreatedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateConfigurationSetResult =
  typeof CreateConfigurationSetResult.Type;

export const CreateNotifyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DisplayName: NotifyConfigurationDisplayName,
      UseCase: NotifyConfigurationUseCase,
      DefaultTemplateId: optionalKey(NotifyTemplateId),
      PoolId: optionalKey(PoolIdOrArn),
      EnabledCountries: optionalKey(
        Schema_Array(IsoCountryCode).check(isMinLength(0), isMaxLength(300)),
      ),
      EnabledChannels: Schema_Array(NumberCapability).check(
        isMinLength(1),
        isMaxLength(4),
      ),
      DeletionProtectionEnabled: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(ClientToken),
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    }),
  );

export type CreateNotifyConfigurationRequest =
  typeof CreateNotifyConfigurationRequest.Type;

export const CreateNotifyConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotifyConfigurationArn: NotifyConfigurationArn,
      NotifyConfigurationId: NotifyConfigurationId,
      DisplayName: NotifyConfigurationDisplayName,
      UseCase: NotifyConfigurationUseCase,
      DefaultTemplateId: optionalKey(NotifyTemplateId),
      PoolId: optionalKey(Schema_String),
      EnabledCountries: optionalKey(
        Schema_Array(IsoCountryCode).check(isMinLength(0), isMaxLength(300)),
      ),
      EnabledChannels: Schema_Array(NumberCapability).check(
        isMinLength(1),
        isMaxLength(4),
      ),
      Tier: NotifyConfigurationTier,
      TierUpgradeStatus: TierUpgradeStatus,
      Status: NotifyConfigurationStatus,
      RejectionReason: optionalKey(Schema_String),
      DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type CreateNotifyConfigurationResult =
  typeof CreateNotifyConfigurationResult.Type;

export const CreateOptOutListRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptOutListName: OptOutListName,
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    ClientToken: optionalKey(ClientToken),
  }),
);

export type CreateOptOutListRequest = typeof CreateOptOutListRequest.Type;

export const CreateOptOutListResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptOutListArn: optionalKey(Schema_String),
    OptOutListName: optionalKey(OptOutListName),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreateOptOutListResult = typeof CreateOptOutListResult.Type;

export const CreatePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OriginationIdentity: PhoneOrSenderIdOrArn,
    IsoCountryCode: optionalKey(IsoCountryCode),
    MessageType: MessageType,
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    ClientToken: optionalKey(ClientToken),
  }),
);

export type CreatePoolRequest = typeof CreatePoolRequest.Type;

export const CreatePoolResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolArn: optionalKey(Schema_String),
    PoolId: optionalKey(Schema_String),
    Status: optionalKey(PoolStatus),
    MessageType: optionalKey(MessageType),
    TwoWayEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: optionalKey(OptOutListName),
    SharedRoutesEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreatePoolResult = typeof CreatePoolResult.Type;

export const CreateProtectConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(ClientToken),
      DeletionProtectionEnabled: optionalKey(Schema_Boolean),
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    }),
  );

export type CreateProtectConfigurationRequest =
  typeof CreateProtectConfigurationRequest.Type;

export const CreateProtectConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      AccountDefault: Schema_Boolean.annotate({ default: false }),
      DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    }),
  );

export type CreateProtectConfigurationResult =
  typeof CreateProtectConfigurationResult.Type;

export const CreateRcsAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    OptOutListName: optionalKey(OptOutListNameOrArn),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    ClientToken: optionalKey(ClientToken),
  }),
);

export type CreateRcsAgentRequest = typeof CreateRcsAgentRequest.Type;

export const CreateRcsAgentResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RcsAgentArn: Schema_String,
    RcsAgentId: Schema_String,
    Status: RcsAgentStatus,
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: optionalKey(OptOutListName),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayMediaS3BucketName: optionalKey(TwoWayMediaS3BucketName),
    TwoWayMediaS3KeyPrefix: optionalKey(TwoWayMediaS3KeyPrefix),
    TwoWayMediaS3Role: optionalKey(IamRoleArn),
    TwoWayRcsEventsEnabled: optionalKey(
      Schema_Array(RcsEventType).check(isMinLength(0), isMaxLength(100)),
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
  }),
);

export type CreateRcsAgentResult = typeof CreateRcsAgentResult.Type;

export const CreateRegistrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistrationType: RegistrationType,
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    ClientToken: optionalKey(ClientToken),
  }),
);

export type CreateRegistrationRequest = typeof CreateRegistrationRequest.Type;

export const CreateRegistrationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistrationArn: Schema_String,
    RegistrationId: Schema_String,
    RegistrationType: RegistrationType,
    RegistrationStatus: RegistrationStatus,
    CurrentVersionNumber: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
    AdditionalAttributes: optionalKey(StringMap),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type CreateRegistrationResult = typeof CreateRegistrationResult.Type;

export const CreateRegistrationAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachmentBody: optionalKey(AttachmentBody),
      AttachmentUrl: optionalKey(AttachmentUrl),
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
      ClientToken: optionalKey(ClientToken),
    }),
  );

export type CreateRegistrationAttachmentRequest =
  typeof CreateRegistrationAttachmentRequest.Type;

export const CreateRegistrationAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationAttachmentArn: Schema_String,
      RegistrationAttachmentId: Schema_String,
      AttachmentStatus: AttachmentStatus,
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateRegistrationAttachmentResult =
  typeof CreateRegistrationAttachmentResult.Type;

export const CreateVerifiedDestinationNumberRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DestinationPhoneNumber: PhoneNumber,
      RcsAgentId: optionalKey(RcsAgentIdOrArn),
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
      ClientToken: optionalKey(ClientToken),
    }),
  );

export type CreateVerifiedDestinationNumberRequest =
  typeof CreateVerifiedDestinationNumberRequest.Type;

export const CreateVerifiedDestinationNumberResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedDestinationNumberArn: Schema_String,
      VerifiedDestinationNumberId: Schema_String,
      DestinationPhoneNumber: PhoneNumber,
      Status: VerificationStatus,
      RcsAgentId: optionalKey(Schema_String),
      Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateVerifiedDestinationNumberResult =
  typeof CreateVerifiedDestinationNumberResult.Type;

export const ListTagsForResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(AmazonResourceName),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
  }),
);

export type ListTagsForResourceResult = typeof ListTagsForResourceResult.Type;

export const RequestPhoneNumberResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumberArn: optionalKey(Schema_String),
    PhoneNumberId: optionalKey(Schema_String),
    PhoneNumber: optionalKey(PhoneNumber),
    Status: optionalKey(NumberStatus),
    IsoCountryCode: optionalKey(IsoCountryCode),
    MessageType: optionalKey(MessageType),
    NumberCapabilities: optionalKey(
      Schema_Array(NumberCapability).check(isMinLength(1), isMaxLength(4)),
    ),
    NumberType: optionalKey(RequestableNumberType),
    MonthlyLeasingPrice: optionalKey(Schema_String),
    TwoWayEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: optionalKey(OptOutListName),
    InternationalSendingEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    PoolId: optionalKey(Schema_String),
    RegistrationId: optionalKey(Schema_String),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type RequestPhoneNumberResult = typeof RequestPhoneNumberResult.Type;

export const RequestSenderIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: optionalKey(Schema_Array(MessageType).check(isMaxLength(2))),
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    ClientToken: optionalKey(ClientToken),
  }),
);

export type RequestSenderIdRequest = typeof RequestSenderIdRequest.Type;

export const RequestSenderIdResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderIdArn: Schema_String,
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: Schema_Array(MessageType).check(isMaxLength(2)),
    MonthlyLeasingPrice: Schema_String,
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    Registered: Schema_Boolean.annotate({ default: false }),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
  }),
);

export type RequestSenderIdResult = typeof RequestSenderIdResult.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: AmazonResourceName,
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateEventDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
      EventDestinationName: EventDestinationName,
      MatchingEventTypes: Schema_Array(EventType).check(
        isMinLength(1),
        isMaxLength(52),
      ),
      CloudWatchLogsDestination: optionalKey(CloudWatchLogsDestination),
      KinesisFirehoseDestination: optionalKey(KinesisFirehoseDestination),
      SnsDestination: optionalKey(SnsDestination),
      ClientToken: optionalKey(ClientToken),
    }),
);

export type CreateEventDestinationRequest =
  typeof CreateEventDestinationRequest.Type;

export const UpdateEventDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
      EventDestinationName: EventDestinationName,
      Enabled: optionalKey(Schema_Boolean),
      MatchingEventTypes: optionalKey(
        Schema_Array(EventType).check(isMinLength(1), isMaxLength(52)),
      ),
      CloudWatchLogsDestination: optionalKey(CloudWatchLogsDestination),
      KinesisFirehoseDestination: optionalKey(KinesisFirehoseDestination),
      SnsDestination: optionalKey(SnsDestination),
    }),
);

export type UpdateEventDestinationRequest =
  typeof UpdateEventDestinationRequest.Type;

export const EventDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventDestinationName: EventDestinationName,
    Enabled: Schema_Boolean,
    MatchingEventTypes: Schema_Array(EventType).check(
      isMinLength(1),
      isMaxLength(52),
    ),
    CloudWatchLogsDestination: optionalKey(CloudWatchLogsDestination),
    KinesisFirehoseDestination: optionalKey(KinesisFirehoseDestination),
    SnsDestination: optionalKey(SnsDestination),
  }).annotate({ identifier: "EventDestination" }),
);

export type EventDestination = typeof EventDestination.Type;

export const DescribeAccountAttributesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountAttributes: optionalKey(Schema_Array(AccountAttribute)),
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeAccountAttributesResult =
  typeof DescribeAccountAttributesResult.Type;

export const DescribeAccountLimitsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountLimits: optionalKey(Schema_Array(AccountLimit)),
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeAccountLimitsResult =
  typeof DescribeAccountLimitsResult.Type;

export const DescribeConfigurationSetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetNames: optionalKey(
        Schema_Array(ConfigurationSetNameOrArn).check(isMaxLength(5)),
      ),
      Filters: optionalKey(
        Schema_Array(ConfigurationSetFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeConfigurationSetsRequest =
  typeof DescribeConfigurationSetsRequest.Type;

export const DescribeKeywordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OriginationIdentity: PhoneOrPoolIdOrArn,
    Keywords: optionalKey(Schema_Array(Keyword).check(isMaxLength(5))),
    Filters: optionalKey(Schema_Array(KeywordFilter).check(isMaxLength(20))),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeKeywordsRequest = typeof DescribeKeywordsRequest.Type;

export const DescribeNotifyConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotifyConfigurationIds: optionalKey(
        Schema_Array(NotifyConfigurationIdOrArn).check(isMaxLength(5)),
      ),
      Filters: optionalKey(
        Schema_Array(NotifyConfigurationFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeNotifyConfigurationsRequest =
  typeof DescribeNotifyConfigurationsRequest.Type;

export const DescribeNotifyTemplatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateIds: optionalKey(
        Schema_Array(NotifyTemplateId).check(isMinLength(1), isMaxLength(10)),
      ),
      Filters: optionalKey(
        Schema_Array(NotifyTemplateFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeNotifyTemplatesRequest =
  typeof DescribeNotifyTemplatesRequest.Type;

export const DescribeOptedOutNumbersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OptOutListName: OptOutListNameOrArn,
      OptedOutNumbers: optionalKey(
        Schema_Array(PhoneNumber).check(isMaxLength(5)),
      ),
      Filters: optionalKey(Schema_Array(OptedOutFilter).check(isMaxLength(20))),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeOptedOutNumbersRequest =
  typeof DescribeOptedOutNumbersRequest.Type;

export const DescribePhoneNumbersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PhoneNumberIds: optionalKey(
        Schema_Array(PhoneNumberIdOrArn).check(isMaxLength(5)),
      ),
      Filters: optionalKey(
        Schema_Array(PhoneNumberFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      Owner: optionalKey(Owner),
    }),
);

export type DescribePhoneNumbersRequest =
  typeof DescribePhoneNumbersRequest.Type;

export const DescribePoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolIds: optionalKey(Schema_Array(PoolIdOrArn).check(isMaxLength(5))),
    Filters: optionalKey(Schema_Array(PoolFilter).check(isMaxLength(20))),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Owner: optionalKey(Owner),
  }),
);

export type DescribePoolsRequest = typeof DescribePoolsRequest.Type;

export const DescribeProtectConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationIds: optionalKey(
        Schema_Array(ProtectConfigurationIdOrArn).check(isMaxLength(5)),
      ),
      Filters: optionalKey(
        Schema_Array(ProtectConfigurationFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeProtectConfigurationsRequest =
  typeof DescribeProtectConfigurationsRequest.Type;

export const DescribeRcsAgentCountryLaunchStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RcsAgentId: RcsAgentIdOrArn,
      IsoCountryCodes: optionalKey(
        Schema_Array(IsoCountryCode).check(isMinLength(0), isMaxLength(300)),
      ),
      Filters: optionalKey(
        Schema_Array(CountryLaunchStatusFilter).check(isMaxLength(20)),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeRcsAgentCountryLaunchStatusRequest =
  typeof DescribeRcsAgentCountryLaunchStatusRequest.Type;

export const DescribeRcsAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RcsAgentIds: optionalKey(
      Schema_Array(RcsAgentIdOrArn).check(isMaxLength(5)),
    ),
    Owner: optionalKey(Owner),
    Filters: optionalKey(Schema_Array(RcsAgentFilter).check(isMaxLength(20))),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeRcsAgentsRequest = typeof DescribeRcsAgentsRequest.Type;

export const DescribeRegistrationAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationAttachmentIds: optionalKey(
        Schema_Array(RegistrationIdOrArn).check(isMaxLength(5)),
      ),
      Filters: optionalKey(
        Schema_Array(RegistrationAttachmentFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeRegistrationAttachmentsRequest =
  typeof DescribeRegistrationAttachmentsRequest.Type;

export const DescribeRegistrationSectionDefinitionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationType: RegistrationType,
      RegistrationSectionDefinitions: Schema_Array(
        RegistrationSectionDefinition,
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationSectionDefinitionsResult =
  typeof DescribeRegistrationSectionDefinitionsResult.Type;

export const DescribeRegistrationTypeDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationTypes: optionalKey(
        Schema_Array(RegistrationType).check(isMaxLength(5)),
      ),
      Filters: optionalKey(
        Schema_Array(RegistrationTypeFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeRegistrationTypeDefinitionsRequest =
  typeof DescribeRegistrationTypeDefinitionsRequest.Type;

export const DescribeRegistrationVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationId: RegistrationIdOrArn,
      VersionNumbers: optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int64" }).check(
            isInt(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ).check(isMaxLength(5)),
      ),
      Filters: optionalKey(
        Schema_Array(RegistrationVersionFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeRegistrationVersionsRequest =
  typeof DescribeRegistrationVersionsRequest.Type;

export const DescribeRegistrationVersionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      RegistrationVersions: Schema_Array(RegistrationVersionInformation),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationVersionsResult =
  typeof DescribeRegistrationVersionsResult.Type;

export const DescribeRegistrationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegistrationIds: optionalKey(
        Schema_Array(RegistrationIdOrArn).check(isMaxLength(5)),
      ),
      Filters: optionalKey(
        Schema_Array(RegistrationFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeRegistrationsRequest =
  typeof DescribeRegistrationsRequest.Type;

export const DescribeSenderIdsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderIds: optionalKey(
      Schema_Array(SenderIdAndCountry).check(isMaxLength(5)),
    ),
    Filters: optionalKey(Schema_Array(SenderIdFilter).check(isMaxLength(20))),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Owner: optionalKey(Owner),
  }),
);

export type DescribeSenderIdsRequest = typeof DescribeSenderIdsRequest.Type;

export const DescribeSpendLimitsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SpendLimits: optionalKey(Schema_Array(SpendLimit)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeSpendLimitsResult = typeof DescribeSpendLimitsResult.Type;

export const DescribeVerifiedDestinationNumbersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedDestinationNumberIds: optionalKey(
        Schema_Array(VerifiedDestinationNumberIdOrArn).check(isMaxLength(5)),
      ),
      DestinationPhoneNumbers: optionalKey(
        Schema_Array(PhoneNumber).check(isMaxLength(5)),
      ),
      Filters: optionalKey(
        Schema_Array(VerifiedDestinationNumberFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeVerifiedDestinationNumbersRequest =
  typeof DescribeVerifiedDestinationNumbersRequest.Type;

export const ListAvailablePhoneNumbersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IsoCountryCode: IsoCountryCode,
      NumberCapabilities: Schema_Array(NumberCapability).check(
        isMinLength(1),
        isMaxLength(4),
      ),
      NumberType: SearchableNumberType,
      RegistrationId: optionalKey(RegistrationIdOrArn),
      NumberPreference: optionalKey(
        Schema_Array(NumberPreferenceItem).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }),
  );

export type ListAvailablePhoneNumbersRequest =
  typeof ListAvailablePhoneNumbersRequest.Type;

export const RequestPhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IsoCountryCode: IsoCountryCode,
    MessageType: MessageType,
    NumberCapabilities: Schema_Array(NumberCapability).check(
      isMinLength(1),
      isMaxLength(4),
    ),
    NumberType: RequestableNumberType,
    OptOutListName: optionalKey(OptOutListNameOrArn),
    PoolId: optionalKey(PoolIdOrArn),
    RegistrationId: optionalKey(RegistrationIdOrArn),
    NumberPreference: optionalKey(
      Schema_Array(NumberPreferenceItem).check(isMinLength(1), isMaxLength(1)),
    ),
    InternationalSendingEnabled: optionalKey(Schema_Boolean),
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    Tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    ClientToken: optionalKey(ClientToken),
  }),
);

export type RequestPhoneNumberRequest = typeof RequestPhoneNumberRequest.Type;

export const ListPoolOriginationIdentitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PoolId: PoolIdOrArn,
      Filters: optionalKey(
        Schema_Array(PoolOriginationIdentitiesFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListPoolOriginationIdentitiesRequest =
  typeof ListPoolOriginationIdentitiesRequest.Type;

export const ListProtectConfigurationRuleSetNumberOverridesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      Filters: optionalKey(
        Schema_Array(ProtectConfigurationRuleSetNumberOverrideFilterItem).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListProtectConfigurationRuleSetNumberOverridesRequest =
  typeof ListProtectConfigurationRuleSetNumberOverridesRequest.Type;

export const ListRegistrationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationId: RegistrationIdOrArn,
      Filters: optionalKey(
        Schema_Array(RegistrationAssociationFilter).check(isMaxLength(20)),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListRegistrationAssociationsRequest =
  typeof ListRegistrationAssociationsRequest.Type;

export const SendMediaMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationPhoneNumber: PhoneNumber,
    OriginationIdentity: MediaMessageOriginationIdentity,
    MessageBody: optionalKey(TextMessageBody),
    MediaUrls: optionalKey(
      Schema_Array(MediaUrlValue).check(isMinLength(1), isMaxLength(1)),
    ),
    ConfigurationSetName: optionalKey(ConfigurationSetNameOrArn),
    MaxPrice: optionalKey(MaxPrice),
    TimeToLive: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(259200).annotate({
          expected: "a value less than or equal to 259200",
        }),
      ),
    ),
    Context: optionalKey(ContextMap),
    DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
    ProtectConfigurationId: optionalKey(ProtectConfigurationIdOrArn),
    MessageFeedbackEnabled: optionalKey(Schema_Boolean),
  }),
);

export type SendMediaMessageRequest = typeof SendMediaMessageRequest.Type;

export const SendVoiceMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationPhoneNumber: PhoneNumber,
    OriginationIdentity: VoiceMessageOriginationIdentity,
    MessageBody: optionalKey(VoiceMessageBody),
    MessageBodyTextType: optionalKey(VoiceMessageBodyTextType),
    VoiceId: optionalKey(VoiceId),
    ConfigurationSetName: optionalKey(ConfigurationSetNameOrArn),
    MaxPricePerMinute: optionalKey(MaxPrice),
    TimeToLive: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(259200).annotate({
          expected: "a value less than or equal to 259200",
        }),
      ),
    ),
    Context: optionalKey(ContextMap),
    DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
    ProtectConfigurationId: optionalKey(ProtectConfigurationIdOrArn),
    MessageFeedbackEnabled: optionalKey(Schema_Boolean),
  }),
);

export type SendVoiceMessageRequest = typeof SendVoiceMessageRequest.Type;

export const SendDestinationNumberVerificationCodeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedDestinationNumberId: VerifiedDestinationNumberIdOrArn,
      VerificationChannel: VerificationChannel,
      LanguageCode: optionalKey(LanguageCode),
      OriginationIdentity: optionalKey(VerificationMessageOriginationIdentity),
      ConfigurationSetName: optionalKey(ConfigurationSetNameOrArn),
      Context: optionalKey(ContextMap),
      DestinationCountryParameters: optionalKey(DestinationCountryParameters),
    }),
  );

export type SendDestinationNumberVerificationCodeRequest =
  typeof SendDestinationNumberVerificationCodeRequest.Type;

export const SendTextMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationPhoneNumber: PhoneNumber,
    OriginationIdentity: optionalKey(TextMessageOriginationIdentity),
    MessageBody: optionalKey(TextMessageBody),
    MessageType: optionalKey(MessageType),
    Keyword: optionalKey(Keyword),
    ConfigurationSetName: optionalKey(ConfigurationSetNameOrArn),
    MaxPrice: optionalKey(MaxPrice),
    TimeToLive: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(259200).annotate({
          expected: "a value less than or equal to 259200",
        }),
      ),
    ),
    Context: optionalKey(ContextMap),
    DestinationCountryParameters: optionalKey(DestinationCountryParameters),
    DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
    ProtectConfigurationId: optionalKey(ProtectConfigurationIdOrArn),
    MessageFeedbackEnabled: optionalKey(Schema_Boolean),
  }),
);

export type SendTextMessageRequest = typeof SendTextMessageRequest.Type;

export const SendNotifyTextMessageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotifyConfigurationId: NotifyConfigurationIdOrArn,
      DestinationPhoneNumber: PhoneNumber,
      TemplateId: optionalKey(NotifyTemplateId),
      TemplateVariables: TemplateVariableSubstitutionMap,
      TimeToLive: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(259200).annotate({
            expected: "a value less than or equal to 259200",
          }),
        ),
      ),
      Context: optionalKey(ContextMap),
      ConfigurationSetName: optionalKey(ConfigurationSetNameOrArn),
      DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
      MessageFeedbackEnabled: optionalKey(Schema_Boolean),
    }),
);

export type SendNotifyTextMessageRequest =
  typeof SendNotifyTextMessageRequest.Type;

export const SendNotifyVoiceMessageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotifyConfigurationId: NotifyConfigurationIdOrArn,
      DestinationPhoneNumber: PhoneNumber,
      TemplateId: optionalKey(NotifyTemplateId),
      TemplateVariables: TemplateVariableSubstitutionMap,
      VoiceId: optionalKey(VoiceId),
      TimeToLive: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(259200).annotate({
            expected: "a value less than or equal to 259200",
          }),
        ),
      ),
      Context: optionalKey(ContextMap),
      ConfigurationSetName: optionalKey(ConfigurationSetNameOrArn),
      DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
      MessageFeedbackEnabled: optionalKey(Schema_Boolean),
    }),
);

export type SendNotifyVoiceMessageRequest =
  typeof SendNotifyVoiceMessageRequest.Type;

export const PhoneNumberInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumberArn: Schema_String,
    PhoneNumberId: optionalKey(Schema_String),
    PhoneNumber: PhoneNumber,
    Status: NumberStatus,
    IsoCountryCode: IsoCountryCode,
    MessageType: MessageType,
    NumberCapabilities: Schema_Array(NumberCapability).check(
      isMinLength(1),
      isMaxLength(4),
    ),
    NumberType: NumberType,
    MonthlyLeasingPrice: Schema_String,
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: OptOutListName,
    InternationalSendingEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    PoolId: optionalKey(Schema_String),
    RegistrationId: optionalKey(Schema_String),
    MessagingLimits: optionalKey(MessagingLimits),
    PricingTier: optionalKey(Schema_String),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "PhoneNumberInformation" }),
);

export type PhoneNumberInformation = typeof PhoneNumberInformation.Type;

export const SenderIdInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderIdArn: Schema_String,
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: Schema_Array(MessageType).check(isMaxLength(2)),
    MonthlyLeasingPrice: Schema_String,
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    Registered: Schema_Boolean.annotate({ default: false }),
    RegistrationId: optionalKey(Schema_String),
    MessagingLimits: optionalKey(MessagingLimits),
    PricingTier: optionalKey(Schema_String),
  }).annotate({ identifier: "SenderIdInformation" }),
);

export type SenderIdInformation = typeof SenderIdInformation.Type;

export const CountryLaunchStatusInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IsoCountryCode: IsoCountryCode,
      Status: CountryLaunchStatus,
      RcsPlatformId: optionalKey(Schema_String),
      RegistrationId: Schema_String,
      CarrierStatus: Schema_Array(CarrierStatusInformation),
    }).annotate({ identifier: "CountryLaunchStatusInformation" }),
);

export type CountryLaunchStatusInformation =
  typeof CountryLaunchStatusInformation.Type;

export const RcsAgentInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RcsAgentArn: Schema_String,
    RcsAgentId: Schema_String,
    Status: RcsAgentStatus,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: optionalKey(OptOutListName),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: optionalKey(IamRoleArn),
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    PoolId: optionalKey(Schema_String),
    TwoWayMediaS3BucketName: optionalKey(TwoWayMediaS3BucketName),
    TwoWayMediaS3KeyPrefix: optionalKey(TwoWayMediaS3KeyPrefix),
    TwoWayMediaS3Role: optionalKey(IamRoleArn),
    TwoWayRcsEventsEnabled: optionalKey(
      Schema_Array(RcsEventType).check(isMinLength(0), isMaxLength(100)),
    ),
    TestingAgent: optionalKey(TestingAgentInformation),
    MessagingLimits: optionalKey(MessagingLimits),
  }).annotate({ identifier: "RcsAgentInformation" }),
);

export type RcsAgentInformation = typeof RcsAgentInformation.Type;

export const RegistrationTypeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistrationType: RegistrationType,
    SupportedAssociations: optionalKey(Schema_Array(SupportedAssociation)),
    DisplayHints: RegistrationTypeDisplayHints,
  }).annotate({ identifier: "RegistrationTypeDefinition" }),
);

export type RegistrationTypeDefinition = typeof RegistrationTypeDefinition.Type;

export const ProtectConfigurationCountryRuleSet =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      ProtectConfigurationCountryRuleSetInformation,
    ).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(300).annotate({
        expected: "a value with at most 300 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(2),
          schemaPattern_3,
        ),
      ).annotate({
        identifier: "ProtectConfigurationCountryRuleSet",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ProtectConfigurationCountryRuleSet =
  typeof ProtectConfigurationCountryRuleSet.Type;

export const TemplateVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TemplateVariableMetadata).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TemplateVariablesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TemplateVariablesMap = typeof TemplateVariablesMap.Type;

export const RcsSuggestedAction = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Reply: RcsReplyAction,
      }).annotate({ title: "Reply" }),
      Struct({
        OpenUrl: RcsOpenUrlAction,
      }).annotate({ title: "OpenUrl" }),
      Struct({
        DialPhone: RcsDialPhoneAction,
      }).annotate({ title: "DialPhone" }),
      Struct({
        ShowLocation: RcsShowLocationAction,
      }).annotate({ title: "ShowLocation" }),
      Struct({
        RequestLocation: RcsRequestLocationAction,
      }).annotate({ title: "RequestLocation" }),
      Struct({
        CreateCalendarEvent: RcsCreateCalendarEventAction,
      }).annotate({ title: "CreateCalendarEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RcsSuggestedAction" }),
);

export type RcsSuggestedAction = typeof RcsSuggestedAction.Type;

export const ConditionalRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Conditions: Schema_Array(FieldCondition).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    RuleBehavior: ConditionalFieldBehavior,
    ConditionalValidation: optionalKey(ConditionalValidation),
  }).annotate({ identifier: "ConditionalRule" }),
);

export type ConditionalRule = typeof ConditionalRule.Type;

export const CreateEventDestinationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetArn: optionalKey(Schema_String),
      ConfigurationSetName: optionalKey(ConfigurationSetName),
      EventDestination: optionalKey(EventDestination),
    }),
);

export type CreateEventDestinationResult =
  typeof CreateEventDestinationResult.Type;

export const DeleteConfigurationSetResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetArn: optionalKey(Schema_String),
      ConfigurationSetName: optionalKey(ConfigurationSetName),
      EventDestinations: optionalKey(Schema_Array(EventDestination)),
      DefaultMessageType: optionalKey(MessageType),
      DefaultSenderId: optionalKey(SenderId),
      DefaultMessageFeedbackEnabled: optionalKey(Schema_Boolean),
      CreatedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DeleteConfigurationSetResult =
  typeof DeleteConfigurationSetResult.Type;

export const DeleteEventDestinationResult = CreateEventDestinationResult;

export type DeleteEventDestinationResult =
  typeof DeleteEventDestinationResult.Type;

export const UpdateEventDestinationResult = CreateEventDestinationResult;

export type UpdateEventDestinationResult =
  typeof UpdateEventDestinationResult.Type;

export const ConfigurationSetInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetArn: Schema_String,
      ConfigurationSetName: ConfigurationSetName,
      EventDestinations: Schema_Array(EventDestination),
      DefaultMessageType: optionalKey(MessageType),
      DefaultSenderId: optionalKey(SenderId),
      DefaultMessageFeedbackEnabled: optionalKey(Schema_Boolean),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ProtectConfigurationId: optionalKey(ProtectConfigurationIdOrArn),
    }).annotate({ identifier: "ConfigurationSetInformation" }),
);

export type ConfigurationSetInformation =
  typeof ConfigurationSetInformation.Type;

export const DescribePhoneNumbersResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneNumbers: optionalKey(Schema_Array(PhoneNumberInformation)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribePhoneNumbersResult = typeof DescribePhoneNumbersResult.Type;

export const DescribeSenderIdsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SenderIds: optionalKey(Schema_Array(SenderIdInformation)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeSenderIdsResult = typeof DescribeSenderIdsResult.Type;

export const DescribeRcsAgentCountryLaunchStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RcsAgentId: Schema_String,
      RcsAgentArn: Schema_String,
      CountryLaunchStatus: optionalKey(
        Schema_Array(CountryLaunchStatusInformation),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeRcsAgentCountryLaunchStatusResult =
  typeof DescribeRcsAgentCountryLaunchStatusResult.Type;

export const DescribeRcsAgentsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RcsAgents: optionalKey(Schema_Array(RcsAgentInformation)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeRcsAgentsResult = typeof DescribeRcsAgentsResult.Type;

export const DescribeRegistrationTypeDefinitionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationTypeDefinitions: Schema_Array(RegistrationTypeDefinition),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationTypeDefinitionsResult =
  typeof DescribeRegistrationTypeDefinitionsResult.Type;

export const GetProtectConfigurationCountryRuleSetResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
      NumberCapability: NumberCapability,
      CountryRuleSet: ProtectConfigurationCountryRuleSet,
    }),
  );

export type GetProtectConfigurationCountryRuleSetResult =
  typeof GetProtectConfigurationCountryRuleSetResult.Type;

export const UpdateProtectConfigurationCountryRuleSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      NumberCapability: NumberCapability,
      CountryRuleSetUpdates: ProtectConfigurationCountryRuleSet,
    }),
  );

export type UpdateProtectConfigurationCountryRuleSetRequest =
  typeof UpdateProtectConfigurationCountryRuleSetRequest.Type;

export const UpdateProtectConfigurationCountryRuleSetResult =
  GetProtectConfigurationCountryRuleSetResult;

export type UpdateProtectConfigurationCountryRuleSetResult =
  typeof UpdateProtectConfigurationCountryRuleSetResult.Type;

export const NotifyTemplateInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateId: NotifyTemplateId,
    Version: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    TemplateType: NotifyTemplateType,
    Channels: Schema_Array(NumberCapability).check(
      isMinLength(1),
      isMaxLength(4),
    ),
    TierAccess: optionalKey(
      Schema_Array(NotifyConfigurationTier).check(
        isMinLength(1),
        isMaxLength(2),
      ),
    ),
    Status: optionalKey(NotifyTemplateStatus),
    SupportedCountries: optionalKey(
      Schema_Array(IsoCountryCode).check(isMinLength(0), isMaxLength(300)),
    ),
    LanguageCode: optionalKey(NotifyLanguageCode),
    Content: optionalKey(TemplateContent),
    Variables: optionalKey(TemplateVariablesMap),
    SupportedVoiceIds: optionalKey(
      Schema_Array(VoiceId).check(isMinLength(0), isMaxLength(60)),
    ),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "NotifyTemplateInformation" }),
);

export type NotifyTemplateInformation = typeof NotifyTemplateInformation.Type;

export const RcsCardContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Title: optionalKey(RcsCardTitle),
    Description: optionalKey(RcsCardDescription),
    Media: optionalKey(RcsCardMedia),
    Suggestions: optionalKey(
      Schema_Array(RcsSuggestedAction).check(isMaxLength(4)),
    ),
  }).annotate({ identifier: "RcsCardContent" }),
);

export type RcsCardContent = typeof RcsCardContent.Type;

export const RcsCarouselCardContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Title: optionalKey(RcsCardTitle),
    Description: optionalKey(RcsCardDescription),
    Media: optionalKey(RcsCarouselCardMedia),
    Suggestions: optionalKey(
      Schema_Array(RcsSuggestedAction).check(isMaxLength(4)),
    ),
  }).annotate({ identifier: "RcsCarouselCardContent" }),
);

export type RcsCarouselCardContent = typeof RcsCarouselCardContent.Type;

export const ConditionalBehavior = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Rules: Schema_Array(ConditionalRule).check(isMinLength(1), isMaxLength(20)),
    DefaultBehavior: ConditionalFieldBehavior,
  }).annotate({ identifier: "ConditionalBehavior" }),
);

export type ConditionalBehavior = typeof ConditionalBehavior.Type;

export const DescribeConfigurationSetsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSets: optionalKey(Schema_Array(ConfigurationSetInformation)),
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeConfigurationSetsResult =
  typeof DescribeConfigurationSetsResult.Type;

export const DescribeNotifyTemplatesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotifyTemplates: optionalKey(
        Schema_Array(NotifyTemplateInformation).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeNotifyTemplatesResult =
  typeof DescribeNotifyTemplatesResult.Type;

export const RcsStandaloneCard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CardOrientation: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_34,
    ),
    ThumbnailImageAlignment: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
    CardContent: RcsCardContent,
  }).annotate({ identifier: "RcsStandaloneCard" }),
);

export type RcsStandaloneCard = typeof RcsStandaloneCard.Type;

export const RcsCarousel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CardWidth: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_34,
    ),
    CardContents: Schema_Array(RcsCarouselCardContent).check(
      isMinLength(2),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "RcsCarousel" }),
);

export type RcsCarousel = typeof RcsCarousel.Type;

export const RegistrationFieldDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SectionPath: SectionPath,
      FieldPath: FieldPath,
      FieldType: FieldType,
      FieldRequirement: FieldRequirement,
      SelectValidation: optionalKey(SelectValidation),
      TextValidation: optionalKey(TextValidation),
      DisplayHints: RegistrationFieldDisplayHints,
      ConditionalBehavior: optionalKey(ConditionalBehavior),
    }).annotate({ identifier: "RegistrationFieldDefinition" }),
);

export type RegistrationFieldDefinition =
  typeof RegistrationFieldDefinition.Type;

export const RcsContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        TextMessage: RcsTextMessage,
      }).annotate({ title: "TextMessage" }),
      Struct({
        FileMessage: RcsFileMessage,
      }).annotate({ title: "FileMessage" }),
      Struct({
        RichCard: RcsStandaloneCard,
      }).annotate({ title: "RichCard" }),
      Struct({
        Carousel: RcsCarousel,
      }).annotate({ title: "Carousel" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RcsContent" }),
);

export type RcsContent = typeof RcsContent.Type;

export const DescribeRegistrationFieldDefinitionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegistrationType: RegistrationType,
      RegistrationFieldDefinitions: Schema_Array(RegistrationFieldDefinition),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationFieldDefinitionsResult =
  typeof DescribeRegistrationFieldDefinitionsResult.Type;

export const RcsMessageContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Content: RcsContent,
    Suggestions: optionalKey(
      Schema_Array(RcsSuggestedAction).check(isMaxLength(11)),
    ),
  }).annotate({ identifier: "RcsMessageContent" }),
);

export type RcsMessageContent = typeof RcsMessageContent.Type;

export const SendRcsMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationPhoneNumber: PhoneNumber,
    OriginationIdentity: RcsMessageOriginationIdentity,
    RcsMessageContent: optionalKey(RcsMessageContent),
    TimeToLive: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(172800).annotate({
          expected: "a value less than or equal to 172800",
        }),
      ),
    ),
    MessageTrafficType: optionalKey(RcsMessageTrafficType),
    FallbackConfiguration: optionalKey(RcsFallbackConfiguration),
    ProtectConfigurationId: optionalKey(ProtectConfigurationIdOrArn),
    ConfigurationSetName: optionalKey(ConfigurationSetNameOrArn),
    MaxPrice: optionalKey(MaxPrice),
    DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
    Context: optionalKey(ContextMap),
    MessageFeedbackEnabled: optionalKey(Schema_Boolean),
  }),
);

export type SendRcsMessageRequest = typeof SendRcsMessageRequest.Type;
