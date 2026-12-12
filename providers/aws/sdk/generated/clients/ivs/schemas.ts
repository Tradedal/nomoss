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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:channel\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:stream-key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\\/[a-zA-Z0-9-]+$$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:playback-restriction-policy\\/[a-zA-Z0-9-]+$$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:ad-configuration\\/[a-zA-Z0-9-]+$$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:failover-slate-configuration\\/[a-zA-Z0-9-]+$$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:ad-configuration\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:failover-slate-configuration\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:playback-key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:playback-restriction-policy\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^st-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=_-]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:[a-z-]\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:mediatailor:[a-z0-9-]+:[0-9]+:playbackConfiguration\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-.]+$", "u")),
);

export const BatchGetChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type BatchGetChannelRequest = typeof BatchGetChannelRequest.Type;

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

export const ServiceUnavailable = AccessDeniedException;

export type ServiceUnavailable = typeof ServiceUnavailable.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const BatchGetStreamKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type BatchGetStreamKeyRequest = typeof BatchGetStreamKeyRequest.Type;

export const PendingVerification = AccessDeniedException;

export type PendingVerification = typeof PendingVerification.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteAdConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    }),
);

export type DeleteAdConfigurationRequest =
  typeof DeleteAdConfigurationRequest.Type;

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteChannelRequest = typeof DeleteChannelRequest.Type;

export const DeleteFailoverSlateConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
    }),
  );

export type DeleteFailoverSlateConfigurationRequest =
  typeof DeleteFailoverSlateConfigurationRequest.Type;

export const DeletePlaybackKeyPairRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
    }),
);

export type DeletePlaybackKeyPairRequest =
  typeof DeletePlaybackKeyPairRequest.Type;

export const DeletePlaybackRestrictionPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
    }),
  );

export type DeletePlaybackRestrictionPolicyRequest =
  typeof DeletePlaybackRestrictionPolicyRequest.Type;

export const DeleteRecordingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
    }),
  );

export type DeleteRecordingConfigurationRequest =
  typeof DeleteRecordingConfigurationRequest.Type;

export const DeleteStreamKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DeleteStreamKeyRequest = typeof DeleteStreamKeyRequest.Type;

export const GetAdConfigurationRequest = DeleteAdConfigurationRequest;

export type GetAdConfigurationRequest = typeof GetAdConfigurationRequest.Type;

export const GetChannelRequest = DeleteChannelRequest;

export type GetChannelRequest = typeof GetChannelRequest.Type;

export const GetFailoverSlateConfigurationRequest =
  DeleteFailoverSlateConfigurationRequest;

export type GetFailoverSlateConfigurationRequest =
  typeof GetFailoverSlateConfigurationRequest.Type;

export const GetPlaybackKeyPairRequest = DeletePlaybackKeyPairRequest;

export type GetPlaybackKeyPairRequest = typeof GetPlaybackKeyPairRequest.Type;

export const GetPlaybackRestrictionPolicyRequest =
  DeletePlaybackRestrictionPolicyRequest;

export type GetPlaybackRestrictionPolicyRequest =
  typeof GetPlaybackRestrictionPolicyRequest.Type;

export const GetRecordingConfigurationRequest =
  DeleteRecordingConfigurationRequest;

export type GetRecordingConfigurationRequest =
  typeof GetRecordingConfigurationRequest.Type;

export const GetStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type GetStreamRequest = typeof GetStreamRequest.Type;

export const ChannelNotBroadcasting = AccessDeniedException;

export type ChannelNotBroadcasting = typeof ChannelNotBroadcasting.Type;

export const GetStreamKeyRequest = DeleteStreamKeyRequest;

export type GetStreamKeyRequest = typeof GetStreamKeyRequest.Type;

export const GetStreamSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    streamId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(26),
          Schema_isMaxCodePoints(26),
          schemaPattern_13,
        ),
      ),
    ),
  }),
);

