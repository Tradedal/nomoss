// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\+?[1-9]\\d{1,14}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-_a-zA-Z0-9]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+@.+\\..+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^[a-zA-Z0-9 ]{2,15}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^8(00|33|44|55|66|77|88)$", "u")),
);

export const AssociatePhoneNumberWithUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: Schema_String,
      UserId: Schema_String,
      E164PhoneNumber: Schema_String.annotate({ format: "password" }).check(
        schemaPattern,
      ),
    }),
  );

export type AssociatePhoneNumberWithUserRequest =
  typeof AssociatePhoneNumberWithUserRequest.Type;

export const BatchDeletePhoneNumberRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumberIds: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    }),
);

export type BatchDeletePhoneNumberRequest =
  typeof BatchDeletePhoneNumberRequest.Type;

export const BatchSuspendUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    UserIdList: Schema_Array(Schema_String.check(schemaPattern_2)).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type BatchSuspendUserRequest = typeof BatchSuspendUserRequest.Type;

export const BatchUnsuspendUserRequest = BatchSuspendUserRequest;

export type BatchUnsuspendUserRequest = typeof BatchUnsuspendUserRequest.Type;

export const CreateAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
  }),
);

export type CreateAccountRequest = typeof CreateAccountRequest.Type;

export const CreateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    DisplayName: Schema_String.annotate({ format: "password" }),
    Domain: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }),
);

export type CreateBotRequest = typeof CreateBotRequest.Type;

export const CreateMeetingDialOutRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MeetingId: Schema_String.check(schemaPattern_3),
      FromPhoneNumber: Schema_String.annotate({ format: "password" }).check(
        schemaPattern,
      ),
      ToPhoneNumber: Schema_String.annotate({ format: "password" }).check(
        schemaPattern,
      ),
      JoinToken: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
    }),
);

export type CreateMeetingDialOutRequest =
  typeof CreateMeetingDialOutRequest.Type;

export const CreateMeetingDialOutResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransactionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type CreateMeetingDialOutResponseContent =
  typeof CreateMeetingDialOutResponseContent.Type;

export const CreateRoomRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    Name: Schema_String.annotate({ format: "password" }),
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateRoomRequest = typeof CreateRoomRequest.Type;

export const DeleteAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteAccountRequest = typeof DeleteAccountRequest.Type;

export const DeleteEventsConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      BotId: Schema_String.check(schemaPattern_2),
    }),
  );

export type DeleteEventsConfigurationRequest =
  typeof DeleteEventsConfigurationRequest.Type;

export const DeletePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_String,
  }),
);

export type DeletePhoneNumberRequest = typeof DeletePhoneNumberRequest.Type;

export const DeleteRoomRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    RoomId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteRoomRequest = typeof DeleteRoomRequest.Type;

export const DeleteRoomMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      RoomId: Schema_String.check(schemaPattern_2),
      MemberId: Schema_String.check(schemaPattern_2),
    }),
);

export type DeleteRoomMembershipRequest =
  typeof DeleteRoomMembershipRequest.Type;

export const DisassociatePhoneNumberFromUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: Schema_String,
      UserId: Schema_String,
    }),
  );

export type DisassociatePhoneNumberFromUserRequest =
  typeof DisassociatePhoneNumberFromUserRequest.Type;

export const DisassociateSigninDelegateGroupsFromAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      GroupNames: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    }),
  );

export type DisassociateSigninDelegateGroupsFromAccountRequest =
  typeof DisassociateSigninDelegateGroupsFromAccountRequest.Type;

export const GetAccountRequest = DeleteAccountRequest;

export type GetAccountRequest = typeof GetAccountRequest.Type;

export const GetAccountSettingsRequest = DeleteAccountRequest;

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequest.Type;

export const GetBotRequest = DeleteEventsConfigurationRequest;

export type GetBotRequest = typeof GetBotRequest.Type;

export const GetEventsConfigurationRequest = DeleteEventsConfigurationRequest;

