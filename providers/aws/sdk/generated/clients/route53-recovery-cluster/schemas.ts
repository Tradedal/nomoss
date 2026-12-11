// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9:.\\/_-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ThrottlingException;

export type InternalServerException = typeof InternalServerException.Type;

export const EndpointTemporarilyUnavailableException = AccessDeniedException;

export type EndpointTemporarilyUnavailableException =
  typeof EndpointTemporarilyUnavailableException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_optionalKey(Schema_String),
      resourceType: Schema_optionalKey(Schema_String),
      limitCode: Schema_String,
      serviceCode: Schema_String,
    }),
);

export type ServiceLimitExceededException =
  typeof ServiceLimitExceededException.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const RoutingControlState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("On"), Schema_Literal("Off")]).annotate({
    identifier: "RoutingControlState",
  }),
);

export type RoutingControlState = typeof RoutingControlState.Type;

export const RoutingControlName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "RoutingControlName" }),
  ),
);

export type RoutingControlName = typeof RoutingControlName.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const PageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8096),
    schemaPattern_3.annotate({ identifier: "PageToken" }),
  ),
);

export type PageToken = typeof PageToken.Type;

export const ControlPanelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "ControlPanelName" }),
  ),
);

export type ControlPanelName = typeof ControlPanelName.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "Owner" }),
  ),
);

export type Owner = typeof Owner.Type;

export const GetRoutingControlStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoutingControlArn: Arn,
    }),
);

export type GetRoutingControlStateRequest =
  typeof GetRoutingControlStateRequest.Type;

export const UpdateRoutingControlStateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoutingControlArn: Arn,
      RoutingControlState: RoutingControlState,
      SafetyRulesToOverride: Schema_optionalKey(Schema_Array(Arn)),
    }),
  );

export type UpdateRoutingControlStateRequest =
  typeof UpdateRoutingControlStateRequest.Type;

export const UpdateRoutingControlStateEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoutingControlArn: Arn,
      RoutingControlState: RoutingControlState,
    }).annotate({ identifier: "UpdateRoutingControlStateEntry" }),
);

export type UpdateRoutingControlStateEntry =
  typeof UpdateRoutingControlStateEntry.Type;

export const GetRoutingControlStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoutingControlArn: Arn,
      RoutingControlState: RoutingControlState,
      RoutingControlName: Schema_optionalKey(RoutingControlName),
    }),
);

export type GetRoutingControlStateResponse =
  typeof GetRoutingControlStateResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(ValidationExceptionReason),
    fields: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListRoutingControlsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlPanelArn: Schema_optionalKey(Arn),
    NextToken: Schema_optionalKey(PageToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListRoutingControlsRequest = typeof ListRoutingControlsRequest.Type;

export const RoutingControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlPanelArn: Schema_optionalKey(Arn),
    ControlPanelName: Schema_optionalKey(ControlPanelName),
    RoutingControlArn: Schema_optionalKey(Arn),
    RoutingControlName: Schema_optionalKey(RoutingControlName),
    RoutingControlState: Schema_optionalKey(RoutingControlState),
    Owner: Schema_optionalKey(Owner),
  }).annotate({ identifier: "RoutingControl" }),
);

export type RoutingControl = typeof RoutingControl.Type;

export const UpdateRoutingControlStatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateRoutingControlStateEntries: Schema_Array(
        UpdateRoutingControlStateEntry,
      ),
      SafetyRulesToOverride: Schema_optionalKey(Schema_Array(Arn)),
    }),
  );

export type UpdateRoutingControlStatesRequest =
  typeof UpdateRoutingControlStatesRequest.Type;

export const ListRoutingControlsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoutingControls: Schema_Array(RoutingControl),
      NextToken: Schema_optionalKey(PageToken),
    }),
);

export type ListRoutingControlsResponse =
  typeof ListRoutingControlsResponse.Type;
