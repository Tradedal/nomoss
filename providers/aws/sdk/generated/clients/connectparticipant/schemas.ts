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
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-:\\/$]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([\\p{L}\\p{N}_.:\\/=+\\-@()']+[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@()']*)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

export const CancelParticipantAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SessionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
      ),
      ConnectionToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1000),
      ),
    }),
  );

export type CancelParticipantAuthenticationRequest =
  typeof CancelParticipantAuthenticationRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CompleteAttachmentUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AttachmentIds: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ClientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      ConnectionToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1000),
      ),
    }),
);

export type CompleteAttachmentUploadRequest =
  typeof CompleteAttachmentUploadRequest.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DescribeViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ViewToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    ConnectionToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }),
);

export type DescribeViewRequest = typeof DescribeViewRequest.Type;

export const DisconnectParticipantRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      ConnectionToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1000),
      ),
    }),
);

export type DisconnectParticipantRequest =
  typeof DisconnectParticipantRequest.Type;

export const GetAttachmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Url: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      UrlExpiry: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AttachmentSizeInBytes: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
);

export type GetAttachmentResponseContent =
  typeof GetAttachmentResponseContent.Type;

export const GetAuthenticationUrlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SessionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
      ),
      RedirectUri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      ConnectionToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1000),
      ),
    }),
);

export type GetAuthenticationUrlRequest =
  typeof GetAuthenticationUrlRequest.Type;

export const GetAuthenticationUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2083),
          ),
        ),
      ),
    }),
  );

export type GetAuthenticationUrlResponseContent =
  typeof GetAuthenticationUrlResponseContent.Type;

export const SendEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Content: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16384),
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    ConnectionToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }),
);

export type SendEventRequest = typeof SendEventRequest.Type;

export const SendEventResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    AbsoluteTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type SendEventResponseContent = typeof SendEventResponseContent.Type;

export const SendMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Content: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(16384),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    ConnectionToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }),
);

export type SendMessageRequest = typeof SendMessageRequest.Type;

export const StartAttachmentUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContentType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      AttachmentSizeInBytes: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      AttachmentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      ClientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      ConnectionToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1000),
      ),
    }),
);

export type StartAttachmentUploadRequest =
  typeof StartAttachmentUploadRequest.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const Websocket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    ConnectionExpiry: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Websocket" }),
);

export type Websocket = typeof Websocket.Type;

export const ConnectionCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    Expiry: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConnectionCredentials" }),
);

export type ConnectionCredentials = typeof ConnectionCredentials.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ContentDisposition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentDisposition" }),
);

export type ContentDisposition = typeof ContentDisposition.Type;

export const ScanDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanDirection" }),
);

export type ScanDirection = typeof ScanDirection.Type;

export const SortKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortKey" }),
);

export type SortKey = typeof SortKey.Type;

export const StartPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    AbsoluteTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    MostRecent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StartPosition" }),
);

export type StartPosition = typeof StartPosition.Type;

export const Attendee = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttendeeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    JoinToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Attendee" }),
);

export type Attendee = typeof Attendee.Type;

export const ViewContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputSchema: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Template: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Actions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ViewContent" }),
);

export type ViewContent = typeof ViewContent.Type;

export const ChatItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChatItemType" }),
);

export type ChatItemType = typeof ChatItemType.Type;

export const ParticipantRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantRole" }),
);

export type ParticipantRole = typeof ParticipantRole.Type;

export const MessageProcessingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageProcessingStatus" }),
);

export type MessageProcessingStatus = typeof MessageProcessingStatus.Type;

export const UrlMetadataSignedHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "UrlMetadataSignedHeaders",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UrlMetadataSignedHeaders = typeof UrlMetadataSignedHeaders.Type;

export const WebRTCMediaPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AudioHostUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    AudioFallbackUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    SignalingUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    EventIngestionUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }).annotate({ identifier: "WebRTCMediaPlacement" }),
);

export type WebRTCMediaPlacement = typeof WebRTCMediaPlacement.Type;

export const ArtifactStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArtifactStatus" }),
);

export type ArtifactStatus = typeof ArtifactStatus.Type;

export const Receipt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveredTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    ReadTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    RecipientParticipantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "Receipt" }),
);

export type Receipt = typeof Receipt.Type;

export const MeetingFeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MeetingFeatureStatus" }),
);

export type MeetingFeatureStatus = typeof MeetingFeatureStatus.Type;

export const CreateParticipantConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ConnectionType).check(Schema_isMinLength(1)),
        ),
      ),
      ParticipantToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1000),
      ),
      ConnectParticipant: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type CreateParticipantConnectionRequest =
  typeof CreateParticipantConnectionRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttachmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    ConnectionToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    UrlExpiryInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
    UrlContentDisposition: Schema_optionalKey(
      optionalRestJsonMember(ContentDisposition),
    ),
  }),
);