export type GetEventsConfigurationRequest =
  typeof GetEventsConfigurationRequest.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const GetPhoneNumberRequest = DeletePhoneNumberRequest;

export type GetPhoneNumberRequest = typeof GetPhoneNumberRequest.Type;

export const GetPhoneNumberOrderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberOrderId: Schema_String.check(schemaPattern_3),
  }),
);

export type GetPhoneNumberOrderRequest = typeof GetPhoneNumberOrderRequest.Type;

export const GetPhoneNumberSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CallingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
        ),
      ),
      CallingNameUpdatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetPhoneNumberSettingsResponseContent =
  typeof GetPhoneNumberSettingsResponseContent.Type;

export const GetRetentionSettingsRequest = DeleteAccountRequest;

export type GetRetentionSettingsRequest =
  typeof GetRetentionSettingsRequest.Type;

export const GetRoomRequest = DeleteRoomRequest;

export type GetRoomRequest = typeof GetRoomRequest.Type;

export const GetUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    UserId: Schema_String.check(schemaPattern_2),
  }),
);

export type GetUserRequest = typeof GetUserRequest.Type;

export const GetUserSettingsRequest = DisassociatePhoneNumberFromUserRequest;

export type GetUserSettingsRequest = typeof GetUserSettingsRequest.Type;

export const ListAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    UserEmail: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_6),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
  }),
);

export type ListAccountsRequest = typeof ListAccountsRequest.Type;

export const ListBotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBotsRequest = typeof ListBotsRequest.Type;

export const ListPhoneNumberOrdersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(99).annotate({
              expected: "a value less than or equal to 99",
            }),
          ),
        ),
      ),
    }),
);

export type ListPhoneNumberOrdersRequest =
  typeof ListPhoneNumberOrdersRequest.Type;

export const ListRoomMembershipsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    RoomId: Schema_String.check(schemaPattern_2),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRoomMembershipsRequest = typeof ListRoomMembershipsRequest.Type;

export const ListRoomsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    MemberId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRoomsRequest = typeof ListRoomsRequest.Type;

export const LogoutUserRequest = GetUserRequest;

export type LogoutUserRequest = typeof LogoutUserRequest.Type;

export const PutEventsConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      BotId: Schema_String.check(schemaPattern_2),
      OutboundEventsHTTPSEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      LambdaFunctionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
);

export type PutEventsConfigurationRequest =
  typeof PutEventsConfigurationRequest.Type;

export const RedactConversationMessageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      ConversationId: Schema_String.check(schemaPattern_2),
      MessageId: Schema_String.check(schemaPattern_2),
    }),
  );

export type RedactConversationMessageRequest =
  typeof RedactConversationMessageRequest.Type;

export const RedactRoomMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    RoomId: Schema_String.check(schemaPattern_2),
    MessageId: Schema_String.check(schemaPattern_2),
  }),
);

export type RedactRoomMessageRequest = typeof RedactRoomMessageRequest.Type;

export const RegenerateSecurityTokenRequest = DeleteEventsConfigurationRequest;

export type RegenerateSecurityTokenRequest =
  typeof RegenerateSecurityTokenRequest.Type;

export const ResetPersonalPINRequest = GetUserRequest;

export type ResetPersonalPINRequest = typeof ResetPersonalPINRequest.Type;

export const RestorePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_String.check(schemaPattern_2),
  }),
);

export type RestorePhoneNumberRequest = typeof RestorePhoneNumberRequest.Type;

export const SearchAvailablePhoneNumbersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      E164PhoneNumbers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(schemaPattern),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SearchAvailablePhoneNumbersResponseContent =
  typeof SearchAvailablePhoneNumbersResponseContent.Type;

export const UpdateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    BotId: Schema_String.check(schemaPattern_2),
    Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateBotRequest = typeof UpdateBotRequest.Type;

export const UpdatePhoneNumberSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CallingName: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
    }),
  );

export type UpdatePhoneNumberSettingsRequest =
  typeof UpdatePhoneNumberSettingsRequest.Type;

