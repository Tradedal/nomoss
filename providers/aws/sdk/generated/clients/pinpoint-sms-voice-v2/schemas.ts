// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:\\S+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\+[({\\s\\[]?[1-9][0-9(){}\\s\\[\\],.-]{1,38}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\+[1-9][0-9]{1,18}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\d]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_ -]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([A-Za-z0-9_-]*|UNSET_DEFAULT_TEMPLATE)$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.-]*[a-z0-9]$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\+?[1-9][0-9]{1,18}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ \\S]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!\\s*$)[\\s\\S]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\.]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:[A-Za-z0-9_:/-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_:/\\+-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^s3:\\/\\/([a-z0-9\\.-]{3,63})\\/(.+)$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{0,2}\\.[0-9]{1,5}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9_:/-]+|UNSET_DEFAULT_POOL_FOR_NOTIFY)$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-z0-9][a-z0-9.-]*[a-z0-9]|UNSET_RCS_MEDIA_CONFIGURATION)$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(arn:\\S+|UNSET_RCS_MEDIA_CONFIGURATION)$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[/\\.:A-Za-z0-9+_-]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{2}(-[A-Z]{2})?$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\+?[0-9]{1,15}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!\\s)^[\\s\\S]+(?<!\\s)$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(https:\\/\\/|s3:\\/\\/).+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/\\S+$", "u")),
);

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    RequestId: Schema_optionalKey(Schema_String),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const DeleteAccountDefaultProtectConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DeleteAccountDefaultProtectConfigurationRequest =
  typeof DeleteAccountDefaultProtectConfigurationRequest.Type;

export const DeleteMediaMessageSpendLimitOverrideRequest =
  DeleteAccountDefaultProtectConfigurationRequest;

export type DeleteMediaMessageSpendLimitOverrideRequest =
  typeof DeleteMediaMessageSpendLimitOverrideRequest.Type;

export const DeleteMediaMessageSpendLimitOverrideResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonthlyLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000000000).annotate({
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
    Schema_Struct({
      MessageId: Schema_String,
    }),
  );

export type SendDestinationNumberVerificationCodeResult =
  typeof SendDestinationNumberVerificationCodeResult.Type;

export const SendMediaMessageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageId: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      MonthlyLimit: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000000).annotate({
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "PoolIdOrArn" }),
  ),
);

export type PoolIdOrArn = typeof PoolIdOrArn.Type;

export const PhoneOrSenderIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "PhoneOrSenderIdOrArn" }),
  ),
);

export type PhoneOrSenderIdOrArn = typeof PhoneOrSenderIdOrArn.Type;

export const IsoCountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(2),
    schemaPattern_3.annotate({ identifier: "IsoCountryCode" }),
  ),
);

export type IsoCountryCode = typeof IsoCountryCode.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INSUFFICIENT_ACCOUNT_REPUTATION"),
      Schema_Literal("ACCOUNT_DISABLED"),
    ]).annotate({ identifier: "AccessDeniedExceptionReason" }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_REGISTRATION_VERSION_NOT_ALLOWED"),
    Schema_Literal("DELETION_PROTECTION_ENABLED"),
    Schema_Literal("DESTINATION_PHONE_NUMBER_NOT_VERIFIED"),
    Schema_Literal("DESTINATION_PHONE_NUMBER_OPTED_OUT"),
    Schema_Literal("DISASSOCIATE_REGISTRATION_NOT_ALLOWED"),
    Schema_Literal("DISCARD_REGISTRATION_VERSION_NOT_ALLOWED"),
    Schema_Literal("EDIT_REGISTRATION_FIELD_VALUES_NOT_ALLOWED"),
    Schema_Literal("EVENT_DESTINATION_MISMATCH"),
    Schema_Literal("KEYWORD_MISMATCH"),
    Schema_Literal("LAST_PHONE_NUMBER"),
    Schema_Literal("NUMBER_CAPABILITIES_MISMATCH"),
    Schema_Literal("MESSAGE_TYPE_MISMATCH"),
    Schema_Literal("NO_ORIGINATION_IDENTITIES_FOUND"),
    Schema_Literal("OPT_OUT_LIST_MISMATCH"),
    Schema_Literal("PHONE_NUMBER_ASSOCIATED_TO_POOL"),
    Schema_Literal("PHONE_NUMBER_ASSOCIATED_TO_REGISTRATION"),
    Schema_Literal("PHONE_NUMBER_NOT_ASSOCIATED_TO_POOL"),
    Schema_Literal("PHONE_NUMBER_NOT_IN_REGISTRATION_REGION"),
    Schema_Literal("REGISTRATION_ALREADY_SUBMITTED"),
    Schema_Literal("REGISTRATION_NOT_COMPLETE"),
    Schema_Literal("RESOURCE_ALREADY_ASSOCIATED"),
    Schema_Literal("SENDER_ID_ASSOCIATED_TO_POOL"),
    Schema_Literal("RCS_AGENT_ASSOCIATED_TO_POOL"),
    Schema_Literal("POOL_ASSOCIATED_TO_NOTIFY_CONFIGURATION"),
    Schema_Literal("RESOURCE_ALREADY_EXISTS"),
    Schema_Literal("RESOURCE_DELETION_NOT_ALLOWED"),
    Schema_Literal("RESOURCE_MODIFICATION_NOT_ALLOWED"),
    Schema_Literal("RESOURCE_NOT_ACTIVE"),
    Schema_Literal("RESOURCE_NOT_EMPTY"),
    Schema_Literal("SELF_MANAGED_OPT_OUTS_MISMATCH"),
    Schema_Literal("SUBMIT_REGISTRATION_VERSION_NOT_ALLOWED"),
    Schema_Literal("TWO_WAY_CONFIG_MISMATCH"),
    Schema_Literal("VERIFICATION_CODE_EXPIRED"),
    Schema_Literal("VERIFICATION_ALREADY_COMPLETE"),
    Schema_Literal("PROTECT_CONFIGURATION_IS_ACCOUNT_DEFAULT"),
    Schema_Literal("PROTECT_CONFIGURATION_ASSOCIATED_WITH_CONFIGURATION_SET"),
    Schema_Literal(
      "PROTECT_CONFIGURATION_NOT_ASSOCIATED_WITH_CONFIGURATION_SET",
    ),
    Schema_Literal("DESTINATION_COUNTRY_BLOCKED_BY_PROTECT_CONFIGURATION"),
    Schema_Literal(
      "DESTINATION_PHONE_NUMBER_BLOCKED_BY_PROTECT_NUMBER_OVERRIDE",
    ),
    Schema_Literal("RCS_AGENT_ALREADY_ASSOCIATED_TO_REGISTRATION_TYPE"),
    Schema_Literal("NOTIFY_CONFIGURATION_NOT_ACTIVE"),
  ]).annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("account"),
    Schema_Literal("phone-number"),
    Schema_Literal("sender-id"),
    Schema_Literal("pool"),
    Schema_Literal("configuration-set"),
    Schema_Literal("opt-out-list"),
    Schema_Literal("event-destination"),
    Schema_Literal("keyword"),
    Schema_Literal("opted-out-number"),
    Schema_Literal("registration"),
    Schema_Literal("registration-attachment"),
    Schema_Literal("verified-destination-number"),
    Schema_Literal("protect-configuration"),
    Schema_Literal("notify-configuration"),
    Schema_Literal("notify-template"),
    Schema_Literal("message-template"),
    Schema_Literal("policy"),
    Schema_Literal("message"),
    Schema_Literal("rcs-agent"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ASSOCIATIONS_PER_REGISTRATION"),
      Schema_Literal("CONFIGURATION_SETS_PER_ACCOUNT"),
      Schema_Literal("DAILY_DESTINATION_CALL_LIMIT"),
      Schema_Literal("DAILY_NOTIFY_TIER_MESSAGE_LIMIT"),
      Schema_Literal("EVENT_DESTINATIONS_PER_CONFIGURATION_SET"),
      Schema_Literal("KEYWORDS_PER_PHONE_NUMBER"),
      Schema_Literal("KEYWORDS_PER_POOL"),
      Schema_Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_MEDIA"),
      Schema_Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_NOTIFY"),
      Schema_Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_RCS"),
      Schema_Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_TEXT"),
      Schema_Literal("MONTHLY_SPEND_LIMIT_REACHED_FOR_VOICE"),
      Schema_Literal("NOTIFY_CONFIGURATIONS_PER_ACCOUNT"),
      Schema_Literal("OPT_OUT_LISTS_PER_ACCOUNT"),
      Schema_Literal("ORIGINATION_IDENTITIES_PER_POOL"),
      Schema_Literal("PHONE_NUMBERS_PER_ACCOUNT"),
      Schema_Literal("PHONE_NUMBERS_PER_REGISTRATION"),
      Schema_Literal("POOLS_PER_ACCOUNT"),
      Schema_Literal("RCS_AGENTS_PER_ACCOUNT"),
      Schema_Literal("REGISTRATION_ATTACHMENTS_CREATED_PER_DAY"),
      Schema_Literal("REGISTRATION_ATTACHMENTS_PER_ACCOUNT"),
      Schema_Literal("REGISTRATION_VERSIONS_CREATED_PER_DAY"),
      Schema_Literal("REGISTRATIONS_PER_ACCOUNT"),
      Schema_Literal("SENDER_IDS_PER_ACCOUNT"),
      Schema_Literal("TAGS_PER_RESOURCE"),
      Schema_Literal("VERIFIED_DESTINATION_NUMBERS_PER_ACCOUNT"),
      Schema_Literal("VERIFICATION_ATTEMPTS_PER_DAY"),
      Schema_Literal("PROTECT_CONFIGURATIONS_PER_ACCOUNT"),
    ]).annotate({ identifier: "ServiceQuotaExceededExceptionReason" }),
  );

export type ServiceQuotaExceededExceptionReason =
  typeof ServiceQuotaExceededExceptionReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CANNOT_ADD_OPTED_OUT_NUMBER"),
    Schema_Literal("CANNOT_PARSE"),
    Schema_Literal("CHANNEL_NOT_ENABLED"),
    Schema_Literal("COUNTRY_CODE_MISMATCH"),
    Schema_Literal("COUNTRY_NOT_ENABLED"),
    Schema_Literal("DESTINATION_COUNTRY_BLOCKED"),
    Schema_Literal("FIELD_VALIDATION_FAILED"),
    Schema_Literal("ATTACHMENT_TYPE_NOT_SUPPORTED"),
    Schema_Literal("INTERNATIONAL_SENDING_NOT_SUPPORTED"),
    Schema_Literal("INVALID_ARN"),
    Schema_Literal("INVALID_FILTER_VALUES"),
    Schema_Literal("INVALID_IDENTITY_FOR_DESTINATION_COUNTRY"),
    Schema_Literal("INVALID_NEXT_TOKEN"),
    Schema_Literal("INVALID_PARAMETER"),
    Schema_Literal("INVALID_REQUEST"),
    Schema_Literal("INVALID_REGISTRATION_ASSOCIATION"),
    Schema_Literal("MAXIMUM_SIZE_EXCEEDED"),
    Schema_Literal("MEDIA_TYPE_NOT_SUPPORTED"),
    Schema_Literal("MISSING_PARAMETER"),
    Schema_Literal("PARAMETERS_CANNOT_BE_USED_TOGETHER"),
    Schema_Literal("PHONE_NUMBER_CANNOT_BE_OPTED_IN"),
    Schema_Literal("PHONE_NUMBER_CANNOT_BE_RELEASED"),
    Schema_Literal("PRICE_OVER_THRESHOLD"),
    Schema_Literal("RESOURCE_NOT_ACCESSIBLE"),
    Schema_Literal("REQUESTED_SPEND_LIMIT_HIGHER_THAN_SERVICE_LIMIT"),
    Schema_Literal("SENDER_ID_NOT_REGISTERED"),
    Schema_Literal("SENDER_ID_NOT_SUPPORTED"),
    Schema_Literal("SENDER_ID_REQUIRES_REGISTRATION"),
    Schema_Literal("TWO_WAY_TOPIC_NOT_PRESENT"),
    Schema_Literal("TWO_WAY_NOT_ENABLED"),
    Schema_Literal("TWO_WAY_NOT_SUPPORTED_IN_COUNTRY"),
    Schema_Literal("TWO_WAY_NOT_SUPPORTED_IN_REGION"),
    Schema_Literal("TWO_WAY_CHANNEL_NOT_PRESENT"),
    Schema_Literal("UNKNOWN_REGISTRATION_FIELD"),
    Schema_Literal("UNKNOWN_REGISTRATION_SECTION"),
    Schema_Literal("UNKNOWN_REGISTRATION_TYPE"),
    Schema_Literal("UNKNOWN_REGISTRATION_VERSION"),
    Schema_Literal("UNKNOWN_OPERATION"),
    Schema_Literal("REGISTRATION_FIELD_CANNOT_BE_DELETED"),
    Schema_Literal("VERIFICATION_CODE_MISMATCH"),
    Schema_Literal("VOICE_CAPABILITY_NOT_AVAILABLE"),
    Schema_Literal("UNSPECIFIED_PARAMETER_NOT_SUPPORTED"),
    Schema_Literal("OTHER"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ProtectConfigurationIdOrArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2.annotate({ identifier: "ProtectConfigurationIdOrArn" }),
    ),
);

export type ProtectConfigurationIdOrArn =
  typeof ProtectConfigurationIdOrArn.Type;

export const ConfigurationSetNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "ConfigurationSetNameOrArn" }),
  ),
);

export type ConfigurationSetNameOrArn = typeof ConfigurationSetNameOrArn.Type;

export const ConfigurationSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ConfigurationSetName" }),
  ),
);

export type ConfigurationSetName = typeof ConfigurationSetName.Type;

export const ProtectConfigurationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "ProtectConfigurationArn" }),
  ),
);

export type ProtectConfigurationArn = typeof ProtectConfigurationArn.Type;

export const ProtectConfigurationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ProtectConfigurationId" }),
  ),
);

export type ProtectConfigurationId = typeof ProtectConfigurationId.Type;

export const CarrierLookupInputPhoneNumberType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern_7.annotate({
        identifier: "CarrierLookupInputPhoneNumberType",
      }),
    ),
  );

export type CarrierLookupInputPhoneNumberType =
  typeof CarrierLookupInputPhoneNumberType.Type;

export const E164PhoneNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20),
    schemaPattern_8.annotate({ identifier: "E164PhoneNumberType" }),
  ),
);

export type E164PhoneNumberType = typeof E164PhoneNumberType.Type;

export const DialingCountryCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(3),
    schemaPattern_9.annotate({ identifier: "DialingCountryCodeType" }),
  ),
);

export type DialingCountryCodeType = typeof DialingCountryCodeType.Type;

export const MCCType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(3),
    schemaPattern_9.annotate({ identifier: "MCCType" }),
  ),
);

export type MCCType = typeof MCCType.Type;

export const MNCType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(3),
    schemaPattern_9.annotate({ identifier: "MNCType" }),
  ),
);

export type MNCType = typeof MNCType.Type;

export const PhoneNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MOBILE"),
    Schema_Literal("LANDLINE"),
    Schema_Literal("VOIP"),
    Schema_Literal("PREPAID"),
    Schema_Literal("OTHER"),
    Schema_Literal("INVALID"),
  ]).annotate({ identifier: "PhoneNumberType" }),
);

export type PhoneNumberType = typeof PhoneNumberType.Type;

export const EventDestinationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "EventDestinationName" }),
  ),
);

