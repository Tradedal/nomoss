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
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{22}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^id#[a-zA-Z0-9]{22}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(id#[a-zA-Z0-9]{22}|[a-zA-Z0-9][a-zA-Z0-9_-]*)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\p{ASCII}{0,8192}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:voiceid.+:[0-9]{12}:domain\\/[a-zA-Z0-9]{22}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

export const DomainId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(22),
    Schema_isMaxCodePoints(22),
    schemaPattern.annotate({ identifier: "DomainId" }),
  ),
);

export type DomainId = typeof DomainId.Type;

export const WatchlistId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(22),
    Schema_isMaxCodePoints(22),
    schemaPattern.annotate({ identifier: "WatchlistId" }),
  ),
);

export type WatchlistId = typeof WatchlistId.Type;

export const FraudsterId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(25),
    Schema_isMaxCodePoints(25),
    schemaPattern_2.annotate({ identifier: "FraudsterId" }),
  ),
);

export type FraudsterId = typeof FraudsterId.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(Schema_isMinLength(1).annotate({ identifier: "String" })),
);

export type String1 = typeof String1.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BATCH_JOB"),
    Schema_Literal("COMPLIANCE_CONSENT"),
    Schema_Literal("DOMAIN"),
    Schema_Literal("FRAUDSTER"),
    Schema_Literal("SESSION"),
    Schema_Literal("SPEAKER"),
    Schema_Literal("WATCHLIST"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ConflictType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ANOTHER_ACTIVE_STREAM"),
    Schema_Literal("DOMAIN_NOT_ACTIVE"),
    Schema_Literal("CANNOT_CHANGE_SPEAKER_AFTER_ENROLLMENT"),
    Schema_Literal("ENROLLMENT_ALREADY_EXISTS"),
    Schema_Literal("SPEAKER_NOT_SET"),
    Schema_Literal("SPEAKER_OPTED_OUT"),
    Schema_Literal("CONCURRENT_CHANGES"),
    Schema_Literal("DOMAIN_LOCKED_FROM_ENCRYPTION_UPDATES"),
    Schema_Literal("CANNOT_DELETE_NON_EMPTY_WATCHLIST"),
    Schema_Literal("FRAUDSTER_MUST_BELONG_TO_AT_LEAST_ONE_WATCHLIST"),
  ]).annotate({ identifier: "ConflictType" }),
);

export type ConflictType = typeof ConflictType.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ClientTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ClientTokenString" }),
  ),
);

export type ClientTokenString = typeof ClientTokenString.Type;

export const WatchlistName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "WatchlistName" }),
  ),
);

export type WatchlistName = typeof WatchlistName.Type;

export const WatchlistDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "WatchlistDescription" }),
  ),
);

export type WatchlistDescription = typeof WatchlistDescription.Type;

export const SpeakerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "SpeakerId" }),
  ),
);

export type SpeakerId = typeof SpeakerId.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(22),
    Schema_isMaxCodePoints(22),
    schemaPattern.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const SessionNameOrId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36),
    schemaPattern_6.annotate({ identifier: "SessionNameOrId" }),
  ),
);

export type SessionNameOrId = typeof SessionNameOrId.Type;

export const SessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(25),
    Schema_isMaxCodePoints(25),
    schemaPattern_2.annotate({ identifier: "SessionId" }),
  ),
);

export type SessionId = typeof SessionId.Type;

export const SessionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "SessionName" }),
  ),
);

export type SessionName = typeof SessionName.Type;

export const StreamingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_CONFIGURATION"),
    Schema_Literal("ONGOING"),
    Schema_Literal("ENDED"),
  ]).annotate({ identifier: "StreamingStatus" }),
);

export type StreamingStatus = typeof StreamingStatus.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192),
    schemaPattern_7.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const FraudsterRegistrationJobStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("SUBMITTED"),
      Schema_Literal("IN_PROGRESS"),
      Schema_Literal("COMPLETED"),
      Schema_Literal("COMPLETED_WITH_ERRORS"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "FraudsterRegistrationJobStatus" }),
);

export type FraudsterRegistrationJobStatus =
  typeof FraudsterRegistrationJobStatus.Type;

export const SpeakerEnrollmentJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("COMPLETED_WITH_ERRORS"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "SpeakerEnrollmentJobStatus" }),
);