export type GetStreamSessionRequest = typeof GetStreamSessionRequest.Type;

export const InsertAdBreakRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    durationSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
    adBreakId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    targetStartAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type InsertAdBreakRequest = typeof InsertAdBreakRequest.Type;

export const InsertAdBreakResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      adBreakId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
      targetStartAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type InsertAdBreakResponseContent =
  typeof InsertAdBreakResponseContent.Type;

export const ListAdConfigurationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_15,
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

export type ListAdConfigurationsRequest =
  typeof ListAdConfigurationsRequest.Type;

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterByName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    filterByRecordingConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    filterByPlaybackRestrictionPolicyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    filterByAdConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    filterByFailoverSlateConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_15,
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

export type ListChannelsRequest = typeof ListChannelsRequest.Type;

export const ListFailoverSlateConfigurationsRequest =
  ListAdConfigurationsRequest;

export type ListFailoverSlateConfigurationsRequest =
  typeof ListFailoverSlateConfigurationsRequest.Type;

export const ListPlaybackKeyPairsRequest = ListAdConfigurationsRequest;

export type ListPlaybackKeyPairsRequest =
  typeof ListPlaybackKeyPairsRequest.Type;

export const ListPlaybackRestrictionPoliciesRequest =
  ListAdConfigurationsRequest;

export type ListPlaybackRestrictionPoliciesRequest =
  typeof ListPlaybackRestrictionPoliciesRequest.Type;

export const ListRecordingConfigurationsRequest = ListAdConfigurationsRequest;

export type ListRecordingConfigurationsRequest =
  typeof ListRecordingConfigurationsRequest.Type;

export const ListStreamKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_15,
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

export type ListStreamKeysRequest = typeof ListStreamKeysRequest.Type;

export const ListStreamSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_15,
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

export type ListStreamSessionsRequest = typeof ListStreamSessionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_16,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    metadata: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
    ),
  }),
);

export type PutMetadataRequest = typeof PutMetadataRequest.Type;

export const StartViewerSessionRevocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      channelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      viewerId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(40),
      ),
      viewerSessionVersionsLessThanOrEqualTo: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }),
  );

export type StartViewerSessionRevocationRequest =
  typeof StartViewerSessionRevocationRequest.Type;

export const StopStreamRequest = GetStreamRequest;

export type StopStreamRequest = typeof StopStreamRequest.Type;

export const StreamUnavailable = AccessDeniedException;

export type StreamUnavailable = typeof StreamUnavailable.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_16,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_17,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateFailoverSlateConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      activationThresholdSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            Schema_isLessThanOrEqualTo(5).annotate({
              expected: "a value less than or equal to 5",
            }),
          ),
        ),
      ),
      minSlateDisplaySeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      maxSlateDisplaySeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(180).annotate({
              expected: "a value less than or equal to 180",
            }),
          ),
        ),
      ),
    }),
  );

export type UpdateFailoverSlateConfigurationRequest =
  typeof UpdateFailoverSlateConfigurationRequest.Type;

export const UpdatePlaybackRestrictionPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
      allowedCountries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(2),
              Schema_isMaxCodePoints(2),
            ),
          ),
        ),
      ),
      allowedOrigins: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
      ),
      enableStrictOriginEnforcement: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type UpdatePlaybackRestrictionPolicyRequest =
  typeof UpdatePlaybackRestrictionPolicyRequest.Type;

export const BatchError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_16,
        ),
      ),
    ),
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchError" }),
);

export type BatchError = typeof BatchError.Type;

export const BatchStartViewerSessionRevocationViewerSession =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      channelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      viewerId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(40),
      ),
      viewerSessionVersionsLessThanOrEqualTo: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({
      identifier: "BatchStartViewerSessionRevocationViewerSession",
    }),
  );

export type BatchStartViewerSessionRevocationViewerSession =
  typeof BatchStartViewerSessionRevocationViewerSession.Type;

