// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isMaxCodePoints,
  isMinLength,
  isPattern,
  optionalKey,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

export const InvokeGlobalInferenceGatewayInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      Accept: optionalKey(optionalRestJsonMember(Schema_String)),
      ContentType: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      CustomerIdentityToken: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    }),
  );

export type InvokeGlobalInferenceGatewayInput =
  typeof InvokeGlobalInferenceGatewayInput.Type;

export const InvokeGlobalInferenceGatewayOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Body: optionalKey(Schema_Uint8Array.annotate({ expected: "Uint8Array" })),
    }),
  );

export type InvokeGlobalInferenceGatewayOutput =
  typeof InvokeGlobalInferenceGatewayOutput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadGatewayException = AccessDeniedException;

export type BadGatewayException = typeof BadGatewayException.Type;

export const GatewayTimeoutException = AccessDeniedException;

export type GatewayTimeoutException = typeof GatewayTimeoutException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const PayloadTooLargeException = AccessDeniedException;

export type PayloadTooLargeException = typeof PayloadTooLargeException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InvokeGlobalInferenceGatewayWithResponseStreamInput =
  InvokeGlobalInferenceGatewayInput;

export type InvokeGlobalInferenceGatewayWithResponseStreamInput =
  typeof InvokeGlobalInferenceGatewayWithResponseStreamInput.Type;

export const InternalStreamFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }).annotate({ identifier: "InternalStreamFailure" }),
);

export type InternalStreamFailure = typeof InternalStreamFailure.Type;

export const PayloadPart = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bytes: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PayloadPart" }),
);

export type PayloadPart = typeof PayloadPart.Type;

export const StreamErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamErrorCode" }),
);

export type StreamErrorCode = typeof StreamErrorCode.Type;

export const ModelStreamError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ErrorCode: optionalKey(optionalRestJsonMember(StreamErrorCode)),
  }).annotate({ identifier: "ModelStreamError" }),
);

export type ModelStreamError = typeof ModelStreamError.Type;

export const ResponseStream = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PayloadPart: PayloadPart,
      }).annotate({ title: "PayloadPart" }),
      Struct({
        ModelStreamError: ModelStreamError,
      }).annotate({ title: "ModelStreamError" }),
      Struct({
        InternalStreamFailure: InternalStreamFailure,
      }).annotate({ title: "InternalStreamFailure" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResponseStream" }),
);

export type ResponseStream = typeof ResponseStream.Type;

export const InvokeGlobalInferenceGatewayWithResponseStreamOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Body: optionalKey(optionalRestJsonMember(ResponseStream)),
    }),
  );

export type InvokeGlobalInferenceGatewayWithResponseStreamOutput =
  typeof InvokeGlobalInferenceGatewayWithResponseStreamOutput.Type;
