// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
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
      "^[\\u0020-\\u007E\\u00A0-\\uD7FF\\uE000-\\uFFFD\\n]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^pacinv-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(partner-[A-Za-z0-9]{13}|arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[A-Za-z-_]+\\/partner\\/partner-[A-Za-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^pac-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:partnercentral:[a-z0-9\\-]*::catalog\\/[a-zA-Z]+\\/connection\\/pac-[A-Za-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:partnercentral:[a-z0-9\\-]*::catalog\\/[a-zA-Z]+\\/connection-invitation\\/pacinv-[A-Za-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\u007E\\u00A0-\\uD7FF\\uE000-\\uFFFD]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^pprofiletask-[A-Za-z0-9]{13}$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[A-Za-z-_]+\\/partner\\/partner-[A-Za-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^partner-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:partnercentral:[a-z0-9\\-]*:[0-9]{12}:catalog\\/[a-zA-Z]+\\/connection-preferences$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^pprofile-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^pqatask-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^pqdtask-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_-]+(:[a-zA-Z]+)?$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:[A-Za-z0-9._:/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(https|HTTPS):\\/\\/[^\\/\\s]+(\\/\\S*)?$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{2}-[A-Z]{2}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z0-9]{1,3}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z0-9]{2}$", "u")),
);

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ServiceCode: Schema_optionalKey(Schema_String),
    QuotaCode: Schema_optionalKey(Schema_String),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const Catalog = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "Catalog" }),
  ),
);

export type Catalog = typeof Catalog.Type;

export const ConnectionInvitationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "ConnectionInvitationId" }),
  ),
);

export type ConnectionInvitationId = typeof ConnectionInvitationId.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUEST_VALIDATION_FAILED"),
    Schema_Literal("BUSINESS_VALIDATION_FAILED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("LIMIT_EXCEEDED_NUMBER_OF_EMAIL"),
      Schema_Literal("LIMIT_EXCEEDED_NUMBER_OF_DOMAIN"),
      Schema_Literal("LIMIT_EXCEEDED_NUMBER_OF_CONNECTION_INVITATION_PER_DAY"),
      Schema_Literal("LIMIT_EXCEEDED_NUMBER_OF_ACTIVE_CONNECTION"),
      Schema_Literal("LIMIT_EXCEEDED_NUMBER_OF_OPEN_CONNECTION_INVITATION"),
      Schema_Literal("LIMIT_EXCEEDED_NUMBER_OF_PROFILE_UPDATE_PER_DAY"),
      Schema_Literal(
        "LIMIT_EXCEEDED_NUMBER_OF_PROFILE_VISIBILITY_UPDATE_PER_DAY",
      ),
    ]).annotate({ identifier: "ServiceQuotaExceededExceptionReason" }),
  );

export type ServiceQuotaExceededExceptionReason =
  typeof ServiceQuotaExceededExceptionReason.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ACCESS_DENIED"),
      Schema_Literal("INCOMPATIBLE_BENEFIT_AWS_PARTNER_STATE"),
    ]).annotate({ identifier: "AccessDeniedExceptionReason" }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const ResourceNotFoundExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PARTNER_NOT_FOUND"),
      Schema_Literal("PARTNER_PROFILE_NOT_FOUND"),
      Schema_Literal("PARTNER_PROFILE_TASK_NOT_FOUND"),
      Schema_Literal("PARTNER_DOMAIN_NOT_FOUND"),
      Schema_Literal("SENDER_PROFILE_NOT_FOUND"),
      Schema_Literal("RECEIVER_PROFILE_NOT_FOUND"),
      Schema_Literal("CONNECTION_INVITATION_NOT_FOUND"),
      Schema_Literal("CONNECTION_NOT_FOUND"),
      Schema_Literal("VERIFICATION_NOT_FOUND"),
      Schema_Literal("QUALIFICATIONS_ASSOCIATION_TASK_NOT_FOUND"),
      Schema_Literal("QUALIFICATIONS_DISASSOCIATION_TASK_NOT_FOUND"),
    ]).annotate({ identifier: "ResourceNotFoundExceptionReason" }),
);

export type ResourceNotFoundExceptionReason =
  typeof ResourceNotFoundExceptionReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONFLICT_CLIENT_TOKEN"),
    Schema_Literal("DUPLICATE_PARTNER"),
    Schema_Literal("INCOMPATIBLE_PROFILE_STATE"),
    Schema_Literal("INCOMPATIBLE_PARTNER_PROFILE_TASK_STATE"),
    Schema_Literal("DUPLICATE_CONNECTION_INVITATION"),
    Schema_Literal("INCOMPATIBLE_CONNECTION_INVITATION_STATE"),
    Schema_Literal("INCOMPATIBLE_CONNECTION_INVITATION_RECEIVER"),
    Schema_Literal("DUPLICATE_CONNECTION"),
    Schema_Literal("INCOMPATIBLE_CONNECTION_STATE"),
    Schema_Literal("INCOMPATIBLE_CONNECTION_PREFERENCES_REVISION"),
    Schema_Literal("ACCOUNT_ALREADY_VERIFIED"),
    Schema_Literal("VERIFICATION_ALREADY_IN_PROGRESS"),
    Schema_Literal("INCOMPATIBLE_QUALIFICATIONS_ASSOCIATION_TASK_STATE"),
  ]).annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const PartnerIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_5.annotate({ identifier: "PartnerIdentifier" }),
  ),
);

