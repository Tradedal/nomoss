// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isInt,
  isMaxCodePoints,
  isMaxProperties,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-zA-Z\\d_-]{0,63}$", "u")),
);

export const GetConfigurationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    content: Schema_String,
    contentType: Schema_String,
    revision: Schema_String,
    versionLabel: optionalKey(Schema_String),
  }),
);

export type GetConfigurationResponse = typeof GetConfigurationResponse.Type;

export const RequestEntityTooLargeException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
    }),
);

export type RequestEntityTooLargeException =
  typeof RequestEntityTooLargeException.Type;

export const InternalServerException = RequestEntityTooLargeException;

export type InternalServerException = typeof InternalServerException.Type;

export const LoopDetectedException = RequestEntityTooLargeException;

export type LoopDetectedException = typeof LoopDetectedException.Type;

export const Identifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "Identifier" }),
  ),
);

export type Identifier = typeof Identifier.Type;

export const ConfigurationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ConfigurationIdentifier" }),
  ),
);

export type ConfigurationIdentifier = typeof ConfigurationIdentifier.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FIELD_VALIDATION_FAILED"),
    Literal("CANNOT_PARSE"),
    Literal("UNKNOWN_OPERATION"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const AccessDeniedReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MISSING_AUTHENTICATION"),
    Literal("SIGNATURE_EXPIRED"),
    Literal("UNKNOWN_ACCESS_KEY"),
    Literal("IAM_CREDENTIAL_USED"),
    Literal("SIGNATURE_MISMATCH"),
    Literal("ACCESS_DENIED_BY_REMOTE"),
  ]).annotate({ identifier: "AccessDeniedReason" }),
);

export type AccessDeniedReason = typeof AccessDeniedReason.Type;

export const UpgradeRequiredReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EXTENSION_REQUIRES_RUNTIME_UPGRADE"),
    Literal("AUTHENTICATION_REQUIRES_RUNTIME_UPGRADE"),
  ]).annotate({ identifier: "UpgradeRequiredReason" }),
);

export type UpgradeRequiredReason = typeof UpgradeRequiredReason.Type;

export const ThrottlingReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("THROTTLED_BY_RUNTIME"),
    Literal("THROTTLED_BY_REMOTE"),
  ]).annotate({ identifier: "ThrottlingReason" }),
);

export type ThrottlingReason = typeof ThrottlingReason.Type;

export const BadGatewayReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROFILE_NOT_FOUND"),
    Literal("PROFILE_ACCESS_DENIED"),
    Literal("PROFILE_RETRIEVAL_THROTTLED"),
    Literal("PROFILE_RETRIEVAL_FAILED"),
    Literal("PROFILE_UNREADABLE"),
    Literal("EXTENSION_INVALID_RESPONSE"),
    Literal("EXTENSION_CRASHED"),
    Literal("EXTENSION_INITIALIZE_FAILED"),
    Literal("EXTENSION_UNREADABLE"),
    Literal("EXTENSION_LOAD_FAILED"),
    Literal("REMOTE_UNREACHABLE"),
  ]).annotate({ identifier: "BadGatewayReason" }),
);

export type BadGatewayReason = typeof BadGatewayReason.Type;

export const ServiceUnavailableReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROFILE_LOADING"),
    Literal("EXTENSION_LOADING"),
    Literal("EXTENSION_REMOVED"),
    Literal("EXTENSION_RELOADED"),
    Literal("EXTENSION_EXITED"),
    Literal("RUNTIME_SHUTTING_DOWN"),
    Literal("SECRET_KEY_UNAVAILABLE"),
  ]).annotate({ identifier: "ServiceUnavailableReason" }),
);

export type ServiceUnavailableReason = typeof ServiceUnavailableReason.Type;

export const FlagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "FlagKey" }),
  ),
);

export type FlagKey = typeof FlagKey.Type;

export const SemanticError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    problem: Schema_String,
    item: optionalKey(Schema_String),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "SemanticError" }),
);

export type SemanticError = typeof SemanticError.Type;

export const RequestContextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(1024).annotate({ identifier: "RequestContextValue" }),
  ),
);

export type RequestContextValue = typeof RequestContextValue.Type;

