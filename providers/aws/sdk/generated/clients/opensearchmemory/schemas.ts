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
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sp-[a-f0-9]{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9 _-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9._:-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:osm:[a-z0-9-]+:[0-9]{12}:space\\/sp-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:\\/=+@-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_.-]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]\\/.+$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(Schema_String),
    resourceType: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      quotaCode: optionalKey(Schema_String),
      serviceCode: optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const SpaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "SpaceId" }),
  ),
);

export type SpaceId = typeof SpaceId.Type;

export const ActorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "ActorId" }),
  ),
);

export type ActorId = typeof ActorId.Type;

export const SessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "SessionId" }),
  ),
);

export type SessionId = typeof SessionId.Type;

export const EventId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "EventId" }),
  ),
);

export type EventId = typeof EventId.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("disallowedQueryType"),
    Literal("nonFilterableField"),
    Literal("unknownField"),
    Literal("fieldIndexMismatch"),
    Literal("queryNestingTooDeep"),
    Literal("unboundedPattern"),
    Literal("queryBodyTooLarge"),
    Literal("malformedQueryBody"),
    Literal("invalidNextToken"),
    Literal("fieldValidationFailed"),
    Literal("unsupportedParameter"),
    Literal("unsupportedField"),
    Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const StrategyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "StrategyName" }),
  ),
);

export type StrategyName = typeof StrategyName.Type;

export const CreateMemoryContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(16000).annotate({ identifier: "CreateMemoryContent" }),
  ),
);

export type CreateMemoryContent = typeof CreateMemoryContent.Type;

export const SpaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "SpaceName" }),
  ),
);

export type SpaceName = typeof SpaceName.Type;

export const ExtractionModelId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "ExtractionModelId" }),
  ),
);

export type ExtractionModelId = typeof ExtractionModelId.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyArn: optionalKey(Schema_String),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const SpaceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "SpaceArn" }),
  ),
);

export type SpaceArn = typeof SpaceArn.Type;

export const SpaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("DELETED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "SpaceStatus" }),
);

export type SpaceStatus = typeof SpaceStatus.Type;

export const MemoryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "MemoryId" }),
  ),
);

export type MemoryId = typeof MemoryId.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASC"), Literal("DESC")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const MemorySortField = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATED_AT"), Literal("UPDATED_AT")]).annotate({
    identifier: "MemorySortField",
  }),
);

export type MemorySortField = typeof MemorySortField.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const MemoryUpdateContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(16000).annotate({ identifier: "MemoryUpdateContent" }),
  ),
);

export type MemoryUpdateContent = typeof MemoryUpdateContent.Type;

export const MetadataMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REPLACE"), Literal("MERGE")]).annotate({
    identifier: "MetadataMode",
  }),
);

export type MetadataMode = typeof MetadataMode.Type;

export const BatchGetEventErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RESOURCE_NOT_FOUND"),
    Literal("THROTTLING"),
    Literal("ACCESS_DENIED"),
    Literal("INTERNAL_SERVER"),
  ]).annotate({ identifier: "BatchGetEventErrorCode" }),
);

export type BatchGetEventErrorCode = typeof BatchGetEventErrorCode.Type;

export const MetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "MetadataValue" }),
  ),
);

export type MetadataValue = typeof MetadataValue.Type;

export const MemoryStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SEMANTIC"), Literal("SUMMARY"), Literal("CUSTOM")]).annotate({
    identifier: "MemoryStrategyType",
  }),
);

export type MemoryStrategyType = typeof MemoryStrategyType.Type;

export const MemoryStrategyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "MemoryStrategyName" }),
  ),
);

export type MemoryStrategyName = typeof MemoryStrategyName.Type;

export const MemoryStrategyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "MemoryStrategyDescription" }),
  ),
);

export type MemoryStrategyDescription = typeof MemoryStrategyDescription.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const MemoryType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SEMANTIC"), Literal("SUMMARY"), Literal("CUSTOM")]).annotate({
    identifier: "MemoryType",
  }),
);

export type MemoryType = typeof MemoryType.Type;

export const SensitiveContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMaxCodePoints(40000).annotate({ identifier: "SensitiveContent" }),
  ),
);