export const UpdateRoomRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    RoomId: Schema_String.check(schemaPattern_2),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }),
);

export type UpdateRoomRequest = typeof UpdateRoomRequest.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const SigninDelegateGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "SigninDelegateGroup" }),
);

export type SigninDelegateGroup = typeof SigninDelegateGroup.Type;

export const PhoneNumberProductType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberProductType" }),
);

export type PhoneNumberProductType = typeof PhoneNumberProductType.Type;

export const Room = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoomId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    CreatedBy: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Room" }),
);

export type Room = typeof Room.Type;

export const RoomMembershipRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoomMembershipRole" }),
);

export type RoomMembershipRole = typeof RoomMembershipRole.Type;

export const UserType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserType" }),
);

export type UserType = typeof UserType.Type;

export const AccountSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisableRemoteControl: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    EnableDialOut: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AccountSettings" }),
);

export type AccountSettings = typeof AccountSettings.Type;

export const EventsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BotId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OutboundEventsHTTPSEndpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    LambdaFunctionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "EventsConfiguration" }),
);

export type EventsConfiguration = typeof EventsConfiguration.Type;

export const BusinessCallingSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CdrBucket: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BusinessCallingSettings" }),
);

export type BusinessCallingSettings = typeof BusinessCallingSettings.Type;

export const VoiceConnectorSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CdrBucket: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VoiceConnectorSettings" }),
);

export type VoiceConnectorSettings = typeof VoiceConnectorSettings.Type;

export const PhoneNumberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberStatus" }),
);

export type PhoneNumberStatus = typeof PhoneNumberStatus.Type;

export const PhoneNumberAssociationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberAssociationName" }),
);

export type PhoneNumberAssociationName = typeof PhoneNumberAssociationName.Type;

export const PhoneNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberType" }),
);

export type PhoneNumberType = typeof PhoneNumberType.Type;

export const License = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "License" }),
);

export type License = typeof License.Type;

export const AlexaForBusinessMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsAlexaForBusinessEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    AlexaForBusinessRoomArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "AlexaForBusinessMetadata" }),
);

export type AlexaForBusinessMetadata = typeof AlexaForBusinessMetadata.Type;

export const AccountType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountType" }),
);

export type AccountType = typeof AccountType.Type;

export const AccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountStatus" }),
);

export type AccountStatus = typeof AccountStatus.Type;

export const BotType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotType" }),
);

export type BotType = typeof BotType.Type;

export const PhoneNumberOrderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberOrderStatus" }),
);

export type PhoneNumberOrderStatus = typeof PhoneNumberOrderStatus.Type;

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistrationStatus" }),
);

export type RegistrationStatus = typeof RegistrationStatus.Type;

export const InviteStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InviteStatus" }),
);

export type InviteStatus = typeof InviteStatus.Type;

export const PhoneNumberCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InboundCall: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OutboundCall: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InboundSMS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OutboundSMS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InboundMMS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OutboundMMS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PhoneNumberCapabilities" }),
);

export type PhoneNumberCapabilities = typeof PhoneNumberCapabilities.Type;

export const CallingNameStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CallingNameStatus" }),
);

export type CallingNameStatus = typeof CallingNameStatus.Type;

export const RoomRetentionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetentionDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5475).annotate({
            expected: "a value less than or equal to 5475",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RoomRetentionSettings" }),
);

export type RoomRetentionSettings = typeof RoomRetentionSettings.Type;

export const ConversationRetentionSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RetentionDays: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(5475).annotate({
              expected: "a value less than or equal to 5475",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ConversationRetentionSettings" }),
);

export type ConversationRetentionSettings =
  typeof ConversationRetentionSettings.Type;

export const TelephonySettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InboundCalling: Schema_Boolean,
    OutboundCalling: Schema_Boolean,
    SMS: Schema_Boolean,
  }).annotate({ identifier: "TelephonySettings" }),
);

export type TelephonySettings = typeof TelephonySettings.Type;

export const EmailStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmailStatus" }),
);