export type PartnerIdentifier = typeof PartnerIdentifier.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(320),
    schemaPattern_6.annotate({ identifier: "Email" }),
  ),
);

export type Email = typeof Email.Type;

export const EmailVerificationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(6),
    schemaPattern_7.annotate({ identifier: "EmailVerificationCode" }),
  ),
);

export type EmailVerificationCode = typeof EmailVerificationCode.Type;

export const ConnectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "ConnectionId" })),
);

export type ConnectionId = typeof ConnectionId.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OPPORTUNITY_COLLABORATION"),
    Schema_Literal("SUBSIDIARY"),
  ]).annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const ConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_9.annotate({ identifier: "ConnectionArn" }),
  ),
);

export type ConnectionArn = typeof ConnectionArn.Type;

export const AwsAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_10.annotate({ identifier: "AwsAccountId" }),
  ),
);

export type AwsAccountId = typeof AwsAccountId.Type;

export const ConnectionInvitationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_11.annotate({ identifier: "ConnectionInvitationArn" }),
  ),
);

export type ConnectionInvitationArn = typeof ConnectionInvitationArn.Type;

export const ParticipantIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "ParticipantIdentifier" }),
  ),
);

export type ParticipantIdentifier = typeof ParticipantIdentifier.Type;

export const ParticipantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SENDER"), Schema_Literal("RECEIVER")]).annotate(
    { identifier: "ParticipantType" },
  ),
);

export type ParticipantType = typeof ParticipantType.Type;

export const InvitationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ACCEPTED"),
    Schema_Literal("REJECTED"),
    Schema_Literal("CANCELED"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "InvitationStatus" }),
);

export type InvitationStatus = typeof InvitationStatus.Type;

export const SensitiveUnicodeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(80),
    schemaPattern_12.annotate({ identifier: "SensitiveUnicodeString" }),
  ),
);

export type SensitiveUnicodeString = typeof SensitiveUnicodeString.Type;

export const ProfileTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(80),
    schemaPattern_13.annotate({ identifier: "ProfileTaskId" }),
  ),
);

export type ProfileTaskId = typeof ProfileTaskId.Type;

export const PartnerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_14.annotate({ identifier: "PartnerArn" }),
  ),
);

export type PartnerArn = typeof PartnerArn.Type;

export const PartnerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_15.annotate({ identifier: "PartnerId" })),
);

export type PartnerId = typeof PartnerId.Type;

export const ProfileTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("CANCELED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ProfileTaskStatus" }),
);

export type ProfileTaskStatus = typeof ProfileTaskStatus.Type;

export const PrimarySolutionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SOFTWARE_PRODUCTS"),
    Schema_Literal("CONSULTING_SERVICES"),
    Schema_Literal("PROFESSIONAL_SERVICES"),
    Schema_Literal("MANAGED_SERVICES"),
    Schema_Literal("HARDWARE_PRODUCTS"),
    Schema_Literal("COMMUNICATION_SERVICES"),
    Schema_Literal("VALUE_ADDED_RESALE_AWS_SERVICES"),
    Schema_Literal("TRAINING_SERVICES"),
  ]).annotate({ identifier: "PrimarySolutionType" }),
);

export type PrimarySolutionType = typeof PrimarySolutionType.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(253),
    schemaPattern_16.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const ConnectionPreferencesArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_17.annotate({ identifier: "ConnectionPreferencesArn" }),
  ),
);

export type ConnectionPreferencesArn = typeof ConnectionPreferencesArn.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALLOW_ALL"),
    Schema_Literal("DENY_ALL"),
    Schema_Literal("ALLOW_BY_DEFAULT_DENY_SOME"),
  ]).annotate({ identifier: "AccessType" }),
);

export type AccessType = typeof AccessType.Type;

export const ProfileVisibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PRIVATE"), Schema_Literal("PUBLIC")]).annotate({
    identifier: "ProfileVisibility",
  }),
);

export type ProfileVisibility = typeof ProfileVisibility.Type;

export const PartnerProfileId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_18.annotate({ identifier: "PartnerProfileId" }),
  ),
);

export type PartnerProfileId = typeof PartnerProfileId.Type;

export const QualificationsAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ASSOCIATED"),
      Schema_Literal("NOT_ASSOCIATED"),
    ]).annotate({ identifier: "QualificationsAssociationStatus" }),
);

export type QualificationsAssociationStatus =
  typeof QualificationsAssociationStatus.Type;

export const QualificationsAssociationTaskId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern_19.annotate({
        identifier: "QualificationsAssociationTaskId",
      }),
    ),
);

export type QualificationsAssociationTaskId =
  typeof QualificationsAssociationTaskId.Type;

export const QualificationsAssociationTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("IN_PROGRESS"),
      Schema_Literal("SUCCEEDED"),
    ]).annotate({ identifier: "QualificationsAssociationTaskStatus" }),
  );

export type QualificationsAssociationTaskStatus =
  typeof QualificationsAssociationTaskStatus.Type;

export const QualificationsDisassociationTaskId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern_20.annotate({
        identifier: "QualificationsDisassociationTaskId",
      }),
    ),
  );

export type QualificationsDisassociationTaskId =
  typeof QualificationsDisassociationTaskId.Type;

export const QualificationsDisassociationTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("IN_PROGRESS"),
      Schema_Literal("SUCCEEDED"),
    ]).annotate({ identifier: "QualificationsDisassociationTaskStatus" }),
  );

