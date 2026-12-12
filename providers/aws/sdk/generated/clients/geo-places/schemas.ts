// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Z]{2}|[A-Z]{3})$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^;]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^ $", "u")),
);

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

export const PostalCodeMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PostalCodeMode" }),
);

export type PostalCodeMode = typeof PostalCodeMode.Type;

export const AutocompleteAdditionalFeature = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AutocompleteAdditionalFeature" }),
);

export type AutocompleteAdditionalFeature =
  typeof AutocompleteAdditionalFeature.Type;

export const AutocompleteIntendedUse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutocompleteIntendedUse" }),
);

export type AutocompleteIntendedUse = typeof AutocompleteIntendedUse.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const GeocodeQueryComponents = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    SubRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    Locality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    District: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    Street: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    AddressNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    PostalCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "GeocodeQueryComponents" }),
);

export type GeocodeQueryComponents = typeof GeocodeQueryComponents.Type;

export const GeocodeAdditionalFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeocodeAdditionalFeature" }),
);

export type GeocodeAdditionalFeature = typeof GeocodeAdditionalFeature.Type;

export const GeocodeIntendedUse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeocodeIntendedUse" }),
);

export type GeocodeIntendedUse = typeof GeocodeIntendedUse.Type;

export const AddressTranslationComponent = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AddressTranslationComponent" }),
);

export type AddressTranslationComponent =
  typeof AddressTranslationComponent.Type;

export const GeocodeAddressNamesMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeocodeAddressNamesMode" }),
);

export type GeocodeAddressNamesMode = typeof GeocodeAddressNamesMode.Type;

export const GetPlaceAdditionalFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GetPlaceAdditionalFeature" }),
);

export type GetPlaceAdditionalFeature = typeof GetPlaceAdditionalFeature.Type;

export const GetPlaceIntendedUse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GetPlaceIntendedUse" }),
);

export type GetPlaceIntendedUse = typeof GetPlaceIntendedUse.Type;

export const GetPlaceAddressNamesMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GetPlaceAddressNamesMode" }),
);

export type GetPlaceAddressNamesMode = typeof GetPlaceAddressNamesMode.Type;

export const PlaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlaceType", format: "password" }),
);

export type PlaceType = typeof PlaceType.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    LocalizedName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    Primary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Category" }),
);

export type Category = typeof Category.Type;

export const FoodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocalizedName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    Primary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "FoodType" }),
);

export type FoodType = typeof FoodType.Type;

export const BusinessChain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }).annotate({ identifier: "BusinessChain" }),
);

export type BusinessChain = typeof BusinessChain.Type;

export const TimeZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    Offset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(6),
        ),
      ),
    ),
    OffsetSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TimeZone" }),
);

export type TimeZone = typeof TimeZone.Type;

export const PlaceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlaceAttribute", format: "password" }),
);

export type PlaceAttribute = typeof PlaceAttribute.Type;

export const ReverseGeocodeAdditionalFeature = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ReverseGeocodeAdditionalFeature" }),
);

export type ReverseGeocodeAdditionalFeature =
  typeof ReverseGeocodeAdditionalFeature.Type;

export const ReverseGeocodeIntendedUse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReverseGeocodeIntendedUse" }),
);

export type ReverseGeocodeIntendedUse = typeof ReverseGeocodeIntendedUse.Type;

export const ReverseGeocodeAddressNamesMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ReverseGeocodeAddressNamesMode" }),
);

export type ReverseGeocodeAddressNamesMode =
  typeof ReverseGeocodeAddressNamesMode.Type;

export const SearchNearbyFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    IncludeCountries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(3),
            schemaPattern,
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    IncludeCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    ExcludeCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    IncludeBusinessChains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    ExcludeBusinessChains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    IncludeFoodTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    ExcludeFoodTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "SearchNearbyFilter" }),
);

export type SearchNearbyFilter = typeof SearchNearbyFilter.Type;

