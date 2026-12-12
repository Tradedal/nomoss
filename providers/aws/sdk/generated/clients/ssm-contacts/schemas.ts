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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):ssm-contacts:[-\\w+=\\/,.@]*:[0-9]+:([\\w+=\\/,.@:-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[.\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9_\\-]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.\\-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\\\\\/a-zA-Z0-9_+=\\-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-\\s\\.]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[:a-zA-Z0-9_\\-\\s\\.\\\\/]*$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-fA-Z0-9]{8,11}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}){1}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\\\a-zA-Z0-9_@#%*+=:?.\\/!\\s-]*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*$", "u"),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    QuotaCode: Schema_optionalKey(Schema_String),
    ServiceCode: Schema_optionalKey(Schema_String),
    RetryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    RetryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const DataEncryptionException = AccessDeniedException;

export type DataEncryptionException = typeof DataEncryptionException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      ResourceId: Schema_optionalKey(Schema_String),
      ResourceType: Schema_optionalKey(Schema_String),
      QuotaCode: Schema_String,
      ServiceCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const SsmContactsArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "SsmContactsArn" }),
  ),
);

export type SsmContactsArn = typeof SsmContactsArn.Type;

export const AcceptType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("DELIVERED"), Schema_Literal("READ")]).annotate({
    identifier: "AcceptType",
  }),
);

export type AcceptType = typeof AcceptType.Type;

export const ReceiptInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "ReceiptInfo" }),
  ),
);

export type ReceiptInfo = typeof ReceiptInfo.Type;

export const AcceptCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(10),
    schemaPattern_3.annotate({ identifier: "AcceptCode" }),
  ),
);

export type AcceptCode = typeof AcceptCode.Type;

export const AcceptCodeValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IGNORE"), Schema_Literal("ENFORCE")]).annotate({
    identifier: "AcceptCodeValidation",
  }),
);

export type AcceptCodeValidation = typeof AcceptCodeValidation.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UNKNOWN_OPERATION"),
    Schema_Literal("CANNOT_PARSE"),
    Schema_Literal("FIELD_VALIDATION_FAILED"),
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

export const ActivationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(10),
    schemaPattern_3.annotate({ identifier: "ActivationCode" }),
  ),
);

export type ActivationCode = typeof ActivationCode.Type;

export const ContactAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "ContactAlias" }),
  ),
);

export type ContactAlias = typeof ContactAlias.Type;

export const ContactName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "ContactName" }),
  ),
);

export type ContactName = typeof ContactName.Type;

export const ContactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PERSONAL"),
    Schema_Literal("ESCALATION"),
    Schema_Literal("ONCALL_SCHEDULE"),
  ]).annotate({ identifier: "ContactType" }),
);

export type ContactType = typeof ContactType.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const ChannelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "ChannelName" }),
  ),
);

export type ChannelName = typeof ChannelName.Type;

export const ChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SMS"),
    Schema_Literal("VOICE"),
    Schema_Literal("EMAIL"),
  ]).annotate({ identifier: "ChannelType" }),
);

export type ChannelType = typeof ChannelType.Type;

export const RotationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_7.annotate({ identifier: "RotationName" }),
  ),
);

export type RotationName = typeof RotationName.Type;

export const TimeZoneId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "TimeZoneId" }),
  ),
);

export type TimeZoneId = typeof TimeZoneId.Type;

export const Uuid = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(39),
    schemaPattern_9.annotate({ identifier: "Uuid" }),
  ),
);

export type Uuid = typeof Uuid.Type;

export const Sender = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_10.annotate({ identifier: "Sender" }),
  ),
);

export type Sender = typeof Sender.Type;

export const Subject = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "Subject" }),
  ),
);

export type Subject = typeof Subject.Type;

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern_2.annotate({ identifier: "Content" }),
  ),
);

export type Content = typeof Content.Type;

export const PublicSubject = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "PublicSubject" }),
  ),
);

export type PublicSubject = typeof PublicSubject.Type;

export const PublicContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern_2.annotate({ identifier: "PublicContent" }),
  ),
);

export type PublicContent = typeof PublicContent.Type;

export const IncidentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "IncidentId" }),
  ),
);

export type IncidentId = typeof IncidentId.Type;

export const ActivationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVATED"),
    Schema_Literal("NOT_ACTIVATED"),
  ]).annotate({ identifier: "ActivationStatus" }),
);

