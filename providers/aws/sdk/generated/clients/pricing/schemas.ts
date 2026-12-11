// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[A-Za-z0-9][-.A-Za-z0-9]{0,62}:pricing:::price-list\\/[A-Za-z0-9+_/.-]{1,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

export const ExpiredNextTokenException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ExpiredNextTokenException = typeof ExpiredNextTokenException.Type;

export const InvalidNextTokenException = ExpiredNextTokenException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const InvalidParameterException = ExpiredNextTokenException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const NotFoundException = ExpiredNextTokenException;

export type NotFoundException = typeof NotFoundException.Type;

export const AccessDeniedException = ExpiredNextTokenException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = ExpiredNextTokenException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalErrorException = ExpiredNextTokenException;

export type InternalErrorException = typeof InternalErrorException.Type;

export const GetAttributeValuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceCode: Schema_String,
    AttributeName: Schema_String,
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  }),
);

export type GetAttributeValuesRequest = typeof GetAttributeValuesRequest.Type;

export const GetPriceListFileUrlResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Url: Schema_optionalKey(Schema_String),
    }),
);

export type GetPriceListFileUrlResponse =
  typeof GetPriceListFileUrlResponse.Type;

export const ResourceNotFoundException = ExpiredNextTokenException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const FormatVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32).annotate({ identifier: "FormatVersion" }),
  ),
);

export type FormatVersion = typeof FormatVersion.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceCode: Schema_String,
    AttributeNames: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AttributeValue" }),
);

export type AttributeValue = typeof AttributeValue.Type;

export const PriceListArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(18),
    Schema_isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "PriceListArn" }),
  ),
);

export type PriceListArn = typeof PriceListArn.Type;

export const FileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "FileFormat" }),
  ),
);

export type FileFormat = typeof FileFormat.Type;

export const ServiceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32).annotate({ identifier: "ServiceCode" }),
  ),
);

export type ServiceCode = typeof ServiceCode.Type;

export const RegionCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "RegionCode" }),
  ),
);

export type RegionCode = typeof RegionCode.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "CurrencyCode" })),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const FilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TERM_MATCH"),
    Schema_Literal("EQUALS"),
    Schema_Literal("CONTAINS"),
    Schema_Literal("ANY_OF"),
    Schema_Literal("NONE_OF"),
  ]).annotate({ identifier: "FilterType" }),
);

export type FilterType = typeof FilterType.Type;

export const Field = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "Field" }),
  ),
);

export type Field = typeof Field.Type;

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Value.Type;

export const DescribeServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceCode: Schema_optionalKey(Schema_String),
    FormatVersion: Schema_optionalKey(FormatVersion),
    NextToken: Schema_optionalKey(Schema_String),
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
  }),
);

export type DescribeServicesRequest = typeof DescribeServicesRequest.Type;

export const GetProductsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FormatVersion: Schema_optionalKey(FormatVersion),
    PriceList: Schema_optionalKey(Schema_Array(Schema_String)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetProductsResponse = typeof GetProductsResponse.Type;

export const DescribeServicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Services: Schema_optionalKey(Schema_Array(Service)),
    FormatVersion: Schema_optionalKey(FormatVersion),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeServicesResponse = typeof DescribeServicesResponse.Type;

export const GetAttributeValuesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeValues: Schema_optionalKey(Schema_Array(AttributeValue)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetAttributeValuesResponse = typeof GetAttributeValuesResponse.Type;

export const GetPriceListFileUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PriceListArn: PriceListArn,
    FileFormat: FileFormat,
  }),
);

export type GetPriceListFileUrlRequest = typeof GetPriceListFileUrlRequest.Type;

export const ListPriceListsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceCode: ServiceCode,
    EffectiveDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RegionCode: Schema_optionalKey(RegionCode),
    CurrencyCode: CurrencyCode,
    NextToken: Schema_optionalKey(Schema_String),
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
  }),
);

export type ListPriceListsRequest = typeof ListPriceListsRequest.Type;

export const PriceList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PriceListArn: Schema_optionalKey(PriceListArn),
    RegionCode: Schema_optionalKey(RegionCode),
    CurrencyCode: Schema_optionalKey(CurrencyCode),
    FileFormats: Schema_optionalKey(Schema_Array(FileFormat)),
  }).annotate({ identifier: "PriceList" }),
);

export type PriceList = typeof PriceList.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: FilterType,
    Field: Field,
    Value: Value,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const ListPriceListsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PriceLists: Schema_optionalKey(Schema_Array(PriceList)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListPriceListsResponse = typeof ListPriceListsResponse.Type;

export const GetProductsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceCode: Schema_String,
    Filters: Schema_optionalKey(
      Schema_Array(Filter).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    FormatVersion: Schema_optionalKey(FormatVersion),
    NextToken: Schema_optionalKey(Schema_String),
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
  }),
);

export type GetProductsRequest = typeof GetProductsRequest.Type;
