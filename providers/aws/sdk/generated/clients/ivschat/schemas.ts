// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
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
      "^arn:aws:ivschat:[a-z0-9-]+:[0-9]+:room\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivschat:[a-z0-9-]+:[0-9]+:logging-configuration\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^arn:aws:lambda:[a-z0-9-]+:[0-9]{12}:function:.+",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivschat:[a-z0-9-]+:[0-9]+:[a-z-]\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-.]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

export const CreateChatTokenResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      token: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      tokenExpirationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sessionExpirationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateChatTokenResponseContent =
  typeof CreateChatTokenResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const PendingVerification = AccessDeniedException;

export type PendingVerification = typeof PendingVerification.Type;

export const DeleteLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    }),
  );

export type DeleteLoggingConfigurationRequest =
  typeof DeleteLoggingConfigurationRequest.Type;

export const DeleteMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roomIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    id: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_2,
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type DeleteMessageRequest = typeof DeleteMessageRequest.Type;

export const DeleteMessageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteMessageResponseContent =
  typeof DeleteMessageResponseContent.Type;

export const DeleteRoomRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteRoomRequest = typeof DeleteRoomRequest.Type;

export const DisconnectUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roomIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    userId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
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
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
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
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    messageReviewHandlerUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(170),
          schemaPattern_5,
        ),
      ),
    ),
    loggingConfigurationIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListRoomsRequest = typeof ListRoomsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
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
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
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
      Schema_isPropertyNames(Schema_String).annotate({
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
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
    Schema_isPropertyNames(Schema_String).annotate({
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
  Schema_Struct({
    bucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = typeof S3DestinationConfiguration.Type;

export const CloudWatchLogsDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }).annotate({ identifier: "CloudWatchLogsDestinationConfiguration" }),
  );

export type CloudWatchLogsDestinationConfiguration =
  typeof CloudWatchLogsDestinationConfiguration.Type;

export const FirehoseDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deliveryStreamName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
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
  Schema_Struct({
    roomIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    userId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    capabilities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChatTokenCapability)),
    ),
    sessionDurationInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(ChatTokenAttributes)),
  }),
);

export type CreateChatTokenRequest = typeof CreateChatTokenRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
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
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Tags,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const SendEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roomIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    eventName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(EventAttributes)),
  }),
);

export type SendEventRequest = typeof SendEventRequest.Type;

export const DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: S3DestinationConfiguration,
      }).annotate({ title: "s3" }),
      Schema_Struct({
        cloudWatchLogs: CloudWatchLogsDestinationConfiguration,
      }).annotate({ title: "cloudWatchLogs" }),
      Schema_Struct({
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
  Schema_Struct({
    uri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(170),
          schemaPattern_5,
        ),
      ),
    ),
    fallbackResult: Schema_optionalKey(optionalRestJsonMember(FallbackResult)),
  }).annotate({ identifier: "MessageReviewHandler" }),
);

export type MessageReviewHandler = typeof MessageReviewHandler.Type;

export const CreateLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: DestinationConfiguration,
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateLoggingConfigurationRequest =
  typeof CreateLoggingConfigurationRequest.Type;

export const CreateLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      createTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
      state: Schema_optionalKey(
        optionalRestJsonMember(CreateLoggingConfigurationState),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateLoggingConfigurationResponseContent =
  typeof CreateLoggingConfigurationResponseContent.Type;

export const GetLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      createTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
      state: Schema_optionalKey(
        optionalRestJsonMember(LoggingConfigurationState),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetLoggingConfigurationResponseContent =
  typeof GetLoggingConfigurationResponseContent.Type;

export const UpdateLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
    }),
  );

export type UpdateLoggingConfigurationRequest =
  typeof UpdateLoggingConfigurationRequest.Type;

export const UpdateLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      createTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
      state: Schema_optionalKey(
        optionalRestJsonMember(UpdateLoggingConfigurationState),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type UpdateLoggingConfigurationResponseContent =
  typeof UpdateLoggingConfigurationResponseContent.Type;

export const LoggingConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      createTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
      destinationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DestinationConfiguration),
      ),
      state: Schema_optionalKey(
        optionalRestJsonMember(LoggingConfigurationState),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "LoggingConfigurationSummary" }),
);

export type LoggingConfigurationSummary =
  typeof LoggingConfigurationSummary.Type;

export const CreateRoomRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    maximumMessageRatePerSecond: Schema_optionalKey(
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
    maximumMessageLength: Schema_optionalKey(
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
    messageReviewHandler: Schema_optionalKey(
      optionalRestJsonMember(MessageReviewHandler),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    loggingConfigurationIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(3)),
      ),
    ),
  }),
);

export type CreateRoomRequest = typeof CreateRoomRequest.Type;

export const CreateRoomResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    createTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    maximumMessageRatePerSecond: Schema_optionalKey(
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
    maximumMessageLength: Schema_optionalKey(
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
    messageReviewHandler: Schema_optionalKey(
      optionalRestJsonMember(MessageReviewHandler),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    loggingConfigurationIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(3)),
      ),
    ),
  }),
);

export type CreateRoomResponseContent = typeof CreateRoomResponseContent.Type;

export const GetRoomResponseContent = CreateRoomResponseContent;

export type GetRoomResponseContent = typeof GetRoomResponseContent.Type;

export const UpdateRoomRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    maximumMessageRatePerSecond: Schema_optionalKey(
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
    maximumMessageLength: Schema_optionalKey(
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
    messageReviewHandler: Schema_optionalKey(
      optionalRestJsonMember(MessageReviewHandler),
    ),
    loggingConfigurationIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(3)),
      ),
    ),
  }),
);

export type UpdateRoomRequest = typeof UpdateRoomRequest.Type;

export const UpdateRoomResponseContent = CreateRoomResponseContent;

export type UpdateRoomResponseContent = typeof UpdateRoomResponseContent.Type;

export const RoomSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      ),
    ),
    messageReviewHandler: Schema_optionalKey(
      optionalRestJsonMember(MessageReviewHandler),
    ),
    createTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    loggingConfigurationIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "RoomSummary" }),
);

export type RoomSummary = typeof RoomSummary.Type;

export const ListLoggingConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loggingConfigurations: Schema_Array(LoggingConfigurationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type ListLoggingConfigurationsResponseContent =
  typeof ListLoggingConfigurationsResponseContent.Type;

export const ListRoomsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rooms: Schema_Array(RoomSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type ListRoomsResponseContent = typeof ListRoomsResponseContent.Type;