export const SearchNearbyAdditionalFeature = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SearchNearbyAdditionalFeature" }),
);

export type SearchNearbyAdditionalFeature =
  typeof SearchNearbyAdditionalFeature.Type;

export const SearchNearbyIntendedUse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchNearbyIntendedUse" }),
);

export type SearchNearbyIntendedUse = typeof SearchNearbyIntendedUse.Type;

export const SearchTextAdditionalFeature = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SearchTextAdditionalFeature" }),
);

export type SearchTextAdditionalFeature =
  typeof SearchTextAdditionalFeature.Type;

export const SearchTextIntendedUse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchTextIntendedUse" }),
);

export type SearchTextIntendedUse = typeof SearchTextIntendedUse.Type;

export const SearchTextTravelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchTextTravelMode" }),
);

export type SearchTextTravelMode = typeof SearchTextTravelMode.Type;

export const SuggestAdditionalFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SuggestAdditionalFeature" }),
);

export type SuggestAdditionalFeature = typeof SuggestAdditionalFeature.Type;

export const SuggestIntendedUse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SuggestIntendedUse" }),
);

export type SuggestIntendedUse = typeof SuggestIntendedUse.Type;

export const SuggestTravelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SuggestTravelMode" }),
);

export type SuggestTravelMode = typeof SuggestTravelMode.Type;

export const QueryRefinement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RefinedTerm: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    OriginalTerm: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    StartIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    EndIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "QueryRefinement" }),
);

export type QueryRefinement = typeof QueryRefinement.Type;

export const FilterCircle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Center: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Radius: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(21000000).annotate({
        expected: "a value less than or equal to 21000000",
      }),
    ),
  }).annotate({ identifier: "FilterCircle", format: "password" }),
);

export type FilterCircle = typeof FilterCircle.Type;

export const AutocompleteFilterPlaceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AutocompleteFilterPlaceType" }),
);

export type AutocompleteFilterPlaceType =
  typeof AutocompleteFilterPlaceType.Type;

export const GeocodeFilterPlaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GeocodeFilterPlaceType",
    format: "password",
  }),
);

export type GeocodeFilterPlaceType = typeof GeocodeFilterPlaceType.Type;

export const Country = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code2: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(2),
          schemaPattern_4,
        ),
      ),
    ),
    Code3: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }).annotate({ identifier: "Country" }),
);

export type Country = typeof Country.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
  }).annotate({ identifier: "Region" }),
);

export type Region = typeof Region.Type;

export const SubRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
  }).annotate({ identifier: "SubRegion" }),
);

export type SubRegion = typeof SubRegion.Type;

export const SecondaryAddressComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Number: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10),
    ),
    Designator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(20),
        ),
      ),
    ),
  }).annotate({ identifier: "SecondaryAddressComponent" }),
);

export type SecondaryAddressComponent = typeof SecondaryAddressComponent.Type;

export const PostalAuthority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PostalAuthority", format: "password" }),
);

export type PostalAuthority = typeof PostalAuthority.Type;

export const PostalCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PostalCodeType", format: "password" }),
);

export type PostalCodeType = typeof PostalCodeType.Type;

export const OpeningHoursComponents = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OpenTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(21),
        ),
      ),
    ),
    OpenDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    Recurrence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
  }).annotate({ identifier: "OpeningHoursComponents" }),
);

export type OpeningHoursComponents = typeof OpeningHoursComponents.Type;

export const AccessPointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessPointType" }),
);

export type AccessPointType = typeof AccessPointType.Type;

export const PhonemeTranscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    Preferred: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "PhonemeTranscription" }),
);

export type PhonemeTranscription = typeof PhonemeTranscription.Type;

export const ReverseGeocodeFilterPlaceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ReverseGeocodeFilterPlaceType" }),
);

export type ReverseGeocodeFilterPlaceType =
  typeof ReverseGeocodeFilterPlaceType.Type;

export const SuggestResultItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SuggestResultItemType" }),
);