export type EventDestinationName = typeof EventDestinationName.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALL"),
    Schema_Literal("TEXT_ALL"),
    Schema_Literal("TEXT_SENT"),
    Schema_Literal("TEXT_PENDING"),
    Schema_Literal("TEXT_QUEUED"),
    Schema_Literal("TEXT_SUCCESSFUL"),
    Schema_Literal("TEXT_DELIVERED"),
    Schema_Literal("TEXT_INVALID"),
    Schema_Literal("TEXT_INVALID_MESSAGE"),
    Schema_Literal("TEXT_UNREACHABLE"),
    Schema_Literal("TEXT_CARRIER_UNREACHABLE"),
    Schema_Literal("TEXT_BLOCKED"),
    Schema_Literal("TEXT_CARRIER_BLOCKED"),
    Schema_Literal("TEXT_SPAM"),
    Schema_Literal("TEXT_UNKNOWN"),
    Schema_Literal("TEXT_TTL_EXPIRED"),
    Schema_Literal("TEXT_PROTECT_BLOCKED"),
    Schema_Literal("VOICE_ALL"),
    Schema_Literal("VOICE_INITIATED"),
    Schema_Literal("VOICE_RINGING"),
    Schema_Literal("VOICE_ANSWERED"),
    Schema_Literal("VOICE_COMPLETED"),
    Schema_Literal("VOICE_BUSY"),
    Schema_Literal("VOICE_NO_ANSWER"),
    Schema_Literal("VOICE_FAILED"),
    Schema_Literal("VOICE_TTL_EXPIRED"),
    Schema_Literal("MEDIA_ALL"),
    Schema_Literal("MEDIA_PENDING"),
    Schema_Literal("MEDIA_QUEUED"),
    Schema_Literal("MEDIA_SUCCESSFUL"),
    Schema_Literal("MEDIA_DELIVERED"),
    Schema_Literal("MEDIA_INVALID"),
    Schema_Literal("MEDIA_INVALID_MESSAGE"),
    Schema_Literal("MEDIA_UNREACHABLE"),
    Schema_Literal("MEDIA_CARRIER_UNREACHABLE"),
    Schema_Literal("MEDIA_BLOCKED"),
    Schema_Literal("MEDIA_CARRIER_BLOCKED"),
    Schema_Literal("MEDIA_SPAM"),
    Schema_Literal("MEDIA_UNKNOWN"),
    Schema_Literal("MEDIA_TTL_EXPIRED"),
    Schema_Literal("MEDIA_FILE_INACCESSIBLE"),
    Schema_Literal("MEDIA_FILE_TYPE_UNSUPPORTED"),
    Schema_Literal("MEDIA_FILE_SIZE_EXCEEDED"),
    Schema_Literal("RCS_ALL"),
    Schema_Literal("RCS_QUEUED"),
    Schema_Literal("RCS_SENT"),
    Schema_Literal("RCS_DELIVERED"),
    Schema_Literal("RCS_READ"),
    Schema_Literal("RCS_FAILED"),
    Schema_Literal("RCS_TTL_EXPIRED"),
    Schema_Literal("RCS_PROTECT_BLOCKED"),
    Schema_Literal("RCS_FALLEN_BACK_TO_SMS"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const NotifyConfigurationDisplayName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(15),
      schemaPattern_10.annotate({
        identifier: "NotifyConfigurationDisplayName",
      }),
    ),
);

export type NotifyConfigurationDisplayName =
  typeof NotifyConfigurationDisplayName.Type;

export const NotifyConfigurationUseCase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CODE_VERIFICATION").annotate({
    identifier: "NotifyConfigurationUseCase",
  }),
);

export type NotifyConfigurationUseCase = typeof NotifyConfigurationUseCase.Type;

export const NotifyTemplateId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "NotifyTemplateId" }),
  ),
);

export type NotifyTemplateId = typeof NotifyTemplateId.Type;

export const NumberCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SMS"),
    Schema_Literal("VOICE"),
    Schema_Literal("MMS"),
    Schema_Literal("RCS"),
  ]).annotate({ identifier: "NumberCapability" }),
);

export type NumberCapability = typeof NumberCapability.Type;

export const NotifyConfigurationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "NotifyConfigurationArn" }),
  ),
);

export type NotifyConfigurationArn = typeof NotifyConfigurationArn.Type;

export const NotifyConfigurationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "NotifyConfigurationId" }),
  ),
);

export type NotifyConfigurationId = typeof NotifyConfigurationId.Type;

export const NotifyConfigurationTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("BASIC"), Schema_Literal("ADVANCED")]).annotate({
    identifier: "NotifyConfigurationTier",
  }),
);

export type NotifyConfigurationTier = typeof NotifyConfigurationTier.Type;

export const TierUpgradeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BASIC"),
    Schema_Literal("PENDING_UPGRADE"),
    Schema_Literal("ADVANCED"),
    Schema_Literal("REJECTED"),
  ]).annotate({ identifier: "TierUpgradeStatus" }),
);

export type TierUpgradeStatus = typeof TierUpgradeStatus.Type;

export const NotifyConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("REJECTED"),
    Schema_Literal("REQUIRES_VERIFICATION"),
  ]).annotate({ identifier: "NotifyConfigurationStatus" }),
);

export type NotifyConfigurationStatus = typeof NotifyConfigurationStatus.Type;

export const OptOutListName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "OptOutListName" }),
  ),
);

export type OptOutListName = typeof OptOutListName.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRANSACTIONAL"),
    Schema_Literal("PROMOTIONAL"),
  ]).annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof MessageType.Type;

export const PoolStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "PoolStatus" }),
);

export type PoolStatus = typeof PoolStatus.Type;

export const TwoWayChannelArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_12.annotate({ identifier: "TwoWayChannelArn" }),
  ),
);

export type TwoWayChannelArn = typeof TwoWayChannelArn.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const OptOutListNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "OptOutListNameOrArn" }),
  ),
);

export type OptOutListNameOrArn = typeof OptOutListNameOrArn.Type;

export const RcsAgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("PENDING"),
    Schema_Literal("TESTING"),
    Schema_Literal("PARTIAL"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "RcsAgentStatus" }),
);

export type RcsAgentStatus = typeof RcsAgentStatus.Type;

export const TwoWayMediaS3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_13.annotate({ identifier: "TwoWayMediaS3BucketName" }),
  ),
);

export type TwoWayMediaS3BucketName = typeof TwoWayMediaS3BucketName.Type;

export const TwoWayMediaS3KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_14.annotate({ identifier: "TwoWayMediaS3KeyPrefix" }),
  ),
);

export type TwoWayMediaS3KeyPrefix = typeof TwoWayMediaS3KeyPrefix.Type;

export const RcsEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({ identifier: "RcsEventType" }),
  ),
);

export type RcsEventType = typeof RcsEventType.Type;

export const RegistrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "RegistrationType" }),
  ),
);

export type RegistrationType = typeof RegistrationType.Type;

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("SUBMITTED"),
    Schema_Literal("AWS_REVIEWING"),
    Schema_Literal("REVIEWING"),
    Schema_Literal("REQUIRES_AUTHENTICATION"),
    Schema_Literal("PROVISIONING"),
    Schema_Literal("COMPLETE"),
    Schema_Literal("REQUIRES_UPDATES"),
    Schema_Literal("CLOSED"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "RegistrationStatus" }),
);

export type RegistrationStatus = typeof RegistrationStatus.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const RegistrationIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "RegistrationIdOrArn" }),
  ),
);

export type RegistrationIdOrArn = typeof RegistrationIdOrArn.Type;

export const ResourceIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "ResourceIdOrArn" }),
  ),
);

export type ResourceIdOrArn = typeof ResourceIdOrArn.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20),
    schemaPattern_16.annotate({ identifier: "PhoneNumber" }),
  ),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const AttachmentBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(6990508).annotate({ identifier: "AttachmentBody" }),
  ),
);

export type AttachmentBody = typeof AttachmentBody.Type;

export const AttachmentUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_12.annotate({ identifier: "AttachmentUrl" }),
  ),
);

export type AttachmentUrl = typeof AttachmentUrl.Type;

export const AttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UPLOAD_IN_PROGRESS"),
    Schema_Literal("UPLOAD_COMPLETE"),
    Schema_Literal("UPLOAD_FAILED"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "AttachmentStatus" }),
);

export type AttachmentStatus = typeof AttachmentStatus.Type;

export const RegistrationVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DRAFT"),
    Schema_Literal("SUBMITTED"),
    Schema_Literal("AWS_REVIEWING"),
    Schema_Literal("REVIEWING"),
    Schema_Literal("REQUIRES_AUTHENTICATION"),
    Schema_Literal("APPROVED"),
    Schema_Literal("DISCARDED"),
    Schema_Literal("DENIED"),
    Schema_Literal("REVOKED"),
    Schema_Literal("ARCHIVED"),
    Schema_Literal("REQUIRES_OFFLINE_REVIEW"),
  ]).annotate({ identifier: "RegistrationVersionStatus" }),
);

export type RegistrationVersionStatus = typeof RegistrationVersionStatus.Type;

export const RegistrationVersionStatusHistory =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DraftTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SubmittedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AwsReviewingTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ReviewingTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RequiresAuthenticationTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ApprovedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DiscardedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DeniedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RevokedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ArchivedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "RegistrationVersionStatusHistory" }),
  );

export type RegistrationVersionStatusHistory =
  typeof RegistrationVersionStatusHistory.Type;

export const RcsAgentIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "RcsAgentIdOrArn" }),
  ),
);

export type RcsAgentIdOrArn = typeof RcsAgentIdOrArn.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("VERIFIED"),
    Schema_Literal("UNSUPPORTED"),
  ]).annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof VerificationStatus.Type;

export const SenderId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(11),
    schemaPattern_5.annotate({ identifier: "SenderId" }),
  ),
);

export type SenderId = typeof SenderId.Type;

export const PhoneOrPoolIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "PhoneOrPoolIdOrArn" }),
  ),
);

export type PhoneOrPoolIdOrArn = typeof PhoneOrPoolIdOrArn.Type;

export const Keyword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(30),
    schemaPattern_17.annotate({ identifier: "Keyword" }),
  ),
);

export type Keyword = typeof Keyword.Type;

export const KeywordMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_18.annotate({ identifier: "KeywordMessage" }),
  ),
);

export type KeywordMessage = typeof KeywordMessage.Type;

export const KeywordAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTOMATIC_RESPONSE"),
    Schema_Literal("OPT_OUT"),
    Schema_Literal("OPT_IN"),
  ]).annotate({ identifier: "KeywordAction" }),
);

export type KeywordAction = typeof KeywordAction.Type;

export const NotifyConfigurationIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "NotifyConfigurationIdOrArn" }),
  ),
);

export type NotifyConfigurationIdOrArn = typeof NotifyConfigurationIdOrArn.Type;

export const ProtectConfigurationRuleOverrideAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("ALLOW"), Schema_Literal("BLOCK")]).annotate({
      identifier: "ProtectConfigurationRuleOverrideAction",
    }),
  );

export type ProtectConfigurationRuleOverrideAction =
  typeof ProtectConfigurationRuleOverrideAction.Type;

export const RegistrationAttachmentIdOrArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2.annotate({ identifier: "RegistrationAttachmentIdOrArn" }),
    ),
);

export type RegistrationAttachmentIdOrArn =
  typeof RegistrationAttachmentIdOrArn.Type;

export const AttachmentUploadErrorReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("INTERNAL_ERROR").annotate({
      identifier: "AttachmentUploadErrorReason",
    }),
);

export type AttachmentUploadErrorReason =
  typeof AttachmentUploadErrorReason.Type;

export const FieldPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_19.annotate({ identifier: "FieldPath" }),
  ),
);

export type FieldPath = typeof FieldPath.Type;

export const SelectChoice = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "SelectChoice" }),
  ),
);

export type SelectChoice = typeof SelectChoice.Type;

export const TextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "TextValue" }),
  ),
);

export type TextValue = typeof TextValue.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(256),
    schemaPattern_20.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10000).annotate({ identifier: "ResourcePolicy" }),
  ),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const VerifiedDestinationNumberIdOrArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2.annotate({
        identifier: "VerifiedDestinationNumberIdOrArn",
      }),
    ),
  );

export type VerifiedDestinationNumberIdOrArn =
  typeof VerifiedDestinationNumberIdOrArn.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_21.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SELF"), Schema_Literal("SHARED")]).annotate({
    identifier: "Owner",
  }),
);

export type Owner = typeof Owner.Type;

export const PhoneNumberIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "PhoneNumberIdOrArn" }),
  ),
);

export type PhoneNumberIdOrArn = typeof PhoneNumberIdOrArn.Type;

export const SectionPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_15.annotate({ identifier: "SectionPath" }),
  ),
);

export type SectionPath = typeof SectionPath.Type;

export const SearchableNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("TEN_DLC").annotate({ identifier: "SearchableNumberType" }),
);

export type SearchableNumberType = typeof SearchableNumberType.Type;

export const MessageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "MessageId" }),
  ),
);

export type MessageId = typeof MessageId.Type;

export const MessageFeedbackStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("RECEIVED"), Schema_Literal("FAILED")]).annotate(
    { identifier: "MessageFeedbackStatus" },
  ),
);

export type MessageFeedbackStatus = typeof MessageFeedbackStatus.Type;

export const NumberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("ASSOCIATING"),
    Schema_Literal("DISASSOCIATING"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "NumberStatus" }),
);

export type NumberStatus = typeof NumberStatus.Type;

export const NumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SHORT_CODE"),
    Schema_Literal("LONG_CODE"),
    Schema_Literal("TOLL_FREE"),
    Schema_Literal("TEN_DLC"),
    Schema_Literal("SIMULATOR"),
  ]).annotate({ identifier: "NumberType" }),
);

export type NumberType = typeof NumberType.Type;

export const SenderIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "SenderIdOrArn" }),
  ),
);

export type SenderIdOrArn = typeof SenderIdOrArn.Type;

export const RequestableNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LONG_CODE"),
    Schema_Literal("TOLL_FREE"),
    Schema_Literal("TEN_DLC"),
    Schema_Literal("SIMULATOR"),
  ]).annotate({ identifier: "RequestableNumberType" }),
);

export type RequestableNumberType = typeof RequestableNumberType.Type;

export const VerificationChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TEXT"), Schema_Literal("VOICE")]).annotate({
    identifier: "VerificationChannel",
  }),
);

export type VerificationChannel = typeof VerificationChannel.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DE_DE"),
    Schema_Literal("EN_GB"),
    Schema_Literal("EN_US"),
    Schema_Literal("ES_419"),
    Schema_Literal("ES_ES"),
    Schema_Literal("FR_CA"),
    Schema_Literal("FR_FR"),
    Schema_Literal("IT_IT"),
    Schema_Literal("JA_JP"),
    Schema_Literal("KO_KR"),
    Schema_Literal("PT_BR"),
    Schema_Literal("ZH_CN"),
    Schema_Literal("ZH_TW"),
  ]).annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const VerificationMessageOriginationIdentity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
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
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_22.annotate({
        identifier: "MediaMessageOriginationIdentity",
      }),
    ),
);

export type MediaMessageOriginationIdentity =
  typeof MediaMessageOriginationIdentity.Type;

export const TextMessageBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_18.annotate({ identifier: "TextMessageBody" }),
  ),
);

export type TextMessageBody = typeof TextMessageBody.Type;

export const MediaUrlValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_23.annotate({ identifier: "MediaUrlValue" }),
  ),
);

export type MediaUrlValue = typeof MediaUrlValue.Type;

export const MaxPrice = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(8),
    schemaPattern_24.annotate({ identifier: "MaxPrice" }),
  ),
);

export type MaxPrice = typeof MaxPrice.Type;

export const VoiceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AMY"),
    Schema_Literal("ASTRID"),
    Schema_Literal("BIANCA"),
    Schema_Literal("BRIAN"),
    Schema_Literal("CAMILA"),
    Schema_Literal("CARLA"),
    Schema_Literal("CARMEN"),
    Schema_Literal("CELINE"),
    Schema_Literal("CHANTAL"),
    Schema_Literal("CONCHITA"),
    Schema_Literal("CRISTIANO"),
    Schema_Literal("DORA"),
    Schema_Literal("EMMA"),
    Schema_Literal("ENRIQUE"),
    Schema_Literal("EWA"),
    Schema_Literal("FILIZ"),
    Schema_Literal("GERAINT"),
    Schema_Literal("GIORGIO"),
    Schema_Literal("GWYNETH"),
    Schema_Literal("HANS"),
    Schema_Literal("INES"),
    Schema_Literal("IVY"),
    Schema_Literal("JACEK"),
    Schema_Literal("JAN"),
    Schema_Literal("JOANNA"),
    Schema_Literal("JOEY"),
    Schema_Literal("JUSTIN"),
    Schema_Literal("KARL"),
    Schema_Literal("KENDRA"),
    Schema_Literal("KIMBERLY"),
    Schema_Literal("LEA"),
    Schema_Literal("LIV"),
    Schema_Literal("LOTTE"),
    Schema_Literal("LUCIA"),
    Schema_Literal("LUPE"),
    Schema_Literal("MADS"),
    Schema_Literal("MAJA"),
    Schema_Literal("MARLENE"),
    Schema_Literal("MATHIEU"),
    Schema_Literal("MATTHEW"),
    Schema_Literal("MAXIM"),
    Schema_Literal("MIA"),
    Schema_Literal("MIGUEL"),
    Schema_Literal("MIZUKI"),
    Schema_Literal("NAJA"),
    Schema_Literal("NICOLE"),
    Schema_Literal("PENELOPE"),
    Schema_Literal("RAVEENA"),
    Schema_Literal("RICARDO"),
    Schema_Literal("RUBEN"),
    Schema_Literal("RUSSELL"),
    Schema_Literal("SALLI"),
    Schema_Literal("SEOYEON"),
    Schema_Literal("TAKUMI"),
    Schema_Literal("TATYANA"),
    Schema_Literal("VICKI"),
    Schema_Literal("VITORIA"),
    Schema_Literal("ZEINA"),
    Schema_Literal("ZHIYU"),
  ]).annotate({ identifier: "VoiceId" }),
);