export const BatchStartViewerSessionRevocationError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      channelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      viewerId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(40),
      ),
      code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchStartViewerSessionRevocationError" }),
  );

export type BatchStartViewerSessionRevocationError =
  typeof BatchStartViewerSessionRevocationError.Type;

export const MediaTailorPlaybackConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      playbackConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_18,
          ),
        ),
      ),
    }).annotate({ identifier: "MediaTailorPlaybackConfiguration" }),
  );

export type MediaTailorPlaybackConfiguration =
  typeof MediaTailorPlaybackConfiguration.Type;

export const PostRollConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    durationSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
    enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "PostRollConfiguration" }),
);

export type PostRollConfiguration = typeof PostRollConfiguration.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_19,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_17,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const ChannelLatencyMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelLatencyMode" }),
);

export type ChannelLatencyMode = typeof ChannelLatencyMode.Type;

export const ChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelType" }),
);

export type ChannelType = typeof ChannelType.Type;

export const TranscodePreset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscodePreset" }),
);

export type TranscodePreset = typeof TranscodePreset.Type;

export const ContainerFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerFormat" }),
);

export type ContainerFormat = typeof ContainerFormat.Type;

export const StreamSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(26),
          Schema_isMaxCodePoints(26),
          schemaPattern_13,
        ),
      ),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    hasErrorEvent: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "StreamSessionSummary" }),
);

export type StreamSessionSummary = typeof StreamSessionSummary.Type;

export const Srt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    passphrase: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Srt" }),
);

export type Srt = typeof Srt.Type;

export const MultitrackPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MultitrackPolicy" }),
);

export type MultitrackPolicy = typeof MultitrackPolicy.Type;

export const MultitrackMaximumResolution = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MultitrackMaximumResolution" }),
);

export type MultitrackMaximumResolution =
  typeof MultitrackMaximumResolution.Type;

export const FailoverSlateConfigurationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "FailoverSlateConfigurationState" }),
);

export type FailoverSlateConfigurationState =
  typeof FailoverSlateConfigurationState.Type;

export const S3DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_20,
    ),
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = typeof S3DestinationConfiguration.Type;

export const RecordingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordingMode" }),
);

export type RecordingMode = typeof RecordingMode.Type;

export const ThumbnailConfigurationResolution =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ThumbnailConfigurationResolution" }),
  );

export type ThumbnailConfigurationResolution =
  typeof ThumbnailConfigurationResolution.Type;

export const ThumbnailConfigurationStorage = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ThumbnailConfigurationStorage" }),
);

export type ThumbnailConfigurationStorage =
  typeof ThumbnailConfigurationStorage.Type;

export const RenditionConfigurationRenditionSelection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RenditionConfigurationRenditionSelection",
    }),
  );

export type RenditionConfigurationRenditionSelection =
  typeof RenditionConfigurationRenditionSelection.Type;

export const RenditionConfigurationRendition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RenditionConfigurationRendition" }),
);

export type RenditionConfigurationRendition =
  typeof RenditionConfigurationRendition.Type;

export const RecordingConfigurationState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RecordingConfigurationState" }),
);

export type RecordingConfigurationState =
  typeof RecordingConfigurationState.Type;

export const StreamState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamState" }),
);

export type StreamState = typeof StreamState.Type;

export const StreamHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamHealth" }),
);

export type StreamHealth = typeof StreamHealth.Type;

export const StreamEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    eventTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StreamEvent" }),
);

export type StreamEvent = typeof StreamEvent.Type;

export const VideoConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    avcProfile: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    avcLevel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codec: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    encoder: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    targetBitrate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    targetFramerate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    videoHeight: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    videoWidth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    level: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    track: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    profile: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VideoConfiguration" }),
);

export type VideoConfiguration = typeof VideoConfiguration.Type;

export const AudioConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codec: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    targetBitrate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    sampleRate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    channels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    track: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AudioConfiguration" }),
);

