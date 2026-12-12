// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^v(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
};

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Start: Schema_String.annotate({ format: "date-time" }),
    End: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "TimePeriod" }),
);

export type TimePeriod = {
  readonly Start: typeof Schema_String.Type;
  readonly End: typeof Schema_String.Type;
};

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Schema_String.Type;

export const EmissionsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmissionsType" }),
);

export type EmissionsType = typeof Schema_String.Type;

export const TimeGranularity: Schema_Codec<TimeGranularity> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "TimeGranularity" }),
  );

export type TimeGranularity = typeof Schema_String.Type;

export const GranularityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FiscalYearStartMonth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GranularityConfiguration" }),
);

export type GranularityConfiguration = {
  readonly FiscalYearStartMonth?: typeof Schema_Number.Type;
};

export const WaterAllocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WaterAllocationType" }),
);

export type WaterAllocationType = typeof Schema_String.Type;

export const DimensionListMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Schema_String.check(Schema_isMaxCodePoints(256))),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DimensionListMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DimensionListMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const DimensionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DimensionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DimensionsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const EmissionsUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmissionsUnit" }),
);

export type EmissionsUnit = typeof Schema_String.Type;

export const WaterAllocationUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WaterAllocationUnit" }),
);

export type WaterAllocationUnit = typeof Schema_String.Type;

export const GetEstimatedCarbonEmissionsDimensionValuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TimePeriod: TimePeriod,
      Dimensions: Schema_Array(Dimension),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 1000 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(5000).annotate({
              expected: "a value less than or equal to 5000",
            }),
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

export type GetEstimatedCarbonEmissionsDimensionValuesRequest = {
  readonly TimePeriod: TimePeriod;
  readonly Dimensions: ReadonlyArray<Dimension>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetEstimatedWaterAllocationDimensionValuesRequest =
  GetEstimatedCarbonEmissionsDimensionValuesRequest;

export type GetEstimatedWaterAllocationDimensionValuesRequest = {
  readonly TimePeriod: TimePeriod;
  readonly Dimensions: ReadonlyArray<Dimension>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DimensionEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimension: Dimension,
    Value: Schema_String.check(Schema_isMaxCodePoints(256)),
  }).annotate({ identifier: "DimensionEntry" }),
);

export type DimensionEntry = {
  readonly Dimension: Dimension;
  readonly Value: typeof Schema_String.Type;
};

export const FilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: Schema_optionalKey(optionalRestJsonMember(DimensionListMap)),
  }).annotate({ identifier: "FilterExpression" }),
);

export type FilterExpression = {
  readonly Dimensions?: DimensionListMap;
};

export const Emissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Unit: EmissionsUnit,
  }).annotate({ identifier: "Emissions" }),
);

export type Emissions = {
  readonly Value: typeof Schema_Number.Type;
  readonly Unit: EmissionsUnit;
};

export const WaterAllocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Unit: WaterAllocationUnit,
  }).annotate({ identifier: "WaterAllocation" }),
);

export type WaterAllocation = {
  readonly Value: typeof Schema_Number.Type;
  readonly Unit: WaterAllocationUnit;
};

export const GetEstimatedCarbonEmissionsDimensionValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DimensionEntry)),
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

export type GetEstimatedCarbonEmissionsDimensionValuesResponseContent = {
  readonly Results?: ReadonlyArray<DimensionEntry>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetEstimatedWaterAllocationDimensionValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_Array(DimensionEntry),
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

export type GetEstimatedWaterAllocationDimensionValuesResponseContent = {
  readonly Results: ReadonlyArray<DimensionEntry>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetEstimatedCarbonEmissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TimePeriod: TimePeriod,
      GroupBy: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Dimension)),
      ),
      FilterBy: Schema_optionalKey(optionalRestJsonMember(FilterExpression)),
      EmissionsTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EmissionsType)),
      ),
      Granularity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<TimeGranularity> => TimeGranularity,
          ).annotate({ default: "MONTHLY" }),
        ),
      ),
      GranularityConfiguration: Schema_optionalKey(
        optionalRestJsonMember(GranularityConfiguration),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 1000 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(5000).annotate({
              expected: "a value less than or equal to 5000",
            }),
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

export type GetEstimatedCarbonEmissionsRequest = {
  readonly TimePeriod: TimePeriod;
  readonly GroupBy?: ReadonlyArray<Dimension>;
  readonly FilterBy?: FilterExpression;
  readonly EmissionsTypes?: ReadonlyArray<EmissionsType>;
  readonly Granularity?: TimeGranularity;
  readonly GranularityConfiguration?: GranularityConfiguration;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetEstimatedWaterAllocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TimePeriod: TimePeriod,
      GroupBy: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Dimension)),
      ),
      FilterBy: Schema_optionalKey(optionalRestJsonMember(FilterExpression)),
      AllocationTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WaterAllocationType)),
      ),
      Granularity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<TimeGranularity> => TimeGranularity,
          ).annotate({ default: "YEARLY_CALENDAR" }),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 1000 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(5000).annotate({
              expected: "a value less than or equal to 5000",
            }),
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

export type GetEstimatedWaterAllocationRequest = {
  readonly TimePeriod: TimePeriod;
  readonly GroupBy?: ReadonlyArray<Dimension>;
  readonly FilterBy?: FilterExpression;
  readonly AllocationTypes?: ReadonlyArray<WaterAllocationType>;
  readonly Granularity?: TimeGranularity;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const EmissionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Emissions).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EmissionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EmissionsMap = Readonly<
  Record<typeof Schema_String.Type, Emissions>
>;

export const WaterAllocationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, WaterAllocation).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "WaterAllocationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type WaterAllocationMap = Readonly<
  Record<typeof Schema_String.Type, WaterAllocation>
>;

export const EstimatedCarbonEmissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimePeriod: TimePeriod,
    DimensionsValues: DimensionsMap,
    ModelVersion: Schema_String.check(schemaPattern),
    EmissionsValues: EmissionsMap,
  }).annotate({ identifier: "EstimatedCarbonEmissions" }),
);

export type EstimatedCarbonEmissions = {
  readonly TimePeriod: TimePeriod;
  readonly DimensionsValues: DimensionsMap;
  readonly ModelVersion: typeof Schema_String.Type;
  readonly EmissionsValues: EmissionsMap;
};

export const EstimatedWaterAllocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimePeriod: TimePeriod,
    DimensionsValues: DimensionsMap,
    ModelVersion: Schema_String.check(schemaPattern),
    AllocationValues: WaterAllocationMap,
  }).annotate({ identifier: "EstimatedWaterAllocation" }),
);

export type EstimatedWaterAllocation = {
  readonly TimePeriod: TimePeriod;
  readonly DimensionsValues: DimensionsMap;
  readonly ModelVersion: typeof Schema_String.Type;
  readonly AllocationValues: WaterAllocationMap;
};

export const GetEstimatedCarbonEmissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_Array(EstimatedCarbonEmissions),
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

export type GetEstimatedCarbonEmissionsResponseContent = {
  readonly Results: ReadonlyArray<EstimatedCarbonEmissions>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetEstimatedWaterAllocationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_Array(EstimatedWaterAllocation),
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

export type GetEstimatedWaterAllocationResponseContent = {
  readonly Results: ReadonlyArray<EstimatedWaterAllocation>;
  readonly NextToken?: typeof Schema_String.Type;
};
