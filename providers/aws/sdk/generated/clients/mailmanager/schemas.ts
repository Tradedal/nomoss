// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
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
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^as-[a-zA-Z0-9]{1,64}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ai-[a-zA-Z0-9]{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*[a-zA-Z0-9]$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov|-eusc):kms:[a-z0-9-]{1,20}:[0-9]{12}:(key|alias)\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\.]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^a-[\\w]{1,64}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov|-eusc):ses:[a-z0-9-]{1,20}:[0-9]{12}:(mailmanager-|addon-).+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9!@#$%^&*()_+\\-=\\[\\]{}|.,?]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc):secretsmanager:[a-z0-9-]+:\\d{12}:secret:[a-zA-Z0-9/_+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[a-zA-Z0-9]{17}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-zA-Z0-9.-]{3,63}(\\/[a-zA-Z0-9!_.*'()/-]*)*$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\P{C}\\s]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(([0-9]|.|:|\\/)*)$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_/+=,@.#-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9!_.*'()/-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-:/]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[xX]-[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc):sns:[a-z0-9-]+:\\d{12}:[\\w\\-]{1,256}$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[45]\\.[0-9]{1,3}\\.[0-9]{1,3}$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[45][0-9][0-9]$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x20-\\x7e]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\r\\n\\x20-\\x7e]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\r\\n]*$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\/([0-9]|[12][0-9]|3[0-2])$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^X-[a-zA-Z0-9-]{1,256}$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(addon\\.)?[\\sa-zA-Z0-9_]+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:harness\\/[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u")),
);

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = ServiceQuotaExceededException;

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ConflictException = ServiceQuotaExceededException;

export type ConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ThrottlingException = ServiceQuotaExceededException;

export type ThrottlingException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccessDeniedException = ServiceQuotaExceededException;

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const GetAddonSubscriptionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AddonName: optionalKey(Schema_String),
      AddonSubscriptionArn: optionalKey(Schema_String),
      CreatedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type GetAddonSubscriptionResponse = {
  readonly AddonName?: typeof Schema_String.Type;
  readonly AddonSubscriptionArn?: typeof Schema_String.Type;
  readonly CreatedTimestamp?: typeof Schema_Number.Type;
};

export const GetArchiveMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchivedMessageId: Schema_String,
  }),
);

export type GetArchiveMessageRequest = {
  readonly ArchivedMessageId: typeof Schema_String.Type;
};

export const GetArchiveMessageContentRequest = GetArchiveMessageRequest;

export type GetArchiveMessageContentRequest = {
  readonly ArchivedMessageId: typeof Schema_String.Type;
};

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof Schema_String.Type;

export const AddonSubscriptionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(67),
    schemaPattern.annotate({ identifier: "AddonSubscriptionId" }),
  ),
);

export type AddonSubscriptionId = typeof Schema_String.Type;

export const AddonInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(67),
    schemaPattern_2.annotate({ identifier: "AddonInstanceId" }),
  ),
);

export type AddonInstanceId = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SECRET_NOT_FOUND"),
    Literal("CANNOT_ACCESS_SECRET"),
    Literal("CANNOT_DECRYPT_SECRET"),
    Literal("SECRET_HAS_INCORRECT_FORMAT"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason =
  | "SECRET_NOT_FOUND"
  | "CANNOT_ACCESS_SECRET"
  | "CANNOT_DECRYPT_SECRET"
  | "SECRET_HAS_INCORRECT_FORMAT";

export const AddressListName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "AddressListName" }),
  ),
);

export type AddressListName = typeof Schema_String.Type;

export const AddressListId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "AddressListId" }),
  ),
);

export type AddressListId = typeof Schema_String.Type;

export const JobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "JobName" }),
  ),
);

export type JobName = typeof Schema_String.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof Schema_String.Type;

export const ArchiveNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ArchiveNameString" }),
  ),
);

export type ArchiveNameString = typeof Schema_String.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "KmsKeyArn" })),
);

export type KmsKeyArn = typeof Schema_String.Type;

export const ArchiveIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(66).annotate({ identifier: "ArchiveIdString" }),
  ),
);

export type ArchiveIdString = typeof Schema_String.Type;

export const IngressPointName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_7.annotate({ identifier: "IngressPointName" }),
  ),
);

export type IngressPointName = typeof Schema_String.Type;

export const IngressPointType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OPEN"), Literal("AUTH"), Literal("MTLS")]).annotate({
    identifier: "IngressPointType",
  }),
);

export type IngressPointType = "OPEN" | "AUTH" | "MTLS";

export const RuleSetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "RuleSetId" }),
  ),
);

export type RuleSetId = typeof Schema_String.Type;

export const TrafficPolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "TrafficPolicyId" }),
  ),
);

export type TrafficPolicyId = typeof Schema_String.Type;

export const TlsPolicy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REQUIRED"), Literal("OPTIONAL"), Literal("FIPS")]).annotate({
    identifier: "TlsPolicy",
  }),
);

export type TlsPolicy = "REQUIRED" | "OPTIONAL" | "FIPS";

export const IngressPointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "IngressPointId" }),
  ),
);

export type IngressPointId = typeof Schema_String.Type;

export const RelayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_8.annotate({ identifier: "RelayName" }),
  ),
);

export type RelayName = typeof Schema_String.Type;

export const RelayServerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_9.annotate({ identifier: "RelayServerName" }),
  ),
);

export type RelayServerName = typeof Schema_String.Type;

export const RelayId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_4.annotate({ identifier: "RelayId" }),
  ),
);

export type RelayId = typeof Schema_String.Type;

export const RuleSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "RuleSetName" }),
  ),
);

export type RuleSetName = typeof Schema_String.Type;

export const TrafficPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_7.annotate({ identifier: "TrafficPolicyName" }),
  ),
);

export type TrafficPolicyName = typeof Schema_String.Type;

export const AcceptAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALLOW"), Literal("DENY")]).annotate({
    identifier: "AcceptAction",
  }),
);

export type AcceptAction = "ALLOW" | "DENY";

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(3),
    isMaxCodePoints(320).annotate({ identifier: "Address" }),
  ),
);

export type Address = typeof Schema_String.Type;

export const ImportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATED"),
    Literal("PROCESSING"),
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "ImportJobStatus" }),
);

export type ImportJobStatus =
  | "CREATED"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "STOPPED";

export const ArchiveState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("PENDING_DELETION")]).annotate({
    identifier: "ArchiveState",
  }),
);

export type ArchiveState = "ACTIVE" | "PENDING_DELETION";

export const ExportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ExportId" }),
  ),
);

export type ExportId = typeof Schema_String.Type;

export const ArchiveId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(66),
    schemaPattern_10.annotate({ identifier: "ArchiveId" }),
  ),
);

export type ArchiveId = typeof Schema_String.Type;

export const Envelope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Helo: optionalKey(Schema_String),
    From: optionalKey(Schema_String),
    To: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Envelope" }),
);

export type Envelope = {
  readonly Helo?: typeof Schema_String.Type;
  readonly From?: typeof Schema_String.Type;
  readonly To?: ReadonlyArray<typeof Schema_String.Type>;
};

export const MessageBody = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: optionalKey(Schema_String),
    Html: optionalKey(Schema_String),
    MessageMalformed: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MessageBody" }),
);

export type MessageBody = {
  readonly Text?: typeof Schema_String.Type;
  readonly Html?: typeof Schema_String.Type;
  readonly MessageMalformed?: typeof Schema_Boolean.Type;
};

export const SearchId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "SearchId" }),
  ),
);

export type SearchId = typeof Schema_String.Type;

export const TrustStoreResponseOption = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EXCLUDE"), Literal("INCLUDE")]).annotate({
    identifier: "TrustStoreResponseOption",
  }),
);

export type TrustStoreResponseOption = "EXCLUDE" | "INCLUDE";

export const IngressPointStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROVISIONING"),
    Literal("DEPROVISIONING"),
    Literal("UPDATING"),
    Literal("ACTIVE"),
    Literal("CLOSED"),
    Literal("FAILED"),
    Literal("ASSOCIATED_VPC_ENDPOINT_DOES_NOT_EXIST"),
  ]).annotate({ identifier: "IngressPointStatus" }),
);

export type IngressPointStatus =
  | "PROVISIONING"
  | "DEPROVISIONING"
  | "UPDATING"
  | "ACTIVE"
  | "CLOSED"
  | "FAILED"
  | "ASSOCIATED_VPC_ENDPOINT_DOES_NOT_EXIST";

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof Schema_String.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(1011),
    schemaPattern_11.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const IngressPointStatusToUpdate = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("CLOSED")]).annotate({
    identifier: "IngressPointStatusToUpdate",
  }),
);

export type IngressPointStatusToUpdate = "ACTIVE" | "CLOSED";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const ImportDataType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CSV"), Literal("JSON")]).annotate({
    identifier: "ImportDataType",
  }),
);

export type ImportDataType = "CSV" | "JSON";

export const RetentionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("THREE_MONTHS"),
    Literal("SIX_MONTHS"),
    Literal("NINE_MONTHS"),
    Literal("ONE_YEAR"),
    Literal("EIGHTEEN_MONTHS"),
    Literal("TWO_YEARS"),
    Literal("THIRTY_MONTHS"),
    Literal("THREE_YEARS"),
    Literal("FOUR_YEARS"),
    Literal("FIVE_YEARS"),
    Literal("SIX_YEARS"),
    Literal("SEVEN_YEARS"),
    Literal("EIGHT_YEARS"),
    Literal("NINE_YEARS"),
    Literal("TEN_YEARS"),
    Literal("PERMANENT"),
  ]).annotate({ identifier: "RetentionPeriod" }),
);

export type RetentionPeriod =
  | "THREE_MONTHS"
  | "SIX_MONTHS"
  | "NINE_MONTHS"
  | "ONE_YEAR"
  | "EIGHTEEN_MONTHS"
  | "TWO_YEARS"
  | "THIRTY_MONTHS"
  | "THREE_YEARS"
  | "FOUR_YEARS"
  | "FIVE_YEARS"
  | "SIX_YEARS"
  | "SEVEN_YEARS"
  | "EIGHT_YEARS"
  | "NINE_YEARS"
  | "TEN_YEARS"
  | "PERMANENT";

export const SmtpPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(8),
    isMaxCodePoints(64),
    schemaPattern_12.annotate({ identifier: "SmtpPassword" }),
  ),
);

export type SmtpPassword = typeof Schema_String.Type;

export const SecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_13.annotate({ identifier: "SecretArn" })),
);

export type SecretArn = typeof Schema_String.Type;

export const PublicNetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpType: suspend((): Codec<IpType> => IpType).annotate({ default: "IPV4" }),
  }).annotate({ identifier: "PublicNetworkConfiguration" }),
);

export type PublicNetworkConfiguration = {
  readonly IpType: IpType;
};

export const NoAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "NoAuthentication" }),
);

export type NoAuthentication = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const RuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "RuleName" }),
  ),
);

export type RuleName = typeof Schema_String.Type;

export const ExportState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("PREPROCESSING"),
    Literal("PROCESSING"),
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("CANCELLED"),
  ]).annotate({ identifier: "ExportState" }),
);

export type ExportState =
  | "QUEUED"
  | "PREPROCESSING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export const ArchiveThreadStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLETE"), Literal("TRUNCATED")]).annotate({
    identifier: "ArchiveThreadStatus",
  }),
);

export type ArchiveThreadStatus = "COMPLETE" | "TRUNCATED";

export const SearchState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("RUNNING"),
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("CANCELLED"),
  ]).annotate({ identifier: "SearchState" }),
);

export type SearchState =
  | "QUEUED"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export const IngressPointPasswordConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SmtpPasswordVersion: optionalKey(Schema_String),
      PreviousSmtpPasswordVersion: optionalKey(Schema_String),
      PreviousSmtpPasswordExpiryTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "IngressPointPasswordConfiguration" }),
  );

export type IngressPointPasswordConfiguration = {
  readonly SmtpPasswordVersion?: typeof Schema_String.Type;
  readonly PreviousSmtpPasswordVersion?: typeof Schema_String.Type;
  readonly PreviousSmtpPasswordExpiryTimestamp?: typeof Schema_Number.Type;
};

