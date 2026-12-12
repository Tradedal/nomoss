// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

export const GetRevocationStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signatureTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    platformId: Schema_String.check(schemaPattern),
    profileVersionArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    jobArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    certificateHashes: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
  }),
);

export type GetRevocationStatusRequest = typeof GetRevocationStatusRequest.Type;

export const GetRevocationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      revokedEntities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
      ),
    }),
  );

export type GetRevocationStatusResponseContent =
  typeof GetRevocationStatusResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServiceErrorException = AccessDeniedException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const TooManyRequestsException = AccessDeniedException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;