export type GetAttachmentRequest = typeof GetAttachmentRequest.Type;

export const GetTranscriptRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    ScanDirection: Schema_optionalKey(optionalRestJsonMember(ScanDirection)),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortKey)),
    StartPosition: Schema_optionalKey(optionalRestJsonMember(StartPosition)),
    ConnectionToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }),
);

export type GetTranscriptRequest = typeof GetTranscriptRequest.Type;

export const View = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
          schemaPattern,
        ),
      ),
    ),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Content: Schema_optionalKey(optionalRestJsonMember(ViewContent)),
  }).annotate({ identifier: "View" }),
);

export type View = typeof View.Type;

export const MessageProcessingMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageProcessingStatus: Schema_optionalKey(
      optionalRestJsonMember(MessageProcessingStatus),
    ),
  }).annotate({ identifier: "MessageProcessingMetadata" }),
);

export type MessageProcessingMetadata = typeof MessageProcessingMetadata.Type;

export const UploadMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    UrlExpiry: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HeadersToInclude: Schema_optionalKey(
      optionalRestJsonMember(UrlMetadataSignedHeaders),
    ),
  }).annotate({ identifier: "UploadMetadata" }),
);

export type UploadMetadata = typeof UploadMetadata.Type;

export const AttachmentItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    AttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    AttachmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ArtifactStatus)),
  }).annotate({ identifier: "AttachmentItem" }),
);

export type AttachmentItem = typeof AttachmentItem.Type;

export const MessageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Receipts: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Receipt))),
    MessageProcessingStatus: Schema_optionalKey(
      optionalRestJsonMember(MessageProcessingStatus),
    ),
  }).annotate({ identifier: "MessageMetadata" }),
);

export type MessageMetadata = typeof MessageMetadata.Type;

export const AudioFeatures = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EchoReduction: Schema_optionalKey(
      optionalRestJsonMember(MeetingFeatureStatus),
    ),
  }).annotate({ identifier: "AudioFeatures" }),
);

export type AudioFeatures = typeof AudioFeatures.Type;

export const DescribeViewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      View: Schema_optionalKey(optionalRestJsonMember(View)),
    }),
);

export type DescribeViewResponseContent =
  typeof DescribeViewResponseContent.Type;

export const SendMessageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    AbsoluteTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    MessageMetadata: Schema_optionalKey(
      optionalRestJsonMember(MessageProcessingMetadata),
    ),
  }),
);

export type SendMessageResponseContent = typeof SendMessageResponseContent.Type;

export const StartAttachmentUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      UploadMetadata: Schema_optionalKey(
        optionalRestJsonMember(UploadMetadata),
      ),
    }),
  );

export type StartAttachmentUploadResponseContent =
  typeof StartAttachmentUploadResponseContent.Type;

export const Item = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AbsoluteTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    Content: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16384),
        ),
      ),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ChatItemType)),
    ParticipantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    ParticipantRole: Schema_optionalKey(
      optionalRestJsonMember(ParticipantRole),
    ),
    Attachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttachmentItem)),
    ),
    MessageMetadata: Schema_optionalKey(
      optionalRestJsonMember(MessageMetadata),
    ),
    RelatedContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    ContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "Item" }),
);

export type Item = typeof Item.Type;

export const MeetingFeaturesConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Audio: Schema_optionalKey(optionalRestJsonMember(AudioFeatures)),
    }).annotate({ identifier: "MeetingFeaturesConfiguration" }),
);

export type MeetingFeaturesConfiguration =
  typeof MeetingFeaturesConfiguration.Type;

export const GetTranscriptResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InitialContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Transcript: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Item)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
);

export type GetTranscriptResponseContent =
  typeof GetTranscriptResponseContent.Type;

export const WebRTCMeeting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaPlacement: Schema_optionalKey(
      optionalRestJsonMember(WebRTCMediaPlacement),
    ),
    MeetingFeatures: Schema_optionalKey(
      optionalRestJsonMember(MeetingFeaturesConfiguration),
    ),
    MeetingId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "WebRTCMeeting" }),
);

export type WebRTCMeeting = typeof WebRTCMeeting.Type;

export const WebRTCConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attendee: Schema_optionalKey(optionalRestJsonMember(Attendee)),
    Meeting: Schema_optionalKey(optionalRestJsonMember(WebRTCMeeting)),
  }).annotate({ identifier: "WebRTCConnection" }),
);

export type WebRTCConnection = typeof WebRTCConnection.Type;

export const CreateParticipantConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Websocket: Schema_optionalKey(optionalRestJsonMember(Websocket)),
      ConnectionCredentials: Schema_optionalKey(
        optionalRestJsonMember(ConnectionCredentials),
      ),
      WebRTCConnection: Schema_optionalKey(
        optionalRestJsonMember(WebRTCConnection),
      ),
    }),
  );

export type CreateParticipantConnectionResponseContent =
  typeof CreateParticipantConnectionResponseContent.Type;