export const AddressPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(320).annotate({ identifier: "AddressPrefix" }),
  ),
);

export type AddressPrefix = typeof Schema_String.Type;

export const RuleSetFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "RuleSetFilterValue" }),
  ),
);

export type RuleSetFilterValue = typeof Schema_String.Type;

export const IpType: Codec<IpType> = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IPV4"), Literal("DUAL_STACK")]).annotate({
    identifier: "IpType",
  }),
);

export type IpType = "IPV4" | "DUAL_STACK";

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_14.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof Schema_String.Type;

export const DropAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DropAction" }),
);

export type DropAction = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_15.annotate({ identifier: "S3Location" })),
);

export type S3Location = typeof Schema_String.Type;

export const ArchiveThreadLinkState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ROOT"),
    Literal("LINKED"),
    Literal("UNLINKED"),
    Literal("CONFLICT"),
  ]).annotate({ identifier: "ArchiveThreadLinkState" }),
);

export type ArchiveThreadLinkState =
  | "ROOT"
  | "LINKED"
  | "UNLINKED"
  | "CONFLICT";

export const CAContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(500000),
    schemaPattern_16.annotate({ identifier: "CAContent" }),
  ),
);

export type CAContent = typeof Schema_String.Type;

export const CrlContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(500000),
    schemaPattern_16.annotate({ identifier: "CrlContent" }),
  ),
);

export type CrlContent = typeof Schema_String.Type;

export const RuleBooleanOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IS_TRUE"), Literal("IS_FALSE")]).annotate({
    identifier: "RuleBooleanOperator",
  }),
);

export type RuleBooleanOperator = "IS_TRUE" | "IS_FALSE";

export const RuleStringOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQUALS"),
    Literal("NOT_EQUALS"),
    Literal("STARTS_WITH"),
    Literal("ENDS_WITH"),
    Literal("CONTAINS"),
  ]).annotate({ identifier: "RuleStringOperator" }),
);

export type RuleStringOperator =
  | "EQUALS"
  | "NOT_EQUALS"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS";

export const RuleStringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "RuleStringValue" }),
  ),
);

export type RuleStringValue = typeof Schema_String.Type;

export const RuleNumberOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQUALS"),
    Literal("NOT_EQUALS"),
    Literal("LESS_THAN"),
    Literal("GREATER_THAN"),
    Literal("LESS_THAN_OR_EQUAL"),
    Literal("GREATER_THAN_OR_EQUAL"),
  ]).annotate({ identifier: "RuleNumberOperator" }),
);

export type RuleNumberOperator =
  | "EQUALS"
  | "NOT_EQUALS"
  | "LESS_THAN"
  | "GREATER_THAN"
  | "LESS_THAN_OR_EQUAL"
  | "GREATER_THAN_OR_EQUAL";

export const RuleIpOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CIDR_MATCHES"), Literal("NOT_CIDR_MATCHES")]).annotate({
    identifier: "RuleIpOperator",
  }),
);

export type RuleIpOperator = "CIDR_MATCHES" | "NOT_CIDR_MATCHES";

export const RuleIpStringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(43),
    schemaPattern_17.annotate({ identifier: "RuleIpStringValue" }),
  ),
);

export type RuleIpStringValue = typeof Schema_String.Type;

export const RuleVerdictOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EQUALS"), Literal("NOT_EQUALS")]).annotate({
    identifier: "RuleVerdictOperator",
  }),
);

export type RuleVerdictOperator = "EQUALS" | "NOT_EQUALS";

export const RuleVerdict = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PASS"),
    Literal("FAIL"),
    Literal("GRAY"),
    Literal("PROCESSING_FAILED"),
  ]).annotate({ identifier: "RuleVerdict" }),
);

export type RuleVerdict = "PASS" | "FAIL" | "GRAY" | "PROCESSING_FAILED";

export const RuleDmarcOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EQUALS"), Literal("NOT_EQUALS")]).annotate({
    identifier: "RuleDmarcOperator",
  }),
);

export type RuleDmarcOperator = "EQUALS" | "NOT_EQUALS";

export const RuleDmarcPolicy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("QUARANTINE"), Literal("REJECT")]).annotate({
    identifier: "RuleDmarcPolicy",
  }),
);

export type RuleDmarcPolicy = "NONE" | "QUARANTINE" | "REJECT";

export const ActionFailurePolicy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONTINUE"), Literal("DROP")]).annotate({
    identifier: "ActionFailurePolicy",
  }),
);

export type ActionFailurePolicy = "CONTINUE" | "DROP";

export const IdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "IdOrArn" }),
  ),
);

export type IdOrArn = typeof Schema_String.Type;

export const MailFrom = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REPLACE"), Literal("PRESERVE")]).annotate({
    identifier: "MailFrom",
  }),
);

export type MailFrom = "REPLACE" | "PRESERVE";

export const NameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "NameOrArn" }),
  ),
);

export type NameOrArn = typeof Schema_String.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof Schema_String.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_19.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof Schema_String.Type;

export const S3Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(62),
    schemaPattern_20.annotate({ identifier: "S3Prefix" }),
  ),
);

export type S3Prefix = typeof Schema_String.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_21.annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof Schema_String.Type;

export const HeaderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_22.annotate({ identifier: "HeaderName" }),
  ),
);

export type HeaderName = typeof Schema_String.Type;

export const HeaderValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "HeaderValue" }),
  ),
);

export type HeaderValue = typeof Schema_String.Type;

export const EmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(254),
    schemaPattern_23.annotate({ identifier: "EmailAddress" }),
  ),
);

export type EmailAddress = typeof Schema_String.Type;

export const QBusinessApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_24.annotate({ identifier: "QBusinessApplicationId" }),
  ),
);

export type QBusinessApplicationId = typeof Schema_String.Type;

export const QBusinessIndexId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_24.annotate({ identifier: "QBusinessIndexId" }),
  ),
);

export type QBusinessIndexId = typeof Schema_String.Type;

export const SnsTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_25.annotate({ identifier: "SnsTopicArn" }),
  ),
);

export type SnsTopicArn = typeof Schema_String.Type;

export const SnsNotificationEncoding: Codec<SnsNotificationEncoding> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("UTF-8"), Literal("BASE64")]).annotate({
      identifier: "SnsNotificationEncoding",
    }),
  );

export type SnsNotificationEncoding = "UTF-8" | "BASE64";

export const SnsNotificationPayloadType: Codec<SnsNotificationPayloadType> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("HEADERS"), Literal("CONTENT")]).annotate({
      identifier: "SnsNotificationPayloadType",
    }),
  );

export type SnsNotificationPayloadType = "HEADERS" | "CONTENT";

export const StatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(9),
    schemaPattern_26.annotate({ identifier: "StatusCode" }),
  ),
);

export type StatusCode = typeof Schema_String.Type;

export const SmtpReplyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(3),
    schemaPattern_27.annotate({ identifier: "SmtpReplyCode" }),
  ),
);

export type SmtpReplyCode = typeof Schema_String.Type;

export const DiagnosticMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_28.annotate({ identifier: "DiagnosticMessage" }),
  ),
);

export type DiagnosticMessage = typeof Schema_String.Type;

export const BounceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(500),
    schemaPattern_29.annotate({ identifier: "BounceMessage" }),
  ),
);

export type BounceMessage = typeof Schema_String.Type;

export const LambdaFunctionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "LambdaFunctionArn" }),
  ),
);

export type LambdaFunctionArn = typeof Schema_String.Type;

export const LambdaInvocationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EVENT"), Literal("REQUEST_RESPONSE")]).annotate({
    identifier: "LambdaInvocationType",
  }),
);

export type LambdaInvocationType = "EVENT" | "REQUEST_RESPONSE";

export const ReplyFromEmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(998),
    schemaPattern_30.annotate({ identifier: "ReplyFromEmailAddress" }),
  ),
);

export type ReplyFromEmailAddress = typeof Schema_String.Type;

export const ConfigurationSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_31.annotate({ identifier: "ConfigurationSetName" }),
  ),
);

export type ConfigurationSetName = typeof Schema_String.Type;

export const IngressStringOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQUALS"),
    Literal("NOT_EQUALS"),
    Literal("STARTS_WITH"),
    Literal("ENDS_WITH"),
    Literal("CONTAINS"),
  ]).annotate({ identifier: "IngressStringOperator" }),
);

export type IngressStringOperator =
  | "EQUALS"
  | "NOT_EQUALS"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS";

export const IngressIpOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CIDR_MATCHES"), Literal("NOT_CIDR_MATCHES")]).annotate({
    identifier: "IngressIpOperator",
  }),
);

export type IngressIpOperator = "CIDR_MATCHES" | "NOT_CIDR_MATCHES";

export const Ipv4Cidr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_32.annotate({ identifier: "Ipv4Cidr" })),
);

export type Ipv4Cidr = typeof Schema_String.Type;

export const Ipv6Cidr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(49),
    schemaPattern_33.annotate({ identifier: "Ipv6Cidr" }),
  ),
);

export type Ipv6Cidr = typeof Schema_String.Type;

export const IngressTlsProtocolOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MINIMUM_TLS_VERSION"), Literal("IS")]).annotate({
    identifier: "IngressTlsProtocolOperator",
  }),
);

export type IngressTlsProtocolOperator = "MINIMUM_TLS_VERSION" | "IS";

export const IngressTlsProtocolAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("TLS1_2"), Literal("TLS1_3")]).annotate({
      identifier: "IngressTlsProtocolAttribute",
    }),
);

export type IngressTlsProtocolAttribute = "TLS1_2" | "TLS1_3";

export const IngressBooleanOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IS_TRUE"), Literal("IS_FALSE")]).annotate({
    identifier: "IngressBooleanOperator",
  }),
);

export type IngressBooleanOperator = "IS_TRUE" | "IS_FALSE";

export const ArchiveStringOperator = /* @__PURE__ */ initializeSchema(() =>
  Literal("CONTAINS").annotate({ identifier: "ArchiveStringOperator" }),
);

export type ArchiveStringOperator = "CONTAINS";

export const StringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "StringValue" }),
  ),
);

export type StringValue = typeof Schema_String.Type;

export const ArchiveBooleanOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IS_TRUE"), Literal("IS_FALSE")]).annotate({
    identifier: "ArchiveBooleanOperator",
  }),
);

export type ArchiveBooleanOperator = "IS_TRUE" | "IS_FALSE";

export const RuleBooleanEmailAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("READ_RECEIPT_REQUESTED"),
    Literal("TLS"),
    Literal("TLS_WRAPPED"),
  ]).annotate({ identifier: "RuleBooleanEmailAttribute" }),
);

export type RuleBooleanEmailAttribute =
  | "READ_RECEIPT_REQUESTED"
  | "TLS"
  | "TLS_WRAPPED";

export const RuleStringEmailAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MAIL_FROM"),
    Literal("HELO"),
    Literal("RECIPIENT"),
    Literal("SENDER"),
    Literal("FROM"),
    Literal("SUBJECT"),
    Literal("TO"),
    Literal("CC"),
  ]).annotate({ identifier: "RuleStringEmailAttribute" }),
);

export type RuleStringEmailAttribute =
  | "MAIL_FROM"
  | "HELO"
  | "RECIPIENT"
  | "SENDER"
  | "FROM"
  | "SUBJECT"
  | "TO"
  | "CC";

export const MimeHeaderAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_34.annotate({ identifier: "MimeHeaderAttribute" }),
  ),
);

export type MimeHeaderAttribute = typeof Schema_String.Type;

export const RuleClientCertificateAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CN"),
      Literal("SAN_RFC822_NAME"),
      Literal("SAN_DNS_NAME"),
      Literal("SAN_DIRECTORY_NAME"),
      Literal("SAN_UNIFORM_RESOURCE_IDENTIFIER"),
      Literal("SAN_IP_ADDRESS"),
      Literal("SAN_REGISTERED_ID"),
      Literal("SERIAL_NUMBER"),
    ]).annotate({ identifier: "RuleClientCertificateAttribute" }),
);