export const FlagAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        string: Schema_String,
      }).annotate({ title: "string" }),
      Struct({
        number: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "number" }),
      Struct({
        boolean: Schema_Boolean,
      }).annotate({ title: "boolean" }),
      Struct({
        stringList: Schema_Array(Schema_String),
      }).annotate({ title: "stringList" }),
      Struct({
        numberList: Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ title: "numberList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlagAttributeValue" }),
);

export type FlagAttributeValue = typeof FlagAttributeValue.Type;

export const TypeConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    expected: Schema_String,
  }).annotate({ identifier: "TypeConstraint" }),
);

export type TypeConstraint = typeof TypeConstraint.Type;

export const LengthConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    max: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    tested: Schema_Number.annotate({ format: "int64" }).check(isInt()),
  }).annotate({ identifier: "LengthConstraint" }),
);

export type LengthConstraint = typeof LengthConstraint.Type;

export const RangeConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    max: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RangeConstraint" }),
);

export type RangeConstraint = typeof RangeConstraint.Type;

export const PatternConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pattern: Schema_String,
  }).annotate({ identifier: "PatternConstraint" }),
);

export type PatternConstraint = typeof PatternConstraint.Type;

export const EnumConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowed: Schema_Array(Schema_String),
  }).annotate({ identifier: "EnumConstraint" }),
);

export type EnumConstraint = typeof EnumConstraint.Type;

export const GetConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    application: Identifier,
    environment: Identifier,
    configuration: ConfigurationIdentifier,
  }),
);

export type GetConfigurationRequest = typeof GetConfigurationRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: AccessDeniedReason,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const UpgradeRequiredException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: UpgradeRequiredReason,
    extension: Schema_String,
    version: Schema_String,
  }),
);

export type UpgradeRequiredException = typeof UpgradeRequiredException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ThrottlingReason,
    retryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    extension: Schema_String,
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const BadGatewayException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: BadGatewayReason,
    extension: optionalKey(Schema_String),
    version: optionalKey(Schema_String),
  }),
);

export type BadGatewayException = typeof BadGatewayException.Type;

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      reason: ServiceUnavailableReason,
      extension: optionalKey(Schema_String),
    }),
);

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const RequestContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RequestContextValue).check(
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(Schema_String.check(isMaxCodePoints(1024))).annotate({
      identifier: "RequestContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequestContext = typeof RequestContext.Type;

export const FlagAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FlagAttributeValue).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    ).annotate({
      identifier: "FlagAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FlagAttributes = typeof FlagAttributes.Type;

export const Constraint = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        required: Schema_Boolean,
      }).annotate({ title: "required" }),
      Struct({
        type: TypeConstraint,
      }).annotate({ title: "type" }),
      Struct({
        length: LengthConstraint,
      }).annotate({ title: "length" }),
      Struct({
        range: RangeConstraint,
      }).annotate({ title: "range" }),
      Struct({
        pattern: PatternConstraint,
      }).annotate({ title: "pattern" }),
      Struct({
        enum: EnumConstraint,
      }).annotate({ title: "enum" }),
      Struct({
        union: Schema_Boolean,
      }).annotate({ title: "union" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Constraint" }),
);

export type Constraint = typeof Constraint.Type;

export const GetFlagRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    application: Identifier,
    environment: Identifier,
    configuration: ConfigurationIdentifier,
    flag: FlagKey,
    context: optionalKey(RequestContext),
  }),
);

export type GetFlagRequest = typeof GetFlagRequest.Type;

export const GetFlagResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    variant: optionalKey(Schema_String),
    attributes: optionalKey(FlagAttributes),
  }),
);

export type GetFlagResponse = typeof GetFlagResponse.Type;

export const FieldConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: Schema_String,
    value: optionalKey(Schema_String),
    constraint: Constraint,
  }).annotate({ identifier: "FieldConstraint" }),
);

export type FieldConstraint = typeof FieldConstraint.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        fieldConstraint: FieldConstraint,
      }).annotate({ title: "fieldConstraint" }),
      Struct({
        semanticError: SemanticError,
      }).annotate({ title: "semanticError" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ValidationError" }),
);

export type ValidationError = typeof ValidationError.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    errors: optionalKey(Schema_Array(ValidationError)),
  }),
);

export type ValidationException = typeof ValidationException.Type;
