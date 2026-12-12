// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Json as Schema_Json,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const DeleteConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionId: Schema_String,
  }),
);

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const ForbiddenException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type ForbiddenException = typeof ForbiddenException.Type;

export const GoneException = ForbiddenException;

export type GoneException = typeof GoneException.Type;

export const LimitExceededException = ForbiddenException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const GetConnectionRequest = DeleteConnectionRequest;

export type GetConnectionRequest = typeof GetConnectionRequest.Type;

export const PostToConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ConnectionId: Schema_String,
  }),
);

export type PostToConnectionRequest = typeof PostToConnectionRequest.Type;

export const PayloadTooLargeException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type PayloadTooLargeException = typeof PayloadTooLargeException.Type;

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceIp: Schema_String,
    userAgent: Schema_String,
  }).annotate({ identifier: "Identity" }),
);

export type Identity = typeof Identity.Type;

export const GetConnectionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      identity: Schema_optionalKey(optionalRestJsonMember(Identity)),
      lastActiveAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetConnectionResponseContent =
  typeof GetConnectionResponseContent.Type;