export type QualificationsDisassociationTaskStatus =
  typeof QualificationsDisassociationTaskStatus.Type;

export const VerificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BUSINESS_VERIFICATION"),
    Schema_Literal("REGISTRANT_VERIFICATION"),
  ]).annotate({ identifier: "VerificationType" }),
);

export type VerificationType = typeof VerificationType.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_CUSTOMER_ACTION"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("REJECTED"),
  ]).annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof VerificationStatus.Type;

export const VerificationStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_12.annotate({ identifier: "VerificationStatusReason" }),
  ),
);

export type VerificationStatusReason = typeof VerificationStatusReason.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_21.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ConnectionTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_22.annotate({ identifier: "ConnectionTypeFilter" }),
  ),
);

export type ConnectionTypeFilter = typeof ConnectionTypeFilter.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_23.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof TaggableResourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const UnicodeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(80),
    schemaPattern_12.annotate({ identifier: "UnicodeString" }),
  ),
);

export type UnicodeString = typeof UnicodeString.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_24.annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Url.Type;

export const IndustrySegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AGRICULTURE_MINING"),
    Schema_Literal("BIOTECHNOLOGY"),
    Schema_Literal("BUSINESS_CONSUMER_SERVICES"),
    Schema_Literal("BUSINESS_SERV"),
    Schema_Literal("COMMUNICATIONS"),
    Schema_Literal("COMPUTER_HARDWARE"),
    Schema_Literal("COMPUTERS_ELECTRONICS"),
    Schema_Literal("COMPUTER_SOFTWARE"),
    Schema_Literal("CONSUMER_GOODS"),
    Schema_Literal("CONSUMER_RELATED"),
    Schema_Literal("EDUCATION"),
    Schema_Literal("ENERGY_UTILITIES"),
    Schema_Literal("FINANCIAL_SERVICES"),
    Schema_Literal("GAMING"),
    Schema_Literal("GOVERNMENT"),
    Schema_Literal("GOVERNMENT_EDUCATION_PUBLIC_SERVICES"),
    Schema_Literal("HEALTHCARE"),
    Schema_Literal("HEALTHCARE_PHARMACEUTICALS_BIOTECH"),
    Schema_Literal("INDUSTRIAL_ENERGY"),
    Schema_Literal("INTERNET_SPECIFIC"),
    Schema_Literal("LIFE_SCIENCES"),
    Schema_Literal("MANUFACTURING"),
    Schema_Literal("MEDIA_ENTERTAINMENT_LEISURE"),
    Schema_Literal("MEDIA_ENTERTAINMENT"),
    Schema_Literal("MEDICAL_HEALTH"),
    Schema_Literal("NON_PROFIT_ORGANIZATION"),
    Schema_Literal("OTHER"),
    Schema_Literal("PROFESSIONAL_SERVICES"),
    Schema_Literal("REAL_ESTATE_CONSTRUCTION"),
    Schema_Literal("RETAIL"),
    Schema_Literal("RETAIL_WHOLESALE_DISTRIBUTION"),
    Schema_Literal("SEMICONDUCTOR_ELECTR"),
    Schema_Literal("SOFTWARE_INTERNET"),
    Schema_Literal("TELECOMMUNICATIONS"),
    Schema_Literal("TRANSPORTATION_LOGISTICS"),
    Schema_Literal("TRAVEL_HOSPITALITY"),
    Schema_Literal("WHOLESALE_DISTRIBUTION"),
  ]).annotate({ identifier: "IndustrySegment" }),
);

export type IndustrySegment = typeof IndustrySegment.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_25.annotate({ identifier: "Locale" })),
);

export type Locale = typeof Locale.Type;

export const ProfileValidationErrorReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INVALID_CONTENT"),
      Schema_Literal("DUPLICATE_PROFILE"),
      Schema_Literal("INVALID_LOGO"),
      Schema_Literal("INVALID_LOGO_URL"),
      Schema_Literal("INVALID_LOGO_FILE"),
      Schema_Literal("INVALID_LOGO_SIZE"),
      Schema_Literal("INVALID_WEBSITE_URL"),
    ]).annotate({ identifier: "ProfileValidationErrorReason" }),
);

export type ProfileValidationErrorReason =
  typeof ProfileValidationErrorReason.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RegistrantVerificationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CompletionUrl: Schema_String,
      CompletionUrlExpiresAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "RegistrantVerificationResponse" }),
);

export type RegistrantVerificationResponse =
  typeof RegistrantVerificationResponse.Type;

export const RegistrantVerificationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "RegistrantVerificationDetails" }),
);

export type RegistrantVerificationDetails =
  typeof RegistrantVerificationDetails.Type;

export const FieldValidationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUIRED_FIELD_MISSING"),
    Schema_Literal("DUPLICATE_VALUE"),
    Schema_Literal("INVALID_VALUE"),
    Schema_Literal("INVALID_STRING_FORMAT"),
    Schema_Literal("TOO_MANY_VALUES"),
    Schema_Literal("ACTION_NOT_PERMITTED"),
    Schema_Literal("INVALID_ENUM_VALUE"),
  ]).annotate({ identifier: "FieldValidationCode" }),
);

export type FieldValidationCode = typeof FieldValidationCode.Type;

