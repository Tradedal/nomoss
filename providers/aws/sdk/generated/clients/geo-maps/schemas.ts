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
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+-[0-9]+\\.pbf$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sprites(@2x)?\\.(png|json)$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(-?\\d{1,3}(\\.\\d{1,14})?,-?\\d{1,2}(\\.\\d{1,14})?)(,(-?\\d{1,3}(\\.\\d{1,14})?,-?\\d{1,2}(\\.\\d{1,14})?))*$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^-?\\d{1,3}(\\.\\d{1,14})?,-?\\d{1,2}(\\.\\d{1,14})?$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Z]{2}|[A-Z]{3})$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^map(@2x)?$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-.\\w]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\d+", "u")),
);

export const GetGlyphsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FontStack: Schema_String.check(Schema_isMaxCodePoints(1000)),
    FontUnicodeRange: Schema_String.check(
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
  }),
);

export type GetGlyphsRequest = typeof GetGlyphsRequest.Type;

export const GetGlyphsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Blob: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ContentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CacheControl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ETag: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetGlyphsResponse = typeof GetGlyphsResponse.Type;

export const GetSpritesResponse = GetGlyphsResponse;

export type GetSpritesResponse = typeof GetSpritesResponse.Type;

export const GetStaticMapResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Blob: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ContentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CacheControl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ETag: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PricingBucket: Schema_String,
  }),
);

export type GetStaticMapResponse = typeof GetStaticMapResponse.Type;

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

export const GetStyleDescriptorResponse = GetGlyphsResponse;

export type GetStyleDescriptorResponse = typeof GetStyleDescriptorResponse.Type;

export const GetTileResponse = GetStaticMapResponse;

export type GetTileResponse = typeof GetTileResponse.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const MapStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MapStyle" }),
);

export type MapStyle = typeof MapStyle.Type;

export const ColorScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColorScheme" }),
);

export type ColorScheme = typeof ColorScheme.Type;

export const Variant = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Variant" }),
);

export type Variant = typeof Variant.Type;

export const LabelSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LabelSize" }),
);

export type LabelSize = typeof LabelSize.Type;

export const MapFeatureMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MapFeatureMode" }),
);

export type MapFeatureMode = typeof MapFeatureMode.Type;

export const ScaleBarUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScaleBarUnit" }),
);

export type ScaleBarUnit = typeof ScaleBarUnit.Type;

export const StaticMapStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StaticMapStyle" }),
);

export type StaticMapStyle = typeof StaticMapStyle.Type;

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

export const Terrain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Terrain" }),
);

export type Terrain = typeof Terrain.Type;

export const ContourDensity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContourDensity" }),
);

export type ContourDensity = typeof ContourDensity.Type;

export const Traffic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Traffic" }),
);

export type Traffic = typeof Traffic.Type;

export const TravelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TravelMode" }),
);

export type TravelMode = typeof TravelMode.Type;

export const Buildings = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Buildings" }),
);

export type Buildings = typeof Buildings.Type;

export const PoiDensity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PoiDensity" }),
);

export type PoiDensity = typeof PoiDensity.Type;

export const PoiCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PoiCategory" }),
);

export type PoiCategory = typeof PoiCategory.Type;

export const TileAdditionalFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TileAdditionalFeature" }),
);

export type TileAdditionalFeature = typeof TileAdditionalFeature.Type;

export const GetSpritesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileName: Schema_String.check(schemaPattern_2),
    Style: MapStyle,
    ColorScheme: ColorScheme,
    Variant: Variant,
  }),
);

export type GetSpritesRequest = typeof GetSpritesRequest.Type;

export const GetStaticMapRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(7),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    BoundedPositions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(7),
          Schema_isMaxCodePoints(5000),
          schemaPattern_3,
        ),
      ),
    ),
    Center: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    ColorScheme: Schema_optionalKey(optionalRestJsonMember(ColorScheme)),
    CompactOverlay: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5000),
        ),
      ),
    ),
    CropLabels: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    GeoJsonOverlay: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4200),
        ),
      ),
    ),
    Height: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(64).annotate({
        expected: "a value greater than or equal to 64",
      }),
      Schema_isLessThanOrEqualTo(1400).annotate({
        expected: "a value less than or equal to 1400",
      }),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    LabelSize: Schema_optionalKey(optionalRestJsonMember(LabelSize)),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    Padding: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(350).annotate({
            expected: "a value less than or equal to 350",
          }),
        ),
      ),
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern_5,
        ),
      ),
    ),
    PointsOfInterests: Schema_optionalKey(
      optionalRestJsonMember(MapFeatureMode),
    ),
    Radius: Schema_optionalKey(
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
    FileName: Schema_String.check(schemaPattern_6),
    ScaleBarUnit: Schema_optionalKey(optionalRestJsonMember(ScaleBarUnit)),
    Style: Schema_optionalKey(optionalRestJsonMember(StaticMapStyle)),
    Width: Schema_Number.annotate({ format: "password" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(64).annotate({
        expected: "a value greater than or equal to 64",
      }),
      Schema_isLessThanOrEqualTo(1400).annotate({
        expected: "a value less than or equal to 1400",
      }),
    ),
    Zoom: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
  }),
);

export type GetStaticMapRequest = typeof GetStaticMapRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_Array(ValidationExceptionField),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const GetStyleDescriptorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Style: MapStyle,
    ColorScheme: Schema_optionalKey(optionalRestJsonMember(ColorScheme)),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(3),
          schemaPattern_5,
        ),
      ),
    ),
    Terrain: Schema_optionalKey(optionalRestJsonMember(Terrain)),
    ContourDensity: Schema_optionalKey(optionalRestJsonMember(ContourDensity)),
    Traffic: Schema_optionalKey(optionalRestJsonMember(Traffic)),
    TravelModes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TravelMode).check(
          Schema_isMaxLength(2),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Buildings: Schema_optionalKey(optionalRestJsonMember(Buildings)),
    PoiDensity: Schema_optionalKey(optionalRestJsonMember(PoiDensity)),
    PoiCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PoiCategory).check(
          Schema_isMaxLength(9),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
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

export type GetStyleDescriptorRequest = typeof GetStyleDescriptorRequest.Type;

export const GetTileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdditionalFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TileAdditionalFeature).check(
          Schema_isMaxLength(4),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Tileset: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    Z: Schema_String.annotate({ format: "password" }).check(
      Schema_isMaxCodePoints(2),
      schemaPattern_8,
    ),
    X: Schema_String.annotate({ format: "password" }).check(
      Schema_isMaxCodePoints(7),
      schemaPattern_8,
    ),
    Y: Schema_String.annotate({ format: "password" }).check(
      Schema_isMaxCodePoints(7),
      schemaPattern_8,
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

export type GetTileRequest = typeof GetTileRequest.Type;
