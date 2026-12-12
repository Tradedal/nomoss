// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^as-[a-zA-Z0-9]{1,64}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ai-[a-zA-Z0-9]{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*[a-zA-Z0-9]$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov|-eusc):kms:[a-z0-9-]{1,20}:[0-9]{12}:(key|alias)\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\.]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^a-[\\w]{1,64}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov|-eusc):ses:[a-z0-9-]{1,20}:[0-9]{12}:(mailmanager-|addon-).+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9!@#$%^&*()_+\\-=\\[\\]{}|.,?]+$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc):secretsmanager:[a-z0-9-]+:\\d{12}:secret:[a-zA-Z0-9/_+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpce-[a-zA-Z0-9]{17}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-zA-Z0-9.-]{3,63}(\\/[a-zA-Z0-9!_.*'()/-]*)*$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{C}\\s]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(([0-9]|.|:|\\/)*)$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_/+=,@.#-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9!_.*'()/-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-:/]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[xX]-[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc):sns:[a-z0-9-]+:\\d{12}:[\\w\\-]{1,256}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[45]\\.[0-9]{1,3}\\.[0-9]{1,3}$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[45][0-9][0-9]$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7e]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\r\\n\\x20-\\x7e]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\/([0-9]|[12][0-9]|3[0-2])$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^X-[a-zA-Z0-9-]{1,256}$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(addon\\.)?[\\sa-zA-Z0-9_]+$", "u")),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ValidationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ConflictException = ValidationException;

export type ConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ThrottlingException = ValidationException;

export type ThrottlingException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const GetAddonSubscriptionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AddonName: Schema_optionalKey(Schema_String),
      AddonSubscriptionArn: Schema_optionalKey(Schema_String),
      CreatedTimestamp: Schema_optionalKey(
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
  Schema_Struct({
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof Schema_String.Type;

export const AddonSubscriptionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(67),
    schemaPattern.annotate({ identifier: "AddonSubscriptionId" }),
  ),
);

export type AddonSubscriptionId = typeof Schema_String.Type;

export const AddonInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(67),
    schemaPattern_2.annotate({ identifier: "AddonInstanceId" }),
  ),
);

export type AddonInstanceId = typeof Schema_String.Type;

export const AddressListName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "AddressListName" }),
  ),
);

export type AddressListName = typeof Schema_String.Type;

export const AddressListId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "AddressListId" }),
  ),
);

export type AddressListId = typeof Schema_String.Type;

export const JobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "JobName" }),
  ),
);

export type JobName = typeof Schema_String.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof Schema_String.Type;

export const ArchiveNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(66).annotate({ identifier: "ArchiveIdString" }),
  ),
);

export type ArchiveIdString = typeof Schema_String.Type;

export const IngressPointName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_7.annotate({ identifier: "IngressPointName" }),
  ),
);

export type IngressPointName = typeof Schema_String.Type;

export const IngressPointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OPEN"),
    Schema_Literal("AUTH"),
    Schema_Literal("MTLS"),
  ]).annotate({ identifier: "IngressPointType" }),
);

export type IngressPointType = "OPEN" | "AUTH" | "MTLS";

export const RuleSetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "RuleSetId" }),
  ),
);

export type RuleSetId = typeof Schema_String.Type;

export const TrafficPolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "TrafficPolicyId" }),
  ),
);

export type TrafficPolicyId = typeof Schema_String.Type;

export const TlsPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUIRED"),
    Schema_Literal("OPTIONAL"),
    Schema_Literal("FIPS"),
  ]).annotate({ identifier: "TlsPolicy" }),
);

export type TlsPolicy = "REQUIRED" | "OPTIONAL" | "FIPS";

export const IngressPointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "IngressPointId" }),
  ),
);

export type IngressPointId = typeof Schema_String.Type;

export const RelayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_8.annotate({ identifier: "RelayName" }),
  ),
);

export type RelayName = typeof Schema_String.Type;

export const RelayServerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_9.annotate({ identifier: "RelayServerName" }),
  ),
);

export type RelayServerName = typeof Schema_String.Type;

export const RelayId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_4.annotate({ identifier: "RelayId" }),
  ),
);

export type RelayId = typeof Schema_String.Type;

export const RuleSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "RuleSetName" }),
  ),
);

export type RuleSetName = typeof Schema_String.Type;

export const TrafficPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_7.annotate({ identifier: "TrafficPolicyName" }),
  ),
);

export type TrafficPolicyName = typeof Schema_String.Type;

export const AcceptAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALLOW"), Schema_Literal("DENY")]).annotate({
    identifier: "AcceptAction",
  }),
);

export type AcceptAction = "ALLOW" | "DENY";

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(320).annotate({ identifier: "Address" }),
  ),
);

export type Address = typeof Schema_String.Type;

export const ImportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("PROCESSING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "ImportJobStatus" }),
);

export type ImportJobStatus =
  | "CREATED"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "STOPPED";

export const ArchiveState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("PENDING_DELETION"),
  ]).annotate({ identifier: "ArchiveState" }),
);

export type ArchiveState = "ACTIVE" | "PENDING_DELETION";

export const ExportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ExportId" }),
  ),
);

export type ExportId = typeof Schema_String.Type;

export const ArchiveId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(66),
    schemaPattern_10.annotate({ identifier: "ArchiveId" }),
  ),
);

export type ArchiveId = typeof Schema_String.Type;

export const Envelope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Helo: Schema_optionalKey(Schema_String),
    From: Schema_optionalKey(Schema_String),
    To: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Envelope" }),
);

export type Envelope = {
  readonly Helo?: typeof Schema_String.Type;
  readonly From?: typeof Schema_String.Type;
  readonly To?: ReadonlyArray<typeof Schema_String.Type>;
};

export const MessageBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(Schema_String),
    Html: Schema_optionalKey(Schema_String),
    MessageMalformed: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MessageBody" }),
);

export type MessageBody = {
  readonly Text?: typeof Schema_String.Type;
  readonly Html?: typeof Schema_String.Type;
  readonly MessageMalformed?: typeof Schema_Boolean.Type;
};

export const SearchId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "SearchId" }),
  ),
);

export type SearchId = typeof Schema_String.Type;

export const TrustStoreResponseOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("EXCLUDE"), Schema_Literal("INCLUDE")]).annotate(
    { identifier: "TrustStoreResponseOption" },
  ),
);

export type TrustStoreResponseOption = "EXCLUDE" | "INCLUDE";

export const IngressPointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROVISIONING"),
    Schema_Literal("DEPROVISIONING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("CLOSED"),
    Schema_Literal("FAILED"),
    Schema_Literal("ASSOCIATED_VPC_ENDPOINT_DOES_NOT_EXIST"),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof Schema_String.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(1011),
    schemaPattern_11.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const IngressPointStatusToUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("CLOSED")]).annotate({
    identifier: "IngressPointStatusToUpdate",
  }),
);

export type IngressPointStatusToUpdate = "ACTIVE" | "CLOSED";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_13.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const ImportDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CSV"), Schema_Literal("JSON")]).annotate({
    identifier: "ImportDataType",
  }),
);

export type ImportDataType = "CSV" | "JSON";