export type RuleClientCertificateAttribute =
  | "CN"
  | "SAN_RFC822_NAME"
  | "SAN_DNS_NAME"
  | "SAN_DIRECTORY_NAME"
  | "SAN_UNIFORM_RESOURCE_IDENTIFIER"
  | "SAN_IP_ADDRESS"
  | "SAN_REGISTERED_ID"
  | "SERIAL_NUMBER";

export const RuleNumberEmailAttribute = /* @__PURE__ */ initializeSchema(() =>
  Literal("MESSAGE_SIZE").annotate({ identifier: "RuleNumberEmailAttribute" }),
);

export type RuleNumberEmailAttribute = "MESSAGE_SIZE";

export const RuleIpEmailAttribute = /* @__PURE__ */ initializeSchema(() =>
  Literal("SOURCE_IP").annotate({ identifier: "RuleIpEmailAttribute" }),
);

export type RuleIpEmailAttribute = "SOURCE_IP";

export const RuleVerdictAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SPF"), Literal("DKIM")]).annotate({
    identifier: "RuleVerdictAttribute",
  }),
);

export type RuleVerdictAttribute = "SPF" | "DKIM";

export const IngressStringEmailAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("RECIPIENT").annotate({
      identifier: "IngressStringEmailAttribute",
    }),
);

export type IngressStringEmailAttribute = "RECIPIENT";

export const IngressIpv4Attribute = /* @__PURE__ */ initializeSchema(() =>
  Literal("SENDER_IP").annotate({ identifier: "IngressIpv4Attribute" }),
);

export type IngressIpv4Attribute = "SENDER_IP";

export const IngressIpv6Attribute = /* @__PURE__ */ initializeSchema(() =>
  Literal("SENDER_IPV6").annotate({ identifier: "IngressIpv6Attribute" }),
);

export type IngressIpv6Attribute = "SENDER_IPV6";

export const IngressTlsAttribute = /* @__PURE__ */ initializeSchema(() =>
  Literal("TLS_PROTOCOL").annotate({ identifier: "IngressTlsAttribute" }),
);

export type IngressTlsAttribute = "TLS_PROTOCOL";

export const ArchiveStringEmailAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("TO"),
      Literal("FROM"),
      Literal("CC"),
      Literal("SUBJECT"),
      Literal("MESSAGE_ID"),
      Literal("IN_REPLY_TO"),
      Literal("REFERENCES"),
      Literal("REPLY_TO"),
      Literal("ENVELOPE_TO"),
      Literal("ENVELOPE_FROM"),
    ]).annotate({ identifier: "ArchiveStringEmailAttribute" }),
);

export type ArchiveStringEmailAttribute =
  | "TO"
  | "FROM"
  | "CC"
  | "SUBJECT"
  | "MESSAGE_ID"
  | "IN_REPLY_TO"
  | "REFERENCES"
  | "REPLY_TO"
  | "ENVELOPE_TO"
  | "ENVELOPE_FROM";

export const ArchiveBooleanEmailAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("HAS_ATTACHMENTS").annotate({
      identifier: "ArchiveBooleanEmailAttribute",
    }),
);

export type ArchiveBooleanEmailAttribute = "HAS_ATTACHMENTS";

export const AnalyzerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_18.annotate({ identifier: "AnalyzerArn" })),
);

export type AnalyzerArn = typeof Schema_String.Type;

export const ResultField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_35.annotate({ identifier: "ResultField" }),
  ),
);

export type ResultField = typeof Schema_String.Type;

export const RuleAddressListEmailAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("RECIPIENT"),
      Literal("MAIL_FROM"),
      Literal("SENDER"),
      Literal("FROM"),
      Literal("TO"),
      Literal("CC"),
    ]).annotate({ identifier: "RuleAddressListEmailAttribute" }),
);

export type RuleAddressListEmailAttribute =
  | "RECIPIENT"
  | "MAIL_FROM"
  | "SENDER"
  | "FROM"
  | "TO"
  | "CC";

export const AgentRuntimeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_36.annotate({ identifier: "AgentRuntimeArn" }),
  ),
);

export type AgentRuntimeArn = typeof Schema_String.Type;

export const AgentRuntimeQualifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_31.annotate({ identifier: "AgentRuntimeQualifier" }),
  ),
);

export type AgentRuntimeQualifier = typeof Schema_String.Type;

export const AgentHarnessArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_37.annotate({ identifier: "AgentHarnessArn" }),
  ),
);

export type AgentHarnessArn = typeof Schema_String.Type;

export const AgentHarnessQualifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(48),
    schemaPattern_38.annotate({ identifier: "AgentHarnessQualifier" }),
  ),
);

export type AgentHarnessQualifier = typeof Schema_String.Type;

export const IngressAddressListEmailAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("RECIPIENT").annotate({
      identifier: "IngressAddressListEmailAttribute",
    }),
  );

export type IngressAddressListEmailAttribute = "RECIPIENT";

export const CreateAddonSubscriptionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AddonSubscriptionId: AddonSubscriptionId,
    }),
);

export type CreateAddonSubscriptionResponse = {
  readonly AddonSubscriptionId: AddonSubscriptionId;
};

export const DeleteAddonSubscriptionRequest = CreateAddonSubscriptionResponse;

export type DeleteAddonSubscriptionRequest = {
  readonly AddonSubscriptionId: AddonSubscriptionId;
};

export const GetAddonInstanceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddonSubscriptionId: optionalKey(AddonSubscriptionId),
    AddonName: optionalKey(Schema_String),
    AddonInstanceArn: optionalKey(Schema_String),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetAddonInstanceResponse = {
  readonly AddonSubscriptionId?: AddonSubscriptionId;
  readonly AddonName?: typeof Schema_String.Type;
  readonly AddonInstanceArn?: typeof Schema_String.Type;
  readonly CreatedTimestamp?: typeof Schema_Number.Type;
};

export const GetAddonSubscriptionRequest = CreateAddonSubscriptionResponse;

export type GetAddonSubscriptionRequest = {
  readonly AddonSubscriptionId: AddonSubscriptionId;
};

export const AddonSubscription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddonSubscriptionId: optionalKey(AddonSubscriptionId),
    AddonName: optionalKey(Schema_String),
    AddonSubscriptionArn: optionalKey(Schema_String),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AddonSubscription" }),
);

export type AddonSubscription = {
  readonly AddonSubscriptionId?: AddonSubscriptionId;
  readonly AddonName?: typeof Schema_String.Type;
  readonly AddonSubscriptionArn?: typeof Schema_String.Type;
  readonly CreatedTimestamp?: typeof Schema_Number.Type;
};

export const CreateAddonInstanceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AddonInstanceId: AddonInstanceId,
    }),
);

export type CreateAddonInstanceResponse = {
  readonly AddonInstanceId: AddonInstanceId;
};

export const DeleteAddonInstanceRequest = CreateAddonInstanceResponse;

export type DeleteAddonInstanceRequest = {
  readonly AddonInstanceId: AddonInstanceId;
};

export const GetAddonInstanceRequest = CreateAddonInstanceResponse;

export type GetAddonInstanceRequest = {
  readonly AddonInstanceId: AddonInstanceId;
};

export const AddonInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddonInstanceId: optionalKey(AddonInstanceId),
    AddonSubscriptionId: optionalKey(AddonSubscriptionId),
    AddonName: optionalKey(Schema_String),
    AddonInstanceArn: optionalKey(Schema_String),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AddonInstance" }),
);

export type AddonInstance = {
  readonly AddonInstanceId?: AddonInstanceId;
  readonly AddonSubscriptionId?: AddonSubscriptionId;
  readonly AddonName?: typeof Schema_String.Type;
  readonly AddonInstanceArn?: typeof Schema_String.Type;
  readonly CreatedTimestamp?: typeof Schema_Number.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    Reason: optionalKey(ValidationExceptionReason),
  }),
);

export type ValidationException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: ValidationExceptionReason;
};

export const CreateAddressListResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddressListId: AddressListId,
  }),
);

export type CreateAddressListResponse = {
  readonly AddressListId: AddressListId;
};

export const DeleteAddressListRequest = CreateAddressListResponse;

export type DeleteAddressListRequest = {
  readonly AddressListId: AddressListId;
};

export const GetAddressListRequest = CreateAddressListResponse;

export type GetAddressListRequest = {
  readonly AddressListId: AddressListId;
};

export const GetAddressListResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddressListId: AddressListId,
    AddressListArn: Schema_String,
    AddressListName: AddressListName,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetAddressListResponse = {
  readonly AddressListId: AddressListId;
  readonly AddressListArn: typeof Schema_String.Type;
  readonly AddressListName: AddressListName;
  readonly CreatedTimestamp: typeof Schema_Number.Type;
  readonly LastUpdatedTimestamp: typeof Schema_Number.Type;
};

export const AddressList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddressListId: AddressListId,
    AddressListArn: Schema_String,
    AddressListName: AddressListName,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AddressList" }),
);

export type AddressList = {
  readonly AddressListId: AddressListId;
  readonly AddressListArn: typeof Schema_String.Type;
  readonly AddressListName: AddressListName;
  readonly CreatedTimestamp: typeof Schema_Number.Type;
  readonly LastUpdatedTimestamp: typeof Schema_Number.Type;
};

export const CreateAddressListImportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: JobId,
      PreSignedUrl: Schema_String.annotate({ format: "password" }),
    }),
  );

export type CreateAddressListImportJobResponse = {
  readonly JobId: JobId;
  readonly PreSignedUrl: typeof Schema_String.Type;
};

export const GetAddressListImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: JobId,
    }),
);

export type GetAddressListImportJobRequest = {
  readonly JobId: JobId;
};

export const StartAddressListImportJobRequest = GetAddressListImportJobRequest;

export type StartAddressListImportJobRequest = {
  readonly JobId: JobId;
};

export const StopAddressListImportJobRequest = GetAddressListImportJobRequest;

export type StopAddressListImportJobRequest = {
  readonly JobId: JobId;
};

export const CreateArchiveResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveId: ArchiveIdString,
  }),
);

export type CreateArchiveResponse = {
  readonly ArchiveId: ArchiveIdString;
};

export const DeleteArchiveRequest = CreateArchiveResponse;

export type DeleteArchiveRequest = {
  readonly ArchiveId: ArchiveIdString;
};

export const GetArchiveRequest = CreateArchiveResponse;

export type GetArchiveRequest = {
  readonly ArchiveId: ArchiveIdString;
};

export const CreateRuleSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleSetId: RuleSetId,
  }),
);

export type CreateRuleSetResponse = {
  readonly RuleSetId: RuleSetId;
};

export const DeleteRuleSetRequest = CreateRuleSetResponse;

export type DeleteRuleSetRequest = {
  readonly RuleSetId: RuleSetId;
};

export const GetRuleSetRequest = CreateRuleSetResponse;

export type GetRuleSetRequest = {
  readonly RuleSetId: RuleSetId;
};

export const CreateTrafficPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrafficPolicyId: TrafficPolicyId,
    }),
);

export type CreateTrafficPolicyResponse = {
  readonly TrafficPolicyId: TrafficPolicyId;
};

export const DeleteTrafficPolicyRequest = CreateTrafficPolicyResponse;

export type DeleteTrafficPolicyRequest = {
  readonly TrafficPolicyId: TrafficPolicyId;
};

export const GetTrafficPolicyRequest = CreateTrafficPolicyResponse;

export type GetTrafficPolicyRequest = {
  readonly TrafficPolicyId: TrafficPolicyId;
};

export const CreateIngressPointResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngressPointId: IngressPointId,
  }),
);

export type CreateIngressPointResponse = {
  readonly IngressPointId: IngressPointId;
};

export const DeleteIngressPointRequest = CreateIngressPointResponse;