export type VoiceId = typeof VoiceId.Type;

export const RcsMessageOriginationIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_22.annotate({
        identifier: "RcsMessageOriginationIdentity",
      }),
    ),
);

export type RcsMessageOriginationIdentity =
  typeof RcsMessageOriginationIdentity.Type;

export const RcsMessageTrafficType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({
      identifier: "RcsMessageTrafficType",
    }),
  ),
);

export type RcsMessageTrafficType = typeof RcsMessageTrafficType.Type;

export const TextMessageOriginationIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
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
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_22.annotate({
        identifier: "VoiceMessageOriginationIdentity",
      }),
    ),
);

export type VoiceMessageOriginationIdentity =
  typeof VoiceMessageOriginationIdentity.Type;

export const VoiceMessageBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(6000),
    schemaPattern_18.annotate({ identifier: "VoiceMessageBody" }),
  ),
);

export type VoiceMessageBody = typeof VoiceMessageBody.Type;

export const VoiceMessageBodyTextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TEXT"), Schema_Literal("SSML")]).annotate({
    identifier: "VoiceMessageBodyTextType",
  }),
);

export type VoiceMessageBodyTextType = typeof VoiceMessageBodyTextType.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_21.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const NotifyPoolIdOrUnset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_25.annotate({ identifier: "NotifyPoolIdOrUnset" }),
  ),
);

export type NotifyPoolIdOrUnset = typeof NotifyPoolIdOrUnset.Type;

export const TwoWayMediaS3BucketNameOrUnset = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_26.annotate({
        identifier: "TwoWayMediaS3BucketNameOrUnset",
      }),
    ),
);

export type TwoWayMediaS3BucketNameOrUnset =
  typeof TwoWayMediaS3BucketNameOrUnset.Type;

export const IamRoleArnOrUnset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_27.annotate({ identifier: "IamRoleArnOrUnset" }),
  ),
);

export type IamRoleArnOrUnset = typeof IamRoleArnOrUnset.Type;

export const VerificationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20),
    schemaPattern_28.annotate({ identifier: "VerificationCode" }),
  ),
);

export type VerificationCode = typeof VerificationCode.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(256),
    schemaPattern_29.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const LogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "LogGroupArn" }),
  ),
);

export type LogGroupArn = typeof LogGroupArn.Type;

export const DeliveryStreamArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "DeliveryStreamArn" }),
  ),
);

export type DeliveryStreamArn = typeof DeliveryStreamArn.Type;

export const SnsTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "SnsTopicArn" }),
  ),
);

export type SnsTopicArn = typeof SnsTopicArn.Type;

export const AccountAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCOUNT_TIER"),
    Schema_Literal("DEFAULT_PROTECT_CONFIGURATION_ID"),
  ]).annotate({ identifier: "AccountAttributeName" }),
);

export type AccountAttributeName = typeof AccountAttributeName.Type;

export const AccountLimitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PHONE_NUMBERS"),
    Schema_Literal("POOLS"),
    Schema_Literal("CONFIGURATION_SETS"),
    Schema_Literal("OPT_OUT_LISTS"),
    Schema_Literal("SENDER_IDS"),
    Schema_Literal("REGISTRATIONS"),
    Schema_Literal("REGISTRATION_ATTACHMENTS"),
    Schema_Literal("VERIFIED_DESTINATION_NUMBERS"),
  ]).annotate({ identifier: "AccountLimitName" }),
);

export type AccountLimitName = typeof AccountLimitName.Type;

export const ConfigurationSetFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("event-destination-name"),
    Schema_Literal("matching-event-types"),
    Schema_Literal("default-message-type"),
    Schema_Literal("default-sender-id"),
    Schema_Literal("default-message-feedback-enabled"),
    Schema_Literal("protect-configuration-id"),
  ]).annotate({ identifier: "ConfigurationSetFilterName" }),
);

export type ConfigurationSetFilterName = typeof ConfigurationSetFilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_30.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const KeywordFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("keyword-action").annotate({
    identifier: "KeywordFilterName",
  }),
);

export type KeywordFilterName = typeof KeywordFilterName.Type;

export const NotifyConfigurationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("display-name"),
      Schema_Literal("enabled-countries"),
      Schema_Literal("enabled-channels"),
      Schema_Literal("default-template"),
      Schema_Literal("default-pool"),
      Schema_Literal("use-case"),
      Schema_Literal("status"),
      Schema_Literal("deletion-protection-enabled"),
      Schema_Literal("tier-upgrade-status"),
    ]).annotate({ identifier: "NotifyConfigurationFilterName" }),
);

export type NotifyConfigurationFilterName =
  typeof NotifyConfigurationFilterName.Type;

export const NotifyTemplateFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("template-type"),
    Schema_Literal("channels"),
    Schema_Literal("tier-access"),
    Schema_Literal("supported-countries"),
    Schema_Literal("language-code"),
    Schema_Literal("supported-voice-ids"),
  ]).annotate({ identifier: "NotifyTemplateFilterName" }),
);

export type NotifyTemplateFilterName = typeof NotifyTemplateFilterName.Type;

export const NotifyTemplateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("OTP_VERIFICATION").annotate({
    identifier: "NotifyTemplateType",
  }),
);

export type NotifyTemplateType = typeof NotifyTemplateType.Type;

export const NotifyTemplateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("INACTIVE")]).annotate(
    { identifier: "NotifyTemplateStatus" },
  ),
);

export type NotifyTemplateStatus = typeof NotifyTemplateStatus.Type;

export const NotifyLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(5),
    schemaPattern_31.annotate({ identifier: "NotifyLanguageCode" }),
  ),
);

export type NotifyLanguageCode = typeof NotifyLanguageCode.Type;

export const TemplateContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "TemplateContent" }),
  ),
);

export type TemplateContent = typeof TemplateContent.Type;

export const OptedOutFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("end-user-opted-out").annotate({
    identifier: "OptedOutFilterName",
  }),
);

export type OptedOutFilterName = typeof OptedOutFilterName.Type;

export const PhoneNumberFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("status"),
    Schema_Literal("iso-country-code"),
    Schema_Literal("message-type"),
    Schema_Literal("number-capability"),
    Schema_Literal("number-type"),
    Schema_Literal("two-way-enabled"),
    Schema_Literal("self-managed-opt-outs-enabled"),
    Schema_Literal("opt-out-list-name"),
    Schema_Literal("deletion-protection-enabled"),
    Schema_Literal("two-way-channel-arn"),
  ]).annotate({ identifier: "PhoneNumberFilterName" }),
);

export type PhoneNumberFilterName = typeof PhoneNumberFilterName.Type;

export const PoolFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("status"),
    Schema_Literal("message-type"),
    Schema_Literal("two-way-enabled"),
    Schema_Literal("self-managed-opt-outs-enabled"),
    Schema_Literal("opt-out-list-name"),
    Schema_Literal("shared-routes-enabled"),
    Schema_Literal("deletion-protection-enabled"),
    Schema_Literal("two-way-channel-arn"),
  ]).annotate({ identifier: "PoolFilterName" }),
);

export type PoolFilterName = typeof PoolFilterName.Type;

export const ProtectConfigurationFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("account-default"),
      Schema_Literal("deletion-protection-enabled"),
    ]).annotate({ identifier: "ProtectConfigurationFilterName" }),
);

export type ProtectConfigurationFilterName =
  typeof ProtectConfigurationFilterName.Type;

export const CountryLaunchStatusFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("country-launch-status").annotate({
      identifier: "CountryLaunchStatusFilterName",
    }),
);

export type CountryLaunchStatusFilterName =
  typeof CountryLaunchStatusFilterName.Type;

export const CountryLaunchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("PENDING"),
    Schema_Literal("PARTIAL"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("REJECTED"),
  ]).annotate({ identifier: "CountryLaunchStatus" }),
);

export type CountryLaunchStatus = typeof CountryLaunchStatus.Type;

export const RcsAgentFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("status"),
    Schema_Literal("two-way-enabled"),
    Schema_Literal("self-managed-opt-outs-enabled"),
    Schema_Literal("opt-out-list-name"),
    Schema_Literal("deletion-protection-enabled"),
    Schema_Literal("two-way-channel-arn"),
  ]).annotate({ identifier: "RcsAgentFilterName" }),
);

export type RcsAgentFilterName = typeof RcsAgentFilterName.Type;

export const RegistrationAttachmentFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("attachment-status").annotate({
      identifier: "RegistrationAttachmentFilterName",
    }),
  );

export type RegistrationAttachmentFilterName =
  typeof RegistrationAttachmentFilterName.Type;

export const FieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SELECT"),
    Schema_Literal("TEXT"),
    Schema_Literal("ATTACHMENT"),
  ]).annotate({ identifier: "FieldType" }),
);

export type FieldType = typeof FieldType.Type;

export const FieldRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUIRED"),
    Schema_Literal("CONDITIONAL"),
    Schema_Literal("OPTIONAL"),
  ]).annotate({ identifier: "FieldRequirement" }),
);

export type FieldRequirement = typeof FieldRequirement.Type;

export const SelectValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinChoices: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    MaxChoices: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    Options: Schema_Array(Schema_String),
  }).annotate({ identifier: "SelectValidation" }),
);

export type SelectValidation = typeof SelectValidation.Type;

export const TextValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinLength: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    MaxLength: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    Pattern: Schema_String,
  }).annotate({ identifier: "TextValidation" }),
);

export type TextValidation = typeof TextValidation.Type;

export const RegistrationSectionDisplayHints = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Title: Schema_String,
      ShortDescription: Schema_String,
      LongDescription: Schema_optionalKey(Schema_String),
      DocumentationTitle: Schema_optionalKey(Schema_String),
      DocumentationLink: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationSectionDisplayHints" }),
);

export type RegistrationSectionDisplayHints =
  typeof RegistrationSectionDisplayHints.Type;

export const RegistrationTypeFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("supported-association-resource-type"),
    Schema_Literal("supported-association-iso-country-code"),
  ]).annotate({ identifier: "RegistrationTypeFilterName" }),
);

export type RegistrationTypeFilterName = typeof RegistrationTypeFilterName.Type;

export const RegistrationTypeDisplayHints = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Title: Schema_String,
      ShortDescription: Schema_optionalKey(Schema_String),
      LongDescription: Schema_optionalKey(Schema_String),
      DocumentationTitle: Schema_optionalKey(Schema_String),
      DocumentationLink: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationTypeDisplayHints" }),
);

export type RegistrationTypeDisplayHints =
  typeof RegistrationTypeDisplayHints.Type;

export const RegistrationVersionFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("registration-version-status").annotate({
      identifier: "RegistrationVersionFilterName",
    }),
);

export type RegistrationVersionFilterName =
  typeof RegistrationVersionFilterName.Type;

export const RegistrationDeniedReasonInformation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Reason: Schema_String,
      ShortDescription: Schema_String,
      LongDescription: Schema_optionalKey(Schema_String),
      DocumentationTitle: Schema_optionalKey(Schema_String),
      DocumentationLink: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationDeniedReasonInformation" }),
  );

export type RegistrationDeniedReasonInformation =
  typeof RegistrationDeniedReasonInformation.Type;

export const RegistrationFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("registration-type"),
    Schema_Literal("registration-status"),
  ]).annotate({ identifier: "RegistrationFilterName" }),
);

export type RegistrationFilterName = typeof RegistrationFilterName.Type;

export const SenderIdFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("sender-id"),
    Schema_Literal("iso-country-code"),
    Schema_Literal("message-type"),
    Schema_Literal("deletion-protection-enabled"),
    Schema_Literal("registered"),
  ]).annotate({ identifier: "SenderIdFilterName" }),
);

export type SenderIdFilterName = typeof SenderIdFilterName.Type;

export const SpendLimitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TEXT_MESSAGE_MONTHLY_SPEND_LIMIT"),
    Schema_Literal("VOICE_MESSAGE_MONTHLY_SPEND_LIMIT"),
    Schema_Literal("MEDIA_MESSAGE_MONTHLY_SPEND_LIMIT"),
    Schema_Literal("NOTIFY_MESSAGE_MONTHLY_SPEND_LIMIT"),
    Schema_Literal("RCS_MESSAGE_MONTHLY_SPEND_LIMIT"),
  ]).annotate({ identifier: "SpendLimitName" }),
);

export type SpendLimitName = typeof SpendLimitName.Type;

export const VerifiedDestinationNumberFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("status"),
      Schema_Literal("rcs-agent-id"),
    ]).annotate({ identifier: "VerifiedDestinationNumberFilterName" }),
  );

export type VerifiedDestinationNumberFilterName =
  typeof VerifiedDestinationNumberFilterName.Type;

export const PreferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("StartsWith"),
    Schema_Literal("EndsWith"),
    Schema_Literal("Contains"),
    Schema_Literal("ExactMatch"),
  ]).annotate({ identifier: "PreferenceType" }),
);

export type PreferenceType = typeof PreferenceType.Type;

export const NumberFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(16),
    schemaPattern_32.annotate({ identifier: "NumberFilterValue" }),
  ),
);

export type NumberFilterValue = typeof NumberFilterValue.Type;

export const PoolOriginationIdentitiesFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("iso-country-code"),
      Schema_Literal("number-capability"),
    ]).annotate({ identifier: "PoolOriginationIdentitiesFilterName" }),
  );

export type PoolOriginationIdentitiesFilterName =
  typeof PoolOriginationIdentitiesFilterName.Type;

export const ProtectConfigurationRuleSetNumberOverrideFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("iso-country-code"),
      Schema_Literal("destination-phone-number-begins-with"),
      Schema_Literal("action"),
      Schema_Literal("expires-before"),
      Schema_Literal("expires-after"),
      Schema_Literal("created-before"),
      Schema_Literal("created-after"),
    ]).annotate({
      identifier: "ProtectConfigurationRuleSetNumberOverrideFilterName",
    }),
  );

export type ProtectConfigurationRuleSetNumberOverrideFilterName =
  typeof ProtectConfigurationRuleSetNumberOverrideFilterName.Type;

export const RegistrationAssociationFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("resource-type"),
      Schema_Literal("iso-country-code"),
    ]).annotate({ identifier: "RegistrationAssociationFilterName" }),
  );

export type RegistrationAssociationFilterName =
  typeof RegistrationAssociationFilterName.Type;

export const ContextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(800),
    schemaPattern_33.annotate({ identifier: "ContextValue" }),
  ),
);

export type ContextValue = typeof ContextValue.Type;

export const DestinationCountryParameterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_12.annotate({
        identifier: "DestinationCountryParameterValue",
      }),
    ),
  );

export type DestinationCountryParameterValue =
  typeof DestinationCountryParameterValue.Type;

export const TemplateVariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({
      identifier: "TemplateVariableValue",
    }),
  ),
);

export type TemplateVariableValue = typeof TemplateVariableValue.Type;

export const RcsFallbackChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SMS"), Schema_Literal("MMS")]).annotate({
    identifier: "RcsFallbackChannel",
  }),
);

export type RcsFallbackChannel = typeof RcsFallbackChannel.Type;

export const RcsFallbackMessageBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_18.annotate({ identifier: "RcsFallbackMessageBody" }),
  ),
);

export type RcsFallbackMessageBody = typeof RcsFallbackMessageBody.Type;

export const RcsFallbackOriginationIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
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
    Schema_Number.annotate({ format: "int64", default: 0 }).check(
      Schema_isInt(),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LongMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LongMap = typeof LongMap.Type;

export const CarrierStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("REJECTED"),
  ]).annotate({ identifier: "CarrierStatus" }),
);

export type CarrierStatus = typeof CarrierStatus.Type;

export const TestingAgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("PENDING"),
    Schema_Literal("ACTIVE"),
  ]).annotate({ identifier: "TestingAgentStatus" }),
);

export type TestingAgentStatus = typeof TestingAgentStatus.Type;

export const SelectOptionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Option: Schema_String,
    Title: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SelectOptionDescription" }),
);

export type SelectOptionDescription = typeof SelectOptionDescription.Type;

export const ConditionalFieldBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "ConditionalFieldBehavior" }),
  ),
);

export type ConditionalFieldBehavior = typeof ConditionalFieldBehavior.Type;

export const RegistrationAssociationBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ASSOCIATE_BEFORE_SUBMIT"),
      Schema_Literal("ASSOCIATE_ON_APPROVAL"),
      Schema_Literal("ASSOCIATE_AFTER_COMPLETE"),
    ]).annotate({ identifier: "RegistrationAssociationBehavior" }),
);

export type RegistrationAssociationBehavior =
  typeof RegistrationAssociationBehavior.Type;