export type EmailStatus = typeof EmailStatus.Type;

export const OrderedPhoneNumberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderedPhoneNumberStatus" }),
);

export type OrderedPhoneNumberStatus = typeof OrderedPhoneNumberStatus.Type;

export const MemberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemberType" }),
);

export type MemberType = typeof MemberType.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const ForbiddenException = AccessDeniedException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const NotFoundException = AccessDeniedException;

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceFailureException = AccessDeniedException;

export type ServiceFailureException = typeof ServiceFailureException.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottledClientException = AccessDeniedException;

export type ThrottledClientException = typeof ThrottledClientException.Type;

export const UnauthorizedClientException = AccessDeniedException;

export type UnauthorizedClientException =
  typeof UnauthorizedClientException.Type;

export const ResourceLimitExceededException = AccessDeniedException;

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const UnprocessableEntityException = AccessDeniedException;

export type UnprocessableEntityException =
  typeof UnprocessableEntityException.Type;

export const MemberError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemberId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MemberError" }),
);

export type MemberError = typeof MemberError.Type;

export const PhoneNumberError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PhoneNumberError" }),
);

export type PhoneNumberError = typeof PhoneNumberError.Type;

export const UserError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UserError" }),
);

export type UserError = typeof UserError.Type;

export const AssociateSigninDelegateGroupsWithAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      SigninDelegateGroups: Schema_Array(SigninDelegateGroup),
    }),
  );

export type AssociateSigninDelegateGroupsWithAccountRequest =
  typeof AssociateSigninDelegateGroupsWithAccountRequest.Type;

export const CreatePhoneNumberOrderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProductType: PhoneNumberProductType,
      E164PhoneNumbers: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    }),
);

export type CreatePhoneNumberOrderRequest =
  typeof CreatePhoneNumberOrderRequest.Type;

export const ListSupportedPhoneNumberCountriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductType: PhoneNumberProductType,
    }),
  );

export type ListSupportedPhoneNumberCountriesRequest =
  typeof ListSupportedPhoneNumberCountriesRequest.Type;

export const UpdatePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_String,
    ProductType: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberProductType),
    ),
    CallingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
      ),
    ),
  }),
);

export type UpdatePhoneNumberRequest = typeof UpdatePhoneNumberRequest.Type;

export const UpdatePhoneNumberRequestItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumberId: Schema_String.check(schemaPattern_2),
      ProductType: Schema_optionalKey(
        optionalRestJsonMember(PhoneNumberProductType),
      ),
      CallingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
        ),
      ),
    }).annotate({ identifier: "UpdatePhoneNumberRequestItem" }),
);

export type UpdatePhoneNumberRequestItem =
  typeof UpdatePhoneNumberRequestItem.Type;

export const CreateRoomResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Room: Schema_optionalKey(optionalRestJsonMember(Room)),
  }),
);

export type CreateRoomResponseContent = typeof CreateRoomResponseContent.Type;

export const GetRoomResponseContent = CreateRoomResponseContent;

export type GetRoomResponseContent = typeof GetRoomResponseContent.Type;

export const ListRoomsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rooms: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Room))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRoomsResponseContent = typeof ListRoomsResponseContent.Type;

export const UpdateRoomResponseContent = CreateRoomResponseContent;

export type UpdateRoomResponseContent = typeof UpdateRoomResponseContent.Type;

export const CreateRoomMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      RoomId: Schema_String.check(schemaPattern_2),
      MemberId: Schema_String.check(schemaPattern_2),
      Role: Schema_optionalKey(optionalRestJsonMember(RoomMembershipRole)),
    }),
);

export type CreateRoomMembershipRequest =
  typeof CreateRoomMembershipRequest.Type;

export const UpdateRoomMembershipRequest = CreateRoomMembershipRequest;

export type UpdateRoomMembershipRequest =
  typeof UpdateRoomMembershipRequest.Type;

export const MembershipItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemberId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    Role: Schema_optionalKey(optionalRestJsonMember(RoomMembershipRole)),
  }).annotate({ identifier: "MembershipItem" }),
);