export const RetentionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("THREE_MONTHS"),
    Schema_Literal("SIX_MONTHS"),
    Schema_Literal("NINE_MONTHS"),
    Schema_Literal("ONE_YEAR"),
    Schema_Literal("EIGHTEEN_MONTHS"),
    Schema_Literal("TWO_YEARS"),
    Schema_Literal("THIRTY_MONTHS"),
    Schema_Literal("THREE_YEARS"),
    Schema_Literal("FOUR_YEARS"),
    Schema_Literal("FIVE_YEARS"),
    Schema_Literal("SIX_YEARS"),
    Schema_Literal("SEVEN_YEARS"),
    Schema_Literal("EIGHT_YEARS"),
    Schema_Literal("NINE_YEARS"),
    Schema_Literal("TEN_YEARS"),
    Schema_Literal("PERMANENT"),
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
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(64),
    schemaPattern_14.annotate({ identifier: "SmtpPassword" }),
  ),
);

export type SmtpPassword = typeof Schema_String.Type;

export const SecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_15.annotate({ identifier: "SecretArn" })),
);

export type SecretArn = typeof Schema_String.Type;

export const PublicNetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpType: Schema_suspend((): Schema_Codec<IpType> => IpType).annotate({
      default: "IPV4",
    }),
  }).annotate({ identifier: "PublicNetworkConfiguration" }),
);

export type PublicNetworkConfiguration = {
  readonly IpType: IpType;
};

export const NoAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "NoAuthentication" }),
);

export type NoAuthentication = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const RuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "RuleName" }),
  ),
);

export type RuleName = typeof Schema_String.Type;

export const ExportState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUEUED"),
    Schema_Literal("PREPROCESSING"),
    Schema_Literal("PROCESSING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("CANCELLED"),
  ]).annotate({ identifier: "ExportState" }),
);

export type ExportState =
  | "QUEUED"
  | "PREPROCESSING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export const SearchState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUEUED"),
    Schema_Literal("RUNNING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("CANCELLED"),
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
    Schema_Struct({
      SmtpPasswordVersion: Schema_optionalKey(Schema_String),
      PreviousSmtpPasswordVersion: Schema_optionalKey(Schema_String),
      PreviousSmtpPasswordExpiryTimestamp: Schema_optionalKey(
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(320).annotate({ identifier: "AddressPrefix" }),
  ),
);

export type AddressPrefix = typeof Schema_String.Type;

export const IpType: Schema_Codec<IpType> = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("IPV4"),
      Schema_Literal("DUAL_STACK"),
    ]).annotate({ identifier: "IpType" }),
);

export type IpType = "IPV4" | "DUAL_STACK";

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_16.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof Schema_String.Type;

export const DropAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DropAction" }),
);

export type DropAction = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_17.annotate({ identifier: "S3Location" })),
);

export type S3Location = typeof Schema_String.Type;

export const CAContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(500000),
    schemaPattern_18.annotate({ identifier: "CAContent" }),
  ),
);

export type CAContent = typeof Schema_String.Type;

export const CrlContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(500000),
    schemaPattern_18.annotate({ identifier: "CrlContent" }),
  ),
);

export type CrlContent = typeof Schema_String.Type;

export const RuleBooleanOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IS_TRUE"),
    Schema_Literal("IS_FALSE"),
  ]).annotate({ identifier: "RuleBooleanOperator" }),
);

export type RuleBooleanOperator = "IS_TRUE" | "IS_FALSE";

export const RuleStringOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("NOT_EQUALS"),
    Schema_Literal("STARTS_WITH"),
    Schema_Literal("ENDS_WITH"),
    Schema_Literal("CONTAINS"),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "RuleStringValue" }),
  ),
);

export type RuleStringValue = typeof Schema_String.Type;

export const RuleNumberOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("NOT_EQUALS"),
    Schema_Literal("LESS_THAN"),
    Schema_Literal("GREATER_THAN"),
    Schema_Literal("LESS_THAN_OR_EQUAL"),
    Schema_Literal("GREATER_THAN_OR_EQUAL"),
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
  Schema_Union([
    Schema_Literal("CIDR_MATCHES"),
    Schema_Literal("NOT_CIDR_MATCHES"),
  ]).annotate({ identifier: "RuleIpOperator" }),
);

export type RuleIpOperator = "CIDR_MATCHES" | "NOT_CIDR_MATCHES";

export const RuleIpStringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(43),
    schemaPattern_19.annotate({ identifier: "RuleIpStringValue" }),
  ),
);

export type RuleIpStringValue = typeof Schema_String.Type;

export const RuleVerdictOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("NOT_EQUALS"),
  ]).annotate({ identifier: "RuleVerdictOperator" }),
);

export type RuleVerdictOperator = "EQUALS" | "NOT_EQUALS";

export const RuleVerdict = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PASS"),
    Schema_Literal("FAIL"),
    Schema_Literal("GRAY"),
    Schema_Literal("PROCESSING_FAILED"),
  ]).annotate({ identifier: "RuleVerdict" }),
);

export type RuleVerdict = "PASS" | "FAIL" | "GRAY" | "PROCESSING_FAILED";

export const RuleDmarcOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("NOT_EQUALS"),
  ]).annotate({ identifier: "RuleDmarcOperator" }),
);

export type RuleDmarcOperator = "EQUALS" | "NOT_EQUALS";

export const RuleDmarcPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("QUARANTINE"),
    Schema_Literal("REJECT"),
  ]).annotate({ identifier: "RuleDmarcPolicy" }),
);

export type RuleDmarcPolicy = "NONE" | "QUARANTINE" | "REJECT";

export const ActionFailurePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CONTINUE"), Schema_Literal("DROP")]).annotate({
    identifier: "ActionFailurePolicy",
  }),
);

export type ActionFailurePolicy = "CONTINUE" | "DROP";

export const IdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_20.annotate({ identifier: "IdOrArn" }),
  ),
);

export type IdOrArn = typeof Schema_String.Type;

export const MailFrom = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REPLACE"),
    Schema_Literal("PRESERVE"),
  ]).annotate({ identifier: "MailFrom" }),
);

export type MailFrom = "REPLACE" | "PRESERVE";

export const NameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_20.annotate({ identifier: "NameOrArn" }),
  ),
);

export type NameOrArn = typeof Schema_String.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_20.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof Schema_String.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(62),
    schemaPattern_21.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof Schema_String.Type;

export const S3Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(62),
    schemaPattern_22.annotate({ identifier: "S3Prefix" }),
  ),
);

export type S3Prefix = typeof Schema_String.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_23.annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof Schema_String.Type;

export const HeaderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_24.annotate({ identifier: "HeaderName" }),
  ),
);

export type HeaderName = typeof Schema_String.Type;

export const HeaderValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "HeaderValue" }),
  ),
);

export type HeaderValue = typeof Schema_String.Type;

export const EmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(254),
    schemaPattern_25.annotate({ identifier: "EmailAddress" }),
  ),
);

export type EmailAddress = typeof Schema_String.Type;

export const QBusinessApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_26.annotate({ identifier: "QBusinessApplicationId" }),
  ),
);