export const RegistrationDisassociationBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("DISASSOCIATE_ALL_CLOSES_REGISTRATION"),
      Schema_Literal("DISASSOCIATE_ALL_ALLOWS_DELETE_REGISTRATION"),
      Schema_Literal("DELETE_REGISTRATION_DISASSOCIATES"),
    ]).annotate({ identifier: "RegistrationDisassociationBehavior" }),
  );

export type RegistrationDisassociationBehavior =
  typeof RegistrationDisassociationBehavior.Type;

export const ProtectStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALLOW"),
    Schema_Literal("BLOCK"),
    Schema_Literal("MONITOR"),
    Schema_Literal("FILTER"),
  ]).annotate({ identifier: "ProtectStatus" }),
);

export type ProtectStatus = typeof ProtectStatus.Type;

export const TemplateVariableType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STRING"),
    Schema_Literal("INTEGER"),
    Schema_Literal("BOOLEAN"),
  ]).annotate({ identifier: "TemplateVariableType" }),
);

export type TemplateVariableType = typeof TemplateVariableType.Type;

export const TemplateVariableSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CUSTOMER"), Schema_Literal("SYSTEM")]).annotate(
    { identifier: "TemplateVariableSource" },
  ),
);

export type TemplateVariableSource = typeof TemplateVariableSource.Type;

export const RcsTextBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(3072),
    schemaPattern_18.annotate({ identifier: "RcsTextBody" }),
  ),
);

export type RcsTextBody = typeof RcsTextBody.Type;

export const RcsMediaUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000),
    schemaPattern_35.annotate({ identifier: "RcsMediaUrl" }),
  ),
);

export type RcsMediaUrl = typeof RcsMediaUrl.Type;

export const RcsSuggestedActionText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(25).annotate({
      identifier: "RcsSuggestedActionText",
    }),
  ),
);

export type RcsSuggestedActionText = typeof RcsSuggestedActionText.Type;

export const RcsPostbackData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "RcsPostbackData" }),
  ),
);

export type RcsPostbackData = typeof RcsPostbackData.Type;

export const RcsOpenUrlValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_36.annotate({ identifier: "RcsOpenUrlValue" }),
  ),
);

export type RcsOpenUrlValue = typeof RcsOpenUrlValue.Type;

export const RcsLocationLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "RcsLocationLabel" }),
  ),
);

export type RcsLocationLabel = typeof RcsLocationLabel.Type;

export const RcsCalendarEventTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({
      identifier: "RcsCalendarEventTitle",
    }),
  ),
);

export type RcsCalendarEventTitle = typeof RcsCalendarEventTitle.Type;

export const RcsCalendarEventDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500).annotate({
        identifier: "RcsCalendarEventDescription",
      }),
    ),
);

export type RcsCalendarEventDescription =
  typeof RcsCalendarEventDescription.Type;

export const ConditionOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "ConditionOperator" }),
  ),
);

export type ConditionOperator = typeof ConditionOperator.Type;

export const ConditionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ConditionValue" }),
  ),
);

export type ConditionValue = typeof ConditionValue.Type;

export const RcsCardTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200).annotate({ identifier: "RcsCardTitle" }),
  ),
);

export type RcsCardTitle = typeof RcsCardTitle.Type;

export const RcsCardDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000).annotate({ identifier: "RcsCardDescription" }),
  ),
);

export type RcsCardDescription = typeof RcsCardDescription.Type;

export const DeletePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolId: PoolIdOrArn,
  }),
);

export type DeletePoolRequest = typeof DeletePoolRequest.Type;

export const AssociateOriginationIdentityResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PoolArn: Schema_optionalKey(Schema_String),
      PoolId: Schema_optionalKey(Schema_String),
      OriginationIdentityArn: Schema_optionalKey(Schema_String),
      OriginationIdentity: Schema_optionalKey(Schema_String),
      IsoCountryCode: Schema_optionalKey(IsoCountryCode),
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
    Schema_Struct({
      PoolId: PoolIdOrArn,
      OriginationIdentity: PhoneOrSenderIdOrArn,
      IsoCountryCode: Schema_optionalKey(IsoCountryCode),
      ClientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type AssociateOriginationIdentityRequest =
  typeof AssociateOriginationIdentityRequest.Type;

export const DisassociateOriginationIdentityRequest =
  AssociateOriginationIdentityRequest;

export type DisassociateOriginationIdentityRequest =
  typeof DisassociateOriginationIdentityRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    Reason: Schema_optionalKey(AccessDeniedExceptionReason),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    Reason: Schema_optionalKey(ConflictExceptionReason),
    ResourceType: Schema_optionalKey(ResourceType),
    ResourceId: Schema_optionalKey(Schema_String),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    ResourceType: Schema_optionalKey(ResourceType),
    ResourceId: Schema_optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
      Reason: Schema_optionalKey(ServiceQuotaExceededExceptionReason),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    Reason: Schema_optionalKey(ValidationExceptionReason),
    Fields: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeleteProtectConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateProtectConfigurationRequest =
  typeof UpdateProtectConfigurationRequest.Type;

export const AssociateProtectConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      ConfigurationSetName: ConfigurationSetNameOrArn,
    }),
  );

export type AssociateProtectConfigurationRequest =
  typeof AssociateProtectConfigurationRequest.Type;

export const DeleteConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    Schema_Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
      MessageFeedbackEnabled: Schema_Boolean,
    }),
  );

export type SetDefaultMessageFeedbackEnabledRequest =
  typeof SetDefaultMessageFeedbackEnabledRequest.Type;

export const SetDefaultMessageFeedbackEnabledResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetArn: Schema_optionalKey(Schema_String),
      ConfigurationSetName: Schema_optionalKey(ConfigurationSetName),
      MessageFeedbackEnabled: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type SetDefaultMessageFeedbackEnabledResult =
  typeof SetDefaultMessageFeedbackEnabledResult.Type;

export const AssociateProtectConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      DefaultProtectConfigurationArn: ProtectConfigurationArn,
      DefaultProtectConfigurationId: ProtectConfigurationId,
    }),
  );

export type DeleteAccountDefaultProtectConfigurationResult =
  typeof DeleteAccountDefaultProtectConfigurationResult.Type;

export const DeleteProtectConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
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
  Schema_Struct({
    PhoneNumber: CarrierLookupInputPhoneNumberType,
    EnableCleansing: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CarrierLookupRequest = typeof CarrierLookupRequest.Type;

export const CarrierLookupResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    E164PhoneNumber: E164PhoneNumberType,
    DialingCountryCode: Schema_optionalKey(DialingCountryCodeType),
    IsoCountryCode: Schema_optionalKey(IsoCountryCode),
    Country: Schema_optionalKey(Schema_String),
    MCC: Schema_optionalKey(MCCType),
    MNC: Schema_optionalKey(MNCType),
    Carrier: Schema_optionalKey(Schema_String),
    PhoneNumberType: PhoneNumberType,
    OriginalPhoneNumber: Schema_optionalKey(CarrierLookupInputPhoneNumberType),
  }),
);

export type CarrierLookupResult = typeof CarrierLookupResult.Type;

export const DeleteEventDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
      EventDestinationName: EventDestinationName,
    }),
);

export type DeleteEventDestinationRequest =
  typeof DeleteEventDestinationRequest.Type;

export const SendNotifyTextMessageResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MessageId: Schema_optionalKey(Schema_String),
      TemplateId: Schema_optionalKey(NotifyTemplateId),
      ResolvedMessageBody: Schema_optionalKey(Schema_String),
    }),
);

export type SendNotifyTextMessageResult =
  typeof SendNotifyTextMessageResult.Type;

export const SendNotifyVoiceMessageResult = SendNotifyTextMessageResult;

export type SendNotifyVoiceMessageResult =
  typeof SendNotifyVoiceMessageResult.Type;

export const GetProtectConfigurationCountryRuleSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      NumberCapability: NumberCapability,
    }),
  );

export type GetProtectConfigurationCountryRuleSetRequest =
  typeof GetProtectConfigurationCountryRuleSetRequest.Type;

export const NotifyCountryInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsoCountryCode: IsoCountryCode,
    CountryName: Schema_String,
    SupportedChannels: Schema_Array(NumberCapability).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4),
    ),
    SupportedUseCases: Schema_Array(NotifyConfigurationUseCase).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4),
    ),
    SupportedTiers: Schema_Array(NotifyConfigurationTier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    CustomerOwnedIdentityRequired: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "NotifyCountryInformation" }),
);

export type NotifyCountryInformation = typeof NotifyCountryInformation.Type;

export const DeleteNotifyConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotifyConfigurationArn: NotifyConfigurationArn,
      NotifyConfigurationId: NotifyConfigurationId,
      DisplayName: NotifyConfigurationDisplayName,
      UseCase: NotifyConfigurationUseCase,
      DefaultTemplateId: Schema_optionalKey(NotifyTemplateId),
      PoolId: Schema_optionalKey(Schema_String),
      EnabledCountries: Schema_optionalKey(
        Schema_Array(IsoCountryCode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(300),
        ),
      ),
      EnabledChannels: Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
      Tier: NotifyConfigurationTier,
      TierUpgradeStatus: TierUpgradeStatus,
      Status: NotifyConfigurationStatus,
      RejectionReason: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      NotifyConfigurationArn: NotifyConfigurationArn,
      NotifyConfigurationId: NotifyConfigurationId,
      DisplayName: NotifyConfigurationDisplayName,
      UseCase: NotifyConfigurationUseCase,
      DefaultTemplateId: Schema_optionalKey(NotifyTemplateId),
      PoolId: Schema_optionalKey(Schema_String),
      EnabledCountries: Schema_optionalKey(
        Schema_Array(IsoCountryCode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(300),
        ),
      ),
      EnabledChannels: Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
      Tier: NotifyConfigurationTier,
      TierUpgradeStatus: TierUpgradeStatus,
      Status: NotifyConfigurationStatus,
      RejectionReason: Schema_optionalKey(Schema_String),
      DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "NotifyConfigurationInformation" }),
);

export type NotifyConfigurationInformation =
  typeof NotifyConfigurationInformation.Type;

export const DeleteOptOutListResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptOutListArn: Schema_optionalKey(Schema_String),
    OptOutListName: Schema_optionalKey(OptOutListName),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DeleteOptOutListResult = typeof DeleteOptOutListResult.Type;

export const OptOutListInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      ConfigurationSetArn: Schema_optionalKey(Schema_String),
      ConfigurationSetName: Schema_optionalKey(ConfigurationSetName),
      MessageType: Schema_optionalKey(MessageType),
    }),
);

export type DeleteDefaultMessageTypeResult =
  typeof DeleteDefaultMessageTypeResult.Type;

export const SetDefaultMessageTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
  Schema_Struct({
    PoolArn: Schema_optionalKey(Schema_String),
    PoolId: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(PoolStatus),
    MessageType: Schema_optionalKey(MessageType),
    TwoWayEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: Schema_optionalKey(OptOutListName),
    SharedRoutesEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DeletePoolResult = typeof DeletePoolResult.Type;

export const UpdatePoolResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolArn: Schema_optionalKey(Schema_String),
    PoolId: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(PoolStatus),
    MessageType: Schema_optionalKey(MessageType),
    TwoWayEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: Schema_optionalKey(OptOutListName),
    SharedRoutesEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdatePoolResult = typeof UpdatePoolResult.Type;

export const PoolInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolArn: Schema_String,
    PoolId: Schema_String,
    Status: PoolStatus,
    MessageType: MessageType,
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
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
  Schema_Struct({
    OptOutListName: OptOutListNameOrArn,
  }),
);

export type DeleteOptOutListRequest = typeof DeleteOptOutListRequest.Type;

export const UpdatePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolId: PoolIdOrArn,
    TwoWayEnabled: Schema_optionalKey(Schema_Boolean),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_optionalKey(Schema_Boolean),
    OptOutListName: Schema_optionalKey(OptOutListNameOrArn),
    SharedRoutesEnabled: Schema_optionalKey(Schema_Boolean),
    DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdatePoolRequest = typeof UpdatePoolRequest.Type;

export const DeleteRcsAgentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RcsAgentArn: Schema_String,
    RcsAgentId: Schema_String,
    Status: RcsAgentStatus,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: Schema_optionalKey(OptOutListName),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayRcsEventsEnabled: Schema_optionalKey(
      Schema_Array(RcsEventType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }),
);

export type DeleteRcsAgentResult = typeof DeleteRcsAgentResult.Type;

export const UpdateRcsAgentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RcsAgentArn: Schema_String,
    RcsAgentId: Schema_String,
    Status: RcsAgentStatus,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: Schema_optionalKey(OptOutListName),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayMediaS3BucketName: Schema_optionalKey(TwoWayMediaS3BucketName),
    TwoWayMediaS3KeyPrefix: Schema_optionalKey(TwoWayMediaS3KeyPrefix),
    TwoWayMediaS3Role: Schema_optionalKey(IamRoleArn),
    TwoWayRcsEventsEnabled: Schema_optionalKey(
      Schema_Array(RcsEventType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }),
);

export type UpdateRcsAgentResult = typeof UpdateRcsAgentResult.Type;

export const DeleteRegistrationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistrationArn: Schema_String,
    RegistrationId: Schema_String,
    RegistrationType: RegistrationType,
    RegistrationStatus: RegistrationStatus,
    CurrentVersionNumber: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
    ApprovedVersionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
    LatestDeniedVersionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
    AdditionalAttributes: Schema_optionalKey(StringMap),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type DeleteRegistrationResult = typeof DeleteRegistrationResult.Type;

export const RegistrationInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistrationArn: Schema_String,
    RegistrationId: Schema_String,
    RegistrationType: RegistrationType,
    RegistrationStatus: RegistrationStatus,
    CurrentVersionNumber: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
    ApprovedVersionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
    LatestDeniedVersionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
    AdditionalAttributes: Schema_optionalKey(StringMap),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RegistrationInformation" }),
);

export type RegistrationInformation = typeof RegistrationInformation.Type;

export const CreateRegistrationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      RegistrationId: RegistrationIdOrArn,
      AwsReview: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type SubmitRegistrationVersionRequest =
  typeof SubmitRegistrationVersionRequest.Type;

export const CreateRegistrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationId: RegistrationIdOrArn,
      ResourceId: ResourceIdOrArn,
    }),
  );

export type CreateRegistrationAssociationRequest =
  typeof CreateRegistrationAssociationRequest.Type;

export const CreateRegistrationAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      RegistrationType: RegistrationType,
      ResourceArn: Schema_String,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      IsoCountryCode: Schema_optionalKey(IsoCountryCode),
      PhoneNumber: Schema_optionalKey(PhoneNumber),
    }),
  );

export type CreateRegistrationAssociationResult =
  typeof CreateRegistrationAssociationResult.Type;

export const DeleteOptedOutNumberRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptOutListName: OptOutListNameOrArn,
      OptedOutNumber: PhoneNumber,
    }),
);

export type DeleteOptedOutNumberRequest =
  typeof DeleteOptedOutNumberRequest.Type;

export const DeleteOptedOutNumberResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptOutListArn: Schema_optionalKey(Schema_String),
    OptOutListName: Schema_optionalKey(OptOutListName),
    OptedOutNumber: Schema_optionalKey(PhoneNumber),
    OptedOutTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndUserOptedOut: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteOptedOutNumberResult = typeof DeleteOptedOutNumberResult.Type;

export const DeleteProtectConfigurationRuleSetNumberOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      DestinationPhoneNumber: PhoneNumber,
    }),
  );

export type DeleteProtectConfigurationRuleSetNumberOverrideRequest =
  typeof DeleteProtectConfigurationRuleSetNumberOverrideRequest.Type;

export const DeleteVerifiedDestinationNumberResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
  Schema_Struct({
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
    Schema_Struct({
      OriginationIdentityArn: Schema_String,
      OriginationIdentity: Schema_String,
      IsoCountryCode: IsoCountryCode,
      NumberCapabilities: Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
      PhoneNumber: Schema_optionalKey(PhoneNumber),
    }).annotate({ identifier: "OriginationIdentityMetadata" }),
);

export type OriginationIdentityMetadata =
  typeof OriginationIdentityMetadata.Type;

export const RegistrationAssociationMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      IsoCountryCode: Schema_optionalKey(IsoCountryCode),
      PhoneNumber: Schema_optionalKey(PhoneNumber),
    }).annotate({ identifier: "RegistrationAssociationMetadata" }),
);

export type RegistrationAssociationMetadata =
  typeof RegistrationAssociationMetadata.Type;

export const CreateRegistrationVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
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
    Schema_Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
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
  Schema_Struct({
    RcsAgentId: RcsAgentIdOrArn,
  }),
);

export type DeleteRcsAgentRequest = typeof DeleteRcsAgentRequest.Type;