export type SuggestResultItemType = typeof SuggestResultItemType.Type;

export const Highlight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    EndIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
  }).annotate({ identifier: "Highlight" }),
);

export type Highlight = typeof Highlight.Type;

export const ParsedQueryComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    EndIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    QueryComponent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(11),
        ),
      ),
    ),
  }).annotate({ identifier: "ParsedQueryComponent" }),
);

export type ParsedQueryComponent = typeof ParsedQueryComponent.Type;

export const TypePlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TypePlacement" }),
);

export type TypePlacement = typeof TypePlacement.Type;

export const ZipClassificationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "ZipClassificationCode",
    format: "password",
  }),
);

export type ZipClassificationCode = typeof ZipClassificationCode.Type;

export const RecordTypeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordTypeCode", format: "password" }),
);

export type RecordTypeCode = typeof RecordTypeCode.Type;

export const QueryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryType" }),
);

export type QueryType = typeof QueryType.Type;

export const ParsedQuerySecondaryAddressComponent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartIndex: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      EndIndex: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      Value: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(200),
      ),
      Number: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10),
      ),
      Designator: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(4),
      ),
    }).annotate({ identifier: "ParsedQuerySecondaryAddressComponent" }),
  );

export type ParsedQuerySecondaryAddressComponent =
  typeof ParsedQuerySecondaryAddressComponent.Type;

export const AdminNamesPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdminNamesPreference" }),
);

export type AdminNamesPreference = typeof AdminNamesPreference.Type;

export const SecondaryAddressComponentMatchScore =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Number: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "SecondaryAddressComponentMatchScore" }),
  );

export type SecondaryAddressComponentMatchScore =
  typeof SecondaryAddressComponentMatchScore.Type;

export const TranslationNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranslationNameType" }),
);

export type TranslationNameType = typeof TranslationNameType.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_Array(ValidationExceptionField),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const GetPlaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMaxCodePoints(500),
    ),
    AdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GetPlaceAdditionalFeature).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(6),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern,
        ),
      ),
    ),
    IntendedUse: Schema_optionalKey(
      optionalRestJsonMember(GetPlaceIntendedUse),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    AddressNamesMode: Schema_optionalKey(
      optionalRestJsonMember(GetPlaceAddressNamesMode),
    ),
  }),
);

export type GetPlaceRequest = typeof GetPlaceRequest.Type;

export const AccessRestriction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Restricted: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "AccessRestriction" }),
);

export type AccessRestriction = typeof AccessRestriction.Type;

export const CrossReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Source: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    SourcePlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    SourceCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "CrossReference" }),
);

export type CrossReference = typeof CrossReference.Type;

export const ContactDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Label: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "ContactDetails" }),
);

export type ContactDetails = typeof ContactDetails.Type;

export const SearchNearbyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryPosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    QueryRadius: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(21000000).annotate({
            expected: "a value less than or equal to 21000000",
          }),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    Filter: Schema_optionalKey(optionalRestJsonMember(SearchNearbyFilter)),
    AdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchNearbyAdditionalFeature).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern,
        ),
      ),
    ),
    IntendedUse: Schema_optionalKey(
      optionalRestJsonMember(SearchNearbyIntendedUse),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type SearchNearbyRequest = typeof SearchNearbyRequest.Type;

export const SearchTextFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Circle: Schema_optionalKey(optionalRestJsonMember(FilterCircle)),
    IncludeCountries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(3),
            schemaPattern,
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SearchTextFilter" }),
);

export type SearchTextFilter = typeof SearchTextFilter.Type;

export const SuggestFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Circle: Schema_optionalKey(optionalRestJsonMember(FilterCircle)),
    IncludeCountries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(3),
            schemaPattern,
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SuggestFilter" }),
);

export type SuggestFilter = typeof SuggestFilter.Type;

