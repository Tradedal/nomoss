// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivschat:[a-z0-9-]+:[0-9]+:room\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivschat:[a-z0-9-]+:[0-9]+:logging-configuration\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^arn:aws:lambda:[a-z0-9-]+:[0-9]{12}:function:.+",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivschat:[a-z0-9-]+:[0-9]+:[a-z-]\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-.]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

export const CreateChatTokenResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      token: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      tokenExpirationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sessionExpirationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateChatTokenResponseContent =
  typeof CreateChatTokenResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const PendingVerification = AccessDeniedException;

export type PendingVerification = typeof PendingVerification.Type;

export const DeleteLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      identifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    }),
  );

export type DeleteLoggingConfigurationRequest =
  typeof DeleteLoggingConfigurationRequest.Type;

export const DeleteMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roomIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    id: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_2,
    ),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type DeleteMessageRequest = typeof DeleteMessageRequest.Type;

export const DeleteMessageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteMessageResponseContent =
  typeof DeleteMessageResponseContent.Type;

export const DeleteRoomRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteRoomRequest = typeof DeleteRoomRequest.Type;

export const DisconnectUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roomIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    userId: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
    ),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type DisconnectUserRequest = typeof DisconnectUserRequest.Type;

export const GetLoggingConfigurationRequest = DeleteLoggingConfigurationRequest;

export type GetLoggingConfigurationRequest =
  typeof GetLoggingConfigurationRequest.Type;

export const GetRoomRequest = DeleteRoomRequest;

export type GetRoomRequest = typeof GetRoomRequest.Type;

export const ListLoggingConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
  );

export type ListLoggingConfigurationsRequest =
  typeof ListLoggingConfigurationsRequest.Type;

export const ListRoomsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    messageReviewHandlerUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(170),
          schemaPattern_5,
        ),
      ),
    ),
    loggingConfigurationIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListRoomsRequest = typeof ListRoomsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_6,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const SendEventResponseContent = DeleteMessageResponseContent;

export type SendEventResponseContent = typeof SendEventResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_6,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ChatTokenCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChatTokenCapability" }),
);

export type ChatTokenCapability = typeof ChatTokenCapability.Type;

export const ChatTokenAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ChatTokenAttributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ChatTokenAttributes = typeof ChatTokenAttributes.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const CreateLoggingConfigurationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CreateLoggingConfigurationState" }),
);

export type CreateLoggingConfigurationState =
  typeof CreateLoggingConfigurationState.Type;

export const LoggingConfigurationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LoggingConfigurationState" }),
);

export type LoggingConfigurationState = typeof LoggingConfigurationState.Type;

export const EventAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EventAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventAttributes = typeof EventAttributes.Type;

export const UpdateLoggingConfigurationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "UpdateLoggingConfigurationState" }),
);

export type UpdateLoggingConfigurationState =
  typeof UpdateLoggingConfigurationState.Type;

export const S3DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = typeof S3DestinationConfiguration.Type;

export const CloudWatchLogsDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }).annotate({ identifier: "CloudWatchLogsDestinationConfiguration" }),
  );

export type CloudWatchLogsDestinationConfiguration =
  typeof CloudWatchLogsDestinationConfiguration.Type;

export const FirehoseDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deliveryStreamName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
    }).annotate({ identifier: "FirehoseDestinationConfiguration" }),
  );

export type FirehoseDestinationConfiguration =
  typeof FirehoseDestinationConfiguration.Type;

export const FallbackResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FallbackResult" }),
);

export type FallbackResult = typeof FallbackResult.Type;

export const CreateChatTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roomIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    userId: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
    ),
    capabilities: optionalKey(
      optionalRestJsonMember(Schema_Array(ChatTokenCapability)),
    ),
    sessionDurationInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    attributes: optionalKey(optionalRestJsonMember(ChatTokenAttributes)),
  }),
);

export type CreateChatTokenRequest = typeof CreateChatTokenRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String.check(schemaPattern_2),
    resourceType: ResourceType,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: Schema_String.check(schemaPattern_2),
      resourceType: ResourceType,
      limit: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = ServiceQuotaExceededException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: Tags,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_6,
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const SendEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roomIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    eventName: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    attributes: optionalKey(optionalRestJsonMember(EventAttributes)),
  }),
);

