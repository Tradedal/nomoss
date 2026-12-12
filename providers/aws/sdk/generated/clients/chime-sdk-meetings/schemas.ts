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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-_a-zA-Z0-9]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!.*?(.)\\1{3})[-_!@#$a-zA-Z0-9]*$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn[\\/:\\-_\\.a-zA-Z0-9]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_, ]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z-,]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9,-._]+$", "u")),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    RequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const LimitExceededException = BadRequestException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceFailureException = BadRequestException;

export type ServiceFailureException = typeof ServiceFailureException.Type;

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Code: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      Message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      RequestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      RetryAfterSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottlingException = BadRequestException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const UnauthorizedException = BadRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const UnprocessableEntityException = BadRequestException;

export type UnprocessableEntityException =
  typeof UnprocessableEntityException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const DeleteAttendeeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeetingId: Schema_String.check(schemaPattern),
    AttendeeId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteAttendeeRequest = typeof DeleteAttendeeRequest.Type;

export const DeleteMeetingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeetingId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteMeetingRequest = typeof DeleteMeetingRequest.Type;

export const GetAttendeeRequest = DeleteAttendeeRequest;

export type GetAttendeeRequest = typeof GetAttendeeRequest.Type;

export const GetMeetingRequest = DeleteMeetingRequest;

export type GetMeetingRequest = typeof GetMeetingRequest.Type;

export const ListAttendeesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeetingId: Schema_String.check(schemaPattern),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListAttendeesRequest = typeof ListAttendeesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    RequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    ResourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const StopMeetingTranscriptionRequest = DeleteMeetingRequest;

export type StopMeetingTranscriptionRequest =
  typeof StopMeetingTranscriptionRequest.Type;

export const TooManyTagsException = ResourceNotFoundException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const CreateAttendeeError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExternalUserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    ErrorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "CreateAttendeeError" }),
);

export type CreateAttendeeError = typeof CreateAttendeeError.Type;

export const AttendeeIdItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttendeeId: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "AttendeeIdItem" }),
);

export type AttendeeIdItem = typeof AttendeeIdItem.Type;

export const NotificationsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LambdaFunctionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    SnsTopicArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    SqsQueueArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "NotificationsConfiguration" }),
);

export type NotificationsConfiguration = typeof NotificationsConfiguration.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const MediaPlacementNetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaPlacementNetworkType" }),
);

export type MediaPlacementNetworkType = typeof MediaPlacementNetworkType.Type;

export const MediaCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaCapabilities" }),
);

export type MediaCapabilities = typeof MediaCapabilities.Type;

export const AttendeeFeatures = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AttendeeFeatures" }),
);

export type AttendeeFeatures = typeof AttendeeFeatures.Type;

export const MediaPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AudioHostUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    AudioFallbackUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    SignalingUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    TurnControlUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    ScreenDataUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    ScreenViewingUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    ScreenSharingUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    EventIngestionUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "MediaPlacement" }),
);

export type MediaPlacement = typeof MediaPlacement.Type;

export const MeetingFeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MeetingFeatureStatus" }),
);

export type MeetingFeatureStatus = typeof MeetingFeatureStatus.Type;

export const VideoResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoResolution" }),
);

export type VideoResolution = typeof VideoResolution.Type;

export const ContentResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentResolution" }),
);

export type ContentResolution = typeof ContentResolution.Type;

export const TranscribeLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscribeLanguageCode" }),
);

export type TranscribeLanguageCode = typeof TranscribeLanguageCode.Type;

export const TranscribeVocabularyFilterMethod =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "TranscribeVocabularyFilterMethod" }),
  );

export type TranscribeVocabularyFilterMethod =
  typeof TranscribeVocabularyFilterMethod.Type;

export const TranscribeRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscribeRegion" }),
);

export type TranscribeRegion = typeof TranscribeRegion.Type;

export const TranscribePartialResultsStability =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "TranscribePartialResultsStability" }),
  );

export type TranscribePartialResultsStability =
  typeof TranscribePartialResultsStability.Type;

export const TranscribeContentIdentificationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TranscribeContentIdentificationType",
    }),
  );

export type TranscribeContentIdentificationType =
  typeof TranscribeContentIdentificationType.Type;

export const TranscribeContentRedactionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "TranscribeContentRedactionType" }),
);

export type TranscribeContentRedactionType =
  typeof TranscribeContentRedactionType.Type;

export const TranscribeMedicalLanguageCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TranscribeMedicalLanguageCode" }),
);

export type TranscribeMedicalLanguageCode =
  typeof TranscribeMedicalLanguageCode.Type;

export const TranscribeMedicalSpecialty = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscribeMedicalSpecialty" }),
);

export type TranscribeMedicalSpecialty = typeof TranscribeMedicalSpecialty.Type;

export const TranscribeMedicalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscribeMedicalType" }),
);

export type TranscribeMedicalType = typeof TranscribeMedicalType.Type;

export const TranscribeMedicalRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscribeMedicalRegion" }),
);

export type TranscribeMedicalRegion = typeof TranscribeMedicalRegion.Type;

export const TranscribeMedicalContentIdentificationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TranscribeMedicalContentIdentificationType",
    }),
  );

export type TranscribeMedicalContentIdentificationType =
  typeof TranscribeMedicalContentIdentificationType.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const AttendeeCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Audio: MediaCapabilities,
    Video: MediaCapabilities,
    Content: MediaCapabilities,
  }).annotate({ identifier: "AttendeeCapabilities" }),
);

export type AttendeeCapabilities = typeof AttendeeCapabilities.Type;

export const AudioFeatures = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EchoReduction: Schema_optionalKey(
      optionalRestJsonMember(MeetingFeatureStatus),
    ),
  }).annotate({ identifier: "AudioFeatures" }),
);

export type AudioFeatures = typeof AudioFeatures.Type;

export const VideoFeatures = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResolution: Schema_optionalKey(optionalRestJsonMember(VideoResolution)),
  }).annotate({ identifier: "VideoFeatures" }),
);

export type VideoFeatures = typeof VideoFeatures.Type;

export const ContentFeatures = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResolution: Schema_optionalKey(
      optionalRestJsonMember(ContentResolution),
    ),
  }).annotate({ identifier: "ContentFeatures" }),
);

export type ContentFeatures = typeof ContentFeatures.Type;

export const EngineTranscribeSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageCode: Schema_optionalKey(
      optionalRestJsonMember(TranscribeLanguageCode),
    ),
    VocabularyFilterMethod: Schema_optionalKey(
      optionalRestJsonMember(TranscribeVocabularyFilterMethod),
    ),
    VocabularyFilterName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    VocabularyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Region: Schema_optionalKey(optionalRestJsonMember(TranscribeRegion)),
    EnablePartialResultsStabilization: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    PartialResultsStability: Schema_optionalKey(
      optionalRestJsonMember(TranscribePartialResultsStability),
    ),
    ContentIdentificationType: Schema_optionalKey(
      optionalRestJsonMember(TranscribeContentIdentificationType),
    ),
    ContentRedactionType: Schema_optionalKey(
      optionalRestJsonMember(TranscribeContentRedactionType),
    ),
    PiiEntityTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_8,
        ),
      ),
    ),
    LanguageModelName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_9,
        ),
      ),
    ),
    IdentifyLanguage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LanguageOptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_10,
        ),
      ),
    ),
    PreferredLanguage: Schema_optionalKey(
      optionalRestJsonMember(TranscribeLanguageCode),
    ),
    VocabularyNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(3000),
          schemaPattern_11,
        ),
      ),
    ),
    VocabularyFilterNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(3000),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "EngineTranscribeSettings" }),
);

export type EngineTranscribeSettings = typeof EngineTranscribeSettings.Type;

export const EngineTranscribeMedicalSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LanguageCode: TranscribeMedicalLanguageCode,
      Specialty: TranscribeMedicalSpecialty,
      Type: TranscribeMedicalType,
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      Region: Schema_optionalKey(
        optionalRestJsonMember(TranscribeMedicalRegion),
      ),
      ContentIdentificationType: Schema_optionalKey(
        optionalRestJsonMember(TranscribeMedicalContentIdentificationType),
      ),
    }).annotate({ identifier: "EngineTranscribeMedicalSettings" }),
);

export type EngineTranscribeMedicalSettings =
  typeof EngineTranscribeMedicalSettings.Type;

export const BatchUpdateAttendeeCapabilitiesExceptRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MeetingId: Schema_String.check(schemaPattern),
      ExcludedAttendeeIds: Schema_Array(AttendeeIdItem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(250),
      ),
      Capabilities: AttendeeCapabilities,
    }),
  );

export type BatchUpdateAttendeeCapabilitiesExceptRequest =
  typeof BatchUpdateAttendeeCapabilitiesExceptRequest.Type;

export const CreateAttendeeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeetingId: Schema_String.check(schemaPattern),
    ExternalUserId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
    ),
    Capabilities: Schema_optionalKey(
      optionalRestJsonMember(AttendeeCapabilities),
    ),
  }),
);

export type CreateAttendeeRequest = typeof CreateAttendeeRequest.Type;

export const UpdateAttendeeCapabilitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MeetingId: Schema_String.check(schemaPattern),
      AttendeeId: Schema_String.check(schemaPattern),
      Capabilities: AttendeeCapabilities,
    }),
  );

export type UpdateAttendeeCapabilitiesRequest =
  typeof UpdateAttendeeCapabilitiesRequest.Type;

export const CreateAttendeeRequestItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExternalUserId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
    ),
    Capabilities: Schema_optionalKey(
      optionalRestJsonMember(AttendeeCapabilities),
    ),
  }).annotate({ identifier: "CreateAttendeeRequestItem" }),
);

export type CreateAttendeeRequestItem = typeof CreateAttendeeRequestItem.Type;

export const Attendee = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExternalUserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    AttendeeId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    JoinToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Capabilities: Schema_optionalKey(
      optionalRestJsonMember(AttendeeCapabilities),
    ),
  }).annotate({ identifier: "Attendee" }),
);

export type Attendee = typeof Attendee.Type;