export const BusinessValidationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INCOMPATIBLE_CONNECTION_INVITATION_REQUEST"),
    Schema_Literal("INCOMPATIBLE_LEGAL_NAME"),
    Schema_Literal("INCOMPATIBLE_KNOW_YOUR_BUSINESS_STATUS"),
    Schema_Literal("INCOMPATIBLE_IDENTITY_VERIFICATION_STATUS"),
    Schema_Literal("INVALID_ACCOUNT_LINKING_STATUS"),
    Schema_Literal("INVALID_ACCOUNT_STATE"),
    Schema_Literal("INCOMPATIBLE_DOMAIN"),
    Schema_Literal("INELIGIBLE_ACCOUNT_TIER"),
    Schema_Literal("MISSING_ACTIVE_SUBSIDIARY_CONNECTION"),
    Schema_Literal("INCOMPATIBLE_SUBSIDIARY_CONNECTION"),
    Schema_Literal("INCOMPATIBLE_PRIMARY_PARTNER"),
    Schema_Literal("QUALIFICATIONS_ASSOCIATION_LIMIT_EXCEEDED"),
    Schema_Literal("QUALIFICATIONS_ASSOCIATION_NOT_FOUND"),
    Schema_Literal("QUALIFICATIONS_ASSOCIATION_EXISTS"),
  ]).annotate({ identifier: "BusinessValidationCode" }),
);

export type BusinessValidationCode = typeof BusinessValidationCode.Type;

export const ConnectionTypeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("CANCELED")]).annotate(
    { identifier: "ConnectionTypeStatus" },
  ),
);

export type ConnectionTypeStatus = typeof ConnectionTypeStatus.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(2),
    schemaPattern_26.annotate({ identifier: "CountryCode" }),
  ),
);

export type CountryCode = typeof CountryCode.Type;

export const SubdivisionCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(3),
    schemaPattern_27.annotate({ identifier: "SubdivisionCode" }),
  ),
);

export type SubdivisionCode = typeof SubdivisionCode.Type;

export const LegalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(80),
    schemaPattern_12.annotate({ identifier: "LegalName" }),
  ),
);

export type LegalName = typeof LegalName.Type;

export const RegistrationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(80),
    schemaPattern_12.annotate({ identifier: "RegistrationId" }),
  ),
);

export type RegistrationId = typeof RegistrationId.Type;

export const JurisdictionCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(2),
    schemaPattern_28.annotate({ identifier: "JurisdictionCode" }),
  ),
);

export type JurisdictionCode = typeof JurisdictionCode.Type;

export const SellerProfileId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_2.annotate({ identifier: "SellerProfileId" }),
  ),
);

export type SellerProfileId = typeof SellerProfileId.Type;

export const GetConnectionPreferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
    }),
);

export type GetConnectionPreferencesRequest =
  typeof GetConnectionPreferencesRequest.Type;

export const GetConnectionInvitationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: ConnectionInvitationId,
    }),
);

export type GetConnectionInvitationRequest =
  typeof GetConnectionInvitationRequest.Type;

export const AcceptConnectionInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: ConnectionInvitationId,
      ClientToken: ClientToken,
    }),
  );

export type AcceptConnectionInvitationRequest =
  typeof AcceptConnectionInvitationRequest.Type;

export const CancelConnectionInvitationRequest =
  AcceptConnectionInvitationRequest;

export type CancelConnectionInvitationRequest =
  typeof CancelConnectionInvitationRequest.Type;

export const RejectConnectionInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: ConnectionInvitationId,
      ClientToken: ClientToken,
      Reason: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(256)),
      ),
    }),
  );

export type RejectConnectionInvitationRequest =
  typeof RejectConnectionInvitationRequest.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      Reason: ServiceQuotaExceededExceptionReason,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: AccessDeniedExceptionReason,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: ResourceNotFoundExceptionReason,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: ConflictExceptionReason,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const GetAllianceLeadContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
    }),
);

export type GetAllianceLeadContactRequest =
  typeof GetAllianceLeadContactRequest.Type;

export const GetPartnerRequest = GetAllianceLeadContactRequest;

export type GetPartnerRequest = typeof GetPartnerRequest.Type;

export const GetProfileUpdateTaskRequest = GetAllianceLeadContactRequest;

export type GetProfileUpdateTaskRequest =
  typeof GetProfileUpdateTaskRequest.Type;

export const GetProfileVisibilityRequest = GetAllianceLeadContactRequest;

export type GetProfileVisibilityRequest =
  typeof GetProfileVisibilityRequest.Type;

export const GetQualificationsAssociationDetailsRequest =
  GetAllianceLeadContactRequest;

export type GetQualificationsAssociationDetailsRequest =
  typeof GetQualificationsAssociationDetailsRequest.Type;

export const GetQualificationsAssociationTaskRequest =
  GetAllianceLeadContactRequest;

export type GetQualificationsAssociationTaskRequest =
  typeof GetQualificationsAssociationTaskRequest.Type;

export const GetQualificationsDisassociationTaskRequest =
  GetAllianceLeadContactRequest;

export type GetQualificationsDisassociationTaskRequest =
  typeof GetQualificationsDisassociationTaskRequest.Type;

export const SendEmailVerificationCodeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Email: Email,
    }),
  );

export type SendEmailVerificationCodeRequest =
  typeof SendEmailVerificationCodeRequest.Type;

export const AssociateAwsTrainingCertificationEmailDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: Schema_optionalKey(ClientToken),
      Email: Email,
      EmailVerificationCode: EmailVerificationCode,
    }),
  );