export type SendEventRequest = typeof SendEventRequest.Type;

export const DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3: S3DestinationConfiguration,
      }).annotate({ title: "s3" }),
      Struct({
        cloudWatchLogs: CloudWatchLogsDestinationConfiguration,
      }).annotate({ title: "cloudWatchLogs" }),
      Struct({
        firehose: FirehoseDestinationConfiguration,
      }).annotate({ title: "firehose" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DestinationConfiguration" }),
);

export type DestinationConfiguration = typeof DestinationConfiguration.Type;

export const MessageReviewHandler = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(170),
          schemaPattern_5,
        ),
      ),
    ),
    fallbackResult: optionalKey(optionalRestJsonMember(FallbackResult)),
  }).annotate({ identifier: "MessageReviewHandler" }),
);

export type MessageReviewHandler = typeof MessageReviewHandler.Type;

export const CreateLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: DestinationConfiguration,
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateLoggingConfigurationRequest =
  typeof CreateLoggingConfigurationRequest.Type;

export const CreateLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      createTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updateTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
      state: optionalKey(
        optionalRestJsonMember(CreateLoggingConfigurationState),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateLoggingConfigurationResponseContent =
  typeof CreateLoggingConfigurationResponseContent.Type;

export const GetLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      createTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updateTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
      state: optionalKey(optionalRestJsonMember(LoggingConfigurationState)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetLoggingConfigurationResponseContent =
  typeof GetLoggingConfigurationResponseContent.Type;

export const UpdateLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      identifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
    }),
  );

export type UpdateLoggingConfigurationRequest =
  typeof UpdateLoggingConfigurationRequest.Type;

export const UpdateLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      createTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updateTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
      state: optionalKey(
        optionalRestJsonMember(UpdateLoggingConfigurationState),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type UpdateLoggingConfigurationResponseContent =
  typeof UpdateLoggingConfigurationResponseContent.Type;

export const LoggingConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      createTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updateTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
      state: optionalKey(optionalRestJsonMember(LoggingConfigurationState)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "LoggingConfigurationSummary" }),
);

export type LoggingConfigurationSummary =
  typeof LoggingConfigurationSummary.Type;

export const CreateRoomRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    maximumMessageRatePerSecond: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    maximumMessageLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    messageReviewHandler: optionalKey(
      optionalRestJsonMember(MessageReviewHandler),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    loggingConfigurationIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
  }),
);

export type CreateRoomRequest = typeof CreateRoomRequest.Type;

export const CreateRoomResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    createTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updateTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    maximumMessageRatePerSecond: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    maximumMessageLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    messageReviewHandler: optionalKey(
      optionalRestJsonMember(MessageReviewHandler),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    loggingConfigurationIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
  }),
);

export type CreateRoomResponseContent = typeof CreateRoomResponseContent.Type;

export const GetRoomResponseContent = CreateRoomResponseContent;

export type GetRoomResponseContent = typeof GetRoomResponseContent.Type;

export const UpdateRoomRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    maximumMessageRatePerSecond: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    maximumMessageLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    messageReviewHandler: optionalKey(
      optionalRestJsonMember(MessageReviewHandler),
    ),
    loggingConfigurationIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
  }),
);

export type UpdateRoomRequest = typeof UpdateRoomRequest.Type;

export const UpdateRoomResponseContent = CreateRoomResponseContent;

export type UpdateRoomResponseContent = typeof UpdateRoomResponseContent.Type;

export const RoomSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    messageReviewHandler: optionalKey(
      optionalRestJsonMember(MessageReviewHandler),
    ),
    createTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updateTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    loggingConfigurationIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "RoomSummary" }),
);

export type RoomSummary = typeof RoomSummary.Type;

export const ListLoggingConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loggingConfigurations: Schema_Array(LoggingConfigurationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListLoggingConfigurationsResponseContent =
  typeof ListLoggingConfigurationsResponseContent.Type;

export const ListRoomsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rooms: Schema_Array(RoomSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
  }),
);

export type ListRoomsResponseContent = typeof ListRoomsResponseContent.Type;