export const VerifyDestinationNumberResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    Schema_Struct({
      VerifiedDestinationNumberArn: Schema_String,
      VerifiedDestinationNumberId: Schema_String,
      DestinationPhoneNumber: PhoneNumber,
      Status: VerificationStatus,
      RcsAgentId: Schema_optionalKey(Schema_String),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "VerifiedDestinationNumberInformation" }),
  );

export type VerifiedDestinationNumberInformation =
  typeof VerifiedDestinationNumberInformation.Type;

export const DeleteDefaultSenderIdResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetArn: Schema_optionalKey(Schema_String),
      ConfigurationSetName: Schema_optionalKey(ConfigurationSetName),
      SenderId: Schema_optionalKey(SenderId),
    }),
);

export type DeleteDefaultSenderIdResult =
  typeof DeleteDefaultSenderIdResult.Type;

export const ReleaseSenderIdResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderIdArn: Schema_String,
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: Schema_Array(MessageType).check(Schema_isMaxLength(2)),
    MonthlyLeasingPrice: Schema_String,
    Registered: Schema_Boolean.annotate({ default: false }),
    RegistrationId: Schema_optionalKey(Schema_String),
  }),
);

export type ReleaseSenderIdResult = typeof ReleaseSenderIdResult.Type;

export const SetDefaultSenderIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationSetName: ConfigurationSetNameOrArn,
    SenderId: SenderId,
  }),
);

export type SetDefaultSenderIdRequest = typeof SetDefaultSenderIdRequest.Type;

export const SetDefaultSenderIdResult = DeleteDefaultSenderIdResult;

export type SetDefaultSenderIdResult = typeof SetDefaultSenderIdResult.Type;

export const UpdateSenderIdResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderIdArn: Schema_String,
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: Schema_Array(MessageType).check(Schema_isMaxLength(2)),
    MonthlyLeasingPrice: Schema_String,
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    Registered: Schema_Boolean.annotate({ default: false }),
    RegistrationId: Schema_optionalKey(Schema_String),
  }),
);

export type UpdateSenderIdResult = typeof UpdateSenderIdResult.Type;

export const DeleteKeywordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OriginationIdentity: PhoneOrPoolIdOrArn,
    Keyword: Keyword,
  }),
);

export type DeleteKeywordRequest = typeof DeleteKeywordRequest.Type;

export const DeleteKeywordResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OriginationIdentityArn: Schema_optionalKey(Schema_String),
    OriginationIdentity: Schema_optionalKey(Schema_String),
    Keyword: Schema_optionalKey(Keyword),
    KeywordMessage: Schema_optionalKey(KeywordMessage),
    KeywordAction: Schema_optionalKey(KeywordAction),
  }),
);

export type DeleteKeywordResult = typeof DeleteKeywordResult.Type;

export const PutKeywordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OriginationIdentity: PhoneOrPoolIdOrArn,
    Keyword: Keyword,
    KeywordMessage: KeywordMessage,
    KeywordAction: Schema_optionalKey(KeywordAction),
  }),
);

export type PutKeywordRequest = typeof PutKeywordRequest.Type;

export const PutKeywordResult = DeleteKeywordResult;

export type PutKeywordResult = typeof PutKeywordResult.Type;

export const KeywordInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Keyword: Keyword,
    KeywordMessage: KeywordMessage,
    KeywordAction: KeywordAction,
  }).annotate({ identifier: "KeywordInformation" }),
);

export type KeywordInformation = typeof KeywordInformation.Type;

export const DeleteNotifyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotifyConfigurationId: NotifyConfigurationIdOrArn,
    }),
  );

export type DeleteNotifyConfigurationRequest =
  typeof DeleteNotifyConfigurationRequest.Type;

export const DeleteProtectConfigurationRuleSetNumberOverrideResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
      DestinationPhoneNumber: PhoneNumber,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Action: ProtectConfigurationRuleOverrideAction,
      IsoCountryCode: Schema_optionalKey(IsoCountryCode),
      ExpirationTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DeleteProtectConfigurationRuleSetNumberOverrideResult =
  typeof DeleteProtectConfigurationRuleSetNumberOverrideResult.Type;

export const PutProtectConfigurationRuleSetNumberOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(ClientToken),
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      DestinationPhoneNumber: PhoneNumber,
      Action: ProtectConfigurationRuleOverrideAction,
      ExpirationTimestamp: Schema_optionalKey(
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
    Schema_Struct({
      DestinationPhoneNumber: PhoneNumber,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Action: ProtectConfigurationRuleOverrideAction,
      IsoCountryCode: Schema_optionalKey(IsoCountryCode),
      ExpirationTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ProtectConfigurationRuleSetNumberOverride" }),
  );

export type ProtectConfigurationRuleSetNumberOverride =
  typeof ProtectConfigurationRuleSetNumberOverride.Type;

export const DeleteRegistrationAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationAttachmentId: RegistrationAttachmentIdOrArn,
    }),
  );

export type DeleteRegistrationAttachmentRequest =
  typeof DeleteRegistrationAttachmentRequest.Type;

export const DeleteRegistrationAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationAttachmentArn: Schema_String,
      RegistrationAttachmentId: Schema_String,
      AttachmentStatus: AttachmentStatus,
      AttachmentUploadErrorReason: Schema_optionalKey(
        AttachmentUploadErrorReason,
      ),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DeleteRegistrationAttachmentResult =
  typeof DeleteRegistrationAttachmentResult.Type;

export const RegistrationAttachmentsInformation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationAttachmentArn: Schema_String,
      RegistrationAttachmentId: Schema_String,
      AttachmentStatus: AttachmentStatus,
      AttachmentUploadErrorReason: Schema_optionalKey(
        AttachmentUploadErrorReason,
      ),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      AttachmentUrl: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationAttachmentsInformation" }),
  );

export type RegistrationAttachmentsInformation =
  typeof RegistrationAttachmentsInformation.Type;

export const DeleteRegistrationFieldValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationId: RegistrationIdOrArn,
      FieldPath: FieldPath,
    }),
  );

export type DeleteRegistrationFieldValueRequest =
  typeof DeleteRegistrationFieldValueRequest.Type;

export const ConditionalValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaxLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Pattern: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
    AllowedValues: Schema_optionalKey(
      Schema_Array(SelectChoice).check(Schema_isMaxLength(100)),
    ),
  }).annotate({ identifier: "ConditionalValidation" }),
);

export type ConditionalValidation = typeof ConditionalValidation.Type;

export const DeleteRegistrationFieldValueResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
      FieldPath: FieldPath,
      SelectChoices: Schema_optionalKey(
        Schema_Array(SelectChoice).check(Schema_isMaxLength(100)),
      ),
      TextValue: Schema_optionalKey(TextValue),
      RegistrationAttachmentId: Schema_optionalKey(Schema_String),
    }),
  );

export type DeleteRegistrationFieldValueResult =
  typeof DeleteRegistrationFieldValueResult.Type;

export const PutRegistrationFieldValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationId: RegistrationIdOrArn,
      FieldPath: FieldPath,
      SelectChoices: Schema_optionalKey(
        Schema_Array(SelectChoice).check(Schema_isMaxLength(100)),
      ),
      TextValue: Schema_optionalKey(TextValue),
      RegistrationAttachmentId: Schema_optionalKey(
        RegistrationAttachmentIdOrArn,
      ),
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
    Schema_Struct({
      FieldPath: FieldPath,
      SelectChoices: Schema_optionalKey(
        Schema_Array(SelectChoice).check(Schema_isMaxLength(100)),
      ),
      TextValue: Schema_optionalKey(TextValue),
      RegistrationAttachmentId: Schema_optionalKey(
        RegistrationAttachmentIdOrArn,
      ),
      DeniedReason: Schema_optionalKey(Schema_String),
      Feedback: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationFieldValueInformation" }),
  );

export type RegistrationFieldValueInformation =
  typeof RegistrationFieldValueInformation.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
  Schema_Struct({
    ResourceArn: Schema_optionalKey(AmazonResourceName),
    Policy: Schema_optionalKey(ResourcePolicy),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DeleteResourcePolicyResult = typeof DeleteResourcePolicyResult.Type;

export const GetResourcePolicyResult = DeleteResourcePolicyResult;

export type GetResourcePolicyResult = typeof GetResourcePolicyResult.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceName,
    Policy: ResourcePolicy,
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResult = DeleteResourcePolicyResult;

export type PutResourcePolicyResult = typeof PutResourcePolicyResult.Type;

export const DeleteVerifiedDestinationNumberRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VerifiedDestinationNumberId: VerifiedDestinationNumberIdOrArn,
    }),
  );

export type DeleteVerifiedDestinationNumberRequest =
  typeof DeleteVerifiedDestinationNumberRequest.Type;

export const DescribeAccountAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      AvailablePhoneNumbers: Schema_Array(PhoneNumber).check(
        Schema_isMaxLength(10),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListAvailablePhoneNumbersResult =
  typeof ListAvailablePhoneNumbersResult.Type;

export const ListNotifyCountriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Channels: Schema_optionalKey(
      Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    UseCases: Schema_optionalKey(
      Schema_Array(NotifyConfigurationUseCase).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    Tier: Schema_optionalKey(NotifyConfigurationTier),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListNotifyCountriesRequest = typeof ListNotifyCountriesRequest.Type;

export const DescribeOptOutListsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptOutListNames: Schema_optionalKey(
      Schema_Array(OptOutListNameOrArn).check(Schema_isMaxLength(5)),
    ),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Owner: Schema_optionalKey(Owner),
  }),
);

export type DescribeOptOutListsRequest = typeof DescribeOptOutListsRequest.Type;

export const ReleasePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: PhoneNumberIdOrArn,
  }),
);

export type ReleasePhoneNumberRequest = typeof ReleasePhoneNumberRequest.Type;

export const UpdatePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: PhoneNumberIdOrArn,
    TwoWayEnabled: Schema_optionalKey(Schema_Boolean),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_optionalKey(Schema_Boolean),
    OptOutListName: Schema_optionalKey(OptOutListNameOrArn),
    InternationalSendingEnabled: Schema_optionalKey(Schema_Boolean),
    DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdatePhoneNumberRequest = typeof UpdatePhoneNumberRequest.Type;

export const DescribeRegistrationFieldDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationType: RegistrationType,
      SectionPath: Schema_optionalKey(SectionPath),
      FieldPaths: Schema_optionalKey(
        Schema_Array(FieldPath).check(Schema_isMaxLength(5)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      RegistrationId: RegistrationIdOrArn,
      VersionNumber: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
      SectionPath: Schema_optionalKey(SectionPath),
      FieldPaths: Schema_optionalKey(
        Schema_Array(FieldPath).check(Schema_isMaxLength(5)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      RegistrationType: RegistrationType,
      SectionPaths: Schema_optionalKey(
        Schema_Array(SectionPath).check(Schema_isMaxLength(5)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeRegistrationSectionDefinitionsRequest =
  typeof DescribeRegistrationSectionDefinitionsRequest.Type;

export const PutMessageFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageId: MessageId,
    MessageFeedbackStatus: MessageFeedbackStatus,
  }),
);

export type PutMessageFeedbackRequest = typeof PutMessageFeedbackRequest.Type;

export const PutMessageFeedbackResult = PutMessageFeedbackRequest;

export type PutMessageFeedbackResult = typeof PutMessageFeedbackResult.Type;

export const ReleasePhoneNumberResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberArn: Schema_optionalKey(Schema_String),
    PhoneNumberId: Schema_optionalKey(Schema_String),
    PhoneNumber: Schema_optionalKey(PhoneNumber),
    Status: Schema_optionalKey(NumberStatus),
    IsoCountryCode: Schema_optionalKey(IsoCountryCode),
    MessageType: Schema_optionalKey(MessageType),
    NumberCapabilities: Schema_optionalKey(
      Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    NumberType: Schema_optionalKey(NumberType),
    MonthlyLeasingPrice: Schema_optionalKey(Schema_String),
    TwoWayEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: Schema_optionalKey(OptOutListName),
    RegistrationId: Schema_optionalKey(Schema_String),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ReleasePhoneNumberResult = typeof ReleasePhoneNumberResult.Type;

export const UpdatePhoneNumberResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberArn: Schema_optionalKey(Schema_String),
    PhoneNumberId: Schema_optionalKey(Schema_String),
    PhoneNumber: Schema_optionalKey(PhoneNumber),
    Status: Schema_optionalKey(NumberStatus),
    IsoCountryCode: Schema_optionalKey(IsoCountryCode),
    MessageType: Schema_optionalKey(MessageType),
    NumberCapabilities: Schema_optionalKey(
      Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    NumberType: Schema_optionalKey(NumberType),
    MonthlyLeasingPrice: Schema_optionalKey(Schema_String),
    TwoWayEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: Schema_optionalKey(OptOutListName),
    InternationalSendingEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    RegistrationId: Schema_optionalKey(Schema_String),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdatePhoneNumberResult = typeof UpdatePhoneNumberResult.Type;

export const ReleaseSenderIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderId: SenderIdOrArn,
    IsoCountryCode: IsoCountryCode,
  }),
);

export type ReleaseSenderIdRequest = typeof ReleaseSenderIdRequest.Type;

export const UpdateSenderIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderId: SenderIdOrArn,
    IsoCountryCode: IsoCountryCode,
    DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateSenderIdRequest = typeof UpdateSenderIdRequest.Type;

export const SenderIdAndCountry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderId: SenderIdOrArn,
    IsoCountryCode: IsoCountryCode,
  }).annotate({ identifier: "SenderIdAndCountry" }),
);

export type SenderIdAndCountry = typeof SenderIdAndCountry.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateNotifyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotifyConfigurationId: NotifyConfigurationIdOrArn,
      DefaultTemplateId: Schema_optionalKey(NotifyTemplateId),
      PoolId: Schema_optionalKey(NotifyPoolIdOrUnset),
      EnabledCountries: Schema_optionalKey(
        Schema_Array(IsoCountryCode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(300),
        ),
      ),
      EnabledChannels: Schema_optionalKey(
        Schema_Array(NumberCapability).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
        ),
      ),
      DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateNotifyConfigurationRequest =
  typeof UpdateNotifyConfigurationRequest.Type;

export const UpdateRcsAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RcsAgentId: RcsAgentIdOrArn,
    DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
    OptOutListName: Schema_optionalKey(OptOutListNameOrArn),
    SelfManagedOptOutsEnabled: Schema_optionalKey(Schema_Boolean),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    TwoWayEnabled: Schema_optionalKey(Schema_Boolean),
    TwoWayMediaS3BucketName: Schema_optionalKey(TwoWayMediaS3BucketNameOrUnset),
    TwoWayMediaS3KeyPrefix: Schema_optionalKey(TwoWayMediaS3KeyPrefix),
    TwoWayMediaS3Role: Schema_optionalKey(IamRoleArnOrUnset),
    TwoWayRcsEventsEnabled: Schema_optionalKey(
      Schema_Array(RcsEventType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }),
);

export type UpdateRcsAgentRequest = typeof UpdateRcsAgentRequest.Type;

export const VerifyDestinationNumberRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VerifiedDestinationNumberId: VerifiedDestinationNumberIdOrArn,
      VerificationCode: VerificationCode,
    }),
);

export type VerifyDestinationNumberRequest =
  typeof VerifyDestinationNumberRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CloudWatchLogsDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IamRoleArn: IamRoleArn,
    LogGroupArn: LogGroupArn,
  }).annotate({ identifier: "CloudWatchLogsDestination" }),
);

export type CloudWatchLogsDestination = typeof CloudWatchLogsDestination.Type;

export const KinesisFirehoseDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IamRoleArn: IamRoleArn,
    DeliveryStreamArn: DeliveryStreamArn,
  }).annotate({ identifier: "KinesisFirehoseDestination" }),
);

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestination.Type;

export const SnsDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: SnsTopicArn,
  }).annotate({ identifier: "SnsDestination" }),
);

export type SnsDestination = typeof SnsDestination.Type;

export const AccountAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: AccountAttributeName,
    Value: Schema_String,
  }).annotate({ identifier: "AccountAttribute" }),
);

export type AccountAttribute = typeof AccountAttribute.Type;

export const AccountLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: AccountLimitName,
    Used: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      Schema_isInt(),
    ),
    Max: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      Schema_isInt(),
    ),
  }).annotate({ identifier: "AccountLimit" }),
);

export type AccountLimit = typeof AccountLimit.Type;

export const ConfigurationSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ConfigurationSetFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "ConfigurationSetFilter" }),
);

export type ConfigurationSetFilter = typeof ConfigurationSetFilter.Type;

export const KeywordFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: KeywordFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "KeywordFilter" }),
);