export type DeleteIngressPointRequest = {
  readonly IngressPointId: IngressPointId;
};

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IngressPointId: optionalKey(IngressPointId),
    TrafficPolicyId: optionalKey(TrafficPolicyId),
    RuleSetId: optionalKey(RuleSetId),
    SenderHostname: optionalKey(Schema_String),
    SenderIpAddress: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    TlsCipherSuite: optionalKey(Schema_String),
    TlsProtocol: optionalKey(Schema_String),
    SendingMethod: optionalKey(Schema_String),
    SourceIdentity: optionalKey(Schema_String),
    SendingPool: optionalKey(Schema_String),
    ConfigurationSet: optionalKey(Schema_String),
    SourceArn: optionalKey(Schema_String),
  }).annotate({ identifier: "Metadata" }),
);

export type Metadata = {
  readonly Timestamp?: typeof Schema_Number.Type;
  readonly IngressPointId?: IngressPointId;
  readonly TrafficPolicyId?: TrafficPolicyId;
  readonly RuleSetId?: RuleSetId;
  readonly SenderHostname?: typeof Schema_String.Type;
  readonly SenderIpAddress?: typeof Schema_String.Type;
  readonly TlsCipherSuite?: typeof Schema_String.Type;
  readonly TlsProtocol?: typeof Schema_String.Type;
  readonly SendingMethod?: typeof Schema_String.Type;
  readonly SourceIdentity?: typeof Schema_String.Type;
  readonly SendingPool?: typeof Schema_String.Type;
  readonly ConfigurationSet?: typeof Schema_String.Type;
  readonly SourceArn?: typeof Schema_String.Type;
};

export const CreateRelayResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RelayId: RelayId,
  }),
);

export type CreateRelayResponse = {
  readonly RelayId: RelayId;
};

export const DeleteRelayRequest = CreateRelayResponse;

export type DeleteRelayRequest = {
  readonly RelayId: RelayId;
};

export const GetRelayRequest = CreateRelayResponse;

export type GetRelayRequest = {
  readonly RelayId: RelayId;
};

export const Relay = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RelayId: optionalKey(RelayId),
    RelayName: optionalKey(RelayName),
    LastModifiedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Relay" }),
);

export type Relay = {
  readonly RelayId?: RelayId;
  readonly RelayName?: RelayName;
  readonly LastModifiedTimestamp?: typeof Schema_Number.Type;
};

export const RuleSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleSetId: optionalKey(RuleSetId),
    RuleSetName: optionalKey(RuleSetName),
    LastModificationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RuleSet" }),
);

export type RuleSet = {
  readonly RuleSetId?: RuleSetId;
  readonly RuleSetName?: RuleSetName;
  readonly LastModificationDate?: typeof Schema_Number.Type;
};

export const TrafficPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrafficPolicyName: TrafficPolicyName,
    TrafficPolicyId: TrafficPolicyId,
    DefaultAction: AcceptAction,
  }).annotate({ identifier: "TrafficPolicy" }),
);

export type TrafficPolicy = {
  readonly TrafficPolicyName: TrafficPolicyName;
  readonly TrafficPolicyId: TrafficPolicyId;
  readonly DefaultAction: AcceptAction;
};

export const DeregisterMemberFromAddressListRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AddressListId: AddressListId,
      Address: Address,
    }),
  );

export type DeregisterMemberFromAddressListRequest = {
  readonly AddressListId: AddressListId;
  readonly Address: Address;
};

export const GetMemberOfAddressListRequest =
  DeregisterMemberFromAddressListRequest;

export type GetMemberOfAddressListRequest = {
  readonly AddressListId: AddressListId;
  readonly Address: Address;
};

export const GetMemberOfAddressListResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Address: Address,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type GetMemberOfAddressListResponse = {
  readonly Address: Address;
  readonly CreatedTimestamp: typeof Schema_Number.Type;
};

export const RegisterMemberToAddressListRequest =
  DeregisterMemberFromAddressListRequest;

export type RegisterMemberToAddressListRequest = {
  readonly AddressListId: AddressListId;
  readonly Address: Address;
};

export const SavedAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address: Address,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "SavedAddress" }),
);

export type SavedAddress = {
  readonly Address: Address;
  readonly CreatedTimestamp: typeof Schema_Number.Type;
};

export const Archive = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveId: ArchiveIdString,
    ArchiveName: optionalKey(ArchiveNameString),
    ArchiveState: optionalKey(ArchiveState),
    LastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Archive" }),
);

export type Archive = {
  readonly ArchiveId: ArchiveIdString;
  readonly ArchiveName?: ArchiveNameString;
  readonly ArchiveState?: ArchiveState;
  readonly LastUpdatedTimestamp?: typeof Schema_Number.Type;
};

export const GetArchiveExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportId: ExportId,
  }),
);

export type GetArchiveExportRequest = {
  readonly ExportId: ExportId;
};

export const StartArchiveExportResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportId: optionalKey(ExportId),
  }),
);

export type StartArchiveExportResponse = {
  readonly ExportId?: ExportId;
};

export const StopArchiveExportRequest = GetArchiveExportRequest;

export type StopArchiveExportRequest = {
  readonly ExportId: ExportId;
};

export const Row = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchivedMessageId: optionalKey(Schema_String),
    ReceivedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Date: optionalKey(Schema_String),
    To: optionalKey(Schema_String),
    From: optionalKey(Schema_String),
    Cc: optionalKey(Schema_String),
    Subject: optionalKey(Schema_String),
    MessageId: optionalKey(Schema_String),
    HasAttachments: optionalKey(Schema_Boolean),
    ReceivedHeaders: optionalKey(Schema_Array(Schema_String)),
    InReplyTo: optionalKey(Schema_String),
    ReplyTo: optionalKey(Schema_Array(Schema_String).check(isMaxLength(100))),
    References: optionalKey(
      Schema_Array(Schema_String).check(isMaxLength(100)),
    ),
    XMailer: optionalKey(Schema_String),
    XOriginalMailer: optionalKey(Schema_String),
    XPriority: optionalKey(Schema_String),
    IngressPointId: optionalKey(IngressPointId),
    SenderHostname: optionalKey(Schema_String),
    SenderIpAddress: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    Envelope: optionalKey(Envelope),
    SourceArn: optionalKey(Schema_String),
  }).annotate({ identifier: "Row" }),
);

export type Row = {
  readonly ArchivedMessageId?: typeof Schema_String.Type;
  readonly ReceivedTimestamp?: typeof Schema_Number.Type;
  readonly Date?: typeof Schema_String.Type;
  readonly To?: typeof Schema_String.Type;
  readonly From?: typeof Schema_String.Type;
  readonly Cc?: typeof Schema_String.Type;
  readonly Subject?: typeof Schema_String.Type;
  readonly MessageId?: typeof Schema_String.Type;
  readonly HasAttachments?: typeof Schema_Boolean.Type;
  readonly ReceivedHeaders?: ReadonlyArray<typeof Schema_String.Type>;
  readonly InReplyTo?: typeof Schema_String.Type;
  readonly ReplyTo?: ReadonlyArray<typeof Schema_String.Type>;
  readonly References?: ReadonlyArray<typeof Schema_String.Type>;
  readonly XMailer?: typeof Schema_String.Type;
  readonly XOriginalMailer?: typeof Schema_String.Type;
  readonly XPriority?: typeof Schema_String.Type;
  readonly IngressPointId?: IngressPointId;
  readonly SenderHostname?: typeof Schema_String.Type;
  readonly SenderIpAddress?: typeof Schema_String.Type;
  readonly Envelope?: Envelope;
  readonly SourceArn?: typeof Schema_String.Type;
};

export const GetArchiveMessageContentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Body: optionalKey(MessageBody),
    }),
  );

export type GetArchiveMessageContentResponse = {
  readonly Body?: MessageBody;
};

export const GetArchiveSearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SearchId: SearchId,
  }),
);

export type GetArchiveSearchRequest = {
  readonly SearchId: SearchId;
};

export const GetArchiveSearchResultsRequest = GetArchiveSearchRequest;

export type GetArchiveSearchResultsRequest = {
  readonly SearchId: SearchId;
};

export const StartArchiveSearchResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SearchId: optionalKey(SearchId),
  }),
);

export type StartArchiveSearchResponse = {
  readonly SearchId?: SearchId;
};

export const StopArchiveSearchRequest = GetArchiveSearchRequest;

export type StopArchiveSearchRequest = {
  readonly SearchId: SearchId;
};

export const GetIngressPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngressPointId: IngressPointId,
    IncludeTrustStoreContents: optionalKey(TrustStoreResponseOption),
  }),
);

export type GetIngressPointRequest = {
  readonly IngressPointId: IngressPointId;
  readonly IncludeTrustStoreContents?: TrustStoreResponseOption;
};

export const IngressPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngressPointName: IngressPointName,
    IngressPointId: IngressPointId,
    Status: IngressPointStatus,
    Type: IngressPointType,
    ARecord: optionalKey(Schema_String),
    RuleSetId: optionalKey(RuleSetId),
    TrafficPolicyId: optionalKey(TrafficPolicyId),
  }).annotate({ identifier: "IngressPoint" }),
);

export type IngressPoint = {
  readonly IngressPointName: IngressPointName;
  readonly IngressPointId: IngressPointId;
  readonly Status: IngressPointStatus;
  readonly Type: IngressPointType;
  readonly ARecord?: typeof Schema_String.Type;
  readonly RuleSetId?: RuleSetId;
  readonly TrafficPolicyId?: TrafficPolicyId;
};

export const ListAddonInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationToken),
    PageSize: optionalKey(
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
  }),
);

export type ListAddonInstancesRequest = {
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const ListAddonSubscriptionsRequest = ListAddonInstancesRequest;

export type ListAddonSubscriptionsRequest = {
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const ListAddressListImportJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AddressListId: AddressListId,
      NextToken: optionalKey(PaginationToken),
      PageSize: optionalKey(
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
    }),
  );

export type ListAddressListImportJobsRequest = {
  readonly AddressListId: AddressListId;
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const ListAddressListsRequest = ListAddonInstancesRequest;

export type ListAddressListsRequest = {
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const ListArchiveExportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveId: ArchiveId,
    NextToken: optionalKey(PaginationToken),
    PageSize: optionalKey(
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
  }),
);

export type ListArchiveExportsRequest = {
  readonly ArchiveId: ArchiveId;
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const ListArchiveSearchesRequest = ListArchiveExportsRequest;

export type ListArchiveSearchesRequest = {
  readonly ArchiveId: ArchiveId;
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const ListArchivesRequest = ListAddonInstancesRequest;

export type ListArchivesRequest = {
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const ListIngressPointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PageSize: optionalKey(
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
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListIngressPointsRequest = {
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListRelaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListRelaysRequest = {
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListTrafficPoliciesRequest = ListIngressPointsRequest;

export type ListTrafficPoliciesRequest = {
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceArn: TaggableResourceArn;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: TaggableResourceArn;
  readonly TagKeys: ReadonlyArray<TagKey>;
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

export const ImportDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImportDataType: ImportDataType,
  }).annotate({ identifier: "ImportDataFormat" }),
);

export type ImportDataFormat = {
  readonly ImportDataType: ImportDataType;
};

export const ArchiveRetention = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        RetentionPeriod: RetentionPeriod,
      }).annotate({ title: "RetentionPeriod" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ArchiveRetention" }),
);

export type ArchiveRetention = {
  readonly RetentionPeriod: RetentionPeriod;
};

export const RelayAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        SecretArn: SecretArn,
      }).annotate({ title: "SecretArn" }),
      Struct({
        NoAuthentication: NoAuthentication,
      }).annotate({ title: "NoAuthentication" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RelayAuthentication" }),
);

export type RelayAuthentication =
  | {
      readonly SecretArn: SecretArn;
    }
  | {
      readonly NoAuthentication: NoAuthentication;
    };

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubmissionTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: optionalKey(ExportState),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = {
  readonly SubmissionTimestamp?: typeof Schema_Number.Type;
  readonly CompletionTimestamp?: typeof Schema_Number.Type;
  readonly State?: ExportState;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const SearchStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubmissionTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: optionalKey(SearchState),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "SearchStatus" }),
);

export type SearchStatus = {
  readonly SubmissionTimestamp?: typeof Schema_Number.Type;
  readonly CompletionTimestamp?: typeof Schema_Number.Type;
  readonly State?: SearchState;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const AddressFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddressPrefix: optionalKey(AddressPrefix),
  }).annotate({ identifier: "AddressFilter" }),
);