export type MembershipItem = typeof MembershipItem.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    Username: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Email: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_6),
      ),
    ),
    UserType: Schema_optionalKey(optionalRestJsonMember(UserType)),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const InviteUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    UserEmailList: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_6),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    UserType: Schema_optionalKey(optionalRestJsonMember(UserType)),
  }),
);

export type InviteUsersRequest = typeof InviteUsersRequest.Type;

export const ListUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    UserEmail: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_6),
      ),
    ),
    UserType: Schema_optionalKey(optionalRestJsonMember(UserType)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const GetAccountSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountSettings: Schema_optionalKey(
        optionalRestJsonMember(AccountSettings),
      ),
    }),
  );

export type GetAccountSettingsResponseContent =
  typeof GetAccountSettingsResponseContent.Type;

export const UpdateAccountSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      AccountSettings: AccountSettings,
    }),
);

export type UpdateAccountSettingsRequest =
  typeof UpdateAccountSettingsRequest.Type;

export const GetEventsConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EventsConfiguration),
      ),
    }),
  );

export type GetEventsConfigurationResponseContent =
  typeof GetEventsConfigurationResponseContent.Type;

export const PutEventsConfigurationResponseContent =
  GetEventsConfigurationResponseContent;

export type PutEventsConfigurationResponseContent =
  typeof PutEventsConfigurationResponseContent.Type;

export const GetGlobalSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BusinessCalling: Schema_optionalKey(
        optionalRestJsonMember(BusinessCallingSettings),
      ),
      VoiceConnector: Schema_optionalKey(
        optionalRestJsonMember(VoiceConnectorSettings),
      ),
    }),
  );

export type GetGlobalSettingsResponseContent =
  typeof GetGlobalSettingsResponseContent.Type;

export const UpdateGlobalSettingsRequest = GetGlobalSettingsResponseContent;

export type UpdateGlobalSettingsRequest =
  typeof UpdateGlobalSettingsRequest.Type;

export const ListPhoneNumbersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(PhoneNumberStatus)),
    ProductType: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberProductType),
    ),
    FilterName: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberAssociationName),
    ),
    FilterValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPhoneNumbersRequest = typeof ListPhoneNumbersRequest.Type;

export const PhoneNumberAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberAssociationName),
    ),
    AssociatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PhoneNumberAssociation" }),
);

export type PhoneNumberAssociation = typeof PhoneNumberAssociation.Type;

export const SearchAvailablePhoneNumbersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AreaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      City: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Country: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TollFreePrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(3),
            schemaPattern_9,
          ),
        ),
      ),
      PhoneNumberType: Schema_optionalKey(
        optionalRestJsonMember(PhoneNumberType),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SearchAvailablePhoneNumbersRequest =
  typeof SearchAvailablePhoneNumbersRequest.Type;

export const PhoneNumberCountry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CountryCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    SupportedPhoneNumberTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PhoneNumberType)),
    ),
  }).annotate({ identifier: "PhoneNumberCountry" }),
);

export type PhoneNumberCountry = typeof PhoneNumberCountry.Type;

export const UpdateAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    DefaultLicense: Schema_optionalKey(optionalRestJsonMember(License)),
  }),
);

export type UpdateAccountRequest = typeof UpdateAccountRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    UserId: Schema_String.check(schemaPattern_2),
    LicenseType: Schema_optionalKey(optionalRestJsonMember(License)),
    UserType: Schema_optionalKey(optionalRestJsonMember(UserType)),
    AlexaForBusinessMetadata: Schema_optionalKey(
      optionalRestJsonMember(AlexaForBusinessMetadata),
    ),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const UpdateUserRequestItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_String.check(schemaPattern_2),
    LicenseType: Schema_optionalKey(optionalRestJsonMember(License)),
    UserType: Schema_optionalKey(optionalRestJsonMember(UserType)),
    AlexaForBusinessMetadata: Schema_optionalKey(
      optionalRestJsonMember(AlexaForBusinessMetadata),
    ),
  }).annotate({ identifier: "UpdateUserRequestItem" }),
);

