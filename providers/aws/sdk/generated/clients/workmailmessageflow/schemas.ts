// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9\\-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9\\-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-/]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

export const GetRawMessageContentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      messageId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(120),
        schemaPattern,
      ),
    }),
);

export type GetRawMessageContentRequest =
  typeof GetRawMessageContentRequest.Type;

export const GetRawMessageContentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      messageContent: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    }),
);

export type GetRawMessageContentResponse =
  typeof GetRawMessageContentResponse.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InvalidContentLocation = ResourceNotFoundException;

export type InvalidContentLocation = typeof InvalidContentLocation.Type;

export const MessageFrozen = ResourceNotFoundException;

export type MessageFrozen = typeof MessageFrozen.Type;

export const MessageRejected = ResourceNotFoundException;

export type MessageRejected = typeof MessageRejected.Type;

export const S3Reference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_2,
    ),
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    objectVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "S3Reference" }),
);

export type S3Reference = typeof S3Reference.Type;

export const RawMessageContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Reference: S3Reference,
  }).annotate({ identifier: "RawMessageContent" }),
);

export type RawMessageContent = typeof RawMessageContent.Type;

export const PutRawMessageContentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      messageId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(120),
        schemaPattern,
      ),
      content: RawMessageContent,
    }),
);

export type PutRawMessageContentRequest =
  typeof PutRawMessageContentRequest.Type;