export type AddressFilter = {
  readonly AddressPrefix?: AddressPrefix;
};

export const RuleSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RuleSetFilterValue).check(
    isPropertyNames(Literal("CONTAINS_ACTION_TYPE")).annotate({
      identifier: "RuleSetFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RuleSetFilter = Readonly<
  Record<typeof Schema_String.Type, RuleSetFilterValue>
>;

export const PrivateNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcEndpointId: VpcEndpointId,
    }).annotate({ identifier: "PrivateNetworkConfiguration" }),
);

export type PrivateNetworkConfiguration = {
  readonly VpcEndpointId: VpcEndpointId;
};

export const S3ExportDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3Location: optionalKey(S3Location),
    }).annotate({ identifier: "S3ExportDestinationConfiguration" }),
  );

export type S3ExportDestinationConfiguration = {
  readonly S3Location?: S3Location;
};

export const ArchiveThreadMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchivedMessageId: Schema_String,
    ParentArchivedMessageId: optionalKey(Schema_String),
    ReceivedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LinkState: ArchiveThreadLinkState,
  }).annotate({ identifier: "ArchiveThreadMessage" }),
);

export type ArchiveThreadMessage = {
  readonly ArchivedMessageId: typeof Schema_String.Type;
  readonly ParentArchivedMessageId?: typeof Schema_String.Type;
  readonly ReceivedTimestamp: typeof Schema_Number.Type;
  readonly LinkState: ArchiveThreadLinkState;
};

export const TrustStore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CAContent: CAContent,
    CrlContent: optionalKey(CrlContent),
    KmsKeyArn: optionalKey(KmsKeyArn),
  }).annotate({ identifier: "TrustStore" }),
);

export type TrustStore = {
  readonly CAContent: CAContent;
  readonly CrlContent?: CrlContent;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const RuleDmarcExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Operator: RuleDmarcOperator,
    Values: Schema_Array(RuleDmarcPolicy).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "RuleDmarcExpression" }),
);

export type RuleDmarcExpression = {
  readonly Operator: RuleDmarcOperator;
  readonly Values: ReadonlyArray<RuleDmarcPolicy>;
};

export const RelayAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    Relay: IdOrArn,
    MailFrom: optionalKey(MailFrom),
  }).annotate({ identifier: "RelayAction" }),
);

export type RelayAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly Relay: IdOrArn;
  readonly MailFrom?: MailFrom;
};

export const ArchiveAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    TargetArchive: NameOrArn,
  }).annotate({ identifier: "ArchiveAction" }),
);

export type ArchiveAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly TargetArchive: NameOrArn;
};

export const SendAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    RoleArn: IamRoleArn,
  }).annotate({ identifier: "SendAction" }),
);

export type SendAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly RoleArn: IamRoleArn;
};

export const DeliverToMailboxAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    MailboxArn: NameOrArn,
    RoleArn: IamRoleArn,
  }).annotate({ identifier: "DeliverToMailboxAction" }),
);

export type DeliverToMailboxAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly MailboxArn: NameOrArn;
  readonly RoleArn: IamRoleArn;
};

export const S3Action = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    RoleArn: IamRoleArn,
    S3Bucket: S3Bucket,
    S3Prefix: optionalKey(S3Prefix),
    S3SseKmsKeyId: optionalKey(KmsKeyId),
  }).annotate({ identifier: "S3Action" }),
);

export type S3Action = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly RoleArn: IamRoleArn;
  readonly S3Bucket: S3Bucket;
  readonly S3Prefix?: S3Prefix;
  readonly S3SseKmsKeyId?: KmsKeyId;
};

export const AddHeaderAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HeaderName: HeaderName,
    HeaderValue: HeaderValue,
  }).annotate({ identifier: "AddHeaderAction" }),
);

export type AddHeaderAction = {
  readonly HeaderName: HeaderName;
  readonly HeaderValue: HeaderValue;
};

export const ReplaceRecipientAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplaceWith: optionalKey(
      Schema_Array(EmailAddress).check(
        isMinLength(1),
        isMaxLength(100),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "ReplaceRecipientAction" }),
);

export type ReplaceRecipientAction = {
  readonly ReplaceWith?: ReadonlyArray<EmailAddress>;
};

export const DeliverToQBusinessAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    ApplicationId: QBusinessApplicationId,
    IndexId: QBusinessIndexId,
    RoleArn: IamRoleArn,
  }).annotate({ identifier: "DeliverToQBusinessAction" }),
);

export type DeliverToQBusinessAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly ApplicationId: QBusinessApplicationId;
  readonly IndexId: QBusinessIndexId;
  readonly RoleArn: IamRoleArn;
};

export const SnsAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    TopicArn: SnsTopicArn,
    RoleArn: IamRoleArn,
    Encoding: optionalKey(
      suspend(
        (): Codec<SnsNotificationEncoding> => SnsNotificationEncoding,
      ).annotate({ default: "UTF-8" }),
    ),
    PayloadType: optionalKey(
      suspend(
        (): Codec<SnsNotificationPayloadType> => SnsNotificationPayloadType,
      ).annotate({ default: "CONTENT" }),
    ),
  }).annotate({ identifier: "SnsAction" }),
);

export type SnsAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly TopicArn: SnsTopicArn;
  readonly RoleArn: IamRoleArn;
  readonly Encoding?: SnsNotificationEncoding;
  readonly PayloadType?: SnsNotificationPayloadType;
};

export const BounceAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    RoleArn: IamRoleArn,
    Sender: EmailAddress,
    StatusCode: StatusCode,
    SmtpReplyCode: SmtpReplyCode,
    DiagnosticMessage: DiagnosticMessage,
    Message: optionalKey(BounceMessage),
  }).annotate({ identifier: "BounceAction" }),
);

export type BounceAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly RoleArn: IamRoleArn;
  readonly Sender: EmailAddress;
  readonly StatusCode: StatusCode;
  readonly SmtpReplyCode: SmtpReplyCode;
  readonly DiagnosticMessage: DiagnosticMessage;
  readonly Message?: BounceMessage;
};

export const LambdaReplyEngine = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionArn: LambdaFunctionArn,
  }).annotate({ identifier: "LambdaReplyEngine" }),
);

export type LambdaReplyEngine = {
  readonly FunctionArn: LambdaFunctionArn;
};

export const InvokeLambdaAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    FunctionArn: LambdaFunctionArn,
    InvocationType: LambdaInvocationType,
    RoleArn: IamRoleArn,
    RetryTimeMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
  }).annotate({ identifier: "InvokeLambdaAction" }),
);

export type InvokeLambdaAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly FunctionArn: LambdaFunctionArn;
  readonly InvocationType: LambdaInvocationType;
  readonly RoleArn: IamRoleArn;
  readonly RetryTimeMinutes?: typeof Schema_Number.Type;
};

export const RuleNumberToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: RuleNumberEmailAttribute,
      }).annotate({ title: "Attribute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleNumberToEvaluate" }),
);

export type RuleNumberToEvaluate = {
  readonly Attribute: RuleNumberEmailAttribute;
};

export const RuleIpToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: RuleIpEmailAttribute,
      }).annotate({ title: "Attribute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleIpToEvaluate" }),
);

export type RuleIpToEvaluate = {
  readonly Attribute: RuleIpEmailAttribute;
};

export const IngressIpToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: IngressIpv4Attribute,
      }).annotate({ title: "Attribute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IngressIpToEvaluate" }),
);

export type IngressIpToEvaluate = {
  readonly Attribute: IngressIpv4Attribute;
};

export const IngressIpv6ToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: IngressIpv6Attribute,
      }).annotate({ title: "Attribute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IngressIpv6ToEvaluate" }),
);

export type IngressIpv6ToEvaluate = {
  readonly Attribute: IngressIpv6Attribute;
};

export const IngressTlsProtocolToEvaluate = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          Attribute: IngressTlsAttribute,
        }).annotate({ title: "Attribute" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IngressTlsProtocolToEvaluate" }),
);

export type IngressTlsProtocolToEvaluate = {
  readonly Attribute: IngressTlsAttribute;
};

export const ArchiveStringToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: ArchiveStringEmailAttribute,
      }).annotate({ title: "Attribute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ArchiveStringToEvaluate" }),
);

export type ArchiveStringToEvaluate = {
  readonly Attribute: ArchiveStringEmailAttribute;
};

export const ArchiveBooleanToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: ArchiveBooleanEmailAttribute,
      }).annotate({ title: "Attribute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ArchiveBooleanToEvaluate" }),
);

export type ArchiveBooleanToEvaluate = {
  readonly Attribute: ArchiveBooleanEmailAttribute;
};

export const Analysis = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Analyzer: AnalyzerArn,
    ResultField: ResultField,
  }).annotate({ identifier: "Analysis" }),
);

export type Analysis = {
  readonly Analyzer: AnalyzerArn;
  readonly ResultField: ResultField;
};

export const IngressAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Analyzer: AnalyzerArn,
    ResultField: ResultField,
  }).annotate({ identifier: "IngressAnalysis" }),
);

export type IngressAnalysis = {
  readonly Analyzer: AnalyzerArn;
  readonly ResultField: ResultField;
};

export const RuleIsInAddressList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attribute: RuleAddressListEmailAttribute,
    AddressLists: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(1),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "RuleIsInAddressList" }),
);

export type RuleIsInAddressList = {
  readonly Attribute: RuleAddressListEmailAttribute;
  readonly AddressLists: ReadonlyArray<typeof Schema_String.Type>;
};

export const AgentCoreRuntimeReplyEngine = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AgentRuntimeArn: AgentRuntimeArn,
      RuntimeQualifier: optionalKey(AgentRuntimeQualifier),
    }).annotate({ identifier: "AgentCoreRuntimeReplyEngine" }),
);

export type AgentCoreRuntimeReplyEngine = {
  readonly AgentRuntimeArn: AgentRuntimeArn;
  readonly RuntimeQualifier?: AgentRuntimeQualifier;
};

export const AgentCoreHarnessReplyEngine = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AgentHarnessArn: AgentHarnessArn,
      HarnessQualifier: optionalKey(AgentHarnessQualifier),
    }).annotate({ identifier: "AgentCoreHarnessReplyEngine" }),
);

export type AgentCoreHarnessReplyEngine = {
  readonly AgentHarnessArn: AgentHarnessArn;
  readonly HarnessQualifier?: AgentHarnessQualifier;
};

export const IngressIsInAddressList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attribute: IngressAddressListEmailAttribute,
    AddressLists: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(1),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "IngressIsInAddressList" }),
);

export type IngressIsInAddressList = {
  readonly Attribute: IngressAddressListEmailAttribute;
  readonly AddressLists: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListAddonSubscriptionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AddonSubscriptions: optionalKey(Schema_Array(AddonSubscription)),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type ListAddonSubscriptionsResponse = {
  readonly AddonSubscriptions?: ReadonlyArray<AddonSubscription>;
  readonly NextToken?: PaginationToken;
};

export const ListAddonInstancesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddonInstances: optionalKey(Schema_Array(AddonInstance)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListAddonInstancesResponse = {
  readonly AddonInstances?: ReadonlyArray<AddonInstance>;
  readonly NextToken?: PaginationToken;
};

export const ListAddressListsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddressLists: Schema_Array(AddressList),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListAddressListsResponse = {
  readonly AddressLists: ReadonlyArray<AddressList>;
  readonly NextToken?: PaginationToken;
};

export const ListRelaysResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Relays: Schema_Array(Relay),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListRelaysResponse = {
  readonly Relays: ReadonlyArray<Relay>;
  readonly NextToken?: PaginationToken;
};

export const ListRuleSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleSets: Schema_Array(RuleSet),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListRuleSetsResponse = {
  readonly RuleSets: ReadonlyArray<RuleSet>;
  readonly NextToken?: PaginationToken;
};

export const ListTrafficPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrafficPolicies: optionalKey(Schema_Array(TrafficPolicy)),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type ListTrafficPoliciesResponse = {
  readonly TrafficPolicies?: ReadonlyArray<TrafficPolicy>;
  readonly NextToken?: PaginationToken;
};

export const ListMembersOfAddressListResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Addresses: Schema_Array(SavedAddress),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListMembersOfAddressListResponse = {
  readonly Addresses: ReadonlyArray<SavedAddress>;
  readonly NextToken?: PaginationToken;
};

export const ListArchivesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Archives: Schema_Array(Archive),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListArchivesResponse = {
  readonly Archives: ReadonlyArray<Archive>;
  readonly NextToken?: PaginationToken;
};

export const GetArchiveSearchResultsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Rows: optionalKey(Schema_Array(Row)),
    }),
);

