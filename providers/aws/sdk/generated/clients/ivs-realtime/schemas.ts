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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:stage\\/[a-zA-Z0-9-]+$$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:stage\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:encoder-configuration\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:ingest-configuration\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:public-key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:storage-configuration\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:composition\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^st-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "-----BEGIN PUBLIC KEY-----\\r?\\n([a-zA-Z0-9+/=\\r\\n]+)\\r?\\n-----END PUBLIC KEY-----(\\r?\\n)?",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=_-]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:[a-z-]\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^rt_[0-9]+_[a-z0-9-]+_[a-zA-Z0-9-]+_.+$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:storage-configuration\\/[a-zA-Z0-9-]+$$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-.]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_.,:;\\s]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-.]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:channel\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessControlAllowOrigin: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    accessControlExposeHeaders: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    cacheControl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contentSecurityPolicy: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    strictTransportSecurity: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    xContentTypeOptions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    xFrameOptions: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    xAmznErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    exceptionMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const PendingVerification = AccessDeniedException;

export type PendingVerification = typeof PendingVerification.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteEncoderConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    }),
  );

export type DeleteEncoderConfigurationRequest =
  typeof DeleteEncoderConfigurationRequest.Type;

export const DeleteIngestConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      force: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type DeleteIngestConfigurationRequest =
  typeof DeleteIngestConfigurationRequest.Type;

export const DeletePublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
  }),
);

export type DeletePublicKeyRequest = typeof DeletePublicKeyRequest.Type;

export const DeleteStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
  }),
);

export type DeleteStageRequest = typeof DeleteStageRequest.Type;

export const DeleteStorageConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    }),
  );

export type DeleteStorageConfigurationRequest =
  typeof DeleteStorageConfigurationRequest.Type;

export const DisconnectParticipantRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      stageArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      participantId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      reason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }),
);

export type DisconnectParticipantRequest =
  typeof DisconnectParticipantRequest.Type;

export const GetCompositionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
  }),
);

export type GetCompositionRequest = typeof GetCompositionRequest.Type;

export const GetEncoderConfigurationRequest = DeleteEncoderConfigurationRequest;

export type GetEncoderConfigurationRequest =
  typeof GetEncoderConfigurationRequest.Type;

export const GetIngestConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    }),
);

export type GetIngestConfigurationRequest =
  typeof GetIngestConfigurationRequest.Type;

export const GetParticipantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stageArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(16),
      Schema_isMaxCodePoints(16),
      schemaPattern_9,
    ),
    participantId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetParticipantRequest = typeof GetParticipantRequest.Type;

export const GetPublicKeyRequest = DeletePublicKeyRequest;

export type GetPublicKeyRequest = typeof GetPublicKeyRequest.Type;

export const GetStageRequest = DeleteStageRequest;

export type GetStageRequest = typeof GetStageRequest.Type;

export const GetStageSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stageArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(16),
      Schema_isMaxCodePoints(16),
      schemaPattern_9,
    ),
  }),
);

export type GetStageSessionRequest = typeof GetStageSessionRequest.Type;

export const GetStorageConfigurationRequest = DeleteStorageConfigurationRequest;

export type GetStorageConfigurationRequest =
  typeof GetStorageConfigurationRequest.Type;

export const ListCompositionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterByStageArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    filterByEncoderConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_11,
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListCompositionsRequest = typeof ListCompositionsRequest.Type;

export const ListEncoderConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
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
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
  );

export type ListEncoderConfigurationsRequest =
  typeof ListEncoderConfigurationsRequest.Type;

export const ListParticipantEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      stageArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      sessionId: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(16),
        schemaPattern_9,
      ),
      participantId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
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
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type ListParticipantEventsRequest =
  typeof ListParticipantEventsRequest.Type;

export const ListParticipantReplicasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceStageArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      participantId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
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

export type ListParticipantReplicasRequest =
  typeof ListParticipantReplicasRequest.Type;

export const ListPublicKeysRequest = ListEncoderConfigurationsRequest;

export type ListPublicKeysRequest = typeof ListPublicKeysRequest.Type;