export type AudioConfiguration = typeof AudioConfiguration.Type;

export const BatchStartViewerSessionRevocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      viewerSessions: Schema_Array(
        BatchStartViewerSessionRevocationViewerSession,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
    }),
  );

export type BatchStartViewerSessionRevocationRequest =
  typeof BatchStartViewerSessionRevocationRequest.Type;

export const BatchStartViewerSessionRevocationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BatchStartViewerSessionRevocationError),
        ),
      ),
    }),
  );

export type BatchStartViewerSessionRevocationResponseContent =
  typeof BatchStartViewerSessionRevocationResponseContent.Type;

export const UpdateAdConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      mediaTailorPlaybackConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MediaTailorPlaybackConfiguration).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      postRollConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PostRollConfiguration),
      ),
    }),
);

export type UpdateAdConfigurationRequest =
  typeof UpdateAdConfigurationRequest.Type;

export const CreateAdConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      mediaTailorPlaybackConfigurations: Schema_Array(
        MediaTailorPlaybackConfiguration,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(3)),
      postRollConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PostRollConfiguration),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateAdConfigurationRequest =
  typeof CreateAdConfigurationRequest.Type;

export const CreateFailoverSlateConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      activationThresholdSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            Schema_isLessThanOrEqualTo(5).annotate({
              expected: "a value less than or equal to 5",
            }),
          ),
        ),
      ),
      minSlateDisplaySeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      maxSlateDisplaySeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(180).annotate({
              expected: "a value less than or equal to 180",
            }),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateFailoverSlateConfigurationRequest =
  typeof CreateFailoverSlateConfigurationRequest.Type;

export const CreatePlaybackRestrictionPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowedCountries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(2),
              Schema_isMaxCodePoints(2),
            ),
          ),
        ),
      ),
      allowedOrigins: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
      ),
      enableStrictOriginEnforcement: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreatePlaybackRestrictionPolicyRequest =
  typeof CreatePlaybackRestrictionPolicyRequest.Type;

export const CreateStreamKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateStreamKeyRequest = typeof CreateStreamKeyRequest.Type;

export const ImportPlaybackKeyPairRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      publicKeyMaterial: Schema_String,
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type ImportPlaybackKeyPairRequest =
  typeof ImportPlaybackKeyPairRequest.Type;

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
      schemaPattern_16,
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const StreamKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    value: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    channelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "StreamKey" }),
);

export type StreamKey = typeof StreamKey.Type;

export const AdConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    mediaTailorPlaybackConfigurations: Schema_Array(
      MediaTailorPlaybackConfiguration,
    ).check(Schema_isMinLength(1), Schema_isMaxLength(3)),
    postRollConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PostRollConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "AdConfiguration" }),
);

export type AdConfiguration = typeof AdConfiguration.Type;

export const PlaybackRestrictionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_11,
    ),
    allowedCountries: Schema_Array(
      Schema_String.check(Schema_isMinCodePoints(2), Schema_isMaxCodePoints(2)),
    ),
    allowedOrigins: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
      ),
    ),
    enableStrictOriginEnforcement: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PlaybackRestrictionPolicy" }),
);

export type PlaybackRestrictionPolicy = typeof PlaybackRestrictionPolicy.Type;

export const PlaybackKeyPair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_10,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    fingerprint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PlaybackKeyPair" }),
);

export type PlaybackKeyPair = typeof PlaybackKeyPair.Type;

export const AdConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    mediaTailorPlaybackConfigurations: Schema_Array(
      MediaTailorPlaybackConfiguration,
    ).check(Schema_isMinLength(1), Schema_isMaxLength(3)),
    postRollConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PostRollConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "AdConfigurationSummary" }),
);

export type AdConfigurationSummary = typeof AdConfigurationSummary.Type;

export const PlaybackKeyPairSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_10,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PlaybackKeyPairSummary" }),
);