export type AssociateAwsTrainingCertificationEmailDomainRequest =
  typeof AssociateAwsTrainingCertificationEmailDomainRequest.Type;

export const GetConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    Identifier: ConnectionId,
  }),
);

export type GetConnectionRequest = typeof GetConnectionRequest.Type;

export const CancelConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    Identifier: ConnectionId,
    ConnectionType: ConnectionType,
    Reason: Schema_String.check(Schema_isMaxCodePoints(256)),
    ClientToken: ClientToken,
  }),
);

export type CancelConnectionRequest = typeof CancelConnectionRequest.Type;

export const ConnectionInvitationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Id: ConnectionInvitationId,
      Arn: ConnectionInvitationArn,
      ConnectionId: Schema_optionalKey(ConnectionId),
      ConnectionType: ConnectionType,
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
      ExpiresAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      OtherParticipantIdentifier: ParticipantIdentifier,
      ParticipantType: ParticipantType,
      Status: InvitationStatus,
    }).annotate({ identifier: "ConnectionInvitationSummary" }),
);

export type ConnectionInvitationSummary =
  typeof ConnectionInvitationSummary.Type;

export const CancelConnectionInvitationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Id: ConnectionInvitationId,
      Arn: ConnectionInvitationArn,
      ConnectionId: Schema_optionalKey(ConnectionId),
      ConnectionType: ConnectionType,
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
      ExpiresAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      OtherParticipantIdentifier: ParticipantIdentifier,
      ParticipantType: ParticipantType,
      Status: InvitationStatus,
      InvitationMessage: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      InviterEmail: Email,
      InviterName: SensitiveUnicodeString,
    }),
  );

export type CancelConnectionInvitationResponse =
  typeof CancelConnectionInvitationResponse.Type;

export const CreateConnectionInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      ClientToken: ClientToken,
      ConnectionType: ConnectionType,
      Email: Email,
      Message: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      Name: SensitiveUnicodeString,
      ReceiverIdentifier: ParticipantIdentifier,
    }),
  );

export type CreateConnectionInvitationRequest =
  typeof CreateConnectionInvitationRequest.Type;

export const CreateConnectionInvitationResponse =
  CancelConnectionInvitationResponse;

export type CreateConnectionInvitationResponse =
  typeof CreateConnectionInvitationResponse.Type;

export const GetConnectionInvitationResponse =
  CancelConnectionInvitationResponse;

export type GetConnectionInvitationResponse =
  typeof GetConnectionInvitationResponse.Type;

export const RejectConnectionInvitationResponse =
  CancelConnectionInvitationResponse;

export type RejectConnectionInvitationResponse =
  typeof RejectConnectionInvitationResponse.Type;

export const AllianceLeadContact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirstName: SensitiveUnicodeString,
    LastName: SensitiveUnicodeString,
    Email: Email,
    BusinessTitle: SensitiveUnicodeString,
  }).annotate({ identifier: "AllianceLeadContact" }),
);

export type AllianceLeadContact = typeof AllianceLeadContact.Type;

export const CancelProfileUpdateTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: Schema_optionalKey(ClientToken),
      TaskId: ProfileTaskId,
    }),
);

export type CancelProfileUpdateTaskRequest =
  typeof CancelProfileUpdateTaskRequest.Type;

export const PartnerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    Arn: PartnerArn,
    Id: PartnerId,
    LegalName: SensitiveUnicodeString,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PartnerSummary" }),
);

export type PartnerSummary = typeof PartnerSummary.Type;

export const DisassociateAwsTrainingCertificationEmailDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: Schema_optionalKey(ClientToken),
      DomainName: DomainName,
    }),
  );

export type DisassociateAwsTrainingCertificationEmailDomainRequest =
  typeof DisassociateAwsTrainingCertificationEmailDomainRequest.Type;

export const PartnerDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    RegisteredAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PartnerDomain" }),
);

export type PartnerDomain = typeof PartnerDomain.Type;

export const GetConnectionPreferencesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Arn: ConnectionPreferencesArn,
      AccessType: AccessType,
      ExcludedParticipantIds: Schema_optionalKey(
        Schema_Array(ParticipantIdentifier).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
      Revision: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
    }),
  );

export type GetConnectionPreferencesResponse =
  typeof GetConnectionPreferencesResponse.Type;

export const UpdateConnectionPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Revision: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
      AccessType: AccessType,
      ExcludedParticipantIdentifiers: Schema_optionalKey(
        Schema_Array(ParticipantIdentifier).check(
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    }),
  );

export type UpdateConnectionPreferencesRequest =
  typeof UpdateConnectionPreferencesRequest.Type;

export const UpdateConnectionPreferencesResponse =
  GetConnectionPreferencesResponse;

export type UpdateConnectionPreferencesResponse =
  typeof UpdateConnectionPreferencesResponse.Type;

export const PutProfileVisibilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      Visibility: ProfileVisibility,
    }),
);

export type PutProfileVisibilityRequest =
  typeof PutProfileVisibilityRequest.Type;

export const GetProfileVisibilityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      Visibility: ProfileVisibility,
      ProfileId: PartnerProfileId,
    }),
);

export type GetProfileVisibilityResponse =
  typeof GetProfileVisibilityResponse.Type;

export const PutProfileVisibilityResponse = GetProfileVisibilityResponse;

export type PutProfileVisibilityResponse =
  typeof PutProfileVisibilityResponse.Type;