export const AutocompleteFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Circle: Schema_optionalKey(optionalRestJsonMember(FilterCircle)),
    IncludeCountries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(3),
            schemaPattern,
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    IncludePlaceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutocompleteFilterPlaceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(8),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AutocompleteFilter" }),
);

export type AutocompleteFilter = typeof AutocompleteFilter.Type;

export const GeocodeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IncludeCountries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(3),
            schemaPattern,
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    IncludePlaceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GeocodeFilterPlaceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GeocodeFilter" }),
);

export type GeocodeFilter = typeof GeocodeFilter.Type;

export const OpeningHours = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Display: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    OpenNow: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Components: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OpeningHoursComponents).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "OpeningHours" }),
);

export type OpeningHours = typeof OpeningHours.Type;

export const AccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(AccessPointType)),
    Primary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Label: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "AccessPoint" }),
);

export type AccessPoint = typeof AccessPoint.Type;

export const AddressComponentPhonemes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    SubRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Locality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    District: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    SubDistrict: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Block: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    SubBlock: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Street: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "AddressComponentPhonemes" }),
);

export type AddressComponentPhonemes = typeof AddressComponentPhonemes.Type;

export const ReverseGeocodeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IncludePlaceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ReverseGeocodeFilterPlaceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(7),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ReverseGeocodeFilter" }),
);

export type ReverseGeocodeFilter = typeof ReverseGeocodeFilter.Type;

export const SuggestAddressHighlights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Label: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Highlight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
  }).annotate({ identifier: "SuggestAddressHighlights" }),
);

export type SuggestAddressHighlights = typeof SuggestAddressHighlights.Type;

export const CountryHighlights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Highlight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Highlight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
  }).annotate({ identifier: "CountryHighlights" }),
);

export type CountryHighlights = typeof CountryHighlights.Type;

export const RegionHighlights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Highlight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Highlight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
  }).annotate({ identifier: "RegionHighlights" }),
);

export type RegionHighlights = typeof RegionHighlights.Type;

export const SubRegionHighlights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Highlight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Highlight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
  }).annotate({ identifier: "SubRegionHighlights" }),
);

export type SubRegionHighlights = typeof SubRegionHighlights.Type;

export const StreetComponents = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaseName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    TypePlacement: Schema_optionalKey(optionalRestJsonMember(TypePlacement)),
    TypeSeparator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1),
          schemaPattern_5,
        ),
      ),
    ),
    Prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    Suffix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    Direction: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
  }).annotate({ identifier: "StreetComponents" }),
);

export type StreetComponents = typeof StreetComponents.Type;

export const UspsZip = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ZipClassificationCode: Schema_optionalKey(
      optionalRestJsonMember(ZipClassificationCode),
    ),
  }).annotate({ identifier: "UspsZip" }),
);

export type UspsZip = typeof UspsZip.Type;

export const UspsZipPlus4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordTypeCode: Schema_optionalKey(optionalRestJsonMember(RecordTypeCode)),
  }).annotate({ identifier: "UspsZipPlus4" }),
);

export type UspsZipPlus4 = typeof UspsZipPlus4.Type;

export const SuggestQueryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    QueryType: Schema_optionalKey(optionalRestJsonMember(QueryType)),
  }).annotate({ identifier: "SuggestQueryResult" }),
);

export type SuggestQueryResult = typeof SuggestQueryResult.Type;

export const GeocodeParsedQueryAddressComponents =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Country: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Region: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      SubRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Locality: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      District: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      SubDistrict: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      PostalCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Block: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      SubBlock: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Street: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      AddressNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Building: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      SecondaryAddressComponents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQuerySecondaryAddressComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      OtherComponents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParsedQueryComponent).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }).annotate({ identifier: "GeocodeParsedQueryAddressComponents" }),
  );

export type GeocodeParsedQueryAddressComponents =
  typeof GeocodeParsedQueryAddressComponents.Type;

