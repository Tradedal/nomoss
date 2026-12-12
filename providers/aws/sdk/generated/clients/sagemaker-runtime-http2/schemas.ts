// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsEventStreamInput } from "@nomoss/aws-sdk-core/event-stream";
import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9\\-._]+(?:\\/[A-Za-z0-9\\-._]+)*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9][A-Za-z0-9_-]*=(?:[A-Za-z0-9._~\\-]|%[0-9A-Fa-f]{2})+(?:&[a-zA-Z0-9][A-Za-z0-9_-]*=(?:[A-Za-z0-9._~\\-]|%[0-9A-Fa-f]{2})+)*$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\p{ASCII}*", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(UTF8)$|^(BINARY)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(PARTIAL)$|^(COMPLETE)$", "u")),
);

export const InputValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InputValidationError = typeof InputValidationError.Type;

export const InternalServerError = InputValidationError;

export type InternalServerError = typeof InternalServerError.Type;

export const ModelError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OriginalStatusCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OriginalMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LogStreamArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ModelError = typeof ModelError.Type;

export const ServiceUnavailableError = InputValidationError;

export type ServiceUnavailableError = typeof ServiceUnavailableError.Type;

export const InternalStreamFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InternalStreamFailure" }),
);

export type InternalStreamFailure = typeof InternalStreamFailure.Type;

export const ModelStreamError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ModelStreamError" }),
);

export type ModelStreamError = typeof ModelStreamError.Type;

export const ResponsePayloadPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bytes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DataType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    CompletionState: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    P: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResponsePayloadPart" }),
);

export type ResponsePayloadPart = typeof ResponsePayloadPart.Type;

export const RequestPayloadPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bytes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DataType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    CompletionState: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    P: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RequestPayloadPart" }),
);

export type RequestPayloadPart = typeof RequestPayloadPart.Type;

export const ResponseStreamEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        PayloadPart: ResponsePayloadPart,
      }).annotate({ title: "PayloadPart" }),
      Schema_Struct({
        ModelStreamError: ModelStreamError,
      }).annotate({ title: "ModelStreamError" }),
      Schema_Struct({
        InternalStreamFailure: InternalStreamFailure,
      }).annotate({ title: "InternalStreamFailure" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResponseStreamEvent" }),
);

export type ResponseStreamEvent = typeof ResponseStreamEvent.Type;

export const RequestStreamEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        PayloadPart: RequestPayloadPart,
      }).annotate({ title: "PayloadPart" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RequestStreamEvent" }),
);

export type RequestStreamEvent = typeof RequestStreamEvent.Type;

export const InvokeEndpointWithBidirectionalStreamOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Body: ResponseStreamEvent,
      InvokedProductionVariant: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_4),
        ),
      ),
    }),
  );

export type InvokeEndpointWithBidirectionalStreamOutput =
  typeof InvokeEndpointWithBidirectionalStreamOutput.Type;

export const InvokeEndpointWithBidirectionalStreamInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointName: Schema_String.check(
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      Body: awsEventStreamInput(RequestStreamEvent),
      TargetVariant: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(63), schemaPattern),
        ),
      ),
      ModelInvocationPath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_2),
        ),
      ),
      ModelQueryString: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_3),
        ),
      ),
    }),
  );

export type InvokeEndpointWithBidirectionalStreamInput =
  typeof InvokeEndpointWithBidirectionalStreamInput.Type;