export type PlaybackKeyPairSummary = typeof PlaybackKeyPairSummary.Type;

export const PlaybackRestrictionPolicySummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
      allowedCountries: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(2),
        ),
      ),
      allowedOrigins: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
      enableStrictOriginEnforcement: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "PlaybackRestrictionPolicySummary" }),
  );

export type PlaybackRestrictionPolicySummary =
  typeof PlaybackRestrictionPolicySummary.Type;

export const StreamKeySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    channelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "StreamKeySummary" }),
);

export type StreamKeySummary = typeof StreamKeySummary.Type;

export const ChannelSummary = /* @__PURE__ */ initializeSchema(() =>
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
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    latencyMode: Schema_optionalKey(optionalRestJsonMember(ChannelLatencyMode)),
    authorized: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    recordingConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    insecureIngest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    preset: Schema_optionalKey(optionalRestJsonMember(TranscodePreset)),
    playbackRestrictionPolicyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    adConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    failoverSlateConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelSummary" }),
);

export type ChannelSummary = typeof ChannelSummary.Type;

export const ListStreamSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      streamSessions: Schema_Array(StreamSessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListStreamSessionsResponseContent =
  typeof ListStreamSessionsResponseContent.Type;

export const MultitrackInputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      policy: Schema_optionalKey(optionalRestJsonMember(MultitrackPolicy)),
      maximumResolution: Schema_optionalKey(
        optionalRestJsonMember(MultitrackMaximumResolution),
      ),
    }).annotate({ identifier: "MultitrackInputConfiguration" }),
);

export type MultitrackInputConfiguration =
  typeof MultitrackInputConfiguration.Type;

export const FailoverSlateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_9,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    activationThresholdSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    minSlateDisplaySeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    maxSlateDisplaySeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    state: FailoverSlateConfigurationState,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "FailoverSlateConfiguration" }),
);

export type FailoverSlateConfiguration = typeof FailoverSlateConfiguration.Type;

export const FailoverSlateConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      activationThresholdSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            Schema_isLessThanOrEqualTo(5).annotate({
              expected: "a value less than or equal to 5",
            }),
          ),
        ),
      ),
      minSlateDisplaySeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      maxSlateDisplaySeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(180).annotate({
              expected: "a value less than or equal to 180",
            }),
          ),
        ),
      ),
      state: FailoverSlateConfigurationState,
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "FailoverSlateConfigurationSummary" }),
  );

export type FailoverSlateConfigurationSummary =
  typeof FailoverSlateConfigurationSummary.Type;

export const DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: Schema_optionalKey(optionalRestJsonMember(S3DestinationConfiguration)),
  }).annotate({ identifier: "DestinationConfiguration" }),
);

export type DestinationConfiguration = typeof DestinationConfiguration.Type;

export const ThumbnailConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recordingMode: Schema_optionalKey(optionalRestJsonMember(RecordingMode)),
    targetIntervalSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    resolution: Schema_optionalKey(
      optionalRestJsonMember(ThumbnailConfigurationResolution),
    ),
    storage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThumbnailConfigurationStorage)),
    ),
  }).annotate({ identifier: "ThumbnailConfiguration" }),
);

export type ThumbnailConfiguration = typeof ThumbnailConfiguration.Type;

export const RenditionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    renditionSelection: Schema_optionalKey(
      optionalRestJsonMember(RenditionConfigurationRenditionSelection),
    ),
    renditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RenditionConfigurationRendition)),
    ),
  }).annotate({ identifier: "RenditionConfiguration" }),
);

export type RenditionConfiguration = typeof RenditionConfiguration.Type;

export const Stream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    streamId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(26),
          Schema_isMaxCodePoints(26),
          schemaPattern_13,
        ),
      ),
    ),
    playbackUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(StreamState)),
    health: Schema_optionalKey(optionalRestJsonMember(StreamHealth)),
    viewerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Stream" }),
);