export type ActivationStatus = typeof ActivationStatus.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(395000),
    schemaPattern_11.annotate({ identifier: "Policy" }),
  ),
);

export type Policy = typeof Policy.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_11.annotate({ identifier: "Member" }),
  ),
);

export type Member = typeof Member.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const StopReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "StopReason" }),
  ),
);

export type StopReason = typeof StopReason.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SimpleAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(320).annotate({ identifier: "SimpleAddress" }),
  ),
);

export type SimpleAddress = typeof SimpleAddress.Type;

export const HandOffTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HourOfDay: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    MinuteOfHour: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
  }).annotate({ identifier: "HandOffTime" }),
);

export type HandOffTime = typeof HandOffTime.Type;

export const ReceiptType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DELIVERED"),
    Schema_Literal("ERROR"),
    Schema_Literal("READ"),
    Schema_Literal("SENT"),
    Schema_Literal("STOP"),
  ]).annotate({ identifier: "ReceiptType" }),
);

export type ReceiptType = typeof ReceiptType.Type;

export const ShiftType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGULAR"),
    Schema_Literal("OVERRIDDEN"),
  ]).annotate({ identifier: "ShiftType" }),
);

export type ShiftType = typeof ShiftType.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MON"),
    Schema_Literal("TUE"),
    Schema_Literal("WED"),
    Schema_Literal("THU"),
    Schema_Literal("FRI"),
    Schema_Literal("SAT"),
    Schema_Literal("SUN"),
  ]).annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const CreateContactResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactArn: SsmContactsArn,
  }),
);

export type CreateContactResult = typeof CreateContactResult.Type;

export const CreateContactChannelResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactChannelArn: SsmContactsArn,
  }),
);

export type CreateContactChannelResult = typeof CreateContactChannelResult.Type;

export const CreateRotationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RotationArn: SsmContactsArn,
  }),
);

export type CreateRotationResult = typeof CreateRotationResult.Type;

export const DeactivateContactChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContactChannelId: SsmContactsArn,
    }),
);

export type DeactivateContactChannelRequest =
  typeof DeactivateContactChannelRequest.Type;

export const DeleteContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: SsmContactsArn,
  }),
);

export type DeleteContactRequest = typeof DeleteContactRequest.Type;

export const DeleteContactChannelRequest = DeactivateContactChannelRequest;

export type DeleteContactChannelRequest =
  typeof DeleteContactChannelRequest.Type;

export const DeleteRotationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RotationId: SsmContactsArn,
  }),
);

export type DeleteRotationRequest = typeof DeleteRotationRequest.Type;

export const DescribeEngagementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngagementId: SsmContactsArn,
  }),
);

export type DescribeEngagementRequest = typeof DescribeEngagementRequest.Type;

export const DescribePageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageId: SsmContactsArn,
  }),
);

export type DescribePageRequest = typeof DescribePageRequest.Type;

export const GetContactRequest = DeleteContactRequest;

export type GetContactRequest = typeof GetContactRequest.Type;

export const GetContactChannelRequest = DeactivateContactChannelRequest;

export type GetContactChannelRequest = typeof GetContactChannelRequest.Type;

export const GetContactPolicyRequest = CreateContactResult;

export type GetContactPolicyRequest = typeof GetContactPolicyRequest.Type;

export const GetRotationRequest = DeleteRotationRequest;

export type GetRotationRequest = typeof GetRotationRequest.Type;

export const SendActivationCodeRequest = DeactivateContactChannelRequest;

export type SendActivationCodeRequest = typeof SendActivationCodeRequest.Type;

export const StartEngagementResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngagementArn: SsmContactsArn,
  }),
);

export type StartEngagementResult = typeof StartEngagementResult.Type;

export const DependentEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RelationType: Schema_String,
    DependentResourceIds: Schema_Array(SsmContactsArn).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
    ),
  }).annotate({ identifier: "DependentEntity" }),
);

export type DependentEntity = typeof DependentEntity.Type;

export const ShiftDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OverriddenContactIds: Schema_Array(SsmContactsArn).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
    ),
  }).annotate({ identifier: "ShiftDetails" }),
);

export type ShiftDetails = typeof ShiftDetails.Type;

export const ChannelTargetInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactChannelId: SsmContactsArn,
    RetryIntervalInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
  }).annotate({ identifier: "ChannelTargetInfo" }),
);