export type GetArchiveSearchResultsResponse = {
  readonly Rows?: ReadonlyArray<Row>;
};

export const ListIngressPointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngressPoints: optionalKey(Schema_Array(IngressPoint)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListIngressPointsResponse = {
  readonly IngressPoints?: ReadonlyArray<IngressPoint>;
  readonly NextToken?: PaginationToken;
};

export const CreateAddonInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(IdempotencyToken),
    AddonSubscriptionId: AddonSubscriptionId,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateAddonInstanceRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly AddonSubscriptionId: AddonSubscriptionId;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateAddonSubscriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(IdempotencyToken),
      AddonName: Schema_String,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type CreateAddonSubscriptionRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly AddonName: typeof Schema_String.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateAddressListRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(IdempotencyToken),
    AddressListName: AddressListName,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateAddressListRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly AddressListName: AddressListName;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: TaggableResourceArn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateAddressListImportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(IdempotencyToken),
      AddressListId: AddressListId,
      Name: JobName,
      ImportDataFormat: ImportDataFormat,
    }),
  );

export type CreateAddressListImportJobRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly AddressListId: AddressListId;
  readonly Name: JobName;
  readonly ImportDataFormat: ImportDataFormat;
};

export const GetAddressListImportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: JobId,
      Name: JobName,
      Status: ImportJobStatus,
      PreSignedUrl: Schema_String.annotate({ format: "password" }),
      ImportedItemsCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      FailedItemsCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      ImportDataFormat: ImportDataFormat,
      AddressListId: AddressListId,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StartTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Error: optionalKey(Schema_String),
    }),
);

export type GetAddressListImportJobResponse = {
  readonly JobId: JobId;
  readonly Name: JobName;
  readonly Status: ImportJobStatus;
  readonly PreSignedUrl: typeof Schema_String.Type;
  readonly ImportedItemsCount?: typeof Schema_Number.Type;
  readonly FailedItemsCount?: typeof Schema_Number.Type;
  readonly ImportDataFormat: ImportDataFormat;
  readonly AddressListId: AddressListId;
  readonly CreatedTimestamp: typeof Schema_Number.Type;
  readonly StartTimestamp?: typeof Schema_Number.Type;
  readonly CompletedTimestamp?: typeof Schema_Number.Type;
  readonly Error?: typeof Schema_String.Type;
};

export const ImportJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: JobId,
    Name: JobName,
    Status: ImportJobStatus,
    PreSignedUrl: Schema_String.annotate({ format: "password" }),
    ImportedItemsCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    FailedItemsCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ImportDataFormat: ImportDataFormat,
    AddressListId: AddressListId,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Error: optionalKey(Schema_String),
  }).annotate({ identifier: "ImportJob" }),
);

export type ImportJob = {
  readonly JobId: JobId;
  readonly Name: JobName;
  readonly Status: ImportJobStatus;
  readonly PreSignedUrl: typeof Schema_String.Type;
  readonly ImportedItemsCount?: typeof Schema_Number.Type;
  readonly FailedItemsCount?: typeof Schema_Number.Type;
  readonly ImportDataFormat: ImportDataFormat;
  readonly AddressListId: AddressListId;
  readonly CreatedTimestamp: typeof Schema_Number.Type;
  readonly StartTimestamp?: typeof Schema_Number.Type;
  readonly CompletedTimestamp?: typeof Schema_Number.Type;
  readonly Error?: typeof Schema_String.Type;
};

export const CreateArchiveRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(IdempotencyToken),
    ArchiveName: ArchiveNameString,
    Retention: optionalKey(ArchiveRetention),
    KmsKeyArn: optionalKey(KmsKeyArn),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateArchiveRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly ArchiveName: ArchiveNameString;
  readonly Retention?: ArchiveRetention;
  readonly KmsKeyArn?: KmsKeyArn;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetArchiveResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveId: ArchiveIdString,
    ArchiveName: ArchiveNameString,
    ArchiveArn: Schema_String,
    ArchiveState: ArchiveState,
    Retention: ArchiveRetention,
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    KmsKeyArn: optionalKey(KmsKeyArn),
  }),
);

export type GetArchiveResponse = {
  readonly ArchiveId: ArchiveIdString;
  readonly ArchiveName: ArchiveNameString;
  readonly ArchiveArn: typeof Schema_String.Type;
  readonly ArchiveState: ArchiveState;
  readonly Retention: ArchiveRetention;
  readonly CreatedTimestamp?: typeof Schema_Number.Type;
  readonly LastUpdatedTimestamp?: typeof Schema_Number.Type;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const UpdateArchiveRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveId: ArchiveIdString,
    ArchiveName: optionalKey(ArchiveNameString),
    Retention: optionalKey(ArchiveRetention),
  }),
);

export type UpdateArchiveRequest = {
  readonly ArchiveId: ArchiveIdString;
  readonly ArchiveName?: ArchiveNameString;
  readonly Retention?: ArchiveRetention;
};

export const CreateRelayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(IdempotencyToken),
    RelayName: RelayName,
    ServerName: RelayServerName,
    ServerPort: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    Authentication: RelayAuthentication,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateRelayRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly RelayName: RelayName;
  readonly ServerName: RelayServerName;
  readonly ServerPort: typeof Schema_Number.Type;
  readonly Authentication: RelayAuthentication;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetRelayResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RelayId: RelayId,
    RelayArn: optionalKey(Schema_String),
    RelayName: optionalKey(RelayName),
    ServerName: optionalKey(RelayServerName),
    ServerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Authentication: optionalKey(RelayAuthentication),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetRelayResponse = {
  readonly RelayId: RelayId;
  readonly RelayArn?: typeof Schema_String.Type;
  readonly RelayName?: RelayName;
  readonly ServerName?: RelayServerName;
  readonly ServerPort?: typeof Schema_Number.Type;
  readonly Authentication?: RelayAuthentication;
  readonly CreatedTimestamp?: typeof Schema_Number.Type;
  readonly LastModifiedTimestamp?: typeof Schema_Number.Type;
};

export const UpdateRelayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RelayId: RelayId,
    RelayName: optionalKey(RelayName),
    ServerName: optionalKey(RelayServerName),
    ServerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Authentication: optionalKey(RelayAuthentication),
  }),
);

export type UpdateRelayRequest = {
  readonly RelayId: RelayId;
  readonly RelayName?: RelayName;
  readonly ServerName?: RelayServerName;
  readonly ServerPort?: typeof Schema_Number.Type;
  readonly Authentication?: RelayAuthentication;
};

export const ExportSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportId: optionalKey(ExportId),
    Status: optionalKey(ExportStatus),
  }).annotate({ identifier: "ExportSummary" }),
);

export type ExportSummary = {
  readonly ExportId?: ExportId;
  readonly Status?: ExportStatus;
};

export const SearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SearchId: optionalKey(SearchId),
    Status: optionalKey(SearchStatus),
  }).annotate({ identifier: "SearchSummary" }),
);

export type SearchSummary = {
  readonly SearchId?: SearchId;
  readonly Status?: SearchStatus;
};

export const ListMembersOfAddressListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AddressListId: AddressListId,
      Filter: optionalKey(AddressFilter),
      NextToken: optionalKey(PaginationToken),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type ListMembersOfAddressListRequest = {
  readonly AddressListId: AddressListId;
  readonly Filter?: AddressFilter;
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const ListRuleSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filter: optionalKey(RuleSetFilter),
    NextToken: optionalKey(PaginationToken),
    PageSize: optionalKey(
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
  }),
);

export type ListRuleSetsRequest = {
  readonly Filter?: RuleSetFilter;
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PublicNetworkConfiguration: PublicNetworkConfiguration,
      }).annotate({ title: "PublicNetworkConfiguration" }),
      Struct({
        PrivateNetworkConfiguration: PrivateNetworkConfiguration,
      }).annotate({ title: "PrivateNetworkConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration =
  | {
      readonly PublicNetworkConfiguration: PublicNetworkConfiguration;
    }
  | {
      readonly PrivateNetworkConfiguration: PrivateNetworkConfiguration;
    };

export const ExportDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          S3: S3ExportDestinationConfiguration,
        }).annotate({ title: "S3" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ExportDestinationConfiguration" }),
);

export type ExportDestinationConfiguration = {
  readonly S3: S3ExportDestinationConfiguration;
};

export const ArchiveMessageThread = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ArchiveThreadStatus,
    Messages: Schema_Array(ArchiveThreadMessage).check(isMaxLength(100)),
  }).annotate({ identifier: "ArchiveMessageThread" }),
);

export type ArchiveMessageThread = {
  readonly Status: ArchiveThreadStatus;
  readonly Messages: ReadonlyArray<ArchiveThreadMessage>;
};

export const TlsAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrustStore: optionalKey(TrustStore),
  }).annotate({ identifier: "TlsAuthConfiguration" }),
);

export type TlsAuthConfiguration = {
  readonly TrustStore?: TrustStore;
};

export const RuleNumberExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: RuleNumberToEvaluate,
    Operator: RuleNumberOperator,
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RuleNumberExpression" }),
);

export type RuleNumberExpression = {
  readonly Evaluate: RuleNumberToEvaluate;
  readonly Operator: RuleNumberOperator;
  readonly Value: typeof Schema_Number.Type;
};

export const RuleIpExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: RuleIpToEvaluate,
    Operator: RuleIpOperator,
    Values: Schema_Array(RuleIpStringValue).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "RuleIpExpression" }),
);

export type RuleIpExpression = {
  readonly Evaluate: RuleIpToEvaluate;
  readonly Operator: RuleIpOperator;
  readonly Values: ReadonlyArray<RuleIpStringValue>;
};

export const IngressIpv4Expression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: IngressIpToEvaluate,
    Operator: IngressIpOperator,
    Values: Schema_Array(Ipv4Cidr),
  }).annotate({ identifier: "IngressIpv4Expression" }),
);

export type IngressIpv4Expression = {
  readonly Evaluate: IngressIpToEvaluate;
  readonly Operator: IngressIpOperator;
  readonly Values: ReadonlyArray<Ipv4Cidr>;
};

export const IngressIpv6Expression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: IngressIpv6ToEvaluate,
    Operator: IngressIpOperator,
    Values: Schema_Array(Ipv6Cidr),
  }).annotate({ identifier: "IngressIpv6Expression" }),
);

export type IngressIpv6Expression = {
  readonly Evaluate: IngressIpv6ToEvaluate;
  readonly Operator: IngressIpOperator;
  readonly Values: ReadonlyArray<Ipv6Cidr>;
};

export const IngressTlsProtocolExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Evaluate: IngressTlsProtocolToEvaluate,
      Operator: IngressTlsProtocolOperator,
      Value: IngressTlsProtocolAttribute,
    }).annotate({ identifier: "IngressTlsProtocolExpression" }),
);

export type IngressTlsProtocolExpression = {
  readonly Evaluate: IngressTlsProtocolToEvaluate;
  readonly Operator: IngressTlsProtocolOperator;
  readonly Value: IngressTlsProtocolAttribute;
};

export const ArchiveStringExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: ArchiveStringToEvaluate,
    Operator: ArchiveStringOperator,
    Values: Schema_Array(StringValue).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "ArchiveStringExpression" }),
);

export type ArchiveStringExpression = {
  readonly Evaluate: ArchiveStringToEvaluate;
  readonly Operator: ArchiveStringOperator;
  readonly Values: ReadonlyArray<StringValue>;
};

