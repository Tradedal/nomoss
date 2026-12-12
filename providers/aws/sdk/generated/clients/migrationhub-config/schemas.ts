// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-z]+)-([a-z]+)-([0-9]+)$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^hrc-[a-z0-9]{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/\\+=]{0,2048}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DryRunOperation = AccessDeniedException;

export type DryRunOperation = typeof DryRunOperation.Type;

export const InvalidInputException = AccessDeniedException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    RetryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerError = AccessDeniedException;

export type InternalServerError = typeof InternalServerError.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const GetHomeRegionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetHomeRegionRequest = typeof GetHomeRegionRequest.Type;

export const HomeRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "HomeRegion" }),
  ),
);

export type HomeRegion = typeof HomeRegion.Type;

export const ControlId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_2.annotate({ identifier: "ControlId" }),
  ),
);

export type ControlId = typeof ControlId.Type;

export const Token = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "Token" }),
  ),
);

export type Token = typeof Token.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ACCOUNT").annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_4.annotate({ identifier: "TargetId" }),
  ),
);

export type TargetId = typeof TargetId.Type;

export const GetHomeRegionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HomeRegion: Schema_optionalKey(HomeRegion),
  }),
);

export type GetHomeRegionResult = typeof GetHomeRegionResult.Type;

export const DeleteHomeRegionControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ControlId: ControlId,
    }),
);

export type DeleteHomeRegionControlRequest =
  typeof DeleteHomeRegionControlRequest.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: TargetType,
    Id: Schema_optionalKey(TargetId),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const CreateHomeRegionControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HomeRegion: HomeRegion,
      Target: Target,
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type CreateHomeRegionControlRequest =
  typeof CreateHomeRegionControlRequest.Type;

export const DescribeHomeRegionControlsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ControlId: Schema_optionalKey(ControlId),
      HomeRegion: Schema_optionalKey(HomeRegion),
      Target: Schema_optionalKey(Target),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(Token),
    }),
  );

export type DescribeHomeRegionControlsRequest =
  typeof DescribeHomeRegionControlsRequest.Type;

export const HomeRegionControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlId: Schema_optionalKey(ControlId),
    HomeRegion: Schema_optionalKey(HomeRegion),
    Target: Schema_optionalKey(Target),
    RequestedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "HomeRegionControl" }),
);

export type HomeRegionControl = typeof HomeRegionControl.Type;

export const CreateHomeRegionControlResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HomeRegionControl: Schema_optionalKey(HomeRegionControl),
    }),
);

export type CreateHomeRegionControlResult =
  typeof CreateHomeRegionControlResult.Type;

export const DescribeHomeRegionControlsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HomeRegionControls: Schema_optionalKey(
        Schema_Array(HomeRegionControl).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(Token),
    }),
  );

export type DescribeHomeRegionControlsResult =
  typeof DescribeHomeRegionControlsResult.Type;