export type QBusinessApplicationId = typeof Schema_String.Type;

export const QBusinessIndexId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_26.annotate({ identifier: "QBusinessIndexId" }),
  ),
);

export type QBusinessIndexId = typeof Schema_String.Type;

export const SnsTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_27.annotate({ identifier: "SnsTopicArn" }),
  ),
);

export type SnsTopicArn = typeof Schema_String.Type;

export const SnsNotificationEncoding: Schema_Codec<SnsNotificationEncoding> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("UTF-8"), Schema_Literal("BASE64")]).annotate({
      identifier: "SnsNotificationEncoding",
    }),
  );

export type SnsNotificationEncoding = "UTF-8" | "BASE64";

export const SnsNotificationPayloadType: Schema_Codec<SnsNotificationPayloadType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("HEADERS"),
      Schema_Literal("CONTENT"),
    ]).annotate({ identifier: "SnsNotificationPayloadType" }),
  );

export type SnsNotificationPayloadType = "HEADERS" | "CONTENT";

export const StatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(9),
    schemaPattern_28.annotate({ identifier: "StatusCode" }),
  ),
);

export type StatusCode = typeof Schema_String.Type;

export const SmtpReplyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(3),
    schemaPattern_29.annotate({ identifier: "SmtpReplyCode" }),
  ),
);

export type SmtpReplyCode = typeof Schema_String.Type;

export const DiagnosticMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_30.annotate({ identifier: "DiagnosticMessage" }),
  ),
);

export type DiagnosticMessage = typeof Schema_String.Type;

export const BounceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(500),
    schemaPattern_31.annotate({ identifier: "BounceMessage" }),
  ),
);

export type BounceMessage = typeof Schema_String.Type;

export const LambdaFunctionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_20.annotate({ identifier: "LambdaFunctionArn" }),
  ),
);

export type LambdaFunctionArn = typeof Schema_String.Type;

export const LambdaInvocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EVENT"),
    Schema_Literal("REQUEST_RESPONSE"),
  ]).annotate({ identifier: "LambdaInvocationType" }),
);

export type LambdaInvocationType = "EVENT" | "REQUEST_RESPONSE";

export const IngressStringOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("NOT_EQUALS"),
    Schema_Literal("STARTS_WITH"),
    Schema_Literal("ENDS_WITH"),
    Schema_Literal("CONTAINS"),
  ]).annotate({ identifier: "IngressStringOperator" }),
);

export type IngressStringOperator =
  | "EQUALS"
  | "NOT_EQUALS"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS";

export const IngressIpOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CIDR_MATCHES"),
    Schema_Literal("NOT_CIDR_MATCHES"),
  ]).annotate({ identifier: "IngressIpOperator" }),
);

export type IngressIpOperator = "CIDR_MATCHES" | "NOT_CIDR_MATCHES";

export const Ipv4Cidr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_32.annotate({ identifier: "Ipv4Cidr" })),
);

export type Ipv4Cidr = typeof Schema_String.Type;

export const Ipv6Cidr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(49),
    schemaPattern_33.annotate({ identifier: "Ipv6Cidr" }),
  ),
);

export type Ipv6Cidr = typeof Schema_String.Type;

export const IngressTlsProtocolOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MINIMUM_TLS_VERSION"),
    Schema_Literal("IS"),
  ]).annotate({ identifier: "IngressTlsProtocolOperator" }),
);

export type IngressTlsProtocolOperator = "MINIMUM_TLS_VERSION" | "IS";

export const IngressTlsProtocolAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("TLS1_2"), Schema_Literal("TLS1_3")]).annotate(
      { identifier: "IngressTlsProtocolAttribute" },
    ),
);

export type IngressTlsProtocolAttribute = "TLS1_2" | "TLS1_3";

export const IngressBooleanOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IS_TRUE"),
    Schema_Literal("IS_FALSE"),
  ]).annotate({ identifier: "IngressBooleanOperator" }),
);

export type IngressBooleanOperator = "IS_TRUE" | "IS_FALSE";

export const ArchiveStringOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CONTAINS").annotate({ identifier: "ArchiveStringOperator" }),
);

export type ArchiveStringOperator = "CONTAINS";

export const StringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "StringValue" }),
  ),
);

export type StringValue = typeof Schema_String.Type;

export const ArchiveBooleanOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IS_TRUE"),
    Schema_Literal("IS_FALSE"),
  ]).annotate({ identifier: "ArchiveBooleanOperator" }),
);

export type ArchiveBooleanOperator = "IS_TRUE" | "IS_FALSE";

export const RuleBooleanEmailAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("READ_RECEIPT_REQUESTED"),
    Schema_Literal("TLS"),
    Schema_Literal("TLS_WRAPPED"),
  ]).annotate({ identifier: "RuleBooleanEmailAttribute" }),
);

export type RuleBooleanEmailAttribute =
  | "READ_RECEIPT_REQUESTED"
  | "TLS"
  | "TLS_WRAPPED";

export const RuleStringEmailAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MAIL_FROM"),
    Schema_Literal("HELO"),
    Schema_Literal("RECIPIENT"),
    Schema_Literal("SENDER"),
    Schema_Literal("FROM"),
    Schema_Literal("SUBJECT"),
    Schema_Literal("TO"),
    Schema_Literal("CC"),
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
    Schema_Union([
      Schema_Literal("CN"),
      Schema_Literal("SAN_RFC822_NAME"),
      Schema_Literal("SAN_DNS_NAME"),
      Schema_Literal("SAN_DIRECTORY_NAME"),
      Schema_Literal("SAN_UNIFORM_RESOURCE_IDENTIFIER"),
      Schema_Literal("SAN_IP_ADDRESS"),
      Schema_Literal("SAN_REGISTERED_ID"),
      Schema_Literal("SERIAL_NUMBER"),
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
  Schema_Literal("MESSAGE_SIZE").annotate({
    identifier: "RuleNumberEmailAttribute",
  }),
);

export type RuleNumberEmailAttribute = "MESSAGE_SIZE";

export const RuleIpEmailAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SOURCE_IP").annotate({ identifier: "RuleIpEmailAttribute" }),
);

export type RuleIpEmailAttribute = "SOURCE_IP";

export const RuleVerdictAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SPF"), Schema_Literal("DKIM")]).annotate({
    identifier: "RuleVerdictAttribute",
  }),
);

export type RuleVerdictAttribute = "SPF" | "DKIM";

export const IngressStringEmailAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("RECIPIENT").annotate({
      identifier: "IngressStringEmailAttribute",
    }),
);

export type IngressStringEmailAttribute = "RECIPIENT";

export const IngressIpv4Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SENDER_IP").annotate({ identifier: "IngressIpv4Attribute" }),
);

export type IngressIpv4Attribute = "SENDER_IP";

export const IngressIpv6Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SENDER_IPV6").annotate({
    identifier: "IngressIpv6Attribute",
  }),
);

export type IngressIpv6Attribute = "SENDER_IPV6";

export const IngressTlsAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("TLS_PROTOCOL").annotate({
    identifier: "IngressTlsAttribute",
  }),
);

export type IngressTlsAttribute = "TLS_PROTOCOL";

