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
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const ThrottlingException = InvalidParameterException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServiceErrorException = InvalidParameterException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const ProductCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "ProductCode" }),
  ),
);

export type ProductCode = typeof ProductCode.Type;

export const GetEntitlementFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Schema_String).check(Schema_isMinLength(1)),
  ).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("CUSTOMER_IDENTIFIER"),
        Schema_Literal("DIMENSION"),
        Schema_Literal("CUSTOMER_AWS_ACCOUNT_ID"),
        Schema_Literal("LICENSE_ARN"),
      ]),
    ).annotate({
      identifier: "GetEntitlementFilters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GetEntitlementFilters = typeof GetEntitlementFilters.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "NonEmptyString" })),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const EntitlementValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IntegerValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DoubleValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BooleanValue: Schema_optionalKey(Schema_Boolean),
    StringValue: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EntitlementValue" }),
);

export type EntitlementValue = typeof EntitlementValue.Type;

export const GetEntitlementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductCode: ProductCode,
    Filter: Schema_optionalKey(GetEntitlementFilters),
    NextToken: Schema_optionalKey(NonEmptyString),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type GetEntitlementsRequest = typeof GetEntitlementsRequest.Type;

export const Entitlement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductCode: Schema_optionalKey(ProductCode),
    Dimension: Schema_optionalKey(NonEmptyString),
    CustomerIdentifier: Schema_optionalKey(NonEmptyString),
    CustomerAWSAccountId: Schema_optionalKey(NonEmptyString),
    Value: Schema_optionalKey(EntitlementValue),
    ExpirationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LicenseArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Entitlement" }),
);

export type Entitlement = typeof Entitlement.Type;

export const GetEntitlementsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entitlements: Schema_optionalKey(
      Schema_Array(Entitlement).check(Schema_isMinLength(0)),
    ),
    NextToken: Schema_optionalKey(NonEmptyString),
  }),
);

export type GetEntitlementsResult = typeof GetEntitlementsResult.Type;