export type SensitiveContent = typeof SensitiveContent.Type;

export const StructuredDataSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        json: Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "json" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "StructuredDataSource", format: "password" }),
);

export type StructuredDataSource = typeof StructuredDataSource.Type;

export const BlobContentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("application/pdf"),
    Literal("image/png"),
    Literal("image/jpeg"),
  ]).annotate({ identifier: "BlobContentType" }),
);

export type BlobContentType = typeof BlobContentType.Type;

export const ExtractionPrompt = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(30720).annotate({ identifier: "ExtractionPrompt" }),
  ),
);

export type ExtractionPrompt = typeof ExtractionPrompt.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(1024),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const MessageRole = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USER"), Literal("ASSISTANT"), Literal("SYSTEM")]).annotate({
    identifier: "MessageRole",
  }),
);

export type MessageRole = typeof MessageRole.Type;

export const MessageText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(5242880).annotate({ identifier: "MessageText" }),
  ),
);

export type MessageText = typeof MessageText.Type;

export const DeleteSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
  }),
);

export type DeleteSpaceRequest = typeof DeleteSpaceRequest.Type;

export const GetSpaceRequest = DeleteSpaceRequest;

export type GetSpaceRequest = typeof GetSpaceRequest.Type;

export const SystemMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actorId: optionalKey(ActorId),
    sessionId: optionalKey(SessionId),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    updatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "SystemMetadata" }),
);

export type SystemMetadata = typeof SystemMetadata.Type;

export const BatchGetEventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    actorId: optionalKey(ActorId),
    sessionId: optionalKey(SessionId),
    eventIds: Schema_Array(EventId).check(
      isMinLength(1),
      isMaxLength(10),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
);

export type BatchGetEventInput = typeof BatchGetEventInput.Type;

export const DeleteEventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    eventId: EventId,
    actorId: optionalKey(ActorId),
    sessionId: optionalKey(SessionId),
  }),
);

export type DeleteEventInput = typeof DeleteEventInput.Type;

export const DeleteEventOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: EventId,
  }),
);

export type DeleteEventOutput = typeof DeleteEventOutput.Type;

export const GetEventInput = DeleteEventInput;

export type GetEventInput = typeof GetEventInput.Type;

export const EventDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: EventId,
    spaceId: SpaceId,
    actorId: ActorId,
    sessionId: SessionId,
    eventTimestamp: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "EventDetail" }),
);

export type EventDetail = typeof EventDetail.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(ValidationExceptionReason),
    fieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: SpaceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const CreateSpaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    arn: SpaceArn,
    name: SpaceName,
    status: SpaceStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type CreateSpaceResponse = typeof CreateSpaceResponse.Type;

export const DeleteSpaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    status: SpaceStatus,
  }),
);

export type DeleteSpaceResponse = typeof DeleteSpaceResponse.Type;

export const UpdateSpaceResponse = DeleteSpaceResponse;

export type UpdateSpaceResponse = typeof UpdateSpaceResponse.Type;

export const SpaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    arn: SpaceArn,
    name: SpaceName,
    status: SpaceStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "SpaceSummary" }),
);

export type SpaceSummary = typeof SpaceSummary.Type;

export const DeleteMemoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    memoryId: MemoryId,
    actorId: optionalKey(ActorId),
    strategyName: optionalKey(StrategyName),
  }),
);

export type DeleteMemoryInput = typeof DeleteMemoryInput.Type;

export const DeleteMemoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: MemoryId,
  }),
);

export type DeleteMemoryOutput = typeof DeleteMemoryOutput.Type;

export const GetMemoryInput = DeleteMemoryInput;

export type GetMemoryInput = typeof GetMemoryInput.Type;

export const CreateMemoryDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: MemoryId,
    spaceId: SpaceId,
    name: StrategyName,
    actorId: ActorId,
    sessionId: SessionId,
  }).annotate({ identifier: "CreateMemoryDetail" }),
);

export type CreateMemoryDetail = typeof CreateMemoryDetail.Type;