export const ListStageSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stageArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_11,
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListStageSessionsRequest = typeof ListStageSessionsRequest.Type;

export const ListStagesRequest = ListEncoderConfigurationsRequest;

export type ListStagesRequest = typeof ListStagesRequest.Type;

export const ListStorageConfigurationsRequest =
  ListEncoderConfigurationsRequest;

export type ListStorageConfigurationsRequest =
  typeof ListStorageConfigurationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RevokeConnectionTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tokenId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_13,
      ),
    }),
);

export type RevokeConnectionTokenRequest =
  typeof RevokeConnectionTokenRequest.Type;

export const StopCompositionRequest = GetCompositionRequest;

export type StopCompositionRequest = typeof StopCompositionRequest.Type;

export const StopParticipantReplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceStageArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      destinationStageArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      participantId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
  );

export type StopParticipantReplicationRequest =
  typeof StopParticipantReplicationRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateIngestConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      stageArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      redundantIngest: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type UpdateIngestConfigurationRequest =
  typeof UpdateIngestConfigurationRequest.Type;

export const Video = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    width: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(1920).annotate({
            expected: "a value less than or equal to 1920",
          }),
        ),
      ),
    ),
    height: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(1920).annotate({
            expected: "a value less than or equal to 1920",
          }),
        ),
      ),
    ),
    framerate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    bitrate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(8500000).annotate({
            expected: "a value less than or equal to 8500000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Video" }),
);

export type Video = typeof Video.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(256)),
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

export const ParticipantAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ParticipantAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParticipantAttributes = typeof ParticipantAttributes.Type;

export const IngestProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestProtocol" }),
);

export type IngestProtocol = typeof IngestProtocol.Type;

export const ParticipantTokenAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ParticipantTokenAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParticipantTokenAttributes = typeof ParticipantTokenAttributes.Type;

export const ParticipantTokenCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantTokenCapability" }),
);

export type ParticipantTokenCapability = typeof ParticipantTokenCapability.Type;

export const S3StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "S3StorageConfiguration" }),
);

export type S3StorageConfiguration = typeof S3StorageConfiguration.Type;

export const StageSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(16),
          schemaPattern_9,
        ),
      ),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "StageSession" }),
);

export type StageSession = typeof StageSession.Type;

export const IngestConfigurationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestConfigurationState" }),
);

export type IngestConfigurationState = typeof IngestConfigurationState.Type;

export const ParticipantState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantState" }),
);

export type ParticipantState = typeof ParticipantState.Type;

export const ParticipantRecordingFilterByRecordingState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ParticipantRecordingFilterByRecordingState",
    }),
  );

export type ParticipantRecordingFilterByRecordingState =
  typeof ParticipantRecordingFilterByRecordingState.Type;

export const StageSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(16),
          schemaPattern_9,
        ),
      ),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "StageSessionSummary" }),
);

export type StageSessionSummary = typeof StageSessionSummary.Type;

export const RedundantIngestCredential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    participantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    streamKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_14),
      ),
    ),
  }).annotate({ identifier: "RedundantIngestCredential" }),
);

export type RedundantIngestCredential = typeof RedundantIngestCredential.Type;

export const ParticipantRecordingMediaType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ParticipantRecordingMediaType" }),
);

export type ParticipantRecordingMediaType =
  typeof ParticipantRecordingMediaType.Type;

export const ParticipantRecordingHlsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetSegmentDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ParticipantRecordingHlsConfiguration" }),
  );

export type ParticipantRecordingHlsConfiguration =
  typeof ParticipantRecordingHlsConfiguration.Type;

export const StageEndpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    events: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    whip: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    rtmp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    rtmps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "StageEndpoints" }),
);

export type StageEndpoints = typeof StageEndpoints.Type;

export const CompositionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CompositionState" }),
);

export type CompositionState = typeof CompositionState.Type;

export const ParticipantRecordingState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantRecordingState" }),
);

export type ParticipantRecordingState = typeof ParticipantRecordingState.Type;

export const ParticipantProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantProtocol" }),
);

export type ParticipantProtocol = typeof ParticipantProtocol.Type;