export type ChannelTargetInfo = typeof ChannelTargetInfo.Type;

export const ContactTargetInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: Schema_optionalKey(SsmContactsArn),
    IsEssential: Schema_Boolean,
  }).annotate({ identifier: "ContactTargetInfo" }),
);

export type ContactTargetInfo = typeof ContactTargetInfo.Type;

export const AcceptPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageId: SsmContactsArn,
    ContactChannelId: Schema_optionalKey(SsmContactsArn),
    AcceptType: AcceptType,
    Note: Schema_optionalKey(ReceiptInfo),
    AcceptCode: AcceptCode,
    AcceptCodeValidation: Schema_optionalKey(AcceptCodeValidation),
  }),
);

export type AcceptPageRequest = typeof AcceptPageRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: Schema_optionalKey(ValidationExceptionReason),
    Fields: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ActivateContactChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContactChannelId: SsmContactsArn,
      ActivationCode: ActivationCode,
    }),
);

export type ActivateContactChannelRequest =
  typeof ActivateContactChannelRequest.Type;

export const Contact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactArn: SsmContactsArn,
    Alias: ContactAlias,
    DisplayName: Schema_optionalKey(ContactName),
    Type: ContactType,
  }).annotate({ identifier: "Contact" }),
);

export type Contact = typeof Contact.Type;

export const ResolutionContact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactArn: SsmContactsArn,
    Type: ContactType,
    StageIndex: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ResolutionContact" }),
);

export type ResolutionContact = typeof ResolutionContact.Type;

export const CreateRotationOverrideRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RotationId: SsmContactsArn,
      NewContactIds: Schema_Array(SsmContactsArn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(30),
      ),
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      IdempotencyToken: Schema_optionalKey(IdempotencyToken),
    }),
);

export type CreateRotationOverrideRequest =
  typeof CreateRotationOverrideRequest.Type;

export const CreateRotationOverrideResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RotationOverrideId: Uuid,
    }),
);

export type CreateRotationOverrideResult =
  typeof CreateRotationOverrideResult.Type;

export const DeleteRotationOverrideRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RotationId: SsmContactsArn,
      RotationOverrideId: Uuid,
    }),
);

export type DeleteRotationOverrideRequest =
  typeof DeleteRotationOverrideRequest.Type;

export const GetRotationOverrideRequest = DeleteRotationOverrideRequest;

export type GetRotationOverrideRequest = typeof GetRotationOverrideRequest.Type;

export const GetRotationOverrideResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RotationOverrideId: Schema_optionalKey(Uuid),
    RotationArn: Schema_optionalKey(SsmContactsArn),
    NewContactIds: Schema_optionalKey(
      Schema_Array(SsmContactsArn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetRotationOverrideResult = typeof GetRotationOverrideResult.Type;

export const RotationOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RotationOverrideId: Uuid,
    NewContactIds: Schema_Array(SsmContactsArn).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
    ),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CreateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RotationOverride" }),
);

export type RotationOverride = typeof RotationOverride.Type;

export const DescribeEngagementResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactArn: SsmContactsArn,
    EngagementArn: SsmContactsArn,
    Sender: Sender,
    Subject: Subject,
    Content: Content,
    PublicSubject: Schema_optionalKey(PublicSubject),
    PublicContent: Schema_optionalKey(PublicContent),
    IncidentId: Schema_optionalKey(IncidentId),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StopTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribeEngagementResult = typeof DescribeEngagementResult.Type;

export const DescribePageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageArn: SsmContactsArn,
    EngagementArn: SsmContactsArn,
    ContactArn: SsmContactsArn,
    Sender: Sender,
    Subject: Subject,
    Content: Content,
    PublicSubject: Schema_optionalKey(PublicSubject),
    PublicContent: Schema_optionalKey(PublicContent),
    IncidentId: Schema_optionalKey(IncidentId),
    SentTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReadTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeliveryTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribePageResult = typeof DescribePageResult.Type;

export const StartEngagementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: SsmContactsArn,
    Sender: Sender,
    Subject: Subject,
    Content: Content,
    PublicSubject: Schema_optionalKey(PublicSubject),
    PublicContent: Schema_optionalKey(PublicContent),
    IncidentId: Schema_optionalKey(IncidentId),
    IdempotencyToken: Schema_optionalKey(IdempotencyToken),
  }),
);

