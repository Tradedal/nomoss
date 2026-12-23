// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMinLength,
  isPattern,
  optionalKey,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\p{ASCII}*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S[\\x20-\\x7E]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?!s3:|https:)[a-zA-Z0-9!_.*'()/-]+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?!.*\\..*\\.)[a-zA-Z0-9][a-zA-Z0-9-_\\.]*$", "u"),
  ),
);

export const InvokeInferenceRouterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InferenceRouterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern,
    ),
    RoutingTargetName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern,
    ),
    ContentType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_2),
      ),
    ),
    Accept: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_2),
      ),
    ),
    InferenceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    PrefixAwareId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    CustomAttributes: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    Body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type InvokeInferenceRouterInput = typeof InvokeInferenceRouterInput.Type;

export const InvokeInferenceRouterOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Body: optionalKey(Schema_Uint8Array.annotate({ expected: "Uint8Array" })),
      ContentType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1024), schemaPattern_2),
        ),
      ),
      InvokedRoutedResourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1024), schemaPattern_2),
        ),
      ),
      RoutingReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1024), schemaPattern_2),
        ),
      ),
      InvokedProductionVariant: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1024), schemaPattern_2),
        ),
      ),
      CustomAttributes: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type InvokeInferenceRouterOutput =
  typeof InvokeInferenceRouterOutput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalDependencyException = AccessDeniedException;

export type InternalDependencyException =
  typeof InternalDependencyException.Type;

export const InternalFailure = AccessDeniedException;

export type InternalFailure = typeof InternalFailure.Type;

export const ModelError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
    OriginalStatusCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OriginalMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    LogStreamArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ModelError = typeof ModelError.Type;

export const ModelNotReadyException = AccessDeniedException;

export type ModelNotReadyException = typeof ModelNotReadyException.Type;

export const RequestTimeoutException = AccessDeniedException;

export type RequestTimeoutException = typeof RequestTimeoutException.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const InvokeInferenceRouterAsyncInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InferenceRouterName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern,
      ),
      RoutingTargetName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern,
      ),
      ContentType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1024), schemaPattern_2),
        ),
      ),
      Accept: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1024), schemaPattern_2),
        ),
      ),
      CustomAttributes: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      InferenceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      InputLocation: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      S3OutputPathExtension: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
      Filename: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      RequestTTLSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      InvocationTimeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(3600).annotate({
              expected: "a value less than or equal to 3600",
            }),
          ),
        ),
      ),
    }),
);

export type InvokeInferenceRouterAsyncInput =
  typeof InvokeInferenceRouterAsyncInput.Type;

export const InvokeInferenceRouterAsyncResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InferenceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1024), schemaPattern_2),
        ),
      ),
    }),
  );

export type InvokeInferenceRouterAsyncResponseContent =
  typeof InvokeInferenceRouterAsyncResponseContent.Type;