export const ArchiveStringEmailAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("TO"),
      Schema_Literal("FROM"),
      Schema_Literal("CC"),
      Schema_Literal("SUBJECT"),
      Schema_Literal("ENVELOPE_TO"),
      Schema_Literal("ENVELOPE_FROM"),
    ]).annotate({ identifier: "ArchiveStringEmailAttribute" }),
);

export type ArchiveStringEmailAttribute =
  | "TO"
  | "FROM"
  | "CC"
  | "SUBJECT"
  | "ENVELOPE_TO"
  | "ENVELOPE_FROM";

export const ArchiveBooleanEmailAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("HAS_ATTACHMENTS").annotate({
      identifier: "ArchiveBooleanEmailAttribute",
    }),
);

export type ArchiveBooleanEmailAttribute = "HAS_ATTACHMENTS";

export const AnalyzerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_20.annotate({ identifier: "AnalyzerArn" })),
);

export type AnalyzerArn = typeof Schema_String.Type;

export const ResultField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_35.annotate({ identifier: "ResultField" }),
  ),
);

export type ResultField = typeof Schema_String.Type;

export const RuleAddressListEmailAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("RECIPIENT"),
      Schema_Literal("MAIL_FROM"),
      Schema_Literal("SENDER"),
      Schema_Literal("FROM"),
      Schema_Literal("TO"),
      Schema_Literal("CC"),
    ]).annotate({ identifier: "RuleAddressListEmailAttribute" }),
);

export type RuleAddressListEmailAttribute =
  | "RECIPIENT"
  | "MAIL_FROM"
  | "SENDER"
  | "FROM"
  | "TO"
  | "CC";

export const IngressAddressListEmailAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("RECIPIENT").annotate({
      identifier: "IngressAddressListEmailAttribute",
    }),
  );

export type IngressAddressListEmailAttribute = "RECIPIENT";

export const CreateAddonSubscriptionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
  Schema_Struct({
    AddonSubscriptionId: Schema_optionalKey(AddonSubscriptionId),
    AddonName: Schema_optionalKey(Schema_String),
    AddonInstanceArn: Schema_optionalKey(Schema_String),
    CreatedTimestamp: Schema_optionalKey(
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
  Schema_Struct({
    AddonSubscriptionId: Schema_optionalKey(AddonSubscriptionId),
    AddonName: Schema_optionalKey(Schema_String),
    AddonSubscriptionArn: Schema_optionalKey(Schema_String),
    CreatedTimestamp: Schema_optionalKey(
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
    Schema_Struct({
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
  Schema_Struct({
    AddonInstanceId: Schema_optionalKey(AddonInstanceId),
    AddonSubscriptionId: Schema_optionalKey(AddonSubscriptionId),
    AddonName: Schema_optionalKey(Schema_String),
    AddonInstanceArn: Schema_optionalKey(Schema_String),
    CreatedTimestamp: Schema_optionalKey(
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

export const CreateAddressListResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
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
    Schema_Struct({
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
    Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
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
    Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IngressPointId: Schema_optionalKey(IngressPointId),
    TrafficPolicyId: Schema_optionalKey(TrafficPolicyId),
    RuleSetId: Schema_optionalKey(RuleSetId),
    SenderHostname: Schema_optionalKey(Schema_String),
    SenderIpAddress: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    TlsCipherSuite: Schema_optionalKey(Schema_String),
    TlsProtocol: Schema_optionalKey(Schema_String),
    SendingMethod: Schema_optionalKey(Schema_String),
    SourceIdentity: Schema_optionalKey(Schema_String),
    SendingPool: Schema_optionalKey(Schema_String),
    ConfigurationSet: Schema_optionalKey(Schema_String),
    SourceArn: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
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
  Schema_Struct({
    RelayId: Schema_optionalKey(RelayId),
    RelayName: Schema_optionalKey(RelayName),
    LastModifiedTimestamp: Schema_optionalKey(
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
  Schema_Struct({
    RuleSetId: Schema_optionalKey(RuleSetId),
    RuleSetName: Schema_optionalKey(RuleSetName),
    LastModificationDate: Schema_optionalKey(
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
  Schema_Struct({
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
    Schema_Struct({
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
    Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
    ArchiveId: ArchiveIdString,
    ArchiveName: Schema_optionalKey(ArchiveNameString),
    ArchiveState: Schema_optionalKey(ArchiveState),
    LastUpdatedTimestamp: Schema_optionalKey(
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
  Schema_Struct({
    ExportId: ExportId,
  }),
);

export type GetArchiveExportRequest = {
  readonly ExportId: ExportId;
};

export const StartArchiveExportResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportId: Schema_optionalKey(ExportId),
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
  Schema_Struct({
    ArchivedMessageId: Schema_optionalKey(Schema_String),
    ReceivedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Date: Schema_optionalKey(Schema_String),
    To: Schema_optionalKey(Schema_String),
    From: Schema_optionalKey(Schema_String),
    Cc: Schema_optionalKey(Schema_String),
    Subject: Schema_optionalKey(Schema_String),
    MessageId: Schema_optionalKey(Schema_String),
    HasAttachments: Schema_optionalKey(Schema_Boolean),
    ReceivedHeaders: Schema_optionalKey(Schema_Array(Schema_String)),
    InReplyTo: Schema_optionalKey(Schema_String),
    XMailer: Schema_optionalKey(Schema_String),
    XOriginalMailer: Schema_optionalKey(Schema_String),
    XPriority: Schema_optionalKey(Schema_String),
    IngressPointId: Schema_optionalKey(IngressPointId),
    SenderHostname: Schema_optionalKey(Schema_String),
    SenderIpAddress: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    Envelope: Schema_optionalKey(Envelope),
    SourceArn: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      Body: Schema_optionalKey(MessageBody),
    }),
  );

export type GetArchiveMessageContentResponse = {
  readonly Body?: MessageBody;
};

export const GetArchiveSearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    SearchId: Schema_optionalKey(SearchId),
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
  Schema_Struct({
    IngressPointId: IngressPointId,
    IncludeTrustStoreContents: Schema_optionalKey(TrustStoreResponseOption),
  }),
);

export type GetIngressPointRequest = {
  readonly IngressPointId: IngressPointId;
  readonly IncludeTrustStoreContents?: TrustStoreResponseOption;
};

export const IngressPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IngressPointName: IngressPointName,
    IngressPointId: IngressPointId,
    Status: IngressPointStatus,
    Type: IngressPointType,
    ARecord: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "IngressPoint" }),
);

export type IngressPoint = {
  readonly IngressPointName: IngressPointName;
  readonly IngressPointId: IngressPointId;
  readonly Status: IngressPointStatus;
  readonly Type: IngressPointType;
  readonly ARecord?: typeof Schema_String.Type;
};

export const ListAddonInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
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
    Schema_Struct({
      AddressListId: AddressListId,
      NextToken: Schema_optionalKey(PaginationToken),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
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
  Schema_Struct({
    ArchiveId: ArchiveId,
    NextToken: Schema_optionalKey(PaginationToken),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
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
  Schema_Struct({
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListIngressPointsRequest = {
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListRelaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListRelaysRequest = {
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListRuleSetsRequest = ListAddonInstancesRequest;

export type ListRuleSetsRequest = {
  readonly NextToken?: PaginationToken;
  readonly PageSize?: typeof Schema_Number.Type;
};

export const ListTrafficPoliciesRequest = ListIngressPointsRequest;

export type ListTrafficPoliciesRequest = {
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceArn: TaggableResourceArn;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: TaggableResourceArn;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const ImportDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImportDataType: ImportDataType,
  }).annotate({ identifier: "ImportDataFormat" }),
);

export type ImportDataFormat = {
  readonly ImportDataType: ImportDataType;
};

export const ArchiveRetention = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        SecretArn: SecretArn,
      }).annotate({ title: "SecretArn" }),
      Schema_Struct({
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
  Schema_Struct({
    SubmissionTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: Schema_optionalKey(ExportState),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = {
  readonly SubmissionTimestamp?: typeof Schema_Number.Type;
  readonly CompletionTimestamp?: typeof Schema_Number.Type;
  readonly State?: ExportState;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const SearchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubmissionTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: Schema_optionalKey(SearchState),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SearchStatus" }),
);

export type SearchStatus = {
  readonly SubmissionTimestamp?: typeof Schema_Number.Type;
  readonly CompletionTimestamp?: typeof Schema_Number.Type;
  readonly State?: SearchState;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const AddressFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddressPrefix: Schema_optionalKey(AddressPrefix),
  }).annotate({ identifier: "AddressFilter" }),
);

export type AddressFilter = {
  readonly AddressPrefix?: AddressPrefix;
};

export const PrivateNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VpcEndpointId: VpcEndpointId,
    }).annotate({ identifier: "PrivateNetworkConfiguration" }),
);

export type PrivateNetworkConfiguration = {
  readonly VpcEndpointId: VpcEndpointId;
};

export const S3ExportDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3Location: Schema_optionalKey(S3Location),
    }).annotate({ identifier: "S3ExportDestinationConfiguration" }),
  );

export type S3ExportDestinationConfiguration = {
  readonly S3Location?: S3Location;
};

export const TrustStore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CAContent: CAContent,
    CrlContent: Schema_optionalKey(CrlContent),
    KmsKeyArn: Schema_optionalKey(KmsKeyArn),
  }).annotate({ identifier: "TrustStore" }),
);

export type TrustStore = {
  readonly CAContent: CAContent;
  readonly CrlContent?: CrlContent;
  readonly KmsKeyArn?: KmsKeyArn;
};

export const RuleDmarcExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Operator: RuleDmarcOperator,
    Values: Schema_Array(RuleDmarcPolicy).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "RuleDmarcExpression" }),
);

export type RuleDmarcExpression = {
  readonly Operator: RuleDmarcOperator;
  readonly Values: ReadonlyArray<RuleDmarcPolicy>;
};

export const RelayAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionFailurePolicy: Schema_optionalKey(ActionFailurePolicy),
    Relay: IdOrArn,
    MailFrom: Schema_optionalKey(MailFrom),
  }).annotate({ identifier: "RelayAction" }),
);

export type RelayAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly Relay: IdOrArn;
  readonly MailFrom?: MailFrom;
};

export const ArchiveAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionFailurePolicy: Schema_optionalKey(ActionFailurePolicy),
    TargetArchive: NameOrArn,
  }).annotate({ identifier: "ArchiveAction" }),
);

export type ArchiveAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly TargetArchive: NameOrArn;
};

export const SendAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionFailurePolicy: Schema_optionalKey(ActionFailurePolicy),
    RoleArn: IamRoleArn,
  }).annotate({ identifier: "SendAction" }),
);

export type SendAction = {
  readonly ActionFailurePolicy?: ActionFailurePolicy;
  readonly RoleArn: IamRoleArn;
};

export const DeliverToMailboxAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionFailurePolicy: Schema_optionalKey(ActionFailurePolicy),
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
  Schema_Struct({
    ActionFailurePolicy: Schema_optionalKey(ActionFailurePolicy),
    RoleArn: IamRoleArn,
    S3Bucket: S3Bucket,
    S3Prefix: Schema_optionalKey(S3Prefix),
    S3SseKmsKeyId: Schema_optionalKey(KmsKeyId),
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
  Schema_Struct({
    HeaderName: HeaderName,
    HeaderValue: HeaderValue,
  }).annotate({ identifier: "AddHeaderAction" }),
);

export type AddHeaderAction = {
  readonly HeaderName: HeaderName;
  readonly HeaderValue: HeaderValue;
};

export const ReplaceRecipientAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplaceWith: Schema_optionalKey(
      Schema_Array(EmailAddress).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "ReplaceRecipientAction" }),
);