export type SpeakerEnrollmentJobStatus = typeof SpeakerEnrollmentJobStatus.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_8.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const JobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "JobName" }),
  ),
);

export type JobName = typeof JobName.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_9.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const GeneratedFraudsterId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(25),
    Schema_isMaxCodePoints(25),
    schemaPattern_2.annotate({ identifier: "GeneratedFraudsterId" }),
  ),
);

export type GeneratedFraudsterId = typeof GeneratedFraudsterId.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "Arn" })),
);

export type Arn = typeof Arn.Type;

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("PENDING"),
    Schema_Literal("SUSPENDED"),
  ]).annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = typeof DomainStatus.Type;

export const JobProgress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PercentComplete: Schema_optionalKey(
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
  }).annotate({ identifier: "JobProgress" }),
);

export type JobProgress = typeof JobProgress.Type;

export const CustomerSpeakerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "CustomerSpeakerId" }),
  ),
);

export type CustomerSpeakerId = typeof CustomerSpeakerId.Type;

export const GeneratedSpeakerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(25),
    Schema_isMaxCodePoints(25),
    schemaPattern_2.annotate({ identifier: "GeneratedSpeakerId" }),
  ),
);

export type GeneratedSpeakerId = typeof GeneratedSpeakerId.Type;

export const SpeakerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENROLLED"),
    Schema_Literal("EXPIRED"),
    Schema_Literal("OPTED_OUT"),
    Schema_Literal("PENDING"),
  ]).annotate({ identifier: "SpeakerStatus" }),
);

export type SpeakerStatus = typeof SpeakerStatus.Type;

export const UniqueIdLarge = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(22),
    Schema_isMaxCodePoints(22),
    schemaPattern.annotate({ identifier: "UniqueIdLarge" }),
  ),
);

export type UniqueIdLarge = typeof UniqueIdLarge.Type;

export const AuthenticationDecision = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCEPT"),
    Schema_Literal("REJECT"),
    Schema_Literal("NOT_ENOUGH_SPEECH"),
    Schema_Literal("SPEAKER_NOT_ENROLLED"),
    Schema_Literal("SPEAKER_OPTED_OUT"),
    Schema_Literal("SPEAKER_ID_NOT_PROVIDED"),
    Schema_Literal("SPEAKER_EXPIRED"),
  ]).annotate({ identifier: "AuthenticationDecision" }),
);

export type AuthenticationDecision = typeof AuthenticationDecision.Type;

export const AuthenticationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AcceptanceThreshold: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "AuthenticationConfiguration" }),
);

export type AuthenticationConfiguration =
  typeof AuthenticationConfiguration.Type;

export const FraudDetectionDecision = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HIGH_RISK"),
    Schema_Literal("LOW_RISK"),
    Schema_Literal("NOT_ENOUGH_SPEECH"),
  ]).annotate({ identifier: "FraudDetectionDecision" }),
);

export type FraudDetectionDecision = typeof FraudDetectionDecision.Type;

export const FraudDetectionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("KNOWN_FRAUDSTER"),
    Schema_Literal("VOICE_SPOOFING"),
  ]).annotate({ identifier: "FraudDetectionReason" }),
);

export type FraudDetectionReason = typeof FraudDetectionReason.Type;

export const DuplicateRegistrationAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("SKIP"),
      Schema_Literal("REGISTER_AS_NEW"),
    ]).annotate({ identifier: "DuplicateRegistrationAction" }),
);

export type DuplicateRegistrationAction =
  typeof DuplicateRegistrationAction.Type;

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof S3Uri.Type;

export const ExistingEnrollmentAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SKIP"), Schema_Literal("OVERWRITE")]).annotate({
    identifier: "ExistingEnrollmentAction",
  }),
);

export type ExistingEnrollmentAction = typeof ExistingEnrollmentAction.Type;

export const ServerSideEncryptionUpdateStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("IN_PROGRESS"),
      Schema_Literal("COMPLETED"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "ServerSideEncryptionUpdateStatus" }),
  );

export type ServerSideEncryptionUpdateStatus =
  typeof ServerSideEncryptionUpdateStatus.Type;

export const VoiceSpoofingRisk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RiskScore: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "VoiceSpoofingRisk" }),
);