export const ArchiveBooleanExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: ArchiveBooleanToEvaluate,
    Operator: ArchiveBooleanOperator,
  }).annotate({ identifier: "ArchiveBooleanExpression" }),
);

export type ArchiveBooleanExpression = {
  readonly Evaluate: ArchiveBooleanToEvaluate;
  readonly Operator: ArchiveBooleanOperator;
};

export const RuleStringToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: RuleStringEmailAttribute,
      }).annotate({ title: "Attribute" }),
      Struct({
        MimeHeaderAttribute: MimeHeaderAttribute,
      }).annotate({ title: "MimeHeaderAttribute" }),
      Struct({
        Analysis: Analysis,
      }).annotate({ title: "Analysis" }),
      Struct({
        ClientCertificateAttribute: RuleClientCertificateAttribute,
      }).annotate({ title: "ClientCertificateAttribute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleStringToEvaluate" }),
);

export type RuleStringToEvaluate =
  | {
      readonly Attribute: RuleStringEmailAttribute;
    }
  | {
      readonly MimeHeaderAttribute: MimeHeaderAttribute;
    }
  | {
      readonly Analysis: Analysis;
    }
  | {
      readonly ClientCertificateAttribute: RuleClientCertificateAttribute;
    };

export const RuleVerdictToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: RuleVerdictAttribute,
      }).annotate({ title: "Attribute" }),
      Struct({
        Analysis: Analysis,
      }).annotate({ title: "Analysis" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleVerdictToEvaluate" }),
);

export type RuleVerdictToEvaluate =
  | {
      readonly Attribute: RuleVerdictAttribute;
    }
  | {
      readonly Analysis: Analysis;
    };

export const IngressStringToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: IngressStringEmailAttribute,
      }).annotate({ title: "Attribute" }),
      Struct({
        Analysis: IngressAnalysis,
      }).annotate({ title: "Analysis" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IngressStringToEvaluate" }),
);

export type IngressStringToEvaluate =
  | {
      readonly Attribute: IngressStringEmailAttribute;
    }
  | {
      readonly Analysis: IngressAnalysis;
    };

export const RuleBooleanToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Attribute: RuleBooleanEmailAttribute,
      }).annotate({ title: "Attribute" }),
      Struct({
        Analysis: Analysis,
      }).annotate({ title: "Analysis" }),
      Struct({
        IsInAddressList: RuleIsInAddressList,
      }).annotate({ title: "IsInAddressList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleBooleanToEvaluate" }),
);

export type RuleBooleanToEvaluate =
  | {
      readonly Attribute: RuleBooleanEmailAttribute;
    }
  | {
      readonly Analysis: Analysis;
    }
  | {
      readonly IsInAddressList: RuleIsInAddressList;
    };

export const ReplyEngine = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Lambda: LambdaReplyEngine,
      }).annotate({ title: "Lambda" }),
      Struct({
        AgentCoreRuntime: AgentCoreRuntimeReplyEngine,
      }).annotate({ title: "AgentCoreRuntime" }),
      Struct({
        AgentCoreHarness: AgentCoreHarnessReplyEngine,
      }).annotate({ title: "AgentCoreHarness" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReplyEngine" }),
);

export type ReplyEngine =
  | {
      readonly Lambda: LambdaReplyEngine;
    }
  | {
      readonly AgentCoreRuntime: AgentCoreRuntimeReplyEngine;
    }
  | {
      readonly AgentCoreHarness: AgentCoreHarnessReplyEngine;
    };

export const IngressBooleanToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Analysis: IngressAnalysis,
      }).annotate({ title: "Analysis" }),
      Struct({
        IsInAddressList: IngressIsInAddressList,
      }).annotate({ title: "IsInAddressList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IngressBooleanToEvaluate" }),
);

export type IngressBooleanToEvaluate =
  | {
      readonly Analysis: IngressAnalysis;
    }
  | {
      readonly IsInAddressList: IngressIsInAddressList;
    };

export const ListAddressListImportJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImportJobs: Schema_Array(ImportJob),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListAddressListImportJobsResponse = {
  readonly ImportJobs: ReadonlyArray<ImportJob>;
  readonly NextToken?: PaginationToken;
};

export const ListArchiveExportsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Exports: optionalKey(Schema_Array(ExportSummary)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListArchiveExportsResponse = {
  readonly Exports?: ReadonlyArray<ExportSummary>;
  readonly NextToken?: PaginationToken;
};

export const ListArchiveSearchesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Searches: optionalKey(Schema_Array(SearchSummary)),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type ListArchiveSearchesResponse = {
  readonly Searches?: ReadonlyArray<SearchSummary>;
  readonly NextToken?: PaginationToken;
};

export const GetArchiveMessageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MessageDownloadLink: optionalKey(Schema_String),
    Metadata: optionalKey(Metadata),
    Envelope: optionalKey(Envelope),
    Thread: optionalKey(ArchiveMessageThread),
  }),
);

export type GetArchiveMessageResponse = {
  readonly MessageDownloadLink?: typeof Schema_String.Type;
  readonly Metadata?: Metadata;
  readonly Envelope?: Envelope;
  readonly Thread?: ArchiveMessageThread;
};

export const IngressPointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        SmtpPassword: SmtpPassword,
      }).annotate({ title: "SmtpPassword" }),
      Struct({
        SecretArn: SecretArn,
      }).annotate({ title: "SecretArn" }),
      Struct({
        TlsAuthConfiguration: TlsAuthConfiguration,
      }).annotate({ title: "TlsAuthConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IngressPointConfiguration" }),
);

export type IngressPointConfiguration =
  | {
      readonly SmtpPassword: SmtpPassword;
    }
  | {
      readonly SecretArn: SecretArn;
    }
  | {
      readonly TlsAuthConfiguration: TlsAuthConfiguration;
    };

export const IngressPointAuthConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IngressPointPasswordConfiguration: optionalKey(
        IngressPointPasswordConfiguration,
      ),
      SecretArn: optionalKey(SecretArn),
      TlsAuthConfiguration: optionalKey(TlsAuthConfiguration),
    }).annotate({ identifier: "IngressPointAuthConfiguration" }),
);

export type IngressPointAuthConfiguration = {
  readonly IngressPointPasswordConfiguration?: IngressPointPasswordConfiguration;
  readonly SecretArn?: SecretArn;
  readonly TlsAuthConfiguration?: TlsAuthConfiguration;
};

export const ArchiveFilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        StringExpression: ArchiveStringExpression,
      }).annotate({ title: "StringExpression" }),
      Struct({
        BooleanExpression: ArchiveBooleanExpression,
      }).annotate({ title: "BooleanExpression" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ArchiveFilterCondition" }),
);

export type ArchiveFilterCondition =
  | {
      readonly StringExpression: ArchiveStringExpression;
    }
  | {
      readonly BooleanExpression: ArchiveBooleanExpression;
    };

export const RuleStringExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: RuleStringToEvaluate,
    Operator: RuleStringOperator,
    Values: Schema_Array(RuleStringValue).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "RuleStringExpression" }),
);

export type RuleStringExpression = {
  readonly Evaluate: RuleStringToEvaluate;
  readonly Operator: RuleStringOperator;
  readonly Values: ReadonlyArray<RuleStringValue>;
};

export const RuleVerdictExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: RuleVerdictToEvaluate,
    Operator: RuleVerdictOperator,
    Values: Schema_Array(RuleVerdict).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "RuleVerdictExpression" }),
);

export type RuleVerdictExpression = {
  readonly Evaluate: RuleVerdictToEvaluate;
  readonly Operator: RuleVerdictOperator;
  readonly Values: ReadonlyArray<RuleVerdict>;
};

export const IngressStringExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: IngressStringToEvaluate,
    Operator: IngressStringOperator,
    Values: Schema_Array(Schema_String),
  }).annotate({ identifier: "IngressStringExpression" }),
);

export type IngressStringExpression = {
  readonly Evaluate: IngressStringToEvaluate;
  readonly Operator: IngressStringOperator;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const RuleBooleanExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: RuleBooleanToEvaluate,
    Operator: RuleBooleanOperator,
  }).annotate({ identifier: "RuleBooleanExpression" }),
);

export type RuleBooleanExpression = {
  readonly Evaluate: RuleBooleanToEvaluate;
  readonly Operator: RuleBooleanOperator;
};

export const ReplyAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionFailurePolicy: optionalKey(ActionFailurePolicy),
    RoleArn: IamRoleArn,
    Engine: ReplyEngine,
    FromEmailAddress: ReplyFromEmailAddress,
    RetryTimeMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2160).annotate({
          expected: "a value less than or equal to 2160",
        }),
      ),
    ),
    ConfigurationSetName: optionalKey(ConfigurationSetName),
  }).annotate({ identifier: "ReplyAction" }),
);

export type ReplyAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly RoleArn: IamRoleArn;
  readonly Engine: ReplyEngine;
  readonly FromEmailAddress: ReplyFromEmailAddress;
  readonly RetryTimeMinutes?: typeof Schema_Number.Type;
  readonly ConfigurationSetName?: ConfigurationSetName;
};

export const IngressBooleanExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluate: IngressBooleanToEvaluate,
    Operator: IngressBooleanOperator,
  }).annotate({ identifier: "IngressBooleanExpression" }),
);

export type IngressBooleanExpression = {
  readonly Evaluate: IngressBooleanToEvaluate;
  readonly Operator: IngressBooleanOperator;
};

export const CreateIngressPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(IdempotencyToken),
    IngressPointName: IngressPointName,
    Type: IngressPointType,
    RuleSetId: RuleSetId,
    TrafficPolicyId: TrafficPolicyId,
    IngressPointConfiguration: optionalKey(IngressPointConfiguration),
    NetworkConfiguration: optionalKey(NetworkConfiguration),
    TlsPolicy: optionalKey(TlsPolicy),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateIngressPointRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly IngressPointName: IngressPointName;
  readonly Type: IngressPointType;
  readonly RuleSetId: RuleSetId;
  readonly TrafficPolicyId: TrafficPolicyId;
  readonly IngressPointConfiguration?: IngressPointConfiguration;
  readonly NetworkConfiguration?: NetworkConfiguration;
  readonly TlsPolicy?: TlsPolicy;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateIngressPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngressPointId: IngressPointId,
    IngressPointName: optionalKey(IngressPointName),
    StatusToUpdate: optionalKey(IngressPointStatusToUpdate),
    RuleSetId: optionalKey(RuleSetId),
    TrafficPolicyId: optionalKey(TrafficPolicyId),
    IngressPointConfiguration: optionalKey(IngressPointConfiguration),
    TlsPolicy: optionalKey(TlsPolicy),
  }),
);

export type UpdateIngressPointRequest = {
  readonly IngressPointId: IngressPointId;
  readonly IngressPointName?: IngressPointName;
  readonly StatusToUpdate?: IngressPointStatusToUpdate;
  readonly RuleSetId?: RuleSetId;
  readonly TrafficPolicyId?: TrafficPolicyId;
  readonly IngressPointConfiguration?: IngressPointConfiguration;
  readonly TlsPolicy?: TlsPolicy;
};

export const GetIngressPointResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngressPointId: IngressPointId,
    IngressPointName: IngressPointName,
    IngressPointArn: optionalKey(Schema_String),
    Status: optionalKey(IngressPointStatus),
    Type: optionalKey(IngressPointType),
    ARecord: optionalKey(Schema_String),
    RuleSetId: optionalKey(RuleSetId),
    TrafficPolicyId: optionalKey(TrafficPolicyId),
    IngressPointAuthConfiguration: optionalKey(IngressPointAuthConfiguration),
    NetworkConfiguration: optionalKey(NetworkConfiguration),
    TlsPolicy: optionalKey(TlsPolicy),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetIngressPointResponse = {
  readonly IngressPointId: IngressPointId;
  readonly IngressPointName: IngressPointName;
  readonly IngressPointArn?: typeof Schema_String.Type;
  readonly Status?: IngressPointStatus;
  readonly Type?: IngressPointType;
  readonly ARecord?: typeof Schema_String.Type;
  readonly RuleSetId?: RuleSetId;
  readonly TrafficPolicyId?: TrafficPolicyId;
  readonly IngressPointAuthConfiguration?: IngressPointAuthConfiguration;
  readonly NetworkConfiguration?: NetworkConfiguration;
  readonly TlsPolicy?: TlsPolicy;
  readonly CreatedTimestamp?: typeof Schema_Number.Type;
  readonly LastUpdatedTimestamp?: typeof Schema_Number.Type;
};