export type ReplaceRecipientAction = {
  readonly ReplaceWith?: ReadonlyArray<EmailAddress>;
};

export const DeliverToQBusinessAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionFailurePolicy: Schema_optionalKey(ActionFailurePolicy),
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
  Schema_Struct({
    ActionFailurePolicy: Schema_optionalKey(ActionFailurePolicy),
    TopicArn: SnsTopicArn,
    RoleArn: IamRoleArn,
    Encoding: Schema_optionalKey(
      Schema_suspend(
        (): Schema_Codec<SnsNotificationEncoding> => SnsNotificationEncoding,
      ).annotate({ default: "UTF-8" }),
    ),
    PayloadType: Schema_optionalKey(
      Schema_suspend(
        (): Schema_Codec<SnsNotificationPayloadType> =>
          SnsNotificationPayloadType,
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
  Schema_Struct({
    ActionFailurePolicy: Schema_optionalKey(ActionFailurePolicy),
    RoleArn: IamRoleArn,
    Sender: EmailAddress,
    StatusCode: StatusCode,
    SmtpReplyCode: SmtpReplyCode,
    DiagnosticMessage: DiagnosticMessage,
    Message: Schema_optionalKey(BounceMessage),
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

export const InvokeLambdaAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionFailurePolicy: Schema_optionalKey(ActionFailurePolicy),
    FunctionArn: LambdaFunctionArn,
    InvocationType: LambdaInvocationType,
    RoleArn: IamRoleArn,
    RetryTimeMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2160).annotate({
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
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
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
    Schema_Union(
      [
        Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Struct({
    Analyzer: AnalyzerArn,
    ResultField: ResultField,
  }).annotate({ identifier: "Analysis" }),
);

export type Analysis = {
  readonly Analyzer: AnalyzerArn;
  readonly ResultField: ResultField;
};

export const IngressAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Analyzer: AnalyzerArn,
    ResultField: ResultField,
  }).annotate({ identifier: "IngressAnalysis" }),
);

export type IngressAnalysis = {
  readonly Analyzer: AnalyzerArn;
  readonly ResultField: ResultField;
};

export const RuleIsInAddressList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attribute: RuleAddressListEmailAttribute,
    AddressLists: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "RuleIsInAddressList" }),
);

export type RuleIsInAddressList = {
  readonly Attribute: RuleAddressListEmailAttribute;
  readonly AddressLists: ReadonlyArray<typeof Schema_String.Type>;
};

export const IngressIsInAddressList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attribute: IngressAddressListEmailAttribute,
    AddressLists: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "IngressIsInAddressList" }),
);