export type KeywordFilter = typeof KeywordFilter.Type;

export const NotifyConfigurationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NotifyConfigurationFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "NotifyConfigurationFilter" }),
);

export type NotifyConfigurationFilter = typeof NotifyConfigurationFilter.Type;

export const NotifyTemplateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NotifyTemplateFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "NotifyTemplateFilter" }),
);

export type NotifyTemplateFilter = typeof NotifyTemplateFilter.Type;

export const OptedOutFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: OptedOutFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "OptedOutFilter" }),
);

export type OptedOutFilter = typeof OptedOutFilter.Type;

export const PhoneNumberFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: PhoneNumberFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "PhoneNumberFilter" }),
);

export type PhoneNumberFilter = typeof PhoneNumberFilter.Type;

export const PoolFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: PoolFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "PoolFilter" }),
);

export type PoolFilter = typeof PoolFilter.Type;

export const ProtectConfigurationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ProtectConfigurationFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "ProtectConfigurationFilter" }),
);

export type ProtectConfigurationFilter = typeof ProtectConfigurationFilter.Type;

export const CountryLaunchStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: CountryLaunchStatusFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "CountryLaunchStatusFilter" }),
);

export type CountryLaunchStatusFilter = typeof CountryLaunchStatusFilter.Type;

export const RcsAgentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: RcsAgentFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "RcsAgentFilter" }),
);

export type RcsAgentFilter = typeof RcsAgentFilter.Type;

export const RegistrationAttachmentFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: RegistrationAttachmentFilterName,
      Values: Schema_Array(FilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }).annotate({ identifier: "RegistrationAttachmentFilter" }),
);

export type RegistrationAttachmentFilter =
  typeof RegistrationAttachmentFilter.Type;

export const RegistrationSectionDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SectionPath: SectionPath,
      DisplayHints: RegistrationSectionDisplayHints,
    }).annotate({ identifier: "RegistrationSectionDefinition" }),
);

export type RegistrationSectionDefinition =
  typeof RegistrationSectionDefinition.Type;

export const RegistrationTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: RegistrationTypeFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "RegistrationTypeFilter" }),
);

export type RegistrationTypeFilter = typeof RegistrationTypeFilter.Type;

export const RegistrationVersionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: RegistrationVersionFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "RegistrationVersionFilter" }),
);

export type RegistrationVersionFilter = typeof RegistrationVersionFilter.Type;

export const RegistrationVersionInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
      RegistrationVersionStatus: RegistrationVersionStatus,
      RegistrationVersionStatusHistory: RegistrationVersionStatusHistory,
      DeniedReasons: Schema_optionalKey(
        Schema_Array(RegistrationDeniedReasonInformation),
      ),
      Feedback: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationVersionInformation" }),
);

export type RegistrationVersionInformation =
  typeof RegistrationVersionInformation.Type;

export const RegistrationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: RegistrationFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "RegistrationFilter" }),
);

export type RegistrationFilter = typeof RegistrationFilter.Type;

export const SenderIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: SenderIdFilterName,
    Values: Schema_Array(FilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "SenderIdFilter" }),
);

export type SenderIdFilter = typeof SenderIdFilter.Type;

export const SpendLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: SpendLimitName,
    EnforcedLimit: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema_isInt()),
    MaxLimit: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      Schema_isInt(),
    ),
    Overridden: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SpendLimit" }),
);

export type SpendLimit = typeof SpendLimit.Type;

export const VerifiedDestinationNumberFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: VerifiedDestinationNumberFilterName,
      Values: Schema_Array(FilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }).annotate({ identifier: "VerifiedDestinationNumberFilter" }),
);

export type VerifiedDestinationNumberFilter =
  typeof VerifiedDestinationNumberFilter.Type;

export const NumberPreferenceItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PreferenceType: Schema_Array(PreferenceType).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    Filter: Schema_Array(NumberFilterValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "NumberPreferenceItem" }),
);

export type NumberPreferenceItem = typeof NumberPreferenceItem.Type;

export const PoolOriginationIdentitiesFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: PoolOriginationIdentitiesFilterName,
      Values: Schema_Array(FilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }).annotate({ identifier: "PoolOriginationIdentitiesFilter" }),
);

export type PoolOriginationIdentitiesFilter =
  typeof PoolOriginationIdentitiesFilter.Type;

export const ProtectConfigurationRuleSetNumberOverrideFilterItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: ProtectConfigurationRuleSetNumberOverrideFilterName,
      Values: Schema_Array(FilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }).annotate({
      identifier: "ProtectConfigurationRuleSetNumberOverrideFilterItem",
    }),
  );

export type ProtectConfigurationRuleSetNumberOverrideFilterItem =
  typeof ProtectConfigurationRuleSetNumberOverrideFilterItem.Type;

export const RegistrationAssociationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: RegistrationAssociationFilterName,
      Values: Schema_Array(FilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }).annotate({ identifier: "RegistrationAssociationFilter" }),
);

export type RegistrationAssociationFilter =
  typeof RegistrationAssociationFilter.Type;

export const ContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ContextValue).check(
    Schema_isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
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
      Schema_isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      Schema_isPropertyNames(
        Schema_Union([
          Schema_Literal("IN_TEMPLATE_ID"),
          Schema_Literal("IN_ENTITY_ID"),
        ]),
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
      Schema_isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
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
  Schema_Struct({
    Channel: RcsFallbackChannel,
    MessageBody: Schema_optionalKey(RcsFallbackMessageBody),
    MediaUrls: Schema_optionalKey(
      Schema_Array(MediaUrlValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    OriginationIdentity: Schema_optionalKey(RcsFallbackOriginationIdentity),
  }).annotate({ identifier: "RcsFallbackConfiguration" }),
);

export type RcsFallbackConfiguration = typeof RcsFallbackConfiguration.Type;

export const MessagingLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RateLimits: Schema_optionalKey(LongMap),
    DailyMessageCaps: Schema_optionalKey(LongMap),
  }).annotate({ identifier: "MessagingLimits" }),
);

export type MessagingLimits = typeof MessagingLimits.Type;

export const CarrierStatusInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CarrierName: Schema_String,
    Status: CarrierStatus,
  }).annotate({ identifier: "CarrierStatusInformation" }),
);

export type CarrierStatusInformation = typeof CarrierStatusInformation.Type;

export const TestingAgentInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: TestingAgentStatus,
    TestingAgentId: Schema_optionalKey(Schema_String),
    RegistrationId: Schema_String,
  }).annotate({ identifier: "TestingAgentInformation" }),
);

export type TestingAgentInformation = typeof TestingAgentInformation.Type;

export const RegistrationFieldDisplayHints = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Title: Schema_String,
      ShortDescription: Schema_String,
      LongDescription: Schema_optionalKey(Schema_String),
      DocumentationTitle: Schema_optionalKey(Schema_String),
      DocumentationLink: Schema_optionalKey(Schema_String),
      SelectOptionDescriptions: Schema_optionalKey(
        Schema_Array(SelectOptionDescription),
      ),
      TextValidationDescription: Schema_optionalKey(Schema_String),
      ExampleTextValue: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RegistrationFieldDisplayHints" }),
);

export type RegistrationFieldDisplayHints =
  typeof RegistrationFieldDisplayHints.Type;

export const SupportedAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_String,
    IsoCountryCode: Schema_optionalKey(IsoCountryCode),
    AssociationBehavior: RegistrationAssociationBehavior,
    DisassociationBehavior: RegistrationDisassociationBehavior,
  }).annotate({ identifier: "SupportedAssociation" }),
);

export type SupportedAssociation = typeof SupportedAssociation.Type;

export const ProtectConfigurationCountryRuleSetInformation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectStatus: ProtectStatus,
    }).annotate({
      identifier: "ProtectConfigurationCountryRuleSetInformation",
    }),
  );

export type ProtectConfigurationCountryRuleSetInformation =
  typeof ProtectConfigurationCountryRuleSetInformation.Type;

export const TemplateVariableMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: TemplateVariableType,
    Required: Schema_Boolean.annotate({ default: false }),
    Description: Schema_optionalKey(Schema_String),
    MaxLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MinValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DefaultValue: Schema_optionalKey(Schema_String),
    Pattern: Schema_optionalKey(Schema_String),
    Sample: Schema_optionalKey(Schema_String),
    Source: Schema_optionalKey(TemplateVariableSource),
  }).annotate({ identifier: "TemplateVariableMetadata" }),
);

export type TemplateVariableMetadata = typeof TemplateVariableMetadata.Type;

export const RcsTextMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: RcsTextBody,
  }).annotate({ identifier: "RcsTextMessage" }),
);

export type RcsTextMessage = typeof RcsTextMessage.Type;

export const RcsFileMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileUrl: RcsMediaUrl,
    ThumbnailUrl: Schema_optionalKey(RcsMediaUrl),
  }).annotate({ identifier: "RcsFileMessage" }),
);

export type RcsFileMessage = typeof RcsFileMessage.Type;

export const RcsCardMedia = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileUrl: RcsMediaUrl,
    ThumbnailUrl: Schema_optionalKey(RcsMediaUrl),
    Height: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
  }).annotate({ identifier: "RcsCardMedia" }),
);

export type RcsCardMedia = typeof RcsCardMedia.Type;

export const RcsCarouselCardMedia = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileUrl: RcsMediaUrl,
    ThumbnailUrl: Schema_optionalKey(RcsMediaUrl),
    Height: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
  }).annotate({ identifier: "RcsCarouselCardMedia" }),
);

export type RcsCarouselCardMedia = typeof RcsCarouselCardMedia.Type;

export const RcsReplyAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
  }).annotate({ identifier: "RcsReplyAction" }),
);

export type RcsReplyAction = typeof RcsReplyAction.Type;

export const RcsDialPhoneAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
    PhoneNumber: PhoneNumber,
  }).annotate({ identifier: "RcsDialPhoneAction" }),
);

export type RcsDialPhoneAction = typeof RcsDialPhoneAction.Type;

export const RcsRequestLocationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
  }).annotate({ identifier: "RcsRequestLocationAction" }),
);

export type RcsRequestLocationAction = typeof RcsRequestLocationAction.Type;

export const RcsOpenUrlAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
    Url: RcsOpenUrlValue,
    Application: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
    WebviewViewMode: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
  }).annotate({ identifier: "RcsOpenUrlAction" }),
);

export type RcsOpenUrlAction = typeof RcsOpenUrlAction.Type;

export const RcsShowLocationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: RcsSuggestedActionText,
    PostbackData: RcsPostbackData,
    Latitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-90).annotate({
        expected: "a value greater than or equal to -90",
      }),
      Schema_isLessThanOrEqualTo(90).annotate({
        expected: "a value less than or equal to 90",
      }),
    ),
    Longitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-180).annotate({
        expected: "a value greater than or equal to -180",
      }),
      Schema_isLessThanOrEqualTo(180).annotate({
        expected: "a value less than or equal to 180",
      }),
    ),
    Label: Schema_optionalKey(RcsLocationLabel),
  }).annotate({ identifier: "RcsShowLocationAction" }),
);

export type RcsShowLocationAction = typeof RcsShowLocationAction.Type;

export const RcsCreateCalendarEventAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Text: RcsSuggestedActionText,
      PostbackData: RcsPostbackData,
      Title: RcsCalendarEventTitle,
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Description: Schema_optionalKey(RcsCalendarEventDescription),
    }).annotate({ identifier: "RcsCreateCalendarEventAction" }),
);

export type RcsCreateCalendarEventAction =
  typeof RcsCreateCalendarEventAction.Type;

export const FieldCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DependsOnFieldPath: FieldPath,
    Operator: ConditionOperator,
    Values: Schema_optionalKey(
      Schema_Array(ConditionValue).check(Schema_isMaxLength(20)),
    ),
  }).annotate({ identifier: "FieldCondition" }),
);

export type FieldCondition = typeof FieldCondition.Type;