export const AddressComponentMatchScores = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Country: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      Region: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      SubRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      Locality: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      District: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      SubDistrict: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      PostalCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      Block: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      SubBlock: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      Intersection: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(1).annotate({
                expected: "a value less than or equal to 1",
              }),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(2)),
        ),
      ),
      AddressNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      Building: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      SecondaryAddressComponents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SecondaryAddressComponentMatchScore),
        ),
      ),
    }).annotate({ identifier: "AddressComponentMatchScores" }),
);

export type AddressComponentMatchScores =
  typeof AddressComponentMatchScores.Type;

export const TranslationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    Type: TranslationNameType,
    Primary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Transliterated: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "TranslationName" }),
);

export type TranslationName = typeof TranslationName.Type;

export const Contacts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Phones: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContactDetails).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Faxes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContactDetails).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Websites: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContactDetails).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Emails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContactDetails).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "Contacts" }),
);

export type Contacts = typeof Contacts.Type;

export const SearchTextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    QueryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    BiasPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Filter: Schema_optionalKey(optionalRestJsonMember(SearchTextFilter)),
    AdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchTextAdditionalFeature).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern,
        ),
      ),
    ),
    IntendedUse: Schema_optionalKey(
      optionalRestJsonMember(SearchTextIntendedUse),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    TravelMode: Schema_optionalKey(
      optionalRestJsonMember(SearchTextTravelMode),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type SearchTextRequest = typeof SearchTextRequest.Type;

export const SuggestRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryText: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    MaxQueryRefinements: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    BiasPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Filter: Schema_optionalKey(optionalRestJsonMember(SuggestFilter)),
    AdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SuggestAdditionalFeature).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern,
        ),
      ),
    ),
    IntendedUse: Schema_optionalKey(optionalRestJsonMember(SuggestIntendedUse)),
    TravelMode: Schema_optionalKey(optionalRestJsonMember(SuggestTravelMode)),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type SuggestRequest = typeof SuggestRequest.Type;

export const AutocompleteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryText: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    BiasPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Filter: Schema_optionalKey(optionalRestJsonMember(AutocompleteFilter)),
    PostalCodeMode: Schema_optionalKey(optionalRestJsonMember(PostalCodeMode)),
    AdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutocompleteAdditionalFeature).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern,
        ),
      ),
    ),
    IntendedUse: Schema_optionalKey(
      optionalRestJsonMember(AutocompleteIntendedUse),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type AutocompleteRequest = typeof AutocompleteRequest.Type;

export const GeocodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    QueryComponents: Schema_optionalKey(
      optionalRestJsonMember(GeocodeQueryComponents),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    BiasPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Filter: Schema_optionalKey(optionalRestJsonMember(GeocodeFilter)),
    AdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GeocodeAdditionalFeature).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern,
        ),
      ),
    ),
    IntendedUse: Schema_optionalKey(optionalRestJsonMember(GeocodeIntendedUse)),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    PostalCodeMode: Schema_optionalKey(optionalRestJsonMember(PostalCodeMode)),
    AddressTranslations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AddressTranslationComponent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    AddressNamesMode: Schema_optionalKey(
      optionalRestJsonMember(GeocodeAddressNamesMode),
    ),
  }),
);

export type GeocodeRequest = typeof GeocodeRequest.Type;

export const PhonemeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PhonemeTranscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Address: Schema_optionalKey(
      optionalRestJsonMember(AddressComponentPhonemes),
    ),
  }).annotate({ identifier: "PhonemeDetails" }),
);

export type PhonemeDetails = typeof PhonemeDetails.Type;

export const ReverseGeocodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryPosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    QueryRadius: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(21000000).annotate({
            expected: "a value less than or equal to 21000000",
          }),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    Filter: Schema_optionalKey(optionalRestJsonMember(ReverseGeocodeFilter)),
    AdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ReverseGeocodeAdditionalFeature).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern,
        ),
      ),
    ),
    IntendedUse: Schema_optionalKey(
      optionalRestJsonMember(ReverseGeocodeIntendedUse),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    Heading: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(360).annotate({
            expected: "a value less than or equal to 360",
          }),
        ),
      ),
    ),
    AddressNamesMode: Schema_optionalKey(
      optionalRestJsonMember(ReverseGeocodeAddressNamesMode),
    ),
  }),
);

