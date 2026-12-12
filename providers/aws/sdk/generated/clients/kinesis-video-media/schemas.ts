// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isFinite as Schema_isFinite,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\\/[a-zA-Z0-9_.-]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\.\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

export const GetMediaOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Payload: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type GetMediaOutput = typeof GetMediaOutput.Type;

export const ClientLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ClientLimitExceededException =
  typeof ClientLimitExceededException.Type;

export const ConnectionLimitExceededException = ClientLimitExceededException;

export type ConnectionLimitExceededException =
  typeof ConnectionLimitExceededException.Type;

export const InvalidArgumentException = ClientLimitExceededException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const InvalidEndpointException = ClientLimitExceededException;

export type InvalidEndpointException = typeof InvalidEndpointException.Type;

export const NotAuthorizedException = ClientLimitExceededException;

export type NotAuthorizedException = typeof NotAuthorizedException.Type;

export const ResourceNotFoundException = ClientLimitExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const StartSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StartSelectorType" }),
);

export type StartSelectorType = typeof StartSelectorType.Type;

export const StartSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartSelectorType: StartSelectorType,
    AfterFragmentNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    StartTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContinuationToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "StartSelector" }),
);

export type StartSelector = typeof StartSelector.Type;

export const GetMediaInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    StartSelector: StartSelector,
  }),
);

export type GetMediaInput = typeof GetMediaInput.Type;