export type StartEngagementRequest = typeof StartEngagementRequest.Type;

export const Engagement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngagementArn: SsmContactsArn,
    ContactArn: SsmContactsArn,
    Sender: Sender,
    IncidentId: Schema_optionalKey(IncidentId),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StopTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Engagement" }),
);

export type Engagement = typeof Engagement.Type;

export const Page = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageArn: SsmContactsArn,
    EngagementArn: SsmContactsArn,
    ContactArn: SsmContactsArn,
    Sender: Sender,
    IncidentId: Schema_optionalKey(IncidentId),
    SentTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeliveryTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReadTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Page" }),
);

export type Page = typeof Page.Type;

export const GetContactPolicyResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactArn: Schema_optionalKey(SsmContactsArn),
    Policy: Schema_optionalKey(Policy),
  }),
);

export type GetContactPolicyResult = typeof GetContactPolicyResult.Type;

export const PutContactPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactArn: SsmContactsArn,
    Policy: Policy,
  }),
);

export type PutContactPolicyRequest = typeof PutContactPolicyRequest.Type;

export const ListContactChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: SsmContactsArn,
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
  }),
);

export type ListContactChannelsRequest = typeof ListContactChannelsRequest.Type;

export const ListContactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
    AliasPrefix: Schema_optionalKey(ContactAlias),
    Type: Schema_optionalKey(ContactType),
  }),
);

export type ListContactsRequest = typeof ListContactsRequest.Type;

export const ListPageReceiptsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageId: SsmContactsArn,
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
  }),
);

export type ListPageReceiptsRequest = typeof ListPageReceiptsRequest.Type;

export const ListPageResolutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    PageId: SsmContactsArn,
  }),
);

export type ListPageResolutionsRequest = typeof ListPageResolutionsRequest.Type;

export const ListPagesByContactRequest = ListContactChannelsRequest;

export type ListPagesByContactRequest = typeof ListPagesByContactRequest.Type;

export const ListPagesByEngagementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EngagementId: SsmContactsArn,
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    }),
);

export type ListPagesByEngagementRequest =
  typeof ListPagesByEngagementRequest.Type;

export const ListRotationOverridesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RotationId: SsmContactsArn,
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    }),
);

export type ListRotationOverridesRequest =
  typeof ListRotationOverridesRequest.Type;

export const ListRotationShiftsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RotationId: SsmContactsArn,
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
  }),
);

export type ListRotationShiftsRequest = typeof ListRotationShiftsRequest.Type;

export const ListRotationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RotationNamePrefix: Schema_optionalKey(RotationName),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
  }),
);

export type ListRotationsRequest = typeof ListRotationsRequest.Type;

export const ListEngagementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
    IncidentId: Schema_optionalKey(IncidentId),
    TimeRangeValue: Schema_optionalKey(TimeRange),
  }),
);

export type ListEngagementsRequest = typeof ListEngagementsRequest.Type;

export const PreviewOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NewMembers: Schema_optionalKey(
      Schema_Array(Member).check(Schema_isMinLength(0), Schema_isMaxLength(30)),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PreviewOverride" }),
);

export type PreviewOverride = typeof PreviewOverride.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StopEngagementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngagementId: SsmContactsArn,
    Reason: Schema_optionalKey(StopReason),
  }),
);

export type StopEngagementRequest = typeof StopEngagementRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagKey),
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ContactChannelAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SimpleAddress: Schema_optionalKey(SimpleAddress),
  }).annotate({ identifier: "ContactChannelAddress" }),
);

export type ContactChannelAddress = typeof ContactChannelAddress.Type;

export const MonthlySetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DayOfMonth: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(31).annotate({
        expected: "a value less than or equal to 31",
      }),
    ),
    HandOffTime: HandOffTime,
  }).annotate({ identifier: "MonthlySetting" }),
);

export type MonthlySetting = typeof MonthlySetting.Type;

export const CoverageTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Start: Schema_optionalKey(HandOffTime),
    End: Schema_optionalKey(HandOffTime),
  }).annotate({ identifier: "CoverageTime" }),
);

export type CoverageTime = typeof CoverageTime.Type;

export const Receipt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactChannelArn: Schema_optionalKey(SsmContactsArn),
    ReceiptType: ReceiptType,
    ReceiptInfo: Schema_optionalKey(ReceiptInfo),
    ReceiptTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Receipt" }),
);

