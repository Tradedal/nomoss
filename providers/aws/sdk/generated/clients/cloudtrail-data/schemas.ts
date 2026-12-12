// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@:\\/-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-_A-Za-z0-9]+$", "u")),
);

export const ChannelInsufficientPermission = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ChannelInsufficientPermission =
  typeof ChannelInsufficientPermission.Type;

export const ChannelNotFound = ChannelInsufficientPermission;

export type ChannelNotFound = typeof ChannelNotFound.Type;

export const ChannelUnsupportedSchema = ChannelInsufficientPermission;

export type ChannelUnsupportedSchema = typeof ChannelUnsupportedSchema.Type;

export const DuplicatedAuditEventId = ChannelInsufficientPermission;

export type DuplicatedAuditEventId = typeof DuplicatedAuditEventId.Type;

export const InvalidChannelARN = ChannelInsufficientPermission;

export type InvalidChannelARN = typeof InvalidChannelARN.Type;

export const UnsupportedOperationException = ChannelInsufficientPermission;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const AuditEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    eventData: Schema_String,
    eventDataChecksum: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "AuditEvent" }),
);

export type AuditEvent = typeof AuditEvent.Type;

export const AuditEventResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    eventID: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "AuditEventResultEntry" }),
);

export type AuditEventResultEntry = typeof AuditEventResultEntry.Type;

export const ResultErrorEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    errorCode: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    errorMessage: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "ResultErrorEntry" }),
);

export type ResultErrorEntry = typeof ResultErrorEntry.Type;

export const PutAuditEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    auditEvents: Schema_Array(AuditEvent).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    channelArn: Schema_String.check(schemaPattern),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(1224),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type PutAuditEventsRequest = typeof PutAuditEventsRequest.Type;

export const PutAuditEventsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      successful: Schema_Array(AuditEventResultEntry).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      failed: Schema_Array(ResultErrorEntry).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    }),
);

export type PutAuditEventsResponseContent =
  typeof PutAuditEventsResponseContent.Type;