export const ReplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationType" }),
);

export type ReplicationType = typeof ReplicationType.Type;

export const ReplicationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationState" }),
);

export type ReplicationState = typeof ReplicationState.Type;

export const EventName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventName" }),
);

export type EventName = typeof EventName.Type;

export const EventErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventErrorCode" }),
);

export type EventErrorCode = typeof EventErrorCode.Type;

export const ChannelDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_20,
      ),
      encoderConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "ChannelDestinationConfiguration" }),
);

export type ChannelDestinationConfiguration =
  typeof ChannelDestinationConfiguration.Type;

export const ThumbnailStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThumbnailStorageType" }),
);

export type ThumbnailStorageType = typeof ThumbnailStorageType.Type;

export const ThumbnailRecordingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThumbnailRecordingMode" }),
);

export type ThumbnailRecordingMode = typeof ThumbnailRecordingMode.Type;

export const DestinationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DestinationState" }),
);

export type DestinationState = typeof DestinationState.Type;

export const VideoAspectRatio = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoAspectRatio" }),
);

export type VideoAspectRatio = typeof VideoAspectRatio.Type;

export const VideoFillMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoFillMode" }),
);

export type VideoFillMode = typeof VideoFillMode.Type;

export const PipBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipBehavior" }),
);

export type PipBehavior = typeof PipBehavior.Type;

export const PipPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipPosition" }),
);

export type PipPosition = typeof PipPosition.Type;

export const S3Detail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recordingPrefix: Schema_String,
  }).annotate({ identifier: "S3Detail" }),
);

export type S3Detail = typeof S3Detail.Type;

export const CompositionRecordingHlsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetSegmentDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "CompositionRecordingHlsConfiguration" }),
  );

export type CompositionRecordingHlsConfiguration =
  typeof CompositionRecordingHlsConfiguration.Type;

export const RecordingConfigurationFormat = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RecordingConfigurationFormat" }),
);

export type RecordingConfigurationFormat =
  typeof RecordingConfigurationFormat.Type;

export const CreateEncoderConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      video: Schema_optionalKey(optionalRestJsonMember(Video)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateEncoderConfigurationRequest =
  typeof CreateEncoderConfigurationRequest.Type;

export const ImportPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    publicKeyMaterial: Schema_String.check(schemaPattern_10),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type ImportPublicKeyRequest = typeof ImportPublicKeyRequest.Type;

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
      schemaPattern_12,
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const EncoderConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    video: Schema_optionalKey(optionalRestJsonMember(Video)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "EncoderConfiguration" }),
);

export type EncoderConfiguration = typeof EncoderConfiguration.Type;

export const PublicKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    publicKeyMaterial: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    fingerprint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PublicKey" }),
);

export type PublicKey = typeof PublicKey.Type;

export const EncoderConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "EncoderConfigurationSummary" }),
);

export type EncoderConfigurationSummary =
  typeof EncoderConfigurationSummary.Type;

export const PublicKeySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PublicKeySummary" }),
);

export type PublicKeySummary = typeof PublicKeySummary.Type;

export const StageSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    activeSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(16),
          schemaPattern_9,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "StageSummary" }),
);

export type StageSummary = typeof StageSummary.Type;

export const StartParticipantReplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceStageArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      destinationStageArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      participantId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      reconnectWindowSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(ParticipantAttributes),
      ),
    }),
  );

export type StartParticipantReplicationRequest =
  typeof StartParticipantReplicationRequest.Type;

export const CreateIngestConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      stageArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(ParticipantAttributes),
      ),
      ingestProtocol: IngestProtocol,
      insecureIngest: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      redundantIngest: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateIngestConfigurationRequest =
  typeof CreateIngestConfigurationRequest.Type;

export const CreateParticipantTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      stageArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      duration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(20160).annotate({
              expected: "a value less than or equal to 20160",
            }),
          ),
        ),
      ),
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(ParticipantTokenAttributes),
      ),
      capabilities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParticipantTokenCapability).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
    }),
);

export type CreateParticipantTokenRequest =
  typeof CreateParticipantTokenRequest.Type;