export type VoiceSpoofingRisk = typeof VoiceSpoofingRisk.Type;

export const FraudDetectionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IGNORE"), Schema_Literal("FAIL")]).annotate({
    identifier: "FraudDetectionAction",
  }),
);

export type FraudDetectionAction = typeof FraudDetectionAction.Type;

export const DeleteDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
  }),
);

export type DeleteDomainRequest = typeof DeleteDomainRequest.Type;

export const DescribeDomainRequest = DeleteDomainRequest;

export type DescribeDomainRequest = typeof DescribeDomainRequest.Type;

export const DeleteWatchlistRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    WatchlistId: WatchlistId,
  }),
);

export type DeleteWatchlistRequest = typeof DeleteWatchlistRequest.Type;

export const DescribeWatchlistRequest = DeleteWatchlistRequest;

export type DescribeWatchlistRequest = typeof DescribeWatchlistRequest.Type;

export const WatchlistDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultWatchlistId: WatchlistId,
  }).annotate({ identifier: "WatchlistDetails" }),
);

export type WatchlistDetails = typeof WatchlistDetails.Type;

export const FraudDetectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RiskThreshold: Schema_optionalKey(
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
      WatchlistId: Schema_optionalKey(WatchlistId),
    }).annotate({ identifier: "FraudDetectionConfiguration" }),
);

export type FraudDetectionConfiguration =
  typeof FraudDetectionConfiguration.Type;

export const AssociateFraudsterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    WatchlistId: WatchlistId,
    FraudsterId: FraudsterId,
  }),
);

export type AssociateFraudsterRequest = typeof AssociateFraudsterRequest.Type;

export const DeleteFraudsterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    FraudsterId: FraudsterId,
  }),
);

export type DeleteFraudsterRequest = typeof DeleteFraudsterRequest.Type;

export const DescribeFraudsterRequest = DeleteFraudsterRequest;

export type DescribeFraudsterRequest = typeof DescribeFraudsterRequest.Type;

export const DisassociateFraudsterRequest = AssociateFraudsterRequest;

export type DisassociateFraudsterRequest =
  typeof DisassociateFraudsterRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(String1),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = ValidationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const FailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusCode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Message: Schema_optionalKey(String1),
  }).annotate({ identifier: "FailureDetails" }),
);

export type FailureDetails = typeof FailureDetails.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(String1),
    ResourceType: Schema_optionalKey(ResourceType),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(String1),
    ConflictType: Schema_optionalKey(ConflictType),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const CreateWatchlistRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    Name: WatchlistName,
    Description: Schema_optionalKey(WatchlistDescription),
    ClientToken: Schema_optionalKey(ClientTokenString),
  }),
);

export type CreateWatchlistRequest = typeof CreateWatchlistRequest.Type;

export const UpdateWatchlistRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    WatchlistId: WatchlistId,
    Name: Schema_optionalKey(WatchlistName),
    Description: Schema_optionalKey(WatchlistDescription),
  }),
);

export type UpdateWatchlistRequest = typeof UpdateWatchlistRequest.Type;

export const Watchlist = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    WatchlistId: Schema_optionalKey(WatchlistId),
    Name: Schema_optionalKey(WatchlistName),
    Description: Schema_optionalKey(WatchlistDescription),
    DefaultWatchlist: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Watchlist" }),
);

export type Watchlist = typeof Watchlist.Type;

export const WatchlistSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    WatchlistId: Schema_optionalKey(WatchlistId),
    Name: Schema_optionalKey(WatchlistName),
    Description: Schema_optionalKey(WatchlistDescription),
    DefaultWatchlist: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "WatchlistSummary" }),
);

export type WatchlistSummary = typeof WatchlistSummary.Type;

export const DeleteSpeakerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    SpeakerId: SpeakerId,
  }),
);

export type DeleteSpeakerRequest = typeof DeleteSpeakerRequest.Type;

export const DescribeSpeakerRequest = DeleteSpeakerRequest;

export type DescribeSpeakerRequest = typeof DescribeSpeakerRequest.Type;

export const OptOutSpeakerRequest = DeleteSpeakerRequest;

export type OptOutSpeakerRequest = typeof OptOutSpeakerRequest.Type;

export const DescribeFraudsterRegistrationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainId: DomainId,
      JobId: JobId,
    }),
  );

export type DescribeFraudsterRegistrationJobRequest =
  typeof DescribeFraudsterRegistrationJobRequest.Type;

export const DescribeSpeakerEnrollmentJobRequest =
  DescribeFraudsterRegistrationJobRequest;

export type DescribeSpeakerEnrollmentJobRequest =
  typeof DescribeSpeakerEnrollmentJobRequest.Type;

export const EvaluateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    SessionNameOrId: SessionNameOrId,
  }),
);

export type EvaluateSessionRequest = typeof EvaluateSessionRequest.Type;

export const ListDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDomainsRequest = typeof ListDomainsRequest.Type;

export const ListFraudstersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    WatchlistId: Schema_optionalKey(WatchlistId),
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

export type ListFraudstersRequest = typeof ListFraudstersRequest.Type;

export const ListSpeakersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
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

export type ListSpeakersRequest = typeof ListSpeakersRequest.Type;

export const ListWatchlistsRequest = ListSpeakersRequest;

export type ListWatchlistsRequest = typeof ListWatchlistsRequest.Type;

export const ListFraudsterRegistrationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainId: DomainId,
      JobStatus: Schema_optionalKey(FraudsterRegistrationJobStatus),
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

export type ListFraudsterRegistrationJobsRequest =
  typeof ListFraudsterRegistrationJobsRequest.Type;

export const ListSpeakerEnrollmentJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainId: DomainId,
      JobStatus: Schema_optionalKey(SpeakerEnrollmentJobStatus),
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

export type ListSpeakerEnrollmentJobsRequest =
  typeof ListSpeakerEnrollmentJobsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Fraudster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    GeneratedFraudsterId: Schema_optionalKey(GeneratedFraudsterId),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    WatchlistIds: Schema_optionalKey(Schema_Array(WatchlistId)),
  }).annotate({ identifier: "Fraudster" }),
);

export type Fraudster = typeof Fraudster.Type;

export const FraudsterSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    GeneratedFraudsterId: Schema_optionalKey(GeneratedFraudsterId),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    WatchlistIds: Schema_optionalKey(Schema_Array(WatchlistId)),
  }).annotate({ identifier: "FraudsterSummary" }),
);

export type FraudsterSummary = typeof FraudsterSummary.Type;

export const KnownFraudsterRisk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RiskScore: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    GeneratedFraudsterId: Schema_optionalKey(GeneratedFraudsterId),
  }).annotate({ identifier: "KnownFraudsterRisk" }),
);

export type KnownFraudsterRisk = typeof KnownFraudsterRisk.Type;

export const ServerSideEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KmsKeyId: KmsKeyId,
    }).annotate({ identifier: "ServerSideEncryptionConfiguration" }),
  );

export type ServerSideEncryptionConfiguration =
  typeof ServerSideEncryptionConfiguration.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Speaker = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    CustomerSpeakerId: Schema_optionalKey(CustomerSpeakerId),
    GeneratedSpeakerId: Schema_optionalKey(GeneratedSpeakerId),
    Status: Schema_optionalKey(SpeakerStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastAccessedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Speaker" }),
);

export type Speaker = typeof Speaker.Type;

export const SpeakerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    CustomerSpeakerId: Schema_optionalKey(CustomerSpeakerId),
    GeneratedSpeakerId: Schema_optionalKey(GeneratedSpeakerId),
    Status: Schema_optionalKey(SpeakerStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastAccessedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SpeakerSummary" }),
);

export type SpeakerSummary = typeof SpeakerSummary.Type;

export const AuthenticationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationResultId: Schema_optionalKey(UniqueIdLarge),
    AudioAggregationStartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AudioAggregationEndedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CustomerSpeakerId: Schema_optionalKey(CustomerSpeakerId),
    GeneratedSpeakerId: Schema_optionalKey(GeneratedSpeakerId),
    Decision: Schema_optionalKey(AuthenticationDecision),
    Score: Schema_optionalKey(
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
    Configuration: Schema_optionalKey(AuthenticationConfiguration),
  }).annotate({ identifier: "AuthenticationResult" }),
);

export type AuthenticationResult = typeof AuthenticationResult.Type;