export type UpdateUserRequestItem = typeof UpdateUserRequestItem.Type;

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String,
    AccountId: Schema_String,
    Name: Schema_String,
    AccountType: Schema_optionalKey(optionalRestJsonMember(AccountType)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    DefaultLicense: Schema_optionalKey(optionalRestJsonMember(License)),
    SupportedLicenses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(License)),
    ),
    AccountStatus: Schema_optionalKey(optionalRestJsonMember(AccountStatus)),
    SigninDelegateGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SigninDelegateGroup)),
    ),
  }).annotate({ identifier: "Account" }),
);

export type Account = typeof Account.Type;

export const Bot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BotId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UserId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    BotType: Schema_optionalKey(optionalRestJsonMember(BotType)),
    Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    BotEmail: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    SecurityToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Bot" }),
);

export type Bot = typeof Bot.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_String,
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PrimaryEmail: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_6),
      ),
    ),
    PrimaryProvisionedNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    LicenseType: Schema_optionalKey(optionalRestJsonMember(License)),
    UserType: Schema_optionalKey(optionalRestJsonMember(UserType)),
    UserRegistrationStatus: Schema_optionalKey(
      optionalRestJsonMember(RegistrationStatus),
    ),
    UserInvitationStatus: Schema_optionalKey(
      optionalRestJsonMember(InviteStatus),
    ),
    RegisteredOn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    InvitedOn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    AlexaForBusinessMetadata: Schema_optionalKey(
      optionalRestJsonMember(AlexaForBusinessMetadata),
    ),
    PersonalPIN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const RetentionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoomRetentionSettings: Schema_optionalKey(
      optionalRestJsonMember(RoomRetentionSettings),
    ),
    ConversationRetentionSettings: Schema_optionalKey(
      optionalRestJsonMember(ConversationRetentionSettings),
    ),
  }).annotate({ identifier: "RetentionSettings" }),
);

export type RetentionSettings = typeof RetentionSettings.Type;

export const UserSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Telephony: TelephonySettings,
  }).annotate({ identifier: "UserSettings" }),
);

export type UserSettings = typeof UserSettings.Type;

export const Invite = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InviteId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(InviteStatus)),
    EmailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_6),
      ),
    ),
    EmailStatus: Schema_optionalKey(optionalRestJsonMember(EmailStatus)),
  }).annotate({ identifier: "Invite" }),
);

export type Invite = typeof Invite.Type;

export const OrderedPhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    E164PhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(OrderedPhoneNumberStatus),
    ),
  }).annotate({ identifier: "OrderedPhoneNumber" }),
);

export type OrderedPhoneNumber = typeof OrderedPhoneNumber.Type;

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemberId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    MemberType: Schema_optionalKey(optionalRestJsonMember(MemberType)),
    Email: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    FullName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "Member" }),
);

export type Member = typeof Member.Type;

export const BatchCreateRoomMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MemberError)),
      ),
    }),
  );

export type BatchCreateRoomMembershipResponseContent =
  typeof BatchCreateRoomMembershipResponseContent.Type;

export const BatchDeletePhoneNumberResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberErrors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberError)),
      ),
    }),
  );

export type BatchDeletePhoneNumberResponseContent =
  typeof BatchDeletePhoneNumberResponseContent.Type;

export const BatchUpdatePhoneNumberResponseContent =
  BatchDeletePhoneNumberResponseContent;

export type BatchUpdatePhoneNumberResponseContent =
  typeof BatchUpdatePhoneNumberResponseContent.Type;

export const BatchSuspendUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UserErrors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserError)),
      ),
    }),
);

export type BatchSuspendUserResponseContent =
  typeof BatchSuspendUserResponseContent.Type;

export const BatchUnsuspendUserResponseContent =
  BatchSuspendUserResponseContent;