export type IngressIsInAddressList = {
  readonly Attribute: IngressAddressListEmailAttribute;
  readonly AddressLists: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListAddonSubscriptionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AddonSubscriptions: Schema_optionalKey(Schema_Array(AddonSubscription)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListAddonSubscriptionsResponse = {
  readonly AddonSubscriptions?: ReadonlyArray<AddonSubscription>;
  readonly NextToken?: PaginationToken;
};

export const ListAddonInstancesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddonInstances: Schema_optionalKey(Schema_Array(AddonInstance)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListAddonInstancesResponse = {
  readonly AddonInstances?: ReadonlyArray<AddonInstance>;
  readonly NextToken?: PaginationToken;
};

export const ListAddressListsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddressLists: Schema_Array(AddressList),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListAddressListsResponse = {
  readonly AddressLists: ReadonlyArray<AddressList>;
  readonly NextToken?: PaginationToken;
};

export const GetArchiveMessageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageDownloadLink: Schema_optionalKey(Schema_String),
    Metadata: Schema_optionalKey(Metadata),
    Envelope: Schema_optionalKey(Envelope),
  }),
);

export type GetArchiveMessageResponse = {
  readonly MessageDownloadLink?: typeof Schema_String.Type;
  readonly Metadata?: Metadata;
  readonly Envelope?: Envelope;
};

export const ListRelaysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Relays: Schema_Array(Relay),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListRelaysResponse = {
  readonly Relays: ReadonlyArray<Relay>;
  readonly NextToken?: PaginationToken;
};

export const ListRuleSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleSets: Schema_Array(RuleSet),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListRuleSetsResponse = {
  readonly RuleSets: ReadonlyArray<RuleSet>;
  readonly NextToken?: PaginationToken;
};

export const ListTrafficPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrafficPolicies: Schema_optionalKey(Schema_Array(TrafficPolicy)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListTrafficPoliciesResponse = {
  readonly TrafficPolicies?: ReadonlyArray<TrafficPolicy>;
  readonly NextToken?: PaginationToken;
};

export const ListMembersOfAddressListResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Addresses: Schema_Array(SavedAddress),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListMembersOfAddressListResponse = {
  readonly Addresses: ReadonlyArray<SavedAddress>;
  readonly NextToken?: PaginationToken;
};

export const ListArchivesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Archives: Schema_Array(Archive),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListArchivesResponse = {
  readonly Archives: ReadonlyArray<Archive>;
  readonly NextToken?: PaginationToken;
};

export const GetArchiveSearchResultsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Rows: Schema_optionalKey(Schema_Array(Row)),
    }),
);

export type GetArchiveSearchResultsResponse = {
  readonly Rows?: ReadonlyArray<Row>;
};