export type ReverseGeocodeRequest = typeof ReverseGeocodeRequest.Type;

export const SuggestHighlights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Highlight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    Address: Schema_optionalKey(
      optionalRestJsonMember(SuggestAddressHighlights),
    ),
  }).annotate({ identifier: "SuggestHighlights" }),
);

export type SuggestHighlights = typeof SuggestHighlights.Type;

export const AutocompleteAddressHighlights = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Label: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Country: Schema_optionalKey(optionalRestJsonMember(CountryHighlights)),
      Region: Schema_optionalKey(optionalRestJsonMember(RegionHighlights)),
      SubRegion: Schema_optionalKey(
        optionalRestJsonMember(SubRegionHighlights),
      ),
      Locality: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      District: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      SubDistrict: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Street: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Block: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      SubBlock: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Intersection: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(Highlight).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      PostalCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      AddressNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Building: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Highlight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }).annotate({ identifier: "AutocompleteAddressHighlights" }),
);

export type AutocompleteAddressHighlights =
  typeof AutocompleteAddressHighlights.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Label: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    Country: Schema_optionalKey(optionalRestJsonMember(Country)),
    Region: Schema_optionalKey(optionalRestJsonMember(Region)),
    SubRegion: Schema_optionalKey(optionalRestJsonMember(SubRegion)),
    Locality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    District: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    SubDistrict: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    PostalCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    Block: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    SubBlock: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    Intersection: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    Street: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    StreetComponents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StreetComponents).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AddressNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10),
        ),
      ),
    ),
    Building: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    SecondaryAddressComponents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SecondaryAddressComponent).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
  }).annotate({ identifier: "Address" }),
);

export type Address = typeof Address.Type;

export const PostalCodeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PostalCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    PostalAuthority: Schema_optionalKey(
      optionalRestJsonMember(PostalAuthority),
    ),
    PostalCodeType: Schema_optionalKey(optionalRestJsonMember(PostalCodeType)),
    UspsZip: Schema_optionalKey(optionalRestJsonMember(UspsZip)),
    UspsZipPlus4: Schema_optionalKey(optionalRestJsonMember(UspsZipPlus4)),
  }).annotate({ identifier: "PostalCodeDetails" }),
);

export type PostalCodeDetails = typeof PostalCodeDetails.Type;

export const GeocodeParsedQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ParsedQueryComponent).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    Address: Schema_optionalKey(
      optionalRestJsonMember(GeocodeParsedQueryAddressComponents),
    ),
  }).annotate({ identifier: "GeocodeParsedQuery" }),
);

export type GeocodeParsedQuery = typeof GeocodeParsedQuery.Type;

export const ComponentMatchScores = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    Address: Schema_optionalKey(
      optionalRestJsonMember(AddressComponentMatchScores),
    ),
  }).annotate({ identifier: "ComponentMatchScores" }),
);

export type ComponentMatchScores = typeof ComponentMatchScores.Type;

export const AdminNames = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Names: Schema_Array(TranslationName).check(Schema_isMinLength(1)),
    Preference: Schema_optionalKey(
      optionalRestJsonMember(AdminNamesPreference),
    ),
  }).annotate({ identifier: "AdminNames" }),
);

export type AdminNames = typeof AdminNames.Type;

export const AutocompleteHighlights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Highlight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    Address: Schema_optionalKey(
      optionalRestJsonMember(AutocompleteAddressHighlights),
    ),
  }).annotate({ identifier: "AutocompleteHighlights" }),
);

export type AutocompleteHighlights = typeof AutocompleteHighlights.Type;

export const RelatedPlace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    PlaceType: PlaceType,
    Title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    AccessPoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessPoint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "RelatedPlace" }),
);