export type BatchUnsuspendUserResponseContent =
  typeof BatchUnsuspendUserResponseContent.Type;

export const BatchUpdateUserResponseContent = BatchSuspendUserResponseContent;

export type BatchUpdateUserResponseContent =
  typeof BatchUpdateUserResponseContent.Type;

export const BatchUpdatePhoneNumberRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdatePhoneNumberRequestItems: Schema_Array(UpdatePhoneNumberRequestItem),
    }),
);

export type BatchUpdatePhoneNumberRequest =
  typeof BatchUpdatePhoneNumberRequest.Type;

export const BatchCreateRoomMembershipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      RoomId: Schema_String.check(schemaPattern_2),
      MembershipItemList: Schema_Array(MembershipItem).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type BatchCreateRoomMembershipRequest =
  typeof BatchCreateRoomMembershipRequest.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    E164PhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern),
      ),
    ),
    Country: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(PhoneNumberType)),
    ProductType: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberProductType),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(PhoneNumberStatus)),
    Capabilities: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberCapabilities),
    ),
    Associations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PhoneNumberAssociation)),
    ),
    CallingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
      ),
    ),
    CallingNameStatus: Schema_optionalKey(
      optionalRestJsonMember(CallingNameStatus),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    DeletionTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PhoneNumber" }),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const ListSupportedPhoneNumberCountriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberCountries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberCountry)),
      ),
    }),
  );

export type ListSupportedPhoneNumberCountriesResponseContent =
  typeof ListSupportedPhoneNumberCountriesResponseContent.Type;

export const BatchUpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(schemaPattern_2),
    UpdateUserRequestItems: Schema_Array(UpdateUserRequestItem).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(20),
    ),
  }),
);

export type BatchUpdateUserRequest = typeof BatchUpdateUserRequest.Type;

export const CreateAccountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Account: Schema_optionalKey(optionalRestJsonMember(Account)),
    }),
);

export type CreateAccountResponseContent =
  typeof CreateAccountResponseContent.Type;

export const GetAccountResponseContent = CreateAccountResponseContent;

export type GetAccountResponseContent = typeof GetAccountResponseContent.Type;

export const ListAccountsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Accounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Account)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAccountsResponseContent =
  typeof ListAccountsResponseContent.Type;

export const UpdateAccountResponseContent = CreateAccountResponseContent;

export type UpdateAccountResponseContent =
  typeof UpdateAccountResponseContent.Type;

export const CreateBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bot: Schema_optionalKey(optionalRestJsonMember(Bot)),
  }),
);

export type CreateBotResponseContent = typeof CreateBotResponseContent.Type;

export const GetBotResponseContent = CreateBotResponseContent;

export type GetBotResponseContent = typeof GetBotResponseContent.Type;

export const ListBotsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bots: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Bot))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBotsResponseContent = typeof ListBotsResponseContent.Type;

export const RegenerateSecurityTokenResponseContent = CreateBotResponseContent;

export type RegenerateSecurityTokenResponseContent =
  typeof RegenerateSecurityTokenResponseContent.Type;

export const UpdateBotResponseContent = CreateBotResponseContent;

export type UpdateBotResponseContent = typeof UpdateBotResponseContent.Type;

export const CreateUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    User: Schema_optionalKey(optionalRestJsonMember(User)),
  }),
);

export type CreateUserResponseContent = typeof CreateUserResponseContent.Type;

export const GetUserResponseContent = CreateUserResponseContent;

export type GetUserResponseContent = typeof GetUserResponseContent.Type;

export const ListUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Users: Schema_optionalKey(optionalRestJsonMember(Schema_Array(User))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListUsersResponseContent = typeof ListUsersResponseContent.Type;

export const ResetPersonalPINResponseContent = CreateUserResponseContent;

export type ResetPersonalPINResponseContent =
  typeof ResetPersonalPINResponseContent.Type;

export const UpdateUserResponseContent = CreateUserResponseContent;

export type UpdateUserResponseContent = typeof UpdateUserResponseContent.Type;

export const GetRetentionSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RetentionSettings: Schema_optionalKey(
        optionalRestJsonMember(RetentionSettings),
      ),
      InitiateDeletionTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetRetentionSettingsResponseContent =
  typeof GetRetentionSettingsResponseContent.Type;

export const PutRetentionSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountId: Schema_String.check(schemaPattern_2),
      RetentionSettings: RetentionSettings,
    }),
);