export const SearchEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    actorId: ActorId,
    sessionIds: optionalKey(
      Schema_Array(SessionId).check(isMinLength(1), isMaxLength(10)),
    ),
    query: Json.annotate({ expected: "JSON value", format: "password" }),
    sort: optionalKey(
      Json.annotate({ expected: "JSON value", format: "password" }),
    ),
    maxResults: optionalKey(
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
    nextToken: optionalKey(PaginationToken),
  }),
);

export type SearchEventsInput = typeof SearchEventsInput.Type;

export const ListSpacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(NextToken),
  }),
);

export type ListSpacesRequest = typeof ListSpacesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: SpaceArn,
    tagKeys: Schema_Array(TagKey).check(isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const BatchGetEventError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: EventId,
    errorCode: BatchGetEventErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetEventError" }),
);

export type BatchGetEventError = typeof BatchGetEventError.Type;

export const MetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MetadataValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(15).annotate({
      expected: "a value with at most 15 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "MetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetadataMap = typeof MetadataMap.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const StrategySelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryType: MemoryType,
    memoryStrategyNames: optionalKey(
      Schema_Array(StrategyName).check(isMinLength(1), isMaxLength(20)),
    ),
  }).annotate({ identifier: "StrategySelector" }),
);

export type StrategySelector = typeof StrategySelector.Type;

export const StructuredDataPayload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: StructuredDataSource,
  }).annotate({ identifier: "StructuredDataPayload" }),
);

export type StructuredDataPayload = typeof StructuredDataPayload.Type;

export const MemoryStrategyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      extractionPrompt: optionalKey(ExtractionPrompt),
      extractEveryNMessages: optionalKey(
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
      extractEveryNTokens: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(80000).annotate({
            expected: "a value less than or equal to 80000",
          }),
        ),
      ),
      idleTimeoutSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
      extractionSeedTopK: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      extractionSeedRecentN: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      consolidationEnabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "MemoryStrategyConfiguration" }),
);

export type MemoryStrategyConfiguration =
  typeof MemoryStrategyConfiguration.Type;

export const BlobSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3Location: S3Location,
      }).annotate({ title: "s3Location" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BlobSource", format: "password" }),
);

export type BlobSource = typeof BlobSource.Type;

export const MessageContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: MessageText,
  }).annotate({ identifier: "MessageContent" }),
);

export type MessageContent = typeof MessageContent.Type;

export const CreateEventOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    event: EventDetail,
  }),
);

export type CreateEventOutput = typeof CreateEventOutput.Type;

export const ListSpacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaces: Schema_Array(SpaceSummary),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListSpacesResponse = typeof ListSpacesResponse.Type;

export const CreateMemoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memory: CreateMemoryDetail,
  }),
);

export type CreateMemoryOutput = typeof CreateMemoryOutput.Type;

export const CreateMemoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    name: StrategyName,
    content: CreateMemoryContent,
    actorId: ActorId,
    sessionId: optionalKey(SessionId),
    metadata: optionalKey(MetadataMap),
    clientToken: optionalKey(ClientToken),
  }),
);

export type CreateMemoryInput = typeof CreateMemoryInput.Type;

export const ListEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    actorId: ActorId,
    sessionId: SessionId,
    eventTimestampBefore: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    eventTimestampAfter: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    sortOrder: optionalKey(SortOrder),
    metadataFilters: optionalKey(MetadataMap),
    maxResults: optionalKey(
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
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListEventsInput = typeof ListEventsInput.Type;

export const UpdateMemoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    memoryId: MemoryId,
    content: optionalKey(MemoryUpdateContent),
    metadata: optionalKey(MetadataMap),
    metadataMode: optionalKey(MetadataMode),
    actorId: optionalKey(ActorId),
    strategyName: optionalKey(StrategyName),
  }),
);

export type UpdateMemoryInput = typeof UpdateMemoryInput.Type;

export const Memory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: MemoryId,
    memoryType: MemoryType,
    strategyName: optionalKey(StrategyName),
    content: SensitiveContent,
    systemMetadata: SystemMetadata,
    metadata: optionalKey(MetadataMap),
  }).annotate({ identifier: "Memory" }),
);