export const QualificationsAssociationPartner =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileId: Schema_optionalKey(PartnerProfileId),
      AccountId: Schema_optionalKey(AwsAccountId),
    }).annotate({ identifier: "QualificationsAssociationPartner" }),
  );

export type QualificationsAssociationPartner =
  typeof QualificationsAssociationPartner.Type;

export const GetVerificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VerificationType: VerificationType,
  }),
);

export type GetVerificationRequest = typeof GetVerificationRequest.Type;

export const ListConnectionInvitationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      NextToken: Schema_optionalKey(NextToken),
      ConnectionType: Schema_optionalKey(ConnectionType),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      OtherParticipantIdentifiers: Schema_optionalKey(
        Schema_Array(ParticipantIdentifier).check(
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
      ParticipantType: Schema_optionalKey(ParticipantType),
      Status: Schema_optionalKey(InvitationStatus),
    }),
  );

export type ListConnectionInvitationsRequest =
  typeof ListConnectionInvitationsRequest.Type;

export const ListPartnersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListPartnersRequest = typeof ListPartnersRequest.Type;

export const ListConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    NextToken: Schema_optionalKey(NextToken),
    ConnectionType: Schema_optionalKey(ConnectionTypeFilter),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    OtherParticipantIdentifiers: Schema_optionalKey(
      Schema_Array(ParticipantIdentifier).check(
        Schema_isMaxLength(100),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }),
);

export type ListConnectionsRequest = typeof ListConnectionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
    TagKeys: Schema_Array(TagKey).check(Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const PartnerProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: PartnerProfileId,
    Name: UnicodeString,
  }).annotate({ identifier: "PartnerProfileSummary" }),
);

export type PartnerProfileSummary = typeof PartnerProfileSummary.Type;

export const AccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: UnicodeString,
  }).annotate({ identifier: "AccountSummary" }),
);

export type AccountSummary = typeof AccountSummary.Type;

export const LocalizedContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisplayName: UnicodeString,
    Description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(600),
      schemaPattern_12,
    ),
    WebsiteUrl: Url,
    LogoUrl: Url,
    Locale: Locale,
  }).annotate({ identifier: "LocalizedContent" }),
);

export type LocalizedContent = typeof LocalizedContent.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Locale: Schema_String,
    Message: Schema_String,
    Reason: ProfileValidationErrorReason,
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const FieldValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Message: Schema_String,
    Code: FieldValidationCode,
  }).annotate({ identifier: "FieldValidationError" }),
);

export type FieldValidationError = typeof FieldValidationError.Type;

export const BusinessValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Code: BusinessValidationCode,
  }).annotate({ identifier: "BusinessValidationError" }),
);

export type BusinessValidationError = typeof BusinessValidationError.Type;

export const Headquarters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CountryCode: CountryCode,
    SubdivisionCode: SubdivisionCode,
  }).annotate({ identifier: "Headquarters" }),
);

export type Headquarters = typeof Headquarters.Type;

export const BusinessVerificationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LegalName: LegalName,
      RegistrationId: RegistrationId,
      CountryCode: CountryCode,
      JurisdictionOfIncorporation: Schema_optionalKey(JurisdictionCode),
    }).annotate({ identifier: "BusinessVerificationDetails" }),
);

export type BusinessVerificationDetails =
  typeof BusinessVerificationDetails.Type;

export const SellerProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: SellerProfileId,
    Name: UnicodeString,
  }).annotate({ identifier: "SellerProfileSummary" }),
);

export type SellerProfileSummary = typeof SellerProfileSummary.Type;

export const ListConnectionInvitationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectionInvitationSummaries: Schema_Array(ConnectionInvitationSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListConnectionInvitationsResponse =
  typeof ListConnectionInvitationsResponse.Type;

export const GetAllianceLeadContactResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      AllianceLeadContact: AllianceLeadContact,
    }),
);

export type GetAllianceLeadContactResponse =
  typeof GetAllianceLeadContactResponse.Type;

export const PutAllianceLeadContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      AllianceLeadContact: AllianceLeadContact,
      EmailVerificationCode: Schema_optionalKey(EmailVerificationCode),
    }),
);

export type PutAllianceLeadContactRequest =
  typeof PutAllianceLeadContactRequest.Type;

export const PutAllianceLeadContactResponse = GetAllianceLeadContactResponse;

export type PutAllianceLeadContactResponse =
  typeof PutAllianceLeadContactResponse.Type;

export const ListPartnersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PartnerSummaryList: Schema_Array(PartnerSummary).check(
      Schema_isMaxLength(50),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListPartnersResponse = typeof ListPartnersResponse.Type;

export const GetQualificationsAssociationDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      Status: QualificationsAssociationStatus,
      PrimaryPartner: Schema_optionalKey(QualificationsAssociationPartner),
      AssociatedPartners: Schema_optionalKey(
        Schema_Array(QualificationsAssociationPartner).check(
          Schema_isMaxLength(6),
        ),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  );

export type GetQualificationsAssociationDetailsResponse =
  typeof GetQualificationsAssociationDetailsResponse.Type;

export const GetQualificationsAssociationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: QualificationsAssociationTaskId,
      Status: QualificationsAssociationTaskStatus,
      PrimaryPartner: QualificationsAssociationPartner,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  );

export type GetQualificationsAssociationTaskResponse =
  typeof GetQualificationsAssociationTaskResponse.Type;