export const ParticipantToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    participantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    token: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(ParticipantTokenAttributes),
    ),
    duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20160).annotate({
            expected: "a value less than or equal to 20160",
          }),
        ),
      ),
    ),
    capabilities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ParticipantTokenCapability).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    expirationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ParticipantToken" }),
);

export type ParticipantToken = typeof ParticipantToken.Type;

export const ParticipantTokenConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      duration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(20160).annotate({
              expected: "a value less than or equal to 20160",
            }),
          ),
        ),
      ),
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(ParticipantTokenAttributes),
      ),
      capabilities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParticipantTokenCapability).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
    }).annotate({ identifier: "ParticipantTokenConfiguration" }),
);

export type ParticipantTokenConfiguration =
  typeof ParticipantTokenConfiguration.Type;

export const ExchangedParticipantToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capabilities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ParticipantTokenCapability).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(ParticipantTokenAttributes),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    expirationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ExchangedParticipantToken" }),
);

export type ExchangedParticipantToken = typeof ExchangedParticipantToken.Type;

export const CreateStorageConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      s3: S3StorageConfiguration,
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateStorageConfigurationRequest =
  typeof CreateStorageConfigurationRequest.Type;

export const StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_7,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    s3: Schema_optionalKey(optionalRestJsonMember(S3StorageConfiguration)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "StorageConfiguration" }),
);

export type StorageConfiguration = typeof StorageConfiguration.Type;

export const StorageConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      s3: Schema_optionalKey(optionalRestJsonMember(S3StorageConfiguration)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "StorageConfigurationSummary" }),
);

export type StorageConfigurationSummary =
  typeof StorageConfigurationSummary.Type;

export const GetStageSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      stageSession: Schema_optionalKey(optionalRestJsonMember(StageSession)),
    }),
);

export type GetStageSessionResponseContent =
  typeof GetStageSessionResponseContent.Type;

export const ListIngestConfigurationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filterByStageArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      filterByState: Schema_optionalKey(
        optionalRestJsonMember(IngestConfigurationState),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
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
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type ListIngestConfigurationsRequest =
  typeof ListIngestConfigurationsRequest.Type;

export const IngestConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    ingestProtocol: IngestProtocol,
    stageArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    participantId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    state: IngestConfigurationState,
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    redundantIngest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "IngestConfigurationSummary" }),
);

export type IngestConfigurationSummary = typeof IngestConfigurationSummary.Type;

export const ListParticipantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stageArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(16),
      Schema_isMaxCodePoints(16),
      schemaPattern_9,
    ),
    filterByUserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    filterByPublished: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    filterByState: Schema_optionalKey(optionalRestJsonMember(ParticipantState)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_11,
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    filterByRecordingState: Schema_optionalKey(
      optionalRestJsonMember(ParticipantRecordingFilterByRecordingState),
    ),
  }),
);

export type ListParticipantsRequest = typeof ListParticipantsRequest.Type;

export const ListStageSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stageSessions: Schema_Array(StageSessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListStageSessionsResponseContent =
  typeof ListStageSessionsResponseContent.Type;

export const IngestConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    ingestProtocol: IngestProtocol,
    streamKey: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_14,
    ),
    stageArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    participantId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    state: IngestConfigurationState,
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    redundantIngest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    redundantIngestCredentials: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RedundantIngestCredential)),
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(ParticipantAttributes),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "IngestConfiguration" }),
);

export type IngestConfiguration = typeof IngestConfiguration.Type;

export const Participant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    participantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ParticipantState)),
    firstJoinTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(ParticipantAttributes),
    ),
    published: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ispName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
    osName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
    osVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
    browserName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
    browserVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
    sdkVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
    recordingS3BucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_18,
        ),
      ),
    ),
    recordingS3Prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_19,
        ),
      ),
    ),
    recordingState: Schema_optionalKey(
      optionalRestJsonMember(ParticipantRecordingState),
    ),
    protocol: Schema_optionalKey(optionalRestJsonMember(ParticipantProtocol)),
    replicationType: Schema_optionalKey(
      optionalRestJsonMember(ReplicationType),
    ),
    replicationState: Schema_optionalKey(
      optionalRestJsonMember(ReplicationState),
    ),
    sourceStageArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    sourceSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(16),
          schemaPattern_9,
        ),
      ),
    ),
    redundantIngest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ingestConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "Participant" }),
);