export const ArchiveFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Include: optionalKey(
      Schema_Array(ArchiveFilterCondition).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    Unless: optionalKey(
      Schema_Array(ArchiveFilterCondition).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "ArchiveFilters" }),
);

export type ArchiveFilters = {
  readonly Include?: ReadonlyArray<ArchiveFilterCondition>;
  readonly Unless?: ReadonlyArray<ArchiveFilterCondition>;
};

export const RuleCondition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        BooleanExpression: RuleBooleanExpression,
      }).annotate({ title: "BooleanExpression" }),
      Struct({
        StringExpression: RuleStringExpression,
      }).annotate({ title: "StringExpression" }),
      Struct({
        NumberExpression: RuleNumberExpression,
      }).annotate({ title: "NumberExpression" }),
      Struct({
        IpExpression: RuleIpExpression,
      }).annotate({ title: "IpExpression" }),
      Struct({
        VerdictExpression: RuleVerdictExpression,
      }).annotate({ title: "VerdictExpression" }),
      Struct({
        DmarcExpression: RuleDmarcExpression,
      }).annotate({ title: "DmarcExpression" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleCondition" }),
);

export type RuleCondition =
  | {
      readonly BooleanExpression: RuleBooleanExpression;
    }
  | {
      readonly StringExpression: RuleStringExpression;
    }
  | {
      readonly NumberExpression: RuleNumberExpression;
    }
  | {
      readonly IpExpression: RuleIpExpression;
    }
  | {
      readonly VerdictExpression: RuleVerdictExpression;
    }
  | {
      readonly DmarcExpression: RuleDmarcExpression;
    };

export const RuleAction = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Drop: DropAction,
      }).annotate({ title: "Drop" }),
      Struct({
        Relay: RelayAction,
      }).annotate({ title: "Relay" }),
      Struct({
        Archive: ArchiveAction,
      }).annotate({ title: "Archive" }),
      Struct({
        WriteToS3: S3Action,
      }).annotate({ title: "WriteToS3" }),
      Struct({
        Send: SendAction,
      }).annotate({ title: "Send" }),
      Struct({
        AddHeader: AddHeaderAction,
      }).annotate({ title: "AddHeader" }),
      Struct({
        ReplaceRecipient: ReplaceRecipientAction,
      }).annotate({ title: "ReplaceRecipient" }),
      Struct({
        DeliverToMailbox: DeliverToMailboxAction,
      }).annotate({ title: "DeliverToMailbox" }),
      Struct({
        DeliverToQBusiness: DeliverToQBusinessAction,
      }).annotate({ title: "DeliverToQBusiness" }),
      Struct({
        PublishToSns: SnsAction,
      }).annotate({ title: "PublishToSns" }),
      Struct({
        Bounce: BounceAction,
      }).annotate({ title: "Bounce" }),
      Struct({
        InvokeLambda: InvokeLambdaAction,
      }).annotate({ title: "InvokeLambda" }),
      Struct({
        Reply: ReplyAction,
      }).annotate({ title: "Reply" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleAction" }),
);

export type RuleAction =
  | {
      readonly Drop: DropAction;
    }
  | {
      readonly Relay: RelayAction;
    }
  | {
      readonly Archive: ArchiveAction;
    }
  | {
      readonly WriteToS3: S3Action;
    }
  | {
      readonly Send: SendAction;
    }
  | {
      readonly AddHeader: AddHeaderAction;
    }
  | {
      readonly ReplaceRecipient: ReplaceRecipientAction;
    }
  | {
      readonly DeliverToMailbox: DeliverToMailboxAction;
    }
  | {
      readonly DeliverToQBusiness: DeliverToQBusinessAction;
    }
  | {
      readonly PublishToSns: SnsAction;
    }
  | {
      readonly Bounce: BounceAction;
    }
  | {
      readonly InvokeLambda: InvokeLambdaAction;
    }
  | {
      readonly Reply: ReplyAction;
    };

export const PolicyCondition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        StringExpression: IngressStringExpression,
      }).annotate({ title: "StringExpression" }),
      Struct({
        IpExpression: IngressIpv4Expression,
      }).annotate({ title: "IpExpression" }),
      Struct({
        Ipv6Expression: IngressIpv6Expression,
      }).annotate({ title: "Ipv6Expression" }),
      Struct({
        TlsExpression: IngressTlsProtocolExpression,
      }).annotate({ title: "TlsExpression" }),
      Struct({
        BooleanExpression: IngressBooleanExpression,
      }).annotate({ title: "BooleanExpression" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyCondition" }),
);

export type PolicyCondition =
  | {
      readonly StringExpression: IngressStringExpression;
    }
  | {
      readonly IpExpression: IngressIpv4Expression;
    }
  | {
      readonly Ipv6Expression: IngressIpv6Expression;
    }
  | {
      readonly TlsExpression: IngressTlsProtocolExpression;
    }
  | {
      readonly BooleanExpression: IngressBooleanExpression;
    };

export const GetArchiveExportResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveId: optionalKey(ArchiveId),
    Filters: optionalKey(ArchiveFilters),
    FromTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ToTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ExportDestinationConfiguration: optionalKey(ExportDestinationConfiguration),
    Status: optionalKey(ExportStatus),
  }),
);

export type GetArchiveExportResponse = {
  readonly ArchiveId?: ArchiveId;
  readonly Filters?: ArchiveFilters;
  readonly FromTimestamp?: typeof Schema_Number.Type;
  readonly ToTimestamp?: typeof Schema_Number.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly ExportDestinationConfiguration?: ExportDestinationConfiguration;
  readonly Status?: ExportStatus;
};

export const GetArchiveSearchResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveId: optionalKey(ArchiveId),
    Filters: optionalKey(ArchiveFilters),
    FromTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ToTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Status: optionalKey(SearchStatus),
  }),
);

export type GetArchiveSearchResponse = {
  readonly ArchiveId?: ArchiveId;
  readonly Filters?: ArchiveFilters;
  readonly FromTimestamp?: typeof Schema_Number.Type;
  readonly ToTimestamp?: typeof Schema_Number.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly Status?: SearchStatus;
};

export const StartArchiveExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveId: ArchiveId,
    Filters: optionalKey(ArchiveFilters),
    FromTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ToTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ExportDestinationConfiguration: ExportDestinationConfiguration,
    IncludeMetadata: optionalKey(Schema_Boolean),
  }),
);

export type StartArchiveExportRequest = {
  readonly ArchiveId: ArchiveId;
  readonly Filters?: ArchiveFilters;
  readonly FromTimestamp: typeof Schema_Number.Type;
  readonly ToTimestamp: typeof Schema_Number.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly ExportDestinationConfiguration: ExportDestinationConfiguration;
  readonly IncludeMetadata?: typeof Schema_Boolean.Type;
};

export const StartArchiveSearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveId: ArchiveId,
    Filters: optionalKey(ArchiveFilters),
    FromTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ToTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    MaxResults: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  }),
);

export type StartArchiveSearchRequest = {
  readonly ArchiveId: ArchiveId;
  readonly Filters?: ArchiveFilters;
  readonly FromTimestamp: typeof Schema_Number.Type;
  readonly ToTimestamp: typeof Schema_Number.Type;
  readonly MaxResults: typeof Schema_Number.Type;
};

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(RuleName),
    Conditions: optionalKey(
      Schema_Array(RuleCondition).check(isMinLength(0), isMaxLength(10)),
    ),
    Unless: optionalKey(
      Schema_Array(RuleCondition).check(isMinLength(0), isMaxLength(10)),
    ),
    Actions: Schema_Array(RuleAction).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = {
  readonly Name?: RuleName;
  readonly Conditions?: ReadonlyArray<RuleCondition>;
  readonly Unless?: ReadonlyArray<RuleCondition>;
  readonly Actions: ReadonlyArray<RuleAction>;
};

export const PolicyStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Conditions: Schema_Array(PolicyCondition).check(isMinLength(1)),
    Action: AcceptAction,
  }).annotate({ identifier: "PolicyStatement" }),
);

export type PolicyStatement = {
  readonly Conditions: ReadonlyArray<PolicyCondition>;
  readonly Action: AcceptAction;
};

export const CreateRuleSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(IdempotencyToken),
    RuleSetName: RuleSetName,
    Rules: Schema_Array(Rule).check(isMinLength(0), isMaxLength(40)),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateRuleSetRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly RuleSetName: RuleSetName;
  readonly Rules: ReadonlyArray<Rule>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetRuleSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleSetId: RuleSetId,
    RuleSetArn: Schema_String,
    RuleSetName: RuleSetName,
    CreatedDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModificationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Rules: Schema_Array(Rule).check(isMinLength(0), isMaxLength(40)),
  }),
);

export type GetRuleSetResponse = {
  readonly RuleSetId: RuleSetId;
  readonly RuleSetArn: typeof Schema_String.Type;
  readonly RuleSetName: RuleSetName;
  readonly CreatedDate: typeof Schema_Number.Type;
  readonly LastModificationDate: typeof Schema_Number.Type;
  readonly Rules: ReadonlyArray<Rule>;
};

export const UpdateRuleSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleSetId: RuleSetId,
    RuleSetName: optionalKey(RuleSetName),
    Rules: optionalKey(
      Schema_Array(Rule).check(isMinLength(0), isMaxLength(40)),
    ),
  }),
);

export type UpdateRuleSetRequest = {
  readonly RuleSetId: RuleSetId;
  readonly RuleSetName?: RuleSetName;
  readonly Rules?: ReadonlyArray<Rule>;
};

export const CreateTrafficPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(IdempotencyToken),
    TrafficPolicyName: TrafficPolicyName,
    PolicyStatements: Schema_Array(PolicyStatement),
    DefaultAction: AcceptAction,
    MaxMessageSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateTrafficPolicyRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly TrafficPolicyName: TrafficPolicyName;
  readonly PolicyStatements: ReadonlyArray<PolicyStatement>;
  readonly DefaultAction: AcceptAction;
  readonly MaxMessageSizeBytes?: typeof Schema_Number.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetTrafficPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrafficPolicyName: TrafficPolicyName,
    TrafficPolicyId: TrafficPolicyId,
    TrafficPolicyArn: optionalKey(Schema_String),
    PolicyStatements: optionalKey(Schema_Array(PolicyStatement)),
    MaxMessageSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DefaultAction: optionalKey(AcceptAction),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetTrafficPolicyResponse = {
  readonly TrafficPolicyName: TrafficPolicyName;
  readonly TrafficPolicyId: TrafficPolicyId;
  readonly TrafficPolicyArn?: typeof Schema_String.Type;
  readonly PolicyStatements?: ReadonlyArray<PolicyStatement>;
  readonly MaxMessageSizeBytes?: typeof Schema_Number.Type;
  readonly DefaultAction?: AcceptAction;
  readonly CreatedTimestamp?: typeof Schema_Number.Type;
  readonly LastUpdatedTimestamp?: typeof Schema_Number.Type;
};

export const UpdateTrafficPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrafficPolicyId: TrafficPolicyId,
    TrafficPolicyName: optionalKey(TrafficPolicyName),
    PolicyStatements: optionalKey(Schema_Array(PolicyStatement)),
    DefaultAction: optionalKey(AcceptAction),
    MaxMessageSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type UpdateTrafficPolicyRequest = {
  readonly TrafficPolicyId: TrafficPolicyId;
  readonly TrafficPolicyName?: TrafficPolicyName;
  readonly PolicyStatements?: ReadonlyArray<PolicyStatement>;
  readonly DefaultAction?: AcceptAction;
  readonly MaxMessageSizeBytes?: typeof Schema_Number.Type;
};