export type PutRetentionSettingsRequest =
  typeof PutRetentionSettingsRequest.Type;

export const PutRetentionSettingsResponseContent =
  GetRetentionSettingsResponseContent;

export type PutRetentionSettingsResponseContent =
  typeof PutRetentionSettingsResponseContent.Type;

export const GetUserSettingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UserSettings: Schema_optionalKey(optionalRestJsonMember(UserSettings)),
    }),
);

export type GetUserSettingsResponseContent =
  typeof GetUserSettingsResponseContent.Type;

export const UpdateUserSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String,
    UserId: Schema_String,
    UserSettings: UserSettings,
  }),
);

export type UpdateUserSettingsRequest = typeof UpdateUserSettingsRequest.Type;

export const InviteUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Invites: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Invite))),
  }),
);

export type InviteUsersResponseContent = typeof InviteUsersResponseContent.Type;

export const PhoneNumberOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberOrderId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    ProductType: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberProductType),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(PhoneNumberOrderStatus)),
    OrderedPhoneNumbers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(OrderedPhoneNumber)),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PhoneNumberOrder" }),
);

export type PhoneNumberOrder = typeof PhoneNumberOrder.Type;

export const RoomMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoomId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    Member: Schema_optionalKey(optionalRestJsonMember(Member)),
    Role: Schema_optionalKey(optionalRestJsonMember(RoomMembershipRole)),
    InvitedBy: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "RoomMembership" }),
);

export type RoomMembership = typeof RoomMembership.Type;

export const GetPhoneNumberResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumber: Schema_optionalKey(optionalRestJsonMember(PhoneNumber)),
    }),
);

export type GetPhoneNumberResponseContent =
  typeof GetPhoneNumberResponseContent.Type;

export const ListPhoneNumbersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumbers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumber)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPhoneNumbersResponseContent =
  typeof ListPhoneNumbersResponseContent.Type;

export const RestorePhoneNumberResponseContent = GetPhoneNumberResponseContent;

export type RestorePhoneNumberResponseContent =
  typeof RestorePhoneNumberResponseContent.Type;

export const UpdatePhoneNumberResponseContent = GetPhoneNumberResponseContent;

export type UpdatePhoneNumberResponseContent =
  typeof UpdatePhoneNumberResponseContent.Type;

export const CreatePhoneNumberOrderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberOrder: Schema_optionalKey(
        optionalRestJsonMember(PhoneNumberOrder),
      ),
    }),
  );

export type CreatePhoneNumberOrderResponseContent =
  typeof CreatePhoneNumberOrderResponseContent.Type;

export const GetPhoneNumberOrderResponseContent =
  CreatePhoneNumberOrderResponseContent;

export type GetPhoneNumberOrderResponseContent =
  typeof GetPhoneNumberOrderResponseContent.Type;

export const ListPhoneNumberOrdersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberOrders: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberOrder)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPhoneNumberOrdersResponseContent =
  typeof ListPhoneNumberOrdersResponseContent.Type;

export const CreateRoomMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoomMembership: Schema_optionalKey(
        optionalRestJsonMember(RoomMembership),
      ),
    }),
  );

export type CreateRoomMembershipResponseContent =
  typeof CreateRoomMembershipResponseContent.Type;

export const ListRoomMembershipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoomMemberships: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RoomMembership)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRoomMembershipsResponseContent =
  typeof ListRoomMembershipsResponseContent.Type;

export const UpdateRoomMembershipResponseContent =
  CreateRoomMembershipResponseContent;

export type UpdateRoomMembershipResponseContent =
  typeof UpdateRoomMembershipResponseContent.Type;
