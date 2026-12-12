// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z]{2}(-[a-z]{1,10}){1,2}-[1-9]$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-A-Za-z0-9+/_]+=*$", "u")),
);

export const GetAccountCustomizationsInput = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type GetAccountCustomizationsInput =
  typeof GetAccountCustomizationsInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ListServicesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(512),
          schemaPattern_3,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListServicesInput = typeof ListServicesInput.Type;

export const ListServicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(512),
            schemaPattern_3,
          ),
        ),
      ),
      services: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern,
            ),
          ).check(Schema_isMaxLength(500)),
        ),
      ),
    }),
);

export type ListServicesResponseContent =
  typeof ListServicesResponseContent.Type;

export const AccountColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountColor" }),
);

export type AccountColor = typeof AccountColor.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const GetAccountCustomizationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountColor: Schema_optionalKey(optionalRestJsonMember(AccountColor)),
      visibleServices: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern,
            ),
          ).check(Schema_isMaxLength(500)),
        ),
      ),
      visibleRegions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)).check(
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type GetAccountCustomizationsResponseContent =
  typeof GetAccountCustomizationsResponseContent.Type;

export const UpdateAccountCustomizationsInput =
  GetAccountCustomizationsResponseContent;

export type UpdateAccountCustomizationsInput =
  typeof UpdateAccountCustomizationsInput.Type;

export const UpdateAccountCustomizationsResponseContent =
  GetAccountCustomizationsResponseContent;

export type UpdateAccountCustomizationsResponseContent =
  typeof UpdateAccountCustomizationsResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;