export type Participant = typeof Participant.Type;

export const ParticipantReplica = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceStageArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    participantId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    sourceSessionId: Schema_String.check(
      Schema_isMinCodePoints(16),
      Schema_isMaxCodePoints(16),
      schemaPattern_9,
    ),
    destinationStageArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    destinationSessionId: Schema_String.check(
      Schema_isMinCodePoints(16),
      Schema_isMaxCodePoints(16),
      schemaPattern_9,
    ),
    replicationState: ReplicationState,
  }).annotate({ identifier: "ParticipantReplica" }),
);

export type ParticipantReplica = typeof ParticipantReplica.Type;

export const ParticipantSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    participantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ParticipantState)),
    firstJoinTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    published: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    recordingState: Schema_optionalKey(
      optionalRestJsonMember(ParticipantRecordingState),
    ),
    replicationType: Schema_optionalKey(
      optionalRestJsonMember(ReplicationType),
    ),
    replicationState: Schema_optionalKey(
      optionalRestJsonMember(ReplicationState),
    ),
    sourceStageArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    sourceSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(16),
          schemaPattern_9,
        ),
      ),
    ),
    redundantIngest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ingestConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ParticipantSummary" }),
);

export type ParticipantSummary = typeof ParticipantSummary.Type;

export const CompositionThumbnailConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetIntervalSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      storage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ThumbnailStorageType).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "CompositionThumbnailConfiguration" }),
  );

export type CompositionThumbnailConfiguration =
  typeof CompositionThumbnailConfiguration.Type;

export const ParticipantThumbnailConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetIntervalSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      storage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ThumbnailStorageType).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      recordingMode: Schema_optionalKey(
        optionalRestJsonMember(ThumbnailRecordingMode),
      ),
    }).annotate({ identifier: "ParticipantThumbnailConfiguration" }),
  );

export type ParticipantThumbnailConfiguration =
  typeof ParticipantThumbnailConfiguration.Type;

export const DestinationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    state: DestinationState,
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "DestinationSummary" }),
);

export type DestinationSummary = typeof DestinationSummary.Type;

export const GridConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    featuredParticipantAttribute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    omitStoppedVideo: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    videoAspectRatio: Schema_optionalKey(
      optionalRestJsonMember(VideoAspectRatio),
    ),
    videoFillMode: Schema_optionalKey(optionalRestJsonMember(VideoFillMode)),
    gridGap: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    participantOrderAttribute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "GridConfiguration" }),
);

export type GridConfiguration = typeof GridConfiguration.Type;

export const PipConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    featuredParticipantAttribute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    omitStoppedVideo: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    videoFillMode: Schema_optionalKey(optionalRestJsonMember(VideoFillMode)),
    gridGap: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    pipParticipantAttribute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    pipBehavior: Schema_optionalKey(optionalRestJsonMember(PipBehavior)),
    pipOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    pipPosition: Schema_optionalKey(optionalRestJsonMember(PipPosition)),
    pipWidth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    pipHeight: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    participantOrderAttribute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "PipConfiguration" }),
);

export type PipConfiguration = typeof PipConfiguration.Type;

export const DestinationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: Schema_optionalKey(optionalRestJsonMember(S3Detail)),
  }).annotate({ identifier: "DestinationDetail" }),
);

export type DestinationDetail = typeof DestinationDetail.Type;

export const RecordingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hlsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CompositionRecordingHlsConfiguration),
    ),
    format: Schema_optionalKey(
      optionalRestJsonMember(RecordingConfigurationFormat),
    ),
  }).annotate({ identifier: "RecordingConfiguration" }),
);

export type RecordingConfiguration = typeof RecordingConfiguration.Type;

export const CreateEncoderConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encoderConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncoderConfiguration),
      ),
    }),
  );

export type CreateEncoderConfigurationResponseContent =
  typeof CreateEncoderConfigurationResponseContent.Type;

