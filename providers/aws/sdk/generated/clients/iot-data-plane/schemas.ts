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
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^$]", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[$a-zA-Z0-9:_-]+$", "u")),
);

export const DeleteConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    cleanSession: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    preventWillMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const ForbiddenException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalFailureException = ForbiddenException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const InvalidRequestException = ForbiddenException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = ForbiddenException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = ForbiddenException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeleteThingShadowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    shadowName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type DeleteThingShadowRequest = typeof DeleteThingShadowRequest.Type;

export const DeleteThingShadowResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    payload: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type DeleteThingShadowResponse = typeof DeleteThingShadowResponse.Type;

export const MethodNotAllowedException = ForbiddenException;

export type MethodNotAllowedException = typeof MethodNotAllowedException.Type;

export const ServiceUnavailableException = ForbiddenException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const UnauthorizedException = ForbiddenException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const UnsupportedDocumentEncodingException = ForbiddenException;

export type UnsupportedDocumentEncodingException =
  typeof UnsupportedDocumentEncodingException.Type;

export const GetConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    includeSocketInformation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type GetConnectionRequest = typeof GetConnectionRequest.Type;

export const GetConnectionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connected: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      cleanSession: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      sourceIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sourcePort: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      targetIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      targetPort: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      keepAliveDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      connectedSince: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      disconnectedSince: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      disconnectReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      sessionExpiry: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      vpcEndpointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetConnectionResponseContent =
  typeof GetConnectionResponseContent.Type;

export const GetRetainedMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topic: Schema_String,
  }),
);

export type GetRetainedMessageRequest = typeof GetRetainedMessageRequest.Type;

export const GetRetainedMessageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      topic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      payload: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      qos: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      lastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      userProperties: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetRetainedMessageResponseContent =
  typeof GetRetainedMessageResponseContent.Type;

export const GetThingShadowRequest = DeleteThingShadowRequest;

export type GetThingShadowRequest = typeof GetThingShadowRequest.Type;

export const GetThingShadowResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    payload: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type GetThingShadowResponse = typeof GetThingShadowResponse.Type;

export const ListNamedShadowsForThingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      pageSize: Schema_optionalKey(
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

export type ListNamedShadowsForThingRequest =
  typeof ListNamedShadowsForThingRequest.Type;

export const ListNamedShadowsForThingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      timestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type ListNamedShadowsForThingResponseContent =
  typeof ListNamedShadowsForThingResponseContent.Type;

export const ListRetainedMessagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
    }),
);

export type ListRetainedMessagesRequest =
  typeof ListRetainedMessagesRequest.Type;

export const ListSubscriptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
  }),
);

export type ListSubscriptionsRequest = typeof ListSubscriptionsRequest.Type;

export const SendDirectMessageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      traceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SendDirectMessageResponseContent =
  typeof SendDirectMessageResponseContent.Type;

export const GatewayTimeoutException = ForbiddenException;

export type GatewayTimeoutException = typeof GatewayTimeoutException.Type;

export const RequestEntityTooLargeException = ForbiddenException;

export type RequestEntityTooLargeException =
  typeof RequestEntityTooLargeException.Type;

export const UpdateThingShadowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    shadowName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    payload: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type UpdateThingShadowRequest = typeof UpdateThingShadowRequest.Type;

export const UpdateThingShadowResponse = GetThingShadowResponse;

export type UpdateThingShadowResponse = typeof UpdateThingShadowResponse.Type;

export const ConflictException = ForbiddenException;

export type ConflictException = typeof ConflictException.Type;

export const RetainedMessageSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    payloadSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    qos: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    lastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RetainedMessageSummary" }),
);

export type RetainedMessageSummary = typeof RetainedMessageSummary.Type;

export const SubscriptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topicFilter: Schema_String,
    qos: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "SubscriptionSummary" }),
);

export type SubscriptionSummary = typeof SubscriptionSummary.Type;

export const PayloadFormatIndicator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PayloadFormatIndicator" }),
);

export type PayloadFormatIndicator = typeof PayloadFormatIndicator.Type;

export const ListRetainedMessagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      retainedTopics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RetainedMessageSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRetainedMessagesResponseContent =
  typeof ListRetainedMessagesResponseContent.Type;

export const ListSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SubscriptionSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSubscriptionsResponseContent =
  typeof ListSubscriptionsResponseContent.Type;

export const PublishRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topic: Schema_String,
    qos: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    retain: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    payload: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    userProperties: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    payloadFormatIndicator: Schema_optionalKey(
      optionalRestJsonMember(PayloadFormatIndicator),
    ),
    contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    responseTopic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    correlationData: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    messageExpiry: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type PublishRequest = typeof PublishRequest.Type;

export const SendDirectMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    topic: Schema_String,
    contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    responseTopic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    confirmation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    timeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    payload: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    userProperties: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    payloadFormatIndicator: Schema_optionalKey(
      optionalRestJsonMember(PayloadFormatIndicator),
    ),
    correlationData: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SendDirectMessageRequest = typeof SendDirectMessageRequest.Type;
