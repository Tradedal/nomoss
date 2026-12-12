// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\p{ASCII}*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S[ -~]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([\\-a-zA-Z0-9]*[a-zA-Z0-9])?$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(NEW_SESSION)$|^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9](-*[a-zA-Z0-9])*;\\sExpires=[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!s3:|https:)[a-zA-Z0-9!_.*'()/-]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!.*\\..*\\.)[a-zA-Z0-9][a-zA-Z0-9-_\\.]*$", "u"),
  ),
);

export const InvokeEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    Body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    Accept: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    CustomAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    TargetModel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    TargetVariant: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
    TargetContainerHostname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
    InferenceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    EnableExplanations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    InferenceComponentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_5,
        ),
      ),
    ),
    SessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    PrefixAwareId: Schema_optionalKey(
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

export type InvokeEndpointInput = typeof InvokeEndpointInput.Type;

export const InvokeEndpointOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    InvokedProductionVariant: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    CustomAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    NewSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    ClosedSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type InvokeEndpointOutput = typeof InvokeEndpointOutput.Type;

export const InternalDependencyException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type InternalDependencyException =
  typeof InternalDependencyException.Type;

export const InternalFailure = InternalDependencyException;

export type InternalFailure = typeof InternalFailure.Type;

export const ModelError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    OriginalStatusCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OriginalMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    LogStreamArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ModelError = typeof ModelError.Type;

export const ModelNotReadyException = InternalDependencyException;

export type ModelNotReadyException = typeof ModelNotReadyException.Type;

export const ServiceUnavailable = InternalDependencyException;

export type ServiceUnavailable = typeof ServiceUnavailable.Type;

export const ValidationError = InternalDependencyException;

export type ValidationError = typeof ValidationError.Type;

export const InvokeEndpointAsyncInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    Accept: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    CustomAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    InferenceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    InputLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_8,
        ),
      ),
    ),
    S3OutputPathExtension: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_9,
        ),
      ),
    ),
    Filename: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_10,
        ),
      ),
    ),
    RequestTTLSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(21600).annotate({
            expected: "a value less than or equal to 21600",
          }),
        ),
      ),
    ),
    InvocationTimeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
    Body: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type InvokeEndpointAsyncInput = typeof InvokeEndpointAsyncInput.Type;

export const InvokeEndpointAsyncResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferenceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type InvokeEndpointAsyncResponseContent =
  typeof InvokeEndpointAsyncResponseContent.Type;

export const InvokeEndpointWithResponseStreamInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      Body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ContentType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      Accept: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      CustomAttributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      TargetVariant: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      TargetContainerHostname: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      InferenceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      InferenceComponentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      PrefixAwareId: Schema_optionalKey(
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

export type InvokeEndpointWithResponseStreamInput =
  typeof InvokeEndpointWithResponseStreamInput.Type;

export const InternalStreamFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "InternalStreamFailure" }),
);

export type InternalStreamFailure = typeof InternalStreamFailure.Type;

export const ModelStreamError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ModelStreamError" }),
);

export type ModelStreamError = typeof ModelStreamError.Type;

export const PayloadPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bytes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PayloadPart" }),
);

export type PayloadPart = typeof PayloadPart.Type;

export const ResponseStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        PayloadPart: PayloadPart,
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
  ).annotate({ identifier: "ResponseStream" }),
);

export type ResponseStream = typeof ResponseStream.Type;

export const InvokeEndpointWithResponseStreamOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Body: ResponseStream,
      ContentType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      InvokedProductionVariant: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      CustomAttributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type InvokeEndpointWithResponseStreamOutput =
  typeof InvokeEndpointWithResponseStreamOutput.Type;