export const GetEncoderConfigurationResponseContent =
  CreateEncoderConfigurationResponseContent;

export type GetEncoderConfigurationResponseContent =
  typeof GetEncoderConfigurationResponseContent.Type;

export const GetPublicKeyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      publicKey: Schema_optionalKey(optionalRestJsonMember(PublicKey)),
    }),
);

export type GetPublicKeyResponseContent =
  typeof GetPublicKeyResponseContent.Type;

export const ImportPublicKeyResponseContent = GetPublicKeyResponseContent;

export type ImportPublicKeyResponseContent =
  typeof ImportPublicKeyResponseContent.Type;

export const ListEncoderConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encoderConfigurations: Schema_Array(EncoderConfigurationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListEncoderConfigurationsResponseContent =
  typeof ListEncoderConfigurationsResponseContent.Type;

export const ListPublicKeysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      publicKeys: Schema_Array(PublicKeySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListPublicKeysResponseContent =
  typeof ListPublicKeysResponseContent.Type;

export const ListStagesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stages: Schema_Array(StageSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListStagesResponseContent = typeof ListStagesResponseContent.Type;

export const CreateParticipantTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      participantToken: Schema_optionalKey(
        optionalRestJsonMember(ParticipantToken),
      ),
    }),
  );

export type CreateParticipantTokenResponseContent =
  typeof CreateParticipantTokenResponseContent.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(EventName)),
    participantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    eventTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    remoteParticipantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    errorCode: Schema_optionalKey(optionalRestJsonMember(EventErrorCode)),
    destinationStageArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    destinationSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(16),
          schemaPattern_9,
        ),
      ),
    ),
    replica: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    previousToken: Schema_optionalKey(
      optionalRestJsonMember(ExchangedParticipantToken),
    ),
    newToken: Schema_optionalKey(
      optionalRestJsonMember(ExchangedParticipantToken),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const CreateStorageConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StorageConfiguration),
      ),
    }),
  );

export type CreateStorageConfigurationResponseContent =
  typeof CreateStorageConfigurationResponseContent.Type;

export const GetStorageConfigurationResponseContent =
  CreateStorageConfigurationResponseContent;

export type GetStorageConfigurationResponseContent =
  typeof GetStorageConfigurationResponseContent.Type;

export const ListStorageConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageConfigurations: Schema_Array(StorageConfigurationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListStorageConfigurationsResponseContent =
  typeof ListStorageConfigurationsResponseContent.Type;

export const ListIngestConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ingestConfigurations: Schema_Array(IngestConfigurationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListIngestConfigurationsResponseContent =
  typeof ListIngestConfigurationsResponseContent.Type;

export const CreateIngestConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ingestConfiguration: Schema_optionalKey(
        optionalRestJsonMember(IngestConfiguration),
      ),
    }),
  );

export type CreateIngestConfigurationResponseContent =
  typeof CreateIngestConfigurationResponseContent.Type;

export const GetIngestConfigurationResponseContent =
  CreateIngestConfigurationResponseContent;

export type GetIngestConfigurationResponseContent =
  typeof GetIngestConfigurationResponseContent.Type;

export const UpdateIngestConfigurationResponseContent =
  CreateIngestConfigurationResponseContent;

export type UpdateIngestConfigurationResponseContent =
  typeof UpdateIngestConfigurationResponseContent.Type;

export const GetParticipantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      participant: Schema_optionalKey(optionalRestJsonMember(Participant)),
    }),
);

export type GetParticipantResponseContent =
  typeof GetParticipantResponseContent.Type;

export const ListParticipantReplicasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      replicas: Schema_Array(ParticipantReplica),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListParticipantReplicasResponseContent =
  typeof ListParticipantReplicasResponseContent.Type;

export const ListParticipantsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      participants: Schema_Array(ParticipantSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListParticipantsResponseContent =
  typeof ListParticipantsResponseContent.Type;

export const AutoParticipantRecordingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageConfigurationArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_15,
      ),
      mediaTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParticipantRecordingMediaType).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      thumbnailConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ParticipantThumbnailConfiguration),
      ),
      recordingReconnectWindowSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      hlsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ParticipantRecordingHlsConfiguration),
      ),
      recordParticipantReplicas: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "AutoParticipantRecordingConfiguration" }),
  );