export type Stream = typeof Stream.Type;

export const StreamFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    health: Schema_optionalKey(optionalRestJsonMember(StreamHealth)),
  }).annotate({ identifier: "StreamFilters" }),
);

export type StreamFilters = typeof StreamFilters.Type;

export const StreamSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    streamId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(26),
          Schema_isMaxCodePoints(26),
          schemaPattern_13,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(StreamState)),
    health: Schema_optionalKey(optionalRestJsonMember(StreamHealth)),
    viewerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "StreamSummary" }),
);

export type StreamSummary = typeof StreamSummary.Type;

export const IngestConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    video: Schema_optionalKey(optionalRestJsonMember(VideoConfiguration)),
    audio: Schema_optionalKey(optionalRestJsonMember(AudioConfiguration)),
  }).annotate({ identifier: "IngestConfiguration" }),
);

export type IngestConfiguration = typeof IngestConfiguration.Type;

export const IngestConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    videoConfigurations: Schema_Array(VideoConfiguration),
    audioConfigurations: Schema_Array(AudioConfiguration),
  }).annotate({ identifier: "IngestConfigurations" }),
);

export type IngestConfigurations = typeof IngestConfigurations.Type;

export const BatchGetStreamKeyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      streamKeys: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StreamKey)),
      ),
      errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchError)),
      ),
    }),
  );

export type BatchGetStreamKeyResponseContent =
  typeof BatchGetStreamKeyResponseContent.Type;

export const CreateStreamKeyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      streamKey: Schema_optionalKey(optionalRestJsonMember(StreamKey)),
    }),
);

export type CreateStreamKeyResponseContent =
  typeof CreateStreamKeyResponseContent.Type;

export const GetStreamKeyResponseContent = CreateStreamKeyResponseContent;

export type GetStreamKeyResponseContent =
  typeof GetStreamKeyResponseContent.Type;

export const CreateAdConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adConfiguration: AdConfiguration,
    }),
  );

export type CreateAdConfigurationResponseContent =
  typeof CreateAdConfigurationResponseContent.Type;

export const GetAdConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AdConfiguration),
      ),
    }),
  );

export type GetAdConfigurationResponseContent =
  typeof GetAdConfigurationResponseContent.Type;

export const UpdateAdConfigurationResponseContent =
  CreateAdConfigurationResponseContent;

export type UpdateAdConfigurationResponseContent =
  typeof UpdateAdConfigurationResponseContent.Type;

export const CreatePlaybackRestrictionPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      playbackRestrictionPolicy: Schema_optionalKey(
        optionalRestJsonMember(PlaybackRestrictionPolicy),
      ),
    }),
  );

export type CreatePlaybackRestrictionPolicyResponseContent =
  typeof CreatePlaybackRestrictionPolicyResponseContent.Type;

export const GetPlaybackRestrictionPolicyResponseContent =
  CreatePlaybackRestrictionPolicyResponseContent;

export type GetPlaybackRestrictionPolicyResponseContent =
  typeof GetPlaybackRestrictionPolicyResponseContent.Type;

export const UpdatePlaybackRestrictionPolicyResponseContent =
  CreatePlaybackRestrictionPolicyResponseContent;

export type UpdatePlaybackRestrictionPolicyResponseContent =
  typeof UpdatePlaybackRestrictionPolicyResponseContent.Type;

export const GetPlaybackKeyPairResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      keyPair: Schema_optionalKey(optionalRestJsonMember(PlaybackKeyPair)),
    }),
  );

export type GetPlaybackKeyPairResponseContent =
  typeof GetPlaybackKeyPairResponseContent.Type;

export const ImportPlaybackKeyPairResponseContent =
  GetPlaybackKeyPairResponseContent;

export type ImportPlaybackKeyPairResponseContent =
  typeof ImportPlaybackKeyPairResponseContent.Type;