export const DescribeProtectConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectConfigurations: Schema_optionalKey(
        Schema_Array(ProtectConfigurationInformation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeProtectConfigurationsResult =
  typeof DescribeProtectConfigurationsResult.Type;

export const ListNotifyCountriesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotifyCountries: Schema_optionalKey(
      Schema_Array(NotifyCountryInformation).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(300),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListNotifyCountriesResult = typeof ListNotifyCountriesResult.Type;

export const DescribeNotifyConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotifyConfigurations: Schema_optionalKey(
        Schema_Array(NotifyConfigurationInformation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeNotifyConfigurationsResult =
  typeof DescribeNotifyConfigurationsResult.Type;

export const DescribeOptOutListsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptOutLists: Schema_optionalKey(Schema_Array(OptOutListInformation)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeOptOutListsResult = typeof DescribeOptOutListsResult.Type;

export const DescribePoolsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Pools: Schema_optionalKey(Schema_Array(PoolInformation)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribePoolsResult = typeof DescribePoolsResult.Type;

export const DescribeRegistrationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Registrations: Schema_Array(RegistrationInformation),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeRegistrationsResult =
  typeof DescribeRegistrationsResult.Type;

export const DescribeOptedOutNumbersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptOutListArn: Schema_optionalKey(Schema_String),
      OptOutListName: Schema_optionalKey(OptOutListName),
      OptedOutNumbers: Schema_optionalKey(
        Schema_Array(OptedOutNumberInformation),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeOptedOutNumbersResult =
  typeof DescribeOptedOutNumbersResult.Type;

export const ListPoolOriginationIdentitiesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PoolArn: Schema_optionalKey(Schema_String),
      PoolId: Schema_optionalKey(Schema_String),
      OriginationIdentities: Schema_optionalKey(
        Schema_Array(OriginationIdentityMetadata),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListPoolOriginationIdentitiesResult =
  typeof ListPoolOriginationIdentitiesResult.Type;

export const ListRegistrationAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      RegistrationType: RegistrationType,
      RegistrationAssociations: Schema_Array(RegistrationAssociationMetadata),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListRegistrationAssociationsResult =
  typeof ListRegistrationAssociationsResult.Type;

export const DescribeVerifiedDestinationNumbersResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VerifiedDestinationNumbers: Schema_Array(
        VerifiedDestinationNumberInformation,
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeVerifiedDestinationNumbersResult =
  typeof DescribeVerifiedDestinationNumbersResult.Type;

export const DescribeKeywordsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OriginationIdentityArn: Schema_optionalKey(Schema_String),
    OriginationIdentity: Schema_optionalKey(Schema_String),
    Keywords: Schema_optionalKey(Schema_Array(KeywordInformation)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeKeywordsResult = typeof DescribeKeywordsResult.Type;

export const ListProtectConfigurationRuleSetNumberOverridesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
      RuleSetNumberOverrides: Schema_optionalKey(
        Schema_Array(ProtectConfigurationRuleSetNumberOverride).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListProtectConfigurationRuleSetNumberOverridesResult =
  typeof ListProtectConfigurationRuleSetNumberOverridesResult.Type;

export const DescribeRegistrationAttachmentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationAttachments: Schema_Array(RegistrationAttachmentsInformation),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationAttachmentsResult =
  typeof DescribeRegistrationAttachmentsResult.Type;

export const DescribeRegistrationFieldValuesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      VersionNumber: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
      RegistrationFieldValues: Schema_Array(RegistrationFieldValueInformation),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationFieldValuesResult =
  typeof DescribeRegistrationFieldValuesResult.Type;

export const CreateConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: ConfigurationSetName,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      ClientToken: Schema_optionalKey(ClientToken),
    }),
);

export type CreateConfigurationSetRequest =
  typeof CreateConfigurationSetRequest.Type;

export const CreateConfigurationSetResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetArn: Schema_optionalKey(Schema_String),
      ConfigurationSetName: Schema_optionalKey(ConfigurationSetName),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      CreatedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateConfigurationSetResult =
  typeof CreateConfigurationSetResult.Type;

export const CreateNotifyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DisplayName: NotifyConfigurationDisplayName,
      UseCase: NotifyConfigurationUseCase,
      DefaultTemplateId: Schema_optionalKey(NotifyTemplateId),
      PoolId: Schema_optionalKey(PoolIdOrArn),
      EnabledCountries: Schema_optionalKey(
        Schema_Array(IsoCountryCode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(300),
        ),
      ),
      EnabledChannels: Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
      DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
      ClientToken: Schema_optionalKey(ClientToken),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreateNotifyConfigurationRequest =
  typeof CreateNotifyConfigurationRequest.Type;

export const CreateNotifyConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotifyConfigurationArn: NotifyConfigurationArn,
      NotifyConfigurationId: NotifyConfigurationId,
      DisplayName: NotifyConfigurationDisplayName,
      UseCase: NotifyConfigurationUseCase,
      DefaultTemplateId: Schema_optionalKey(NotifyTemplateId),
      PoolId: Schema_optionalKey(Schema_String),
      EnabledCountries: Schema_optionalKey(
        Schema_Array(IsoCountryCode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(300),
        ),
      ),
      EnabledChannels: Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
      Tier: NotifyConfigurationTier,
      TierUpgradeStatus: TierUpgradeStatus,
      Status: NotifyConfigurationStatus,
      RejectionReason: Schema_optionalKey(Schema_String),
      DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type CreateNotifyConfigurationResult =
  typeof CreateNotifyConfigurationResult.Type;

export const CreateOptOutListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptOutListName: OptOutListName,
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreateOptOutListRequest = typeof CreateOptOutListRequest.Type;

export const CreateOptOutListResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptOutListArn: Schema_optionalKey(Schema_String),
    OptOutListName: Schema_optionalKey(OptOutListName),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreateOptOutListResult = typeof CreateOptOutListResult.Type;

export const CreatePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OriginationIdentity: PhoneOrSenderIdOrArn,
    IsoCountryCode: Schema_optionalKey(IsoCountryCode),
    MessageType: MessageType,
    DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreatePoolRequest = typeof CreatePoolRequest.Type;

export const CreatePoolResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolArn: Schema_optionalKey(Schema_String),
    PoolId: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(PoolStatus),
    MessageType: Schema_optionalKey(MessageType),
    TwoWayEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: Schema_optionalKey(OptOutListName),
    SharedRoutesEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreatePoolResult = typeof CreatePoolResult.Type;

export const CreateProtectConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(ClientToken),
      DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreateProtectConfigurationRequest =
  typeof CreateProtectConfigurationRequest.Type;

export const CreateProtectConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectConfigurationArn: ProtectConfigurationArn,
      ProtectConfigurationId: ProtectConfigurationId,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      AccountDefault: Schema_Boolean.annotate({ default: false }),
      DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreateProtectConfigurationResult =
  typeof CreateProtectConfigurationResult.Type;

export const CreateRcsAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
    OptOutListName: Schema_optionalKey(OptOutListNameOrArn),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreateRcsAgentRequest = typeof CreateRcsAgentRequest.Type;

export const CreateRcsAgentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RcsAgentArn: Schema_String,
    RcsAgentId: Schema_String,
    Status: RcsAgentStatus,
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: Schema_optionalKey(OptOutListName),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayMediaS3BucketName: Schema_optionalKey(TwoWayMediaS3BucketName),
    TwoWayMediaS3KeyPrefix: Schema_optionalKey(TwoWayMediaS3KeyPrefix),
    TwoWayMediaS3Role: Schema_optionalKey(IamRoleArn),
    TwoWayRcsEventsEnabled: Schema_optionalKey(
      Schema_Array(RcsEventType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
  }),
);

export type CreateRcsAgentResult = typeof CreateRcsAgentResult.Type;

export const CreateRegistrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistrationType: RegistrationType,
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreateRegistrationRequest = typeof CreateRegistrationRequest.Type;

export const CreateRegistrationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistrationArn: Schema_String,
    RegistrationId: Schema_String,
    RegistrationType: RegistrationType,
    RegistrationStatus: RegistrationStatus,
    CurrentVersionNumber: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
    AdditionalAttributes: Schema_optionalKey(StringMap),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type CreateRegistrationResult = typeof CreateRegistrationResult.Type;

export const CreateRegistrationAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentBody: Schema_optionalKey(AttachmentBody),
      AttachmentUrl: Schema_optionalKey(AttachmentUrl),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      ClientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type CreateRegistrationAttachmentRequest =
  typeof CreateRegistrationAttachmentRequest.Type;

export const CreateRegistrationAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationAttachmentArn: Schema_String,
      RegistrationAttachmentId: Schema_String,
      AttachmentStatus: AttachmentStatus,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateRegistrationAttachmentResult =
  typeof CreateRegistrationAttachmentResult.Type;

export const CreateVerifiedDestinationNumberRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationPhoneNumber: PhoneNumber,
      RcsAgentId: Schema_optionalKey(RcsAgentIdOrArn),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      ClientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type CreateVerifiedDestinationNumberRequest =
  typeof CreateVerifiedDestinationNumberRequest.Type;

export const CreateVerifiedDestinationNumberResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VerifiedDestinationNumberArn: Schema_String,
      VerifiedDestinationNumberId: Schema_String,
      DestinationPhoneNumber: PhoneNumber,
      Status: VerificationStatus,
      RcsAgentId: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateVerifiedDestinationNumberResult =
  typeof CreateVerifiedDestinationNumberResult.Type;

export const ListTagsForResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(AmazonResourceName),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
  }),
);

export type ListTagsForResourceResult = typeof ListTagsForResourceResult.Type;

export const RequestPhoneNumberResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberArn: Schema_optionalKey(Schema_String),
    PhoneNumberId: Schema_optionalKey(Schema_String),
    PhoneNumber: Schema_optionalKey(PhoneNumber),
    Status: Schema_optionalKey(NumberStatus),
    IsoCountryCode: Schema_optionalKey(IsoCountryCode),
    MessageType: Schema_optionalKey(MessageType),
    NumberCapabilities: Schema_optionalKey(
      Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    NumberType: Schema_optionalKey(RequestableNumberType),
    MonthlyLeasingPrice: Schema_optionalKey(Schema_String),
    TwoWayEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OptOutListName: Schema_optionalKey(OptOutListName),
    InternationalSendingEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    PoolId: Schema_optionalKey(Schema_String),
    RegistrationId: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type RequestPhoneNumberResult = typeof RequestPhoneNumberResult.Type;

export const RequestSenderIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: Schema_optionalKey(
      Schema_Array(MessageType).check(Schema_isMaxLength(2)),
    ),
    DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type RequestSenderIdRequest = typeof RequestSenderIdRequest.Type;

export const RequestSenderIdResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderIdArn: Schema_String,
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: Schema_Array(MessageType).check(Schema_isMaxLength(2)),
    MonthlyLeasingPrice: Schema_String,
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    Registered: Schema_Boolean.annotate({ default: false }),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
  }),
);

export type RequestSenderIdResult = typeof RequestSenderIdResult.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateEventDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
      EventDestinationName: EventDestinationName,
      MatchingEventTypes: Schema_Array(EventType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(52),
      ),
      CloudWatchLogsDestination: Schema_optionalKey(CloudWatchLogsDestination),
      KinesisFirehoseDestination: Schema_optionalKey(
        KinesisFirehoseDestination,
      ),
      SnsDestination: Schema_optionalKey(SnsDestination),
      ClientToken: Schema_optionalKey(ClientToken),
    }),
);

export type CreateEventDestinationRequest =
  typeof CreateEventDestinationRequest.Type;

export const UpdateEventDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: ConfigurationSetNameOrArn,
      EventDestinationName: EventDestinationName,
      Enabled: Schema_optionalKey(Schema_Boolean),
      MatchingEventTypes: Schema_optionalKey(
        Schema_Array(EventType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(52),
        ),
      ),
      CloudWatchLogsDestination: Schema_optionalKey(CloudWatchLogsDestination),
      KinesisFirehoseDestination: Schema_optionalKey(
        KinesisFirehoseDestination,
      ),
      SnsDestination: Schema_optionalKey(SnsDestination),
    }),
);

export type UpdateEventDestinationRequest =
  typeof UpdateEventDestinationRequest.Type;

export const EventDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventDestinationName: EventDestinationName,
    Enabled: Schema_Boolean,
    MatchingEventTypes: Schema_Array(EventType).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(52),
    ),
    CloudWatchLogsDestination: Schema_optionalKey(CloudWatchLogsDestination),
    KinesisFirehoseDestination: Schema_optionalKey(KinesisFirehoseDestination),
    SnsDestination: Schema_optionalKey(SnsDestination),
  }).annotate({ identifier: "EventDestination" }),
);

export type EventDestination = typeof EventDestination.Type;

export const DescribeAccountAttributesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountAttributes: Schema_optionalKey(Schema_Array(AccountAttribute)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeAccountAttributesResult =
  typeof DescribeAccountAttributesResult.Type;

export const DescribeAccountLimitsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountLimits: Schema_optionalKey(Schema_Array(AccountLimit)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeAccountLimitsResult =
  typeof DescribeAccountLimitsResult.Type;

export const DescribeConfigurationSetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetNames: Schema_optionalKey(
        Schema_Array(ConfigurationSetNameOrArn).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(ConfigurationSetFilter).check(Schema_isMaxLength(20)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeConfigurationSetsRequest =
  typeof DescribeConfigurationSetsRequest.Type;

export const DescribeKeywordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OriginationIdentity: PhoneOrPoolIdOrArn,
    Keywords: Schema_optionalKey(
      Schema_Array(Keyword).check(Schema_isMaxLength(5)),
    ),
    Filters: Schema_optionalKey(
      Schema_Array(KeywordFilter).check(Schema_isMaxLength(20)),
    ),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeKeywordsRequest = typeof DescribeKeywordsRequest.Type;

export const DescribeNotifyConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotifyConfigurationIds: Schema_optionalKey(
        Schema_Array(NotifyConfigurationIdOrArn).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(NotifyConfigurationFilter).check(Schema_isMaxLength(20)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      TemplateIds: Schema_optionalKey(
        Schema_Array(NotifyTemplateId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(NotifyTemplateFilter).check(Schema_isMaxLength(20)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      OptOutListName: OptOutListNameOrArn,
      OptedOutNumbers: Schema_optionalKey(
        Schema_Array(PhoneNumber).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(OptedOutFilter).check(Schema_isMaxLength(20)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      PhoneNumberIds: Schema_optionalKey(
        Schema_Array(PhoneNumberIdOrArn).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(PhoneNumberFilter).check(Schema_isMaxLength(20)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      Owner: Schema_optionalKey(Owner),
    }),
);

export type DescribePhoneNumbersRequest =
  typeof DescribePhoneNumbersRequest.Type;

export const DescribePoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolIds: Schema_optionalKey(
      Schema_Array(PoolIdOrArn).check(Schema_isMaxLength(5)),
    ),
    Filters: Schema_optionalKey(
      Schema_Array(PoolFilter).check(Schema_isMaxLength(20)),
    ),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Owner: Schema_optionalKey(Owner),
  }),
);

export type DescribePoolsRequest = typeof DescribePoolsRequest.Type;

export const DescribeProtectConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectConfigurationIds: Schema_optionalKey(
        Schema_Array(ProtectConfigurationIdOrArn).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(ProtectConfigurationFilter).check(Schema_isMaxLength(20)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      RcsAgentId: RcsAgentIdOrArn,
      IsoCountryCodes: Schema_optionalKey(
        Schema_Array(IsoCountryCode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(300),
        ),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(CountryLaunchStatusFilter).check(Schema_isMaxLength(20)),
      ),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeRcsAgentCountryLaunchStatusRequest =
  typeof DescribeRcsAgentCountryLaunchStatusRequest.Type;

export const DescribeRcsAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RcsAgentIds: Schema_optionalKey(
      Schema_Array(RcsAgentIdOrArn).check(Schema_isMaxLength(5)),
    ),
    Owner: Schema_optionalKey(Owner),
    Filters: Schema_optionalKey(
      Schema_Array(RcsAgentFilter).check(Schema_isMaxLength(20)),
    ),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeRcsAgentsRequest = typeof DescribeRcsAgentsRequest.Type;

export const DescribeRegistrationAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationAttachmentIds: Schema_optionalKey(
        Schema_Array(RegistrationIdOrArn).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(RegistrationAttachmentFilter).check(
          Schema_isMaxLength(20),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      RegistrationType: RegistrationType,
      RegistrationSectionDefinitions: Schema_Array(
        RegistrationSectionDefinition,
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationSectionDefinitionsResult =
  typeof DescribeRegistrationSectionDefinitionsResult.Type;

export const DescribeRegistrationTypeDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationTypes: Schema_optionalKey(
        Schema_Array(RegistrationType).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(RegistrationTypeFilter).check(Schema_isMaxLength(20)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      RegistrationId: RegistrationIdOrArn,
      VersionNumbers: Schema_optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(RegistrationVersionFilter).check(Schema_isMaxLength(20)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      RegistrationArn: Schema_String,
      RegistrationId: Schema_String,
      RegistrationVersions: Schema_Array(RegistrationVersionInformation),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationVersionsResult =
  typeof DescribeRegistrationVersionsResult.Type;

export const DescribeRegistrationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RegistrationIds: Schema_optionalKey(
        Schema_Array(RegistrationIdOrArn).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(RegistrationFilter).check(Schema_isMaxLength(20)),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeRegistrationsRequest =
  typeof DescribeRegistrationsRequest.Type;

export const DescribeSenderIdsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderIds: Schema_optionalKey(
      Schema_Array(SenderIdAndCountry).check(Schema_isMaxLength(5)),
    ),
    Filters: Schema_optionalKey(
      Schema_Array(SenderIdFilter).check(Schema_isMaxLength(20)),
    ),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Owner: Schema_optionalKey(Owner),
  }),
);

export type DescribeSenderIdsRequest = typeof DescribeSenderIdsRequest.Type;

export const DescribeSpendLimitsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SpendLimits: Schema_optionalKey(Schema_Array(SpendLimit)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeSpendLimitsResult = typeof DescribeSpendLimitsResult.Type;

export const DescribeVerifiedDestinationNumbersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VerifiedDestinationNumberIds: Schema_optionalKey(
        Schema_Array(VerifiedDestinationNumberIdOrArn).check(
          Schema_isMaxLength(5),
        ),
      ),
      DestinationPhoneNumbers: Schema_optionalKey(
        Schema_Array(PhoneNumber).check(Schema_isMaxLength(5)),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(VerifiedDestinationNumberFilter).check(
          Schema_isMaxLength(20),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      IsoCountryCode: IsoCountryCode,
      NumberCapabilities: Schema_Array(NumberCapability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
      NumberType: SearchableNumberType,
      RegistrationId: Schema_optionalKey(RegistrationIdOrArn),
      NumberPreference: Schema_optionalKey(
        Schema_Array(NumberPreferenceItem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }),
  );

export type ListAvailablePhoneNumbersRequest =
  typeof ListAvailablePhoneNumbersRequest.Type;

export const RequestPhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsoCountryCode: IsoCountryCode,
    MessageType: MessageType,
    NumberCapabilities: Schema_Array(NumberCapability).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4),
    ),
    NumberType: RequestableNumberType,
    OptOutListName: Schema_optionalKey(OptOutListNameOrArn),
    PoolId: Schema_optionalKey(PoolIdOrArn),
    RegistrationId: Schema_optionalKey(RegistrationIdOrArn),
    NumberPreference: Schema_optionalKey(
      Schema_Array(NumberPreferenceItem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    InternationalSendingEnabled: Schema_optionalKey(Schema_Boolean),
    DeletionProtectionEnabled: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type RequestPhoneNumberRequest = typeof RequestPhoneNumberRequest.Type;

export const ListPoolOriginationIdentitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PoolId: PoolIdOrArn,
      Filters: Schema_optionalKey(
        Schema_Array(PoolOriginationIdentitiesFilter).check(
          Schema_isMaxLength(20),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      ProtectConfigurationId: ProtectConfigurationIdOrArn,
      Filters: Schema_optionalKey(
        Schema_Array(ProtectConfigurationRuleSetNumberOverrideFilterItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      RegistrationId: RegistrationIdOrArn,
      Filters: Schema_optionalKey(
        Schema_Array(RegistrationAssociationFilter).check(
          Schema_isMaxLength(20),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListRegistrationAssociationsRequest =
  typeof ListRegistrationAssociationsRequest.Type;

export const SendMediaMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationPhoneNumber: PhoneNumber,
    OriginationIdentity: MediaMessageOriginationIdentity,
    MessageBody: Schema_optionalKey(TextMessageBody),
    MediaUrls: Schema_optionalKey(
      Schema_Array(MediaUrlValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    ConfigurationSetName: Schema_optionalKey(ConfigurationSetNameOrArn),
    MaxPrice: Schema_optionalKey(MaxPrice),
    TimeToLive: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(259200).annotate({
          expected: "a value less than or equal to 259200",
        }),
      ),
    ),
    Context: Schema_optionalKey(ContextMap),
    DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    ProtectConfigurationId: Schema_optionalKey(ProtectConfigurationIdOrArn),
    MessageFeedbackEnabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type SendMediaMessageRequest = typeof SendMediaMessageRequest.Type;

export const SendVoiceMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationPhoneNumber: PhoneNumber,
    OriginationIdentity: VoiceMessageOriginationIdentity,
    MessageBody: Schema_optionalKey(VoiceMessageBody),
    MessageBodyTextType: Schema_optionalKey(VoiceMessageBodyTextType),
    VoiceId: Schema_optionalKey(VoiceId),
    ConfigurationSetName: Schema_optionalKey(ConfigurationSetNameOrArn),
    MaxPricePerMinute: Schema_optionalKey(MaxPrice),
    TimeToLive: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(259200).annotate({
          expected: "a value less than or equal to 259200",
        }),
      ),
    ),
    Context: Schema_optionalKey(ContextMap),
    DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    ProtectConfigurationId: Schema_optionalKey(ProtectConfigurationIdOrArn),
    MessageFeedbackEnabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type SendVoiceMessageRequest = typeof SendVoiceMessageRequest.Type;

export const SendDestinationNumberVerificationCodeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VerifiedDestinationNumberId: VerifiedDestinationNumberIdOrArn,
      VerificationChannel: VerificationChannel,
      LanguageCode: Schema_optionalKey(LanguageCode),
      OriginationIdentity: Schema_optionalKey(
        VerificationMessageOriginationIdentity,
      ),
      ConfigurationSetName: Schema_optionalKey(ConfigurationSetNameOrArn),
      Context: Schema_optionalKey(ContextMap),
      DestinationCountryParameters: Schema_optionalKey(
        DestinationCountryParameters,
      ),
    }),
  );

export type SendDestinationNumberVerificationCodeRequest =
  typeof SendDestinationNumberVerificationCodeRequest.Type;

export const SendTextMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationPhoneNumber: PhoneNumber,
    OriginationIdentity: Schema_optionalKey(TextMessageOriginationIdentity),
    MessageBody: Schema_optionalKey(TextMessageBody),
    MessageType: Schema_optionalKey(MessageType),
    Keyword: Schema_optionalKey(Keyword),
    ConfigurationSetName: Schema_optionalKey(ConfigurationSetNameOrArn),
    MaxPrice: Schema_optionalKey(MaxPrice),
    TimeToLive: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(259200).annotate({
          expected: "a value less than or equal to 259200",
        }),
      ),
    ),
    Context: Schema_optionalKey(ContextMap),
    DestinationCountryParameters: Schema_optionalKey(
      DestinationCountryParameters,
    ),
    DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    ProtectConfigurationId: Schema_optionalKey(ProtectConfigurationIdOrArn),
    MessageFeedbackEnabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type SendTextMessageRequest = typeof SendTextMessageRequest.Type;

export const SendNotifyTextMessageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotifyConfigurationId: NotifyConfigurationIdOrArn,
      DestinationPhoneNumber: PhoneNumber,
      TemplateId: Schema_optionalKey(NotifyTemplateId),
      TemplateVariables: TemplateVariableSubstitutionMap,
      TimeToLive: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(259200).annotate({
            expected: "a value less than or equal to 259200",
          }),
        ),
      ),
      Context: Schema_optionalKey(ContextMap),
      ConfigurationSetName: Schema_optionalKey(ConfigurationSetNameOrArn),
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
      MessageFeedbackEnabled: Schema_optionalKey(Schema_Boolean),
    }),
);

export type SendNotifyTextMessageRequest =
  typeof SendNotifyTextMessageRequest.Type;

export const SendNotifyVoiceMessageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotifyConfigurationId: NotifyConfigurationIdOrArn,
      DestinationPhoneNumber: PhoneNumber,
      TemplateId: Schema_optionalKey(NotifyTemplateId),
      TemplateVariables: TemplateVariableSubstitutionMap,
      VoiceId: Schema_optionalKey(VoiceId),
      TimeToLive: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(259200).annotate({
            expected: "a value less than or equal to 259200",
          }),
        ),
      ),
      Context: Schema_optionalKey(ContextMap),
      ConfigurationSetName: Schema_optionalKey(ConfigurationSetNameOrArn),
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
      MessageFeedbackEnabled: Schema_optionalKey(Schema_Boolean),
    }),
);

export type SendNotifyVoiceMessageRequest =
  typeof SendNotifyVoiceMessageRequest.Type;

export const PhoneNumberInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberArn: Schema_String,
    PhoneNumberId: Schema_optionalKey(Schema_String),
    PhoneNumber: PhoneNumber,
    Status: NumberStatus,
    IsoCountryCode: IsoCountryCode,
    MessageType: MessageType,
    NumberCapabilities: Schema_Array(NumberCapability).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4),
    ),
    NumberType: NumberType,
    MonthlyLeasingPrice: Schema_String,
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: OptOutListName,
    InternationalSendingEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    PoolId: Schema_optionalKey(Schema_String),
    RegistrationId: Schema_optionalKey(Schema_String),
    MessagingLimits: Schema_optionalKey(MessagingLimits),
    PricingTier: Schema_optionalKey(Schema_String),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "PhoneNumberInformation" }),
);