export type RelatedPlace = typeof RelatedPlace.Type;

export const SearchNearbyResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    PlaceType: PlaceType,
    Title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    AddressNumberCorrected: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
    ),
    MapView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    FoodTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FoodType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    BusinessChains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BusinessChain).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Contacts: Schema_optionalKey(optionalRestJsonMember(Contacts)),
    OpeningHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OpeningHours).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessPoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessPoint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessRestrictions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessRestriction).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    TimeZone: Schema_optionalKey(optionalRestJsonMember(TimeZone)),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ),
    ),
    Phonemes: Schema_optionalKey(optionalRestJsonMember(PhonemeDetails)),
    PlaceAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PlaceAttribute).check(
          Schema_isMaxLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    CrossReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossReference).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "SearchNearbyResultItem" }),
);

export type SearchNearbyResultItem = typeof SearchNearbyResultItem.Type;

export const SearchTextResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    PlaceType: PlaceType,
    Title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    AddressNumberCorrected: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
    ),
    MapView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    FoodTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FoodType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    BusinessChains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BusinessChain).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Contacts: Schema_optionalKey(optionalRestJsonMember(Contacts)),
    OpeningHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OpeningHours).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessPoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessPoint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessRestrictions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessRestriction).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    TimeZone: Schema_optionalKey(optionalRestJsonMember(TimeZone)),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ),
    ),
    Phonemes: Schema_optionalKey(optionalRestJsonMember(PhonemeDetails)),
    PlaceAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PlaceAttribute).check(
          Schema_isMaxLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    CrossReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossReference).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "SearchTextResultItem" }),
);

export type SearchTextResultItem = typeof SearchTextResultItem.Type;

export const Intersection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    Title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
    ),
    RouteDistance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
    ),
    MapView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    AccessPoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessPoint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "Intersection" }),
);

export type Intersection = typeof Intersection.Type;

export const SuggestPlaceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    PlaceType: Schema_optionalKey(optionalRestJsonMember(PlaceType)),
    Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
    ),
    MapView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    FoodTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FoodType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    BusinessChains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BusinessChain).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessPoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessPoint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessRestrictions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessRestriction).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    TimeZone: Schema_optionalKey(optionalRestJsonMember(TimeZone)),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ),
    ),
    Phonemes: Schema_optionalKey(optionalRestJsonMember(PhonemeDetails)),
    PlaceAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PlaceAttribute).check(
          Schema_isMaxLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    CrossReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossReference).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "SuggestPlaceResult" }),
);

export type SuggestPlaceResult = typeof SuggestPlaceResult.Type;

export const MatchScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Overall: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    Components: Schema_optionalKey(
      optionalRestJsonMember(ComponentMatchScores),
    ),
  }).annotate({ identifier: "MatchScoreDetails" }),
);

export type MatchScoreDetails = typeof MatchScoreDetails.Type;

export const TranslationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Locality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AdminNames).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AdminNames).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    District: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AdminNames).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    SubRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AdminNames).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "TranslationDetails" }),
);

export type TranslationDetails = typeof TranslationDetails.Type;

export const AutocompleteResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    PlaceType: PlaceType,
    Title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
    ),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ),
    ),
    Highlights: Schema_optionalKey(
      optionalRestJsonMember(AutocompleteHighlights),
    ),
    EstimatedPointAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "AutocompleteResultItem" }),
);

export type AutocompleteResultItem = typeof AutocompleteResultItem.Type;