export const ListAdConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adConfigurations: Schema_Array(AdConfigurationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListAdConfigurationsResponseContent =
  typeof ListAdConfigurationsResponseContent.Type;

export const ListPlaybackKeyPairsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      keyPairs: Schema_Array(PlaybackKeyPairSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListPlaybackKeyPairsResponseContent =
  typeof ListPlaybackKeyPairsResponseContent.Type;

export const ListPlaybackRestrictionPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      playbackRestrictionPolicies: Schema_Array(
        PlaybackRestrictionPolicySummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListPlaybackRestrictionPoliciesResponseContent =
  typeof ListPlaybackRestrictionPoliciesResponseContent.Type;

export const ListStreamKeysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      streamKeys: Schema_Array(StreamKeySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
);

export type ListStreamKeysResponseContent =
  typeof ListStreamKeysResponseContent.Type;

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channels: Schema_Array(ChannelSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
);

export type ListChannelsResponseContent =
  typeof ListChannelsResponseContent.Type;

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    latencyMode: Schema_optionalKey(optionalRestJsonMember(ChannelLatencyMode)),
    type: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    authorized: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    recordingConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    insecureIngest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    preset: Schema_optionalKey(optionalRestJsonMember(TranscodePreset)),
    playbackRestrictionPolicyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    multitrackInputConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MultitrackInputConfiguration),
    ),
    containerFormat: Schema_optionalKey(
      optionalRestJsonMember(ContainerFormat),
    ),
    adConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    failoverSlateConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type CreateChannelRequest = typeof CreateChannelRequest.Type;

export const UpdateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    latencyMode: Schema_optionalKey(optionalRestJsonMember(ChannelLatencyMode)),
    type: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    authorized: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    recordingConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    insecureIngest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    preset: Schema_optionalKey(optionalRestJsonMember(TranscodePreset)),
    playbackRestrictionPolicyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    multitrackInputConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MultitrackInputConfiguration),
    ),
    containerFormat: Schema_optionalKey(
      optionalRestJsonMember(ContainerFormat),
    ),
    adConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    failoverSlateConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type UpdateChannelRequest = typeof UpdateChannelRequest.Type;

export const Channel = /* @__PURE__ */ initializeSchema(() =>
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
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    latencyMode: Schema_optionalKey(optionalRestJsonMember(ChannelLatencyMode)),
    type: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    recordingConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    ingestEndpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    playbackUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    authorized: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    insecureIngest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    preset: Schema_optionalKey(optionalRestJsonMember(TranscodePreset)),
    srt: Schema_optionalKey(optionalRestJsonMember(Srt)),
    playbackRestrictionPolicyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    multitrackInputConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MultitrackInputConfiguration),
    ),
    containerFormat: Schema_optionalKey(
      optionalRestJsonMember(ContainerFormat),
    ),
    adConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    failoverSlateConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "Channel" }),
);

export type Channel = typeof Channel.Type;

export const CreateFailoverSlateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      failoverSlateConfiguration: FailoverSlateConfiguration,
    }),
  );

export type CreateFailoverSlateConfigurationResponseContent =
  typeof CreateFailoverSlateConfigurationResponseContent.Type;

export const GetFailoverSlateConfigurationResponseContent =
  CreateFailoverSlateConfigurationResponseContent;

export type GetFailoverSlateConfigurationResponseContent =
  typeof GetFailoverSlateConfigurationResponseContent.Type;

export const UpdateFailoverSlateConfigurationResponseContent =
  CreateFailoverSlateConfigurationResponseContent;

export type UpdateFailoverSlateConfigurationResponseContent =
  typeof UpdateFailoverSlateConfigurationResponseContent.Type;

export const ListFailoverSlateConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      failoverSlateConfigurations: Schema_Array(
        FailoverSlateConfigurationSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListFailoverSlateConfigurationsResponseContent =
  typeof ListFailoverSlateConfigurationsResponseContent.Type;

export const RecordingConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      destinationConfiguration: DestinationConfiguration,
      state: RecordingConfigurationState,
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "RecordingConfigurationSummary" }),
);