export type Memory = typeof Memory.Type;

export const EventSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: EventId,
    metadata: optionalKey(MetadataMap),
    eventTimestamp: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "EventSummary" }),
);

export type EventSummary = typeof EventSummary.Type;

export const MemoryListSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: MemoryId,
    memoryType: MemoryType,
    strategyName: optionalKey(StrategyName),
    systemMetadata: SystemMetadata,
    metadata: optionalKey(MetadataMap),
  }).annotate({ identifier: "MemoryListSummary" }),
);

export type MemoryListSummary = typeof MemoryListSummary.Type;

export const EventSearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: EventId,
    score: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    systemMetadata: optionalKey(SystemMetadata),
    metadata: optionalKey(MetadataMap),
    matchedContent: optionalKey(SensitiveContent),
  }).annotate({ identifier: "EventSearchSummary" }),
);

export type EventSearchSummary = typeof EventSearchSummary.Type;

export const MemorySearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: MemoryId,
    memoryType: optionalKey(MemoryType),
    strategyName: optionalKey(StrategyName),
    content: optionalKey(SensitiveContent),
    score: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    systemMetadata: optionalKey(SystemMetadata),
    metadata: optionalKey(MetadataMap),
    sourceEventIds: optionalKey(Schema_Array(EventId).check(isMaxLength(100))),
  }).annotate({ identifier: "MemorySearchSummary" }),
);

export type MemorySearchSummary = typeof MemorySearchSummary.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: SpaceArn,
    tags: Schema_Array(Tag).check(isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListMemoriesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    memoryStrategies: optionalKey(
      Schema_Array(StrategySelector).check(isMinLength(1), isMaxLength(5)),
    ),
    actorIds: optionalKey(
      Schema_Array(ActorId).check(isMinLength(1), isMaxLength(10)),
    ),
    sessionIds: optionalKey(
      Schema_Array(SessionId).check(isMinLength(1), isMaxLength(10)),
    ),
    sortBy: optionalKey(MemorySortField),
    sortOrder: optionalKey(SortOrder),
    maxResults: optionalKey(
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
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListMemoriesInput = typeof ListMemoriesInput.Type;

export const SearchMemoriesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    memoryStrategies: optionalKey(
      Schema_Array(StrategySelector).check(isMinLength(1), isMaxLength(5)),
    ),
    actorId: ActorId,
    query: Json.annotate({ expected: "JSON value", format: "password" }),
    sort: optionalKey(
      Json.annotate({ expected: "JSON value", format: "password" }),
    ),
    maxResults: optionalKey(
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
    nextToken: optionalKey(PaginationToken),
  }),
);

export type SearchMemoriesInput = typeof SearchMemoriesInput.Type;

export const MemoryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: MemoryStrategyType,
    name: optionalKey(MemoryStrategyName),
    description: optionalKey(MemoryStrategyDescription),
    configuration: optionalKey(MemoryStrategyConfiguration),
  }).annotate({ identifier: "MemoryStrategy" }),
);

export type MemoryStrategy = typeof MemoryStrategy.Type;

export const BlobPayload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentType: BlobContentType,
    source: BlobSource,
  }).annotate({ identifier: "BlobPayload" }),
);

export type BlobPayload = typeof BlobPayload.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    role: MessageRole,
    content: MessageContent,
  }).annotate({ identifier: "Message" }),
);

export type Message = typeof Message.Type;

export const GetMemoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memory: Memory,
  }),
);

export type GetMemoryOutput = typeof GetMemoryOutput.Type;

export const UpdateMemoryOutput = GetMemoryOutput;

export type UpdateMemoryOutput = typeof UpdateMemoryOutput.Type;

export const ListEventsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: Schema_Array(EventSummary),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListEventsOutput = typeof ListEventsOutput.Type;

export const ListMemoriesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memories: Schema_Array(MemoryListSummary),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListMemoriesOutput = typeof ListMemoriesOutput.Type;

export const SearchEventsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: Schema_Array(EventSearchSummary),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type SearchEventsOutput = typeof SearchEventsOutput.Type;

export const SearchMemoriesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memories: Schema_Array(MemorySearchSummary),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type SearchMemoriesOutput = typeof SearchMemoriesOutput.Type;