export const RegistrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DuplicateRegistrationAction: Schema_optionalKey(
      DuplicateRegistrationAction,
    ),
    FraudsterSimilarityThreshold: Schema_optionalKey(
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
    WatchlistIds: Schema_optionalKey(
      Schema_Array(WatchlistId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "RegistrationConfig" }),
);

export type RegistrationConfig = typeof RegistrationConfig.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const OutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
    KmsKeyId: Schema_optionalKey(KmsKeyId),
  }).annotate({ identifier: "OutputDataConfig" }),
);

export type OutputDataConfig = typeof OutputDataConfig.Type;

export const ServerSideEncryptionUpdateDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OldKmsKeyId: Schema_optionalKey(KmsKeyId),
      UpdateStatus: Schema_optionalKey(ServerSideEncryptionUpdateStatus),
      Message: Schema_optionalKey(String1),
    }).annotate({ identifier: "ServerSideEncryptionUpdateDetails" }),
  );

export type ServerSideEncryptionUpdateDetails =
  typeof ServerSideEncryptionUpdateDetails.Type;

export const EnrollmentJobFraudDetectionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FraudDetectionAction: Schema_optionalKey(FraudDetectionAction),
      RiskThreshold: Schema_optionalKey(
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
      WatchlistIds: Schema_optionalKey(
        Schema_Array(WatchlistId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    }).annotate({ identifier: "EnrollmentJobFraudDetectionConfig" }),
  );

export type EnrollmentJobFraudDetectionConfig =
  typeof EnrollmentJobFraudDetectionConfig.Type;

export const FraudsterRegistrationJobSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      JobId: Schema_optionalKey(JobId),
      JobStatus: Schema_optionalKey(FraudsterRegistrationJobStatus),
      DomainId: Schema_optionalKey(DomainId),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureDetails: Schema_optionalKey(FailureDetails),
      JobProgress: Schema_optionalKey(JobProgress),
    }).annotate({ identifier: "FraudsterRegistrationJobSummary" }),
);

export type FraudsterRegistrationJobSummary =
  typeof FraudsterRegistrationJobSummary.Type;

export const SpeakerEnrollmentJobSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      JobId: Schema_optionalKey(JobId),
      JobStatus: Schema_optionalKey(SpeakerEnrollmentJobStatus),
      DomainId: Schema_optionalKey(DomainId),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureDetails: Schema_optionalKey(FailureDetails),
      JobProgress: Schema_optionalKey(JobProgress),
    }).annotate({ identifier: "SpeakerEnrollmentJobSummary" }),
);

export type SpeakerEnrollmentJobSummary =
  typeof SpeakerEnrollmentJobSummary.Type;

export const CreateWatchlistResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Watchlist: Schema_optionalKey(Watchlist),
  }),
);

export type CreateWatchlistResponse = typeof CreateWatchlistResponse.Type;

export const DescribeWatchlistResponse = CreateWatchlistResponse;

export type DescribeWatchlistResponse = typeof DescribeWatchlistResponse.Type;

export const UpdateWatchlistResponse = CreateWatchlistResponse;

export type UpdateWatchlistResponse = typeof UpdateWatchlistResponse.Type;

export const ListWatchlistsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WatchlistSummaries: Schema_optionalKey(Schema_Array(WatchlistSummary)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListWatchlistsResponse = typeof ListWatchlistsResponse.Type;

export const AssociateFraudsterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Fraudster: Schema_optionalKey(Fraudster),
  }),
);

export type AssociateFraudsterResponse = typeof AssociateFraudsterResponse.Type;

export const DescribeFraudsterResponse = AssociateFraudsterResponse;

export type DescribeFraudsterResponse = typeof DescribeFraudsterResponse.Type;

export const DisassociateFraudsterResponse = AssociateFraudsterResponse;

export type DisassociateFraudsterResponse =
  typeof DisassociateFraudsterResponse.Type;

export const ListFraudstersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FraudsterSummaries: Schema_optionalKey(Schema_Array(FraudsterSummary)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListFraudstersResponse = typeof ListFraudstersResponse.Type;

export const FraudRiskDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KnownFraudsterRisk: KnownFraudsterRisk,
    VoiceSpoofingRisk: VoiceSpoofingRisk,
  }).annotate({ identifier: "FraudRiskDetails" }),
);