export type PhoneNumberInformation = typeof PhoneNumberInformation.Type;

export const SenderIdInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderIdArn: Schema_String,
    SenderId: SenderId,
    IsoCountryCode: IsoCountryCode,
    MessageTypes: Schema_Array(MessageType).check(Schema_isMaxLength(2)),
    MonthlyLeasingPrice: Schema_String,
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    Registered: Schema_Boolean.annotate({ default: false }),
    RegistrationId: Schema_optionalKey(Schema_String),
    MessagingLimits: Schema_optionalKey(MessagingLimits),
    PricingTier: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SenderIdInformation" }),
);

export type SenderIdInformation = typeof SenderIdInformation.Type;

export const CountryLaunchStatusInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IsoCountryCode: IsoCountryCode,
      Status: CountryLaunchStatus,
      RcsPlatformId: Schema_optionalKey(Schema_String),
      RegistrationId: Schema_String,
      CarrierStatus: Schema_Array(CarrierStatusInformation),
    }).annotate({ identifier: "CountryLaunchStatusInformation" }),
);

export type CountryLaunchStatusInformation =
  typeof CountryLaunchStatusInformation.Type;

export const RcsAgentInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RcsAgentArn: Schema_String,
    RcsAgentId: Schema_String,
    Status: RcsAgentStatus,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletionProtectionEnabled: Schema_Boolean.annotate({ default: false }),
    OptOutListName: Schema_optionalKey(OptOutListName),
    SelfManagedOptOutsEnabled: Schema_Boolean.annotate({ default: false }),
    TwoWayChannelArn: Schema_optionalKey(TwoWayChannelArn),
    TwoWayChannelRole: Schema_optionalKey(IamRoleArn),
    TwoWayEnabled: Schema_Boolean.annotate({ default: false }),
    PoolId: Schema_optionalKey(Schema_String),
    TwoWayMediaS3BucketName: Schema_optionalKey(TwoWayMediaS3BucketName),
    TwoWayMediaS3KeyPrefix: Schema_optionalKey(TwoWayMediaS3KeyPrefix),
    TwoWayMediaS3Role: Schema_optionalKey(IamRoleArn),
    TwoWayRcsEventsEnabled: Schema_optionalKey(
      Schema_Array(RcsEventType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    TestingAgent: Schema_optionalKey(TestingAgentInformation),
    MessagingLimits: Schema_optionalKey(MessagingLimits),
  }).annotate({ identifier: "RcsAgentInformation" }),
);

export type RcsAgentInformation = typeof RcsAgentInformation.Type;

export const RegistrationTypeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegistrationType: RegistrationType,
    SupportedAssociations: Schema_optionalKey(
      Schema_Array(SupportedAssociation),
    ),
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
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(300).annotate({
        expected: "a value with at most 300 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(2),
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
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TemplateVariablesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TemplateVariablesMap = typeof TemplateVariablesMap.Type;

export const RcsSuggestedAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Reply: RcsReplyAction,
      }).annotate({ title: "Reply" }),
      Schema_Struct({
        OpenUrl: RcsOpenUrlAction,
      }).annotate({ title: "OpenUrl" }),
      Schema_Struct({
        DialPhone: RcsDialPhoneAction,
      }).annotate({ title: "DialPhone" }),
      Schema_Struct({
        ShowLocation: RcsShowLocationAction,
      }).annotate({ title: "ShowLocation" }),
      Schema_Struct({
        RequestLocation: RcsRequestLocationAction,
      }).annotate({ title: "RequestLocation" }),
      Schema_Struct({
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
  Schema_Struct({
    Conditions: Schema_Array(FieldCondition).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    RuleBehavior: ConditionalFieldBehavior,
    ConditionalValidation: Schema_optionalKey(ConditionalValidation),
  }).annotate({ identifier: "ConditionalRule" }),
);

export type ConditionalRule = typeof ConditionalRule.Type;

export const CreateEventDestinationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetArn: Schema_optionalKey(Schema_String),
      ConfigurationSetName: Schema_optionalKey(ConfigurationSetName),
      EventDestination: Schema_optionalKey(EventDestination),
    }),
);

export type CreateEventDestinationResult =
  typeof CreateEventDestinationResult.Type;

export const DeleteConfigurationSetResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetArn: Schema_optionalKey(Schema_String),
      ConfigurationSetName: Schema_optionalKey(ConfigurationSetName),
      EventDestinations: Schema_optionalKey(Schema_Array(EventDestination)),
      DefaultMessageType: Schema_optionalKey(MessageType),
      DefaultSenderId: Schema_optionalKey(SenderId),
      DefaultMessageFeedbackEnabled: Schema_optionalKey(Schema_Boolean),
      CreatedTimestamp: Schema_optionalKey(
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
    Schema_Struct({
      ConfigurationSetArn: Schema_String,
      ConfigurationSetName: ConfigurationSetName,
      EventDestinations: Schema_Array(EventDestination),
      DefaultMessageType: Schema_optionalKey(MessageType),
      DefaultSenderId: Schema_optionalKey(SenderId),
      DefaultMessageFeedbackEnabled: Schema_optionalKey(Schema_Boolean),
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ProtectConfigurationId: Schema_optionalKey(ProtectConfigurationIdOrArn),
    }).annotate({ identifier: "ConfigurationSetInformation" }),
);

export type ConfigurationSetInformation =
  typeof ConfigurationSetInformation.Type;

export const DescribePhoneNumbersResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumbers: Schema_optionalKey(Schema_Array(PhoneNumberInformation)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribePhoneNumbersResult = typeof DescribePhoneNumbersResult.Type;

export const DescribeSenderIdsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SenderIds: Schema_optionalKey(Schema_Array(SenderIdInformation)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeSenderIdsResult = typeof DescribeSenderIdsResult.Type;

export const DescribeRcsAgentCountryLaunchStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RcsAgentId: Schema_String,
      RcsAgentArn: Schema_String,
      CountryLaunchStatus: Schema_optionalKey(
        Schema_Array(CountryLaunchStatusInformation),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeRcsAgentCountryLaunchStatusResult =
  typeof DescribeRcsAgentCountryLaunchStatusResult.Type;

export const DescribeRcsAgentsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RcsAgents: Schema_optionalKey(Schema_Array(RcsAgentInformation)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeRcsAgentsResult = typeof DescribeRcsAgentsResult.Type;

export const DescribeRegistrationTypeDefinitionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegistrationTypeDefinitions: Schema_Array(RegistrationTypeDefinition),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationTypeDefinitionsResult =
  typeof DescribeRegistrationTypeDefinitionsResult.Type;

export const GetProtectConfigurationCountryRuleSetResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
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
  Schema_Struct({
    TemplateId: NotifyTemplateId,
    Version: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    TemplateType: NotifyTemplateType,
    Channels: Schema_Array(NumberCapability).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4),
    ),
    TierAccess: Schema_optionalKey(
      Schema_Array(NotifyConfigurationTier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    ),
    Status: Schema_optionalKey(NotifyTemplateStatus),
    SupportedCountries: Schema_optionalKey(
      Schema_Array(IsoCountryCode).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(300),
      ),
    ),
    LanguageCode: Schema_optionalKey(NotifyLanguageCode),
    Content: Schema_optionalKey(TemplateContent),
    Variables: Schema_optionalKey(TemplateVariablesMap),
    SupportedVoiceIds: Schema_optionalKey(
      Schema_Array(VoiceId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(60),
      ),
    ),
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "NotifyTemplateInformation" }),
);

export type NotifyTemplateInformation = typeof NotifyTemplateInformation.Type;

export const RcsCardContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_optionalKey(RcsCardTitle),
    Description: Schema_optionalKey(RcsCardDescription),
    Media: Schema_optionalKey(RcsCardMedia),
    Suggestions: Schema_optionalKey(
      Schema_Array(RcsSuggestedAction).check(Schema_isMaxLength(4)),
    ),
  }).annotate({ identifier: "RcsCardContent" }),
);

export type RcsCardContent = typeof RcsCardContent.Type;

export const RcsCarouselCardContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_optionalKey(RcsCardTitle),
    Description: Schema_optionalKey(RcsCardDescription),
    Media: Schema_optionalKey(RcsCarouselCardMedia),
    Suggestions: Schema_optionalKey(
      Schema_Array(RcsSuggestedAction).check(Schema_isMaxLength(4)),
    ),
  }).annotate({ identifier: "RcsCarouselCardContent" }),
);

export type RcsCarouselCardContent = typeof RcsCarouselCardContent.Type;

export const ConditionalBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rules: Schema_Array(ConditionalRule).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
    DefaultBehavior: ConditionalFieldBehavior,
  }).annotate({ identifier: "ConditionalBehavior" }),
);

export type ConditionalBehavior = typeof ConditionalBehavior.Type;

export const DescribeConfigurationSetsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSets: Schema_optionalKey(
        Schema_Array(ConfigurationSetInformation),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeConfigurationSetsResult =
  typeof DescribeConfigurationSetsResult.Type;

export const DescribeNotifyTemplatesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotifyTemplates: Schema_optionalKey(
        Schema_Array(NotifyTemplateInformation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeNotifyTemplatesResult =
  typeof DescribeNotifyTemplatesResult.Type;

export const RcsStandaloneCard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CardOrientation: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_34,
    ),
    ThumbnailImageAlignment: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_34,
      ),
    ),
    CardContent: RcsCardContent,
  }).annotate({ identifier: "RcsStandaloneCard" }),
);

export type RcsStandaloneCard = typeof RcsStandaloneCard.Type;

export const RcsCarousel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CardWidth: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_34,
    ),
    CardContents: Schema_Array(RcsCarouselCardContent).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "RcsCarousel" }),
);

export type RcsCarousel = typeof RcsCarousel.Type;

export const RegistrationFieldDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SectionPath: SectionPath,
      FieldPath: FieldPath,
      FieldType: FieldType,
      FieldRequirement: FieldRequirement,
      SelectValidation: Schema_optionalKey(SelectValidation),
      TextValidation: Schema_optionalKey(TextValidation),
      DisplayHints: RegistrationFieldDisplayHints,
      ConditionalBehavior: Schema_optionalKey(ConditionalBehavior),
    }).annotate({ identifier: "RegistrationFieldDefinition" }),
);

export type RegistrationFieldDefinition =
  typeof RegistrationFieldDefinition.Type;

export const RcsContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        TextMessage: RcsTextMessage,
      }).annotate({ title: "TextMessage" }),
      Schema_Struct({
        FileMessage: RcsFileMessage,
      }).annotate({ title: "FileMessage" }),
      Schema_Struct({
        RichCard: RcsStandaloneCard,
      }).annotate({ title: "RichCard" }),
      Schema_Struct({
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
    Schema_Struct({
      RegistrationType: RegistrationType,
      RegistrationFieldDefinitions: Schema_Array(RegistrationFieldDefinition),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeRegistrationFieldDefinitionsResult =
  typeof DescribeRegistrationFieldDefinitionsResult.Type;

export const RcsMessageContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Content: RcsContent,
    Suggestions: Schema_optionalKey(
      Schema_Array(RcsSuggestedAction).check(Schema_isMaxLength(11)),
    ),
  }).annotate({ identifier: "RcsMessageContent" }),
);

export type RcsMessageContent = typeof RcsMessageContent.Type;

export const SendRcsMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationPhoneNumber: PhoneNumber,
    OriginationIdentity: RcsMessageOriginationIdentity,
    RcsMessageContent: Schema_optionalKey(RcsMessageContent),
    TimeToLive: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(172800).annotate({
          expected: "a value less than or equal to 172800",
        }),
      ),
    ),
    MessageTrafficType: Schema_optionalKey(RcsMessageTrafficType),
    FallbackConfiguration: Schema_optionalKey(RcsFallbackConfiguration),
    ProtectConfigurationId: Schema_optionalKey(ProtectConfigurationIdOrArn),
    ConfigurationSetName: Schema_optionalKey(ConfigurationSetNameOrArn),
    MaxPrice: Schema_optionalKey(MaxPrice),
    DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Context: Schema_optionalKey(ContextMap),
    MessageFeedbackEnabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type SendRcsMessageRequest = typeof SendRcsMessageRequest.Type;