export const GetQualificationsDisassociationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: QualificationsDisassociationTaskId,
      Status: QualificationsDisassociationTaskStatus,
      AssociatedPartner: QualificationsAssociationPartner,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  );

export type GetQualificationsDisassociationTaskResponse =
  typeof GetQualificationsDisassociationTaskResponse.Type;

export const StartQualificationsAssociationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: Schema_optionalKey(ClientToken),
      PrimaryPartner: QualificationsAssociationPartner,
    }),
  );

export type StartQualificationsAssociationTaskRequest =
  typeof StartQualificationsAssociationTaskRequest.Type;

export const StartQualificationsAssociationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: QualificationsAssociationTaskId,
      Status: QualificationsAssociationTaskStatus,
      PrimaryPartner: QualificationsAssociationPartner,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartQualificationsAssociationTaskResponse =
  typeof StartQualificationsAssociationTaskResponse.Type;

export const StartQualificationsDisassociationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: Schema_optionalKey(ClientToken),
      AssociatedPartner: QualificationsAssociationPartner,
    }),
  );

export type StartQualificationsDisassociationTaskRequest =
  typeof StartQualificationsDisassociationTaskRequest.Type;

export const StartQualificationsDisassociationTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: QualificationsDisassociationTaskId,
      Status: QualificationsDisassociationTaskStatus,
      AssociatedPartner: QualificationsAssociationPartner,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartQualificationsDisassociationTaskResponse =
  typeof StartQualificationsDisassociationTaskResponse.Type;

export const CreatePartnerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    ClientToken: Schema_optionalKey(ClientToken),
    LegalName: SensitiveUnicodeString,
    PrimarySolutionType: PrimarySolutionType,
    AllianceLeadContact: AllianceLeadContact,
    EmailVerificationCode: EmailVerificationCode,
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMaxLength(200))),
  }),
);

export type CreatePartnerRequest = typeof CreatePartnerRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: TaggableResourceArn,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Schema_Array(Tag).check(Schema_isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        FieldValidationError: FieldValidationError,
      }).annotate({ title: "FieldValidationError" }),
      Schema_Struct({
        BusinessValidationError: BusinessValidationError,
      }).annotate({ title: "BusinessValidationError" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ValidationError" }),
);

export type ValidationError = typeof ValidationError.Type;

export const TaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisplayName: UnicodeString,
    Description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(600),
      schemaPattern_12,
    ),
    WebsiteUrl: Url,
    LogoUrl: Url,
    PrimarySolutionType: PrimarySolutionType,
    IndustrySegments: Schema_Array(IndustrySegment).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(3),
    ),
    TranslationSourceLocale: Locale,
    LocalizedContents: Schema_optionalKey(
      Schema_Array(LocalizedContent).check(Schema_isMaxLength(20)),
    ),
    Headquarters: Schema_optionalKey(Headquarters),
  }).annotate({ identifier: "TaskDetails" }),
);

export type TaskDetails = typeof TaskDetails.Type;

export const PartnerProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisplayName: UnicodeString,
    Description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(600),
      schemaPattern_12,
    ),
    WebsiteUrl: Url,
    LogoUrl: Url,
    PrimarySolutionType: PrimarySolutionType,
    IndustrySegments: Schema_Array(IndustrySegment).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(3),
    ),
    TranslationSourceLocale: Locale,
    LocalizedContents: Schema_optionalKey(
      Schema_Array(LocalizedContent).check(Schema_isMaxLength(20)),
    ),
    Headquarters: Schema_optionalKey(Headquarters),
    ProfileId: Schema_optionalKey(PartnerProfileId),
  }).annotate({ identifier: "PartnerProfile" }),
);

export type PartnerProfile = typeof PartnerProfile.Type;

export const VerificationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        BusinessVerificationDetails: BusinessVerificationDetails,
      }).annotate({ title: "BusinessVerificationDetails" }),
      Schema_Struct({
        RegistrantVerificationDetails: RegistrantVerificationDetails,
      }).annotate({ title: "RegistrantVerificationDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VerificationDetails" }),
);

export type VerificationDetails = typeof VerificationDetails.Type;

export const BusinessVerificationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BusinessVerificationDetails: BusinessVerificationDetails,
      CompletionUrl: Schema_optionalKey(Schema_String),
      CompletionUrlExpiresAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "BusinessVerificationResponse" }),
);

export type BusinessVerificationResponse =
  typeof BusinessVerificationResponse.Type;

export const Participant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        PartnerProfile: PartnerProfileSummary,
      }).annotate({ title: "PartnerProfile" }),
      Schema_Struct({
        SellerProfile: SellerProfileSummary,
      }).annotate({ title: "SellerProfile" }),
      Schema_Struct({
        Account: AccountSummary,
      }).annotate({ title: "Account" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Participant" }),
);

export type Participant = typeof Participant.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: ValidationExceptionReason,
    ErrorDetails: Schema_optionalKey(Schema_Array(ValidationError)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CancelProfileUpdateTaskResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Arn: PartnerArn,
      Id: PartnerId,
      TaskId: ProfileTaskId,
      TaskDetails: TaskDetails,
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      Status: ProfileTaskStatus,
      EndedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ErrorDetailList: Schema_optionalKey(
        Schema_Array(ErrorDetail).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    }),
);

export type CancelProfileUpdateTaskResponse =
  typeof CancelProfileUpdateTaskResponse.Type;