export type FraudRiskDetails = typeof FraudRiskDetails.Type;

export const UpdateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    Name: DomainName,
    Description: Schema_optionalKey(Description),
    ServerSideEncryptionConfiguration: ServerSideEncryptionConfiguration,
  }),
);

export type UpdateDomainRequest = typeof UpdateDomainRequest.Type;

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: DomainName,
    Description: Schema_optionalKey(Description),
    ServerSideEncryptionConfiguration: ServerSideEncryptionConfiguration,
    ClientToken: Schema_optionalKey(ClientTokenString),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateDomainRequest = typeof CreateDomainRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DescribeSpeakerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Speaker: Schema_optionalKey(Speaker),
  }),
);

export type DescribeSpeakerResponse = typeof DescribeSpeakerResponse.Type;

export const OptOutSpeakerResponse = DescribeSpeakerResponse;

export type OptOutSpeakerResponse = typeof OptOutSpeakerResponse.Type;

export const ListSpeakersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SpeakerSummaries: Schema_optionalKey(Schema_Array(SpeakerSummary)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListSpeakersResponse = typeof ListSpeakersResponse.Type;

export const StartFraudsterRegistrationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(ClientTokenString),
      JobName: Schema_optionalKey(JobName),
      DomainId: DomainId,
      DataAccessRoleArn: IamRoleArn,
      RegistrationConfig: Schema_optionalKey(RegistrationConfig),
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
    }),
  );

export type StartFraudsterRegistrationJobRequest =
  typeof StartFraudsterRegistrationJobRequest.Type;

export const FraudsterRegistrationJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_optionalKey(JobName),
    JobId: Schema_optionalKey(JobId),
    JobStatus: Schema_optionalKey(FraudsterRegistrationJobStatus),
    DomainId: Schema_optionalKey(DomainId),
    DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    RegistrationConfig: Schema_optionalKey(RegistrationConfig),
    InputDataConfig: Schema_optionalKey(InputDataConfig),
    OutputDataConfig: Schema_optionalKey(OutputDataConfig),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureDetails: Schema_optionalKey(FailureDetails),
    JobProgress: Schema_optionalKey(JobProgress),
  }).annotate({ identifier: "FraudsterRegistrationJob" }),
);

export type FraudsterRegistrationJob = typeof FraudsterRegistrationJob.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    Arn: Schema_optionalKey(Arn),
    Name: Schema_optionalKey(DomainName),
    Description: Schema_optionalKey(Description),
    DomainStatus: Schema_optionalKey(DomainStatus),
    ServerSideEncryptionConfiguration: Schema_optionalKey(
      ServerSideEncryptionConfiguration,
    ),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ServerSideEncryptionUpdateDetails: Schema_optionalKey(
      ServerSideEncryptionUpdateDetails,
    ),
    WatchlistDetails: Schema_optionalKey(WatchlistDetails),
  }).annotate({ identifier: "Domain" }),
);

export type Domain = typeof Domain.Type;

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    Arn: Schema_optionalKey(Arn),
    Name: Schema_optionalKey(DomainName),
    Description: Schema_optionalKey(Description),
    DomainStatus: Schema_optionalKey(DomainStatus),
    ServerSideEncryptionConfiguration: Schema_optionalKey(
      ServerSideEncryptionConfiguration,
    ),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ServerSideEncryptionUpdateDetails: Schema_optionalKey(
      ServerSideEncryptionUpdateDetails,
    ),
    WatchlistDetails: Schema_optionalKey(WatchlistDetails),
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = typeof DomainSummary.Type;

export const EnrollmentConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExistingEnrollmentAction: Schema_optionalKey(ExistingEnrollmentAction),
    FraudDetectionConfig: Schema_optionalKey(EnrollmentJobFraudDetectionConfig),
  }).annotate({ identifier: "EnrollmentConfig" }),
);

export type EnrollmentConfig = typeof EnrollmentConfig.Type;

export const ListFraudsterRegistrationJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobSummaries: Schema_optionalKey(
        Schema_Array(FraudsterRegistrationJobSummary),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListFraudsterRegistrationJobsResponse =
  typeof ListFraudsterRegistrationJobsResponse.Type;

export const ListSpeakerEnrollmentJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobSummaries: Schema_optionalKey(
        Schema_Array(SpeakerEnrollmentJobSummary),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListSpeakerEnrollmentJobsResponse =
  typeof ListSpeakerEnrollmentJobsResponse.Type;

export const FraudDetectionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FraudDetectionResultId: Schema_optionalKey(UniqueIdLarge),
    AudioAggregationStartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AudioAggregationEndedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Configuration: Schema_optionalKey(FraudDetectionConfiguration),
    Decision: Schema_optionalKey(FraudDetectionDecision),
    Reasons: Schema_optionalKey(
      Schema_Array(FraudDetectionReason).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(3),
      ),
    ),
    RiskDetails: Schema_optionalKey(FraudRiskDetails),
  }).annotate({ identifier: "FraudDetectionResult" }),
);

export type FraudDetectionResult = typeof FraudDetectionResult.Type;

export const DescribeFraudsterRegistrationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Job: Schema_optionalKey(FraudsterRegistrationJob),
    }),
  );

export type DescribeFraudsterRegistrationJobResponse =
  typeof DescribeFraudsterRegistrationJobResponse.Type;

export const StartFraudsterRegistrationJobResponse =
  DescribeFraudsterRegistrationJobResponse;

export type StartFraudsterRegistrationJobResponse =
  typeof StartFraudsterRegistrationJobResponse.Type;

export const CreateDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domain: Schema_optionalKey(Domain),
  }),
);

export type CreateDomainResponse = typeof CreateDomainResponse.Type;

export const DescribeDomainResponse = CreateDomainResponse;

export type DescribeDomainResponse = typeof DescribeDomainResponse.Type;

export const UpdateDomainResponse = CreateDomainResponse;

export type UpdateDomainResponse = typeof UpdateDomainResponse.Type;

export const ListDomainsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainSummaries: Schema_optionalKey(Schema_Array(DomainSummary)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListDomainsResponse = typeof ListDomainsResponse.Type;

export const StartSpeakerEnrollmentJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(ClientTokenString),
      JobName: Schema_optionalKey(JobName),
      DomainId: DomainId,
      DataAccessRoleArn: IamRoleArn,
      EnrollmentConfig: Schema_optionalKey(EnrollmentConfig),
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
    }),
  );

export type StartSpeakerEnrollmentJobRequest =
  typeof StartSpeakerEnrollmentJobRequest.Type;

export const SpeakerEnrollmentJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_optionalKey(JobName),
    JobId: Schema_optionalKey(JobId),
    JobStatus: Schema_optionalKey(SpeakerEnrollmentJobStatus),
    DomainId: Schema_optionalKey(DomainId),
    DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    EnrollmentConfig: Schema_optionalKey(EnrollmentConfig),
    InputDataConfig: Schema_optionalKey(InputDataConfig),
    OutputDataConfig: Schema_optionalKey(OutputDataConfig),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureDetails: Schema_optionalKey(FailureDetails),
    JobProgress: Schema_optionalKey(JobProgress),
  }).annotate({ identifier: "SpeakerEnrollmentJob" }),
);

export type SpeakerEnrollmentJob = typeof SpeakerEnrollmentJob.Type;

export const EvaluateSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    SessionId: Schema_optionalKey(SessionId),
    SessionName: Schema_optionalKey(SessionName),
    StreamingStatus: Schema_optionalKey(StreamingStatus),
    AuthenticationResult: Schema_optionalKey(AuthenticationResult),
    FraudDetectionResult: Schema_optionalKey(FraudDetectionResult),
  }),
);

export type EvaluateSessionResponse = typeof EvaluateSessionResponse.Type;

export const DescribeSpeakerEnrollmentJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Job: Schema_optionalKey(SpeakerEnrollmentJob),
    }),
  );

export type DescribeSpeakerEnrollmentJobResponse =
  typeof DescribeSpeakerEnrollmentJobResponse.Type;

export const StartSpeakerEnrollmentJobResponse =
  DescribeSpeakerEnrollmentJobResponse;

export type StartSpeakerEnrollmentJobResponse =
  typeof StartSpeakerEnrollmentJobResponse.Type;