export const ListIngressPointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IngressPoints: Schema_optionalKey(Schema_Array(IngressPoint)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListIngressPointsResponse = {
  readonly IngressPoints?: ReadonlyArray<IngressPoint>;
  readonly NextToken?: PaginationToken;
};

export const CreateAddonInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(IdempotencyToken),
    AddonSubscriptionId: AddonSubscriptionId,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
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
    Schema_Struct({
      ClientToken: Schema_optionalKey(IdempotencyToken),
      AddonName: Schema_String,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateAddonSubscriptionRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly AddonName: typeof Schema_String.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateAddressListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(IdempotencyToken),
    AddressListName: AddressListName,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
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
    Schema_Struct({
      Tags: Schema_Array(Tag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(200),
      ),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: TaggableResourceArn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateAddressListImportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(IdempotencyToken),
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
    Schema_Struct({
      JobId: JobId,
      Name: JobName,
      Status: ImportJobStatus,
      PreSignedUrl: Schema_String.annotate({ format: "password" }),
      ImportedItemsCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      FailedItemsCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      ImportDataFormat: ImportDataFormat,
      AddressListId: AddressListId,
      CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StartTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Error: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    JobId: JobId,
    Name: JobName,
    Status: ImportJobStatus,
    PreSignedUrl: Schema_String.annotate({ format: "password" }),
    ImportedItemsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    FailedItemsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ImportDataFormat: ImportDataFormat,
    AddressListId: AddressListId,
    CreatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Error: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    ClientToken: Schema_optionalKey(IdempotencyToken),
    ArchiveName: ArchiveNameString,
    Retention: Schema_optionalKey(ArchiveRetention),
    KmsKeyArn: Schema_optionalKey(KmsKeyArn),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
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
  Schema_Struct({
    ArchiveId: ArchiveIdString,
    ArchiveName: ArchiveNameString,
    ArchiveArn: Schema_String,
    ArchiveState: ArchiveState,
    Retention: ArchiveRetention,
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    KmsKeyArn: Schema_optionalKey(KmsKeyArn),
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
  Schema_Struct({
    ArchiveId: ArchiveIdString,
    ArchiveName: Schema_optionalKey(ArchiveNameString),
    Retention: Schema_optionalKey(ArchiveRetention),
  }),
);

export type UpdateArchiveRequest = {
  readonly ArchiveId: ArchiveIdString;
  readonly ArchiveName?: ArchiveNameString;
  readonly Retention?: ArchiveRetention;
};

export const CreateRelayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(IdempotencyToken),
    RelayName: RelayName,
    ServerName: RelayServerName,
    ServerPort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    Authentication: RelayAuthentication,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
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
  Schema_Struct({
    RelayId: RelayId,
    RelayArn: Schema_optionalKey(Schema_String),
    RelayName: Schema_optionalKey(RelayName),
    ServerName: Schema_optionalKey(RelayServerName),
    ServerPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Authentication: Schema_optionalKey(RelayAuthentication),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimestamp: Schema_optionalKey(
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
  Schema_Struct({
    RelayId: RelayId,
    RelayName: Schema_optionalKey(RelayName),
    ServerName: Schema_optionalKey(RelayServerName),
    ServerPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Authentication: Schema_optionalKey(RelayAuthentication),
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
  Schema_Struct({
    ExportId: Schema_optionalKey(ExportId),
    Status: Schema_optionalKey(ExportStatus),
  }).annotate({ identifier: "ExportSummary" }),
);

export type ExportSummary = {
  readonly ExportId?: ExportId;
  readonly Status?: ExportStatus;
};

export const SearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SearchId: Schema_optionalKey(SearchId),
    Status: Schema_optionalKey(SearchStatus),
  }).annotate({ identifier: "SearchSummary" }),
);

export type SearchSummary = {
  readonly SearchId?: SearchId;
  readonly Status?: SearchStatus;
};

export const ListMembersOfAddressListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AddressListId: AddressListId,
      Filter: Schema_optionalKey(AddressFilter),
      NextToken: Schema_optionalKey(PaginationToken),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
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

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        PublicNetworkConfiguration: PublicNetworkConfiguration,
      }).annotate({ title: "PublicNetworkConfiguration" }),
      Schema_Struct({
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
    Schema_Union(
      [
        Schema_Struct({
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

export const TlsAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrustStore: Schema_optionalKey(TrustStore),
  }).annotate({ identifier: "TlsAuthConfiguration" }),
);

export type TlsAuthConfiguration = {
  readonly TrustStore?: TrustStore;
};

export const RuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Drop: DropAction,
      }).annotate({ title: "Drop" }),
      Schema_Struct({
        Relay: RelayAction,
      }).annotate({ title: "Relay" }),
      Schema_Struct({
        Archive: ArchiveAction,
      }).annotate({ title: "Archive" }),
      Schema_Struct({
        WriteToS3: S3Action,
      }).annotate({ title: "WriteToS3" }),
      Schema_Struct({
        Send: SendAction,
      }).annotate({ title: "Send" }),
      Schema_Struct({
        AddHeader: AddHeaderAction,
      }).annotate({ title: "AddHeader" }),
      Schema_Struct({
        ReplaceRecipient: ReplaceRecipientAction,
      }).annotate({ title: "ReplaceRecipient" }),
      Schema_Struct({
        DeliverToMailbox: DeliverToMailboxAction,
      }).annotate({ title: "DeliverToMailbox" }),
      Schema_Struct({
        DeliverToQBusiness: DeliverToQBusinessAction,
      }).annotate({ title: "DeliverToQBusiness" }),
      Schema_Struct({
        PublishToSns: SnsAction,
      }).annotate({ title: "PublishToSns" }),
      Schema_Struct({
        Bounce: BounceAction,
      }).annotate({ title: "Bounce" }),
      Schema_Struct({
        InvokeLambda: InvokeLambdaAction,
      }).annotate({ title: "InvokeLambda" }),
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
    };

export const RuleNumberExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    Evaluate: RuleIpToEvaluate,
    Operator: RuleIpOperator,
    Values: Schema_Array(RuleIpStringValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "RuleIpExpression" }),
);

export type RuleIpExpression = {
  readonly Evaluate: RuleIpToEvaluate;
  readonly Operator: RuleIpOperator;
  readonly Values: ReadonlyArray<RuleIpStringValue>;
};

export const IngressIpv4Expression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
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
    Schema_Struct({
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
  Schema_Struct({
    Evaluate: ArchiveStringToEvaluate,
    Operator: ArchiveStringOperator,
    Values: Schema_Array(StringValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "ArchiveStringExpression" }),
);

export type ArchiveStringExpression = {
  readonly Evaluate: ArchiveStringToEvaluate;
  readonly Operator: ArchiveStringOperator;
  readonly Values: ReadonlyArray<StringValue>;
};

export const ArchiveBooleanExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Evaluate: ArchiveBooleanToEvaluate,
    Operator: ArchiveBooleanOperator,
  }).annotate({ identifier: "ArchiveBooleanExpression" }),
);

export type ArchiveBooleanExpression = {
  readonly Evaluate: ArchiveBooleanToEvaluate;
  readonly Operator: ArchiveBooleanOperator;
};

export const RuleStringToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Attribute: RuleStringEmailAttribute,
      }).annotate({ title: "Attribute" }),
      Schema_Struct({
        MimeHeaderAttribute: MimeHeaderAttribute,
      }).annotate({ title: "MimeHeaderAttribute" }),
      Schema_Struct({
        Analysis: Analysis,
      }).annotate({ title: "Analysis" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        Attribute: RuleVerdictAttribute,
      }).annotate({ title: "Attribute" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        Attribute: IngressStringEmailAttribute,
      }).annotate({ title: "Attribute" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        Attribute: RuleBooleanEmailAttribute,
      }).annotate({ title: "Attribute" }),
      Schema_Struct({
        Analysis: Analysis,
      }).annotate({ title: "Analysis" }),
      Schema_Struct({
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

export const IngressBooleanToEvaluate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Analysis: IngressAnalysis,
      }).annotate({ title: "Analysis" }),
      Schema_Struct({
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
    Schema_Struct({
      ImportJobs: Schema_Array(ImportJob),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListAddressListImportJobsResponse = {
  readonly ImportJobs: ReadonlyArray<ImportJob>;
  readonly NextToken?: PaginationToken;
};

export const ListArchiveExportsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Exports: Schema_optionalKey(Schema_Array(ExportSummary)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListArchiveExportsResponse = {
  readonly Exports?: ReadonlyArray<ExportSummary>;
  readonly NextToken?: PaginationToken;
};

export const ListArchiveSearchesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Searches: Schema_optionalKey(Schema_Array(SearchSummary)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListArchiveSearchesResponse = {
  readonly Searches?: ReadonlyArray<SearchSummary>;
  readonly NextToken?: PaginationToken;
};

export const IngressPointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        SmtpPassword: SmtpPassword,
      }).annotate({ title: "SmtpPassword" }),
      Schema_Struct({
        SecretArn: SecretArn,
      }).annotate({ title: "SecretArn" }),
      Schema_Struct({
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
    Schema_Struct({
      IngressPointPasswordConfiguration: Schema_optionalKey(
        IngressPointPasswordConfiguration,
      ),
      SecretArn: Schema_optionalKey(SecretArn),
      TlsAuthConfiguration: Schema_optionalKey(TlsAuthConfiguration),
    }).annotate({ identifier: "IngressPointAuthConfiguration" }),
);

export type IngressPointAuthConfiguration = {
  readonly IngressPointPasswordConfiguration?: IngressPointPasswordConfiguration;
  readonly SecretArn?: SecretArn;
  readonly TlsAuthConfiguration?: TlsAuthConfiguration;
};

export const ArchiveFilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        StringExpression: ArchiveStringExpression,
      }).annotate({ title: "StringExpression" }),
      Schema_Struct({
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
  Schema_Struct({
    Evaluate: RuleStringToEvaluate,
    Operator: RuleStringOperator,
    Values: Schema_Array(RuleStringValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "RuleStringExpression" }),
);

export type RuleStringExpression = {
  readonly Evaluate: RuleStringToEvaluate;
  readonly Operator: RuleStringOperator;
  readonly Values: ReadonlyArray<RuleStringValue>;
};

export const RuleVerdictExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Evaluate: RuleVerdictToEvaluate,
    Operator: RuleVerdictOperator,
    Values: Schema_Array(RuleVerdict).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "RuleVerdictExpression" }),
);

export type RuleVerdictExpression = {
  readonly Evaluate: RuleVerdictToEvaluate;
  readonly Operator: RuleVerdictOperator;
  readonly Values: ReadonlyArray<RuleVerdict>;
};

export const IngressStringExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    Evaluate: RuleBooleanToEvaluate,
    Operator: RuleBooleanOperator,
  }).annotate({ identifier: "RuleBooleanExpression" }),
);

export type RuleBooleanExpression = {
  readonly Evaluate: RuleBooleanToEvaluate;
  readonly Operator: RuleBooleanOperator;
};

export const IngressBooleanExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Evaluate: IngressBooleanToEvaluate,
    Operator: IngressBooleanOperator,
  }).annotate({ identifier: "IngressBooleanExpression" }),
);

export type IngressBooleanExpression = {
  readonly Evaluate: IngressBooleanToEvaluate;
  readonly Operator: IngressBooleanOperator;
};