export const GetProfileUpdateTaskResponse = CancelProfileUpdateTaskResponse;

export type GetProfileUpdateTaskResponse =
  typeof GetProfileUpdateTaskResponse.Type;

export const StartProfileUpdateTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: Catalog,
      Identifier: PartnerIdentifier,
      ClientToken: Schema_optionalKey(ClientToken),
      TaskDetails: TaskDetails,
    }),
);

export type StartProfileUpdateTaskRequest =
  typeof StartProfileUpdateTaskRequest.Type;

export const StartProfileUpdateTaskResponse = CancelProfileUpdateTaskResponse;

export type StartProfileUpdateTaskResponse =
  typeof StartProfileUpdateTaskResponse.Type;

export const CreatePartnerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    Arn: PartnerArn,
    Id: PartnerId,
    LegalName: SensitiveUnicodeString,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    Profile: PartnerProfile,
    AwsTrainingCertificationEmailDomains: Schema_optionalKey(
      Schema_Array(PartnerDomain).check(Schema_isMaxLength(100)),
    ),
    AllianceLeadContact: AllianceLeadContact,
  }),
);

export type CreatePartnerResponse = typeof CreatePartnerResponse.Type;

export const GetPartnerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    Arn: PartnerArn,
    Id: PartnerId,
    LegalName: SensitiveUnicodeString,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    Profile: PartnerProfile,
    AwsTrainingCertificationEmailDomains: Schema_optionalKey(
      Schema_Array(PartnerDomain).check(Schema_isMaxLength(100)),
    ),
  }),
);

export type GetPartnerResponse = typeof GetPartnerResponse.Type;

export const StartVerificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(ClientToken),
    VerificationDetails: Schema_optionalKey(VerificationDetails),
  }),
);

export type StartVerificationRequest = typeof StartVerificationRequest.Type;

export const VerificationResponseDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          BusinessVerificationResponse: BusinessVerificationResponse,
        }).annotate({ title: "BusinessVerificationResponse" }),
        Schema_Struct({
          RegistrantVerificationResponse: RegistrantVerificationResponse,
        }).annotate({ title: "RegistrantVerificationResponse" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "VerificationResponseDetails" }),
);

export type VerificationResponseDetails =
  typeof VerificationResponseDetails.Type;

export const ConnectionTypeDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    InviterEmail: Email,
    InviterName: SensitiveUnicodeString,
    Status: ConnectionTypeStatus,
    CanceledAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CanceledBy: Schema_optionalKey(AwsAccountId),
    OtherParticipant: Participant,
  }).annotate({ identifier: "ConnectionTypeDetail" }),
);

export type ConnectionTypeDetail = typeof ConnectionTypeDetail.Type;

export const ConnectionTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: ConnectionTypeStatus,
    OtherParticipant: Participant,
  }).annotate({ identifier: "ConnectionTypeSummary" }),
);

export type ConnectionTypeSummary = typeof ConnectionTypeSummary.Type;

export const GetVerificationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VerificationType: VerificationType,
    VerificationStatus: VerificationStatus,
    VerificationStatusReason: Schema_optionalKey(VerificationStatusReason),
    VerificationResponseDetails: VerificationResponseDetails,
    StartedAt: Schema_String.annotate({ format: "date-time" }),
    CompletedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type GetVerificationResponse = typeof GetVerificationResponse.Type;

export const StartVerificationResponse = GetVerificationResponse;

export type StartVerificationResponse = typeof StartVerificationResponse.Type;

export const ConnectionTypeDetailMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ConnectionTypeDetail).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("OPPORTUNITY_COLLABORATION"),
        Schema_Literal("SUBSIDIARY"),
      ]),
    ).annotate({
      identifier: "ConnectionTypeDetailMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectionTypeDetailMap = typeof ConnectionTypeDetailMap.Type;

export const ConnectionTypeSummaryMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ConnectionTypeSummary).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("OPPORTUNITY_COLLABORATION"),
        Schema_Literal("SUBSIDIARY"),
      ]),
    ).annotate({
      identifier: "ConnectionTypeSummaryMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectionTypeSummaryMap = typeof ConnectionTypeSummaryMap.Type;

export const CancelConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    Id: ConnectionId,
    Arn: ConnectionArn,
    OtherParticipantAccountId: AwsAccountId,
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    ConnectionTypes: ConnectionTypeDetailMap,
  }),
);

export type CancelConnectionResponse = typeof CancelConnectionResponse.Type;

export const GetConnectionResponse = CancelConnectionResponse;

export type GetConnectionResponse = typeof GetConnectionResponse.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    Id: ConnectionId,
    Arn: ConnectionArn,
    OtherParticipantAccountId: AwsAccountId,
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    ConnectionTypes: ConnectionTypeDetailMap,
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const ConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Catalog,
    Id: ConnectionId,
    Arn: ConnectionArn,
    OtherParticipantAccountId: AwsAccountId,
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    ConnectionTypes: ConnectionTypeSummaryMap,
  }).annotate({ identifier: "ConnectionSummary" }),
);

export type ConnectionSummary = typeof ConnectionSummary.Type;

export const AcceptConnectionInvitationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Connection: Connection,
    }),
  );

export type AcceptConnectionInvitationResponse =
  typeof AcceptConnectionInvitationResponse.Type;

export const ListConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionSummaries: Schema_Array(ConnectionSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListConnectionsResponse = typeof ListConnectionsResponse.Type;