export const GetPlaceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    PlaceType: PlaceType,
    Title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    AddressNumberCorrected: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    PostalCodeDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PostalCodeDetails).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    MapView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    FoodTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FoodType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    BusinessChains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BusinessChain).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Contacts: Schema_optionalKey(optionalRestJsonMember(Contacts)),
    OpeningHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OpeningHours).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessPoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessPoint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessRestrictions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessRestriction).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    TimeZone: Schema_optionalKey(optionalRestJsonMember(TimeZone)),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ),
    ),
    Phonemes: Schema_optionalKey(optionalRestJsonMember(PhonemeDetails)),
    MainAddress: Schema_optionalKey(optionalRestJsonMember(RelatedPlace)),
    SecondaryAddresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RelatedPlace).check(Schema_isMinLength(1)),
      ),
    ),
    PlaceAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PlaceAttribute).check(
          Schema_isMaxLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    EstimatedPointAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    CrossReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossReference).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }),
);

export type GetPlaceResponseContent = typeof GetPlaceResponseContent.Type;

export const SearchNearbyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResultItems: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SearchNearbyResultItem).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type SearchNearbyResponseContent =
  typeof SearchNearbyResponseContent.Type;

export const SearchTextResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultItems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchTextResultItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type SearchTextResponseContent = typeof SearchTextResponseContent.Type;

export const ReverseGeocodeResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    PlaceType: PlaceType,
    Title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    AddressNumberCorrected: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    PostalCodeDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PostalCodeDetails).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
    ),
    MapView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    FoodTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FoodType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessPoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessPoint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    TimeZone: Schema_optionalKey(optionalRestJsonMember(TimeZone)),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ),
    ),
    Intersections: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Intersection).check(Schema_isMinLength(1)),
      ),
    ),
    MainAddress: Schema_optionalKey(optionalRestJsonMember(RelatedPlace)),
    EstimatedPointAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "ReverseGeocodeResultItem" }),
);

export type ReverseGeocodeResultItem = typeof ReverseGeocodeResultItem.Type;

export const SuggestResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    SuggestResultItemType: SuggestResultItemType,
    Place: Schema_optionalKey(optionalRestJsonMember(SuggestPlaceResult)),
    Query: Schema_optionalKey(optionalRestJsonMember(SuggestQueryResult)),
    Highlights: Schema_optionalKey(optionalRestJsonMember(SuggestHighlights)),
  }).annotate({ identifier: "SuggestResultItem" }),
);

export type SuggestResultItem = typeof SuggestResultItem.Type;

export const GeocodeResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlaceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    PlaceType: PlaceType,
    Title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
    ),
    Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    AddressNumberCorrected: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    PostalCodeDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PostalCodeDetails).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
    ),
    MapView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
      ),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    FoodTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FoodType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccessPoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccessPoint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    TimeZone: Schema_optionalKey(optionalRestJsonMember(TimeZone)),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_2,
        ),
      ),
    ),
    MatchScores: Schema_optionalKey(optionalRestJsonMember(MatchScoreDetails)),
    ParsedQuery: Schema_optionalKey(optionalRestJsonMember(GeocodeParsedQuery)),
    Intersections: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Intersection).check(Schema_isMinLength(1)),
      ),
    ),
    MainAddress: Schema_optionalKey(optionalRestJsonMember(RelatedPlace)),
    SecondaryAddresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RelatedPlace).check(Schema_isMinLength(1)),
      ),
    ),
    Translations: Schema_optionalKey(
      optionalRestJsonMember(TranslationDetails),
    ),
    EstimatedPointAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "GeocodeResultItem" }),
);

export type GeocodeResultItem = typeof GeocodeResultItem.Type;

export const AutocompleteResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResultItems: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutocompleteResultItem).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }),
);

export type AutocompleteResponseContent =
  typeof AutocompleteResponseContent.Type;

export const ReverseGeocodeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResultItems: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReverseGeocodeResultItem).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type ReverseGeocodeResponseContent =
  typeof ReverseGeocodeResponseContent.Type;

export const SuggestResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultItems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SuggestResultItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    QueryRefinements: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QueryRefinement).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type SuggestResponseContent = typeof SuggestResponseContent.Type;

export const GeocodeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultItems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GeocodeResultItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }),
);

export type GeocodeResponseContent = typeof GeocodeResponseContent.Type;