export const CreateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: SpaceName,
    memoryStrategies: optionalKey(
      Schema_Array(MemoryStrategy).check(isMaxLength(10)),
    ),
    eventExpiryDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
    memoryExpiryDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(3650).annotate({
          expected: "a value less than or equal to 3650",
        }),
      ),
    ),
    extractionModelId: optionalKey(ExtractionModelId),
    encryptionConfiguration: optionalKey(EncryptionConfiguration),
    tags: optionalKey(Schema_Array(Tag).check(isMaxLength(200))),
    clientToken: optionalKey(ClientToken),
  }),
);

export type CreateSpaceRequest = typeof CreateSpaceRequest.Type;

export const GetSpaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    arn: SpaceArn,
    name: SpaceName,
    status: SpaceStatus,
    statusReason: optionalKey(Schema_String),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    memoryStrategies: optionalKey(
      Schema_Array(MemoryStrategy).check(isMaxLength(10)),
    ),
    eventExpiryDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
    memoryExpiryDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(3650).annotate({
          expected: "a value less than or equal to 3650",
        }),
      ),
    ),
    extractionModelId: optionalKey(ExtractionModelId),
    encryptionConfiguration: optionalKey(EncryptionConfiguration),
  }),
);

export type GetSpaceResponse = typeof GetSpaceResponse.Type;

export const UpdateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    memoryStrategies: optionalKey(
      Schema_Array(MemoryStrategy).check(isMaxLength(10)),
    ),
    eventExpiryDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
    memoryExpiryDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(3650).annotate({
          expected: "a value less than or equal to 3650",
        }),
      ),
    ),
    extractionModelId: optionalKey(ExtractionModelId),
  }),
);

export type UpdateSpaceRequest = typeof UpdateSpaceRequest.Type;

export const UnifiedConversationalObject = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      messages: Schema_Array(Message).check(isMinLength(1), isMaxLength(100)),
    }).annotate({ identifier: "UnifiedConversationalObject" }),
);

export type UnifiedConversationalObject =
  typeof UnifiedConversationalObject.Type;

export const UnifiedConversationalSource = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          object: UnifiedConversationalObject,
        }).annotate({ title: "object" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "UnifiedConversationalSource" }),
);

export type UnifiedConversationalSource =
  typeof UnifiedConversationalSource.Type;

export const UnifiedConversational = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: UnifiedConversationalSource,
  }).annotate({ identifier: "UnifiedConversational" }),
);

export type UnifiedConversational = typeof UnifiedConversational.Type;

export const ConversationalPayload = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        unified: UnifiedConversational,
      }).annotate({ title: "unified" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConversationalPayload" }),
);

export type ConversationalPayload = typeof ConversationalPayload.Type;

export const EventPayload = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        conversational: ConversationalPayload,
      }).annotate({ title: "conversational" }),
      Struct({
        structuredData: StructuredDataPayload,
      }).annotate({ title: "structuredData" }),
      Struct({
        blob: BlobPayload,
      }).annotate({ title: "blob" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EventPayload" }),
);

export type EventPayload = typeof EventPayload.Type;

export const CreateEventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: SpaceId,
    actorId: ActorId,
    sessionId: optionalKey(SessionId),
    eventTimestamp: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    payload: EventPayload,
    metadata: optionalKey(MetadataMap),
    clientToken: optionalKey(ClientToken),
    infer: optionalKey(Schema_Boolean),
  }),
);

export type CreateEventInput = typeof CreateEventInput.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: EventId,
    spaceId: SpaceId,
    actorId: ActorId,
    sessionId: SessionId,
    payload: EventPayload,
    metadata: optionalKey(MetadataMap),
    eventTimestamp: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const BatchGetEventOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: Schema_Array(Event).check(isMaxLength(10)),
    errors: Schema_Array(BatchGetEventError).check(isMaxLength(10)),
  }),
);

export type BatchGetEventOutput = typeof BatchGetEventOutput.Type;

export const GetEventOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    event: Event,
  }),
);

export type GetEventOutput = typeof GetEventOutput.Type;
