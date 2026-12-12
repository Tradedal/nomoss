// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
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
    new globalThis.RegExp("^arn:([a-z\\d-]+):personalize:.*:.*:.+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\x20-\\x7E]*[\\x21-\\x7E]+[\\x20-\\x7E]*$", "u"),
  ),
);

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const ResourceInUseException = InvalidInputException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ResourceNotFoundException = InvalidInputException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ActionInteraction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    recommendationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(40)),
      ),
    ),
    impression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
      ),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ActionInteraction" }),
);

export type ActionInteraction = typeof ActionInteraction.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32000),
        ),
      ),
    ),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const Item = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32000),
        ),
      ),
    ),
  }).annotate({ identifier: "Item" }),
);

export type Item = typeof Item.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(24000),
        ),
      ),
    ),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const MetricAttribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventAttributionSource: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "MetricAttribution" }),
);

export type MetricAttribution = typeof MetricAttribution.Type;

export const PutActionInteractionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trackingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      actionInteractions: Schema_Array(ActionInteraction).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
);

export type PutActionInteractionsRequest =
  typeof PutActionInteractionsRequest.Type;

export const PutActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    actions: Schema_Array(Action).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type PutActionsRequest = typeof PutActionsRequest.Type;

export const PutItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    items: Schema_Array(Item).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type PutItemsRequest = typeof PutItemsRequest.Type;

export const PutUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    users: Schema_Array(User).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type PutUsersRequest = typeof PutUsersRequest.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    eventType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    eventValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    itemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    sentAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    recommendationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(40)),
      ),
    ),
    impression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
      ),
    ),
    metricAttribution: Schema_optionalKey(
      optionalRestJsonMember(MetricAttribution),
    ),
  }).annotate({ identifier: "Event", format: "password" }),
);

export type Event = typeof Event.Type;

export const PutEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trackingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    eventList: Schema_Array(Event).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type PutEventsRequest = typeof PutEventsRequest.Type;