export type Receipt = typeof Receipt.Type;

export const WeeklySetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DayOfWeek: DayOfWeek,
    HandOffTime: HandOffTime,
  }).annotate({ identifier: "WeeklySetting" }),
);

export type WeeklySetting = typeof WeeklySetting.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
    DependentEntities: Schema_optionalKey(Schema_Array(DependentEntity)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const RotationShift = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactIds: Schema_optionalKey(
      Schema_Array(SsmContactsArn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    ),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Type: Schema_optionalKey(ShiftType),
    ShiftDetails: Schema_optionalKey(ShiftDetails),
  }).annotate({ identifier: "RotationShift" }),
);

export type RotationShift = typeof RotationShift.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelTargetInfo: Schema_optionalKey(ChannelTargetInfo),
    ContactTargetInfo: Schema_optionalKey(ContactTargetInfo),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const ListContactsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    Contacts: Schema_optionalKey(Schema_Array(Contact)),
  }),
);

export type ListContactsResult = typeof ListContactsResult.Type;

export const ListPageResolutionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    PageResolutions: Schema_Array(ResolutionContact),
  }),
);

export type ListPageResolutionsResult = typeof ListPageResolutionsResult.Type;

export const ListRotationOverridesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RotationOverrides: Schema_optionalKey(Schema_Array(RotationOverride)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListRotationOverridesResult =
  typeof ListRotationOverridesResult.Type;

export const ListEngagementsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    Engagements: Schema_Array(Engagement),
  }),
);

export type ListEngagementsResult = typeof ListEngagementsResult.Type;

export const ListPagesByContactResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    Pages: Schema_Array(Page),
  }),
);

export type ListPagesByContactResult = typeof ListPagesByContactResult.Type;

export const ListPagesByEngagementResult = ListPagesByContactResult;

export type ListPagesByEngagementResult =
  typeof ListPagesByEngagementResult.Type;

export const ListTagsForResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type ListTagsForResourceResult = typeof ListTagsForResourceResult.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateContactChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContactId: SsmContactsArn,
      Name: ChannelName,
      Type: ChannelType,
      DeliveryAddress: ContactChannelAddress,
      DeferActivation: Schema_optionalKey(Schema_Boolean),
      IdempotencyToken: Schema_optionalKey(IdempotencyToken),
    }),
);

export type CreateContactChannelRequest =
  typeof CreateContactChannelRequest.Type;

export const GetContactChannelResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactArn: SsmContactsArn,
    ContactChannelArn: SsmContactsArn,
    Name: ChannelName,
    Type: ChannelType,
    DeliveryAddress: ContactChannelAddress,
    ActivationStatus: Schema_optionalKey(ActivationStatus),
  }),
);

export type GetContactChannelResult = typeof GetContactChannelResult.Type;

export const UpdateContactChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContactChannelId: SsmContactsArn,
      Name: Schema_optionalKey(ChannelName),
      DeliveryAddress: Schema_optionalKey(ContactChannelAddress),
    }),
);

export type UpdateContactChannelRequest =
  typeof UpdateContactChannelRequest.Type;

export const ContactChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactChannelArn: SsmContactsArn,
    ContactArn: SsmContactsArn,
    Name: ChannelName,
    Type: Schema_optionalKey(ChannelType),
    DeliveryAddress: ContactChannelAddress,
    ActivationStatus: ActivationStatus,
  }).annotate({ identifier: "ContactChannel" }),
);

export type ContactChannel = typeof ContactChannel.Type;

export const ShiftCoveragesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(CoverageTime)).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("MON"),
        Schema_Literal("TUE"),
        Schema_Literal("WED"),
        Schema_Literal("THU"),
        Schema_Literal("FRI"),
        Schema_Literal("SAT"),
        Schema_Literal("SUN"),
      ]),
    ).annotate({
      identifier: "ShiftCoveragesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ShiftCoveragesMap = typeof ShiftCoveragesMap.Type;

export const ListPageReceiptsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    Receipts: Schema_optionalKey(Schema_Array(Receipt)),
  }),
);

export type ListPageReceiptsResult = typeof ListPageReceiptsResult.Type;

export const ListPreviewRotationShiftsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RotationShifts: Schema_optionalKey(Schema_Array(RotationShift)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListPreviewRotationShiftsResult =
  typeof ListPreviewRotationShiftsResult.Type;

export const ListRotationShiftsResult = ListPreviewRotationShiftsResult;

export type ListRotationShiftsResult = typeof ListRotationShiftsResult.Type;

export const Stage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationInMinutes: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(30).annotate({
        expected: "a value less than or equal to 30",
      }),
    ),
    Targets: Schema_Array(Target),
  }).annotate({ identifier: "Stage" }),
);

export type Stage = typeof Stage.Type;

export const ListContactChannelsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    ContactChannels: Schema_Array(ContactChannel),
  }),
);

export type ListContactChannelsResult = typeof ListContactChannelsResult.Type;

export const RecurrenceSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonthlySettings: Schema_optionalKey(Schema_Array(MonthlySetting)),
    WeeklySettings: Schema_optionalKey(Schema_Array(WeeklySetting)),
    DailySettings: Schema_optionalKey(Schema_Array(HandOffTime)),
    NumberOfOnCalls: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ShiftCoverages: Schema_optionalKey(ShiftCoveragesMap),
    RecurrenceMultiplier: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "RecurrenceSettings" }),
);

export type RecurrenceSettings = typeof RecurrenceSettings.Type;

export const Plan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Stages: Schema_optionalKey(Schema_Array(Stage)),
    RotationIds: Schema_optionalKey(
      Schema_Array(SsmContactsArn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    ),
  }).annotate({ identifier: "Plan" }),
);

export type Plan = typeof Plan.Type;

export const CreateRotationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: RotationName,
    ContactIds: Schema_Array(SsmContactsArn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(30),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TimeZoneId: TimeZoneId,
    Recurrence: RecurrenceSettings,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    IdempotencyToken: Schema_optionalKey(IdempotencyToken),
  }),
);

export type CreateRotationRequest = typeof CreateRotationRequest.Type;

export const GetRotationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RotationArn: SsmContactsArn,
    Name: RotationName,
    ContactIds: Schema_Array(SsmContactsArn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(30),
    ),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    TimeZoneId: TimeZoneId,
    Recurrence: RecurrenceSettings,
  }),
);

export type GetRotationResult = typeof GetRotationResult.Type;

export const ListPreviewRotationShiftsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RotationStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Members: Schema_Array(Member).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(30),
      ),
      TimeZoneId: TimeZoneId,
      Recurrence: RecurrenceSettings,
      Overrides: Schema_optionalKey(Schema_Array(PreviewOverride)),
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    }),
  );

export type ListPreviewRotationShiftsRequest =
  typeof ListPreviewRotationShiftsRequest.Type;

export const UpdateRotationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RotationId: SsmContactsArn,
    ContactIds: Schema_optionalKey(
      Schema_Array(SsmContactsArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(30),
      ),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TimeZoneId: Schema_optionalKey(TimeZoneId),
    Recurrence: RecurrenceSettings,
  }),
);

export type UpdateRotationRequest = typeof UpdateRotationRequest.Type;

export const Rotation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RotationArn: SsmContactsArn,
    Name: RotationName,
    ContactIds: Schema_optionalKey(
      Schema_Array(SsmContactsArn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TimeZoneId: Schema_optionalKey(TimeZoneId),
    Recurrence: Schema_optionalKey(RecurrenceSettings),
  }).annotate({ identifier: "Rotation" }),
);

export type Rotation = typeof Rotation.Type;

export const CreateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Alias: ContactAlias,
    DisplayName: Schema_optionalKey(ContactName),
    Type: ContactType,
    Plan: Plan,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    IdempotencyToken: Schema_optionalKey(IdempotencyToken),
  }),
);

export type CreateContactRequest = typeof CreateContactRequest.Type;

export const GetContactResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactArn: SsmContactsArn,
    Alias: ContactAlias,
    DisplayName: Schema_optionalKey(ContactName),
    Type: ContactType,
    Plan: Plan,
  }),
);

export type GetContactResult = typeof GetContactResult.Type;

export const UpdateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: SsmContactsArn,
    DisplayName: Schema_optionalKey(ContactName),
    Plan: Schema_optionalKey(Plan),
  }),
);

export type UpdateContactRequest = typeof UpdateContactRequest.Type;

export const ListRotationsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    Rotations: Schema_Array(Rotation),
  }),
);

export type ListRotationsResult = typeof ListRotationsResult.Type;