export type AutoParticipantRecordingConfiguration =
  typeof AutoParticipantRecordingConfiguration.Type;

export const CompositionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    stageArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    destinations: Schema_Array(DestinationSummary).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    state: CompositionState,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CompositionSummary" }),
);

export type CompositionSummary = typeof CompositionSummary.Type;

export const LayoutConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    grid: Schema_optionalKey(optionalRestJsonMember(GridConfiguration)),
    pip: Schema_optionalKey(optionalRestJsonMember(PipConfiguration)),
  }).annotate({ identifier: "LayoutConfiguration" }),
);

export type LayoutConfiguration = typeof LayoutConfiguration.Type;

export const S3DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    storageConfigurationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_7,
    ),
    encoderConfigurationArns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    recordingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RecordingConfiguration),
    ),
    thumbnailConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CompositionThumbnailConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = typeof S3DestinationConfiguration.Type;

export const ListParticipantEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      events: Schema_Array(Event),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListParticipantEventsResponseContent =
  typeof ListParticipantEventsResponseContent.Type;

export const CreateStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    participantTokenConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ParticipantTokenConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(12),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    autoParticipantRecordingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoParticipantRecordingConfiguration),
    ),
  }),
);

export type CreateStageRequest = typeof CreateStageRequest.Type;

export const UpdateStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    autoParticipantRecordingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoParticipantRecordingConfiguration),
    ),
  }),
);

export type UpdateStageRequest = typeof UpdateStageRequest.Type;

export const Stage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    activeSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(16),
          schemaPattern_9,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    autoParticipantRecordingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoParticipantRecordingConfiguration),
    ),
    endpoints: Schema_optionalKey(optionalRestJsonMember(StageEndpoints)),
  }).annotate({ identifier: "Stage" }),
);

export type Stage = typeof Stage.Type;

export const ListCompositionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      compositions: Schema_Array(CompositionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListCompositionsResponseContent =
  typeof ListCompositionsResponseContent.Type;

export const DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    channel: Schema_optionalKey(
      optionalRestJsonMember(ChannelDestinationConfiguration),
    ),
    s3: Schema_optionalKey(optionalRestJsonMember(S3DestinationConfiguration)),
  }).annotate({ identifier: "DestinationConfiguration" }),
);

export type DestinationConfiguration = typeof DestinationConfiguration.Type;

export const CreateStageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stage: Schema_optionalKey(optionalRestJsonMember(Stage)),
    participantTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ParticipantToken)),
    ),
  }),
);

export type CreateStageResponseContent = typeof CreateStageResponseContent.Type;

export const GetStageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stage: Schema_optionalKey(optionalRestJsonMember(Stage)),
  }),
);

export type GetStageResponseContent = typeof GetStageResponseContent.Type;

export const UpdateStageResponseContent = GetStageResponseContent;

export type UpdateStageResponseContent = typeof UpdateStageResponseContent.Type;

export const StartCompositionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stageArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    idempotencyToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    layout: Schema_optionalKey(optionalRestJsonMember(LayoutConfiguration)),
    destinations: Schema_Array(DestinationConfiguration).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type StartCompositionRequest = typeof StartCompositionRequest.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    state: DestinationState,
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    configuration: DestinationConfiguration,
    detail: Schema_optionalKey(optionalRestJsonMember(DestinationDetail)),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const Composition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    stageArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    state: CompositionState,
    layout: LayoutConfiguration,
    destinations: Schema_Array(Destination).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Composition" }),
);

export type Composition = typeof Composition.Type;

export const GetCompositionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      composition: Schema_optionalKey(optionalRestJsonMember(Composition)),
    }),
);

export type GetCompositionResponseContent =
  typeof GetCompositionResponseContent.Type;

export const StartCompositionResponseContent = GetCompositionResponseContent;

export type StartCompositionResponseContent =
  typeof StartCompositionResponseContent.Type;
