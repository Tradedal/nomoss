// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\\/[a-zA-Z0-9_.-]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

export const JoinStorageSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_String.check(schemaPattern),
  }),
);

export type JoinStorageSessionInput = typeof JoinStorageSessionInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ClientLimitExceededException = AccessDeniedException;

export type ClientLimitExceededException =
  typeof ClientLimitExceededException.Type;

export const InvalidArgumentException = AccessDeniedException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const JoinStorageSessionAsViewerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelArn: Schema_String.check(schemaPattern),
      clientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }),
);

export type JoinStorageSessionAsViewerInput =
  typeof JoinStorageSessionAsViewerInput.Type;