export const MeetingFeaturesConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Audio: Schema_optionalKey(optionalRestJsonMember(AudioFeatures)),
      Video: Schema_optionalKey(optionalRestJsonMember(VideoFeatures)),
      Content: Schema_optionalKey(optionalRestJsonMember(ContentFeatures)),
      Attendee: Schema_optionalKey(optionalRestJsonMember(AttendeeFeatures)),
    }).annotate({ identifier: "MeetingFeaturesConfiguration" }),
);

export type MeetingFeaturesConfiguration =
  typeof MeetingFeaturesConfiguration.Type;

export const TranscriptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineTranscribeSettings: Schema_optionalKey(
      optionalRestJsonMember(EngineTranscribeSettings),
    ),
    EngineTranscribeMedicalSettings: Schema_optionalKey(
      optionalRestJsonMember(EngineTranscribeMedicalSettings),
    ),
  }).annotate({ identifier: "TranscriptionConfiguration" }),
);

export type TranscriptionConfiguration = typeof TranscriptionConfiguration.Type;

export const BatchCreateAttendeeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeetingId: Schema_String.check(schemaPattern),
    Attendees: Schema_Array(CreateAttendeeRequestItem).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchCreateAttendeeRequest = typeof BatchCreateAttendeeRequest.Type;

export const BatchCreateAttendeeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attendees: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Attendee)),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CreateAttendeeError)),
      ),
    }),
  );

export type BatchCreateAttendeeResponseContent =
  typeof BatchCreateAttendeeResponseContent.Type;

export const CreateAttendeeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Attendee: Schema_optionalKey(optionalRestJsonMember(Attendee)),
    }),
);

export type CreateAttendeeResponseContent =
  typeof CreateAttendeeResponseContent.Type;

export const GetAttendeeResponseContent = CreateAttendeeResponseContent;

export type GetAttendeeResponseContent = typeof GetAttendeeResponseContent.Type;

export const ListAttendeesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Attendees: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Attendee)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type ListAttendeesResponseContent =
  typeof ListAttendeesResponseContent.Type;

export const UpdateAttendeeCapabilitiesResponseContent =
  CreateAttendeeResponseContent;

export type UpdateAttendeeCapabilitiesResponseContent =
  typeof UpdateAttendeeCapabilitiesResponseContent.Type;

export const CreateMeetingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientRequestToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    MediaRegion: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
    ),
    MeetingHostId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    ExternalMeetingId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
    ),
    NotificationsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NotificationsConfiguration),
    ),
    MeetingFeatures: Schema_optionalKey(
      optionalRestJsonMember(MeetingFeaturesConfiguration),
    ),
    PrimaryMeetingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    TenantIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    MediaPlacementNetworkType: Schema_optionalKey(
      optionalRestJsonMember(MediaPlacementNetworkType),
    ),
  }),
);

export type CreateMeetingRequest = typeof CreateMeetingRequest.Type;

export const CreateMeetingWithAttendeesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientRequestToken: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      MediaRegion: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
      ),
      MeetingHostId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      ExternalMeetingId: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
      ),
      MeetingFeatures: Schema_optionalKey(
        optionalRestJsonMember(MeetingFeaturesConfiguration),
      ),
      NotificationsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(NotificationsConfiguration),
      ),
      Attendees: Schema_Array(CreateAttendeeRequestItem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      PrimaryMeetingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      TenantIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(2),
              Schema_isMaxCodePoints(256),
              schemaPattern_3,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      MediaPlacementNetworkType: Schema_optionalKey(
        optionalRestJsonMember(MediaPlacementNetworkType),
      ),
    }),
  );

export type CreateMeetingWithAttendeesRequest =
  typeof CreateMeetingWithAttendeesRequest.Type;

export const Meeting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeetingId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MeetingHostId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    ExternalMeetingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    MediaRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    MediaPlacement: Schema_optionalKey(optionalRestJsonMember(MediaPlacement)),
    MeetingFeatures: Schema_optionalKey(
      optionalRestJsonMember(MeetingFeaturesConfiguration),
    ),
    PrimaryMeetingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    TenantIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    MeetingArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "Meeting" }),
);

export type Meeting = typeof Meeting.Type;

export const StartMeetingTranscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MeetingId: Schema_String.check(schemaPattern),
      TranscriptionConfiguration: TranscriptionConfiguration,
    }),
  );

export type StartMeetingTranscriptionRequest =
  typeof StartMeetingTranscriptionRequest.Type;

export const CreateMeetingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Meeting: Schema_optionalKey(optionalRestJsonMember(Meeting)),
    }),
);

export type CreateMeetingResponseContent =
  typeof CreateMeetingResponseContent.Type;

export const CreateMeetingWithAttendeesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Meeting: Schema_optionalKey(optionalRestJsonMember(Meeting)),
      Attendees: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Attendee)),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CreateAttendeeError)),
      ),
    }),
  );

export type CreateMeetingWithAttendeesResponseContent =
  typeof CreateMeetingWithAttendeesResponseContent.Type;

export const GetMeetingResponseContent = CreateMeetingResponseContent;

export type GetMeetingResponseContent = typeof GetMeetingResponseContent.Type;