export const CreateIngressPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(IdempotencyToken),
    IngressPointName: IngressPointName,
    Type: IngressPointType,
    RuleSetId: RuleSetId,
    TrafficPolicyId: TrafficPolicyId,
    IngressPointConfiguration: Schema_optionalKey(IngressPointConfiguration),
    NetworkConfiguration: Schema_optionalKey(NetworkConfiguration),
    TlsPolicy: Schema_optionalKey(TlsPolicy),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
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
  Schema_Struct({
    IngressPointId: IngressPointId,
    IngressPointName: Schema_optionalKey(IngressPointName),
    StatusToUpdate: Schema_optionalKey(IngressPointStatusToUpdate),
    RuleSetId: Schema_optionalKey(RuleSetId),
    TrafficPolicyId: Schema_optionalKey(TrafficPolicyId),
    IngressPointConfiguration: Schema_optionalKey(IngressPointConfiguration),
    TlsPolicy: Schema_optionalKey(TlsPolicy),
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
  Schema_Struct({
    IngressPointId: IngressPointId,
    IngressPointName: IngressPointName,
    IngressPointArn: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(IngressPointStatus),
    Type: Schema_optionalKey(IngressPointType),
    ARecord: Schema_optionalKey(Schema_String),
    RuleSetId: Schema_optionalKey(RuleSetId),
    TrafficPolicyId: Schema_optionalKey(TrafficPolicyId),
    IngressPointAuthConfiguration: Schema_optionalKey(
      IngressPointAuthConfiguration,
    ),
    NetworkConfiguration: Schema_optionalKey(NetworkConfiguration),
    TlsPolicy: Schema_optionalKey(TlsPolicy),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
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
  Schema_Struct({
    Include: Schema_optionalKey(
      Schema_Array(ArchiveFilterCondition).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    Unless: Schema_optionalKey(
      Schema_Array(ArchiveFilterCondition).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "ArchiveFilters" }),
);

export type ArchiveFilters = {
  readonly Include?: ReadonlyArray<ArchiveFilterCondition>;
  readonly Unless?: ReadonlyArray<ArchiveFilterCondition>;
};

export const RuleCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        BooleanExpression: RuleBooleanExpression,
      }).annotate({ title: "BooleanExpression" }),
      Schema_Struct({
        StringExpression: RuleStringExpression,
      }).annotate({ title: "StringExpression" }),
      Schema_Struct({
        NumberExpression: RuleNumberExpression,
      }).annotate({ title: "NumberExpression" }),
      Schema_Struct({
        IpExpression: RuleIpExpression,
      }).annotate({ title: "IpExpression" }),
      Schema_Struct({
        VerdictExpression: RuleVerdictExpression,
      }).annotate({ title: "VerdictExpression" }),
      Schema_Struct({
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

export const PolicyCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        StringExpression: IngressStringExpression,
      }).annotate({ title: "StringExpression" }),
      Schema_Struct({
        IpExpression: IngressIpv4Expression,
      }).annotate({ title: "IpExpression" }),
      Schema_Struct({
        Ipv6Expression: IngressIpv6Expression,
      }).annotate({ title: "Ipv6Expression" }),
      Schema_Struct({
        TlsExpression: IngressTlsProtocolExpression,
      }).annotate({ title: "TlsExpression" }),
      Schema_Struct({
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
  Schema_Struct({
    ArchiveId: Schema_optionalKey(ArchiveId),
    Filters: Schema_optionalKey(ArchiveFilters),
    FromTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ToTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExportDestinationConfiguration: Schema_optionalKey(
      ExportDestinationConfiguration,
    ),
    Status: Schema_optionalKey(ExportStatus),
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
  Schema_Struct({
    ArchiveId: Schema_optionalKey(ArchiveId),
    Filters: Schema_optionalKey(ArchiveFilters),
    FromTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ToTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Status: Schema_optionalKey(SearchStatus),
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
  Schema_Struct({
    ArchiveId: ArchiveId,
    Filters: Schema_optionalKey(ArchiveFilters),
    FromTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ToTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExportDestinationConfiguration: ExportDestinationConfiguration,
    IncludeMetadata: Schema_optionalKey(Schema_Boolean),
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
  Schema_Struct({
    ArchiveId: ArchiveId,
    Filters: Schema_optionalKey(ArchiveFilters),
    FromTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ToTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    MaxResults: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1000).annotate({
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
  Schema_Struct({
    Name: Schema_optionalKey(RuleName),
    Conditions: Schema_optionalKey(
      Schema_Array(RuleCondition).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    Unless: Schema_optionalKey(
      Schema_Array(RuleCondition).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    Actions: Schema_Array(RuleAction).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = {
  readonly Name?: RuleName;
  readonly Conditions?: ReadonlyArray<RuleCondition>;
  readonly Unless?: ReadonlyArray<RuleCondition>;
  readonly Actions: ReadonlyArray<RuleAction>;
};

export const PolicyStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Conditions: Schema_Array(PolicyCondition).check(Schema_isMinLength(1)),
    Action: AcceptAction,
  }).annotate({ identifier: "PolicyStatement" }),
);

export type PolicyStatement = {
  readonly Conditions: ReadonlyArray<PolicyCondition>;
  readonly Action: AcceptAction;
};

export const CreateRuleSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(IdempotencyToken),
    RuleSetName: RuleSetName,
    Rules: Schema_Array(Rule).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(40),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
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
  Schema_Struct({
    RuleSetId: RuleSetId,
    RuleSetArn: Schema_String,
    RuleSetName: RuleSetName,
    CreatedDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModificationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Rules: Schema_Array(Rule).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(40),
    ),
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
  Schema_Struct({
    RuleSetId: RuleSetId,
    RuleSetName: Schema_optionalKey(RuleSetName),
    Rules: Schema_optionalKey(
      Schema_Array(Rule).check(Schema_isMinLength(0), Schema_isMaxLength(40)),
    ),
  }),
);

export type UpdateRuleSetRequest = {
  readonly RuleSetId: RuleSetId;
  readonly RuleSetName?: RuleSetName;
  readonly Rules?: ReadonlyArray<Rule>;
};

export const CreateTrafficPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(IdempotencyToken),
    TrafficPolicyName: TrafficPolicyName,
    PolicyStatements: Schema_Array(PolicyStatement),
    DefaultAction: AcceptAction,
    MaxMessageSizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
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
  Schema_Struct({
    TrafficPolicyName: TrafficPolicyName,
    TrafficPolicyId: TrafficPolicyId,
    TrafficPolicyArn: Schema_optionalKey(Schema_String),
    PolicyStatements: Schema_optionalKey(Schema_Array(PolicyStatement)),
    MaxMessageSizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DefaultAction: Schema_optionalKey(AcceptAction),
    CreatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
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
  Schema_Struct({
    TrafficPolicyId: TrafficPolicyId,
    TrafficPolicyName: Schema_optionalKey(TrafficPolicyName),
    PolicyStatements: Schema_optionalKey(Schema_Array(PolicyStatement)),
    DefaultAction: Schema_optionalKey(AcceptAction),
    MaxMessageSizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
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