export type RecordingConfigurationSummary =
  typeof RecordingConfigurationSummary.Type;

export const CreateRecordingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      destinationConfiguration: DestinationConfiguration,
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
      thumbnailConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ThumbnailConfiguration),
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
      renditionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RenditionConfiguration),
      ),
    }),
  );

export type CreateRecordingConfigurationRequest =
  typeof CreateRecordingConfigurationRequest.Type;

export const RecordingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    destinationConfiguration: DestinationConfiguration,
    state: RecordingConfigurationState,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    thumbnailConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ThumbnailConfiguration),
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
    renditionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RenditionConfiguration),
    ),
  }).annotate({ identifier: "RecordingConfiguration" }),
);

export type RecordingConfiguration = typeof RecordingConfiguration.Type;

export const GetStreamResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stream: Schema_optionalKey(optionalRestJsonMember(Stream)),
  }),
);

export type GetStreamResponseContent = typeof GetStreamResponseContent.Type;

export const ListStreamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterBy: Schema_optionalKey(optionalRestJsonMember(StreamFilters)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_15,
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

export type ListStreamsRequest = typeof ListStreamsRequest.Type;

export const ListStreamsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streams: Schema_Array(StreamSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
  }),
);

export type ListStreamsResponseContent = typeof ListStreamsResponseContent.Type;

export const BatchGetChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Channel)),
      ),
      errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchError)),
      ),
    }),
);

export type BatchGetChannelResponseContent =
  typeof BatchGetChannelResponseContent.Type;

export const CreateChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channel: Schema_optionalKey(optionalRestJsonMember(Channel)),
      streamKey: Schema_optionalKey(optionalRestJsonMember(StreamKey)),
    }),
);

export type CreateChannelResponseContent =
  typeof CreateChannelResponseContent.Type;

export const GetChannelResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channel: Schema_optionalKey(optionalRestJsonMember(Channel)),
  }),
);

export type GetChannelResponseContent = typeof GetChannelResponseContent.Type;

export const UpdateChannelResponseContent = GetChannelResponseContent;

export type UpdateChannelResponseContent =
  typeof UpdateChannelResponseContent.Type;

export const ListRecordingConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recordingConfigurations: Schema_Array(RecordingConfigurationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListRecordingConfigurationsResponseContent =
  typeof ListRecordingConfigurationsResponseContent.Type;

export const CreateRecordingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recordingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RecordingConfiguration),
      ),
    }),
  );

export type CreateRecordingConfigurationResponseContent =
  typeof CreateRecordingConfigurationResponseContent.Type;

export const GetRecordingConfigurationResponseContent =
  CreateRecordingConfigurationResponseContent;

export type GetRecordingConfigurationResponseContent =
  typeof GetRecordingConfigurationResponseContent.Type;

export const StreamSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(26),
          Schema_isMaxCodePoints(26),
          schemaPattern_13,
        ),
      ),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    channel: Schema_optionalKey(optionalRestJsonMember(Channel)),
    ingestConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IngestConfiguration),
    ),
    ingestConfigurations: Schema_optionalKey(
      optionalRestJsonMember(IngestConfigurations),
    ),
    recordingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RecordingConfiguration),
    ),
    truncatedEvents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StreamEvent).check(Schema_isMaxLength(500)),
      ),
    ),
    failoverSlateConfiguration: Schema_optionalKey(
      optionalRestJsonMember(FailoverSlateConfiguration),
    ),
  }).annotate({ identifier: "StreamSession" }),
);

export type StreamSession = typeof StreamSession.Type;

export const GetStreamSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      streamSession: Schema_optionalKey(optionalRestJsonMember(StreamSession)),
    }),
);

export type GetStreamSessionResponseContent =
  typeof GetStreamSessionResponseContent.Type;
