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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-+=:]{1,128}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_=-]{1,4096}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\p{C}]{1,2048}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const LimitExceededException = ResourceNotFoundException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const TunnelId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "TunnelId" })),
);

export type TunnelId = typeof TunnelId.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const ThingName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "ThingName" }),
  ),
);

export type ThingName = typeof ThingName.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "NextToken" })),
);

export type NextToken = typeof NextToken.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "Description" })),
);

export type Description = typeof Description.Type;

export const TimeoutConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxLifetimeTimeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(720).annotate({
          expected: "a value less than or equal to 720",
        }),
      ),
    ),
  }).annotate({ identifier: "TimeoutConfig" }),
);

export type TimeoutConfig = typeof TimeoutConfig.Type;

export const TunnelArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600).annotate({ identifier: "TunnelArn" }),
  ),
);

export type TunnelArn = typeof TunnelArn.Type;

export const ClientMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SOURCE"),
    Schema_Literal("DESTINATION"),
    Schema_Literal("ALL"),
  ]).annotate({ identifier: "ClientMode" }),
);

export type ClientMode = typeof ClientMode.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TunnelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OPEN"), Schema_Literal("CLOSED")]).annotate({
    identifier: "TunnelStatus",
  }),
);

export type TunnelStatus = typeof TunnelStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "Service" }),
  ),
);

export type Service = typeof Service.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONNECTED"),
    Schema_Literal("DISCONNECTED"),
  ]).annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = typeof ConnectionStatus.Type;

export const CloseTunnelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tunnelId: TunnelId,
    delete: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CloseTunnelRequest = typeof CloseTunnelRequest.Type;

export const DescribeTunnelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tunnelId: TunnelId,
  }),
);

export type DescribeTunnelRequest = typeof DescribeTunnelRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTunnelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_optionalKey(ThingName),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTunnelsRequest = typeof ListTunnelsRequest.Type;

export const OpenTunnelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tunnelId: Schema_optionalKey(TunnelId),
    tunnelArn: Schema_optionalKey(TunnelArn),
    sourceAccessToken: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    destinationAccessToken: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
  }),
);

export type OpenTunnelResponse = typeof OpenTunnelResponse.Type;

export const RotateTunnelAccessTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tunnelArn: Schema_optionalKey(TunnelArn),
      sourceAccessToken: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      destinationAccessToken: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
    }),
);

export type RotateTunnelAccessTokenResponse =
  typeof RotateTunnelAccessTokenResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: AmazonResourceName,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TunnelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tunnelId: Schema_optionalKey(TunnelId),
    tunnelArn: Schema_optionalKey(TunnelArn),
    status: Schema_optionalKey(TunnelStatus),
    description: Schema_optionalKey(Description),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TunnelSummary" }),
);

export type TunnelSummary = typeof TunnelSummary.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_optionalKey(ThingName),
    services: Schema_Array(Service).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "DestinationConfig" }),
);

export type DestinationConfig = typeof DestinationConfig.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(ConnectionStatus),
    lastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = typeof ConnectionState.Type;

export const ListTunnelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tunnelSummaries: Schema_optionalKey(Schema_Array(TunnelSummary)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTunnelsResponse = typeof ListTunnelsResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: AmazonResourceName,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const OpenTunnelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(Description),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    destinationConfig: Schema_optionalKey(DestinationConfig),
    timeoutConfig: Schema_optionalKey(TimeoutConfig),
  }),
);

export type OpenTunnelRequest = typeof OpenTunnelRequest.Type;

export const RotateTunnelAccessTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tunnelId: TunnelId,
      clientMode: ClientMode,
      destinationConfig: Schema_optionalKey(DestinationConfig),
    }),
);

export type RotateTunnelAccessTokenRequest =
  typeof RotateTunnelAccessTokenRequest.Type;

export const Tunnel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tunnelId: Schema_optionalKey(TunnelId),
    tunnelArn: Schema_optionalKey(TunnelArn),
    status: Schema_optionalKey(TunnelStatus),
    sourceConnectionState: Schema_optionalKey(ConnectionState),
    destinationConnectionState: Schema_optionalKey(ConnectionState),
    description: Schema_optionalKey(Description),
    destinationConfig: Schema_optionalKey(DestinationConfig),
    timeoutConfig: Schema_optionalKey(TimeoutConfig),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Tunnel" }),
);

export type Tunnel = typeof Tunnel.Type;

export const DescribeTunnelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tunnel: Schema_optionalKey(Tunnel),
  }),
);

export type DescribeTunnelResponse = typeof DescribeTunnelResponse.Type;
